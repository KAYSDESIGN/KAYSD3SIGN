-- Wizz : messagerie rétro. Tables préfixées wz_ pour cohabiter avec les autres apps du projet.

create table if not exists public.wz_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  pseudo text not null check (char_length(pseudo) between 1 and 60),
  email text not null,
  personal_message text not null default '' check (char_length(personal_message) <= 140),
  status text not null default 'online' check (status in ('online','busy','away','offline')),
  avatar text not null default '🦋',
  updated_at timestamptz not null default now()
);
create unique index if not exists wz_profiles_email_idx on public.wz_profiles (lower(email));

create table if not exists public.wz_contacts (
  requester uuid not null references public.wz_profiles(id) on delete cascade,
  addressee uuid not null references public.wz_profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);

create table if not exists public.wz_messages (
  id bigint generated always as identity primary key,
  sender uuid not null references public.wz_profiles(id) on delete cascade,
  recipient uuid not null references public.wz_profiles(id) on delete cascade,
  kind text not null default 'text' check (kind in ('text','wizz')),
  body text not null default '' check (char_length(body) <= 2000),
  created_at timestamptz not null default now()
);
create index if not exists wz_messages_pair_idx on public.wz_messages (least(sender,recipient), greatest(sender,recipient), created_at desc);

-- Deux personnes sont-elles contacts acceptés ?
create or replace function public.wz_are_contacts(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from wz_contacts
    where status = 'accepted' and ((requester = a and addressee = b) or (requester = b and addressee = a)));
$$;

alter table public.wz_profiles enable row level security;
alter table public.wz_contacts enable row level security;
alter table public.wz_messages enable row level security;

drop policy if exists wz_profiles_read on public.wz_profiles;
create policy wz_profiles_read on public.wz_profiles for select to authenticated using (true);
drop policy if exists wz_profiles_insert on public.wz_profiles;
create policy wz_profiles_insert on public.wz_profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists wz_profiles_update on public.wz_profiles;
create policy wz_profiles_update on public.wz_profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists wz_contacts_read on public.wz_contacts;
create policy wz_contacts_read on public.wz_contacts for select to authenticated using (auth.uid() in (requester, addressee));
drop policy if exists wz_contacts_insert on public.wz_contacts;
create policy wz_contacts_insert on public.wz_contacts for insert to authenticated with check (requester = auth.uid() and status = 'pending');
drop policy if exists wz_contacts_accept on public.wz_contacts;
create policy wz_contacts_accept on public.wz_contacts for update to authenticated using (addressee = auth.uid()) with check (addressee = auth.uid());
drop policy if exists wz_contacts_delete on public.wz_contacts;
create policy wz_contacts_delete on public.wz_contacts for delete to authenticated using (auth.uid() in (requester, addressee));

drop policy if exists wz_messages_read on public.wz_messages;
create policy wz_messages_read on public.wz_messages for select to authenticated using (auth.uid() in (sender, recipient));
drop policy if exists wz_messages_insert on public.wz_messages;
create policy wz_messages_insert on public.wz_messages for insert to authenticated
  with check (sender = auth.uid() and public.wz_are_contacts(sender, recipient));

-- Temps réel
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='wz_messages') then
    alter publication supabase_realtime add table public.wz_messages; end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='wz_contacts') then
    alter publication supabase_realtime add table public.wz_contacts; end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='wz_profiles') then
    alter publication supabase_realtime add table public.wz_profiles; end if;
end $$;
alter table public.wz_contacts replica identity full;

-- Photos de profil MSG : un dossier par utilisateur, lecture publique, écriture par le propriétaire seulement.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('wz-avatars', 'wz-avatars', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists wz_avatars_read on storage.objects;
create policy wz_avatars_read on storage.objects for select to authenticated
  using (bucket_id = 'wz-avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists wz_avatars_insert on storage.objects;
create policy wz_avatars_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'wz-avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists wz_avatars_update on storage.objects;
create policy wz_avatars_update on storage.objects for update to authenticated
  using (bucket_id = 'wz-avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists wz_avatars_delete on storage.objects;
create policy wz_avatars_delete on storage.objects for delete to authenticated
  using (bucket_id = 'wz-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- L'avatar est soit un emoji, soit une photo stockée dans wz-avatars.
alter table public.wz_profiles drop constraint if exists wz_profiles_avatar_check;
alter table public.wz_profiles add constraint wz_profiles_avatar_check check (
  char_length(avatar) <= 16
  or avatar like 'https://lsaztmwydeuvavtehihi.supabase.co/storage/v1/object/public/wz-avatars/%'
);
