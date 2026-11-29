-- ---------------------------------------------------------------------
-- Public stars and comments on my work. Anyone can read them; you must be
-- signed in to add one; you can delete your own, and the owner can delete any.
-- (Needs public.is_site_owner() from schema.sql.)
-- ---------------------------------------------------------------------
create table if not exists public.stars (
  item_id    text not null check (char_length(item_id) between 1 and 80),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (item_id, user_id)
);
create table if not exists public.comments (
  id         uuid primary key default gen_random_uuid(),
  item_id    text not null check (char_length(item_id) between 1 and 80),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name       text not null check (char_length(btrim(name)) between 1 and 40),
  body       text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists comments_item on public.comments (item_id, created_at);
alter table public.stars    enable row level security;
alter table public.comments enable row level security;
revoke all on public.stars, public.comments from anon, authenticated;
grant select on public.stars, public.comments to anon, authenticated;
grant insert, delete on public.stars, public.comments to authenticated;
drop policy if exists "anyone reads stars"    on public.stars;
drop policy if exists "star as yourself"      on public.stars;
drop policy if exists "unstar your own"       on public.stars;
drop policy if exists "anyone reads comments" on public.comments;
drop policy if exists "comment as yourself"   on public.comments;
drop policy if exists "delete own or owner"   on public.comments;
create policy "anyone reads stars"    on public.stars    for select using (true);
create policy "star as yourself"      on public.stars    for insert to authenticated with check (auth.uid() = user_id);
create policy "unstar your own"       on public.stars    for delete to authenticated using (auth.uid() = user_id);
create policy "anyone reads comments" on public.comments for select using (true);
create policy "comment as yourself"   on public.comments for insert to authenticated with check (auth.uid() = user_id);
create policy "delete own or owner"   on public.comments for delete to authenticated using (auth.uid() = user_id or public.is_site_owner());
