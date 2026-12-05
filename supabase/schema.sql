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

-- Photos de profil Wizbo : un dossier par utilisateur, lecture publique, écriture par le propriétaire seulement.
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

-- ---------- Amie de test (bot) ----------
-- Profil marqué is_bot, ajouté automatiquement en amie à chaque nouveau compte,
-- et qui répond aux messages / Wizz via un trigger. Voir l'historique du dépôt pour le détail.
alter table public.wz_profiles add column if not exists is_bot boolean not null default false;


-- Un utilisateur ne peut pas se déclarer bot lui-même.
create or replace function public.wz_protect_is_bot() returns trigger language plpgsql as $$
begin
  if coalesce(auth.role(), '') in ('authenticated', 'anon') then
    if tg_op = 'INSERT' then new.is_bot := false; else new.is_bot := old.is_bot; end if;
  end if;
  return new;
end $$;
drop trigger if exists wz_protect_is_bot on public.wz_profiles;
create trigger wz_protect_is_bot before insert or update on public.wz_profiles
  for each row execute function public.wz_protect_is_bot();

-- Chaque nouveau compte Wizbo reçoit automatiquement Léa en amie.
create or replace function public.wz_add_bot_friend() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not new.is_bot then
    insert into wz_contacts (requester, addressee, status)
    select b.id, new.id, 'accepted' from wz_profiles b where b.is_bot
    on conflict do nothing;
  end if;
  return new;
end $$;
drop trigger if exists wz_add_bot_friend on public.wz_profiles;
create trigger wz_add_bot_friend after insert on public.wz_profiles
  for each row execute function public.wz_add_bot_friend();

insert into public.wz_contacts (requester, addressee, status)
select '7d2d26c0-22a1-49a1-8196-677cef649ee7', p.id, 'accepted' from public.wz_profiles p where not p.is_bot
on conflict do nothing;

-- Réponses automatiques du bot.
create or replace function public.wz_bot_reply() returns trigger language plpgsql security definer set search_path = public as $$
declare
  t text := lower(coalesce(new.body, ''));
  r text;
  canned text[] := array[
    'Haha trop bien :D', 'Ah ouais ? Raconte-moi tout !', 'Je suis d''accord avec toi ;)',
    'Mdr (y)', 'Oh c''est cool ça <3', 'Hmm... je réfléchis :P', 'Grave ! B)', 'Tu m''étonnes :O'];
begin
  if not exists (select 1 from wz_profiles where id = new.recipient and is_bot) then return new; end if;
  if exists (select 1 from wz_profiles where id = new.sender and is_bot) then return new; end if;
  -- Léa lit tout de suite (pratique pour tester les accusés de lecture).
  update wz_messages set delivered_at = now(), read_at = now() where id = new.id;
  if new.kind = 'wizz' then
    insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'wizz', '');
    r := 'Hé ! Pas besoin de me secouer comme ça :D';
  elsif new.kind = 'sticker' then
    insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'sticker',
      (array['01_joyeux','02_rire','03_amoureux','04_clin_oeil','09_ravi_vert','10_bisou','14_emerveille','15_taquin'])[1 + floor(random() * 8)::int]);
    return new;
  elsif new.kind = 'gif' then
    r := (array['Hahaha ce GIF :D', 'Mdr trop bien (y)', 'Exactement ça ;)'])[1 + floor(random() * 3)::int];
  elsif new.kind = 'photo' then
    r := (array['Trop belle ta photo ! <3', 'Waouh :O', 'Haha j''adore :D', 'Super photo (y)'])[1 + floor(random() * 4)::int];
  elsif t ~ '(salut|bonjour|coucou|hello|slt|yo\M|hey|bonsoir)' then
    r := 'Coucou ! :) Contente de te voir sur Wizbo !';
  elsif t ~ '(ça va|ca va|cv|comment tu vas)' then
    r := 'Ça va super et toi ? :D';
  elsif t ~ '(qui es|t''es qui|tu es qui|bot|robot)' then
    r := 'Je suis Léa, une amie de test 🤖 Tu peux m''écrire ou m''envoyer un Wizz pour tester l''app !';
  elsif t ~ '(merci|thx)' then
    r := 'De rien ! <3';
  elsif t ~ '(bye|ciao|bonne nuit|à plus|a plus|\+\+)' then
    r := 'À plus ! (y)';
  elsif t ~ '\?\s*$' then
    r := (array['Bonne question :P', 'Euh... oui ? :D', 'Je dirais non ;)', 'Peut-être bien ! B)'])[1 + floor(random() * 4)::int];
  else
    r := canned[1 + floor(random() * array_length(canned, 1))::int];
  end if;
  insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'text', r);
  return new;
