// Recherche de GIF (GIPHY) pour Wizbo. La clé reste côté serveur (secret GIPHY_API_KEY).
// Appel : POST { q?: string, offset?: number } avec le jeton de l'utilisateur connecté.
const KEY = Deno.env.get('GIPHY_API_KEY');
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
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
