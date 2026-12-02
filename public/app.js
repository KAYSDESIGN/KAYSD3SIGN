import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

// À lire avant que Supabase ne nettoie l'adresse : arrive-t-on depuis le lien « mot de passe oublié » ?
let recovering = /type=recovery/.test(location.hash);
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
sb.auth.onAuthStateChange((event) => { if (event === 'PASSWORD_RECOVERY') { recovering = true; showReset(); } });
const $ = (id) => document.getElementById(id);

const STATUS_LABEL = { online: 'En ligne', busy: 'Occupé', away: 'Absent', offline: 'Hors ligne' };
const AVATARS = ['🦋', '🐱', '🐶', '🦊', '🐼', '🐸', '🐵', '🦄', '🐙', '🌸', '⚽', '🎸', '🎮', '🌈', '😎', '👽'];
const EMOTICONS = { ':)': '😊', ':-)': '😊', ':D': '😃', ':-D': '😃', ';)': '😉', ';-)': '😉', ':(': '😞', ':-(': '😞', ':P': '😛', ':p': '😛', ':O': '😮', ':o': '😮', '(L)': '❤️', '(l)': '❤️', '(U)': '💔', '(K)': '💋', '(Y)': '👍', '(N)': '👎', ':@': '😠', "8)": '😎', ':$': '😳', ":'(": '😢', '(H)': '😎', '(F)': '🌹', '(*)': '⭐', '(8)': '🎵', '(^)': '🎂', '(G)': '🎁' };
const EMO_PANEL = ['😊', '😃', '😉', '😛', '😮', '😞', '😢', '😠', '😳', '😎', '🥰', '😂', '🤔', '😴', '🙄', '😇', '❤️', '💔', '💋', '👍', '👎', '🌹', '⭐', '🎵', '🎂', '🎁', '☕', '🍕', '🎉', '🔥', '💤', '👋'];

let me = null;            // ma ligne wz_profiles
let contacts = [];        // [{ profile, status: 'pending'|'accepted', requester }]
const online = new Map(); // id -> statut annoncé en direct
const unread = new Map(); // id -> nb non lus
let presenceChannel = null, inboxChannel = null, dbChannel = null;
let openChat = null;      // id du contact ouvert
const outChannels = new Map(); // id -> canal de diffusion vers ce contact
let typingTimer = null, lastTypingSent = 0, lastWizz = 0;

/* ---------- utilitaires ---------- */
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emoRe = new RegExp(Object.keys(EMOTICONS).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
const render = (s) => esc(s).replace(emoRe, (m) => EMOTICONS[m] ?? m);
const fmtTime = (d) => new Date(d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const isMobile = () => matchMedia('(max-width: 860px)').matches;

function liveStatus(id) {
  if (id === me?.id) return me.status;
  return online.get(id) ?? 'offline';
}
function profileOf(id) { return contacts.find((c) => c.profile.id === id)?.profile; }

/* ---------- sons (générés, aucun fichier) ---------- */
let audio = null;
function tone(notes) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    let t = audio.currentTime;
    for (const [f, d] of notes) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d + 0.02); t += d * 0.7;
    }
  } catch { /* son indisponible */ }
}
const sounds = {
  login: () => tone([[660, 0.18], [880, 0.18], [1320, 0.35]]),
  message: () => tone([[988, 0.12], [1319, 0.25]]),
  wizz: () => tone([[180, 0.08], [140, 0.08], [180, 0.08], [140, 0.08], [180, 0.08], [140, 0.2]]),
};

