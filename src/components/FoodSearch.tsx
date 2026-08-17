import { useEffect, useRef, useState } from 'react';
import type { FoodItem, FoodEntry } from '../types';
import { searchFoods, portionMacros, FOOD_PROVIDER } from '../lib/foodApi';
import { matchCountableUnit } from '../data/countableUnits';
import { matchCuratedFoods } from '../data/curatedFoods';
import { uid, useStore } from '../store/StoreContext';
import { getRecentFoods } from '../lib/recentFoods';

export default function FoodSearch({ onAdd, onClose }: { onAdd: (e: FoodEntry) => void; onClose: () => void }) {
  const { foodLog } = useStore();
  const recents = getRecentFoods(foodLog);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [picked, setPicked] = useState<FoodItem | null>(null);
  const [grams, setGrams] = useState(100);
  const [mode, setMode] = useState<'weight' | 'count' | 'ingredient'>('weight');
  const [count, setCount] = useState(1);
  const [ingredientCount, setIngredientCount] = useState(1);
  const [manual, setManual] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualKcal, setManualKcal] = useState('');
  const [manualProtein, setManualProtein] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const countable = picked ? matchCountableUnit(picked.name) : null;
  const effectiveGrams = mode === 'count' && countable ? Math.max(0, count) * countable.unitGrams : grams;
  const round1 = (n: number) => Math.round(n * 10) / 10;

  // debounced search
  useEffect(() => {
    if (q.trim().length < 2) { setResults([]); setError(''); return; }
    const t = setTimeout(async () => {
      abortRef.current?.abort();
      const ac = new AbortController();
      abortRef.current = ac;
      setLoading(true); setError('');
      const curated = matchCuratedFoods(q);
      setResults(curated);
      try {
        const r = await searchFoods(q, ac.signal);
        const curatedIds = new Set(curated.map((f) => f.id));
        setResults([...curated, ...r.filter((f) => !curatedIds.has(f.id))]);
        if (curated.length === 0 && r.length === 0) setError('No foods found. Try a simpler term.');
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setError('Search failed. Check your connection.');
      } finally {
        setLoading(false);
      }
    }, 450);
    return () => clearTimeout(t);
  }, [q]);

  function choose(f: FoodItem) {
    setPicked(f);
    const c = matchCountableUnit(f.name);
    if (f.ingredient) {
      setMode('ingredient');
      setIngredientCount(f.ingredient.defaultCount);
    } else if (c) {
      setMode('count');
      setCount(1);
    } else {
      setMode('weight');
      setGrams(f.servingGrams && f.servingGrams > 0 ? Math.round(f.servingGrams) : 100);
    }
  }

  function confirm() {
    if (!picked) return;
    if (mode === 'ingredient' && picked.ingredient) {
      const ing = picked.ingredient;
      const n = Math.max(0, ingredientCount);
      onAdd({
        id: uid(),
        foodId: picked.id,
        name: picked.name,
        brand: picked.brand,
        kcal: Math.round(ing.baseKcal + n * ing.kcalPerUnit),
        protein: round1(ing.baseProtein + n * ing.proteinPerUnit),
        count: n,
        unitLabel: ing.label,
      });
      onClose();
      return;
    }
    const { kcal, protein } = portionMacros(picked, effectiveGrams);
    onAdd({
      id: uid(),
      foodId: picked.id,
      name: picked.name,
      brand: picked.brand,
      grams: effectiveGrams,
      kcal,
      protein,
      count: mode === 'count' && countable ? count : undefined,
      unitLabel: mode === 'count' && countable ? countable.unitLabel : undefined,
    });
    onClose();
  }

  const live = !picked ? null
    : mode === 'ingredient' && picked.ingredient
      ? { kcal: Math.round(picked.ingredient.baseKcal + Math.max(0, ingredientCount) * picked.ingredient.kcalPerUnit), protein: round1(picked.ingredient.baseProtein + Math.max(0, ingredientCount) * picked.ingredient.proteinPerUnit) }
      : portionMacros(picked, effectiveGrams);

  function confirmManual() {
    const kcal = Math.round(+manualKcal || 0);
    const protein = Math.round((+manualProtein || 0) * 10) / 10;
    if (!manualName.trim() || kcal <= 0) return;
    onAdd({ id: uid(), foodId: `manual-${uid()}`, name: manualName.trim(), kcal, protein });
    onClose();
  }

  function quickAdd(recent: FoodEntry) {
    onAdd({ ...recent, id: uid() });
    onClose();
  }

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />

        {manual ? (
          <>
            <div className="center" style={{ marginBottom: 4 }}>
              <button className="back-btn" onClick={() => setManual(false)}>‹</button>
              <h2 style={{ flex: 1 }}>Enter manually</h2>
            </div>
            <p className="small muted" style={{ marginBottom: 12 }}>Log a food with your own calories & protein.</p>
            <div className="field">
              <label>Food name</label>
              <input autoFocus placeholder="e.g. Homemade sandwich" value={manualName} onChange={(e) => setManualName(e.target.value)} />
            </div>
            <div className="field">
              <label>Calories (kcal)</label>
              <input type="number" inputMode="numeric" placeholder="0" value={manualKcal} onChange={(e) => setManualKcal(e.target.value)} />
            </div>
            <div className="field">
              <label>Protein (g)</label>
              <input type="number" inputMode="decimal" placeholder="0" value={manualProtein} onChange={(e) => setManualProtein(e.target.value)} />
            </div>
            <button className="btn block mt16" onClick={confirmManual} disabled={!manualName.trim() || +manualKcal <= 0}>Add to log</button>
          </>
        ) : !picked ? (
          <>
            <h2>Add food</h2>
            <p className="small muted" style={{ marginBottom: 12 }}>Search the online food database — calories & protein fill in automatically.</p>
            <input autoFocus placeholder="Search e.g. paneer, oats, chicken…" value={q} onChange={(e) => setQ(e.target.value)} />
            {loading && <div className="muted small mt12">Searching…</div>}
            {error && <div className="muted small mt12">{error}</div>}
            {q.trim().length < 2 && recents.length > 0 && (
              <div className="mt12">
                <div className="tiny mute2" style={{ marginBottom: 6 }}>RECENT</div>
                {recents.map((r) => (
                  <div key={r.id} className="rowcard" onClick={() => quickAdd(r)} style={{ cursor: 'pointer' }}>
                    <div style={{ flex: 1 }}>
                      <h3>{r.name}</h3>
                      <div className="tiny mute2">{r.count && r.unitLabel ? `${r.count} ${r.unitLabel}${r.count === 1 ? '' : 's'} · ` : r.grams ? `${r.grams}g · ` : ''}{r.kcal} kcal · {r.protein}g protein</div>
                    </div>
                    <span className="link">+ Add</span>
                  </div>
                ))}
              </div>
            )}
            <div className="mt12">
              {results.map((f) => (
                <div key={f.id} className="rowcard" onClick={() => choose(f)} style={{ cursor: 'pointer' }}>
                  <div style={{ flex: 1 }}>
                    <h3>{f.name}{f.recommended ? <span className="chip" style={{ marginLeft: 8, padding: '2px 8px', fontSize: 11 }}>★ Recommended</span> : null}</h3>
                    <div className="tiny mute2">{f.brand ? `${f.brand} · ` : ''}{f.kcalPer100g} kcal · {f.proteinPer100g}g protein <span className="mute2">/ 100g</span></div>
                  </div>
                  <span className="link">Pick</span>
                </div>
              ))}
            </div>
            <button className="btn ghost sm block mt16" onClick={() => setManual(true)}>Can't find it? Enter manually</button>
          </>
        ) : (
          <>
            <div className="center" style={{ marginBottom: 4 }}>
              <button className="back-btn" onClick={() => setPicked(null)}>‹</button>
              <h2 style={{ flex: 1 }}>Portion</h2>
            </div>
            <h3 style={{ marginTop: 8 }}>{picked.name}{picked.recommended ? <span className="chip" style={{ marginLeft: 8, padding: '2px 8px', fontSize: 11 }}>★ Recommended</span> : null}</h3>
            <div className="tiny mute2" style={{ marginBottom: 14 }}>{picked.brand ? `${picked.brand} · ` : ''}{picked.kcalPer100g} kcal · {picked.proteinPer100g}g protein / 100g</div>

            {mode === 'ingredient' && picked.ingredient ? (
              <>
                <div className="field">
                  <label>Number of {picked.ingredient.label}{ingredientCount === 1 ? '' : 's'} used</label>
                  <input type="number" inputMode="numeric" value={ingredientCount} onChange={(e) => setIngredientCount(Math.max(0, +e.target.value || 0))} />
                </div>
                <div className="row-chips" style={{ marginBottom: 8 }}>
                  {[1, 2, 3, 4].map((n) => (
                    <span key={n} className="chip" onClick={() => setIngredientCount(n)}>{n}</span>
                  ))}
                </div>
              </>
            ) : mode === 'count' && countable ? (
              <>
                <div className="field">
                  <label>Count ({countable.unitLabel}{count === 1 ? '' : 's'})</label>
                  <input type="number" inputMode="numeric" value={count} onChange={(e) => setCount(Math.max(0, +e.target.value || 0))} />
                </div>
                <div className="row-chips" style={{ marginBottom: 4 }}>
                  {[1, 2, 3, 4].map((n) => (
                    <span key={n} className="chip" onClick={() => setCount(n)}>{n}</span>
                  ))}
                </div>
                <div className="tiny mute2" style={{ marginBottom: 8 }}>
                  ≈ {Math.round(effectiveGrams)}g · <span className="link" onClick={() => { setMode('weight'); setGrams(Math.round(effectiveGrams) || 100); }}>Log by weight instead</span>
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label>Amount (grams)</label>
                  <input type="number" inputMode="numeric" value={grams} onChange={(e) => setGrams(Math.max(0, +e.target.value || 0))} />
                </div>
                <div className="row-chips" style={{ marginBottom: 8 }}>
                  {picked.servingGrams ? <span className="chip" onClick={() => setGrams(Math.round(picked.servingGrams!))}>1 serving ({Math.round(picked.servingGrams)}g)</span> : null}
                  {[50, 100, 150, 200].map((g) => (
                    <span key={g} className="chip" onClick={() => setGrams(g)}>{g}g</span>
                  ))}
                  {countable ? <span className="chip" onClick={() => { setMode('count'); setCount(1); }}>Log by count instead</span> : null}
                </div>
              </>
            )}

            <div className="card" style={{ background: 'var(--grad-hero)' }}>
              <div className="grid2">
                <div><div className="tiny mute2">CALORIES</div><div className="big-num" style={{ fontSize: 32 }}>{live!.kcal}</div><div className="tiny muted">kcal</div></div>
                <div><div className="tiny mute2">PROTEIN</div><div className="big-num" style={{ fontSize: 32 }}>{live!.protein}</div><div className="tiny muted">grams</div></div>
              </div>
            </div>
            <button className="btn block mt16" onClick={confirm} disabled={mode === 'ingredient' ? live!.kcal <= 0 : effectiveGrams <= 0}>Add to log</button>
          </>
        )}
      </div>
    </div>
  );
}
