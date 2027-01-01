import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { WINKS, winkById, playWink } from './winks.js';

/* ---------- Winks : réglage d'animation (full = complètes, reduced = réduites, tap = seulement au toucher) ---------- */
function winkMode() {
  let v; try { v = localStorage.getItem('wizbo-winks'); } catch {}
  if (['full', 'reduced', 'tap'].includes(v)) return v;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'full';
}
const autoWink = (id) => { const m = winkMode(); if (m !== 'tap') playWink(id, { reduced: m === 'reduced' }); };
const replayWink = (id) => playWink(id, { reduced: winkMode() === 'reduced' });

// À lire avant que Supabase ne nettoie l'adresse : arrive-t-on depuis le lien « mot de passe oublié » ?
let recovering = /type=recovery/.test(location.hash);
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
sb.auth.onAuthStateChange((event) => { if (event === 'PASSWORD_RECOVERY') { recovering = true; showReset(); } });
const $ = (id) => document.getElementById(id);

const STATUS_LABEL = { online: 'En ligne', busy: 'Occupé', away: 'Absent', offline: 'Hors ligne' };
const AVATARS = ['🦋', '🐱', '🐶', '🦊', '🐼', '🐸', '🐵', '🦄', '🐙', '🌸', '⚽', '🎸', '🎮', '🌈', '😎', '👽'];
// Émojis Wizbo : insérés dans le texte sous forme de code :nom: et affichés en image.
const EMOJIS = ['01_joyeux', '02_rire', '03_rire_larmes', '04_clin_oeil', '05_amour', '06_bisou', '07_rougit', '08_tendre', '09_surpris', '10_triste',
  '11_pleure', '12_colere', '13_pensif', '14_dort', '15_langue', '16_cool', '18_fou_rire', '19_emerveille', '20_fete', '21_timide', '22_sceptique',
  '23_confus', '24_epuise', '26_malade', '27_nausee', '29_peur', '31_malicieux', '32_yeux_au_ciel', '33_coeur_rouge', '34_coeur_rose',
  '35_coeur_brise', '36_pouce_haut', '37_pouce_bas', '38_bravo', '39_merci', '40_salut', '41_ok', '42_feu', '43_etoile', '44_eclair', '45_cadeau',
  '46_confettis', '47_conversation', '48_musique', '49_soleil', '50_lune', '51_nuage', '52_arc_en_ciel', '53_cafe', '54_gateau', '55_pizza',
  '56_fleur', '57_chat', '58_chien', '59_telephone', '60_photo', '61_jeu', '62_horloge', '63_cadenas', '64_enveloppe'];
const EMO_FILE = new Map(EMOJIS.map((f) => [f.slice(3), f]));
// Raccourcis façon MSN : tapés au clavier, ils deviennent des émojis Wizbo.
const EMOTICONS = { ':)': 'joyeux', ':-)': 'joyeux', ':D': 'rire', ':-D': 'rire', ';)': 'clin_oeil', ';-)': 'clin_oeil', ':(': 'triste', ':-(': 'triste',
  ':P': 'langue', ':p': 'langue', ':O': 'surpris', ':o': 'surpris', '(L)': 'coeur_rouge', '(l)': 'coeur_rouge', '<3': 'coeur_rouge', '(U)': 'coeur_brise',
  '(K)': 'bisou', '(Y)': 'pouce_haut', '(y)': 'pouce_haut', '(N)': 'pouce_bas', '(n)': 'pouce_bas', ':@': 'colere', '8)': 'cool', 'B)': 'cool', '(H)': 'cool',
  ':$': 'rougit', ":'(": 'pleure', '(F)': 'fleur', '(*)': 'etoile', '(8)': 'musique', '(^)': 'gateau', '(G)': 'cadeau' };
const STICKERS = ['01_joyeux', '02_rire', '03_amoureux', '04_clin_oeil', '05_surpris', '06_triste', '07_colere', '08_fatigue', '09_ravi_vert',
  '10_bisou', '11_pensif', '12_gene', '13_malade', '14_emerveille', '15_taquin', '16_embarrasse', '17_endormi', '18_emu'];

// Mode démo (?demo) : l'écran d'accueil rempli avec des contacts d'exemple, sans connexion.
const DEMO = new URLSearchParams(location.search).has('demo');
let me = null;            // ma ligne wz_profiles
let contacts = [];        // [{ profile, status: 'pending'|'accepted', requester }]
const online = new Map(); // id -> statut annoncé en direct
const unread = new Map(); // id -> nb non lus
const awayBg = new Set(); // amis dont l'app est ouverte en arrière-plan (affichés « Absent »)
let presenceChannel = null, inboxChannel = null, dbChannel = null;
let openChat = null;      // id du contact ouvert
const outChannels = new Map(); // id -> canal de diffusion vers ce contact
let typingTimer = null, lastTypingSent = 0, lastWizz = 0;

/* ---------- utilitaires ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emoRe = new RegExp([':[a-z_]{2,20}:', ...Object.keys(EMOTICONS).sort((a, b) => b.length - a.length)
  .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))].join('|'), 'g');
const emoCode = (tok) => (/^:[a-z_]{2,20}:$/.test(tok) ? tok.slice(1, -1) : EMOTICONS[tok]);
const emoImg = (code) => `<img class="wemo" src="emojis/${EMO_FILE.get(code)}.webp" alt=":${code}:" draggable="false">`;
// Texte sûr (échappé) avec les émojis Wizbo en images.
function render(s) {
  let out = '', last = 0;
  for (const m of s.matchAll(emoRe)) {
    const code = emoCode(m[0]);
    if (!EMO_FILE.has(code)) continue;
    out += esc(s.slice(last, m.index)) + emoImg(code);
    last = m.index + m[0].length;
  }
  return out + esc(s.slice(last));
}
// Message composé uniquement de 1 à 3 émojis : affiché en grand.
function onlyEmojis(s) {
  let n = 0;
  const rest = s.replace(emoRe, (t) => (EMO_FILE.has(emoCode(t)) ? (n++, '') : t)).trim();
  return !rest && n > 0 && n <= 3;
}
const fmtTime = (d) => new Date(d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const isMobile = () => matchMedia('(pointer: coarse)').matches;

function liveStatus(id) {
  if (id === me?.id) return me.status;
  const p = profileOf(id);
  if (p?.is_bot) return p.status; // l'amie de test n'a pas de présence temps réel
  // pas dans la présence temps réel : « Absent » si son app est juste en arrière-plan, sinon « Hors ligne »
  return online.get(id) ?? (awayBg.has(id) ? 'away' : 'offline');
}
function profileOf(id) { return contacts.find((c) => c.profile.id === id)?.profile; }

/* ---------- sons (générés, aucun fichier) ---------- */
let audio = null;
// iPhone : le son suit le bouton silencieux (coupé en mode silence) ; le vibreur, lui, reste.
try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* non géré */ }

/* ---------- vibreur ---------- */
// Android : API Vibration. iPhone (iOS 18+) : pas d'API, mais basculer un interrupteur natif
// (<input type=checkbox switch>) produit un retour haptique, qu'on répète 3 fois.
let hapticEl = null;
function hapticTap() {
  if (!hapticEl) {
    hapticEl = document.createElement('label');
    hapticEl.setAttribute('aria-hidden', 'true');
    hapticEl.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none';
    const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1;
    hapticEl.append(i); document.body.append(hapticEl);
  }
  const prev = document.activeElement;
  hapticEl.click();
  if (prev && prev !== document.activeElement) prev.focus({ preventScroll: true }); // garde le clavier ouvert
}
function buzz() {
  if (typeof navigator.vibrate === 'function') { navigator.vibrate([120, 50, 120, 50, 120, 50, 120, 50, 300]); return; }
  for (const t of [0, 170, 340]) setTimeout(hapticTap, t); // tac-tac-tac (même en silencieux)
}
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

/* ---------- avatars ---------- */
const AVATAR_BASE = `${SUPABASE_URL}/storage/v1/object/public/wz-avatars/`;
const isImg = (a) => typeof a === 'string' && (a.startsWith(AVATAR_BASE) || a.startsWith('demo/'));
const hueOf = (id = '') => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 200);
function avatar(p, size) {
  const st = liveStatus(p.id);
  const inner = isImg(p.avatar) ? `<img src="${esc(p.avatar)}" alt="">` : esc(p.avatar || (p.pseudo || '?')[0].toUpperCase());
  return `<span class="ava" style="${size ? `--s:${size}px;` : ''}--h:${hueOf(p.id)}"><span class="ph">${inner}</span><i class="led" data-s="${st}"></i></span>`;
}

/* ---------- notifications ---------- */
function toast(title, html, onClick, who) {
  const el = document.createElement('div');
  el.className = 'toast glass';
  el.innerHTML = `${who ? avatar(who) : '<img class="mini" src="logo.png" alt="">'}<span>${html}</span>`;
  el.onclick = () => { el.remove(); onClick?.(); };
  $('toasts').append(el);
  setTimeout(() => el.remove(), 6000);
  if (document.hidden && !pushEndpoint && 'Notification' in window && Notification.permission === 'granted') {
    const n = new Notification(title, { body: el.textContent, icon: 'icon-180.png' });
    n.onclick = () => { window.focus(); onClick?.(); };
  }
}

/* ---------- thème jour / nuit / auto ---------- */
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function themePref() { try { return localStorage.getItem('wizbo-theme') || 'light'; } catch { return 'light'; } }
// Thèmes de couleur : 'wizbo' (défaut, sans attribut) + palettes définies en fin de style.css.
const PALETTES = [
  { id: 'wizbo', label: 'Wizbo', sw: 'linear-gradient(135deg, #a9f7b4, #6ee4fb 55%, #b9a8ff)', meta: ['#d9e5fd', '#121633'] },
  { id: 'candy', label: 'Candy', sw: 'linear-gradient(135deg, #ffb8d6, #e9b8ff 55%, #ffcfae)', meta: ['#fbe3ef', '#2a1430'] },
  { id: 'ocean', label: 'Océan', sw: 'linear-gradient(135deg, #9ef5e4, #6fdcf2 55%, #86bdff)', meta: ['#d3eff9', '#0b2236'] },
  { id: 'emeraude', label: 'Émeraude', sw: 'linear-gradient(135deg, #c4f7b4, #86ecc0 55%, #4fd6a6)', meta: ['#d8f5e7', '#0b2620'] },
  { id: 'miel', label: 'Miel', sw: 'linear-gradient(135deg, #ffeaa6, #ffd36e 55%, #f9b956)', meta: ['#fcf1d6', '#2a2110'] },
];
function palettePref() { let v; try { v = localStorage.getItem('wizbo-palette'); } catch {} return PALETTES.some((x) => x.id === v) ? v : 'wizbo'; }
function applyTheme() {
  const pref = themePref(), pal = palettePref();
  const dark = pref === 'dark' || (pref === 'auto' && darkQuery.matches);
  const root = document.documentElement;
  root.dataset.theme = dark ? 'dark' : 'light';
  if (pal === 'wizbo') delete root.dataset.palette; else root.dataset.palette = pal;
  document.querySelector('meta[name="theme-color"]').content = PALETTES.find((x) => x.id === pal).meta[dark ? 1 : 0];
}
function setPalette(v) { try { localStorage.setItem('wizbo-palette', v); } catch { /* stockage bloqué */ } applyTheme(); }
function setTheme(v) { try { localStorage.setItem('wizbo-theme', v); } catch { /* stockage bloqué */ } applyTheme(); }
darkQuery.addEventListener('change', applyTheme);
applyTheme();

