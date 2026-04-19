-- =============================================================================
-- What's On — Supabase Schema
-- Run this in your Supabase project: SQL Editor → New query → Run
-- =============================================================================

-- ---------------------------------------------------------------------------
-- events
-- Canonical registry of all events ever seen by the system.
-- Written by the Cowork task using the service role key.
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id           uuid primary key default gen_random_uuid(),
  external_id  text not null,
  source       text not null,                        -- 'eventbrite', 'ra', 'timeout', etc.
  title        text not null,
  description  text,
  category     text[],                               -- e.g. ['jazz', 'outdoor']
  venue_name   text,
  venue_area   text,                                 -- London neighbourhood
  date_start   timestamptz not null,
  date_end     timestamptz,
  price_min    numeric default 0,                    -- GBP, 0 = free
  price_max    numeric,
  url          text,
  image_url    text,
  raw_data     jsonb,
  created_at   timestamptz not null default now(),

  -- Deduplication: same event from same source = same row
  constraint events_external_id_source_key unique (external_id, source)
);

-- ---------------------------------------------------------------------------
-- weekly_recommendations
-- Which events were surfaced each week and Claude's reasoning.
-- Written by the Cowork task; read-only for the frontend.
-- ---------------------------------------------------------------------------
create table if not exists public.weekly_recommendations (
  id         uuid primary key default gen_random_uuid(),
  week_start date not null,                          -- Monday of the recommendation week
  event_id   uuid not null references public.events(id) on delete cascade,
  rank       int not null,                           -- 1 = top pick
  ai_reason  text,
  created_at timestamptz not null default now()
);

create index if not exists weekly_recommendations_week_start_idx
  on public.weekly_recommendations (week_start);

-- ---------------------------------------------------------------------------
-- ratings
-- User feedback on individual events. One row per event (upsert on conflict).
-- ---------------------------------------------------------------------------
create table if not exists public.ratings (
  id                 uuid primary key default gen_random_uuid(),
  event_id           uuid not null references public.events(id) on delete cascade,
  user_id            text not null,                  -- Cognito `sub` claim
  rating             text not null check (rating in ('like', 'dislike', 'interested', 'attended')),
  added_to_calendar  boolean not null default false,
  notes              text,
  rated_at           timestamptz not null default now(),

  -- One rating row per user per event
  constraint ratings_event_user_key unique (event_id, user_id)
);

create index if not exists ratings_user_id_idx on public.ratings (user_id);
create index if not exists ratings_rated_at_idx on public.ratings (rated_at);

-- ---------------------------------------------------------------------------
-- taste_profile
-- One row per user; updated by the Cowork task after each weekly run.
-- ---------------------------------------------------------------------------
create table if not exists public.taste_profile (
  id                   uuid primary key default gen_random_uuid(),
  user_id              text not null unique,          -- Cognito `sub` claim
  summary              text,                          -- Claude-written prose profile
  liked_categories     text[],
  disliked_categories  text[],
  preferred_areas      text[],
  price_ceiling        numeric,                       -- GBP
  preferred_days       text[],                        -- e.g. ['friday', 'saturday']
  updated_at           timestamptz not null default now()
);

-- =============================================================================
-- Row Level Security
-- =============================================================================

alter table public.events              enable row level security;
alter table public.weekly_recommendations enable row level security;
alter table public.ratings             enable row level security;
alter table public.taste_profile       enable row level security;

-- events: any authenticated user can read (single-user app, but safe to scope)
create policy "events_read" on public.events
  for select using (auth.role() = 'authenticated');

-- weekly_recommendations: any authenticated user can read
create policy "recs_read" on public.weekly_recommendations
  for select using (auth.role() = 'authenticated');

-- ratings: users can only read/write their own rows
create policy "ratings_select" on public.ratings
  for select using (user_id = auth.jwt() ->> 'sub');

create policy "ratings_insert" on public.ratings
  for insert with check (user_id = auth.jwt() ->> 'sub');

create policy "ratings_update" on public.ratings
  for update using (user_id = auth.jwt() ->> 'sub');

create policy "ratings_delete" on public.ratings
  for delete using (user_id = auth.jwt() ->> 'sub');

-- taste_profile: users can only read their own row
create policy "profile_select" on public.taste_profile
  for select using (user_id = auth.jwt() ->> 'sub');

-- =============================================================================
-- Supabase Third-Party JWT (Cognito) Setup
-- =============================================================================
-- In Supabase dashboard → Authentication → JWT Settings:
--   Set "JWT secret" type to "URL"
--   Enter your Cognito JWKS URL:
--     https://cognito-idp.{region}.amazonaws.com/{userPoolId}/.well-known/jwks.json
-- This allows Supabase to validate Cognito JWTs — no Lambda required.
-- =============================================================================