end $$;
drop trigger if exists wz_bot_reply on public.wz_messages;
create trigger wz_bot_reply after insert on public.wz_messages
  for each row execute function public.wz_bot_reply();

-- ---------- Notifications push ----------
-- Nécessite : fonction Edge supabase/functions/wz-push (secrets VAPID_PUBLIC, VAPID_PRIVATE_JWK, VAPID_SUBJECT, WZ_PUSH_SECRET)
-- et le même secret dans Vault : select vault.create_secret('<secret>', 'wz_push_secret');
create extension if not exists pg_net with schema extensions;

create table if not exists public.wz_push_subs (
  endpoint text primary key,
  user_id uuid not null references public.wz_profiles(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  active_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.wz_push_subs enable row level security;
drop policy if exists wz_push_own on public.wz_push_subs;
create policy wz_push_own on public.wz_push_subs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Envoie une notif push à un utilisateur via la fonction Edge wz-push.
create or replace function public.wz_push(target uuid, title text, body text, tag text, url text, icon text default null, kind text default null, msg bigint default null)
returns void language plpgsql security definer set search_path = public as $$
declare s text;
begin
  if not exists (select 1 from wz_push_subs where user_id = target) then return; end if;
  select decrypted_secret into s from vault.decrypted_secrets where name = 'wz_push_secret';
  perform net.http_post(
    url := 'https://lsaztmwydeuvavtehihi.supabase.co/functions/v1/wz-push',
    body := jsonb_build_object('user_id', target, 'title', title, 'body', body, 'tag', tag, 'url', url, 'icon', icon, 'kind', kind, 'msg', msg),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-wz-secret', s));
end $$;
revoke all on function public.wz_push(uuid, text, text, text, text, text, text, bigint) from public, anon, authenticated;

create or replace function public.wz_push_on_message() returns trigger language plpgsql security definer set search_path = public as $$
declare who text;
begin
  select pseudo into who from wz_profiles where id = new.sender;
  perform wz_push(new.recipient, who,
    case new.kind when 'wizz' then 'vient de t''envoyer un Wizz !' when 'sticker' then 'a envoyé un sticker'
      when 'photo' then '📷 a envoyé une photo' when 'gif' then 'a envoyé un GIF' else left(new.body, 140) end,
    'chat-' || new.sender, '?chat=' || new.sender,
    case when new.kind = 'wizz' then 'icons/wizz.png' end, new.kind, new.id);
  return new;
end $$;
drop trigger if exists wz_push_on_message on public.wz_messages;
create trigger wz_push_on_message after insert on public.wz_messages
  for each row execute function public.wz_push_on_message();

create or replace function public.wz_push_on_request() returns trigger language plpgsql security definer set search_path = public as $$
declare who text;
begin
  if new.status <> 'pending' then return new; end if;
  select pseudo into who from wz_profiles where id = new.requester;
  perform wz_push(new.addressee, 'Wizbo', who || ' veut t''ajouter en ami', 'request', '?notif');
  return new;
end $$;
drop trigger if exists wz_push_on_request on public.wz_contacts;
create trigger wz_push_on_request after insert on public.wz_contacts
  for each row execute function public.wz_push_on_request();
-- ---------- Stickers et photos ----------
alter table public.wz_messages drop constraint if exists wz_messages_kind_check;
alter table public.wz_messages add constraint wz_messages_kind_check check (kind in ('text','wizz','sticker','photo'));
alter table public.wz_messages drop constraint if exists wz_messages_media_check;
alter table public.wz_messages add constraint wz_messages_media_check check (
  (kind <> 'sticker' or body ~ '^[0-9]{2}_[a-z_]{1,30}$') and
  (kind <> 'photo' or body ~ ('^' || sender::text || '/' || recipient::text || '/[0-9]{10,16}\.jpg$')));

-- Photos privées : seuls l'expéditeur et le destinataire peuvent les voir.
-- Chemin : <expéditeur>/<destinataire>/<horodatage>.jpg
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('wz-photos', 'wz-photos', false, 5242880, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg'];

drop policy if exists wz_photos_read on storage.objects;
create policy wz_photos_read on storage.objects for select to authenticated
  using (bucket_id = 'wz-photos' and auth.uid()::text in ((storage.foldername(name))[1], (storage.foldername(name))[2]));
drop policy if exists wz_photos_insert on storage.objects;
create policy wz_photos_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'wz-photos' and (storage.foldername(name))[1] = auth.uid()::text
    and public.wz_are_contacts(auth.uid(), ((storage.foldername(name))[2])::uuid));
drop policy if exists wz_photos_delete on storage.objects;
create policy wz_photos_delete on storage.objects for delete to authenticated
  using (bucket_id = 'wz-photos' and (storage.foldername(name))[1] = auth.uid()::text);
-- ---------- Accusés de réception : envoyé ✓ / reçu ✓✓ / lu ✓✓ bleu ----------
alter table public.wz_messages add column if not exists delivered_at timestamptz;
alter table public.wz_messages add column if not exists read_at timestamptz;

-- Le destinataire signale que ses messages sont arrivés sur son appareil.
create or replace function public.wz_mark_delivered() returns void
language sql security definer set search_path = public as $$
  update wz_messages set delivered_at = now() where recipient = auth.uid() and delivered_at is null;
$$;
-- Le destinataire a ouvert la conversation avec « other » : tout est lu.
create or replace function public.wz_mark_read(other uuid) returns void
language sql security definer set search_path = public as $$
  update wz_messages set read_at = now(), delivered_at = coalesce(delivered_at, now())
  where recipient = auth.uid() and sender = other and read_at is null;
$$;
revoke all on function public.wz_mark_delivered() from public, anon;
revoke all on function public.wz_mark_read(uuid) from public, anon;
grant execute on function public.wz_mark_delivered() to authenticated;
grant execute on function public.wz_mark_read(uuid) to authenticated;
-- Réglage « Accusés de lecture » (comme WhatsApp : désactivé, on n'envoie ni ne voit les « lu »).
alter table public.wz_profiles add column if not exists read_receipts boolean not null default true;
create or replace function public.wz_mark_read(other uuid) returns void
language sql security definer set search_path = public as $$
  update wz_messages set delivered_at = coalesce(delivered_at, now()),
    read_at = case when (select read_receipts from wz_profiles where id = auth.uid()) then now() else read_at end
  where recipient = auth.uid() and sender = other and (read_at is null or delivered_at is null);
$$;
-- ---------- GIF (GIPHY) : le message garde l'identifiant du GIF ----------
alter table public.wz_messages drop constraint if exists wz_messages_kind_check;
alter table public.wz_messages add constraint wz_messages_kind_check check (kind in ('text','wizz','sticker','photo','gif'));
alter table public.wz_messages drop constraint if exists wz_messages_gif_check;
alter table public.wz_messages add constraint wz_messages_gif_check check (kind <> 'gif' or body ~ '^[A-Za-z0-9]{5,40}$');
-- ---------- Réglages privés (ex. clé GIPHY) : lisibles seulement côté serveur ----------
create table if not exists public.wz_secrets (name text primary key, value text not null, updated_at timestamptz not null default now());
alter table public.wz_secrets enable row level security; -- aucune règle : invisible pour l'app
create table if not exists public.wz_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.wz_admins enable row level security;
insert into public.wz_admins values ('581fe6f1-a1b0-4490-b370-d08445597a47') on conflict do nothing;

create or replace function public.wz_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from wz_admins where user_id = auth.uid());
$$;
-- Enregistre la clé GIPHY (administrateur uniquement). Elle n'est jamais renvoyée à l'app.
create or replace function public.wz_set_giphy_key(k text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not wz_is_admin() then raise exception 'not allowed'; end if;
  if k !~ '^[A-Za-z0-9]{20,64}$' then raise exception 'invalid key'; end if;
  insert into wz_secrets (name, value) values ('giphy', k)
  on conflict (name) do update set value = excluded.value, updated_at = now();
end $$;
create or replace function public.wz_has_giphy_key() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from wz_secrets where name = 'giphy');
$$;
revoke all on function public.wz_is_admin(), public.wz_set_giphy_key(text), public.wz_has_giphy_key() from public, anon;
grant execute on function public.wz_is_admin(), public.wz_set_giphy_key(text), public.wz_has_giphy_key() to authenticated;
-- Winks : animations courtes (kind 'wink', body = identifiant du Wink, ex. 'bisou').
alter table wz_messages drop constraint wz_messages_kind_check;
alter table wz_messages add constraint wz_messages_kind_check check (kind = any (array['text','wizz','sticker','photo','gif','wink']));
alter table wz_messages add constraint wz_messages_wink_check check (kind <> 'wink' or body ~ '^[a-z0-9_]{2,24}$');

create or replace function wz_push_on_message() returns trigger language plpgsql security definer set search_path = public as $$
declare who text;
begin
  select pseudo into who from wz_profiles where id = new.sender;
  perform wz_push(new.recipient, who,
    case new.kind when 'wizz' then 'vient de t''envoyer un Wizz !' when 'sticker' then 'a envoyé un sticker'
      when 'photo' then '📷 a envoyé une photo' when 'gif' then 'a envoyé un GIF' when 'wink' then '✨ t''a envoyé un Wink'
      else left(new.body, 140) end,
    'chat-' || new.sender, '?chat=' || new.sender,
    case when new.kind = 'wizz' then 'icons/wizz.png' end, new.kind, new.id);
  return new;
end $$;
create or replace function wz_bot_reply() returns trigger language plpgsql security definer set search_path = public as $fn$
declare
  t text := lower(coalesce(new.body, ''));
  r text;
  canned text[] := array[
    'Haha trop bien :D', 'Ah ouais ? Raconte-moi tout !', 'Je suis d''accord avec toi ;)',
    'Mdr (y)', 'Oh c''est cool ça <3', 'Hmm... je réfléchis :P', 'Grave ! B)', 'Tu m''étonnes :O'];
begin
  if not exists (select 1 from wz_profiles where id = new.recipient and is_bot) then return new; end if;
  if exists (select 1 from wz_profiles where id = new.sender and is_bot) then return new; end if;
  -- Léa lit tout de suite (pratique pour tester les accusés de lecture).
  update wz_messages set delivered_at = now(), read_at = now() where id = new.id;
  if new.kind = 'wizz' then
    insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'wizz', '');
    r := 'Hé ! Pas besoin de me secouer comme ça :D';
  elsif new.kind = 'sticker' then
    insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'sticker',
      (array['01_joyeux','02_rire','03_amoureux','04_clin_oeil','09_ravi_vert','10_bisou','14_emerveille','15_taquin'])[1 + floor(random() * 8)::int]);
    return new;
  elsif new.kind = 'wink' then
    insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'wink',
      (array['bisou','fou_rire','coucou','fete','bonne_nuit','surprise'])[1 + floor(random() * 6)::int]);
    return new;
  elsif new.kind = 'gif' then
    r := (array['Hahaha ce GIF :D', 'Mdr trop bien (y)', 'Exactement ça ;)'])[1 + floor(random() * 3)::int];
  elsif new.kind = 'photo' then
    r := (array['Trop belle ta photo ! <3', 'Waouh :O', 'Haha j''adore :D', 'Super photo (y)'])[1 + floor(random() * 4)::int];
  elsif t ~ '(salut|bonjour|coucou|hello|slt|yo\M|hey|bonsoir)' then
    r := 'Coucou ! :) Contente de te voir sur Wizbo !';
  elsif t ~ '(ça va|ca va|cv|comment tu vas)' then
    r := 'Ça va super et toi ? :D';
  elsif t ~ '(qui es|t''es qui|tu es qui|bot|robot)' then
    r := 'Je suis Léa, une amie de test 🤖 Tu peux m''écrire ou m''envoyer un Wizz pour tester l''app !';
  elsif t ~ '(merci|thx)' then
    r := 'De rien ! <3';
  elsif t ~ '(bye|ciao|bonne nuit|à plus|a plus|\+\+)' then
    r := 'À plus ! (y)';
  elsif t ~ '\?\s*$' then
    r := (array['Bonne question :P', 'Euh... oui ? :D', 'Je dirais non ;)', 'Peut-être bien ! B)'])[1 + floor(random() * 4)::int];
  else
    r := canned[1 + floor(random() * array_length(canned, 1))::int];
  end if;
  insert into wz_messages (sender, recipient, kind, body) values (new.recipient, new.sender, 'text', r);
  return new;
