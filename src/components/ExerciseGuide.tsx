import { useState } from 'react';
import type { MuscleGroup } from '../types';
import { MUSCLE_EMOJI } from '../data/exercises';
import { getGuide } from '../data/exerciseGuides';
import { getMedia } from '../data/exerciseMedia';

export default function ExerciseGuide({
  exerciseId, name, muscle, onClose,
}: { exerciseId: string; name: string; muscle: MuscleGroup; onClose: () => void }) {
  const guide = getGuide(exerciseId);
  const media = getMedia(exerciseId);
  const [mediaFailed, setMediaFailed] = useState(false);

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />

        <div className="center" style={{ marginBottom: 4 }}>
          <div className="icon-badge">{MUSCLE_EMOJI[muscle]}</div>
          <div style={{ flex: 1 }}>
            <h2>{name}</h2>
            <div className="tiny mute2" style={{ textTransform: 'capitalize' }}>{muscle}</div>
          </div>
        </div>

        {media && !mediaFailed && (
          <div style={{
            marginTop: 12, borderRadius: 16, overflow: 'hidden',
            background: '#fff', border: '1px solid var(--line)',
          }}>
            {/* GIFs are encoded with loop=0, so they animate continuously on their own. */}
            <img
              src={media.gifUrl}
              alt={`${name} demonstration`}
              loading="lazy"
              onError={() => setMediaFailed(true)}
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </div>
        )}

        {!guide ? (
          <p className="small muted mt16">No form guide available for this exercise yet.</p>
        ) : (
          <>
            <Section title="SETUP" items={guide.setup} ordered />
            <Section title="HOW TO DO IT" items={guide.steps} ordered />
            <Section title="COMMON MISTAKES" items={guide.tips} />
          </>
        )}

        {media && !mediaFailed && (
          <div className="tiny mute2 mt16" style={{ textAlign: 'center' }}>
            Animation: “{media.sourceName}” · ExerciseDB
          </div>
        )}

        <button className="btn block mt16" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

function Section({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  return (
    <div className="mt16">
      <div className="tiny mute2" style={{ marginBottom: 8 }}>{title}</div>
      {items.map((text, i) => (
        <div key={i} className="center" style={{ gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
          <div style={{
            width: 22, height: 22, flex: 'none', borderRadius: 8, display: 'grid', placeItems: 'center',
            fontSize: 11, fontWeight: 800, marginTop: 1,
            background: ordered ? 'var(--grad-primary)' : 'var(--surface-2)',
            color: ordered ? '#fff' : 'var(--text-mute)',
            border: ordered ? 'none' : '1px solid var(--line)',
          }}>
            {ordered ? i + 1 : '!'}
          </div>
          <div className="small" style={{ flex: 1, lineHeight: 1.5 }}>{text}</div>
        </div>
      ))}
    </div>
  );
}
