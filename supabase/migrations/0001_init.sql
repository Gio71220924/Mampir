-- Mampir v1 data model. Run once in Supabase: SQL Editor > New query > paste > Run.
-- Every table belongs to one user, and Row Level Security lets a person
-- read and change only their own rows. Guests have no rows.

-- One row per account (id is the same as the auth user's id).
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  lang text not null default 'id' check (lang in ('en', 'id')),
  created_at timestamptz not null default now()
);

-- Each saved spot. Google's terms: place_id may be kept; lat and lng only for 30 days
-- (refresh them when coords_at is older than that). label is the person's own name for the spot.
create table public.spots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  place_id text not null,
  label text not null,
  note text,
  lat double precision,
  lng double precision,
  coords_at timestamptz,
  visited_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, place_id)
);

-- Lists such as Weekend or Kuliah things.
create table public.lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  position int not null default 0,
  created_at timestamptz not null default now()
);

-- Which spot sits in which list.
create table public.list_spots (
  list_id uuid not null references public.lists (id) on delete cascade,
  spot_id uuid not null references public.spots (id) on delete cascade,
  position int not null default 0,
  primary key (list_id, spot_id)
);

-- One Google Sheets import run (a sheet shared as "anyone with the link").
create table public.imports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  sheet_url text not null,
  status text not null default 'reading' check (status in ('reading', 'review', 'done', 'failed')),
  rows_total int,
  rows_matched int,
  created_at timestamptz not null default now()
);

-- Row Level Security: on for every table, owner-only policies.
alter table public.profiles enable row level security;
alter table public.spots enable row level security;
alter table public.lists enable row level security;
alter table public.list_spots enable row level security;
alter table public.imports enable row level security;

create policy "owner only" on public.profiles
  for all using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "owner only" on public.spots
  for all using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "owner only" on public.lists
  for all using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "owner only" on public.imports
  for all using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- A list_spots row is yours when its list is yours (and the spot is yours too).
create policy "owner of the list" on public.list_spots
  for all
  using (exists (select 1 from public.lists l where l.id = list_id and l.user_id = (select auth.uid())))
  with check (
    exists (select 1 from public.lists l where l.id = list_id and l.user_id = (select auth.uid()))
    and exists (select 1 from public.spots s where s.id = spot_id and s.user_id = (select auth.uid()))
  );

-- Let signed-in people reach these tables through the Data API. New Supabase projects
-- no longer do this by themselves. The policies above still limit each person to their own rows.
-- anon (guests) gets nothing on purpose.
grant select, insert, update, delete
  on public.profiles, public.spots, public.lists, public.list_spots, public.imports
  to authenticated;

-- Indexes for the lookups the app makes most.
create index spots_user_idx on public.spots (user_id);
create index lists_user_idx on public.lists (user_id);
create index list_spots_spot_idx on public.list_spots (spot_id);

-- Make a profile row automatically the first time someone signs in.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
