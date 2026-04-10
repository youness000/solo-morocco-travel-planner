create extension if not exists pgcrypto;

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  region text not null,
  summary text not null,
  recommended_days integer not null check (recommended_days > 0),
  image_url text,
  best_for text[] not null default '{}',
  highlights text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  total_days integer not null check (total_days > 0),
  travel_style text not null,
  budget_level text not null,
  summary text,
  created_at timestamptz not null default now()
);

alter table public.cities enable row level security;
alter table public.trips enable row level security;

drop policy if exists "public can read cities" on public.cities;
create policy "public can read cities"
on public.cities for select
using (true);

drop policy if exists "public can read trips" on public.trips;
create policy "public can read trips"
on public.trips for select
using (true);

drop policy if exists "public can insert trips" on public.trips;
create policy "public can insert trips"
on public.trips for insert
with check (true);

insert into public.cities (
  slug,
  name,
  region,
  summary,
  recommended_days,
  best_for,
  highlights
) values
  (
    'marrakech',
    'Marrakech',
    'Arrival hub',
    'A lively first base for markets, riads, food, and day trips into the Atlas foothills.',
    3,
    array['first visits', 'food', 'day trips'],
    array['Jemaa el-Fnaa', 'Majorelle Garden', 'Hammam time']
  ),
  (
    'fes',
    'Fes',
    'Cultural depth',
    'A strong stop for travelers who want history, craft traditions, and denser old-city atmosphere.',
    2,
    array['history', 'craft', 'architecture'],
    array['Fes el Bali', 'Madrasas', 'Tannery viewpoints']
  ),
  (
    'chefchaouen',
    'Chefchaouen',
    'Mountain reset',
    'A slower Rif Mountain stop with photogenic streets, rooftop cafes, and easy hiking access.',
    2,
    array['slow travel', 'photography', 'mountains'],
    array['Blue medina', 'Spanish Mosque', 'Sunset viewpoints']
  ),
  (
    'essaouira',
    'Essaouira',
    'Coastal pause',
    'A breezy Atlantic base that balances city-heavy routes with seafood, surf, and calmer walking days.',
    2,
    array['coast', 'rest days', 'seafood'],
    array['Ramparts', 'Port', 'Beach walks']
  ),
  (
    'merzouga',
    'Merzouga',
    'Sahara access',
    'The classic desert stop for dunes, camp nights, sunrise light, and a memorable overnight experience.',
    1,
    array['desert', 'sunrise', 'experience-led travel'],
    array['Erg Chebbi dunes', 'Camel trek', 'Campfire evening']
  )
on conflict (slug) do update set
  name = excluded.name,
  region = excluded.region,
  summary = excluded.summary,
  recommended_days = excluded.recommended_days,
  best_for = excluded.best_for,
  highlights = excluded.highlights;