/* ---------- notifications push (même app fermée) ---------- */
const VAPID_PUBLIC = 'BHpDuxwr1C3KNDYtIOxyBBQ90ZcnWjbI-q9Zav9q0Qke78UOOJBmxjFnha-KoGX-XSAOf0K7dMFkcB2t3xG_744';
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let pushEndpoint = null, heartbeat = null;
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const b64uBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function currentSub() {
  if (!pushSupported()) return null;
  return (await navigator.serviceWorker.ready).pushManager.getSubscription();
}
async function saveSub(sub) {
  const j = sub.toJSON();
  pushEndpoint = sub.endpoint;
  const { error } = await sb.from('wz_push_subs').upsert({ endpoint: j.endpoint, user_id: me.id, p256dh: j.keys.p256dh, auth: j.keys.auth,
    active_at: document.visibilityState === 'visible' ? new Date().toISOString() : null });
  if (error) console.warn('push', error.message);
}
// Quand l'app est à l'écran, le serveur n'envoie pas de push à cet appareil (l'alerte s'affiche déjà dans l'app).
function markActive(leaving = false) {
  if (!me || !pushEndpoint) return;
  sb.from('wz_push_subs').update({ active_at: !leaving && document.visibilityState === 'visible' ? new Date().toISOString() : null })
    .eq('endpoint', pushEndpoint).then(() => {});
}
document.addEventListener('visibilitychange', () => markActive());
window.addEventListener('pagehide', () => markActive(true));

async function initPush() {
  if (DEMO || !pushSupported() || !me) return refreshPushUI();
  try {
    if (Notification.permission === 'granted') {
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) ?? await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(VAPID_PUBLIC) });
      if (me) await saveSub(sub);
    } else if (Notification.permission === 'default') {
      setTimeout(() => me && toast('Wizbo', '🔔 Active les notifications pour recevoir les messages même app fermée', () => openSheet('settings')), 2500);
    }
  } catch (e) { console.warn('push', e); }
  clearInterval(heartbeat);
  heartbeat = setInterval(() => document.visibilityState === 'visible' && markActive(), 20000);
  refreshPushUI();
}
async function enablePush() {
  const btn = $('push-btn'); btn.disabled = true;
  try {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) ?? await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(VAPID_PUBLIC) });
      await saveSub(sub);
      toast('Wizbo', '🔔 Notifications activées sur cet appareil !');
    }
  } catch (e) { toast('Wizbo', 'Impossible d\'activer les notifications : ' + render(e.message || String(e))); }
  btn.disabled = false;
  refreshPushUI();
}
async function disablePush() {
  clearInterval(heartbeat);
  try {
    const sub = await currentSub();
    if (sub) { await sb.from('wz_push_subs').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); }
  } catch {}
  pushEndpoint = null;
}
async function refreshPushUI() {
  const btn = $('push-btn'), info = $('push-info');
  if (!btn) return; // la rubrique n'est affichée que dans les Paramètres
  btn.classList.add('hidden');
  if (DEMO) { info.textContent = 'Indisponible en mode démo.'; return; }
  if (!pushSupported()) {
    info.textContent = isIOS && !isStandalone
      ? 'Sur iPhone : touche Partager ⬆️ puis « Sur l’écran d’accueil », ouvre Wizbo depuis la nouvelle icône, puis reviens ici.'
      : 'Ce navigateur ne gère pas les notifications.';
    return;
  }
  if (Notification.permission === 'denied') {
    info.textContent = 'Notifications bloquées. Réautorise-les dans les réglages (Réglages › Notifications › Wizbo sur iPhone).';
    return;
  }
  const on = Notification.permission === 'granted' && !!(await currentSub());
  info.textContent = on ? '✅ Activées sur cet appareil, même quand Wizbo est fermé.' : 'Reçois les messages même quand Wizbo est fermé.';
  btn.textContent = on ? 'Désactiver sur cet appareil' : 'Activer les notifications';
  btn.className = on ? 'btn-ghost slim' : 'btn-primary slim';
}
async function togglePush() {
  if (pushEndpoint && Notification.permission === 'granted') { await disablePush(); refreshPushUI(); } else enablePush();
}
// Ouvre la bonne vue quand on touche une notification (?chat=<id> ou ?notif).
function handleLink(href) {
  if (!me || DEMO) return;
  const q = new URL(href, location.href).searchParams;
  if (q.get('chat') && !(hidden.has(q.get('chat')) && !hiddenOpen)) openConversation(q.get('chat'));
  else if (q.has('notif')) openSheet('notif');
  if (q.has('chat') || q.has('notif')) history.replaceState(null, '', location.pathname);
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
        const { error: pe } = await sb.from('wz_profiles').insert({ id: data.user.id, pseudo, status, avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)] });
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

async function logout() {
  closeSheet();
  if (DEMO) { location.href = location.pathname; return; }
  setBg(false); // déconnexion = « Hors ligne »
  await disablePush();
  await stop();
  await sb.auth.signOut();
  showLogin();
}

function showLogin() {
  $('app').classList.add('hidden'); $('chat').classList.add('hidden'); $('login').classList.remove('hidden');
}

/* ---------- démarrage de session ---------- */
async function start(statusAtLogin) {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return showLogin();
  let { data: prof } = await sb.from('wz_profiles').select('*').eq('id', user.id).maybeSingle();
  if (!prof) { // compte créé ailleurs : on crée la fiche
    const ins = await sb.from('wz_profiles').insert({ id: user.id, pseudo: user.email.split('@')[0] }).select().single();
    prof = ins.data;
  }
  me = prof;
  me.email = user.email; // mon e-mail vient de ma session, il n'est plus public
  if (statusAtLogin && statusAtLogin !== me.status) await updateMe({ status: statusAtLogin });

  showApp();
  await loadContacts();
  await connectRealtime();
  loadAway();
  sb.rpc('wz_mark_delivered').then(() => {});
  loadUnread();
  sb.rpc('wz_is_admin').then(({ data }) => { if (me) me.isAdmin = !!data; });
  await initPush();
  beat();
  handleLink(location.href);
}

function showApp() {
  $('login').classList.add('hidden'); $('reset').classList.add('hidden'); $('app').classList.remove('hidden');
  renderMe();
  renderContacts();
}

async function stop() {
  for (const ch of [presenceChannel, inboxChannel, dbChannel, ...outChannels.values()]) if (ch) await sb.removeChannel(ch);
  presenceChannel = inboxChannel = dbChannel = null; outChannels.clear(); online.clear(); unread.clear(); awayBg.clear();
  me = null; contacts = []; openChat = null; hidden = new Set(); hiddenOpen = false;
}

/* ---------- mon profil ---------- */
function statusButtons(box) {
  box.innerHTML = Object.entries(STATUS_LABEL).map(([k, v]) =>
    `<button type="button" data-v="${k}" aria-pressed="${me.status === k}"><i class="led" data-s="${k}"></i>${k === 'offline' ? 'Invisible' : v}</button>`).join('');
  box.onclick = (e) => { const b = e.target.closest('button'); if (b) updateMe({ status: b.dataset.v }); };
}
function avatarButtons(box) {
  box.innerHTML = AVATARS.map((a) => `<button type="button" aria-pressed="${me.avatar === a}">${a}</button>`).join('');
  box.onclick = (e) => { const b = e.target.closest('button'); if (b) setAvatar(b.textContent); };
}
function renderMe() {
  if (!me) return;
  $('my-avatar').innerHTML = avatar(me, 90);
  $('my-name').innerHTML = render(me.pseudo);
  $('my-pill').dataset.s = me.status;
  $('my-pill').querySelector('.led').dataset.s = me.status;
  $('my-status-label').textContent = STATUS_LABEL[me.status];
  $('my-psm').innerHTML = render(me.personal_message || '');
  $('my-psm').classList.toggle('hidden', !me.personal_message);
  if (document.activeElement !== $('my-pseudo')) $('my-pseudo').value = me.pseudo;
  if (document.activeElement !== $('my-message')) $('my-message').value = me.personal_message || '';
  statusButtons($('status-choice-profile'));
  avatarButtons($('avatar-choice-profile'));
  $('photo-preview').innerHTML = avatar(me, 76);
  $('photo-pick').textContent = isImg(me.avatar) ? 'Changer de photo' : 'Choisir une photo';
  $('photo-remove').classList.toggle('hidden', !isImg(me.avatar));
}
async function updateMe(patch) {
  Object.assign(me, patch);
  renderMe();
  if (DEMO) return;
  await sb.from('wz_profiles').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', me.id);
  if ('status' in patch) trackPresence();
}
$('my-pseudo').onchange = (e) => { const v = e.target.value.trim(); if (v) updateMe({ pseudo: v }); else renderMe(); };
$('my-message').onchange = (e) => updateMe({ personal_message: e.target.value.trim() });
for (const id of ['my-pseudo', 'my-message']) $(id).onkeydown = (e) => { if (e.key === 'Enter') e.target.blur(); };
$('profile-card').onclick = () => switchTab('profile');

/* ---------- photo de profil ---------- */
$('photo-pick').onclick = () => $('photo-input').click();
$('photo-remove').onclick = () => setAvatar(AVATARS[Math.floor(Math.random() * AVATARS.length)]);

// Choisir un emoji ou retirer la photo : on supprime aussi l'ancienne photo du stockage.
async function setAvatar(value) {
  const old = me.avatar;
  await updateMe({ avatar: value });
  if (!DEMO && old !== value && old?.startsWith(AVATAR_BASE)) sb.storage.from('wz-avatars').remove([old.slice(AVATAR_BASE.length)]);
}

$('photo-input').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (DEMO) return toast('Wizbo', 'Mode démo : connecte-toi pour mettre ta photo.');
  if (!file.type.startsWith('image/')) return toast('Wizbo', 'Choisis une image (photo ou capture).');
  document.body.classList.add('uploading');
  try {
    const blob = await squarePhoto(file, 384);
    const path = `${me.id}/${Date.now()}.jpg`;
    const { error } = await sb.storage.from('wz-avatars').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
    if (error) throw error;
    await setAvatar(AVATAR_BASE + path);
    toast('Wizbo', 'Ta photo de profil est en place !', null, me);
  } catch {
    toast('Wizbo', 'La photo n\'a pas pu être envoyée. Réessaie avec une autre image.');
  } finally {
    document.body.classList.remove('uploading');
  }
};

// Recadre au centre en carré et réduit la photo (≈ 30 Ko) avant l'envoi.
async function squarePhoto(file, size) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch {
    img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(file); });
  }
  const w = img.width, h = img.height, s = Math.min(w, h);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, size, size);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.86));
  if (!blob) throw new Error('conversion impossible');
  return blob;
}

