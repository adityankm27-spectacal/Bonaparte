import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import type { PhysiqueKey, DietType, Cuisine, NutritionSettings } from '../types';
import {
  PHYSIQUES, PHYSIQUE_BY_KEY, nutritionTargets, targetWeightRange,
  buildPlan, MEALS, MEAL_LABEL, MEAL_EMOJI, dietLabel, cuisineLabel,
} from '../lib/nutrition';

const DIETS: DietType[] = ['nonveg', 'egg', 'veg', 'vegan'];
const CUISINES: Cuisine[] = ['indian', 'western', 'mixed'];

export default function NutritionSetup() {
  const { profile, nutrition, setNutrition } = useStore();
  const nav = useNavigate();

  const [physique, setPhysique] = useState<PhysiqueKey>(nutrition?.physique ?? 'athletic');
  const [dietType, setDietType] = useState<DietType>(nutrition?.dietType ?? 'nonveg');
  const [cuisine, setCuisine] = useState<Cuisine>(nutrition?.cuisine ?? 'mixed');
  const [calories, setCalories] = useState<number>(nutrition?.dailyCalories ?? 0);
  const [protein, setProtein] = useState<number>(nutrition?.dailyProtein ?? 0);
  const [targetW, setTargetW] = useState<number>(nutrition?.targetWeightKg ?? 0);
  const [touched, setTouched] = useState(!!nutrition);

  const rec = useMemo(() => (profile ? nutritionTargets(profile, physique) : null), [profile, physique]);

  // seed values from recommendation the first time or when physique changes (before manual edits)
  function applyPhysique(key: PhysiqueKey) {
    setPhysique(key);
    if (profile) {
      const r = nutritionTargets(profile, key);
      setCalories(r.calories);
      setProtein(r.protein);
      setTargetW(r.goalWeight);
      setTouched(true);
    }
  }

  // initialize once if never touched
  if (!touched && rec && calories === 0) {
    setCalories(rec.calories); setProtein(rec.protein); setTargetW(rec.goalWeight); setTouched(true);
  }

  if (!profile || !rec) return null;
  const [wLow, wHigh] = targetWeightRange(profile.heightCm, PHYSIQUE_BY_KEY[physique]);

  function save() {
    const plan = buildPlan(dietType, cuisine, calories, protein);
    const settings: NutritionSettings = {
      physique, dietType, cuisine, targetWeightKg: targetW,
      dailyCalories: calories, dailyProtein: protein, plan,
    };
    setNutrition(settings);
    nav('/diet');
  }

  const planPreview = buildPlan(dietType, cuisine, calories, protein);
  const planKcal = planPreview.reduce((n, m) => n + m.items.reduce((s, i) => s + i.kcal, 0), 0);
  const planProt = planPreview.reduce((n, m) => n + m.items.reduce((s, i) => s + i.protein, 0), 0);

  return (
    <div className="screen">
      <div className="center" style={{ marginBottom: 16 }}>
        <button className="back-btn" onClick={() => nav(-1)}>‹</button>
        <div><div className="hi">Nutrition</div><h1 style={{ fontSize: 22 }}>Your diet plan</h1></div>
      </div>

      {/* Physique */}
      <h2 style={{ marginBottom: 4 }}>Target physique</h2>
      <p className="small muted" style={{ marginBottom: 12 }}>Pick the look you're chasing — we'll suggest your goal weight and daily targets.</p>
      <div className="grid2">
        {PHYSIQUES.map((p) => (
          <div key={p.key} className="card" onClick={() => applyPhysique(p.key)}
            style={{ cursor: 'pointer', padding: 14, border: physique === p.key ? '1px solid var(--accent)' : undefined, background: physique === p.key ? 'var(--grad-hero)' : undefined }}>
            <div style={{ fontSize: 26 }}>{p.emoji}</div>
            <h3 style={{ marginTop: 6 }}>{p.name}</h3>
            <div className="tiny mute2">{p.blurb}</div>
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div className="hero mt16">
        <div className="tiny mute2">RECOMMENDED GOAL WEIGHT</div>
        <div className="big-num">{targetW}<span style={{ fontSize: 20 }} className="muted"> kg</span></div>
        <div className="small muted">
          Healthy range {wLow}–{wHigh} kg for your height.{' '}
          {rec.direction === 'maintain'
            ? "You're right around this weight — maintain."
            : `To get there, aim to ${rec.direction} ~${rec.deltaKg} kg (you're at ${profile.weightKg} kg).`}
        </div>
        <div className="divider" />
        <div className="grid2">
          <div className="field" style={{ margin: 0 }}>
            <label>Daily calories</label>
            <input type="number" inputMode="numeric" value={calories} onChange={(e) => setCalories(Math.max(0, +e.target.value || 0))} />
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label>Daily protein (g)</label>
            <input type="number" inputMode="numeric" value={protein} onChange={(e) => setProtein(Math.max(0, +e.target.value || 0))} />
          </div>
        </div>
        <div className="field mt12" style={{ margin: '12px 0 0' }}>
          <label>Goal weight (kg)</label>
          <input type="number" inputMode="decimal" value={targetW} onChange={(e) => setTargetW(Math.max(0, +e.target.value || 0))} />
        </div>
        <div className="tiny mute2 mt8">Auto-filled from your physique — edit any value to override.</div>
      </div>

      {/* Diet prefs */}
      <div className="section-title"><h2>Food preferences</h2></div>
      <div className="field">
        <label>Diet type</label>
        <div className="row-chips">
          {DIETS.map((d) => (
            <span key={d} className={`chip ${dietType === d ? 'active' : ''}`} onClick={() => setDietType(d)}>{dietLabel(d)}</span>
          ))}
        </div>
      </div>
      <div className="field">
        <label>Cuisine</label>
        <div className="row-chips">
          {CUISINES.map((c) => (
            <span key={c} className={`chip ${cuisine === c ? 'active' : ''}`} onClick={() => setCuisine(c)}>{cuisineLabel(c)}</span>
          ))}
        </div>
      </div>

      {/* Plan preview */}
      <div className="section-title"><h2>Recommended plan</h2><span className="tiny mute2">{planKcal} kcal · {planProt}g protein</span></div>
      <p className="small muted" style={{ marginBottom: 10 }}>A starter day built for your targets & diet. You can edit, swap or add foods anytime in the log.</p>
      {planPreview.map((m) => (
        <div key={m.meal} className="card" style={{ marginBottom: 10, padding: 14 }}>
          <div className="center" style={{ marginBottom: m.items.length ? 8 : 0 }}>
            <span style={{ fontSize: 18 }}>{MEAL_EMOJI[m.meal]}</span>
            <h3 style={{ flex: 1 }}>{MEAL_LABEL[m.meal]}</h3>
          </div>
          {m.items.map((it) => (
            <div key={it.id} className="between small" style={{ padding: '4px 0' }}>
              <span>{it.name} <span className="mute2">· {it.grams}g</span></span>
              <span className="muted">{it.kcal} kcal · {it.protein}g</span>
            </div>
          ))}
          {m.items.length === 0 && <div className="tiny mute2">—</div>}
        </div>
      ))}

      <button className="btn block mt16" onClick={save}>Save plan & targets</button>
    </div>
  );
}
