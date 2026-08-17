/**
 * Looping demo animations for the "How to do it" guides.
 *
 * Source: ExerciseDB (https://github.com/ExerciseDB/exercisedb-api), AGPL-3.0.
 * Each entry was resolved once against the open-source v1 dataset and hand-checked
 * so the clip matches the exercise (equipment + target muscle both verified).
 * The GIFs are served straight from the project's static CDN and are encoded with
 * NETSCAPE2.0 loop=0, so they animate forever on their own in an <img>.
 *
 * `sourceName` is the upstream exercise name — keep it visible in the UI for
 * attribution and so a mismatched clip is easy to spot.
 */
export interface ExerciseMedia {
  gifUrl: string;
  sourceName: string;
}

export const EXERCISE_MEDIA: Record<string, ExerciseMedia> = {
  'ab-wheel-rollout': { gifUrl: 'https://static.exercisedb.dev/media/NAgVB3t.gif', sourceName: 'wheel rollerout' },
  'arnold-press': { gifUrl: 'https://static.exercisedb.dev/media/Xy4jlWA.gif', sourceName: 'dumbbell arnold press' },
  'barbell-back-squat': { gifUrl: 'https://static.exercisedb.dev/media/qXTaZnJ.gif', sourceName: 'barbell full squat' },
  'barbell-bench-press': { gifUrl: 'https://static.exercisedb.dev/media/EIeI8Vf.gif', sourceName: 'barbell bench press' },
  'barbell-curl': { gifUrl: 'https://static.exercisedb.dev/media/25GPyDY.gif', sourceName: 'barbell curl' },
  'bent-over-barbell-row': { gifUrl: 'https://static.exercisedb.dev/media/eZyBC3j.gif', sourceName: 'barbell bent over row' },
  'bulgarian-split-squat': { gifUrl: 'https://static.exercisedb.dev/media/qx4fgX7.gif', sourceName: 'dumbbell single leg split squat' },
  'cable-crossover': { gifUrl: 'https://static.exercisedb.dev/media/0CXGHya.gif', sourceName: 'cable cross-over variation' },
  'cable-crunch': { gifUrl: 'https://static.exercisedb.dev/media/WW95auq.gif', sourceName: 'cable kneeling crunch' },
  'cable-curl': { gifUrl: 'https://static.exercisedb.dev/media/G08RZcQ.gif', sourceName: 'cable curl' },
  'chest-fly-machine': { gifUrl: 'https://static.exercisedb.dev/media/v3xmPAR.gif', sourceName: 'lever seated fly' },
  'close-grip-bench-press': { gifUrl: 'https://static.exercisedb.dev/media/J6Dx1Mu.gif', sourceName: 'barbell close-grip bench press' },
  'cycling': { gifUrl: 'https://static.exercisedb.dev/media/H1PESYI.gif', sourceName: 'stationary bike run' },
  'deadlift': { gifUrl: 'https://static.exercisedb.dev/media/ila4NZS.gif', sourceName: 'barbell deadlift' },
  'dips': { gifUrl: 'https://static.exercisedb.dev/media/9WTm7dq.gif', sourceName: 'chest dip' },
  'dumbbell-bench-press': { gifUrl: 'https://static.exercisedb.dev/media/SpYC0Kp.gif', sourceName: 'dumbbell bench press' },
  'dumbbell-curl': { gifUrl: 'https://static.exercisedb.dev/media/NbVPDMW.gif', sourceName: 'dumbbell biceps curl' },
  'dumbbell-row': { gifUrl: 'https://static.exercisedb.dev/media/BJ0Hz5L.gif', sourceName: 'dumbbell bent over row' },
  'dumbbell-shoulder-press': { gifUrl: 'https://static.exercisedb.dev/media/znQUdHY.gif', sourceName: 'dumbbell seated shoulder press' },
  'face-pull': { gifUrl: 'https://static.exercisedb.dev/media/yUdIGNs.gif', sourceName: 'cable rear delt row (stirrups)' },
  'front-squat': { gifUrl: 'https://static.exercisedb.dev/media/zG0zs85.gif', sourceName: 'barbell front squat' },
  'hammer-curl': { gifUrl: 'https://static.exercisedb.dev/media/slDvUAU.gif', sourceName: 'dumbbell hammer curl' },
  'hanging-leg-raise': { gifUrl: 'https://static.exercisedb.dev/media/I3tsCnC.gif', sourceName: 'hanging leg raise' },
  // Floor variant of the hip thrust — same barbell-over-hips loading and glute drive.
  'hip-thrust': { gifUrl: 'https://static.exercisedb.dev/media/qKBpF7I.gif', sourceName: 'barbell glute bridge' },
  'incline-dumbbell-press': { gifUrl: 'https://static.exercisedb.dev/media/ns0SIbU.gif', sourceName: 'dumbbell incline bench press' },
  'jump-rope': { gifUrl: 'https://static.exercisedb.dev/media/e1e76I2.gif', sourceName: 'jump rope' },
  'lat-pulldown': { gifUrl: 'https://static.exercisedb.dev/media/RVwzP10.gif', sourceName: 'cable pulldown' },
  'lateral-raise': { gifUrl: 'https://static.exercisedb.dev/media/DsgkuIt.gif', sourceName: 'dumbbell lateral raise' },
  'leg-curl': { gifUrl: 'https://static.exercisedb.dev/media/17lJ1kr.gif', sourceName: 'lever lying leg curl' },
  'leg-extension': { gifUrl: 'https://static.exercisedb.dev/media/my33uHU.gif', sourceName: 'lever leg extension' },
  'leg-press': { gifUrl: 'https://static.exercisedb.dev/media/10Z2DXU.gif', sourceName: 'sled 45в° leg press' },
  'lunges': { gifUrl: 'https://static.exercisedb.dev/media/kMzUs9Y.gif', sourceName: 'forward lunge (male)' },
  'overhead-press': { gifUrl: 'https://static.exercisedb.dev/media/kTbSH9h.gif', sourceName: 'barbell seated overhead press' },
  'overhead-tricep-extension': { gifUrl: 'https://static.exercisedb.dev/media/5uFK1xr.gif', sourceName: 'barbell seated overhead triceps extension' },
  'plank': { gifUrl: 'https://static.exercisedb.dev/media/VBAWRPG.gif', sourceName: 'weighted front plank' },
  'preacher-curl': { gifUrl: 'https://static.exercisedb.dev/media/qOgPVf6.gif', sourceName: 'barbell preacher curl' },
  'pull-up': { gifUrl: 'https://static.exercisedb.dev/media/lBDjFxJ.gif', sourceName: 'pull-up' },
  'push-up': { gifUrl: 'https://static.exercisedb.dev/media/I4hDWkc.gif', sourceName: 'push-up' },
  'rear-delt-fly': { gifUrl: 'https://static.exercisedb.dev/media/8DiFDVA.gif', sourceName: 'dumbbell rear fly' },
  'romanian-deadlift': { gifUrl: 'https://static.exercisedb.dev/media/wQ2c4XD.gif', sourceName: 'barbell romanian deadlift' },
  'russian-twist': { gifUrl: 'https://static.exercisedb.dev/media/XVDdcoj.gif', sourceName: 'russian twist' },
  'seated-cable-row': { gifUrl: 'https://static.exercisedb.dev/media/fUBheHs.gif', sourceName: 'cable seated row' },
  'seated-calf-raise': { gifUrl: 'https://static.exercisedb.dev/media/bOOdeyc.gif', sourceName: 'lever seated calf raise' },
  'skull-crusher': { gifUrl: 'https://static.exercisedb.dev/media/h8LFzo9.gif', sourceName: 'barbell lying triceps extension skull crusher' },
  'standing-calf-raise': { gifUrl: 'https://static.exercisedb.dev/media/ykUOVze.gif', sourceName: 'lever standing calf raise' },
  't-bar-row': { gifUrl: 'https://static.exercisedb.dev/media/BgljGjd.gif', sourceName: 'lever reverse t-bar row' },
  'treadmill-run': { gifUrl: 'https://static.exercisedb.dev/media/rjiM4L3.gif', sourceName: 'walking on incline treadmill' },
  'tricep-dips': { gifUrl: 'https://static.exercisedb.dev/media/X6C6i5Y.gif', sourceName: 'triceps dip' },
  'tricep-pushdown': { gifUrl: 'https://static.exercisedb.dev/media/3ZflifB.gif', sourceName: 'cable pushdown' },
  'upright-row': { gifUrl: 'https://static.exercisedb.dev/media/UDlhcO8.gif', sourceName: 'barbell upright row' },
};

export function getMedia(exerciseId: string): ExerciseMedia | null {
  return EXERCISE_MEDIA[exerciseId] ?? null;
}
