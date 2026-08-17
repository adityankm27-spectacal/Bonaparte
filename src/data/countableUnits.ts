/**
 * Foods that are normally counted, not weighed (e.g. "2 eggs" rather than "100 g").
 * Matched against a food's name; unitGrams is the average weight of one unit,
 * used only to convert count -> grams for the kcal/protein math.
 */
export interface CountableUnit {
  match: RegExp;
  unitLabel: string;
  unitGrams: number;
}

export const COUNTABLE_UNITS: CountableUnit[] = [
  { match: /\begg/i, unitLabel: 'egg', unitGrams: 50 },
  { match: /\bbanana/i, unitLabel: 'banana', unitGrams: 118 },
  { match: /\broti\b|\bchapati\b/i, unitLabel: 'roti', unitGrams: 35 },
  { match: /\bidli/i, unitLabel: 'idli', unitGrams: 35 },
  { match: /\bdosa/i, unitLabel: 'dosa', unitGrams: 80 },
  { match: /\bslice\b/i, unitLabel: 'slice', unitGrams: 28 },
  { match: /\bapple\b/i, unitLabel: 'apple', unitGrams: 182 },
  { match: /\borange\b/i, unitLabel: 'orange', unitGrams: 131 },
  { match: /\bdate\b/i, unitLabel: 'date', unitGrams: 8 },
];

// Dishes that happen to mention a countable ingredient ("Egg sandwich", "Egg biryani")
// but aren't logged per-ingredient-unit — keep these in weight mode.
const DISH_GUARD = /sandwich|biryani|toast|wrap|cutlet|\broll\b/i;

export function matchCountableUnit(name: string): CountableUnit | null {
  // Combo meals ("Chicken + 2 roti") describe a whole plate, not a per-unit food —
  // never auto-switch those into count mode even if they mention a countable ingredient.
  if (name.includes('+') || DISH_GUARD.test(name)) return null;
  return COUNTABLE_UNITS.find((c) => c.match.test(name)) ?? null;
}
