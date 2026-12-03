# KAYSD3SIGN — Wizbo

**Wizbo**, la messagerie instantanée rétro (esprit années 2000, look « Frutiger Aero »), en version 2026.
Web app gratuite, installable sur iPhone/Android depuis le navigateur.

Aperçu de l'écran d'accueil avec des contacts d'exemple : ajouter `?demo` à l'adresse.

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
| `public/` (index.html, style.css, app.js…) | L'application (aucune étape de compilation) |
| `public/config.js` | Adresse et clé **publique** Supabase |
| `supabase/schema.sql` | Tables `wz_*`, règles de sécurité (RLS) et temps réel |
| `wrangler.jsonc` | Déploiement gratuit sur Cloudflare |

## Tester en local
```bash
cd public && python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Coût
0 € : hébergement gratuit sur Cloudflare + offre gratuite Supabase.
