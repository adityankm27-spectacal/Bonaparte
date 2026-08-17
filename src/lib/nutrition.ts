import type { Profile, PhysiqueKey, DietType, Cuisine, PlanMeal, FoodEntry, MealKey } from '../types';
import { maintenanceCalories } from './calories';
import { filterSeeds, type SeedFood } from '../data/seedFoods';

export interface Physique {
  key: PhysiqueKey;
  name: string;
  emoji: string;
  blurb: string;
  bmiLow: number;
  bmiHigh: number;
  proteinPerKg: number;   // g protein per kg bodyweight
}

export const PHYSIQUES: Physique[] = [
  { key: 'lean',     name: 'Lean & Shredded', emoji: '🏃', blurb: 'Low body fat, visible definition', bmiLow: 20, bmiHigh: 22, proteinPerKg: 2.2 },
  { key: 'athletic', name: 'Athletic & Toned', emoji: '🤸', blurb: 'Fit, defined, sustainable', bmiLow: 22, bmiHigh: 24, proteinPerKg: 2.0 },
  { key: 'muscular', name: 'Muscular & Built', emoji: '💪', blurb: 'Noticeable muscle, lean-ish', bmiLow: 24, bmiHigh: 27, proteinPerKg: 2.0 },
  { key: 'mass',     name: 'Big & Strong', emoji: '🐻', blurb: 'Maximum size & strength', bmiLow: 27, bmiHigh: 30, proteinPerKg: 1.8 },
  { key: 'healthy',  name: 'Fit & Healthy', emoji: '✨', blurb: 'General health, balanced', bmiLow: 21, bmiHigh: 24, proteinPerKg: 1.6 },
];

export const PHYSIQUE_BY_KEY: Record<PhysiqueKey, Physique> =
  Object.fromEntries(PHYSIQUES.map((p) => [p.key, p])) as Record<PhysiqueKey, Physique>;

const DIET_LABEL: Record<DietType, string> = { nonveg: 'Non-vegetarian', egg: 'Eggetarian', veg: 'Vegetarian', vegan: 'Vegan' };
const CUISINE_LABEL: Record<Cuisine, string> = { indian: 'Indian', western: 'Western', mixed: 'Mixed' };
export const dietLabel = (d: DietType) => DIET_LABEL[d];
export const cuisineLabel = (c: Cuisine) => CUISINE_LABEL[c];

/** Recommended goal weight (kg) for a physique = midpoint BMI × height² */
export function targetWeight(heightCm: number, p: Physique): number {
  const h = heightCm / 100;
  const mid = (p.bmiLow + p.bmiHigh) / 2;
  return Math.round(mid * h * h);
}

export function targetWeightRange(heightCm: number, p: Physique): [number, number] {
  const h = heightCm / 100;
  return [Math.round(p.bmiLow * h * h), Math.round(p.bmiHigh * h * h)];
}

/** Daily calorie & protein targets to move toward the physique's goal weight */
export function nutritionTargets(profile: Profile, key: PhysiqueKey) {
  const p = PHYSIQUE_BY_KEY[key];
  const goalWeight = targetWeight(profile.heightCm, p);
  const maint = maintenanceCalories(profile);
  const diff = goalWeight - profile.weightKg;
  let adjust = 0;
  let direction: 'lose' | 'gain' | 'maintain' = 'maintain';
  if (diff <= -1) { adjust = -500; direction = 'lose'; }
  else if (diff >= 1) { adjust = 350; direction = 'gain'; }
  const calories = maint + adjust;
  const protein = Math.round(p.proteinPerKg * profile.weightKg);
  return { goalWeight, calories, protein, direction, deltaKg: Math.abs(Math.round(diff)) };
}

const MEAL_SHARE: Record<MealKey, number> = { breakfast: 0.25, lunch: 0.35, dinner: 0.30, snacks: 0.10 };
const MEAL_ORDER: MealKey[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

let planUid = 0;
const eid = () => `plan-${Date.now().toString(36)}-${planUid++}`;

function entry(food: SeedFood, grams: number): FoodEntry {
  const g = Math.max(10, Math.round(grams / 5) * 5);
  return {
    id: eid(),
    foodId: food.id,
    name: food.name,
    grams: g,
    kcal: Math.round((food.kcal * g) / 100),
    protein: Math.round((food.protein * g) / 100),
  };
}

/** Build an editable recommended plan hitting ~calories & ~protein for the diet/cuisine */
export function buildPlan(diet: DietType, cuisine: Cuisine, calories: number, protein: number): PlanMeal[] {
  const proteins = filterSeeds(diet, cuisine, 'protein');
  const carbs = filterSeeds(diet, cuisine, 'carb');
  const veg = filterSeeds(diet, cuisine, 'veg')[0];

  // pick the most protein-dense sources available
  const byProtein = [...proteins].sort((a, b) => b.protein - a.protein);

  return MEAL_ORDER.map((meal, i) => {
    const mealCals = calories * MEAL_SHARE[meal];
    const mealProt = protein * MEAL_SHARE[meal];
    const items: FoodEntry[] = [];

    const protFood = byProtein[i % byProtein.length] ?? proteins[0];
    if (protFood) {
      const gramsForProtein = (mealProt / protFood.protein) * 100;
      const pEntry = entry(protFood, gramsForProtein);
      items.push(pEntry);

      const remainingCals = mealCals - pEntry.kcal;
      if (meal !== 'snacks' && carbs.length) {
        const carbFood = carbs[i % carbs.length];
        if (remainingCals > 40) items.push(entry(carbFood, (remainingCals / carbFood.kcal) * 100));
        if (veg && (meal === 'lunch' || meal === 'dinner')) items.push(entry(veg, veg.servingGrams ?? 150));
      }
    }
    return { meal, items };
  });
}

export const MEALS = MEAL_ORDER;
export const MEAL_LABEL: Record<MealKey, string> = {
  breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snacks: 'Snacks',
};
export const MEAL_EMOJI: Record<MealKey, string> = {
  breakfast: '🌅', lunch: '🍛', dinner: '🌙', snacks: '🍎',
};
