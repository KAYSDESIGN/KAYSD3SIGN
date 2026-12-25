#!/usr/bin/env python3
"""Contrôle qualité d'une vidéo Lola avant livraison.

    python3 outils/lola/verifie_video.py VIDEO.mp4 [--chute 8.5] [--voulu "silence=pause avant la chute"]

--chute  seconde où la chute arrive. Un plan fixe qui se termine juste avant est alors permis (2 s maximum).
--voulu  accepte un ÉCHEC précis, avec sa raison, à répéter mot pour mot à l'utilisateur. Jamais pour
         le volume, les crêtes, le format ou la piste son.

Écrit à côté de la vidéo : VIDEO.planche.jpg (à regarder) et VIDEO.controle.json (lu par bloque_livraison.py).
Code de sortie : 0 = livrable, 1 = au moins un ÉCHEC, 2 = contrôle impossible.
Dépendances : ffmpeg, ffprobe et Python seul.
"""
import argparse
import array
import hashlib
import json
import math
import os
import re
import subprocess
import sys

VOLUME = (-16.0, -14.0)      # LUFS
CRETE_MAX = -1.0             # dBTP, mesurée sur le fichier encodé
DUREE = (10.0, 15.0)         # secondes
DUREE_IDEALE = 12.0
ATTAQUE_MIN = -24.0          # dBFS sur 50 ms : bruit net dans la première demi-seconde
MUET = -40.0                 # dBFS sur 100 ms : en dessous, on n'entend presque rien sur un téléphone
MUET_RELATIF = 20.0          # ... ou à plus de 20 dB sous le volume général : monter le souffle ne trompe pas le test
SILENCE_MAX = 2.0
SON_CONTINU_MIN = 80         # % du temps avec un son audible (sans musique, on tombe en dessous)
FIXE_MAX = 1.0               # secondes
FIXE_SEUIL = 8.0             # % de l'image qui change en un quart de seconde
REPETE_MAX = 1.0             # secondes au total
FPS = 24
GRAND, PETIT = (90, 160), (45, 80)
AUDIO_HZ = 16000
NON_NEGOCIABLE = {"volume", "cretes", "format", "son"}


def lance(cmd, texte=False):
    r = subprocess.run(cmd, capture_output=True, text=texte)
    if r.returncode:
        err = r.stderr if texte else r.stderr.decode(errors="replace")
        raise RuntimeError(f"{cmd[0]} a échoué : {err.strip()[-400:]}")
    return r


def infos(video):
    r = lance(["ffprobe", "-v", "error", "-show_entries",
               "stream=codec_type,width,height,sample_aspect_ratio:stream_disposition=attached_pic:format=duration",
               "-of", "json", video], True)
    d = json.loads(r.stdout)
    flux = d["streams"]
    images = [s for s in flux if s["codec_type"] == "video" and not s.get("disposition", {}).get("attached_pic")]
    return (images[0] if images else None), any(s["codec_type"] == "audio" for s in flux), float(d["format"]["duration"])


def volume(video):
    r = lance(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-map", "0:a:0",
               "-af", "ebur128=peak=true", "-f", "null", "-"], True)
    fin = r.stderr[r.stderr.rindex("Summary:"):]
    lire = lambda motif: float(re.search(motif, fin).group(1))
    return lire(r"I:\s+(-?[\d.]+|-inf) LUFS"), lire(r"Peak:\s+(-?[\d.]+|-inf) dBFS")


def niveaux(video, fenetre):
    """Volume efficace par fenêtre. Les graves sous 150 Hz sont ôtés : un téléphone ne les joue pas."""
    r = lance(["ffmpeg", "-v", "error", "-i", video, "-map", "0:a:0", "-af", "highpass=f=150:poles=2",
               "-ac", "1", "-ar", str(AUDIO_HZ), "-f", "s16le", "-"])
    s = array.array("h", r.stdout)
    n = int(AUDIO_HZ * fenetre)
    sortie = []
    for i in range(0, len(s) - n + 1, n):
        e = sum(x * x for x in s[i:i + n]) / n
        sortie.append(10 * math.log10(e / 32768 ** 2) if e else -120.0)
    return sortie


