-- Daily counter for Search with AI (the search-ai Edge Function). It keeps no search text:
-- only a salted hash of the caller's connection, or 'all' for the whole app, and a count.
-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table public.ai_search_usage (
  key text not null,
  day date not null,
  count int not null default 0,
  primary key (key, day)
);

-- Row Level Security on with no policies: guests and signed-in people can't read or write it.
-- Only the search-ai function, with the project's secret key, reaches it through bump_ai_search.
alter table public.ai_search_usage enable row level security;

-- Adds one to today's count (Jakarta time) for a key and returns the new count.
create function public.bump_ai_search(p_key text)
returns int
language sql
security definer set search_path = ''
as $$
  insert into public.ai_search_usage (key, day, count)
  values (p_key, (now() at time zone 'Asia/Jakarta')::date, 1)
  on conflict (key, day) do update set count = public.ai_search_usage.count + 1
  returning count;
$$;

revoke execute on function public.bump_ai_search(text) from public, anon, authenticated;
grant execute on function public.bump_ai_search(text) to service_role;
