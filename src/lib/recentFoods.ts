import type { DayFood, FoodEntry } from '../types';
import { MEALS } from './nutrition';

/** Most recently logged foods across all days, deduped by name, newest first. */
export function getRecentFoods(foodLog: Record<string, DayFood>, limit = 8): FoodEntry[] {
  const dates = Object.keys(foodLog).sort((a, b) => b.localeCompare(a));
  const seen = new Set<string>();
  const out: FoodEntry[] = [];
  for (const date of dates) {
    const day = foodLog[date];
    for (const meal of MEALS) {
      for (const e of [...day[meal]].reverse()) {
        const key = e.name.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(e);
        if (out.length >= limit) return out;
      }
    }
  }
  return out;
}
