import type { Profile, ActivityLevel, Goal } from '../types';

export const ACTIVITY: Record<ActivityLevel, { mult: number; label: string; hint: string }> = {
  sedentary: { mult: 1.2,   label: 'Sedentary',   hint: 'Little / no exercise' },
  light:     { mult: 1.375, label: 'Light',       hint: '1–3 workouts / week' },
  moderate:  { mult: 1.55,  label: 'Moderate',    hint: '3–5 workouts / week' },
  active:    { mult: 1.725, label: 'Very active', hint: '6–7 workouts / week' },
  athlete:   { mult: 1.9,   label: 'Athlete',     hint: 'Physical job / 2× a day' },
};

export const GOAL_ADJUST: Record<Goal, { delta: number; label: string }> = {
  cut:      { delta: -500, label: 'Lose fat' },
  maintain: { delta: 0,    label: 'Maintain' },
  bulk:     { delta: 350,  label: 'Build muscle' },
};

/** Mifflin–St Jeor BMR (kcal/day) */
export function bmr(p: Pick<Profile, 'sex' | 'age' | 'heightCm' | 'weightKg'>): number {
  const base = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age;
  return Math.round(base + (p.sex === 'male' ? 5 : -161));
}

/** Total Daily Energy Expenditure = maintenance calories */
export function maintenanceCalories(p: Profile): number {
  return Math.round(bmr(p) * ACTIVITY[p.activity].mult);
}

/** Calorie target given the goal */
export function targetCalories(p: Profile): number {
  return maintenanceCalories(p) + GOAL_ADJUST[p.goal].delta;
}

/** Rough macro split for the target (g). Protein 2g/kg, fat 25%, rest carbs. */
export function macros(p: Profile, kcal: number) {
  const protein = Math.round(p.weightKg * 2);
  const fat = Math.round((kcal * 0.25) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { protein, fat, carbs };
}
