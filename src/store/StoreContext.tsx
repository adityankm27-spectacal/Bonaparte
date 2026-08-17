import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { Profile, Split, Workout, NutritionSettings, DayFood, FoodEntry, MealKey } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

/**
 * App data store.
 *
 * Two modes, chosen automatically by whether Supabase env vars are set:
 *  - Local mode (no VITE_SUPABASE_* vars): everything lives in localStorage, no login.
 *  - Cloud mode (vars present): data lives in Supabase, scoped per signed-in user via
 *    Row Level Security (see supabase/schema.sql). Sign-in is Google OAuth.
 *
 * Every mutation below updates local React state immediately (so the UI never waits on
 * the network) and, in cloud mode, fires the matching Supabase write in the background.
 */

interface AppData {
  profile: Profile | null;
  splits: Split[];
  workouts: Workout[];
  nutrition: NutritionSettings | null;
  foodLog: Record<string, DayFood>;   // keyed by YYYY-MM-DD
}

const KEY = 'ultimate.data.v1';

/**
 * Writes are fire-and-forget so the UI never blocks on the network — but a failed write
 * must not be silent, or data would appear saved while never reaching Supabase.
 * Accepts a single result or the array from a Promise.all.
 */
type WriteResult = { error: { message: string } | null };
function report(res: WriteResult | WriteResult[]) {
  for (const r of Array.isArray(res) ? res : [res]) {
    if (r?.error) console.error('[store] Supabase write failed:', r.error.message);
  }
}

const empty: AppData = { profile: null, splits: [], workouts: [], nutrition: null, foodLog: {} };

export const emptyDay = (): DayFood => ({ breakfast: [], lunch: [], dinner: [], snacks: [] });

