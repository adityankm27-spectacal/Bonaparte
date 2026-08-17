import type { MuscleGroup } from '../types';
import { EXERCISE_BY_ID } from './exercises';

/** A template references exercises by id + target sets/reps */
interface TemplateSlot { exerciseId: string; sets: number; reps: string; }
interface TemplateDay { name: string; slots: TemplateSlot[]; }
export interface SplitTemplate {
  key: string;
  name: string;
  description: string;
  emoji: string;
  days: TemplateDay[];
}

const s = (exerciseId: string, sets: number, reps: string): TemplateSlot => ({ exerciseId, sets, reps });

export const SPLIT_TEMPLATES: SplitTemplate[] = [
  {
    key: 'ppl',
    name: 'Push / Pull / Legs',
    description: '6-day classic. Push, pull and legs twice a week.',
    emoji: '🔁',
    days: [
      { name: 'Push', slots: [
        s('barbell-bench-press', 4, '6-8'),
        s('incline-dumbbell-press', 3, '8-12'),
        s('overhead-press', 3, '8-10'),
        s('lateral-raise', 3, '12-15'),
        s('tricep-pushdown', 3, '10-15'),
        s('overhead-tricep-extension', 3, '10-12'),
      ]},
      { name: 'Pull', slots: [
        s('deadlift', 3, '5'),
        s('pull-up', 4, '6-10'),
        s('bent-over-barbell-row', 3, '8-10'),
        s('seated-cable-row', 3, '10-12'),
        s('face-pull', 3, '15-20'),
        s('barbell-curl', 3, '10-12'),
      ]},
      { name: 'Legs', slots: [
        s('barbell-back-squat', 4, '6-8'),
        s('romanian-deadlift', 3, '8-10'),
        s('leg-press', 3, '10-12'),
        s('leg-curl', 3, '12-15'),
        s('standing-calf-raise', 4, '15-20'),
      ]},
    ],
  },
  {
    key: 'upper-lower',
    name: 'Upper / Lower',
    description: '4-day. Balanced upper and lower body sessions.',
    emoji: '⚖️',
    days: [
      { name: 'Upper A', slots: [
        s('barbell-bench-press', 4, '6-8'),
        s('bent-over-barbell-row', 4, '6-8'),
        s('dumbbell-shoulder-press', 3, '8-12'),
        s('lat-pulldown', 3, '10-12'),
        s('dumbbell-curl', 3, '10-12'),
        s('tricep-pushdown', 3, '10-12'),
      ]},
      { name: 'Lower A', slots: [
        s('barbell-back-squat', 4, '6-8'),
        s('romanian-deadlift', 3, '8-10'),
        s('leg-press', 3, '10-12'),
        s('leg-curl', 3, '12-15'),
        s('standing-calf-raise', 4, '15-20'),
      ]},
      { name: 'Upper B', slots: [
        s('overhead-press', 4, '6-8'),
        s('pull-up', 4, '6-10'),
        s('incline-dumbbell-press', 3, '8-12'),
        s('seated-cable-row', 3, '10-12'),
        s('lateral-raise', 3, '12-15'),
        s('hammer-curl', 3, '10-12'),
      ]},
      { name: 'Lower B', slots: [
        s('deadlift', 4, '5'),
        s('front-squat', 3, '8-10'),
        s('bulgarian-split-squat', 3, '10-12'),
        s('leg-extension', 3, '12-15'),
        s('seated-calf-raise', 4, '15-20'),
      ]},
    ],
  },
  {
    key: 'bro',
    name: 'Bro Split',
    description: '5-day. One muscle group per day, high volume.',
    emoji: '💪',
    days: [
      { name: 'Chest', slots: [
        s('barbell-bench-press', 4, '8-10'),
        s('incline-dumbbell-press', 4, '8-12'),
        s('chest-fly-machine', 3, '12-15'),
        s('cable-crossover', 3, '15'),
        s('dips', 3, 'AMRAP'),
      ]},
      { name: 'Back', slots: [
        s('deadlift', 4, '5-6'),
        s('pull-up', 4, '8-10'),
        s('bent-over-barbell-row', 4, '8-10'),
        s('seated-cable-row', 3, '12'),
        s('face-pull', 3, '15-20'),
      ]},
      { name: 'Shoulders', slots: [
        s('overhead-press', 4, '8-10'),
        s('arnold-press', 3, '10-12'),
        s('lateral-raise', 4, '15'),
        s('rear-delt-fly', 3, '15'),
        s('upright-row', 3, '12'),
      ]},
      { name: 'Arms', slots: [
        s('barbell-curl', 4, '10-12'),
        s('hammer-curl', 3, '12'),
        s('preacher-curl', 3, '12'),
        s('skull-crusher', 4, '10-12'),
        s('tricep-pushdown', 3, '15'),
      ]},
      { name: 'Legs', slots: [
        s('barbell-back-squat', 4, '8-10'),
        s('leg-press', 4, '12'),
        s('leg-curl', 3, '12-15'),
        s('leg-extension', 3, '15'),
        s('standing-calf-raise', 4, '20'),
      ]},
    ],
  },
  {
    key: 'arnold',
    name: 'Arnold Split',
    description: '6-day. Chest+Back, Shoulders+Arms, Legs — twice.',
    emoji: '🏆',
    days: [
      { name: 'Chest & Back', slots: [
        s('barbell-bench-press', 4, '8-10'),
        s('incline-dumbbell-press', 3, '10-12'),
        s('pull-up', 4, '8-10'),
        s('bent-over-barbell-row', 3, '10-12'),
        s('dumbbell-row', 3, '12'),
      ]},
      { name: 'Shoulders & Arms', slots: [
        s('overhead-press', 4, '8-10'),
        s('lateral-raise', 4, '15'),
        s('barbell-curl', 3, '10-12'),
        s('skull-crusher', 3, '10-12'),
        s('hammer-curl', 3, '12'),
        s('tricep-pushdown', 3, '15'),
      ]},
      { name: 'Legs', slots: [
        s('barbell-back-squat', 5, '8-10'),
        s('romanian-deadlift', 4, '10'),
        s('leg-press', 3, '12'),
        s('leg-curl', 3, '15'),
        s('standing-calf-raise', 4, '20'),
      ]},
    ],
  },
  {
    key: 'fullbody',
    name: 'Full Body',
    description: '3-day. Whole body each session — great for beginners.',
    emoji: '🔥',
    days: [
      { name: 'Full Body A', slots: [
        s('barbell-back-squat', 3, '8-10'),
        s('barbell-bench-press', 3, '8-10'),
        s('bent-over-barbell-row', 3, '8-10'),
        s('overhead-press', 2, '10-12'),
        s('plank', 3, '45s'),
      ]},
      { name: 'Full Body B', slots: [
        s('deadlift', 3, '5'),
        s('incline-dumbbell-press', 3, '10'),
        s('lat-pulldown', 3, '10-12'),
        s('lunges', 3, '12'),
        s('hanging-leg-raise', 3, '12'),
      ]},
      { name: 'Full Body C', slots: [
        s('leg-press', 3, '12'),
        s('dumbbell-bench-press', 3, '10'),
        s('seated-cable-row', 3, '12'),
        s('lateral-raise', 3, '15'),
        s('barbell-curl', 3, '12'),
      ]},
    ],
  },
];

/** Expand a template into concrete Split day/exercise objects */
export function buildDaysFromTemplate(t: SplitTemplate) {
  return t.days.map((d, di) => ({
    id: `day-${di}-${Math.random().toString(36).slice(2, 7)}`,
    name: d.name,
    exercises: d.slots
      .map((slot, si) => {
        const ex = EXERCISE_BY_ID[slot.exerciseId];
        if (!ex) return null;
        return {
          id: `slot-${di}-${si}-${Math.random().toString(36).slice(2, 7)}`,
          exerciseId: ex.id,
          name: ex.name,
          muscle: ex.muscle,
          sets: slot.sets,
          reps: slot.reps,
        };
      })
      .filter(Boolean),
  }));
}
