# KAYSD3SIGN — Wizz

**Wizz**, la messagerie instantanée rétro (esprit années 2000, look « Frutiger Aero »), en version 2026.
Web app gratuite, installable sur iPhone/Android depuis le navigateur.

## Fonctionnalités
- Comptes par e-mail + mot de passe, choix du statut à la connexion
- Liste de contacts : En ligne / Hors ligne, demandes d'ajout par e-mail
- Pseudo, message perso et avatar modifiables en un clic
- Statuts En ligne, Occupé, Absent, Apparaître hors ligne, mis à jour en direct
- Conversations en temps réel, « X est en train d'écrire… », émoticônes texte `:) ;) (L) (Y)`…
- **Wizz** : secoue la fenêtre du contact (avec vibration sur mobile)
- Petites notifications en bas à droite + sons, quand un contact se connecte ou t'écrit

## Structure
| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `app.js` | L'application (aucune étape de compilation) |
| `config.js` | Adresse et clé **publique** Supabase |
| `supabase/schema.sql` | Tables `wz_*`, règles de sécurité (RLS) et temps réel |
| `manifest.webmanifest`, `sw.js`, `icon*` | Installation sur l'écran d'accueil |

## Tester en local
```bash
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Coût
0 € : hébergement statique gratuit (GitHub Pages / Cloudflare Pages) + offre gratuite Supabase.
