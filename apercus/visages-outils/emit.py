# Écrit le bloc « face » d'un personnage dans characters.js
import json, sys, re
ID=sys.argv[1]; o=json.load(open(f'{ID}-out.json'))
from PIL import Image
W,H=Image.open(f'/home/user/petitsmoi/public/assets/characters/{ID}-parle.webp').size
F=f'assets/characters/{ID}-face/'; J=json.dumps
brows='{ '+', '.join(f'{k}: [ '+', '.join(f'{{ img: "{F}{b["img"]}.webp", box: {J(b["box"])} }}' for b in v)+' ]' for k,v in o['brows'].items())+' }'
mouths='{ '+', '.join(f'{k}: {{ img: "{F}{v["img"]}.webp", box: {J(v["box"])} }}' for k,v in o['mouths'].items())+' }'
e=o['eyes']
def eye(s): return f'{{ ball: "{F}eye{s}.webp", mask: "{F}eye{s}-mask.png", lid: "{F}lid{s}.webp", box: {J(e["eye"+s])}, iris: {{ img: "{F}iris{s}.webp", box: {J(e["iris"+s])} }}, closed: {{ box: {J(e["closed"+s])}, blink: "{F}closed{s}-blink.webp", doux: "{F}closed{s}-doux.webp" }} }}'
face=f'''    // Visage animé (pose « parle ») : calques par-dessus l'image validée, en pixels de l'image ({W} × {H}).
    // Visage vide, sourcils, bouches et yeux fermés : éléments préparés par ChatGPT, recalés sur l'image.
    face: {{
      pose: "parle",{" noLid: true," if ID in ("joie", "degout", "desir") else ""} size: [{W}, {H}], base: "{F}base.webp",
      brows: {brows},
      eyes: [
        {eye("L")},
        {eye("R")},
      ],
      mouths: {mouths},
    }},
'''
p='/home/user/petitsmoi/public/js/characters.js'; s=open(p).read()
start=s.index(f'  {ID}: {{\n'); end=s.index('\n  },\n',start)
block=s[start:end]
if 'face: {' in block:
    a=block.index("    // Visage animé"); b=block.index('    },\n',block.index('mouths:',a))+len('    },\n'); block=block[:a]+face+block[b:]
else:
    nl=block.index('\n',block.index('name:'))+1; block=block[:nl]+face+block[nl:]
s=s[:start]+block+s[end:]; open(p,'w').write(s); print('ok')
