# 🌙 THE ULTIMATE — Fitness Tracker

An all-in-one fitness tracker with a dark, purple/pink "Moontheme" mobile UI.

## Features

1. **Maintenance calorie tracker** — enter your stats and goal; Mifflin–St Jeor BMR ×
   activity gives your maintenance calories, plus a cut/maintain/bulk target and a rough
   macro split.
2. **Splits with default exercises** — start from proven templates (Push/Pull/Legs,
   Upper/Lower, Bro split, Arnold, Full-body), each pre-loaded with the most common
   exercises. Add / remove / swap / reorder exercises and set target sets × reps.
3. **Workout logging + calendar history** — log every set (weight × reps), then browse a
   month calendar with worked-day dots. Tap any day to see the complete record of what you
   did — every exercise, set and rep.
4. **Food tracker** — pick a target physique and get a recommended **goal weight** (for your
   height) plus daily **calorie & protein** targets, all editable. Set your diet type
   (veg/egg/non-veg/vegan) and cuisine, and get an editable **recommended meal plan**. Log
   food by meal via an **online food-database search** (Open Food Facts) — pick a food and
   portion and calories/protein fill in automatically. Progress rings and a per-day record
   are saved.

## Run it

```bash
npm install
npm run dev
```

Open the printed URL. Resize your browser narrow, or install it to your phone's home
screen (PWA-style) for the full mobile feel.

## Data storage

Right now data is saved in your browser's **localStorage** — no login needed, works
offline, instant. This is per-device.

## Switching to the real backend (Supabase)

The data layer is shaped to move to Supabase (Postgres + Auth + cross-device sync) with
minimal change:

1. Create a free project at [supabase.com](https://supabase.com).
2. In the dashboard → **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql)
   (creates the tables with per-user Row Level Security).
3. Copy `.env.example` to `.env.local` and paste your Project URL + anon key
   (Dashboard → Project Settings → API).
4. Add auth (email/password) and swap `store/StoreContext.tsx` to read/write via
   `lib/supabase.ts` instead of localStorage. The table columns already mirror the
   `Split` / `Workout` / `Profile` TypeScript types, so it's a direct mapping.

## Food database (Open Food Facts)

Food search uses [Open Food Facts](https://openfoodfacts.org) (free, no API key). The
browser can't call it directly (CORS), so in dev Vite proxies `/off` →
`https://search.openfoodfacts.org` (see `vite.config.ts`). **For a production build you must
provide the same `/off` → `search.openfoodfacts.org` rewrite on your host** (e.g. a Netlify/
Vercel redirect, an nginx `proxy_pass`, or a Supabase edge function). All requests go to
`/off/search?...` from `src/lib/foodApi.ts`.

## Tech

Vite · React · TypeScript · React Router · hand-written CSS design system · Supabase-ready ·
Open Food Facts food search.

## Structure

```
src/
  screens/      Onboarding, Home, Splits, SplitEditor, WorkoutSession, CalendarScreen, DayDetail, Profile
  components/   ProfileForm, BottomNav, Icons
  store/        StoreContext (localStorage; Supabase-ready)
  data/         exercises catalog, split templates
  lib/          calories (Mifflin–St Jeor), date helpers, supabase client
  styles/       global.css (Moontheme design system)
supabase/schema.sql
```
