# Envoie photos/** dans le namespace KV TRACES_PHOTOS (clé = chemin, ex. photos/collier/gate.jpg).
# Usage : python3 upload-photos.py [--all]   (par défaut : seulement les fichiers absents ou modifiés)
import os, sys, json, hashlib, subprocess
here = os.path.dirname(os.path.abspath(__file__))
A, N = '7838fd06083064fb6e665fcc959278fa', 'cbcca228ba094b4ebaa5146427965423'
state_f = os.path.join(here, 'deploy', '.photos-uploaded.json')
state = {} if '--all' in sys.argv or not os.path.exists(state_f) else json.load(open(state_f))
n = 0
for d, _, fs in os.walk(os.path.join(here, 'photos')):
    for f in sorted(fs):
        p = os.path.join(d, f); key = os.path.relpath(p, here)
        h = hashlib.md5(open(p, 'rb').read()).hexdigest()
        if state.get(key) == h: continue
        url = f'https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{N}/values/' + key.replace('/', '%2F')
        r = subprocess.run(['curl', '-s', '-X', 'PUT', url, '-H', 'Content-Type: application/octet-stream', '--data-binary', '@' + p], capture_output=True, text=True)
        if '"success":true' not in r.stdout: sys.exit('échec ' + key + ' ' + r.stdout[:200])
        state[key] = h; n += 1
os.makedirs(os.path.dirname(state_f), exist_ok=True); json.dump(state, open(state_f, 'w'), indent=0)
print(n, 'photo(s) envoyée(s)')