function loadLocal(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

/* ---------------- Supabase row <-> app type mappers ---------------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToProfile(r: any): Profile {
  return { name: r.name, sex: r.sex, age: r.age, heightCm: r.height_cm, weightKg: r.weight_kg, activity: r.activity, goal: r.goal };
}
function profileToRow(userId: string, p: Profile) {
  return { user_id: userId, name: p.name, sex: p.sex, age: p.age, height_cm: p.heightCm, weight_kg: p.weightKg, activity: p.activity, goal: p.goal, updated_at: new Date().toISOString() };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToSplit(r: any): Split {
  return { id: r.id, name: r.name, description: r.description, days: r.days, createdAt: r.created_at };
}
function splitToRow(userId: string, s: Split) {
  return { id: s.id, user_id: userId, name: s.name, description: s.description, days: s.days, created_at: s.createdAt };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToWorkout(r: any): Workout {
  return {
    id: r.id, date: r.date, splitId: r.split_id ?? undefined, splitDayId: r.split_day_id ?? undefined,
    title: r.title, exercises: r.exercises, notes: r.notes ?? undefined,
    createdAt: r.created_at, completedAt: r.completed_at ?? undefined,
  };
}
function workoutToRow(userId: string, w: Workout) {
  return {
    id: w.id, user_id: userId, date: w.date, split_id: w.splitId ?? null, split_day_id: w.splitDayId ?? null,
    title: w.title, exercises: w.exercises, notes: w.notes ?? null,
    created_at: w.createdAt, completed_at: w.completedAt ?? null,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToNutrition(r: any): NutritionSettings {
  return { physique: r.physique, dietType: r.diet_type, cuisine: r.cuisine, targetWeightKg: r.target_weight, dailyCalories: r.daily_calories, dailyProtein: r.daily_protein, plan: r.plan };
}
function nutritionToRow(userId: string, n: NutritionSettings) {
  return { user_id: userId, physique: n.physique, diet_type: n.dietType, cuisine: n.cuisine, target_weight: n.targetWeightKg, daily_calories: n.dailyCalories, daily_protein: n.dailyProtein, plan: n.plan, updated_at: new Date().toISOString() };
}

interface StoreCtx {
  profile: Profile | null;
  splits: Split[];
  workouts: Workout[];
  nutrition: NutritionSettings | null;
  foodLog: Record<string, DayFood>;
  /** true when Supabase is configured and the visitor isn't signed in yet */
  needsAuth: boolean;
  /** true while a signed-in user's data is being fetched from Supabase */
  loading: boolean;
  /** true when running against Supabase (vs. local-only device storage) */
  isCloudSynced: boolean;
  session: Session | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  setProfile: (p: Profile) => void;
  addSplit: (s: Split) => void;
  updateSplit: (s: Split) => void;
  deleteSplit: (id: string) => void;
  addWorkout: (w: Workout) => void;
  updateWorkout: (w: Workout) => void;
  deleteWorkout: (id: string) => void;
  setNutrition: (n: NutritionSettings) => void;
  addFood: (date: string, meal: MealKey, entry: FoodEntry) => void;
  updateFood: (date: string, meal: MealKey, entry: FoodEntry) => void;
  removeFood: (date: string, meal: MealKey, entryId: string) => void;
  setDayFood: (date: string, day: DayFood) => void;
  reset: () => void;
}

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => (isSupabaseConfigured ? empty : loadLocal()));
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!isSupabaseConfigured);

  // auth listener (cloud mode only)
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => sub.subscription.unsubscribe();
  }, []);

  // fetch everything once signed in; clear local view on sign-out
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    const userId = session?.user.id;
    if (!userId) { setData(empty); setReady(false); return; }
    let cancelled = false;
    setReady(false);
    (async () => {
      const sb = supabase!;
      const [profileRes, splitsRes, workoutsRes, nutritionRes, foodRes] = await Promise.all([
        sb.from('profiles').select('*').eq('user_id', userId).maybeSingle(),
        sb.from('splits').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
        sb.from('workouts').select('*').eq('user_id', userId),
        sb.from('nutrition_settings').select('*').eq('user_id', userId).maybeSingle(),
        sb.from('food_log').select('*').eq('user_id', userId),
      ]);
      if (cancelled) return;
      const foodLog: Record<string, DayFood> = {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const row of foodRes.data ?? []) foodLog[row.date] = { ...emptyDay(), ...(row as any).meals };
      setData({
        profile: profileRes.data ? rowToProfile(profileRes.data) : null,
        splits: (splitsRes.data ?? []).map(rowToSplit),
        workouts: (workoutsRes.data ?? []).map(rowToWorkout),
        nutrition: nutritionRes.data ? rowToNutrition(nutritionRes.data) : null,
        foodLog,
      });
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, [session?.user.id]);

  // local mode only: persist every change to localStorage
  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  const userId = session?.user.id;

  const value = useMemo<StoreCtx>(() => ({
    profile: data.profile,
    splits: data.splits,
    workouts: data.workouts,
    nutrition: data.nutrition,
    foodLog: data.foodLog,
    needsAuth: isSupabaseConfigured && !session,
    loading: isSupabaseConfigured && !!session && !ready,
    isCloudSynced: isSupabaseConfigured,
    session,

    signInWithGoogle: async () => {
      if (!supabase) return;
      await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } });
    },
    signOutUser: async () => {
      if (!supabase) return;
      await supabase.auth.signOut();
    },

    setProfile: (p) => {
      setData((d) => ({ ...d, profile: p }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('profiles').upsert(profileToRow(userId, p)).then(report);
    },
    addSplit: (s) => {
      setData((d) => ({ ...d, splits: [s, ...d.splits] }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('splits').insert(splitToRow(userId, s)).then(report);
    },
    updateSplit: (s) => {
      setData((d) => ({ ...d, splits: d.splits.map((x) => (x.id === s.id ? s : x)) }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('splits').update(splitToRow(userId, s)).eq('id', s.id).then(report);
    },
    deleteSplit: (id) => {
      setData((d) => ({ ...d, splits: d.splits.filter((x) => x.id !== id) }));
      if (isSupabaseConfigured && supabase) supabase.from('splits').delete().eq('id', id).then(report);
    },
    addWorkout: (w) => {
      setData((d) => ({ ...d, workouts: [w, ...d.workouts] }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('workouts').insert(workoutToRow(userId, w)).then(report);
    },
    updateWorkout: (w) => {
      setData((d) => ({ ...d, workouts: d.workouts.map((x) => (x.id === w.id ? w : x)) }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('workouts').update(workoutToRow(userId, w)).eq('id', w.id).then(report);
    },
    deleteWorkout: (id) => {
      setData((d) => ({ ...d, workouts: d.workouts.filter((x) => x.id !== id) }));
      if (isSupabaseConfigured && supabase) supabase.from('workouts').delete().eq('id', id).then(report);
    },
    setNutrition: (n) => {
      setData((d) => ({ ...d, nutrition: n }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('nutrition_settings').upsert(nutritionToRow(userId, n)).then(report);
    },
    addFood: (date, meal, entry) => {
      let nextDay!: DayFood;
      setData((d) => {
        const day = d.foodLog[date] ?? emptyDay();
        nextDay = { ...day, [meal]: [...day[meal], entry] };
        return { ...d, foodLog: { ...d.foodLog, [date]: nextDay } };
      });
      if (isSupabaseConfigured && supabase && userId) supabase.from('food_log').upsert({ user_id: userId, date, meals: nextDay }).then(report);
    },
    updateFood: (date, meal, entry) => {
      let nextDay!: DayFood;
      setData((d) => {
        const day = d.foodLog[date] ?? emptyDay();
        nextDay = { ...day, [meal]: day[meal].map((e) => (e.id === entry.id ? entry : e)) };
        return { ...d, foodLog: { ...d.foodLog, [date]: nextDay } };
      });
      if (isSupabaseConfigured && supabase && userId) supabase.from('food_log').upsert({ user_id: userId, date, meals: nextDay }).then(report);
    },
    removeFood: (date, meal, entryId) => {
      let nextDay!: DayFood;
      setData((d) => {
        const day = d.foodLog[date] ?? emptyDay();
        nextDay = { ...day, [meal]: day[meal].filter((e) => e.id !== entryId) };
        return { ...d, foodLog: { ...d.foodLog, [date]: nextDay } };
      });
      if (isSupabaseConfigured && supabase && userId) supabase.from('food_log').upsert({ user_id: userId, date, meals: nextDay }).then(report);
    },
    setDayFood: (date, day) => {
      setData((d) => ({ ...d, foodLog: { ...d.foodLog, [date]: day } }));
      if (isSupabaseConfigured && supabase && userId) supabase.from('food_log').upsert({ user_id: userId, date, meals: day }).then(report);
    },

    reset: () => {
      setData(empty);
      if (isSupabaseConfigured && supabase && userId) {
        const sb = supabase;
        Promise.all([
          sb.from('profiles').delete().eq('user_id', userId),
          sb.from('splits').delete().eq('user_id', userId),
          sb.from('workouts').delete().eq('user_id', userId),
          sb.from('nutrition_settings').delete().eq('user_id', userId),
          sb.from('food_log').delete().eq('user_id', userId),
        ]).then(report);
      } else {
        localStorage.removeItem(KEY);
      }
    },
  }), [data, session, ready, userId]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore must be used within StoreProvider');
  return c;
}

// A real RFC4122 UUID — required so client-generated ids (Split.id, Workout.id) are
// valid values for Postgres `uuid` columns in cloud mode, and works fine everywhere
// else (React keys, nested JSONB ids) that only needed local uniqueness before.
export const uid = () => crypto.randomUUID();