/* ---------- onglets ---------- */
let currentTab = 'friends';
function switchTab(t) {
  currentTab = t;
  for (const b of document.querySelectorAll('.tb')) b.classList.toggle('active', b.dataset.tab === t);
  // Lentille de verre : glisse jusqu'à l'onglet choisi, avec un petit étirement liquide.
  const bar = document.querySelector('.tabbar'), i = ['friends', 'convs', 'profile'].indexOf(t);
  if (bar.style.getPropertyValue('--i') !== String(i)) {
    const lens = bar.querySelector('.tb-lens');
    if (bar.style.getPropertyValue('--i')) { lens.classList.remove('travel'); void lens.offsetWidth; lens.classList.add('travel'); }
    bar.style.setProperty('--i', i);
  }
  for (const id of ['friends', 'convs', 'profile']) $(`tab-${id}`).classList.toggle('hidden', id !== t);
  if (t === 'convs') loadConversations();
  scrollTo(0, 0);
}
for (const b of document.querySelectorAll('.tb')) b.onclick = () => switchTab(b.dataset.tab);

/* ---------- contacts ---------- */
let favorites = new Set();
let hidden = new Set();      // discussions cachées (liste privée)
let hiddenOpen = false;      // déverrouillées par le code secret, jusqu'à la prochaine sortie de l'app
async function loadContacts() {
  if (!me || DEMO) return;
  const { data: rows } = await sb.from('wz_contacts').select('*');
  if (!me) return;
  const ids = [...new Set((rows ?? []).map((r) => (r.requester === me.id ? r.addressee : r.requester)))];
  const { data: profs } = ids.length ? await sb.from('wz_profiles').select('*').in('id', ids) : { data: [] };
  if (!me) return;
  contacts = (rows ?? []).map((r) => ({
    profile: profs.find((p) => p.id === (r.requester === me.id ? r.addressee : r.requester)),
    status: r.status, requester: r.requester,
  })).filter((c) => c.profile);
  const [{ data: favs }, { data: hid }] = await Promise.all([sb.from('wz_favorites').select('friend'), sb.from('wz_hidden').select('friend')]);
  favorites = new Set((favs ?? []).map((f) => f.friend));
  hidden = new Set((hid ?? []).map((h) => h.friend));
  renderContacts();
  if (sheetKind === 'contact') openSheet('contact');
}

function contactRow(p, sub) {
  const n = unread.get(p.id);
  const b = document.createElement('button');
  b.className = 'row';
  b.innerHTML = `${avatar(p)}<span class="row-main"><div class="row-name">${render(p.pseudo)}</div>${sub ? `<div class="row-sub">${sub}</div>` : ''}</span>
    ${n ? `<span class="count">${n}</span>` : ''}<svg class="chev"><use href="#i-chevron"/></svg>`;
  b.onclick = () => openConversation(p.id);
  return b;
}

const GROUPS = [
  { key: 'online', title: 'En ligne', match: (s) => s === 'online' },
  { key: 'busy', title: 'Occupés', match: (s) => s === 'busy' || s === 'away' },
  { key: 'offline', title: 'Hors ligne', match: (s) => s === 'offline' },
];

function renderContacts() {
  if (!me) return;
  const box = $('groups');
  box.innerHTML = '';
  const accepted = contacts.filter((c) => c.status === 'accepted' && !hidden.has(c.profile.id)).map((c) => c.profile);
  if (!accepted.length) {
    const e = document.createElement('div');
    e.className = 'empty-card glass';
    e.innerHTML = 'Ta liste d\'amis est vide pour l\'instant.<button class="btn-primary" type="button">Ajouter un ami</button>';
    e.querySelector('button').onclick = () => openSheet('notif');
    box.append(e);
  }
  const favs = accepted.filter((p) => favorites.has(p.id));
  if (favs.length) {
    const sec = document.createElement('section');
    sec.className = 'group glass'; sec.dataset.g = 'fav';
    sec.innerHTML = `<div class="group-head"><span class="fav-star" aria-hidden="true">★</span>Favoris <span class="g-count">(${favs.length})</span></div><div class="group-list"></div>`;
    const ul = sec.querySelector('.group-list');
    favs.sort((a, b) => GROUPS.findIndex((g) => g.match(liveStatus(a.id))) - GROUPS.findIndex((g) => g.match(liveStatus(b.id))))
      .forEach((p) => ul.append(contactRow(p, `<span class="st-txt" data-s="${liveStatus(p.id)}">${STATUS_LABEL[liveStatus(p.id)]}</span>`)));
    box.append(sec);
  }
  for (const g of GROUPS) {
    const list = accepted.filter((p) => g.match(liveStatus(p.id)) && !favorites.has(p.id));
    if (!accepted.length || (!list.length && !DEMO)) continue;
    const sec = document.createElement('section');
    sec.className = 'group glass'; sec.dataset.g = g.key;
    sec.innerHTML = `<div class="group-head"><i class="led" data-s="${g.key}"></i>${g.title} <span class="g-count">(${list.length})</span></div><div class="group-list"></div>`;
    const ul = sec.querySelector('.group-list');
    list.forEach((p) => ul.append(contactRow(p, p.personal_message ? render(p.personal_message) : STATUS_LABEL[liveStatus(p.id)])));
    box.append(sec);
  }
  updateBadges();
}

function updateBadges() {
  if (!me) return;
  const requests = contacts.filter((c) => c.status === 'pending' && c.requester !== me.id).length;
  const totalUnread = [...unread].reduce((a, [id, n]) => a + (hidden.has(id) ? 0 : n), 0);
  $('notif-badge').textContent = requests;
  $('notif-badge').classList.toggle('hidden', !requests);
  $('conv-badge').classList.toggle('hidden', !totalUnread);
  document.title = totalUnread ? `(${totalUnread}) Wizbo` : 'Wizbo';
  if (sheetKind === 'notif') openSheet('notif');
}

/* ---------- conversations ---------- */
async function loadConversations() {
  const box = $('conv-list');
  if (DEMO) { box.innerHTML = '<div class="empty-line">Tes conversations apparaîtront ici.</div>'; return; }
  if (!me) return;
  const { data } = await sb.from('wz_messages').select('*').order('created_at', { ascending: false }).limit(300);
  if (!me || currentTab !== 'convs') return;
  const last = new Map();
  for (const m of data ?? []) { const other = m.sender === me.id ? m.recipient : m.sender; if (!last.has(other)) last.set(other, m); }
  box.innerHTML = '';
  for (const [id, m] of last) {
    const p = profileOf(id); if (!p || hidden.has(id)) continue;
    const prefix = m.sender === me.id ? 'Toi : ' : '';
    const txt = m.kind === 'wizz' ? '<img class="wz-ico" src="icons/wizz.png" alt="">Wizz !' : m.kind === 'sticker' ? '🙂 Sticker' : m.kind === 'photo' ? '📷 Photo' : m.kind === 'gif' ? '🎞️ GIF' : m.kind === 'wink' ? `✨ Wink ${esc(winkById(m.body)?.label ?? '')}` : render(m.body.slice(0, 80));
    const row = contactRow(p, prefix + txt);
    row.querySelector('.row-main').insertAdjacentHTML('afterend', `<span class="row-time">${fmtTime(m.created_at)}</span>`);
    box.append(row);
  }
  if (!box.children.length) box.innerHTML = '<div class="empty-line">Aucune conversation pour l\'instant. Touche un ami pour lui écrire !</div>';
}

