# Génère deploy/worker.js : un Worker Cloudflare qui sert tous les fichiers du jeu (intégrés).
import os, json, base64
FILES = ['index.html', 'css/app.css', 'js/art.js', 'js/engine.js', 'cases/nora.js', 'cases/collier.js', 'manifest.webmanifest', 'sw.js',
         'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'] + \
        [os.path.relpath(os.path.join(d, f), os.path.dirname(os.path.abspath(__file__))) for d, _, fs in os.walk(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photos')) for f in sorted(fs)]
TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
         '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg'}
here = os.path.dirname(os.path.abspath(__file__))
out = {}
for f in FILES:
    ext = os.path.splitext(f)[1]
    data = open(os.path.join(here, f), 'rb').read()
    out['/' + f] = [TYPES[ext], base64.b64encode(data).decode() if ext in ('.png', '.jpg') else data.decode('utf-8'), ext in ('.png', '.jpg')]
os.makedirs(os.path.join(here, 'deploy'), exist_ok=True)
with open(os.path.join(here, 'deploy', 'worker.js'), 'w') as w:
    w.write('// Fichier généré par build-worker.py : ne pas modifier à la main.\nconst F = ' + json.dumps(out, ensure_ascii=False) + ';\n')
    w.write('''export default {
  async fetch(req) {
    let p = new URL(req.url).pathname;
    if (p === '/' || !F[p]) p = F[p] ? p : '/index.html';
    const [type, body, b64] = F[p];
    const data = b64 ? Uint8Array.from(atob(body), (c) => c.charCodeAt(0)) : body;
    return new Response(data, { headers: { 'content-type': type, 'cache-control': p === '/index.html' || p === '/sw.js' ? 'no-cache' : 'public, max-age=3600' } });
  }
};
''')
print('ok', sum(len(v[1]) for v in out.values()))
