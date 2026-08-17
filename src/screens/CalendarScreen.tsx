import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { monthMatrix, monthLabel, WEEK_DOW, todayISO } from '../lib/date';

export default function CalendarScreen() {
  const { workouts } = useStore();
  const nav = useNavigate();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  // map date -> workout count (any logged workout)
  const byDate = useMemo(() => {
    const m: Record<string, number> = {};
    for (const w of workouts) m[w.date] = (m[w.date] || 0) + 1;
    return m;
  }, [workouts]);

  const weeks = monthMatrix(year, month);
  const today = todayISO();

  function shift(delta: number) {
    let mth = month + delta, yr = year;
    if (mth < 0) { mth = 11; yr--; } else if (mth > 11) { mth = 0; yr++; }
    setMonth(mth); setYear(yr);
  }

  const iso = (d: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const monthCount = Object.keys(byDate).filter((d) => d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length;
  const recent = [...workouts].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  return (
    <div className="screen">
      <div className="top">
        <div>
          <div className="hi">Track record</div>
          <div className="name">History</div>
        </div>
      </div>

      <div className="card">
        <div className="between" style={{ marginBottom: 14 }}>
          <button className="back-btn" onClick={() => shift(-1)}>‹</button>
          <h2>{monthLabel(year, month)}</h2>
          <button className="back-btn" onClick={() => shift(1)}>›</button>
        </div>
        <div className="cal-grid" style={{ marginBottom: 6 }}>
          {WEEK_DOW.map((d, i) => <div key={i} className="cal-dow">{d}</div>)}
        </div>
        {weeks.map((week, wi) => (
          <div className="cal-grid" key={wi} style={{ marginBottom: 6 }}>
            {week.map((d, di) => {
              if (d === null) return <div key={di} className="cal-cell empty" />;
              const date = iso(d);
              const has = byDate[date];
              const isToday = date === today;
              return (
                <div key={di}
                  className={`cal-cell ${has ? 'done' : ''} ${isToday ? 'today' : ''}`}
                  onClick={() => has && nav(`/day/${date}`)}
                  style={{ cursor: has ? 'pointer' : 'default' }}>
                  {d}
                  {has ? <span className="dot" /> : null}
                </div>
              );
            })}
          </div>
        ))}
        <div className="tiny mute2 mt12" style={{ textAlign: 'center' }}>{monthCount} training days this month</div>
      </div>

      <div className="section-title"><h2>Latest sessions</h2></div>
      {recent.length === 0 ? (
        <div className="card muted small">Nothing logged yet.</div>
      ) : recent.map((w) => (
        <div key={w.id} className="rowcard" onClick={() => nav(`/day/${w.date}`)} style={{ cursor: 'pointer' }}>
          <div className="icon-badge">🏋️</div>
          <div style={{ flex: 1 }}>
            <h3>{w.title}</h3>
            <div className="small muted">{w.date} · {w.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0)} sets{w.completedAt ? '' : ' · in progress'}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
