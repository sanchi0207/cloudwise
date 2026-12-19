create extension if not exists pgcrypto;
create table if not exists public.scenarios (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  workload jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.scenarios enable row level security;
create policy "public can read scenarios" on public.scenarios for select using (true);
create policy "public can insert scenarios" on public.scenarios for insert with check (true);
