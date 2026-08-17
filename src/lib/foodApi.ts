import type { FoodItem } from '../types';

/**
 * Online food database. Two providers:
 *  - 'nutritionix' (VITE_FOOD_PROVIDER=nutritionix): natural-language search, great for
 *    Indian foods & quantities ("2 roti and dal"). Key is injected by the /nutritionix
 *    dev proxy (see vite.config.ts) so it never reaches the browser.
 *  - 'off' (default): Open Food Facts — free, no key, packaged/branded foods.
 * Both normalize to per-100 g calories & protein so the rest of the app is provider-agnostic.
 */
export const FOOD_PROVIDER: 'nutritionix' | 'off' =
  import.meta.env.VITE_FOOD_PROVIDER === 'nutritionix' ? 'nutritionix' : 'off';

// In dev we hit Vite's /off proxy (Open Food Facts blocks browser CORS). In a
// production build, route /off to search.openfoodfacts.org via your host (see README).
const BASE = '/off/search';
const FIELDS = 'code,product_name,brands,nutriments,serving_size,serving_quantity';

interface OffProduct {
  code?: string;
  product_name?: string | Record<string, string>;
  brands?: string | string[];
  serving_size?: string;
  serving_quantity?: number | string;
  nutriments?: Record<string, number | string>;
}

function toName(v: string | Record<string, string> | undefined): string {
  if (!v) return '';
  if (typeof v === 'string') return v.trim();
  return (v.en ?? Object.values(v)[0] ?? '').trim();
}

function toBrand(v: string | string[] | undefined): string | undefined {
  if (!v) return undefined;
  const s = Array.isArray(v) ? v[0] : v.split(',')[0];
  return s?.trim() || undefined;
}

function num(v: number | string | undefined): number | undefined {
  if (v === undefined || v === '') return undefined;
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : undefined;
}

function normalize(p: OffProduct): FoodItem | null {
  const name = toName(p.product_name);
  const n = p.nutriments ?? {};
  const kcal = num(n['energy-kcal_100g']) ?? (num(n['energy_100g']) !== undefined ? Math.round(num(n['energy_100g'])! / 4.184) : undefined);
  const protein = num(n['proteins_100g']);
  if (!name || kcal === undefined || protein === undefined) return null;
  const servingGrams = num(p.serving_quantity);
  return {
    id: p.code || name.toLowerCase().replace(/\s+/g, '-'),
    name,
    brand: toBrand(p.brands),
    kcalPer100g: Math.round(kcal),
    proteinPer100g: Math.round(protein * 10) / 10,
    carbsPer100g: num(n['carbohydrates_100g']),
    fatPer100g: num(n['fat_100g']),
    servingLabel: p.serving_size || undefined,
    servingGrams: servingGrams && servingGrams > 0 ? servingGrams : undefined,
  };
}

/* ---------------- Nutritionix provider ---------------- */

interface NixFood {
  food_name?: string;
  brand_name?: string;
  nix_item_id?: string;
  tag_id?: string;
  serving_qty?: number;
  serving_unit?: string;
  serving_weight_grams?: number;
  nf_calories?: number;
  nf_protein?: number;
  nf_total_carbohydrate?: number;
  nf_total_fat?: number;
}

function titleCase(s: string): string {
  return s.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1));
}

function nixToFood(f: NixFood): FoodItem | null {
  const g = f.serving_weight_grams;
  if (!f.food_name || !g || g <= 0 || f.nf_calories == null) return null;
  const per100 = (v: number | undefined) => (v == null ? undefined : Math.round((v / g) * 100));
  return {
    id: String(f.nix_item_id || f.tag_id || f.food_name).toLowerCase().replace(/\s+/g, '-'),
    name: titleCase(f.food_name),
    brand: f.brand_name || undefined,
    kcalPer100g: Math.round((f.nf_calories / g) * 100),
    proteinPer100g: Math.round(((f.nf_protein ?? 0) / g) * 100 * 10) / 10,
    carbsPer100g: per100(f.nf_total_carbohydrate),
    fatPer100g: per100(f.nf_total_fat),
    servingGrams: Math.round(g),
    servingLabel: f.serving_qty && f.serving_unit ? `${f.serving_qty} ${f.serving_unit}` : undefined,
  };
}

async function nutritionixSearch(query: string, signal?: AbortSignal): Promise<FoodItem[]> {
  // Natural-language endpoint — returns full macros for each parsed food.
  const res = await fetch('/nutritionix/v2/natural/nutrients', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (res.status === 404) return []; // NL couldn't parse the phrase — no matches
  if (!res.ok) throw new Error(`Search failed (${res.status})`);
  const data = (await res.json()) as { foods?: NixFood[] };
  const out: FoodItem[] = [];
  for (const f of data.foods ?? []) {
    const item = nixToFood(f);
    if (item) out.push(item);
  }
  return out;
}

export async function searchFoods(query: string, signal?: AbortSignal): Promise<FoodItem[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  if (FOOD_PROVIDER === 'nutritionix') return nutritionixSearch(q, signal);
  const url = `${BASE}?q=${encodeURIComponent(q)}&fields=${FIELDS}&page_size=25`;
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Search failed (${res.status})`);
  const data = (await res.json()) as { hits?: OffProduct[]; products?: OffProduct[] };
  const seen = new Set<string>();
  const out: FoodItem[] = [];
  for (const p of data.hits ?? data.products ?? []) {
    const f = normalize(p);
    if (!f) continue;
    const key = `${f.name}|${f.brand ?? ''}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

/** Compute a portion's calories & protein from a per-100 g food */
export function portionMacros(food: FoodItem, grams: number) {
  return {
    kcal: Math.round((food.kcalPer100g * grams) / 100),
    protein: Math.round(((food.proteinPer100g * grams) / 100) * 10) / 10,
  };
}