end $fn$;-- ---------- Favoris (propres à chaque utilisateur) ----------
create table if not exists wz_favorites (
  owner uuid not null references wz_profiles(id) on delete cascade,
  friend uuid not null references wz_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (owner, friend)
);
alter table wz_favorites enable row level security;
drop policy if exists wz_favorites_own on wz_favorites;
create policy wz_favorites_own on wz_favorites for all using (owner = auth.uid()) with check (owner = auth.uid() and wz_are_contacts(owner, friend));

-- ---------- Blocage ----------
create table if not exists wz_blocks (
  blocker uuid not null references wz_profiles(id) on delete cascade,
  blocked uuid not null references wz_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked),
  check (blocker <> blocked)
);
alter table wz_blocks enable row level security;
drop policy if exists wz_blocks_read on wz_blocks;
create policy wz_blocks_read on wz_blocks for select using (blocker = auth.uid());
drop policy if exists wz_blocks_delete on wz_blocks;
create policy wz_blocks_delete on wz_blocks for delete using (blocker = auth.uid());
-- (l'ajout passe par wz_block(), qui retire aussi le contact)

create or replace function wz_is_blocked(a uuid, b uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from wz_blocks where (blocker = a and blocked = b) or (blocker = b and blocked = a));
$$;

create or replace function wz_block(target uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or target = auth.uid() then raise exception 'invalid'; end if;
  insert into wz_blocks (blocker, blocked) values (auth.uid(), target) on conflict do nothing;
  delete from wz_contacts where (requester = auth.uid() and addressee = target) or (requester = target and addressee = auth.uid());
  delete from wz_favorites where (owner = auth.uid() and friend = target) or (owner = target and friend = auth.uid());
end $$;
revoke all on function wz_block(uuid) from public, anon;
grant execute on function wz_block(uuid) to authenticated;

-- Suppression d'un contact : on retire aussi les favoris des deux côtés.
create or replace function wz_contacts_cleanup() returns trigger language plpgsql security definer set search_path = public as $$
begin
  delete from wz_favorites where (owner = old.requester and friend = old.addressee) or (owner = old.addressee and friend = old.requester);
  return old;
end $$;
drop trigger if exists wz_contacts_cleanup on wz_contacts;
create trigger wz_contacts_cleanup after delete on wz_contacts for each row execute function wz_contacts_cleanup();

-- Plus de demande d'ami possible entre deux personnes dont l'une a bloqué l'autre.
drop policy if exists wz_contacts_insert on wz_contacts;
create policy wz_contacts_insert on wz_contacts for insert
  with check (requester = auth.uid() and status = 'pending' and not wz_is_blocked(requester, addressee));

-- Liste de mes contacts bloqués (pseudo inclus).
create or replace function wz_my_blocks() returns table (id uuid, pseudo text, avatar text, blocked_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.id, p.pseudo, p.avatar, b.created_at from wz_blocks b join wz_profiles p on p.id = b.blocked
  where b.blocker = auth.uid() order by b.created_at desc;
$$;
grant execute on function wz_my_blocks() to authenticated;

-- ---------- Alerte de connexion d'un ami ----------
alter table wz_profiles add column if not exists notify_online boolean not null default true;

-- Dernière activité (battement toutes les minutes quand l'app est ouverte) ; table séparée pour ne pas
-- déclencher de mises à jour de profil à chaque battement.
create table if not exists wz_seen (
  user_id uuid primary key references wz_profiles(id) on delete cascade,
  seen_at timestamptz not null default now(),
  alerted_at timestamptz
);
alter table wz_seen enable row level security;

create or replace function wz_heartbeat() returns void language plpgsql security definer set search_path = public as $$
declare prev timestamptz; last_alert timestamptz; me wz_profiles; f uuid;
begin
  if auth.uid() is null then return; end if;
  select seen_at, alerted_at into prev, last_alert from wz_seen where user_id = auth.uid();
  insert into wz_seen (user_id, seen_at) values (auth.uid(), now())
    on conflict (user_id) do update set seen_at = now();
  -- Nouvelle connexion = absent depuis 10 min ; une alerte au plus toutes les 30 min ; rien en mode « Hors ligne ».
  if prev is not null and prev > now() - interval '10 minutes' then return; end if;
  if last_alert is not null and last_alert > now() - interval '30 minutes' then return; end if;
  select * into me from wz_profiles where id = auth.uid();
  if me.status = 'offline' or me.is_bot then return; end if;
  update wz_seen set alerted_at = now() where user_id = auth.uid();
  for f in select case when c.requester = auth.uid() then c.addressee else c.requester end
           from wz_contacts c where c.status = 'accepted' and (c.requester = auth.uid() or c.addressee = auth.uid()) loop
    if exists (select 1 from wz_profiles where id = f and notify_online) then
      perform wz_push(f, me.pseudo, 'vient de se connecter 🟢', 'online-' || auth.uid(), '?chat=' || auth.uid(), null, 'online', null);
    end if;
  end loop;
end $$;
revoke all on function wz_heartbeat() from public, anon;
grant execute on function wz_heartbeat() to authenticated;
-- ---------- Discussions cachées ----------
-- Liste privée : seul le propriétaire la voit ; l'ami concerné n'en sait rien.
create table if not exists wz_hidden (
  owner uuid not null references wz_profiles(id) on delete cascade,
  friend uuid not null references wz_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (owner, friend)
);
alter table wz_hidden enable row level security;
drop policy if exists wz_hidden_own on wz_hidden;
create policy wz_hidden_own on wz_hidden for all using (owner = auth.uid()) with check (owner = auth.uid());

-- Code secret : haché (bcrypt), jamais lisible par l'app ; 5 erreurs = blocage 5 min.
create table if not exists wz_hidden_code (
  owner uuid primary key references wz_profiles(id) on delete cascade,
  hash text not null,
  fails int not null default 0,
  locked_until timestamptz
);
alter table wz_hidden_code enable row level security; -- aucune politique : accès uniquement via les fonctions ci-dessous

create or replace function wz_hidden_has_code() returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from wz_hidden_code where owner = auth.uid());
$$;

-- Renvoie 'ok', 'bad', ou 'locked:<secondes>'
create or replace function wz_hidden_check(code text) returns text language plpgsql security definer set search_path = public, extensions as $$
declare r wz_hidden_code;
begin
  select * into r from wz_hidden_code where owner = auth.uid();
  if r is null then return 'bad'; end if;
  if r.locked_until is not null and r.locked_until > now() then
    return 'locked:' || ceil(extract(epoch from r.locked_until - now()))::int;
  end if;
  if r.hash = crypt(code, r.hash) then
    update wz_hidden_code set fails = 0, locked_until = null where owner = auth.uid();
    return 'ok';
  end if;
  update wz_hidden_code set fails = case when r.fails + 1 >= 5 then 0 else r.fails + 1 end,
    locked_until = case when r.fails + 1 >= 5 then now() + interval '5 minutes' end where owner = auth.uid();
  return case when r.fails + 1 >= 5 then 'locked:300' else 'bad' end;
end $$;

-- Créer le code (première fois), le changer (avec l'ancien), ou le réinitialiser juste après avoir retapé son mot de passe.
create or replace function wz_hidden_set_code(code text, old text default null) returns text language plpgsql security definer set search_path = public, extensions as $$
declare r wz_hidden_code; fresh boolean;
begin
  if auth.uid() is null or code !~ '^[0-9]{4}$' then return 'invalid'; end if;
  select * into r from wz_hidden_code where owner = auth.uid();
  fresh := coalesce((auth.jwt() -> 'amr' -> 0 ->> 'timestamp')::bigint, 0) > extract(epoch from now()) - 300;
  if r is not null and not fresh then
    if old is null or wz_hidden_check(old) <> 'ok' then return 'bad'; end if;
  end if;
  insert into wz_hidden_code (owner, hash) values (auth.uid(), crypt(code, gen_salt('bf')))
    on conflict (owner) do update set hash = excluded.hash, fails = 0, locked_until = null;
  return 'ok';
end $$;
revoke all on function wz_hidden_check(text), wz_hidden_set_code(text, text), wz_hidden_has_code() from anon;

-- Aucune notification (hors de l'app) pour une discussion cachée.
create or replace function wz_push_on_message() returns trigger language plpgsql security definer set search_path = public as $$
declare who text;
begin
  if exists (select 1 from wz_hidden where owner = new.recipient and friend = new.sender) then return new; end if;
  select pseudo into who from wz_profiles where id = new.sender;
  perform wz_push(new.recipient, who,
    case new.kind when 'wizz' then 'vient de t''envoyer un Wizz !' when 'sticker' then 'a envoyé un sticker'
      when 'photo' then '📷 a envoyé une photo' when 'gif' then 'a envoyé un GIF' when 'wink' then '✨ t''a envoyé un Wink'
      else left(new.body, 140) end,
    'chat-' || new.sender, '?chat=' || new.sender,
    case when new.kind = 'wizz' then 'icons/wizz.png' end, new.kind, new.id);
  return new;
end $$;

create or replace function wz_heartbeat() returns void language plpgsql security definer set search_path = public as $$
declare prev timestamptz; last_alert timestamptz; me wz_profiles; f uuid;
begin
  if auth.uid() is null then return; end if;
  select seen_at, alerted_at into prev, last_alert from wz_seen where user_id = auth.uid();
  insert into wz_seen (user_id, seen_at) values (auth.uid(), now())
    on conflict (user_id) do update set seen_at = now();
  -- Nouvelle connexion = absent depuis 10 min ; une alerte au plus toutes les 30 min ; rien en mode « Hors ligne ».
  if prev is not null and prev > now() - interval '10 minutes' then return; end if;
  if last_alert is not null and last_alert > now() - interval '30 minutes' then return; end if;
  select * into me from wz_profiles where id = auth.uid();
  if me.status = 'offline' or me.is_bot then return; end if;
  update wz_seen set alerted_at = now() where user_id = auth.uid();
  for f in select case when c.requester = auth.uid() then c.addressee else c.requester end
           from wz_contacts c where c.status = 'accepted' and (c.requester = auth.uid() or c.addressee = auth.uid()) loop
    -- pas d'alerte de connexion venant d'une discussion cachée
    if exists (select 1 from wz_profiles where id = f and notify_online)
       and not exists (select 1 from wz_hidden where owner = f and friend = auth.uid()) then
      perform wz_push(f, me.pseudo, 'vient de se connecter 🟢', 'online-' || auth.uid(), '?chat=' || auth.uid(), null, 'online', null);
    end if;
  end loop;
end $$;

-- Plus d'amie test ajoutée automatiquement aux nouveaux comptes (réactiver : enable trigger)
alter table wz_profiles disable trigger wz_add_bot_friend;
-- ---------- Ajout d'ami par pseudo ----------
-- Recherche (insensible à la casse) : correspondances exactes d'abord, 8 résultats max.
-- Exclut moi-même, les bots et les comptes bloqués dans un sens ou dans l'autre ; ne renvoie jamais l'e-mail.
create or replace function wz_find_by_pseudo(q text)
returns table (id uuid, pseudo text, avatar text, personal_message text)
language sql security definer set search_path = public stable as $$
  with t as (select lower(trim(q)) as s,
                    replace(replace(replace(lower(trim(q)), '\', '\\'), '%', '\%'), '_', '\_') as e)
  select p.id, p.pseudo, p.avatar, p.personal_message
  from wz_profiles p, t
  where auth.uid() is not null and length(t.s) >= 2
    and p.id <> auth.uid() and not coalesce(p.is_bot, false)
    and not wz_is_blocked(auth.uid(), p.id) and not wz_is_blocked(p.id, auth.uid())
    and lower(p.pseudo) like '%' || t.e || '%'
  order by (lower(p.pseudo) = t.s) desc, (lower(p.pseudo) like t.e || '%') desc, length(p.pseudo), p.pseudo
  limit 8;
$$;
revoke all on function wz_find_by_pseudo(text) from anon;
-- ---------- Confidentialité des e-mails ----------
-- L'e-mail ne vit plus que dans auth.users (privé). La fiche publique wz_profiles ne le contient plus :
-- la colonne reste (pour les anciennes versions de l'app) mais est toujours vidée.
alter table wz_profiles alter column email drop not null;
create or replace function wz_profiles_strip_email() returns trigger language plpgsql as $$
begin new.email := null; return new; end $$;
drop trigger if exists wz_profiles_strip_email on wz_profiles;
create trigger wz_profiles_strip_email before insert or update on wz_profiles for each row execute function wz_profiles_strip_email();
update wz_profiles set email = null where email is not null;

-- Ajout par e-mail : renvoie seulement l'id et le pseudo du compte qui a exactement cet e-mail.
create or replace function wz_find_by_email(e text)
returns table (id uuid, pseudo text)
language sql security definer set search_path = public, auth stable as $$
  select p.id, p.pseudo from auth.users u join wz_profiles p on p.id = u.id
  where auth.uid() is not null and lower(u.email) = lower(trim(e))
    and not coalesce(p.is_bot, false) and not wz_is_blocked(auth.uid(), p.id)
  limit 1;
$$;
revoke all on function wz_find_by_email(text) from anon;
-- E-mail vidé avec '' (et non null) : les anciennes versions de l'app encore ouvertes ne plantent pas.
create or replace function wz_profiles_strip_email() returns trigger language plpgsql as $$
begin new.email := ''; return new; end $$;
update wz_profiles set email = '' where email is distinct from '';
-- E-mail vidé avec '' (et non null) : les anciennes versions de l'app encore ouvertes ne plantent pas.
drop index if exists wz_profiles_email_idx; -- l'unicité des e-mails est garantie par auth.users
create or replace function wz_profiles_strip_email() returns trigger language plpgsql as $$
begin new.email := ''; return new; end $$;
update wz_profiles set email = '' where email is distinct from '';
-- ---------- App en arrière-plan = « Absent » (et non « Hors ligne ») ----------
alter table wz_seen add column if not exists bg_at timestamptz; -- depuis quand l'app est en arrière-plan (null = au premier plan ou fermée)

-- bg = true : l'app passe en arrière-plan ; bg = false : l'app est fermée pour de bon.
create or replace function wz_set_bg(bg boolean) returns void language sql security definer set search_path = public as $$
  insert into wz_seen (user_id, seen_at, bg_at) values (auth.uid(), now(), case when bg then now() end)
  on conflict (user_id) do update set bg_at = case when bg then now() end, seen_at = now();
$$;

-- Mes amis dont l'app est ouverte en arrière-plan (depuis moins d'1 h), sauf s'ils ont choisi « Apparaître hors ligne ».
create or replace function wz_friends_away() returns setof uuid language sql security definer set search_path = public stable as $$
  select s.user_id from wz_seen s join wz_profiles p on p.id = s.user_id
  where s.bg_at > now() - interval '1 hour' and p.status <> 'offline'
    and exists (select 1 from wz_contacts c where c.status = 'accepted'
                and ((c.requester = auth.uid() and c.addressee = s.user_id) or (c.addressee = auth.uid() and c.requester = s.user_id)));
$$;
revoke all on function wz_set_bg(boolean), wz_friends_away() from anon;

-- Retour au premier plan après l'arrière-plan : ce n'est pas une nouvelle connexion (pas d'alerte « vient de se connecter »).
create or replace function wz_heartbeat() returns void language plpgsql security definer set search_path = public as $$
declare prev timestamptz; last_alert timestamptz; was_bg timestamptz; me wz_profiles; f uuid;
begin
  if auth.uid() is null then return; end if;
  select seen_at, alerted_at, bg_at into prev, last_alert, was_bg from wz_seen where user_id = auth.uid();
  insert into wz_seen (user_id, seen_at) values (auth.uid(), now())
    on conflict (user_id) do update set seen_at = now(), bg_at = null;
  if was_bg is not null and was_bg > now() - interval '1 hour' then return; end if;
  -- Nouvelle connexion = absent depuis 10 min ; une alerte au plus toutes les 30 min ; rien en mode « Hors ligne ».
  if prev is not null and prev > now() - interval '10 minutes' then return; end if;
  if last_alert is not null and last_alert > now() - interval '30 minutes' then return; end if;
  select * into me from wz_profiles where id = auth.uid();
  if me.status = 'offline' or me.is_bot then return; end if;
  update wz_seen set alerted_at = now() where user_id = auth.uid();
  for f in select case when c.requester = auth.uid() then c.addressee else c.requester end
           from wz_contacts c where c.status = 'accepted' and (c.requester = auth.uid() or c.addressee = auth.uid()) loop
    if exists (select 1 from wz_profiles where id = f and notify_online)
       and not exists (select 1 from wz_hidden where owner = f and friend = auth.uid()) then
      perform wz_push(f, me.pseudo, 'vient de se connecter 🟢', 'online-' || auth.uid(), '?chat=' || auth.uid(), null, 'online', null);
    end if;
  end loop;
end $$;