/* ---------- discussions cachées ---------- */
// Accès secret : appui long (≈1 s) sur le logo Wizbo en haut, puis code à 4 chiffres.
let codeStep = null, codeFirst = '', hiddenPick = false;
async function hideChat(id) {
  const { error } = await sb.from('wz_hidden').insert({ owner: me.id, friend: id });
  if (error && !/duplicate/.test(error.message)) return toast('Wizbo', 'Action impossible pour le moment, réessaie.');
  hidden.add(id); unread.delete(id);
  renderContacts(); if (currentTab === 'convs') loadConversations();
  hiddenPick = false; openSheet('hidden');
}
async function unhideChat(id) {
  await sb.from('wz_hidden').delete().match({ owner: me.id, friend: id });
  hidden.delete(id); renderContacts(); if (currentTab === 'convs') loadConversations();
  openSheet('hidden');
}
function lockHidden() {
  if (!hiddenOpen) return;
  hiddenOpen = false;
  if (sheetKind === 'hidden') closeSheet();
  if (hidden.has(openChat)) closeChat();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') lockHidden(); });
{
  const brand = document.querySelector('#app .brand');
  let t = null;
  const cancel = () => clearTimeout(t);
  brand.addEventListener('pointerdown', () => { cancel(); t = setTimeout(() => { if (me && !DEMO) { hapticTap(); hiddenPick = false; openSheet('hidden'); } }, 900); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) brand.addEventListener(ev, cancel);
  brand.addEventListener('contextmenu', (e) => e.preventDefault());
}
async function hiddenSheet(body) {
  $('sheet-title').textContent = 'Discussions cachées';
  body.onclick = null;
  if (hiddenOpen && hiddenPick) {
    const list = contacts.filter((c) => c.status === 'accepted' && !hidden.has(c.profile.id)).map((c) => c.profile);
    body.innerHTML = `<div class="sheet-section">Choisis la discussion à cacher</div><div class="group-list" id="h-list"></div>
      ${list.length ? '' : '<div class="empty-line" style="padding-left:0">Aucun ami à cacher.</div>'}
      <button type="button" class="btn-ghost" id="h-back" style="margin-top:12px">Retour</button>`;
    for (const p of list) { const row = contactRow(p); row.onclick = () => hideChat(p.id); $('h-list').append(row); }
    $('h-back').onclick = () => { hiddenPick = false; openSheet('hidden'); };
    return;
  }
  if (hiddenOpen) {
    const list = [...hidden].map(profileOf).filter(Boolean);
    body.innerHTML = `<div class="sheet-section">Visibles seulement ici</div><div class="group-list" id="h-list"></div>
      ${list.length ? '' : '<div class="empty-line" style="padding-left:0">Aucune discussion cachée pour l\'instant.</div>'}
      <button type="button" class="btn-primary" id="h-add" style="margin-top:12px">Cacher une discussion</button>
      <p class="hid-hint" style="margin:12px 0 0;font-size:13px">Une discussion cachée n'apparaît plus nulle part et ne t'envoie aucune notification. Ton ami n'en sait rien.</p>
      <button type="button" class="link small" id="h-change">Changer le code secret</button>`;
    for (const p of list) {
      const row = contactRow(p);
      row.onclick = () => { openChat = p.id; closeSheet(); openConversation(p.id); };
      const un = document.createElement('span');
      un.className = 'chip'; un.textContent = 'Ne plus cacher'; un.setAttribute('role', 'button');
      un.onclick = (e) => { e.stopPropagation(); unhideChat(p.id); };
      row.querySelector('.chev').replaceWith(un);
      $('h-list').append(row);
    }
    $('h-add').onclick = () => { hiddenPick = true; openSheet('hidden'); };
    $('h-change').onclick = () => { codeStep = 'old'; renderCode(body); };
    return;
  }
  const { data: hasCode } = await sb.rpc('wz_hidden_has_code');
  if (sheetKind !== 'hidden') return;
  codeStep = hasCode ? 'unlock' : 'new';
  renderCode(body);
}
let oldCode = '';
function renderCode(body, err = '') {
  const txt = {
    unlock: 'Entre ton code secret.',
    new: 'Choisis un code secret à 4 chiffres. Il te servira à ouvrir tes discussions cachées.',
    confirm: 'Retape le code pour confirmer.',
    old: 'Entre ton code actuel.',
    password: 'Code oublié ? Confirme avec le mot de passe de ton compte Wizbo pour en choisir un nouveau.',
  }[codeStep];
  const pw = codeStep === 'password';
  body.innerHTML = `<div class="hid-pad">
      <img class="hid-ico" src="emojis/63_cadenas.webp" alt="">
      <p class="hid-hint">${txt}</p>
      <form id="h-form">${pw
        ? '<input type="password" id="h-code" autocomplete="current-password" placeholder="Mot de passe" required>'
        : '<input type="password" id="h-code" class="code-input" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="Code secret">'}
        <p class="error" id="h-err" role="alert">${err}</p>
        <button type="submit" class="btn-primary">${pw ? 'Confirmer' : 'Valider'}</button></form>
      ${codeStep === 'unlock' ? '<button type="button" class="link small" id="h-forgot">Code oublié ?</button>' : ''}
    </div>`;
  const input = $('h-code');
  setTimeout(() => input.focus(), 50);
  if (!pw) input.oninput = () => { input.value = input.value.replace(/\D/g, '').slice(0, 4); if (input.value.length === 4) $('h-form').requestSubmit(); };
  if ($('h-forgot')) $('h-forgot').onclick = () => { codeStep = 'password'; renderCode(body); };
  $('h-form').onsubmit = (e) => { e.preventDefault(); submitCode(body, input.value); };
}
async function submitCode(body, v) {
  const btn = body.querySelector('#h-form button'); if (btn.disabled) return; btn.disabled = true;
  const again = (err) => renderCode(body, err);
  if (codeStep === 'password') {
    const { error } = await sb.auth.signInWithPassword({ email: me.email, password: v });
    if (error) return again('Mot de passe incorrect.');
    codeStep = 'new'; oldCode = ''; return again();
  }
  if (!/^\d{4}$/.test(v)) return again('Le code doit contenir 4 chiffres.');
  if (codeStep === 'unlock' || codeStep === 'old') {
    const { data } = await sb.rpc('wz_hidden_check', { code: v });
    if (data === 'ok') {
      if (codeStep === 'old') { oldCode = v; codeStep = 'new'; return again(); }
      hiddenOpen = true; return openSheet('hidden');
    }
    if (String(data).startsWith('locked')) return again(`Trop d'essais. Réessaie dans ${Math.ceil(+String(data).split(':')[1] / 60)} min.`);
    return again('Code incorrect.');
  }
  if (codeStep === 'new') { codeFirst = v; codeStep = 'confirm'; return again(); }
  if (codeStep === 'confirm') {
    if (v !== codeFirst) { codeStep = 'new'; return again('Les deux codes ne correspondent pas, recommence.'); }
    const { data } = await sb.rpc('wz_hidden_set_code', { code: v, old: oldCode || null });
    oldCode = '';
    if (data !== 'ok') { codeStep = 'unlock'; return again('Impossible d\'enregistrer ce code, réessaie.'); }
    hiddenOpen = true;
    toast('Wizbo', 'Code secret enregistré.');
    return openSheet('hidden');
  }
}

/* ---------- feuilles du bas ---------- */
let sheetKind = null;
let contactId = null;
function openContact(id) { contactId = id; closePanel(); openSheet('contact'); }
function openSheet(kind) {
  sheetKind = kind;
  const body = $('sheet-body');
  $('sheet').classList.remove('hidden');
  if (kind === 'notif') {
    $('sheet-title').textContent = 'Notifications';
    const incoming = contacts.filter((c) => c.status === 'pending' && c.requester !== me.id);
    const outgoing = contacts.filter((c) => c.status === 'pending' && c.requester === me.id);
    // garder la saisie et les résultats de recherche quand la feuille se redessine
    const keep = $('add-form') && { v: $('add-form').who.value, r: $('add-results').innerHTML, c: $('add-results').onclick, f: document.activeElement === $('add-form').who };
    body.innerHTML = `
      <div class="sheet-section">Ajouter un ami</div>
      <form class="row-form" id="add-form"><input type="text" name="who" required autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Pseudo ou e-mail"><button class="chip ok" type="submit">Ajouter</button></form>
      <div id="add-results"></div>
      <div class="sheet-section">Demandes reçues</div>
      ${incoming.length ? incoming.map((c) => `<div class="req" data-id="${c.profile.id}">${avatar(c.profile)}<div class="req-main">${render(c.profile.pseudo)}${c.profile.personal_message ? `<small>${render(c.profile.personal_message)}</small>` : ''}</div><button class="chip ok" data-act="accept">Accepter</button><button class="chip" data-act="refuse">Refuser</button></div>`).join('') : '<div class="empty-line" style="padding-left:0">Aucune nouvelle demande.</div>'}
      ${outgoing.length ? `<div class="sheet-section">En attente</div>${outgoing.map((c) => `<div class="req" data-id="${c.profile.id}">${avatar(c.profile)}<div class="req-main">${render(c.profile.pseudo)}<small>n'a pas encore accepté</small></div><button class="chip" data-act="cancel">Annuler</button></div>`).join('')}` : ''}`;
    $('add-form').onsubmit = addFriend;
    if (keep) { $('add-form').who.value = keep.v; $('add-results').innerHTML = keep.r; $('add-results').onclick = keep.c; if (keep.f) $('add-form').who.focus(); }
    body.onclick = async (e) => {
      const b = e.target.closest('[data-act]'); if (!b || DEMO) return;
      const id = b.closest('.req').dataset.id;
      if (b.dataset.act === 'accept') await sb.from('wz_contacts').update({ status: 'accepted' }).match({ requester: id, addressee: me.id });
      if (b.dataset.act === 'refuse') await sb.from('wz_contacts').delete().match({ requester: id, addressee: me.id });
      if (b.dataset.act === 'cancel') await sb.from('wz_contacts').delete().match({ requester: me.id, addressee: id });
      loadContacts();
    };
  } else if (kind === 'hidden') {
    hiddenSheet(body);
  } else if (kind === 'contact') {
    const p = profileOf(contactId);
    if (!p || contacts.find((c) => c.profile.id === contactId)?.status !== 'accepted') { closeSheet(); return; }
    const st = liveStatus(p.id), fav = favorites.has(p.id);
    $('sheet-title').textContent = 'Profil';
    body.innerHTML = `<div class="contact-card">${avatar(p, 78)}
        <div class="cc-info"><h4>${render(p.pseudo)}</h4><span class="pill" data-s="${st === 'away' ? 'busy' : st}">${STATUS_LABEL[st]}</span>
        ${p.personal_message ? `<p>${render(p.personal_message)}</p>` : ''}</div></div>
      <button type="button" class="btn-ghost fav-btn" id="c-fav" aria-pressed="${fav}">${fav ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}</button>
      <div class="sheet-section">Gérer ce contact</div>
      <div id="c-zone">
        <button type="button" class="btn-ghost danger" data-act="remove">Supprimer ce contact</button>
        <button type="button" class="btn-ghost danger" data-act="block">Bloquer ${render(p.pseudo)}</button>
      </div>`;
    body.querySelector('.contact-card .ava').onclick = () => openAvatar(p);
    $('c-fav').onclick = async () => {
      if (favorites.has(p.id)) { favorites.delete(p.id); await sb.from('wz_favorites').delete().match({ owner: me.id, friend: p.id }); }
      else { favorites.add(p.id); const { error } = await sb.from('wz_favorites').insert({ owner: me.id, friend: p.id }); if (error) favorites.delete(p.id); }
      renderContacts(); openSheet('contact');
    };
    $('c-zone').onclick = (e) => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const zone = $('c-zone'), name = render(p.pseudo);
      if (b.dataset.act === 'cancel') return openSheet('contact');
      if (b.dataset.act === 'remove' || b.dataset.act === 'block') {
        const block = b.dataset.act === 'block';
        zone.innerHTML = `<div class="confirm-box">
          <b>${block ? `Bloquer ${name} ?` : `Supprimer ${name} de tes contacts ?`}</b>
          <ul>${block
            ? `<li>${name} est retiré(e) de tes contacts et de tes favoris.</li><li>Vous ne pourrez plus vous écrire, ni voir vos statuts de connexion.</li><li>${name} ne pourra plus t'envoyer de demande d'ami. Il ou elle n'est pas prévenu(e).</li><li>Tu pourras le ou la débloquer dans Paramètres.</li>`
            : `<li>${name} est retiré(e) de ta liste d'amis et de tes favoris (et toi de la sienne).</li><li>Vous ne pourrez plus vous écrire ; l'historique de la conversation reste visible.</li><li>Vous pourrez de nouveau vous ajouter plus tard.</li>`}</ul>
          <div class="confirm-btns"><button type="button" class="btn-ghost" data-act="cancel">Annuler</button>
          <button type="button" class="btn-ghost danger solid" data-act="${block ? 'do-block' : 'do-remove'}">${block ? 'Bloquer' : 'Supprimer'}</button></div></div>`;
        return;
      }
      (async () => {
        b.disabled = true;
        const { error } = b.dataset.act === 'do-block'
          ? await sb.rpc('wz_block', { target: p.id })
          : await sb.from('wz_contacts').delete().or(`and(requester.eq.${me.id},addressee.eq.${p.id}),and(requester.eq.${p.id},addressee.eq.${me.id})`);
        if (error) { b.disabled = false; return toast('Wizbo', 'Action impossible pour le moment, réessaie.'); }
        favorites.delete(p.id);
        closeSheet(); if (openChat === p.id) closeChat();
        toast('Wizbo', b.dataset.act === 'do-block' ? `<b>${name}</b> est bloqué(e).` : `<b>${name}</b> a été retiré(e) de tes contacts.`);
        loadContacts();
      })();
    };
  } else if (kind === 'settings') {
    $('sheet-title').textContent = 'Paramètres';
    const pref = themePref();
    const pal = palettePref();
    body.innerHTML = `<div class="sheet-section">Thème</div>
      <div class="pal-grid" id="s-palette" role="radiogroup" aria-label="Thème de couleur">
        ${PALETTES.map((x) => `<button type="button" role="radio" data-v="${x.id}" aria-checked="${pal === x.id}"><i style="background:${x.sw}"></i>${x.label}</button>`).join('')}
      </div>
      <div class="sheet-section">Mode</div>
      <div class="seg" id="s-theme" role="radiogroup" aria-label="Mode jour ou nuit">
        ${[['light', 'sun', 'Jour'], ['dark', 'moon', 'Nuit'], ['auto', 'auto', 'Auto']].map(([v, i, l]) =>
          `<button type="button" role="radio" data-v="${v}" aria-checked="${pref === v}"><img src="icons/theme-${i}.png" alt="">${l}</button>`).join('')}
      </div>
      <p class="seg-hint">${pref === 'auto' ? 'Suit le réglage clair ou sombre de ton téléphone, avec le thème choisi.' : '&nbsp;'}</p>
      <div class="sheet-section">Animations des Winks</div>
      <div class="seg" id="s-winks" role="radiogroup" aria-label="Animations des Winks">
        ${[['full', 'Complètes'], ['reduced', 'Réduites'], ['tap', 'Au toucher']].map(([v, l]) =>
          `<button type="button" role="radio" data-v="${v}" aria-checked="${winkMode() === v}">${l}</button>`).join('')}
      </div>
      <p class="seg-hint">${{ full: 'Les Winks reçus se jouent en entier.', reduced: 'Version courte et calme, sans mouvements ni confettis.', tap: 'Aucune lecture automatique : touche un Wink pour le voir.' }[winkMode()]}</p>
      <div class="sheet-section">Amis</div>
      <button type="button" class="toggle-row" id="s-online" role="switch" aria-checked="${me.notify_online !== false}">
        <span><b>Alerte de connexion</b><small>Préviens-moi quand un ami se connecte (au plus une fois toutes les 10 minutes par ami, et en notification si Wizbo est fermé).</small></span>
        <i class="switch"></i>
      </button>
      <div class="blocked-box"><b>Contacts bloqués</b><div id="s-blocked"><small>Chargement…</small></div></div>
      <div class="sheet-section">Notifications</div>
      <div class="push-box"><p class="push-info" id="push-info"></p><button type="button" class="btn-primary slim hidden" id="push-btn">Activer les notifications</button></div>
      <div class="sheet-section">Confidentialité</div>
      <button type="button" class="toggle-row" id="s-receipts" role="switch" aria-checked="${me.read_receipts !== false}">
        <span><b>Accusés de lecture</b><small>Tes amis voient quand tu as lu leurs messages (✓✓ bleu). Si tu désactives, tu ne verras pas non plus les leurs.</small></span>
        <i class="switch"></i>
      </button>
      ${me.isAdmin ? `<div class="sheet-section">Administration</div>
      <form class="admin-box" id="s-giphy" autocomplete="off">
        <label>Clé GIPHY (pour les GIF)<span class="row-form"><input type="password" name="k" placeholder="Colle la clé ici" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="chip ok" type="submit">Enregistrer</button></span></label>
        <p class="seg-hint" id="s-giphy-state">Vérification…</p>
      </form>` : ''}
      <div class="sheet-section">Compte</div>
      <p class="account">${me.email ? `Connecté avec ${esc(me.email)}` : ''}</p>
      <button class="btn-ghost danger" id="s-logout" type="button">Se déconnecter</button>`;
    $('s-theme').onclick = (e) => { const b = e.target.closest('button'); if (b) { setTheme(b.dataset.v); openSheet('settings'); } };
    $('s-logout').onclick = logout;
    $('s-online').onclick = async () => { await updateMe({ notify_online: me.notify_online === false }); openSheet('settings'); };
    const showBlocked = async () => {
      const { data } = await sb.rpc('wz_my_blocks');
      const el = $('s-blocked'); if (!el) return;
      el.innerHTML = data?.length ? data.map((x) => `<div class="req" data-id="${x.id}">${avatar({ id: x.id, pseudo: x.pseudo, avatar: x.avatar })}<div class="req-main">${render(x.pseudo)}<small>bloqué(e) le ${new Date(x.blocked_at).toLocaleDateString('fr-FR')}</small></div><button type="button" class="chip" data-act="unblock">Débloquer</button></div>`).join('')
        : '<small>Aucun contact bloqué.</small>';
      el.onclick = async (e) => {
        const b = e.target.closest('[data-act=unblock]'); if (!b) return;
        b.disabled = true;
        await sb.from('wz_blocks').delete().match({ blocker: me.id, blocked: b.closest('.req').dataset.id });
        toast('Wizbo', 'Contact débloqué. Tu peux lui renvoyer une demande d\'ami si tu le souhaites.');
        showBlocked();
      };
    };
    showBlocked();
    $('s-palette').onclick = (e) => { const b = e.target.closest('button'); if (b) { setPalette(b.dataset.v); openSheet('settings'); } };
    $('s-winks').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('wizbo-winks', b.dataset.v); } catch {} openSheet('settings'); };
    $('s-receipts').onclick = async () => {
      await updateMe({ read_receipts: me.read_receipts === false });
      openSheet('settings');
      for (const el of $('messages').querySelectorAll('.msg[data-id]')) setTick(el, { ...el._m, ...tickState.get(Number(el.dataset.id)) });
    };
    $('push-btn').onclick = togglePush;
    refreshPushUI();
    if (me.isAdmin) {
      const state = (t) => { const el = $('s-giphy-state'); if (el) el.textContent = t; };
      sb.rpc('wz_has_giphy_key').then(({ data }) => state(data ? '✅ Clé enregistrée : les GIF sont actifs.' : 'Aucune clé pour l\'instant.'));
      $('s-giphy').onsubmit = async (e) => {
        e.preventDefault();
        const k = e.target.k.value.trim(); if (!k) return;
        state('Enregistrement…');
        const { error } = await sb.rpc('wz_set_giphy_key', { k });
        e.target.k.value = '';
        if (error) return state(error.message.includes('invalid') ? 'Cette clé ne semble pas valide (lettres et chiffres uniquement).' : 'Impossible d\'enregistrer la clé.');
        gifQuery = null;
        state('✅ Clé enregistrée : les GIF sont actifs.');
        toast('Wizbo', 'Clé GIPHY enregistrée. Essaie l\'onglet GIF !');
      };
    }
    body.onclick = null;
  }
}
function closeSheet() {
  // Quitter la liste cachée la reverrouille (sauf si on vient d'y ouvrir une discussion).
  if (sheetKind === 'hidden' && !hidden.has(openChat)) hiddenOpen = false;
  sheetKind = null; $('sheet').classList.add('hidden');
}
$('sheet').onclick = (e) => { if (e.target.closest('[data-close]')) closeSheet(); };
$('btn-notif').onclick = () => openSheet('notif');
$('btn-settings').onclick = () => openSheet('settings');
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

async function sendRequest(id, label) {
  if (id === me.id) return toast('Wizbo', 'Tu ne peux pas t\'ajouter toi-même 😉');
  const c = contacts.find((x) => x.profile.id === id);
  if (c) return toast('Wizbo', c.status === 'accepted' ? 'Ce contact est déjà dans ta liste.' : 'Une demande est déjà en attente avec ce contact.');
  const { error } = await sb.from('wz_contacts').insert({ requester: me.id, addressee: id });
  if (error) return toast('Wizbo', 'Impossible d\'envoyer une demande à ce compte.');
  closeSheet();
  toast('Wizbo', `Demande envoyée à <b>${label}</b> !`);
  loadContacts();
}
async function addFriend(e) {
  e.preventDefault();
  if (DEMO) return toast('Wizbo', 'Mode démo : connecte-toi pour ajouter des amis.');
  const who = e.target.who.value.trim();
  const box = $('add-results');
  box.innerHTML = '';
  if (who.includes('@')) { // par e-mail, comme avant
    const email = who.toLowerCase();
    if (email === me.email) return toast('Wizbo', 'Tu ne peux pas t\'ajouter toi-même 😉');
    const { data } = await sb.rpc('wz_find_by_email', { e: email });
    const p = data?.[0];
    if (!p) return toast('Wizbo', `Aucun compte Wizbo pour <b>${esc(email)}</b>. Invite cette personne à s'inscrire !`);
    return sendRequest(p.id, esc(email));
  }
  // par pseudo : on affiche les comptes trouvés, on choisit le bon
  if (who.length < 2) { box.innerHTML = '<div class="empty-line" style="padding-left:0">Tape au moins 2 caractères du pseudo.</div>'; return; }
  box.innerHTML = '<div class="empty-line" style="padding-left:0">Recherche…</div>';
  const { data, error } = await sb.rpc('wz_find_by_pseudo', { q: who });
  if (error) { box.innerHTML = '<div class="empty-line" style="padding-left:0">Recherche impossible pour le moment, réessaie.</div>'; return; }
  if (!data?.length) { box.innerHTML = `<div class="empty-line" style="padding-left:0">Aucun compte avec le pseudo « ${esc(who)} ». Vérifie l'orthographe ou essaie son e-mail.</div>`; return; }
  box.innerHTML = data.map((p) => {
    const c = contacts.find((x) => x.profile.id === p.id);
    const act = !c ? '<button class="chip ok" data-add>Ajouter</button>'
      : `<span class="chip" aria-disabled="true">${c.status === 'accepted' ? 'Déjà ami' : 'En attente'}</span>`;
    return `<div class="req" data-id="${p.id}">${avatar(p)}<div class="req-main">${render(p.pseudo)}${p.personal_message ? `<small>${render(p.personal_message)}</small>` : ''}</div>${act}</div>`;
  }).join('');
  box.onclick = (ev) => {
    const btn = ev.target.closest('[data-add]'); if (!btn) return;
    ev.stopPropagation();
    const row = btn.closest('.req'), p = data.find((x) => x.id === row.dataset.id);
    btn.disabled = true;
    sendRequest(p.id, render(p.pseudo));
  };
}

/* ---------- temps réel ---------- */
function trackPresence() {
  if (!presenceChannel) return;
  if (me.status === 'offline') presenceChannel.untrack();
  // app en arrière-plan : on apparaît « Absent » (sauf si on a choisi « Apparaître hors ligne »)
  else presenceChannel.track({ id: me.id, status: document.visibilityState === 'hidden' ? 'away' : me.status });
}

/* ---------- arrière-plan = « Absent » ---------- */
let accessToken = null;
sb.auth.onAuthStateChange((ev, session) => { accessToken = session?.access_token ?? null; });
// Envoi fiable même quand l'app est en train de passer en arrière-plan ou de se fermer.
function setBg(bg) {
  if (!me || DEMO || !accessToken) return;
  fetch(`${SUPABASE_URL}/rest/v1/rpc/wz_set_bg`, {
    method: 'POST', keepalive: true,
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ bg }),
  }).catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (!me || DEMO) return;
  if (closing) return;
  trackPresence();
  if (document.visibilityState === 'hidden') setBg(true);
});
// Vraie fermeture : « Hors ligne ». (pagehide arrive avant le dernier visibilitychange : on bloque l'« arrière-plan » qui suivrait.)
let closing = false;
window.addEventListener('pagehide', (e) => { if (!e.persisted) { closing = true; setBg(false); } });
window.addEventListener('pageshow', () => { closing = false; });
let awayTimer = null;
async function loadAway() {
  if (!me || DEMO) return;
  const { data } = await sb.rpc('wz_friends_away');
  if (!me) return;
  awayBg.clear(); for (const id of data ?? []) awayBg.add(id);
  renderContacts(); if (openChat) renderChatHead();
}
const loadAwaySoon = () => { clearTimeout(awayTimer); awayTimer = setTimeout(loadAway, 1500); };
setInterval(() => { if (document.visibilityState === 'visible') loadAway(); }, 60e3);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadAway(); });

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
        if (!before.has(id) && !awayBg.has(id) && p && !hidden.has(id) && contacts.find((c) => c.profile.id === id)?.status === 'accepted' && presenceReady && shouldAlertOnline(id)) {
          sounds.login();
          toast('Wizbo', `<b>${render(p.pseudo)}</b> vient de se connecter.`, () => openConversation(id), p);
        }
      }
      presenceReady = true;
      loadAwaySoon();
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
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'wz_messages', filter: `sender=eq.${me.id}` }, ({ new: m }) => updateTicks(m))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'wz_contacts' }, (ev) => {
      if (!me) return;
      const r = ev.new?.requester ? ev.new : ev.old;
      if (ev.eventType === 'INSERT' && r.addressee === me.id) { sounds.message(); toast('Wizbo', 'Nouvelle demande d\'ajout !', () => openSheet('notif')); }
      loadContacts();
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'wz_profiles' }, ({ new: p }) => {
      const c = contacts.find((x) => x.profile.id === p.id);
      if (c) { c.profile = p; renderContacts(); if (openChat === p.id) renderChatHead(); }
    })
    .subscribe();
}
let presenceReady = false;
// Alerte « vient de se connecter » : seulement si activée, et au plus une fois toutes les 10 min par ami
// (évite les rafales quand la connexion d'un ami saute).
const onlineAlerted = new Map();
function shouldAlertOnline(id) {
  if (me.notify_online === false) return false;
  const last = onlineAlerted.get(id) ?? 0;
  if (Date.now() - last < 10 * 60e3) return false;
  onlineAlerted.set(id, Date.now());
  return true;
}
// Battement d'activité (sert aux alertes de connexion envoyées en notification quand l'app de l'ami est fermée).
function beat() { if (me && !DEMO && document.visibilityState === 'visible') sb.rpc('wz_heartbeat').then(() => {}); }
setInterval(beat, 60e3);
document.addEventListener('visibilitychange', beat);

