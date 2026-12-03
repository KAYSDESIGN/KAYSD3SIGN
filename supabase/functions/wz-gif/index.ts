// Recherche de GIF (GIPHY) pour Wizbo. La clé reste côté serveur : secret GIPHY_API_KEY,
// ou à défaut la table privée wz_secrets (remplie depuis les Paramètres par l'administrateur).
// Appel : POST { q?: string, offset?: number } avec le jeton de l'utilisateur connecté.
const ENV_KEY = Deno.env.get('GIPHY_API_KEY');
const SB_URL = Deno.env.get('SUPABASE_URL')!, SB_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
let cached: { key: string | null; at: number } = { key: null, at: 0 };
async function giphyKey() {
  if (ENV_KEY) return ENV_KEY;
  if (Date.now() - cached.at < 60_000) return cached.key;
  const r = await fetch(`${SB_URL}/rest/v1/wz_secrets?name=eq.giphy&select=value`, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } });
  const rows = r.ok ? await r.json() : [];
  cached = { key: rows[0]?.value ?? null, at: Date.now() };
  return cached.key;
}
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  const KEY = await giphyKey();
  if (!KEY) return Response.json({ error: 'no_key' }, { status: 503, headers: cors });
  let q = '', offset = 0;
  try { const b = await req.json(); q = String(b.q ?? '').slice(0, 60).trim(); offset = Math.max(0, Math.min(4900, Number(b.offset) || 0)); } catch { /* vide */ }
  const p = new URLSearchParams({ api_key: KEY, limit: '24', offset: String(offset), rating: 'pg-13', bundle: 'messaging_non_clips' });
  if (q) { p.set('q', q); p.set('lang', 'fr'); }
  const r = await fetch(`https://api.giphy.com/v1/gifs/${q ? 'search' : 'trending'}?${p}`);
  if (!r.ok) return Response.json({ error: 'giphy', status: r.status }, { status: 502, headers: cors });
  const { data } = await r.json();
  const gifs = (data ?? []).filter((g: any) => /^[A-Za-z0-9]{5,40}$/.test(g.id)).map((g: any) => ({
    id: g.id, w: Number(g.images?.fixed_width?.width) || 200, h: Number(g.images?.fixed_width?.height) || 150,
  }));
  return Response.json({ gifs }, { headers: { ...cors, 'Cache-Control': 'private, max-age=300' } });
});
