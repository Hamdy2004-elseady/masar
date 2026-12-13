-- Masar — progress table, one row per signed-in user.
-- Run this once in the Supabase SQL editor of the project.
-- The browser only ever holds the publishable (anon) key, so every row has
-- to be pinned to its owner here; that is what these policies do.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  items      jsonb not null default '{}'::jsonb,
  quiz       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- anonymous visitors never touch the database at all
revoke all on public.progress from anon;
grant select, insert, update on public.progress to authenticated;

drop policy if exists "own row: read"   on public.progress;
drop policy if exists "own row: insert" on public.progress;
drop policy if exists "own row: update" on public.progress;

create policy "own row: read" on public.progress
  for select to authenticated
  using (auth.uid() = user_id);

create policy "own row: insert" on public.progress
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "own row: update" on public.progress
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- there is deliberately no delete policy: a row is only ever merged and updated
