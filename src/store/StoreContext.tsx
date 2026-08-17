import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Profile, Split, Workout, NutritionSettings, DayFood, FoodEntry, MealKey } from '../types';

/**
 * App data store. Currently persists to localStorage (per-device, works offline).
 * The shape mirrors the Supabase tables in /supabase/schema.sql so switching the
 * persistence layer to Supabase later is a drop-in change.
 */

interface AppData {
  profile: Profile | null;
  splits: Split[];
  workouts: Workout[];
  nutrition: NutritionSettings | null;
  foodLog: Record<string, DayFood>;   // keyed by YYYY-MM-DD
}

const KEY = 'ultimate.data.v1';

const empty: AppData = { profile: null, splits: [], workouts: [], nutrition: null, foodLog: {} };

export const emptyDay = (): DayFood => ({ breakfast: [], lunch: [], dinner: [], snacks: [] });

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

interface StoreCtx {
  profile: Profile | null;
  splits: Split[];
  workouts: Workout[];
  nutrition: NutritionSettings | null;
  foodLog: Record<string, DayFood>;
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
  const [data, setData] = useState<AppData>(() => load());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  const value = useMemo<StoreCtx>(() => ({
    profile: data.profile,
    splits: data.splits,
    workouts: data.workouts,
    nutrition: data.nutrition,
    foodLog: data.foodLog,
    setProfile: (p) => setData((d) => ({ ...d, profile: p })),
    addSplit: (s) => setData((d) => ({ ...d, splits: [s, ...d.splits] })),
    updateSplit: (s) => setData((d) => ({ ...d, splits: d.splits.map((x) => (x.id === s.id ? s : x)) })),
    deleteSplit: (id) => setData((d) => ({ ...d, splits: d.splits.filter((x) => x.id !== id) })),
    addWorkout: (w) => setData((d) => ({ ...d, workouts: [w, ...d.workouts] })),
    updateWorkout: (w) => setData((d) => ({ ...d, workouts: d.workouts.map((x) => (x.id === w.id ? w : x)) })),
    deleteWorkout: (id) => setData((d) => ({ ...d, workouts: d.workouts.filter((x) => x.id !== id) })),
    setNutrition: (n) => setData((d) => ({ ...d, nutrition: n })),
    addFood: (date, meal, entry) => setData((d) => {
      const day = d.foodLog[date] ?? emptyDay();
      return { ...d, foodLog: { ...d.foodLog, [date]: { ...day, [meal]: [...day[meal], entry] } } };
    }),
    updateFood: (date, meal, entry) => setData((d) => {
      const day = d.foodLog[date] ?? emptyDay();
      return { ...d, foodLog: { ...d.foodLog, [date]: { ...day, [meal]: day[meal].map((e) => (e.id === entry.id ? entry : e)) } } };
    }),
    removeFood: (date, meal, entryId) => setData((d) => {
      const day = d.foodLog[date] ?? emptyDay();
      return { ...d, foodLog: { ...d.foodLog, [date]: { ...day, [meal]: day[meal].filter((e) => e.id !== entryId) } } };
    }),
    setDayFood: (date, day) => setData((d) => ({ ...d, foodLog: { ...d.foodLog, [date]: day } })),
    reset: () => setData(empty),
  }), [data]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore must be used within StoreProvider');
  return c;
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
