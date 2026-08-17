import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import type { Workout, LoggedSet, WorkoutExercise } from '../types';
import { MUSCLE_EMOJI } from '../data/exercises';
import { relativeDay } from '../lib/date';
import { IconCheck, IconPlus, IconTrash } from '../components/Icons';
import ExerciseGuide from '../components/ExerciseGuide';

export default function WorkoutSession() {
  const { workoutId } = useParams();
  const nav = useNavigate();
  const { workouts, updateWorkout } = useStore();
  const workout = workouts.find((w) => w.id === workoutId);
  const [guideFor, setGuideFor] = useState<WorkoutExercise | null>(null);

  if (!workout) return <div className="screen"><p className="muted">Workout not found.</p></div>;

  const save = (w: Workout) => updateWorkout(w);

  function setField(exId: string, idx: number, patch: Partial<LoggedSet>) {
    save({
      ...workout!,
      exercises: workout!.exercises.map((e) =>
        e.id === exId ? { ...e, sets: e.sets.map((s, i) => (i === idx ? { ...s, ...patch } : s)) } : e,
      ),
    });
  }
  function addSet(exId: string) {
    save({
      ...workout!,
      exercises: workout!.exercises.map((e) => {
        if (e.id !== exId) return e;
        const last = e.sets[e.sets.length - 1];
        return { ...e, sets: [...e.sets, { weight: last?.weight ?? 0, reps: last?.reps ?? 0, done: false }] };
      }),
    });
  }
  function removeSet(exId: string, idx: number) {
    save({
      ...workout!,
      exercises: workout!.exercises.map((e) =>
        e.id === exId ? { ...e, sets: e.sets.filter((_, i) => i !== idx) } : e,
      ),
    });
  }

  const totalSets = workout.exercises.reduce((n, e) => n + e.sets.length, 0);
  const doneSets = workout.exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
  const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
  const volume = workout.exercises.reduce(
    (v, e) => v + e.sets.filter((s) => s.done).reduce((sv, s) => sv + s.weight * s.reps, 0), 0,
  );

  function finish() {
    save({ ...workout!, completedAt: new Date().toISOString() });
    nav(`/day/${workout!.date}`);
  }

  return (
    <div className="screen" style={{ paddingBottom: 120 }}>
      <div className="center" style={{ marginBottom: 12 }}>
        <button className="back-btn" onClick={() => nav(-1)}>‹</button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 22 }}>{workout.title}</h1>
          <div className="small muted">{relativeDay(workout.date)}</div>
        </div>
      </div>

      {/* progress */}
      <div className="card" style={{ background: 'var(--grad-hero)' }}>
        <div className="between" style={{ marginBottom: 10 }}>
          <div><div className="big-num" style={{ fontSize: 34 }}>{doneSets}<span className="muted" style={{ fontSize: 18 }}>/{totalSets}</span></div><div className="tiny mute2">SETS DONE</div></div>
          <div style={{ textAlign: 'right' }}><div className="big-num" style={{ fontSize: 34 }}>{volume.toLocaleString()}</div><div className="tiny mute2">KG VOLUME</div></div>
        </div>
        <div className="bar"><span style={{ width: `${pct}%` }} /></div>
      </div>

      {workout.exercises.map((e) => (
        <div key={e.id} className="card mt16">
          <div className="center" style={{ marginBottom: 10 }}>
            <div className="icon-badge">{MUSCLE_EMOJI[e.muscle]}</div>
            <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setGuideFor(e)}>
              <h3>{e.name}</h3>
              <div className="tiny mute2"><span style={{ textTransform: 'capitalize' }}>{e.muscle}</span> · How to do it ›</div>
            </div>
          </div>

          <div className="between tiny mute2" style={{ padding: '0 6px 6px' }}>
            <span style={{ width: 30 }}>SET</span>
            <span style={{ flex: 1, textAlign: 'center' }}>KG</span>
            <span style={{ flex: 1, textAlign: 'center' }}>REPS</span>
            <span style={{ width: 70, textAlign: 'right' }}>DONE</span>
          </div>

          {e.sets.map((s, i) => (
            <div key={i} className="center" style={{ gap: 8, marginBottom: 8 }}>
              <div style={{ width: 30, textAlign: 'center', fontWeight: 800, color: 'var(--text-dim)' }}>{i + 1}</div>
              <input type="number" inputMode="decimal" value={s.weight || ''} placeholder="0"
                onChange={(ev) => setField(e.id, i, { weight: +ev.target.value || 0 })}
                style={{ flex: 1, textAlign: 'center', padding: 10 }} />
              <input type="number" inputMode="numeric" value={s.reps || ''} placeholder="0"
                onChange={(ev) => setField(e.id, i, { reps: +ev.target.value || 0 })}
                style={{ flex: 1, textAlign: 'center', padding: 10 }} />
              <button onClick={() => setField(e.id, i, { done: !s.done })}
                style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid var(--line)', flex: 'none',
                  background: s.done ? 'var(--grad-primary)' : 'var(--surface-2)', color: '#fff', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                <span style={{ width: 18, opacity: s.done ? 1 : .35 }}><IconCheck /></span>
              </button>
              <button className="chip" style={{ padding: 8, color: 'var(--text-mute)' }} onClick={() => removeSet(e.id, i)}><IconTrash /></button>
            </div>
          ))}

          <button className="btn ghost sm block mt8" onClick={() => addSet(e.id)}><IconPlus /> Add set</button>
        </div>
      ))}

      <button className="btn block mt24" onClick={finish} disabled={doneSets === 0}>Finish workout ✓</button>

      {guideFor && (
        <ExerciseGuide
          exerciseId={guideFor.exerciseId}
          name={guideFor.name}
          muscle={guideFor.muscle}
          onClose={() => setGuideFor(null)}
        />
      )}
    </div>
  );
}