function onIncoming(m) {
  if (!me) return;
  markSeen(m.sender);
  if (hidden.has(m.sender) && openChat !== m.sender) { // discussion cachée : ni son, ni Wizz, ni bannière, ni badge visible
    unread.set(m.sender, (unread.get(m.sender) ?? 0) + 1);
    if (sheetKind === 'hidden' && hiddenOpen) openSheet('hidden');
    return;
  }
  const p = profileOf(m.sender);
  if (m.kind === 'wizz') { doShake(); sounds.wizz(); }
  else sounds.message();
  if (openChat === m.sender) {
    popIn(appendMessage(m), m);
    $('typing').textContent = '';
    if (m.kind === 'wink' && document.visibilityState === 'visible') autoWink(m.body);
  } else {
    unread.set(m.sender, (unread.get(m.sender) ?? 0) + 1);
    renderContacts();
    if (currentTab === 'convs') loadConversations();
    const txt = m.kind === 'wizz' ? 'vient de t\'envoyer un Wizz ! <img class="wz-ico" src="icons/wizz.png" alt="">'
      : m.kind === 'sticker' ? 'a envoyé un sticker' : m.kind === 'photo' ? 'a envoyé une photo 📷' : m.kind === 'gif' ? 'a envoyé un GIF' : m.kind === 'wink' ? `t'a envoyé un Wink ✨ ${esc(winkById(m.body)?.label ?? '')}` : `dit : ${render(m.body.slice(0, 80))}`;
    toast(p?.pseudo ?? 'Wizbo', `<b>${render(p?.pseudo ?? '')}</b> ${txt}`, () => openConversation(m.sender), p);
  }
}