/* ---------- notifications ---------- */
function toast(title, html, onClick) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<div class="titlebar"><img class="logo-dot" src="icon-32.png" alt=""><span>${esc(title)}</span></div><div class="body">${html}</div>`;
  el.onclick = () => { el.remove(); onClick?.(); };
  $('toasts').append(el);
  setTimeout(() => el.remove(), 6000);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
    const n = new Notification(title, { body: el.querySelector('.body').textContent, icon: 'icon-180.png' });
    n.onclick = () => { window.focus(); onClick?.(); };
  }
}

/* ---------- connexion ---------- */
let signup = false;
$('toggle-signup').onclick = () => {
  signup = !signup;
  $('pseudo-field').classList.toggle('hidden', !signup);
  $('login-form').pseudo.required = signup;
  $('login-submit').textContent = signup ? 'Créer mon compte' : 'Se connecter';
  $('toggle-signup').textContent = signup ? 'Déjà un compte ? Connecte-toi' : 'Pas encore de compte ? Inscris-toi';
  $('login-form').password.autocomplete = signup ? 'new-password' : 'current-password';
  $('login-error').textContent = '';
};

$('login-form').onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target, err = $('login-error');
  const email = f.email.value.trim().toLowerCase(), password = f.password.value, status = f.status.value;
  err.textContent = ''; err.classList.remove('notice'); $('login-submit').disabled = true;
  try {
    if (signup) {
      let { data, error } = await sb.auth.signUp({ email, password });
      if (error && /already registered|already exists/i.test(error.message)) {
        // L'e-mail a déjà un compte (par ex. créé par une autre app du même projet) : on s'y connecte.
        const r = await sb.auth.signInWithPassword({ email, password });
        if (r.error) throw new Error('Cet e-mail a déjà un compte (le même que ton autre app). Connecte-toi avec le mot de passe de ce compte, ou touche « Mot de passe oublié ? ».');
        data = r.data; error = null;
      }
      if (error) throw error;
      if (!data.session) throw new Error('Compte créé : vérifie tes e-mails pour le confirmer, puis connecte-toi.');
      const pseudo = f.pseudo.value.trim() || email.split('@')[0];
      const { data: existing } = await sb.from('wz_profiles').select('id').eq('id', data.user.id).maybeSingle();
      if (!existing) {
        const { error: pe } = await sb.from('wz_profiles').insert({ id: data.user.id, email, pseudo, status, avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)] });
        if (pe) throw pe;
      }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
    }
    await start(status);
  } catch (ex) {
    err.textContent = translateError(ex.message);
  } finally {
    $('login-submit').disabled = false;
  }
};

for (const b of document.querySelectorAll('.eye')) b.onclick = () => {
  const i = b.previousElementSibling, show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
};

/* ---------- mot de passe oublié ---------- */
$('forgot').onclick = async () => {
  const err = $('login-error'), email = $('login-form').email.value.trim().toLowerCase();
  err.classList.remove('notice');
  if (!email) { err.textContent = 'Tape d\'abord ton adresse e-mail ci-dessus, puis appuie de nouveau ici.'; return; }
  $('forgot').disabled = true;
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  $('forgot').disabled = false;
  if (error) { err.textContent = translateError(error.message); return; }
  err.classList.add('notice');
  err.textContent = `E-mail envoyé à ${email} ! Ouvre le lien qu'il contient sur cet appareil (pense à vérifier les spams).`;
};

function showReset() {
  $('login').classList.add('hidden'); $('app').classList.add('hidden'); $('chat').classList.add('hidden');
  $('reset').classList.remove('hidden');
}

$('reset-form').onsubmit = async (e) => {
  e.preventDefault();
  const err = $('reset-error');
  err.textContent = '';
  const { error } = await sb.auth.updateUser({ password: e.target.password.value });
  if (error) { err.textContent = translateError(error.message); return; }
  recovering = false;
  history.replaceState(null, '', location.pathname);
  $('reset').classList.add('hidden');
  start('online');
};

function translateError(m = '') {
  if (/should be different/i.test(m)) return 'Choisis un mot de passe différent de l\'ancien.';
  if (/expired|invalid.*(link|token)|otp/i.test(m)) return 'Ce lien a expiré. Redemande un e-mail depuis « Mot de passe oublié ? ».';
  if (/Invalid login credentials/i.test(m)) return 'E-mail ou mot de passe incorrect.';
  if (/already registered|already exists/i.test(m)) return 'Un compte existe déjà avec cet e-mail.';
  if (/at least 6/i.test(m)) return 'Le mot de passe doit faire au moins 6 caractères.';
  if (/rate limit/i.test(m)) return 'Trop de tentatives, réessaie dans quelques minutes.';
  return m || 'Une erreur est survenue.';
}

