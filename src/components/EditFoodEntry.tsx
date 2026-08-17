import { useState } from 'react';
import type { FoodEntry } from '../types';

export default function EditFoodEntry({ entry, onSave, onClose }: { entry: FoodEntry; onSave: (e: FoodEntry) => void; onClose: () => void }) {
  const isCount = !!(entry.count && entry.unitLabel);
  const isWeight = !isCount && !!entry.grams;
  const round1 = (n: number) => Math.round(n * 10) / 10;

  const [count, setCount] = useState(entry.count ?? 1);
  const [grams, setGrams] = useState(entry.grams ?? 100);
  const [kcal, setKcal] = useState(String(entry.kcal));
  const [protein, setProtein] = useState(String(entry.protein));

  // per-unit rates derived from the entry as originally logged, so edits scale correctly
  const kcalPerUnit = isCount && entry.count ? entry.kcal / entry.count : 0;
  const proteinPerUnit = isCount && entry.count ? entry.protein / entry.count : 0;
  const kcalPerGram = isWeight && entry.grams ? entry.kcal / entry.grams : 0;
  const proteinPerGram = isWeight && entry.grams ? entry.protein / entry.grams : 0;

  const live = isCount
    ? { kcal: Math.round(kcalPerUnit * count), protein: round1(proteinPerUnit * count) }
    : isWeight
      ? { kcal: Math.round(kcalPerGram * grams), protein: round1(proteinPerGram * grams) }
      : { kcal: Math.round(+kcal || 0), protein: round1(+protein || 0) };

  function save() {
    if (live.kcal <= 0) return;
    onSave({
      ...entry,
      kcal: live.kcal,
      protein: live.protein,
      count: isCount ? count : undefined,
      grams: isCount ? undefined : isWeight ? grams : undefined,
    });
    onClose();
  }

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <h2>Edit entry</h2>
        <h3 style={{ marginTop: 8 }}>{entry.name}</h3>

        {isCount ? (
          <div className="field mt12">
            <label>Count ({entry.unitLabel}{count === 1 ? '' : 's'})</label>
            <input autoFocus type="number" inputMode="numeric" value={count} onChange={(e) => setCount(Math.max(0, +e.target.value || 0))} />
          </div>
        ) : isWeight ? (
          <div className="field mt12">
            <label>Amount (grams)</label>
            <input autoFocus type="number" inputMode="numeric" value={grams} onChange={(e) => setGrams(Math.max(0, +e.target.value || 0))} />
          </div>
        ) : (
          <>
            <div className="field mt12">
              <label>Calories (kcal)</label>
              <input autoFocus type="number" inputMode="numeric" value={kcal} onChange={(e) => setKcal(e.target.value)} />
            </div>
            <div className="field">
              <label>Protein (g)</label>
              <input type="number" inputMode="decimal" value={protein} onChange={(e) => setProtein(e.target.value)} />
            </div>
          </>
        )}

        {(isCount || isWeight) && (
          <div className="card mt16" style={{ background: 'var(--grad-hero)' }}>
            <div className="grid2">
              <div><div className="tiny mute2">CALORIES</div><div className="big-num" style={{ fontSize: 32 }}>{live.kcal}</div><div className="tiny muted">kcal</div></div>
              <div><div className="tiny mute2">PROTEIN</div><div className="big-num" style={{ fontSize: 32 }}>{live.protein}</div><div className="tiny muted">grams</div></div>
            </div>
          </div>
        )}

        <button className="btn block mt16" onClick={save} disabled={live.kcal <= 0}>Save changes</button>
      </div>
    </div>
  );
}