function doShake() {
  const el = openChat ? $('chat') : document.body;
  el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  buzz();
  const pop = document.createElement('img');
  pop.className = 'wizz-pop'; pop.src = 'icons/wizz.png'; pop.alt = '';
  pop.addEventListener('animationend', () => pop.remove());
  document.body.append(pop);
}

/* ---------- conversation ---------- */
// Transition façon iPhone : la conversation glisse depuis la droite, la liste recule un peu derrière.
// On anime « translate » (et pas « transform ») pour ne pas gêner la secousse du Wizz.
let slideAnims = [], listScroll = 0;
function slideChat(opening, done) {
  slideAnims.forEach((a) => a.cancel()); slideAnims = [];
  const c = $('chat');
  if (!c.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return done?.();
  const opt = { duration: opening ? 380 : 320, easing: 'cubic-bezier(.32, .72, 0, 1)', fill: opening ? 'none' : 'forwards' };
  const main = c.animate({ translate: opening ? ['100%', '0px'] : ['0px', '100%'] }, opt);
  // Éléments un par un : bouger #app entier décrocherait la barre d'onglets, qui est fixe.
  const back = [...$('app').children].map((el) => el.animate({ translate: opening ? ['0px', '-22vw'] : ['-22vw', '0px'] }, opt));
  slideAnims = [main, ...back];
  main.onfinish = () => { done?.(); slideAnims.forEach((a) => a.cancel()); slideAnims = []; };
}
// Fige la page derrière sans la faire sauter en haut, et retrouve sa place au retour.
function lockPage(on) {
  const root = document.documentElement, b = document.body;
  if (on === root.classList.contains('chat-open')) return;
  if (on) listScroll = window.scrollY;
  root.classList.toggle('chat-open', on);
  b.style.top = on && listScroll ? `-${listScroll}px` : '';
  b.style.height = on && listScroll ? `calc(100% + ${listScroll}px)` : '';
  if (!on) window.scrollTo(0, listScroll);
}

function renderChatHead() {
  const p = profileOf(openChat); if (!p) return;
  const st = liveStatus(p.id);
  $('chat-avatar').innerHTML = avatar(p);
  $('chat-pseudo').innerHTML = render(p.pseudo);
  $('chat-psm').innerHTML = p.personal_message ? render(p.personal_message) : STATUS_LABEL[st];
}

async function openConversation(id) {
  if (DEMO) return toast('Wizbo', 'Mode démo : connecte-toi pour discuter avec tes amis.');
  openChat = id; unread.delete(id); renderContacts();
  const c = $('chat'), slide = c.classList.contains('hidden') || c.inert; // déjà ouverte (notification) : pas de glissement
  c.inert = false; c.classList.remove('hidden');
  lockPage(true);
  if (slide) slideChat(true);
  fitChat();
  $('typing').textContent = ''; $('messages').innerHTML = '<div class="day">Chargement…</div>';
  renderChatHead();
  if (!isMobile()) inputEl.focus({ preventScroll: true });
  if (!outChannels.has(id)) { const ch = sb.channel(`wz-user-${id}`); ch.subscribe(); outChannels.set(id, ch); }
  const { data } = await sb.from('wz_messages').select('*')
    .or(`and(sender.eq.${me.id},recipient.eq.${id}),and(sender.eq.${id},recipient.eq.${me.id})`)
    .order('created_at', { ascending: false }).limit(100);
  if (openChat !== id) return;
  $('messages').innerHTML = '';
  lastDay = null; shownIds.clear();
  (data ?? []).reverse().forEach(appendMessage);
  markOpened(id);
  markSeen(id);
  if (!data?.length) $('messages').innerHTML = `<div class="day">Dis bonjour 👋</div>`;
}

let lastDay = null;
const shownIds = new Set(); // messages déjà affichés dans la conversation ouverte (évite les doublons au rattrapage)
function appendMessage(m) {
  if (m.id != null) { if (shownIds.has(m.id)) return; shownIds.add(m.id); }
  if (m.sender !== me.id && openChat === m.sender && document.visibilityState === 'visible') markOpened(m.sender, m.created_at);
  const box = $('messages');
  box.querySelector('.day:only-child')?.remove();
  const day = new Date(m.created_at).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  if (day !== lastDay) { lastDay = day; const d = document.createElement('div'); d.className = 'day'; d.textContent = day; box.append(d); }
  const mine = m.sender === me.id;
  const p = mine ? me : profileOf(m.sender);
  const el = document.createElement('div');
  if (m.kind === 'wizz') {
    el.className = 'msg wizz';
    el.innerHTML = '<img class="wz-ico" src="icons/wizz.png" alt="">' + (mine ? `Tu as envoyé un Wizz ! (${fmtTime(m.created_at)})` : `${render(p?.pseudo ?? '')} t'a envoyé un Wizz ! (${fmtTime(m.created_at)})`);
  } else if (m.kind === 'sticker') {
    el.className = 'msg sticker' + (mine ? ' me' : '');
    el.innerHTML = `<img src="stickers/${esc(m.body)}.webp" alt="Sticker"><span class="who">${fmtTime(m.created_at)}</span>`;
  } else if (m.kind === 'wink') {
    const w = winkById(m.body);
    el.className = 'msg wink' + (mine ? ' me' : '');
    el.innerHTML = `<span class="who">${fmtTime(m.created_at)}</span><button type="button" class="wink-card" aria-label="Rejouer le Wink ${esc(w?.label ?? '')}">
      <img src="${w ? w.pose : 'winks/joyeux.webp'}" alt=""><span><b>${w ? `Wink · ${esc(w.label)}` : 'Wink'}</b><small>${w ? '▶ Rejouer' : 'Mets Wizbo à jour pour le voir'}</small></span></button>`;
    el.querySelector('.wink-card').onclick = () => w && replayWink(w.id);
  } else if (m.kind === 'gif') {
    el.className = 'msg photo gif' + (mine ? ' me' : '');
    el.innerHTML = `<span class="who">${render(p?.pseudo ?? '')} · ${fmtTime(m.created_at)}</span><img alt="GIF" src="${gifUrl(m.body)}">`;
  } else if (m.kind === 'photo') {
    el.className = 'msg photo' + (mine ? ' me' : '');
    el.innerHTML = `<span class="who">${render(p?.pseudo ?? '')} · ${fmtTime(m.created_at)}</span><img alt="Photo">`;
    const img = el.querySelector('img');
    photoUrl(m.body).then((u) => { if (u) img.src = u; else el.classList.add('broken'); });
    img.onclick = () => img.src && openViewer(img.src);
  } else {
    const jumbo = onlyEmojis(m.body);
    el.className = 'msg' + (mine ? ' me' : '') + (jumbo ? ' jumbo' : ' bub');
    el.innerHTML = jumbo
      ? `<span class="who">${render(p?.pseudo ?? '')} · ${fmtTime(m.created_at)}</span><span class="txt">${render(m.body)}</span>`
      : `<span class="txt">${render(m.body)}</span><span class="meta" title="${esc(p?.pseudo ?? '')}">${fmtTime(m.created_at)}</span>`;
  }
  if (mine && m.kind !== 'wizz') {
    el.dataset.id = m.id; el._m = m;
    // Bulle de texte : coches après l'heure, en bas à droite ; sinon à côté de l'heure du haut.
    (el.querySelector(':scope > .meta') || el.querySelector('.who'))?.insertAdjacentHTML('beforeend', `<span class="tick" role="img"></span>`);
    setTick(el, { ...m, ...tickState.get(m.id) });
  }
  // Les images changent la hauteur en chargeant : on reste en bas si on y était.
  el.querySelector(':scope > img')?.addEventListener('load', () => { if (box.scrollHeight - box.scrollTop - box.clientHeight < 400) box.scrollTop = box.scrollHeight; });
  box.append(el);
  box.scrollTop = box.scrollHeight;
  return el;
}
// Petit rebond d'un message reçu en direct : la bulle gonfle depuis sa pointe, en bas à gauche.
// Pas pour le Wizz, qui secoue déjà l'écran.
function popIn(el, m) {
  if (!el?.animate || m.kind === 'wizz' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  el.style.transformOrigin = '0 100%';
  el.animate([
    { scale: .6, opacity: 0, easing: 'cubic-bezier(.2, .7, .3, 1)' },
    { scale: 1.05, opacity: 1, offset: .5, easing: 'ease-in-out' },
    { scale: .985, offset: .76, easing: 'ease-in-out' },
    { scale: 1, opacity: 1 },
  ], { duration: 460 });
}

/* ---------- accusés : envoyé ✓ / reçu ✓✓ / lu ✓✓ bleu ---------- */
const tickState = new Map(); // id -> { delivered_at, read_at } reçus avant l'affichage du message
// Coches fines : ✓ envoyé (gris), ✓✓ reçu (gris), ✓✓ lu (bleu).
const TICK_SVG = {
  sent: '<svg viewBox="0 0 12 10"><path d="M1.2 5.4l3 3L10.8 1.6"/></svg>',
  delivered: '<svg viewBox="0 0 17 10"><path d="M1.2 5.4l3 3L10.8 1.6M7.6 8.1l.3.3L14.5 1.6"/></svg>',
};
TICK_SVG.read = TICK_SVG.delivered;
function setTick(el, m) {
  const tk = el.querySelector('.tick'); if (!tk) return;
  // Accusés de lecture désactivés : je ne vois pas non plus ceux des autres.
  const st = m.read_at && me?.read_receipts !== false ? 'read' : (m.delivered_at || m.read_at) ? 'delivered' : 'sent';
  if (tk.dataset.st === st) return;
  tk.dataset.st = st;
  tk.innerHTML = TICK_SVG[st];
  tk.setAttribute('aria-label', st === 'read' ? 'Lu' : st === 'delivered' ? 'Reçu' : 'Envoyé');
}
function updateTicks(m) {
  tickState.set(m.id, { delivered_at: m.delivered_at, read_at: m.read_at });
  const el = $('messages').querySelector(`.msg[data-id="${m.id}"]`);
  if (el) setTick(el, m);
}
/* ---------- messages reçus hors ligne : non-lus conservés + rattrapage au retour ---------- */
// Dernière ouverture de chaque conversation, mémorisée sur l'appareil (les non-lus survivent à la fermeture de l'app).
const openedKey = () => `wizbo-opened-${me?.id}`;
function openedMap() { try { return JSON.parse(localStorage.getItem(openedKey()) || '{}'); } catch { return {}; } }
function markOpened(id, at) {
  const m = openedMap(); const t = at ? new Date(at).toISOString() : new Date().toISOString();
  if (!m[id] || m[id] < t) { m[id] = t; try { localStorage.setItem(openedKey(), JSON.stringify(m)); } catch {} }
}
async function loadUnread() {
  if (!me || DEMO) return;
  const { data } = await sb.from('wz_messages').select('sender, created_at, read_at').eq('recipient', me.id).order('created_at', { ascending: false }).limit(300);
  if (!me) return;
  const opened = openedMap(), counts = new Map();
  for (const m of data ?? []) {
    if (m.sender === openChat && document.visibilityState === 'visible') continue;
    const seen = opened[m.sender];
    if (seen ? m.created_at > seen : (!m.read_at && Date.now() - new Date(m.created_at) < 3 * 864e5)) counts.set(m.sender, (counts.get(m.sender) ?? 0) + 1);
  }
  unread.clear(); for (const [k, v] of counts) unread.set(k, v);
  renderContacts();
}
// Retour dans l'app (ou retour du réseau) : on récupère ce qui est arrivé pendant l'absence.
let catchingUp = false;
async function catchUp() {
  if (!me || DEMO || catchingUp || document.visibilityState !== 'visible') return;
  catchingUp = true;
  try {
    await sb.rpc('wz_mark_delivered');
    const id = openChat;
    if (id) {
      const { data } = await sb.from('wz_messages').select('*')
        .or(`and(sender.eq.${me.id},recipient.eq.${id}),and(sender.eq.${id},recipient.eq.${me.id})`)
        .order('created_at', { ascending: false }).limit(100);
      if (openChat === id) {
        for (const m of (data ?? []).reverse()) {
          if (!shownIds.has(m.id)) { appendMessage(m); if (m.kind === 'wizz' && m.sender === id) doShake(); }
          else if (m.sender === me.id) updateTicks(m);
        }
        markSeen(id);
      }
    }
    await loadUnread();
    if (currentTab === 'convs') loadConversations();
  } finally { catchingUp = false; }
}
document.addEventListener('visibilitychange', catchUp);
window.addEventListener('online', catchUp);
window.addEventListener('pageshow', (e) => { if (e.persisted) catchUp(); });

// Je reçois / je lis : on prévient l'expéditeur.
function markSeen(from) {
  if (!me || DEMO) return;
  if (openChat === from && document.visibilityState === 'visible') sb.rpc('wz_mark_read', { other: from }).then(() => {});
  else sb.rpc('wz_mark_delivered').then(() => {});
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && openChat) markSeen(openChat); });

