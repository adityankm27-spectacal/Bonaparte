import type { DietType, Cuisine } from '../types';

/**
 * Compact seed foods used ONLY to build the recommended starter plan.
 * The real, searchable database is online (Open Food Facts). Everything here is editable.
 * Nutrition is per 100 g.
 */
export interface SeedFood {
  id: string;
  name: string;
  kcal: number;      // per 100 g
  protein: number;   // per 100 g
  role: 'protein' | 'carb' | 'veg' | 'fat';
  diets: DietType[]; // which diet types may use it
  cuisine: Cuisine[];
  servingGrams?: number;
}

export const SEED_FOODS: SeedFood[] = [
  // --- protein sources ---
  { id: 'chicken-breast', name: 'Chicken breast (cooked)', kcal: 165, protein: 31, role: 'protein', diets: ['nonveg'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 150 },
  { id: 'egg-whole', name: 'Whole eggs', kcal: 143, protein: 13, role: 'protein', diets: ['nonveg', 'egg'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 100 },
  { id: 'fish-tilapia', name: 'Fish (grilled)', kcal: 128, protein: 26, role: 'protein', diets: ['nonveg'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 150 },
  { id: 'paneer', name: 'Paneer', kcal: 265, protein: 18, role: 'protein', diets: ['egg', 'veg'], cuisine: ['indian', 'mixed'], servingGrams: 100 },
  { id: 'greek-yogurt', name: 'Greek yogurt', kcal: 59, protein: 10, role: 'protein', diets: ['egg', 'veg'], cuisine: ['western', 'mixed'], servingGrams: 170 },
  { id: 'whey', name: 'Whey protein (scoop)', kcal: 400, protein: 80, role: 'protein', diets: ['egg', 'veg'], cuisine: ['western', 'indian', 'mixed'], servingGrams: 30 },
  { id: 'tofu', name: 'Tofu', kcal: 144, protein: 17, role: 'protein', diets: ['veg', 'vegan'], cuisine: ['western', 'mixed'], servingGrams: 150 },
  { id: 'soya-chunks', name: 'Soya chunks (cooked)', kcal: 173, protein: 18, role: 'protein', diets: ['veg', 'vegan'], cuisine: ['indian', 'mixed'], servingGrams: 100 },
  { id: 'dal', name: 'Dal / lentils (cooked)', kcal: 116, protein: 9, role: 'protein', diets: ['veg', 'vegan', 'egg', 'nonveg'], cuisine: ['indian', 'mixed'], servingGrams: 200 },
  { id: 'chana', name: 'Chickpeas (cooked)', kcal: 164, protein: 9, role: 'protein', diets: ['veg', 'vegan', 'egg', 'nonveg'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 150 },

  // --- carb sources ---
  { id: 'rice', name: 'Rice (cooked)', kcal: 130, protein: 2.7, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 150 },
  { id: 'roti', name: 'Roti / chapati', kcal: 297, protein: 11, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'mixed'], servingGrams: 35 },
  { id: 'oats', name: 'Oats (dry)', kcal: 389, protein: 13, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['western', 'indian', 'mixed'], servingGrams: 50 },
  { id: 'poha', name: 'Poha (cooked)', kcal: 130, protein: 2.6, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'mixed'], servingGrams: 200 },
  { id: 'sweet-potato', name: 'Sweet potato', kcal: 86, protein: 1.6, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['western', 'mixed'], servingGrams: 150 },
  { id: 'banana', name: 'Banana', kcal: 89, protein: 1.1, role: 'carb', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 120 },

  // --- veg / fat ---
  { id: 'mixed-veg', name: 'Mixed vegetables (sabzi)', kcal: 70, protein: 3, role: 'veg', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 150 },
  { id: 'peanut-butter', name: 'Peanut butter', kcal: 588, protein: 25, role: 'fat', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['western', 'indian', 'mixed'], servingGrams: 20 },
  { id: 'almonds', name: 'Almonds', kcal: 579, protein: 21, role: 'fat', diets: ['nonveg', 'egg', 'veg', 'vegan'], cuisine: ['indian', 'western', 'mixed'], servingGrams: 20 },
];

export function filterSeeds(diet: DietType, cuisine: Cuisine, role: SeedFood['role']): SeedFood[] {
  return SEED_FOODS.filter(
    (f) => f.role === role && f.diets.includes(diet) &&
      (cuisine === 'mixed' || f.cuisine.includes(cuisine) || f.cuisine.includes('mixed')),
  );
}
