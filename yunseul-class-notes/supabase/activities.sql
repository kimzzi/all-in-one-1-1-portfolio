begin;

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 2 and 80),
  category text not null check (category in ('physical', 'music', 'art', 'cognitive', 'tradition')),
  duration_minutes integer not null check (duration_minutes between 5 and 180),
  materials text not null default '' check (char_length(materials) <= 200),
  description text not null check (char_length(btrim(description)) between 5 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists activities_owner_created_idx
  on public.activities (owner_id, created_at desc);

alter table public.activities enable row level security;
revoke all on public.activities from public, anon, authenticated;
grant select, insert, update, delete on public.activities to authenticated;

drop policy if exists "Users manage their own activities" on public.activities;
create policy "Users manage their own activities"
  on public.activities for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

commit;