def images(video, taille):
    w, h = taille
    r = lance(["ffmpeg", "-v", "error", "-i", video, "-map", "0:v:0",
               "-vf", f"fps={FPS},scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"])
    return [r.stdout[i:i + w * h] for i in range(0, len(r.stdout) - w * h + 1, w * h)]


def change(a, b):
    """Part de l'image, en %, qui diffère nettement entre deux images."""
    return 100 * sum(abs(x - y) > 12 for x, y in zip(a, b)) / len(a)


def plages(drapeaux, pas, mini):
    sortie, debut = [], None
    for i, f in enumerate(list(drapeaux) + [False]):
        if f and debut is None:
            debut = i
        elif not f and debut is not None:
            if (i - debut) * pas > mini + 1e-6:
                sortie.append((debut * pas, i * pas))
            debut = None
    return sortie


def plans_fixes(im):
    # L'image i est fixe si presque rien n'a bougé depuis un quart de seconde.
    ecart = FPS // 4
    fixe = [False] * len(im)
    for i in range(ecart, len(im)):
        if change(im[i], im[i - ecart]) < FIXE_SEUIL:
            for k in range(i - ecart, i + 1):
                fixe[k] = True
    for i in range(1, len(im)):
        if change(im[i], im[i - 1]) > 30:   # une coupe sépare deux plans
            fixe[i] = False
    return fixe


def repetitions(im):
    # L'image i ressemble à une pose vue 0,4 à 3 s plus tôt, alors que Lola a nettement bougé entre les deux.
    rep = [False] * len(im)
    for i in range(len(im)):
        maxi = 0
        for j in range(i - 3, max(-1, i - 3 * FPS), -1):
            c = change(im[i], im[j])
            if i - j >= 10 and c <= 25 and maxi > max(20, 2 * c):
                rep[i] = True
                break
            maxi = max(maxi, c)
    return rep


def planche(video, sortie, duree):
    n = max(1, math.ceil(duree * 4))
    lance(["ffmpeg", "-v", "error", "-y", "-i", video, "-map", "0:v:0", "-vf",
           "fps=4,scale=216:-2,drawtext=text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black,"
           f"tile=10x{math.ceil(n / 10)}:padding=4", "-frames:v", "1", "-q:v", "3", sortie])


def texte_plages(p):
    return ", ".join(f"{a:.1f}-{b:.1f} s".replace(".", ",") for a, b in p)


