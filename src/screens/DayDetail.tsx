import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { MUSCLE_EMOJI } from '../data/exercises';
import { prettyDate } from '../lib/date';

export default function DayDetail() {
  const { date } = useParams();
  const nav = useNavigate();
  const { workouts } = useStore();
  const dayWorkouts = workouts.filter((w) => w.date === date);

  return (
    <div className="screen">
      <div className="center" style={{ marginBottom: 16 }}>
        <button className="back-btn" onClick={() => nav(-1)}>‹</button>
        <div>
          <div className="hi">Workout log</div>
          <h1 style={{ fontSize: 22 }}>{date ? prettyDate(date) : ''}</h1>
        </div>
      </div>

      {dayWorkouts.length === 0 ? (
        <div className="empty-state"><div className="emoji">🗓️</div><h3>No workout on this day</h3></div>
      ) : dayWorkouts.map((w) => {
        const doneSets = w.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
        const volume = w.exercises.reduce((v, e) => v + e.sets.filter((s) => s.done).reduce((sv, s) => sv + s.weight * s.reps, 0), 0);
        return (
          <div key={w.id}>
            <div className="card" style={{ background: 'var(--grad-hero)' }}>
              <div className="between">
                <div>
                  <h2>{w.title}</h2>
                  <div className="small muted">{w.exercises.length} exercises · {doneSets} sets</div>
                </div>
                {!w.completedAt && <span className="tag" style={{ color: 'var(--warn)' }}>in progress</span>}
              </div>
              <div className="grid3 mt12">
                <div className="stat"><div className="k">Sets</div><div className="v">{doneSets}</div></div>
                <div className="stat"><div className="k">Volume</div><div className="v">{volume.toLocaleString()}</div><div className="u">kg</div></div>
                <div className="stat"><div className="k">Exercises</div><div className="v">{w.exercises.length}</div></div>
              </div>
              {!w.completedAt && (
                <button className="btn block mt12" onClick={() => nav(`/session/${w.id}`)}>Continue workout →</button>
              )}
            </div>

            {w.exercises.map((e) => (
              <div key={e.id} className="card mt12">
                <div className="center" style={{ marginBottom: 10 }}>
                  <div className="icon-badge">{MUSCLE_EMOJI[e.muscle]}</div>
                  <div><h3>{e.name}</h3><div className="tiny mute2" style={{ textTransform: 'capitalize' }}>{e.muscle}</div></div>
                </div>
                {e.sets.map((s, i) => (
                  <div key={i} className="between" style={{ padding: '7px 4px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                    <span className="small mute2">Set {i + 1}</span>
                    <span className="small" style={{ fontWeight: 700, opacity: s.done ? 1 : .4 }}>
                      {s.weight} kg × {s.reps} {s.done ? '✓' : '—'}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
