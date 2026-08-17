-- THE ULTIMATE — Supabase schema
-- Run this in the Supabase SQL editor (Dashboard → SQL → New query).
-- Every table is scoped to the signed-in user via Row Level Security.

-- ---------- profiles ----------
create table if not exists public.profiles (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  sex         text not null default 'male' check (sex in ('male','female')),
  age         int  not null default 22,
  height_cm   numeric not null default 175,
  weight_kg   numeric not null default 70,
  activity    text not null default 'moderate'
              check (activity in ('sedentary','light','moderate','active','athlete')),
  goal        text not null default 'maintain' check (goal in ('cut','maintain','bulk')),
  updated_at  timestamptz not null default now()
);

-- ---------- splits ----------
-- Days + exercises are stored as JSONB so the whole editable split saves atomically,
-- matching the client Split/SplitDay/DayExercise types 1:1.
create table if not exists public.splits (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  description text not null default '',
  days        jsonb not null default '[]'::jsonb,   -- SplitDay[]
  created_at  timestamptz not null default now()
);
create index if not exists splits_user_idx on public.splits(user_id);

-- ---------- workouts ----------
create table if not exists public.workouts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  date         date not null,
  split_id     uuid,
  split_day_id text,
  title        text not null,
  exercises    jsonb not null default '[]'::jsonb,  -- WorkoutExercise[] incl. logged sets
  notes        text,
  created_at   timestamptz not null default now(),
  completed_at timestamptz
);
create index if not exists workouts_user_date_idx on public.workouts(user_id, date);

-- ---------- nutrition settings (one row per user) ----------
create table if not exists public.nutrition_settings (
  user_id        uuid primary key references auth.users(id) on delete cascade,
  physique       text not null default 'athletic',
  diet_type      text not null default 'nonveg',
  cuisine        text not null default 'mixed',
  target_weight  numeric,
  daily_calories int,
  daily_protein  int,
  plan           jsonb not null default '[]'::jsonb,  -- PlanMeal[]
  updated_at     timestamptz not null default now()
);

-- ---------- food log (one row per user per day) ----------
create table if not exists public.food_log (
  user_id  uuid not null references auth.users(id) on delete cascade,
  date     date not null,
  meals    jsonb not null default '{}'::jsonb,        -- DayFood { breakfast:[], lunch:[], dinner:[], snacks:[] }
  primary key (user_id, date)
);

-- ---------- Row Level Security ----------
alter table public.profiles           enable row level security;
alter table public.splits             enable row level security;
alter table public.workouts           enable row level security;
alter table public.nutrition_settings enable row level security;
alter table public.food_log           enable row level security;

create policy "own nutrition - all" on public.nutrition_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own foodlog - all" on public.food_log
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- profiles: a user can only see/modify their own row
create policy "own profile - select" on public.profiles for select using (auth.uid() = user_id);
create policy "own profile - upsert" on public.profiles for insert with check (auth.uid() = user_id);
create policy "own profile - update" on public.profiles for update using (auth.uid() = user_id);

-- splits
create policy "own splits - all" on public.splits
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- workouts
create policy "own workouts - all" on public.workouts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
