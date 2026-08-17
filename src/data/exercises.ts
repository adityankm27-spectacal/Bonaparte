import type { Exercise, MuscleGroup } from '../types';

/** Default exercise catalog. id === slug */
const raw: [string, MuscleGroup][] = [
  // Chest
  ['Barbell Bench Press', 'chest'],
  ['Incline Dumbbell Press', 'chest'],
  ['Dumbbell Bench Press', 'chest'],
  ['Chest Fly (Machine)', 'chest'],
  ['Cable Crossover', 'chest'],
  ['Push-Up', 'chest'],
  ['Dips', 'chest'],
  // Back
  ['Deadlift', 'back'],
  ['Pull-Up', 'back'],
  ['Lat Pulldown', 'back'],
  ['Bent-Over Barbell Row', 'back'],
  ['Seated Cable Row', 'back'],
  ['Dumbbell Row', 'back'],
  ['T-Bar Row', 'back'],
  ['Face Pull', 'back'],
  // Shoulders
  ['Overhead Press', 'shoulders'],
  ['Dumbbell Shoulder Press', 'shoulders'],
  ['Lateral Raise', 'shoulders'],
  ['Rear Delt Fly', 'shoulders'],
  ['Arnold Press', 'shoulders'],
  ['Upright Row', 'shoulders'],
  // Biceps
  ['Barbell Curl', 'biceps'],
  ['Dumbbell Curl', 'biceps'],
  ['Hammer Curl', 'biceps'],
  ['Preacher Curl', 'biceps'],
  ['Cable Curl', 'biceps'],
  // Triceps
  ['Tricep Pushdown', 'triceps'],
  ['Overhead Tricep Extension', 'triceps'],
  ['Skull Crusher', 'triceps'],
  ['Close-Grip Bench Press', 'triceps'],
  ['Tricep Dips', 'triceps'],
  // Legs
  ['Barbell Back Squat', 'quads'],
  ['Front Squat', 'quads'],
  ['Leg Press', 'quads'],
  ['Leg Extension', 'quads'],
  ['Bulgarian Split Squat', 'quads'],
  ['Lunges', 'quads'],
  ['Romanian Deadlift', 'hamstrings'],
  ['Leg Curl', 'hamstrings'],
  ['Hip Thrust', 'glutes'],
  ['Standing Calf Raise', 'calves'],
  ['Seated Calf Raise', 'calves'],
  // Core
  ['Plank', 'core'],
  ['Hanging Leg Raise', 'core'],
  ['Cable Crunch', 'core'],
  ['Russian Twist', 'core'],
  ['Ab Wheel Rollout', 'core'],
  // Cardio
  ['Treadmill Run', 'cardio'],
  ['Cycling', 'cardio'],
  ['Rowing Machine', 'cardio'],
  ['Jump Rope', 'cardio'],
];

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const EXERCISES: Exercise[] = raw.map(([name, muscle]) => ({
  id: slug(name),
  name,
  muscle,
}));

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(
  EXERCISES.map((e) => [e.id, e]),
);

export const MUSCLE_EMOJI: Record<MuscleGroup, string> = {
  chest: '🫁', back: '🔙', shoulders: '🏔️', biceps: '💪', triceps: '🦾',
  legs: '🦵', quads: '🦵', hamstrings: '🦵', glutes: '🍑', calves: '🦶',
  core: '🎯', cardio: '❤️', 'full body': '🔥',
};