$('logout').onclick = async () => {
  await stop();
  await sb.auth.signOut();
  showLogin();
};

function showLogin() {
  $('app').classList.add('hidden'); $('chat').classList.add('hidden'); $('login').classList.remove('hidden');
}

/* ---------- démarrage de session ---------- */
async function start(statusAtLogin) {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return showLogin();
  let { data: prof } = await sb.from('wz_profiles').select('*').eq('id', user.id).maybeSingle();
  if (!prof) { // compte créé ailleurs : on crée la fiche
    const ins = await sb.from('wz_profiles').insert({ id: user.id, email: user.email, pseudo: user.email.split('@')[0] }).select().single();
    prof = ins.data;
  }
  me = prof;
  if (statusAtLogin && statusAtLogin !== me.status) await updateMe({ status: statusAtLogin });

  $('login').classList.add('hidden'); $('app').classList.remove('hidden');
  renderMe();
  await loadContacts();
  await connectRealtime();
  if ('Notification' in window && Notification.permission === 'default') {
    document.addEventListener('click', () => Notification.requestPermission(), { once: true });
  }
}

async function stop() {
  for (const ch of [presenceChannel, inboxChannel, dbChannel, ...outChannels.values()]) if (ch) await sb.removeChannel(ch);
  presenceChannel = inboxChannel = dbChannel = null; outChannels.clear(); online.clear(); unread.clear();
  me = null; contacts = []; openChat = null;
}

/* ---------- mon profil ---------- */
function renderMe() {
  $('my-avatar').textContent = me.avatar;
  $('my-avatar').dataset.status = me.status;
  $('my-pseudo').value = me.pseudo;
  $('my-message').value = me.personal_message;
  $('my-status').value = me.status;
}
async function updateMe(patch) {
  Object.assign(me, patch);
  renderMe();
  await sb.from('wz_profiles').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', me.id);
  if ('status' in patch) trackPresence();
}
$('my-pseudo').onchange = (e) => { const v = e.target.value.trim(); if (v) updateMe({ pseudo: v }); else renderMe(); };
$('my-message').onchange = (e) => updateMe({ personal_message: e.target.value.trim() });
for (const id of ['my-pseudo', 'my-message']) $(id).onkeydown = (e) => { if (e.key === 'Enter') e.target.blur(); };
$('my-status').onchange = (e) => updateMe({ status: e.target.value });
$('my-avatar').onclick = () => updateMe({ avatar: AVATARS[(AVATARS.indexOf(me.avatar) + 1) % AVATARS.length] });

/* ---------- contacts ---------- */
async function loadContacts() {
  if (!me) return;
  const { data: rows } = await sb.from('wz_contacts').select('*');
  if (!me) return;
  const ids = [...new Set((rows ?? []).map((r) => (r.requester === me.id ? r.addressee : r.requester)))];
  const { data: profs } = ids.length ? await sb.from('wz_profiles').select('*').in('id', ids) : { data: [] };
  if (!me) return;
  contacts = (rows ?? []).map((r) => ({
    profile: profs.find((p) => p.id === (r.requester === me.id ? r.addressee : r.requester)),
    status: r.status, requester: r.requester,
  })).filter((c) => c.profile);
  renderContacts();
}

function contactRow(p) {
  const st = liveStatus(p.id), n = unread.get(p.id);
  const b = document.createElement('button');
  b.className = 'contact' + (st === 'offline' ? ' offline' : '');
  b.innerHTML = `<span class="avatar" data-status="${st}">${esc(p.avatar)}</span>
    <span class="info"><div><span class="pseudo">${render(p.pseudo)}</span> <small>(${STATUS_LABEL[st]})</small></div>
    ${p.personal_message ? `<div class="psm">${render(p.personal_message)}</div>` : ''}</span>
    ${n ? `<span class="badge">${n}</span>` : ''}`;
  b.onclick = () => openConversation(p.id);
  return b;
}

