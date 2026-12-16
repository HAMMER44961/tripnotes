create table public.trips (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null default auth.uid() references auth.users on delete cascade,
 plan jsonb not null,
 created_at timestamptz default now()
);
alter table public.trips enable row level security;
grant select,insert,delete on public.trips to authenticated;
create policy own_trips on public.trips for all to authenticated using (owner=auth.uid()) with check (owner=auth.uid());
