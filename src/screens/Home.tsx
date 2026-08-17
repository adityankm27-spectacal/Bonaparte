import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { maintenanceCalories, targetCalories, macros, GOAL_ADJUST } from '../lib/calories';
import { relativeDay, todayISO } from '../lib/date';
import { IconChevron, IconFlame } from '../components/Icons';

export default function Home() {
  const { profile, splits, workouts, nutrition, foodLog } = useStore();
  const nav = useNavigate();
  if (!profile) return null;

  // today's nutrition
  const day = foodLog[todayISO()];
  const eaten = day ? [...day.breakfast, ...day.lunch, ...day.dinner, ...day.snacks] : [];
  const kcalEaten = eaten.reduce((n, e) => n + e.kcal, 0);
  const proteinEaten = eaten.reduce((n, e) => n + e.protein, 0);

  const maint = maintenanceCalories(profile);
  const target = targetCalories(profile);
  const m = macros(profile, target);

  // stats
  const done = workouts.filter((w) => w.completedAt);
  const now = new Date();
  const weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const weekStartISO = todayISO(weekStart);
  const thisWeek = done.filter((w) => w.date >= weekStartISO).length;
  const streak = computeStreak(done.map((w) => w.date));
  const recent = [...done].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 4);

  return (
    <div className="screen">
      <div className="top">
        <div>
          <div className="hi">Welcome back</div>
          <div className="name">Hello {profile.name.split(' ')[0]} 👋</div>
        </div>
        <div className="avatar" onClick={() => nav('/profile')}>{profile.name.slice(0, 1).toUpperCase()}</div>
      </div>

      {/* Calorie hero */}
      <div className="hero" onClick={() => nav('/profile')}>
        <div className="between" style={{ alignItems: 'flex-start' }}>
          <div>
            <div className="tiny mute2">MAINTENANCE CALORIES</div>
            <div className="big-num">{maint}</div>
            <div className="small muted">kcal to maintain your weight</div>
          </div>
          <div className="tag">{GOAL_ADJUST[profile.goal].label}</div>
        </div>
        <div className="divider" />
        <div className="grid3">
          <Metric k="Target" v={`${target}`} u="kcal" />
          <Metric k="Protein" v={`${m.protein}`} u="g" />
          <Metric k="Carbs / Fat" v={`${m.carbs}/${m.fat}`} u="g" />
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid3 mt16">
        <div className="stat"><div className="k">This week</div><div className="v">{thisWeek}</div><div className="u">workouts</div></div>
        <div className="stat"><div className="k">Streak</div><div className="v">{streak}🔥</div><div className="u">days</div></div>
        <div className="stat"><div className="k">All time</div><div className="v">{done.length}</div><div className="u">sessions</div></div>
      </div>

      {/* Today's nutrition */}
      <div className="section-title">
        <h2>Today's nutrition</h2>
        <span className="link small" onClick={() => nav('/diet')}>Open</span>
      </div>
      {nutrition ? (
        <div className="card" onClick={() => nav('/diet')} style={{ cursor: 'pointer' }}>
          <div className="between" style={{ marginBottom: 8 }}>
            <div><div className="tiny mute2">CALORIES</div><div style={{ fontWeight: 800, fontSize: 20 }}>{kcalEaten} <span className="tiny muted">/ {nutrition.dailyCalories}</span></div></div>
            <div style={{ textAlign: 'right' }}><div className="tiny mute2">PROTEIN</div><div style={{ fontWeight: 800, fontSize: 20 }}>{proteinEaten} <span className="tiny muted">/ {nutrition.dailyProtein}g</span></div></div>
          </div>
          <div className="bar"><span style={{ width: `${Math.min(100, nutrition.dailyCalories ? (kcalEaten / nutrition.dailyCalories) * 100 : 0)}%` }} /></div>
        </div>
      ) : (
        <div className="card" onClick={() => nav('/diet')} style={{ cursor: 'pointer' }}>
          <div className="center">
            <div className="icon-badge">🥗</div>
            <div><h3>Set up your food tracker</h3><div className="small muted">Get a diet plan for your goal physique</div></div>
          </div>
        </div>
      )}

      {/* Splits */}
      <div className="section-title">
        <h2>Your splits</h2>
        <span className="link small" onClick={() => nav('/splits')}>See all</span>
      </div>
      {splits.length === 0 ? (
        <div className="card" onClick={() => nav('/splits')} style={{ cursor: 'pointer' }}>
          <div className="center">
            <div className="icon-badge">➕</div>
            <div>
              <h3>Add your first split</h3>
              <div className="small muted">PPL, Upper/Lower, Bro split & more</div>
            </div>
          </div>
        </div>
      ) : (
        splits.slice(0, 3).map((s) => (
          <div key={s.id} className="rowcard" onClick={() => nav(`/splits/${s.id}`)} style={{ cursor: 'pointer' }}>
            <div className="icon-badge">🏋️</div>
            <div style={{ flex: 1 }}>
              <h3>{s.name}</h3>
              <div className="small muted">{s.days.length} days · {s.days.reduce((n, d) => n + d.exercises.length, 0)} exercises</div>
            </div>
            <span style={{ color: 'var(--text-mute)', width: 18 }}><IconChevron /></span>
          </div>
        ))
      )}

      {/* Recent */}
      <div className="section-title">
        <h2>Recent workouts</h2>
        <span className="link small" onClick={() => nav('/calendar')}>History</span>
      </div>
      {recent.length === 0 ? (
        <div className="card muted small">No workouts logged yet. Start one from a split!</div>
      ) : (
        recent.map((w) => (
          <div key={w.id} className="rowcard" onClick={() => nav(`/day/${w.date}`)} style={{ cursor: 'pointer' }}>
            <div className="icon-badge"><IconFlame /></div>
            <div style={{ flex: 1 }}>
              <h3>{w.title}</h3>
              <div className="small muted">{relativeDay(w.date)} · {w.exercises.length} exercises · {totalSets(w)} sets</div>
            </div>
            <span style={{ color: 'var(--text-mute)', width: 18 }}><IconChevron /></span>
          </div>
        ))
      )}
    </div>
  );
}

function Metric({ k, v, u }: { k: string; v: string; u: string }) {
  return (
    <div>
      <div className="tiny mute2">{k.toUpperCase()}</div>
      <div style={{ fontSize: 20, fontWeight: 800 }}>{v} <span className="tiny muted" style={{ fontWeight: 600 }}>{u}</span></div>
    </div>
  );
}

function totalSets(w: { exercises: { sets: unknown[] }[] }) {
  return w.exercises.reduce((n, e) => n + e.sets.length, 0);
}

function computeStreak(dates: string[]): number {
  const set = new Set(dates);
  let streak = 0;
  const d = new Date();
  // allow today OR yesterday to start the streak
  if (!set.has(todayISO(d))) d.setDate(d.getDate() - 1);
  while (set.has(todayISO(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