/* ---------- GIF (GIPHY, via la fonction serveur wz-gif) ---------- */
const gifUrl = (id) => `https://media.giphy.com/media/${encodeURIComponent(id)}/200w.webp`;
let gifQuery = null, gifOffset = 0, gifLoading = false, gifTimer = null;
async function loadGifs(q = $('gif-q').value.trim(), more = false) {
  if (!more && q === gifQuery) return;
  if (gifLoading) return;
  gifLoading = true;
  if (!more) { gifQuery = q; gifOffset = 0; $('gif-grid').innerHTML = '<p class="gif-msg">Chargement…</p>'; }
  const { data, error } = await sb.functions.invoke('wz-gif', { body: { q, offset: gifOffset } });
  gifLoading = false;
  if (q !== gifQuery) return;
  if (!more) $('gif-grid').innerHTML = '';
  if (error || !data?.gifs) {
    gifQuery = null;
    $('gif-grid').innerHTML = '<p class="gif-msg">Les GIF ne sont pas encore disponibles. Réessaie plus tard.</p>';
    return;
  }
  if (!data.gifs.length && !more) $('gif-grid').innerHTML = '<p class="gif-msg">Aucun GIF trouvé.</p>';
  gifOffset += data.gifs.length;
  $('gif-grid').insertAdjacentHTML('beforeend', data.gifs.map((g) =>
    `<button type="button" data-id="${esc(g.id)}"><img src="${gifUrl(g.id)}" alt="" loading="lazy"></button>`).join(''));
}
$('gif-q').oninput = () => { clearTimeout(gifTimer); gifTimer = setTimeout(() => loadGifs(), 400); };
$('gif-q').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(gifTimer); loadGifs(); $('gif-q').blur(); } };
$('gif-q').addEventListener('focus', followKeyboard);
$('gif-grid').onscroll = () => {
  const g = $('gif-grid');
  if (g.scrollTop + g.clientHeight > g.scrollHeight - 120 && gifOffset && gifOffset < 200) loadGifs(gifQuery, true);
};
$('gif-grid').onclick = (e) => {
  const b = e.target.closest('button[data-id]'); if (!b) return;
  closePanel();
  send('gif', b.dataset.id);
};

/* ---------- photos dans les conversations (privées, liens temporaires) ---------- */
const photoUrls = new Map();
async function photoUrl(path) {
  if (!photoUrls.has(path)) {
    photoUrls.set(path, sb.storage.from('wz-photos').createSignedUrl(path, 3600)
      .then(({ data }) => data?.signedUrl ?? null).catch(() => null));
  }
  return photoUrls.get(path);
}
async function chatPhoto(file, max = 1600) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(file); }); }
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.85));
  if (!blob) throw new Error('conversion impossible');
  return blob;
}
$('chat-photo-input').onchange = async (e) => {
  const file = e.target.files[0]; e.target.value = '';
  const to = openChat;
  if (!file || !to) return;
  if (!file.type.startsWith('image/')) return toast('Wizbo', 'Choisis une image (photo ou capture).');
  $('photo-btn').classList.add('busy'); closePanel();
  try {
    const path = `${me.id}/${to}/${Date.now()}.jpg`;
    const { error } = await sb.storage.from('wz-photos').upload(path, await chatPhoto(file), { contentType: 'image/jpeg' });
    if (error) throw error;
    await send('photo', path);
  } catch {
    toast('Wizbo', 'La photo n\'a pas pu être envoyée. Réessaie.');
  }
  $('photo-btn').classList.remove('busy');
};
function openViewer(src) {
  const v = $('viewer'); v.querySelector('.viewer-ava')?.remove(); v.classList.remove('ava-view');
  const img = v.querySelector('img'); img.hidden = false; img.src = src; v.classList.remove('hidden');
}
// Photo de profil d'un contact en grand (même visionneuse que les photos). Sans photo : son avatar (émoji ou initiale) en grand.
function openAvatar(p) {
  if (!p) return;
  const v = $('viewer'); v.querySelector('.viewer-ava')?.remove();
  const img = v.querySelector('img');
  const box = document.createElement('div'); box.className = 'viewer-ava';
  if (isImg(p.avatar)) { img.hidden = false; img.src = p.avatar; img.alt = `Photo de ${p.pseudo}`; }
  else {
    img.hidden = true; img.removeAttribute('src');
    box.innerHTML = `<span class="va-bubble" style="--h:${hueOf(p.id)}">${esc(p.avatar || (p.pseudo || '?')[0].toUpperCase())}</span>`;
  }
  box.insertAdjacentHTML('beforeend', `<b>${render(p.pseudo)}</b>`);
  v.append(box); v.classList.add('ava-view'); v.classList.remove('hidden');
}
$('viewer').onclick = () => $('viewer').classList.add('hidden');
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('viewer').classList.add('hidden'); });

function closeChat() {
  const c = $('chat'), toHidden = hidden.has(openChat) && hiddenOpen;
  openChat = null;
  closePanel(); inputEl.blur(); c.inert = true; // plus aucun appui pendant le glissement
  lockPage(false);
  const done = () => { c.classList.add('hidden'); c.inert = false; };
  if (toHidden) { slideAnims.forEach((a) => a.cancel()); slideAnims = []; done(); setTimeout(() => openSheet('hidden')); }
  else slideChat(false, done);
  if (currentTab === 'convs') loadConversations();
}
$('chat-back').onclick = closeChat;

