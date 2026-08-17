import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore, uid } from '../store/StoreContext';
import type { Split, SplitDay, DayExercise, Workout } from '../types';
import { EXERCISES, MUSCLE_EMOJI } from '../data/exercises';
import type { MuscleGroup } from '../types';
import { todayISO } from '../lib/date';
import { IconTrash, IconPlus } from '../components/Icons';
import ExerciseGuide from '../components/ExerciseGuide';

export default function SplitEditor() {
  const { id } = useParams();
  const nav = useNavigate();
  const { splits, updateSplit, deleteSplit, addWorkout } = useStore();
  const split = splits.find((s) => s.id === id);

  const [activeDay, setActiveDay] = useState(0);
  const [picker, setPicker] = useState<{ dayId: string; replaceSlotId?: string } | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [guideFor, setGuideFor] = useState<DayExercise | null>(null);

  if (!split) return <div className="screen"><p className="muted">Split not found.</p></div>;
  const day = split.days[Math.min(activeDay, split.days.length - 1)];

  const save = (next: Split) => updateSplit(next);

  function renameSplit(name: string) { save({ ...split!, name }); }

  function addDay() {
    const d: SplitDay = { id: uid(), name: `Day ${split!.days.length + 1}`, exercises: [] };
    save({ ...split!, days: [...split!.days, d] });
    setActiveDay(split!.days.length);
  }
  function renameDay(dayId: string, name: string) {
    save({ ...split!, days: split!.days.map((d) => (d.id === dayId ? { ...d, name } : d)) });
  }
  function deleteDay(dayId: string) {
    if (split!.days.length <= 1) return;
    const days = split!.days.filter((d) => d.id !== dayId);
    save({ ...split!, days });
    setActiveDay(0);
  }
  function mutateDay(dayId: string, fn: (d: SplitDay) => SplitDay) {
    save({ ...split!, days: split!.days.map((d) => (d.id === dayId ? fn(d) : d)) });
  }
  function updateSlot(dayId: string, slotId: string, patch: Partial<DayExercise>) {
    mutateDay(dayId, (d) => ({ ...d, exercises: d.exercises.map((e) => (e.id === slotId ? { ...e, ...patch } : e)) }));
  }
  function removeSlot(dayId: string, slotId: string) {
    mutateDay(dayId, (d) => ({ ...d, exercises: d.exercises.filter((e) => e.id !== slotId) }));
  }
  function moveSlot(dayId: string, slotId: string, dir: -1 | 1) {
    mutateDay(dayId, (d) => {
      const i = d.exercises.findIndex((e) => e.id === slotId);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= d.exercises.length) return d;
      const arr = [...d.exercises];
      [arr[i], arr[j]] = [arr[j], arr[i]];
      return { ...d, exercises: arr };
    });
  }
  function pickExercise(exId: string) {
    if (!picker) return;
    const ex = EXERCISES.find((e) => e.id === exId)!;
    if (picker.replaceSlotId) {
      updateSlot(picker.dayId, picker.replaceSlotId, { exerciseId: ex.id, name: ex.name, muscle: ex.muscle });
    } else {
      const slot: DayExercise = { id: uid(), exerciseId: ex.id, name: ex.name, muscle: ex.muscle, sets: 3, reps: '8-12' };
      mutateDay(picker.dayId, (d) => ({ ...d, exercises: [...d.exercises, slot] }));
    }
    setPicker(null);
  }

  function startWorkout(d: SplitDay) {
    const w: Workout = {
      id: uid(),
      date: todayISO(),
      splitId: split!.id,
      splitDayId: d.id,
      title: `${d.name} Day`,
      createdAt: new Date().toISOString(),
      exercises: d.exercises.map((e) => ({
        id: uid(),
        exerciseId: e.exerciseId,
        name: e.name,
        muscle: e.muscle,
        sets: Array.from({ length: e.sets }, () => ({ weight: 0, reps: 0, done: false })),
      })),
    };
    addWorkout(w);
    nav(`/session/${w.id}`);
  }

  return (
    <div className="screen">
      <div className="center" style={{ marginBottom: 16 }}>
        <button className="back-btn" onClick={() => nav('/splits')}>‹</button>
        {editingName ? (
          <input
            autoFocus value={split.name}
            onChange={(e) => renameSplit(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
            style={{ flex: 1 }}
          />
        ) : (
          <h1 style={{ flex: 1 }} onClick={() => setEditingName(true)}>{split.name}</h1>
        )}
      </div>

      {/* Day tabs */}
      <div className="row-chips">
        {split.days.map((d, i) => (
          <span key={d.id} className={`chip ${i === activeDay ? 'active' : ''}`} onClick={() => setActiveDay(i)}>
            {d.name}
          </span>
        ))}
        <span className="chip" onClick={addDay}><IconPlus /></span>
      </div>

      {/* Day header */}
      <div className="between mt16" style={{ marginBottom: 4 }}>
        <input
          value={day.name}
          onChange={(e) => renameDay(day.id, e.target.value)}
          style={{ fontWeight: 800, fontSize: 18, background: 'transparent', border: 'none', padding: 0, width: '60%' }}
        />
        {split.days.length > 1 && (
          <button className="chip" onClick={() => deleteDay(day.id)} style={{ color: 'var(--bad)' }}>Delete day</button>
        )}
      </div>
      <div className="small muted" style={{ marginBottom: 12 }}>{day.exercises.length} exercises</div>

      {/* Exercises */}
      {day.exercises.map((e, i) => (
        <div key={e.id} className="rowcard" style={{ flexWrap: 'wrap' }}>
          <div className="icon-badge">{MUSCLE_EMOJI[e.muscle]}</div>
          <div style={{ flex: 1, minWidth: 120, cursor: 'pointer' }} onClick={() => setGuideFor(e)}>
            <h3>{e.name}</h3>
            <div className="tiny mute2"><span style={{ textTransform: 'capitalize' }}>{e.muscle}</span> · How to do it ›</div>
          </div>
          <div className="center" style={{ gap: 6 }}>
            <div className="col" style={{ alignItems: 'center' }}>
              <input value={e.sets} onChange={(ev) => updateSlot(day.id, e.id, { sets: Math.max(1, +ev.target.value || 1) })}
                type="number" style={{ width: 46, textAlign: 'center', padding: '8px 4px' }} />
              <span className="tiny mute2">sets</span>
            </div>
            <div className="col" style={{ alignItems: 'center' }}>
              <input value={e.reps} onChange={(ev) => updateSlot(day.id, e.id, { reps: ev.target.value })}
                style={{ width: 60, textAlign: 'center', padding: '8px 4px' }} />
              <span className="tiny mute2">reps</span>
            </div>
          </div>
          <div className="center" style={{ width: '100%', justifyContent: 'flex-end', gap: 6, marginTop: 4 }}>
            <button className="chip" onClick={() => moveSlot(day.id, e.id, -1)} disabled={i === 0}>↑</button>
            <button className="chip" onClick={() => moveSlot(day.id, e.id, 1)} disabled={i === day.exercises.length - 1}>↓</button>
            <button className="chip" onClick={() => setPicker({ dayId: day.id, replaceSlotId: e.id })}>Swap</button>
            <button className="chip" style={{ color: 'var(--bad)' }} onClick={() => removeSlot(day.id, e.id)}><IconTrash /></button>
          </div>
        </div>
      ))}

      <button className="btn ghost block mt12" onClick={() => setPicker({ dayId: day.id })}><IconPlus /> Add exercise</button>

      <button className="btn block mt16" onClick={() => startWorkout(day)} disabled={day.exercises.length === 0}>
        Start {day.name} workout →
      </button>

      <button className="btn ghost block mt16" style={{ color: 'var(--bad)', borderColor: 'transparent' }}
        onClick={() => { deleteSplit(split.id); nav('/splits'); }}>
        Delete this split
      </button>

      {picker && <ExercisePicker onPick={pickExercise} onClose={() => setPicker(null)} replace={!!picker.replaceSlotId} />}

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

function ExercisePicker({ onPick, onClose, replace }: { onPick: (id: string) => void; onClose: () => void; replace: boolean }) {
  const [q, setQ] = useState('');
  const [muscle, setMuscle] = useState<MuscleGroup | 'all'>('all');
  const muscles = useMemo(() => Array.from(new Set(EXERCISES.map((e) => e.muscle))), []);
  const filtered = EXERCISES.filter(
    (e) => (muscle === 'all' || e.muscle === muscle) && e.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <h2>{replace ? 'Swap exercise' : 'Add exercise'}</h2>
        <input className="mt12" placeholder="Search exercises…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="row-chips mt12">
          <span className={`chip ${muscle === 'all' ? 'active' : ''}`} onClick={() => setMuscle('all')}>All</span>
          {muscles.map((mm) => (
            <span key={mm} className={`chip ${muscle === mm ? 'active' : ''}`} onClick={() => setMuscle(mm)} style={{ textTransform: 'capitalize' }}>{mm}</span>
          ))}
        </div>
        <div className="mt12">
          {filtered.map((e) => (
            <div key={e.id} className="rowcard" onClick={() => onPick(e.id)} style={{ cursor: 'pointer' }}>
              <div className="icon-badge">{MUSCLE_EMOJI[e.muscle]}</div>
              <div style={{ flex: 1 }}>
                <h3>{e.name}</h3>
                <div className="tiny mute2" style={{ textTransform: 'capitalize' }}>{e.muscle}</div>
              </div>
              <span className="link">{replace ? 'Swap' : 'Add'}</span>
            </div>
          ))}
          {filtered.length === 0 && <div className="muted small mt12">No matches.</div>}
        </div>
      </div>
    </div>
  );
}
