-- =====================================================================
-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- One table holds everything (to-dos, theme, health log, my private hub),
-- one row per account + key. Row Level Security means every account can
-- only ever read or change its own rows, even with the public anon key.
-- =====================================================================

create table if not exists public.user_data (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  key        text        not null check (char_length(key) between 1 and 120),
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key),
  -- keep any single saved value under ~1 MB so nobody can fill the free tier
  constraint data_size check (pg_column_size(data) < 1000000)
);

alter table public.user_data enable row level security;

-- signed-in users may use the table (RLS below still limits them to their own rows);
-- signed-out visitors get nothing.
revoke all on public.user_data from anon;
grant select, insert, update, delete on public.user_data to authenticated;

drop policy if exists "read own rows"   on public.user_data;
drop policy if exists "insert own rows" on public.user_data;
drop policy if exists "update own rows" on public.user_data;
drop policy if exists "delete own rows" on public.user_data;

create policy "read own rows"   on public.user_data for select using (auth.uid() = user_id);
create policy "insert own rows" on public.user_data for insert with check (auth.uid() = user_id);
create policy "update own rows" on public.user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own rows" on public.user_data for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------
-- Private file storage for my hub's preview images.
-- Only the site owner (the id in public.site_owner) can upload or read,
-- and only inside their own folder.
-- ---------------------------------------------------------------------
create table if not exists public.site_owner (user_id uuid primary key);
alter table public.site_owner enable row level security;
-- (no policies: nobody can read or change it through the API; set it below in this editor)
revoke all on public.site_owner from anon, authenticated;

-- true only for the site owner; runs with the function owner's rights so the
-- storage rules can check site_owner without anyone being able to read it
create or replace function public.is_site_owner() returns boolean
  language sql stable security definer set search_path = public
  as $$ select exists (select 1 from public.site_owner where user_id = auth.uid()) $$;
revoke all on function public.is_site_owner() from public, anon;
grant execute on function public.is_site_owner() to authenticated;

insert into storage.buckets (id, name, public)
values ('hub', 'hub', false)
on conflict (id) do nothing;

drop policy if exists "owner reads hub files"   on storage.objects;
drop policy if exists "owner uploads hub files" on storage.objects;
drop policy if exists "owner updates hub files" on storage.objects;
drop policy if exists "owner deletes hub files" on storage.objects;

create policy "owner reads hub files" on storage.objects for select
  using (bucket_id = 'hub' and public.is_site_owner()
         and (storage.foldername(name))[1] = auth.uid()::text);
create policy "owner uploads hub files" on storage.objects for insert
  with check (bucket_id = 'hub' and public.is_site_owner()
              and (storage.foldername(name))[1] = auth.uid()::text);
create policy "owner updates hub files" on storage.objects for update
  using (bucket_id = 'hub' and public.is_site_owner()
         and (storage.foldername(name))[1] = auth.uid()::text);
create policy "owner deletes hub files" on storage.objects for delete
  using (bucket_id = 'hub' and public.is_site_owner()
         and (storage.foldername(name))[1] = auth.uid()::text);

-- =====================================================================
-- STEP 2 (after you sign in on the site once): replace the id below with
-- the user id shown in the site's account menu, then run just this line.
-- =====================================================================
-- insert into public.site_owner (user_id) values ('PASTE-YOUR-USER-ID-HERE');
