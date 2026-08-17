export type Sex = 'male' | 'female';
export type Goal = 'cut' | 'maintain' | 'bulk';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';

export interface Profile {
  name: string;
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: Goal;
}

export type MuscleGroup =
  | 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps'
  | 'legs' | 'quads' | 'hamstrings' | 'glutes' | 'calves'
  | 'core' | 'cardio' | 'full body';

export interface Exercise {
  id: string;
  name: string;
  muscle: MuscleGroup;
}

/** An exercise slot inside a split day: target sets/reps */
export interface DayExercise {
  id: string;              // slot id
  exerciseId: string;
  name: string;            // denormalized for convenience
  muscle: MuscleGroup;
  sets: number;
  reps: string;            // e.g. "8-12" or "10"
}

export interface SplitDay {
  id: string;
  name: string;            // "Push", "Pull", "Legs", "Rest"...
  exercises: DayExercise[];
}

export interface Split {
  id: string;
  name: string;
  description: string;
  days: SplitDay[];
  createdAt: string;
}

/** A logged set during a workout */
export interface LoggedSet {
  weight: number;
  reps: number;
  done: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  name: string;
  muscle: MuscleGroup;
  sets: LoggedSet[];
}

export interface Workout {
  id: string;
  date: string;            // YYYY-MM-DD
  splitId?: string;
  splitDayId?: string;
  title: string;           // "Push Day"
  exercises: WorkoutExercise[];
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

/* ---------------- Nutrition ---------------- */

export type DietType = 'nonveg' | 'egg' | 'veg' | 'vegan';
export type Cuisine = 'indian' | 'western' | 'mixed';
export type PhysiqueKey = 'lean' | 'athletic' | 'muscular' | 'mass' | 'healthy';
export type MealKey = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

/** A normalized food (from online search or a seed) — nutrition per 100 g */
export interface FoodItem {
  id: string;
  name: string;
  brand?: string;
  kcalPer100g: number;
  proteinPer100g: number;
  carbsPer100g?: number;
  fatPer100g?: number;
  servingLabel?: string;   // e.g. "1 roti (35 g)"
  servingGrams?: number;   // grams in one serving, if known
  recommended?: boolean;   // hand-curated, verified entry — shown above search results
  /** A composite dish with one adjustable sub-ingredient, e.g. "number of eggs used" in a sandwich. */
  ingredient?: {
    label: string;          // "egg", "idli", "tbsp peanut butter"
    defaultCount: number;   // count assumed by kcalPer100g/proteinPer100g above
    kcalPerUnit: number;
    proteinPerUnit: number;
    baseKcal: number;       // everything in the dish besides the adjustable ingredient
    baseProtein: number;
  };
}

/** A food logged into a meal, with the chosen portion + computed totals */
export interface FoodEntry {
  id: string;
  foodId: string;
  name: string;
  brand?: string;
  grams?: number;          // omitted for manually-entered entries (no weight/portion basis)
  kcal: number;            // computed for this portion
  protein: number;         // computed for this portion
  count?: number;          // set instead of grams-first display when logged by count (e.g. "2 eggs")
  unitLabel?: string;      // e.g. "egg", "roti"
}

/** What was eaten on a given day, grouped by meal */
export interface DayFood {
  breakfast: FoodEntry[];
  lunch: FoodEntry[];
  dinner: FoodEntry[];
  snacks: FoodEntry[];
}

/** A meal in the recommended plan (editable) */
export interface PlanMeal {
  meal: MealKey;
  items: FoodEntry[];
}

export interface NutritionSettings {
  physique: PhysiqueKey;
  dietType: DietType;
  cuisine: Cuisine;
  targetWeightKg: number;  // recommended (editable)
  dailyCalories: number;   // target (editable)
  dailyProtein: number;    // target (editable)
  plan: PlanMeal[];        // recommended plan (editable)
}
