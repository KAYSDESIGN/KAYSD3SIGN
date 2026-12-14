# Génère deploy/worker.js : un Worker Cloudflare qui sert les fichiers du jeu (intégrés)
# et les photos depuis le namespace KV « TRACES_PHOTOS » (binding PHOTOS, voir upload-photos.py).
import os, json, base64, glob
here = os.path.dirname(os.path.abspath(__file__))
FILES = ['index.html', 'css/app.css', 'js/art.js', 'js/engine.js', 'manifest.webmanifest', 'sw.js',
         'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'] + sorted(os.path.relpath(p, here) for p in glob.glob(os.path.join(here, 'cases', '*.js')))
TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
         '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg'}
out = {}
for f in FILES:
    ext = os.path.splitext(f)[1]
    data = open(os.path.join(here, f), 'rb').read()
    out['/' + f] = [TYPES[ext], base64.b64encode(data).decode() if ext == '.png' else data.decode('utf-8'), ext == '.png']
os.makedirs(os.path.join(here, 'deploy'), exist_ok=True)
with open(os.path.join(here, 'deploy', 'worker.js'), 'w') as w:
    w.write('// Fichier généré par build-worker.py : ne pas modifier à la main.\nconst F = ' + json.dumps(out, ensure_ascii=False) + ';\n')
    w.write('''export default {
  async fetch(req, env) {
    let p = decodeURIComponent(new URL(req.url).pathname);
    if (p.startsWith('/photos/')) {
      const img = await env.PHOTOS.get(p.slice(1), 'arrayBuffer');
      if (!img) return new Response('Not found', { status: 404 });
      return new Response(img, { headers: { 'content-type': p.endsWith('.png') ? 'image/png' : 'image/jpeg', 'cache-control': 'public, max-age=86400' } });
    }
    if (!F[p]) p = '/index.html';
    const [type, body, b64] = F[p];
    const data = b64 ? Uint8Array.from(atob(body), (c) => c.charCodeAt(0)) : body;
    return new Response(data, { headers: { 'content-type': type, 'cache-control': p === '/index.html' || p === '/sw.js' ? 'no-cache' : 'public, max-age=3600' } });
  }
};
''')
print('ok', sum(len(v[1]) for v in out.values()))
