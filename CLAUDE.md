# KAYSD3SIGN

Ce dépôt contient l'application Wizbo (voir `README.md`) et les outils de montage des vidéos TikTok de Lola (`outils/lola/`).

## Lola : règles de montage

Ces règles valent pour chaque vidéo de Lola. Elles remplacent toute consigne plus ancienne qui dit le contraire.

### Son
- Volume final entre **-16 et -14 LUFS**, crêtes à **-1 dB maximum**, mesurés après encodage.
- Régler d'abord chaque bruitage séparément, puis le volume général. Monter seulement le volume général ne suffit pas.
- Chaque geste important s'entend : coup, saut, chute, cri, objet qui tombe. Un cri est permis, jamais de paroles.
- Un bruit net dans la première demi-seconde.
- Une musique du domaine public, avec un enregistrement libre de droits ou créé pour la vidéo. Elle reste sous les bruitages et s'arrête net juste avant la chute.
- Seul silence permis : celui voulu avant la chute, 2 secondes maximum.
- Quand un son faible est beaucoup monté, vérifier que le souffle ne monte pas avec lui.

### Rythme
- 10 à 12 secondes, 15 au maximum.
- Couper dès que Lola répète un geste ou ne bouge plus pendant plus d'une seconde, sauf juste avant la chute.
- Le texte à l'écran reste lisible au moins 1,5 seconde et ne cache jamais le visage.

### Contrôle obligatoire avant chaque livraison
1. Lancer `python3 outils/lola/verifie_video.py VIDEO.mp4 --chute SECONDE` sur le fichier final encodé.
2. Regarder soi-même la planche `VIDEO.planche.jpg` : texte, visage, objets qui apparaissent ou disparaissent.
3. **Interdiction de livrer si un point est en ÉCHEC.** Corriger, relancer le contrôle, puis livrer.
4. Un échec vraiment voulu (silence pour l'humour, par exemple) se déclare avec `--voulu "point=raison"` et se dit à l'utilisateur en une phrase. Le volume, les crêtes, le format et la présence du son ne s'excusent jamais.
5. Garder « Lola » dans le nom du fichier livré : `.claude/settings.json` bloque alors l'envoi d'une vidéo non contrôlée, modifiée depuis son contrôle ou en ÉCHEC. Ne pas contourner ce blocage, ni assouplir un seuil pour faire passer une vidéo.

### À chaque livraison
Donner un résumé court : volume, durée, nombre d'images fixes, OK partout ou non. Claude ne peut pas entendre la vidéo : dire à quelles secondes l'utilisateur doit tendre l'oreille.

### Budget
Toujours corriger au montage d'abord. Ne relancer aucune génération payante sans l'accord de l'utilisateur.