// Clavier ouvert (iPhone) : la conversation prend exactement la zone visible,
// pour que l'en-tête (nom de l'ami) reste affiché au-dessus.
let fullH = 0; // hauteur de l'écran sans clavier
function fitChat() {
  const vv = window.visualViewport, c = $('chat');
  if (c.classList.contains('hidden') || c.inert) return;
  const box = $('messages'), atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  // Selon la version d'iOS, c'est la zone visible, la fenêtre ou le document qui rétrécit avec le clavier.
  const h = Math.min(vv?.height ?? Infinity, window.innerHeight, document.documentElement.clientHeight);
  if (!inputHasFocus()) fullH = Math.max(fullH, h);
  c.classList.toggle('kb-open', fullH && h < fullH - 120);
  // Seule la hauteur de la zone visible est fiable ; on ne déplace jamais le haut (sinon iOS décale tout).
  c.style.top = '0px'; c.style.height = vv && vv.height < window.innerHeight - 1 ? `${vv.height}px` : '';
  if (scrollY || document.scrollingElement?.scrollTop) window.scrollTo(0, 0);
  if (atBottom) box.scrollTop = box.scrollHeight;
}
const inputHasFocus = () => ['send-input', 'gif-q'].includes(document.activeElement?.id);
window.visualViewport?.addEventListener('resize', fitChat);
window.visualViewport?.addEventListener('scroll', fitChat);
window.addEventListener('resize', fitChat);
// iPhone : le clavier s'ouvre en animation ; on recale pendant ~1 s pour suivre la position finale.
function followKeyboard() {
  const end = Date.now() + 1500;
  const step = () => { fitChat(); if (Date.now() < end) requestAnimationFrame(step); };
  step();
}

async function send(kind, body = '') {
  const to = openChat; if (!to) return;
  const { data, error } = await sb.from('wz_messages').insert({ sender: me.id, recipient: to, kind, body }).select().single();
  if (error) return toast('Wizbo', 'Message non envoyé : ce contact doit d\'abord t\'avoir accepté.');
  if (openChat === to) appendMessage(data);
  if (kind === 'wink') autoWink(body);
}

/* ---------- champ de saisie (émojis affichés en image pendant l'écriture) ---------- */
const inputEl = $('send-input');
// Texte du champ : les émojis redeviennent leur code :nom:, les retours à la ligne sont gardés.
function inputText(node = inputEl) {
  let out = '';
  for (const n of node.childNodes) {
    if (n.nodeType === 3) out += n.textContent;
    else if (n.nodeName === 'IMG' && n.dataset.code) out += `:${n.dataset.code}:`;
    else if (n.nodeName === 'BR') out += '\n';
    else if (n.nodeType === 1) out += (out && !out.endsWith('\n') ? '\n' : '') + inputText(n);
  }
  return out.replace(/\u00a0/g, ' ');
}
function clearInput() { inputEl.innerHTML = ''; inputEl.classList.add('empty'); }
const emoNode = (code) => {
  const i = document.createElement('img');
  i.className = 'wemo'; i.src = `emojis/${EMO_FILE.get(code)}.webp`; i.alt = `:${code}:`; i.dataset.code = code; i.draggable = false;
  return i;
};
// Position du curseur dans le champ, gardée pour insérer un émoji même si le clavier est fermé.
let savedRange = null;
document.addEventListener('selectionchange', () => {
  const sel = getSelection();
  if (sel.rangeCount && inputEl.contains(sel.getRangeAt(0).startContainer)) savedRange = sel.getRangeAt(0).cloneRange();
});
function insertNodes(nodes) {
  let range = savedRange && inputEl.contains(savedRange.startContainer) ? savedRange : null;
  if (!range) { range = document.createRange(); range.selectNodeContents(inputEl); range.collapse(false); }
  range.deleteContents();
  for (const n of nodes) { range.insertNode(n); range.setStartAfter(n); range.collapse(true); }
  savedRange = range.cloneRange();
  if (document.activeElement === inputEl) { const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range); }
  inputEl.classList.remove('empty');
  inputEl.scrollTop = inputEl.scrollHeight;
}
// Raccourci tapé (:P, <3, :feu:…) suivi d'un espace : remplacé par l'émoji.
function convertTyped() {
  const sel = getSelection(); if (!sel.rangeCount) return;
  const r = sel.getRangeAt(0), node = r.startContainer;
  if (node.nodeType !== 3 || !inputEl.contains(node)) return;
  const before = node.textContent.slice(0, r.startOffset);
  const m = before.match(/(\S+)[\s\u00a0]$/); if (!m) return;
  const code = emoCode(m[1]); if (!EMO_FILE.has(code)) return;
  const start = r.startOffset - m[0].length;
  const tail = node.splitText(start); tail.textContent = tail.textContent.slice(m[1].length);
  const img = emoNode(code); node.parentNode.insertBefore(img, tail);
  const nr = document.createRange(); nr.setStart(tail, Math.min(1, tail.length)); nr.collapse(true);
  sel.removeAllRanges(); sel.addRange(nr);
}
inputEl.addEventListener('paste', (e) => { // on ne colle que du texte
  e.preventDefault();
  const t = (e.clipboardData?.getData('text/plain') ?? '').slice(0, 2000);
  document.execCommand('insertText', false, t);
});
clearInput();

$('send-form').onsubmit = (e) => {
  e.preventDefault();
  const body = inputText().trim().slice(0, 2000);
  if (!body) return;
  clearInput(); savedRange = null; send('text', body);
};
inputEl.onkeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !isMobile()) { e.preventDefault(); $('send-form').requestSubmit(); }
};
inputEl.oninput = (e) => {
  if (e.data === ' ' || e.inputType === 'insertParagraph') convertTyped();
  inputEl.classList.toggle('empty', !inputText().trim() && !inputEl.querySelector('img'));
  if (inputEl.classList.contains('empty') && inputEl.innerHTML.replace(/<br>/g, '') === '') inputEl.innerHTML = '';
  const now = Date.now();
  if (now - lastTypingSent < 2000 || !openChat) return;
  lastTypingSent = now;
  outChannels.get(openChat)?.send({ type: 'broadcast', event: 'typing', payload: { from: me.id } });
};
$('wizz-btn').onclick = () => {
  if (Date.now() - lastWizz < 5000) return toast('Wizbo', 'Doucement ! Un Wizz toutes les 5 secondes max. 😅');
  lastWizz = Date.now();
  doShake(); sounds.wizz(); send('wizz');
};
$('emo-grid').innerHTML = EMOJIS.map((f) => `<button type="button" data-c="${f.slice(3)}"><img src="emojis/${f}.webp" alt="" loading="lazy"></button>`).join('');
$('emo-grid').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  // Insère l'émoji (en image) à l'endroit du curseur, sans ouvrir le clavier sur téléphone.
  insertNodes([emoNode(b.dataset.c)]);
  if (!isMobile()) inputEl.focus();
};
$('stk-grid').innerHTML = STICKERS.map((s) => `<button type="button" data-s="${s}"><img src="stickers/${s}.webp" alt="" loading="lazy"></button>`).join('');
$('wink-grid').innerHTML = WINKS.map((w) => `<button type="button" data-w="${w.id}"><img src="${w.pose}" alt="" loading="lazy">${esc(w.label)}</button>`).join('');
$('wink-grid').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  closePanel();
  send('wink', b.dataset.w);
};
$('stk-grid').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  closePanel();
  send('sticker', b.dataset.s);
};
document.querySelector('.emo-tabs').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'photo-btn') { $('chat-photo-input').click(); return; }
  for (const x of document.querySelectorAll('.emo-tabs button[data-t]')) x.setAttribute('aria-pressed', x === b);
  $('stk-grid').classList.toggle('hidden', b.dataset.t !== 'stk');
  $('emo-grid').classList.toggle('hidden', b.dataset.t !== 'emo');
  $('gif-box').classList.toggle('hidden', b.dataset.t !== 'gif');
  $('wink-grid').classList.toggle('hidden', b.dataset.t !== 'wink');
  if (b.dataset.t === 'gif') loadGifs();
};
function closePanel() { $('emo-panel').classList.add('hidden'); $('plus-btn').classList.remove('open'); }
$('plus-btn').onclick = () => {
  const open = $('emo-panel').classList.toggle('hidden') === false;
  $('plus-btn').classList.toggle('open', open);
  if (open) inputEl.blur();
};
// Toucher l'avatar ou le nom dans l'en-tête ouvre la fiche du contact.
// Toucher la photo ouvre la photo en grand ; toucher le nom ouvre la fiche.
$('chat-avatar')?.addEventListener('click', () => openChat && openAvatar(profileOf(openChat)));
for (const id of ['chat-pseudo', 'chat-psm']) $(id)?.addEventListener('click', () => openChat && openContact(openChat));
// Un toucher sur la conversation (ou l'en-tête) ferme le panneau stickers / émojis.
for (const id of ['messages', 'chat-head-zone']) {
  $(id)?.addEventListener('click', (e) => {
    if (e.target.closest('.msg.photo > img')) return; // ouvrir une photo reste possible
    closePanel();
  });
}
inputEl.addEventListener('focus', () => { closePanel(); followKeyboard(); });
inputEl.addEventListener('blur', () => setTimeout(followKeyboard, 50));

/* ---------- lancement ---------- */
// Animation de démarrage : se retire seule à la fin, ou plus tôt d'un toucher.
{
  const sp = $('splash');
  const done = () => sp.remove();
  sp.addEventListener('animationend', (e) => { if (e.target === sp) done(); });
  sp.addEventListener('click', () => sp.classList.add('skip'));
  setTimeout(() => sp.isConnected && done(), 4000);
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Mise à jour automatique : au retour dans l'app, on vérifie s'il y a une nouvelle version ;
  // si oui, on recharge à ce moment-là (jamais en pleine saisie).
  let updated = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { updated = true; });
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible') return;
    if (updated && !inputText().trim()) return location.reload();
    (await navigator.serviceWorker.getRegistration())?.update().catch(() => {});
  });
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data?.type === 'open') handleLink(e.data.url); });
}
const { data: { session } } = await sb.auth.getSession();
if (DEMO) startDemo();
else if (recovering && session) showReset();
else if (session) start(); else showLogin();

function startDemo() {
  const p = (id, pseudo, status, avatarUrl, msg = '') => ({ id, pseudo, status, avatar: avatarUrl, personal_message: msg, email: '' });
  me = p('demo-me', 'Kevin', 'online', 'demo/kevin.jpg', 'Toujours partant pour un bon moment !');
  const list = [
    p('d1', 'Cindy', 'online', 'demo/cindy.jpg'), p('d2', 'Momo', 'online', 'demo/momo.jpg'),
    p('d3', 'Sandra', 'busy', 'demo/sandra.jpg'), p('d4', 'Alex', 'busy', 'demo/alex.jpg'),
    p('d5', 'Léa', 'offline', 'L'), p('d6', 'Thomas', 'offline', 'T'),
  ];
  for (const c of list) online.set(c.id, c.status);
  contacts = list.map((profile) => ({ profile, status: 'accepted', requester: me.id }));
  showApp();
}

// Liquid Glass : rebond « goutte » quand on relâche un bouton rond, Wizz ou Envoyer
document.addEventListener('pointerup', e => {
  const b = e.target.closest?.('.orb, #wizz-btn, .send-btn');
  if (!b) return;
  b.classList.remove('lg-pop'); void b.offsetWidth; b.classList.add('lg-pop');
  setTimeout(() => b.classList.remove('lg-pop'), 800);
}, { passive: true });
