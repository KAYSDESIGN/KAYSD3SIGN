# Norbert : essai de dessin animé 3D gratuit

Vidéo verticale de 13 s, dessinée par du code (Three.js), voix française Supertonic (voix M1), musique et bruitages créés par `son.py`.

1. `npm i three` ; `pip install supertonic numpy scipy soundfile`
2. `python voix.py M1` puis `python son.py`
3. `mkdir images` ; `for i in 0 1 2; do node rendu.js film $i 3 & done; wait`
4. `bash monte.sh` : montage puis contrôle (`outils/lola/verifie_video.py`, sur la branche `claude/practical-maxwell-978pe4`)