function renderContacts() {
  if (!me) return;
  const box = $('contacts');
  box.innerHTML = '';
  const accepted = contacts.filter((c) => c.status === 'accepted').map((c) => c.profile);
  const incoming = contacts.filter((c) => c.status === 'pending' && c.requester !== me.id);
  const outgoing = contacts.filter((c) => c.status === 'pending' && c.requester === me.id);
  const on = accepted.filter((p) => liveStatus(p.id) !== 'offline').sort((a, b) => a.pseudo.localeCompare(b.pseudo));
  const off = accepted.filter((p) => liveStatus(p.id) === 'offline').sort((a, b) => a.pseudo.localeCompare(b.pseudo));

  const title = (t) => { const d = document.createElement('div'); d.className = 'group-title'; d.textContent = t; box.append(d); };

  if (incoming.length) {
    title(`Demandes d'ajout (${incoming.length})`);
    for (const c of incoming) {
      const d = document.createElement('div'); d.className = 'request';
      d.innerHTML = `<span><b>${render(c.profile.pseudo)}</b> (${esc(c.profile.email)}) veut t'ajouter</span>`;
      const ok = document.createElement('button'); ok.textContent = 'Accepter';
      ok.onclick = async () => { await sb.from('wz_contacts').update({ status: 'accepted' }).match({ requester: c.profile.id, addressee: me.id }); loadContacts(); };
      const no = document.createElement('button'); no.textContent = 'Refuser';
      no.onclick = async () => { await sb.from('wz_contacts').delete().match({ requester: c.profile.id, addressee: me.id }); loadContacts(); };
      d.append(ok, no); box.append(d);
    }
  }
  title(`En ligne (${on.length})`);
  on.forEach((p) => box.append(contactRow(p)));
  if (!accepted.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'Ajoute tes amis avec leur adresse e-mail ci-dessus.'; box.append(e); }
  title(`Hors ligne (${off.length})`);
  off.forEach((p) => box.append(contactRow(p)));
  if (outgoing.length) {
    title('En attente');
    for (const c of outgoing) {
      const d = document.createElement('div'); d.className = 'request';
      d.innerHTML = `<span>${esc(c.profile.email)} n'a pas encore accepté</span>`;
      const x = document.createElement('button'); x.textContent = 'Annuler';
      x.onclick = async () => { await sb.from('wz_contacts').delete().match({ requester: me.id, addressee: c.profile.id }); loadContacts(); };
      d.append(x); box.append(d);
    }
  }
  const total = [...unread.values()].reduce((a, b) => a + b, 0);
  document.title = total ? `(${total}) MSG` : 'MSG';
}

$('add-form').onsubmit = async (e) => {
  e.preventDefault();
  const email = e.target.email.value.trim().toLowerCase();
  if (email === me.email) return toast('MSG', 'Tu ne peux pas t\'ajouter toi-même 😉');
  const { data: p } = await sb.from('wz_profiles').select('id').ilike('email', email).maybeSingle();
  if (!p) return toast('MSG', `Aucun compte MSG pour <b>${esc(email)}</b>. Invite cette personne à s'inscrire !`);
  const existing = contacts.find((c) => c.profile.id === p.id);
  if (existing) return toast('MSG', 'Ce contact est déjà dans ta liste.');
  const { error } = await sb.from('wz_contacts').insert({ requester: me.id, addressee: p.id });
  if (error) return toast('MSG', esc(error.message));
  e.target.reset();
  toast('MSG', `Demande envoyée à <b>${esc(email)}</b> !`);
  loadContacts();
};

