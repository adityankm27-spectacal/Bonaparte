import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, emptyDay, uid } from '../store/StoreContext';
import type { MealKey, DayFood, FoodEntry } from '../types';
import { MEALS, MEAL_LABEL, MEAL_EMOJI } from '../lib/nutrition';
import { todayISO, relativeDay } from '../lib/date';
import Ring from '../components/Ring';
import FoodSearch from '../components/FoodSearch';
import EditFoodEntry from '../components/EditFoodEntry';
import { IconPlus, IconTrash } from '../components/Icons';

export default function DietScreen() {
  const { nutrition, foodLog, addFood, updateFood, removeFood, setDayFood } = useStore();
  const nav = useNavigate();
  const [date, setDate] = useState(todayISO());
  const [adding, setAdding] = useState<MealKey | null>(null);
  const [editing, setEditing] = useState<{ meal: MealKey; entry: FoodEntry } | null>(null);

  if (!nutrition) {
    return (
      <div className="screen">
        <div className="top"><div><div className="hi">Nutrition</div><div className="name">Food Tracker</div></div></div>
        <div className="empty-state">
          <div className="emoji">🥗</div>
          <h3>Set up your diet plan</h3>
          <p className="small">Pick your target physique and we'll recommend your goal weight, daily calories & protein, and a starter meal plan.</p>
          <button className="btn mt16" onClick={() => nav('/diet/setup')}>Create my plan</button>
        </div>
      </div>
    );
  }

  const day: DayFood = foodLog[date] ?? emptyDay();
  const allEntries = MEALS.flatMap((m) => day[m]);
  const kcal = allEntries.reduce((n, e) => n + e.kcal, 0);
  const protein = allEntries.reduce((n, e) => n + e.protein, 0);
  const isEmpty = allEntries.length === 0;

  function shiftDate(delta: number) {
    const d = new Date(date + 'T00:00:00');
    d.setDate(d.getDate() + delta);
    setDate(todayISO(d));
  }

  function loadPlan() {
    const next = emptyDay();
    for (const m of nutrition!.plan) {
      next[m.meal] = m.items.map((it) => ({ ...it, id: uid() }));
    }
    setDayFood(date, next);
  }

  return (
    <div className="screen">
      <div className="top">
        <div><div className="hi">Food Tracker</div><div className="name">Nutrition</div></div>
        <button className="btn ghost sm" onClick={() => nav('/diet/setup')}>Edit plan</button>
      </div>

      {/* date switch */}
      <div className="between" style={{ marginBottom: 14 }}>
        <button className="back-btn" onClick={() => shiftDate(-1)}>‹</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 800 }}>{relativeDay(date)}</div>
          <div className="tiny mute2">{date}</div>
        </div>
        <button className="back-btn" onClick={() => shiftDate(1)} disabled={date >= todayISO()} style={{ opacity: date >= todayISO() ? .4 : 1 }}>›</button>
      </div>

      {/* rings */}
      <div className="card" style={{ background: 'var(--grad-hero)' }}>
        <div className="between" style={{ padding: '4px 10px' }}>
          <Ring value={kcal} max={nutrition.dailyCalories} label="Calories" unit="kcal" />
          <Ring value={protein} max={nutrition.dailyProtein} label="Protein" unit="g" />
        </div>
        <div className="grid3 mt12">
          <div className="stat"><div className="k">Eaten</div><div className="v">{kcal}</div><div className="u">kcal</div></div>
          <div className="stat"><div className="k">Left</div><div className="v">{Math.max(0, nutrition.dailyCalories - kcal)}</div><div className="u">kcal</div></div>
          <div className="stat"><div className="k">Protein</div><div className="v">{protein}</div><div className="u">/ {nutrition.dailyProtein}g</div></div>
        </div>
      </div>

      {isEmpty && (
        <button className="btn ghost block mt16" onClick={loadPlan}>✨ Load recommended plan for this day</button>
      )}

      {/* meals */}
      {MEALS.map((m) => {
        const items = day[m];
        const mkcal = items.reduce((n, e) => n + e.kcal, 0);
        return (
          <div key={m} className="card mt16" style={{ padding: 16 }}>
            <div className="between" style={{ marginBottom: items.length ? 10 : 0 }}>
              <div className="center">
                <span style={{ fontSize: 20 }}>{MEAL_EMOJI[m]}</span>
                <h3>{MEAL_LABEL[m]}</h3>
              </div>
              <span className="tiny mute2">{mkcal} kcal</span>
            </div>
            {items.map((e) => (
              <div key={e.id} className="between" style={{ padding: '8px 0', borderTop: '1px solid var(--line)' }}>
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setEditing({ meal: m, entry: e })}>
                  <div className="small" style={{ fontWeight: 600 }}>{e.name}</div>
                  <div className="tiny mute2">{e.count && e.unitLabel ? `${e.count} ${e.unitLabel}${e.count === 1 ? '' : 's'} · ` : e.grams ? `${e.grams}g · ` : ''}{e.kcal} kcal · {e.protein}g protein</div>
                </div>
                <button className="chip" style={{ padding: 8, color: 'var(--text-mute)' }} onClick={() => removeFood(date, m, e.id)}><IconTrash /></button>
              </div>
            ))}
            <button className="btn ghost sm block mt12" onClick={() => setAdding(m)}><IconPlus /> Add food</button>
          </div>
        );
      })}

      {adding && (
        <FoodSearch
          onAdd={(entry) => addFood(date, adding, entry)}
          onClose={() => setAdding(null)}
        />
      )}

      {editing && (
        <EditFoodEntry
          entry={editing.entry}
          onSave={(entry) => updateFood(date, editing.meal, entry)}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
