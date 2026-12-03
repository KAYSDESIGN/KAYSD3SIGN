// Envoie les notifications push Wizbo (Web Push, RFC 8291 + VAPID), sans dépendance.
// Appelée par un trigger Postgres (pg_net) avec le secret partagé WZ_PUSH_SECRET.
// Corps : { user_id, title, body, tag, url }
const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SB_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const SECRET = Deno.env.get('WZ_PUSH_SECRET')!;
const VAPID_PUB = Deno.env.get('VAPID_PUBLIC')!;
const VAPID_JWK = JSON.parse(Deno.env.get('VAPID_PRIVATE_JWK')!);
const VAPID_SUB = Deno.env.get('VAPID_SUBJECT') ?? 'https://kaysd3sign.homehub-28saz.workers.dev';

const enc = new TextEncoder();
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
const concat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
async function hmac(key: Uint8Array, data: Uint8Array) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
}

let signKey: CryptoKey | null = null;
async function vapidHeader(endpoint: string) {
  signKey ??= await crypto.subtle.importKey('jwk', VAPID_JWK, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: VAPID_SUB })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, signKey, enc.encode(`${head}.${claims}`)));
  return `vapid t=${head}.${claims}.${b64u(sig)}, k=${VAPID_PUB}`;
}

async function encrypt(payload: Uint8Array, p256dh: string, auth: string) {
  const uaPub = unb64u(p256dh);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']) as CryptoKeyPair;
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(unb64u(auth), shared);
  const ikm = await hmac(prkKey, concat(enc.encode('WebPush: info\0'), uaPub, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, enc.encode('Content-Encoding: aes128gcm\0\x01'))).slice(0, 16);
  const nonce = (await hmac(prk, enc.encode('Content-Encoding: nonce\0\x01'))).slice(0, 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(payload, new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]); // 4096
  return concat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}

const rest = (path: string, init: RequestInit = {}) =>
  fetch(`${SB_URL}/rest/v1/${path}`, { ...init, headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });

// Signature d'accusé de réception : seul le téléphone qui a reçu la notification la connaît.
async function ackSig(msg: number) {
  const k = await crypto.subtle.importKey('raw', enc.encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(`ack:${msg}`)));
  return [...sig].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('forbidden', { status: 403 });
  // Accusé envoyé par le service worker du destinataire : le message est vraiment arrivé sur son téléphone.
  if (req.headers.get('x-wz-secret') !== SECRET) {
    try {
      const { ack, sig } = JSON.parse(await req.text());
      const id = Number(ack);
      if (!Number.isSafeInteger(id) || typeof sig !== 'string' || sig !== await ackSig(id)) return new Response('forbidden', { status: 403 });
      await rest(`wz_messages?id=eq.${id}&delivered_at=is.null`, { method: 'PATCH', body: JSON.stringify({ delivered_at: new Date().toISOString() }) });
      return new Response('ok');
    } catch { return new Response('forbidden', { status: 403 }); }
  }
  const { user_id, title, body, tag, url, icon, kind, msg } = await req.json();
  // Les appareils où l'app est ouverte à l'écran (heartbeat récent) ont déjà l'alerte dans l'app.
  const since = new Date(Date.now() - 45_000).toISOString();
  const subs = await (await rest(`wz_push_subs?user_id=eq.${user_id}&or=(active_at.is.null,active_at.lt.${since})&select=endpoint,p256dh,auth`)).json();
  const ack = msg ? { ack: Number(msg), sig: await ackSig(Number(msg)), ackUrl: `${SB_URL}/functions/v1/wz-push` } : {};
  const payload = enc.encode(JSON.stringify({ title, body, tag, url, icon, kind, ...ack }));
  const results = await Promise.all((subs ?? []).map(async (s: { endpoint: string; p256dh: string; auth: string }) => {
    try {
      const r = await fetch(s.endpoint, {
        method: 'POST',
        headers: { Authorization: await vapidHeader(s.endpoint), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'high', Topic: (tag ?? 'msg').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || 'msg' },
        body: await encrypt(payload, s.p256dh, s.auth),
      });
      if (r.status === 404 || r.status === 410) await rest(`wz_push_subs?endpoint=eq.${encodeURIComponent(s.endpoint)}`, { method: 'DELETE' });
      return r.status;
    } catch (e) { return String(e); }
  }));
  // Le message ne passe PAS « reçu » ici (le service push peut le garder en attente si le téléphone est éteint) :
  // c'est le téléphone qui confirme à l'arrivée de la notification (accusé ci-dessus), ou l'app à son ouverture.
  return Response.json({ sent: results });
});