/* ---------- temps réel ---------- */
function trackPresence() {
  if (!presenceChannel) return;
  if (me.status === 'offline') presenceChannel.untrack();
  else presenceChannel.track({ id: me.id, status: me.status });
}

async function connectRealtime() {
  presenceChannel = sb.channel('wz-presence', { config: { presence: { key: me.id } } });
  presenceChannel
    .on('presence', { event: 'sync' }, () => {
      if (!me || !presenceChannel) return;
      const state = presenceChannel.presenceState();
      const before = new Map(online);
      online.clear();
      for (const [id, metas] of Object.entries(state)) if (id !== me.id && metas[0]) online.set(id, metas[metas.length - 1].status);
      for (const [id] of online) {
        const p = profileOf(id);
        if (!before.has(id) && p && contacts.find((c) => c.profile.id === id)?.status === 'accepted' && presenceReady) {
          sounds.login();
          toast('MSG', `<span class="avatar" data-status="${online.get(id)}">${esc(p.avatar)}</span><span><b>${render(p.pseudo)}</b> vient de se connecter.</span>`, () => openConversation(id));
        }
      }
      presenceReady = true;
      renderContacts();
      if (openChat) renderChatHead();
    })
    .subscribe((s) => { if (s === 'SUBSCRIBED') trackPresence(); });

  // Ma boîte de réception pour les diffusions éphémères (écrit…)
  inboxChannel = sb.channel(`wz-user-${me.id}`);
  inboxChannel.on('broadcast', { event: 'typing' }, ({ payload }) => {
    if (payload.from !== openChat) return;
    const p = profileOf(payload.from);
    $('typing').textContent = `${p?.pseudo ?? 'Ton contact'} est en train d'écrire…`;
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => ($('typing').textContent = ''), 3500);
  }).subscribe();

  // Changements en base : messages, contacts, profils
  dbChannel = sb.channel('wz-db')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wz_messages', filter: `recipient=eq.${me.id}` }, ({ new: m }) => onIncoming(m))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'wz_contacts' }, (ev) => {
      if (!me) return;
      const r = ev.new?.requester ? ev.new : ev.old;
      if (ev.eventType === 'INSERT' && r.addressee === me.id) { sounds.message(); toast('MSG', 'Nouvelle demande d\'ajout !'); }
      loadContacts();
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'wz_profiles' }, ({ new: p }) => {
      const c = contacts.find((x) => x.profile.id === p.id);
      if (c) { c.profile = p; renderContacts(); if (openChat === p.id) renderChatHead(); }
    })
    .subscribe();
}
let presenceReady = false;

function onIncoming(m) {
  if (!me) return;
  const p = profileOf(m.sender);
  if (m.kind === 'wizz') { doShake(); sounds.wizz(); }
  else sounds.message();
  if (openChat === m.sender) {
    appendMessage(m);
    $('typing').textContent = '';
  } else {
    unread.set(m.sender, (unread.get(m.sender) ?? 0) + 1);
    renderContacts();
    const txt = m.kind === 'wizz' ? 'vient de t\'envoyer un Wizz !' : `dit : ${render(m.body.slice(0, 80))}`;
    toast(p?.pseudo ?? 'MSG', `<span class="avatar" data-status="${liveStatus(m.sender)}">${esc(p?.avatar ?? '💬')}</span><span><b>${render(p?.pseudo ?? '')}</b> ${txt}</span>`, () => openConversation(m.sender));
  }
}

function doShake() {
  const el = openChat ? $('chat') : $('app');
  el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  navigator.vibrate?.([80, 40, 80, 40, 120]);
}

/* ---------- conversation ---------- */
function renderChatHead() {
  const p = profileOf(openChat); if (!p) return;
  const st = liveStatus(p.id);
  $('chat-title').textContent = `${p.pseudo} — Conversation`;
  $('chat-avatar').textContent = p.avatar; $('chat-avatar').dataset.status = st;
  $('chat-pseudo').innerHTML = `${render(p.pseudo)} <small>(${STATUS_LABEL[st]})</small>`;
  $('chat-psm').innerHTML = render(p.personal_message || '');
}

