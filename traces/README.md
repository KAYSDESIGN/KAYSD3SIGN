# Traces — jeu d'enquête dans un téléphone fictif

Web app autonome, sans compilation, sans serveur ni compte. Tout le contenu est fictif.

## Tester en local
```bash
cd traces && python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```
Ajouter `#menu` à l'adresse pour revenir au menu des enquêtes au démarrage.

## Structure
| Fichier | Rôle |
|---|---|
| `index.html` | Coque de la page, liste des enquêtes chargées |
| `css/app.css` | Tout le style (téléphone, apps, carnet, conclusion) |
| `js/engine.js` | Moteur : verrouillage, accueil, apps, navigation, indices, sauvegarde, conclusion |
| `js/art.js` | Illustrations SVG : photos, fond d'écran, icônes, carte |
| `cases/nora.js` | Dossier 01 « Le banc de la gare de Lyon » : histoire, apps, indices, questions |
| `cases/collier.js` | Dossier 02 « Le collier de Cassis » (vol pendant un mariage) |
| `cases/elena.js` | Dossier 03 « L'autre Elena » (arnaque aux sentiments) |
| `cases/coloc.js` | Dossier 04 « La soupente » (colocation, présence nocturne) |
| `cases/nez.js` | Dossier 05 « Le nez » (espionnage dans la parfumerie) |
| `photos/` | Photos fictives (générées) ; un sous-dossier par enquête, `photos/people/` pour les portraits |
| `build-worker.py`, `upload-photos.py` | Mise en ligne (voir plus bas) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installation sur l'écran d'accueil et hors connexion |

## Ajouter une enquête
1. Copier `cases/nora.js` vers `cases/mon-enquete.js` et changer `id`, `number`, `title`, `pitch`.
2. Remplir les mêmes sections : `intro`, `clues`, `objectives` (coups de pouce), `questions`, `ending`,
   `notifications`, `events`, `home`/`dock` et `apps`.
3. Chaque app a un `type` géré par le moteur : `messages`, `phone`, `mail`, `photos`, `agenda`, `plans`,
   `notes`, `social`, `bank`, `shop`, `locator`, `weather`, `settings`, `locks` (serrures connectées), `notebook`.
   Les icônes existent pour : messages, phone, mail, photos, album, agenda, plans, notes, lueur, azur, cabas,
   localiz, meteo, murmure, nebula, key, ames, kripto, vigil, kiwi, nuage, labo, reglages, carnet
   (l'id de l'app choisit l'icône). Le type `locks` sert aussi pour une caméra ou un stockage en ligne :
   `tabs`, `theme` (`vigil`, `nuage`), `headLabel`, `doorIcon` (`cam`, `file`) et `art` sur une ligne du journal.
4. Un élément devient un indice avec `clue: 'id'` (ou une liste `['a', 'b']` ; les id doivent exister dans `clues`).
   Portraits des contacts : `people: { 'Nom affiché': 'people/fichier' }`.
5. Un verrou : `lock: { code, key }` sur une app (pavé numérique, ou mot de passe avec `text: true`) ou une note.
   `key` est ce qui est marqué comme déverrouillé ; un objectif est terminé quand `done` = cette clé.
6. Photos : déposer `photos/mon-enquete/xxx.jpg` (768 × 1024) et la citer avec `art: 'mon-enquete/xxx'`.
   Fond d'écran photo : `wallpaperImg: 'mon-enquete/xxx'`. Widgets de l'accueil : `widgets`.
7. Ajouter `<script src="cases/mon-enquete.js"></script>` dans `index.html` (et dans `sw.js`).

La progression est enregistrée dans le `localStorage` de l'appareil, sous la clé `traces:<id>`.

## Mettre en ligne (Cloudflare, séparé de Wizbo)
Adresse : https://traces.homehub-28saz.workers.dev
```bash
cd traces
python3 upload-photos.py                # envoie les photos nouvelles ou modifiées dans le KV « TRACES_PHOTOS »
python3 build-worker.py                 # intègre le code du jeu dans deploy/worker.js
npx wrangler@4 deploy                   # projet Cloudflare « traces »
```
Les photos sont servies depuis le stockage KV (binding `PHOTOS`), le code est intégré au Worker.
Après une modification, changer aussi `CACHE` dans `sw.js` (ex. `traces-v6`) pour que les iPhone ayant installé le jeu récupèrent la nouvelle version.