def controle(video, chute=None):
    """Renvoie [(clé, libellé, ok, détail)], des remarques non bloquantes et les mesures."""
    points, notes, mesures = [], [], {}
    v, a_du_son, duree = infos(video)
    ok = bool(v) and (v["width"], v["height"]) == (1080, 1920) and v.get("sample_aspect_ratio", "1:1") in ("1:1", "0:1")
    points.append(("format", "Format 1080 × 1920", ok, f"{v['width']} × {v['height']}" if v else "pas d'image"))
    ok = DUREE[0] - .05 <= duree <= DUREE[1] + .05
    points.append(("duree", "Durée 10 à 15 s", ok, f"{duree:.1f} s"))
    if ok and duree > DUREE_IDEALE + .05:
        notes.append(f"Durée au-dessus des 10 à 12 s visées ({duree:.1f} s).")
    points.append(("son", "Piste son présente", a_du_son, "oui" if a_du_son else "aucune"))
    mesures["duree"] = round(duree, 2)

    if a_du_son:
        lufs, crete = volume(video)
        points.append(("volume", "Volume -16 à -14 LUFS", VOLUME[0] <= lufs <= VOLUME[1], f"{lufs:.1f} LUFS"))
        points.append(("cretes", "Crêtes à -1 dB maximum", crete <= CRETE_MAX, f"{crete:.1f} dB"))
        attaque = max(niveaux(video, .05)[:10], default=-120)
        points.append(("attaque", "Bruit net avant 0,5 s", attaque >= ATTAQUE_MIN, f"{attaque:.0f} dB"))
        n = niveaux(video, .1)
        seuil = max(MUET, lufs - MUET_RELATIF)
        muets = plages([x < seuil for x in n], .1, SILENCE_MAX)
        points.append(("silence", "Aucun silence de plus de 2 s", not muets, texte_plages(muets) or "aucun"))
        audible = 100 * sum(x >= seuil for x in n) / max(1, len(n))
        points.append(("fond", "Son audible au moins 80 % du temps", audible >= SON_CONTINU_MIN, f"{audible:.0f} %"))
        notes.append(f"Passage le plus calme : {min(n, default=-120):.0f} dB. S'il est au-dessus de -45 dB sans musique, "
                     "du souffle a pu être monté.")
        mesures.update(lufs=lufs, crete=crete, audible=round(audible))

    if v:
        im = images(video, GRAND)
        fixe = plans_fixes(im)
        longs = plages(fixe, 1 / FPS, FIXE_MAX)
        avant_chute = [p for p in longs if chute is not None and abs(p[1] - chute) <= .4 and p[1] - p[0] <= 2]
        mauvais = [p for p in longs if p not in avant_chute]
        nb = sum(round((b - a) * FPS) for a, b in mauvais)
        points.append(("fixe", "Pas de plan presque fixe de plus de 1 s", not mauvais,
                       f"{nb} images fixes : {texte_plages(mauvais)}" if mauvais else "0 image fixe en trop"))
        if avant_chute:
            notes.append(f"Plan fixe permis juste avant la chute : {texte_plages(avant_chute)}.")
        rep = plages(repetitions(images(video, PETIT)), 1 / FPS, .15)
        total = sum(b - a for a, b in rep)
        points.append(("repete", "Moins de 1 s de gestes répétés", total <= REPETE_MAX,
                       f"{total:.1f} s" + (f" : {texte_plages(rep)}" if rep else "")))
        mesures.update(images_fixes=nb, repete=round(total, 1))
    return points, notes, mesures


def empreinte(video):
    with open(video, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


def main():
    p = argparse.ArgumentParser(description="Contrôle qualité d'une vidéo Lola.")
    p.add_argument("video")
    p.add_argument("--chute", type=float)
    p.add_argument("--voulu", action="append", default=[], metavar="POINT=RAISON")
    a = p.parse_args()
    voulus = {}
    for x in a.voulu:
        cle, _, raison = x.partition("=")
        if cle in NON_NEGOCIABLE or not raison.strip():
            p.error(f"--voulu {x!r} : il faut une raison, et {', '.join(sorted(NON_NEGOCIABLE))} ne s'excusent pas")
        voulus[cle] = raison.strip()
    base = os.path.splitext(a.video)[0]
    try:
        points, notes, mesures = controle(a.video, a.chute)
        planche(a.video, base + ".planche.jpg", mesures["duree"])
    except (RuntimeError, OSError, ValueError, KeyError, AttributeError) as e:
        print(f"CONTRÔLE IMPOSSIBLE : {e}", file=sys.stderr)
        return 2
    inconnus = set(voulus) - {x[0] for x in points}
    if inconnus:
        p.error(f"point inconnu : {', '.join(inconnus)}")
    print(f"\n{os.path.basename(a.video)}")
    livrable = True
    for cle, libelle, ok, detail in points:
        etat = "OK" if ok else ("VOULU" if cle in voulus else "ÉCHEC")
        livrable &= etat != "ÉCHEC"
        print(f"  {etat:<6} {libelle:<42} {detail}" + (f"  ({voulus[cle]})" if etat == "VOULU" else ""))
    for n in notes:
        print(f"  note   {n}")
    print(f"  planche à regarder : {base}.planche.jpg")
    print("  => " + ("LIVRABLE après examen de la planche" if livrable else "ÉCHEC : ne pas livrer"))
    with open(base + ".controle.json", "w", encoding="utf-8") as f:
        json.dump({"sha256": empreinte(a.video), "livrable": livrable, "voulus": voulus, "mesures": mesures,
                   "points": {c: {"ok": ok, "detail": d} for c, _, ok, d in points}}, f, ensure_ascii=False, indent=1)
    return 0 if livrable else 1


if __name__ == "__main__":
    sys.exit(main())