async function openConversation(id) {
  openChat = id; unread.delete(id); renderContacts();
  $('chat').classList.remove('hidden');
  $('typing').textContent = ''; $('messages').innerHTML = '<div class="day">Chargement…</div>';
  renderChatHead();
  if (!isMobile()) $('send-input').focus();
  if (!outChannels.has(id)) { const ch = sb.channel(`wz-user-${id}`); ch.subscribe(); outChannels.set(id, ch); }
  const { data } = await sb.from('wz_messages').select('*')
    .or(`and(sender.eq.${me.id},recipient.eq.${id}),and(sender.eq.${id},recipient.eq.${me.id})`)
    .order('created_at', { ascending: false }).limit(100);
  if (openChat !== id) return;
  $('messages').innerHTML = '';
  lastDay = null;
  (data ?? []).reverse().forEach(appendMessage);
  if (!data?.length) $('messages').innerHTML = `<div class="day">Dis bonjour 👋</div>`;
}

let lastDay = null;
function appendMessage(m) {
  const box = $('messages');
  box.querySelector('.day:only-child')?.remove();
  const day = new Date(m.created_at).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  if (day !== lastDay) { lastDay = day; const d = document.createElement('div'); d.className = 'day'; d.textContent = day; box.append(d); }
  const mine = m.sender === me.id;
  const p = mine ? me : profileOf(m.sender);
  const el = document.createElement('div');
  if (m.kind === 'wizz') {
    el.className = 'msg wizz';
    el.textContent = mine ? `Tu as envoyé un Wizz ! (${fmtTime(m.created_at)})` : `${p?.pseudo ?? ''} t'a envoyé un Wizz ! (${fmtTime(m.created_at)})`;
  } else {
    el.className = 'msg' + (mine ? ' me' : '');
    el.innerHTML = `<span class="who">${render(p?.pseudo ?? '')} · ${fmtTime(m.created_at)}</span>${render(m.body)}`;
  }
  box.append(el);
  box.scrollTop = box.scrollHeight;
}

function closeChat() { openChat = null; $('chat').classList.add('hidden'); $('emo-panel').classList.add('hidden'); }
$('chat-close').onclick = closeChat;
$('chat-back').onclick = closeChat;

async function send(kind, body = '') {
  const to = openChat; if (!to) return;
  const { data, error } = await sb.from('wz_messages').insert({ sender: me.id, recipient: to, kind, body }).select().single();
  if (error) return toast('MSG', 'Message non envoyé : ce contact doit d\'abord t\'avoir accepté.');
  if (openChat === to) appendMessage(data);
}

$('send-form').onsubmit = (e) => {
  e.preventDefault();
  const t = $('send-input'), body = t.value.trim();
  if (!body) return;
  t.value = ''; send('text', body);
};
$('send-input').onkeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !isMobile()) { e.preventDefault(); $('send-form').requestSubmit(); }
};
$('send-input').oninput = () => {
  const now = Date.now();
  if (now - lastTypingSent < 2000 || !openChat) return;
  lastTypingSent = now;
  outChannels.get(openChat)?.send({ type: 'broadcast', event: 'typing', payload: { from: me.id } });
};
$('wizz-btn').onclick = () => {
  if (Date.now() - lastWizz < 5000) return toast('MSG', 'Doucement ! Un Wizz toutes les 5 secondes max. 😅');
  lastWizz = Date.now();
  doShake(); sounds.wizz(); send('wizz');
};
$('emo-panel').innerHTML = EMO_PANEL.map((e) => `<button type="button">${e}</button>`).join('');
$('emo-panel').onclick = (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  const t = $('send-input'); t.value += e.target.textContent; t.focus();
};
$('emo-btn').onclick = () => $('emo-panel').classList.toggle('hidden');

/* ---------- lancement ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
const { data: { session } } = await sb.auth.getSession();
if (recovering && session) showReset();
else if (session) start(); else showLogin();
