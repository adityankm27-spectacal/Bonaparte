import { useState } from 'react';
import type { Profile, Sex, Goal, ActivityLevel } from '../types';
import { ACTIVITY, GOAL_ADJUST, maintenanceCalories, targetCalories } from '../lib/calories';

const ACTIVITIES = Object.keys(ACTIVITY) as ActivityLevel[];
const GOALS = Object.keys(GOAL_ADJUST) as Goal[];

export default function ProfileForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial?: Profile | null;
  submitLabel: string;
  onSubmit: (p: Profile) => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [sex, setSex] = useState<Sex>(initial?.sex ?? 'male');
  const [age, setAge] = useState(initial?.age ?? 22);
  const [heightCm, setHeightCm] = useState(initial?.heightCm ?? 175);
  const [weightKg, setWeightKg] = useState(initial?.weightKg ?? 70);
  const [activity, setActivity] = useState<ActivityLevel>(initial?.activity ?? 'moderate');
  const [goal, setGoal] = useState<Goal>(initial?.goal ?? 'maintain');

  const draft: Profile = { name, sex, age, heightCm, weightKg, activity, goal };
  const maint = maintenanceCalories(draft);
  const target = targetCalories(draft);
  const valid = name.trim() && age > 0 && heightCm > 0 && weightKg > 0;

  return (
    <div>
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      </div>

      <div className="field">
        <label>Sex</label>
        <div className="seg">
          <button className={sex === 'male' ? 'active' : ''} onClick={() => setSex('male')}>Male</button>
          <button className={sex === 'female' ? 'active' : ''} onClick={() => setSex('female')}>Female</button>
        </div>
      </div>

      <div className="grid3">
        <div className="field">
          <label>Age</label>
          <input type="number" inputMode="numeric" value={age} onChange={(e) => setAge(+e.target.value)} />
        </div>
        <div className="field">
          <label>Height cm</label>
          <input type="number" inputMode="numeric" value={heightCm} onChange={(e) => setHeightCm(+e.target.value)} />
        </div>
        <div className="field">
          <label>Weight kg</label>
          <input type="number" inputMode="decimal" value={weightKg} onChange={(e) => setWeightKg(+e.target.value)} />
        </div>
      </div>

      <div className="field">
        <label>Activity level</label>
        <select value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}>
          {ACTIVITIES.map((a) => (
            <option key={a} value={a}>{ACTIVITY[a].label} — {ACTIVITY[a].hint}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Goal</label>
        <div className="seg">
          {GOALS.map((g) => (
            <button key={g} className={goal === g ? 'active' : ''} onClick={() => setGoal(g)}>
              {g === 'cut' ? 'Cut' : g === 'bulk' ? 'Bulk' : 'Maintain'}
            </button>
          ))}
        </div>
      </div>

      <div className="card mt16" style={{ background: 'var(--grad-hero)' }}>
        <div className="between">
          <div>
            <div className="tiny mute2">MAINTENANCE</div>
            <div className="big-num grad-text" style={{ fontSize: 40 }}>{maint}</div>
            <div className="tiny muted">kcal / day to stay the same</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="tiny mute2">YOUR TARGET</div>
            <div className="big-num" style={{ fontSize: 40 }}>{target}</div>
            <div className="tiny muted">{GOAL_ADJUST[goal].label}</div>
          </div>
        </div>
      </div>

      <button className="btn block mt16" disabled={!valid} onClick={() => onSubmit(draft)}>
        {submitLabel}
      </button>
    </div>
  );
}
