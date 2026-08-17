import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore, uid } from '../store/StoreContext';
import { SPLIT_TEMPLATES, buildDaysFromTemplate } from '../data/splitTemplates';
import type { Split, SplitDay } from '../types';
import { IconChevron, IconPlus } from '../components/Icons';

export default function Splits() {
  const { splits, addSplit } = useStore();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const startMode = params.get('start') === '1';
  const [showSheet, setShowSheet] = useState(false);

  function createFromTemplate(key: string) {
    const t = SPLIT_TEMPLATES.find((x) => x.key === key)!;
    const split: Split = {
      id: uid(),
      name: t.name,
      description: t.description,
      days: buildDaysFromTemplate(t) as SplitDay[],
      createdAt: new Date().toISOString(),
    };
    addSplit(split);
    setShowSheet(false);
    nav(`/splits/${split.id}`);
  }

  function createBlank() {
    const split: Split = {
      id: uid(),
      name: 'My Split',
      description: 'Custom split',
      days: [{ id: uid(), name: 'Day 1', exercises: [] }],
      createdAt: new Date().toISOString(),
    };
    addSplit(split);
    setShowSheet(false);
    nav(`/splits/${split.id}`);
  }

  return (
    <div className="screen">
      <div className="top">
        <div>
          <div className="hi">Training</div>
          <div className="name">Your Splits</div>
        </div>
        <button className="btn sm" onClick={() => setShowSheet(true)}><IconPlus /> New</button>
      </div>

      {startMode && (
        <div className="card" style={{ background: 'var(--grad-hero)', marginBottom: 14 }}>
          <h3>Ready to train? 💪</h3>
          <div className="small muted">Open a split and hit “Start” on the day you want to log.</div>
        </div>
      )}

      {splits.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🏋️</div>
          <h3>No splits yet</h3>
          <p className="small">Pick a proven template — it comes pre-loaded with the most common exercises. You can change anything.</p>
          <button className="btn mt16" onClick={() => setShowSheet(true)}>Add a split</button>
        </div>
      ) : (
        splits.map((s) => (
          <div key={s.id} className="card" onClick={() => nav(`/splits/${s.id}`)} style={{ cursor: 'pointer', marginBottom: 12 }}>
            <div className="between">
              <div style={{ flex: 1 }}>
                <h2>{s.name}</h2>
                <div className="small muted" style={{ marginTop: 3 }}>{s.description}</div>
              </div>
              <span style={{ color: 'var(--text-mute)', width: 20 }}><IconChevron /></span>
            </div>
            <div className="row-chips mt12" style={{ margin: '12px 0 0' }}>
              {s.days.map((d) => (
                <span key={d.id} className="chip">{d.name} · {d.exercises.length}</span>
              ))}
            </div>
          </div>
        ))
      )}

      {showSheet && (
        <div className="sheet-overlay" onClick={() => setShowSheet(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <h2>Choose a split</h2>
            <p className="small muted" style={{ marginBottom: 14 }}>Each comes with default exercises you can edit.</p>
            {SPLIT_TEMPLATES.map((t) => (
              <div key={t.key} className="rowcard" onClick={() => createFromTemplate(t.key)} style={{ cursor: 'pointer' }}>
                <div className="icon-badge">{t.emoji}</div>
                <div style={{ flex: 1 }}>
                  <h3>{t.name}</h3>
                  <div className="small muted">{t.description}</div>
                </div>
                <span style={{ color: 'var(--text-mute)', width: 18 }}><IconChevron /></span>
              </div>
            ))}
            <button className="btn ghost block mt16" onClick={createBlank}>Start from blank</button>
          </div>
        </div>
      )}
    </div>
  );
}
