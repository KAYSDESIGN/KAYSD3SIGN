#!/usr/bin/env python3
"""Hook Claude Code (PreToolUse sur SendUserFile) : refuse l'envoi d'une vidéo Lola non contrôlée ou en ÉCHEC."""
import json
import os
import sys

from verifie_video import empreinte


def refus(video):
    try:
        with open(os.path.splitext(video)[0] + ".controle.json", encoding="utf-8") as f:
            rapport = json.load(f)
        if rapport["sha256"] != empreinte(video):
            return "la vidéo a changé depuis son contrôle"
        return None if rapport["livrable"] is True else "le contrôle est en ÉCHEC"
    except (OSError, ValueError, KeyError):
        return "aucun contrôle valable trouvé"


def main():
    appel = json.load(sys.stdin)
    for f in appel.get("tool_input", {}).get("files", []):
        chemin = os.path.join(appel.get("cwd", ""), f)
        if "lola" in os.path.basename(f).lower() and f.lower().endswith((".mp4", ".mov", ".webm")):
            raison = refus(chemin)
            if raison:
                print(f"Livraison bloquée pour {f} : {raison}. Lance outils/lola/verifie_video.py, corrige le montage, "
                      "puis regarde la planche.", file=sys.stderr)
                return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
