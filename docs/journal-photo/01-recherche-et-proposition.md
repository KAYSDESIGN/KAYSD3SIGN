# Journal photo inspiré de Littly : recherches et proposition

*Recherches du 8 décembre 2026. Version 0 : rien n'est développé tant que tu n'as pas validé la proposition.*

Dans ce document, chaque information porte un niveau de preuve :

- **[Observé]** : vu sur une capture d'écran officielle (App Store) ou mesuré moi-même.
- **[Lu]** : écrit dans une source citée (fiche App Store, site, politique de confidentialité, avis).
- **[Supposé]** : ma déduction, non vérifiée.

> **Limite importante.** Je n'ai **pas pu utiliser Littly**. Je travaille depuis un serveur Linux, sans iPhone. Tout ce qui concerne l'application vient de sa fiche App Store (FR et US), de ses 8 captures d'écran officielles et de son site. Rien n'a été « testé ».

---

## 1. Littly : ce qu'on peut savoir

### 1.1 Fiche d'identité

| Élément | Valeur | Source |
|---|---|---|
| Nom | « Littly : Journal intime photo », sous-titre « Tes photos en peintures » (US : « Photo a Day Journal ») | [Lu] [App Store FR](https://apps.apple.com/fr/app/littly-journal-intime-photo/id6843340411) |
| Développeur | Shrenik Choudhary, développeur indépendant (il a aussi publié *triday*, un journal en 3 lignes) | [Lu] App Store |
| **Date de sortie** | **7 décembre 2026, version 1.0**, c'est-à-dire **hier** | [Lu] [API iTunes lookup](https://itunes.apple.com/lookup?id=6843340411&country=fr) (`releaseDate: 2026-12-07`) |
| Notes et avis | **0 note, 0 avis** en France, aux États-Unis, au Royaume-Uni et en Allemagne | [Observé] flux RSS des avis App Store, consultés le 8/12/2026 |
| Prix | Gratuit pour la 1ʳᵉ page. Littly Pro : **5,99 €/mois ou 34,99 €/an** (US : 4,99 $ ou 29,99 $). Pas d'achat définitif | [Lu] App Store FR/US, [littlyapp.com](https://littlyapp.com) |
| Plateformes | iPhone et iPad (iOS 18 ou plus) ; Mac M1 en mode « conçu pour iPad ». Pas d'Android, pas de web | [Lu] App Store |
| Site | [littlyapp.com](https://littlyapp.com), [/privacy](https://littlyapp.com/privacy/), [/support](https://littlyapp.com/support/), [/terms](https://littlyapp.com/terms/) (pages datées du 7/12/2026) | [Lu] |
| Réseaux sociaux, vidéos, interviews | **Aucun trouvé.** Le site n'a aucun lien Instagram, TikTok ou X. Mes recherches web ne trouvent aucun article, aucune vidéo, aucune discussion Reddit | [Observé] recherches du 8/12/2026 |

**Conséquence majeure : il n'existe encore aucun avis d'utilisateur sur Littly.** Je ne peux pas te dire ce que ses utilisateurs aiment ou détestent. Pour le volet « besoins des utilisateurs » (partie 2), je me suis donc appuyé sur des applications concurrentes, en citant toujours leur nom.

### 1.2 Créer un souvenir

- [Lu] Une photo par jour : on la prend avec l'appareil photo intégré ou on la choisit dans la photothèque, via le sélecteur d'Apple qui ne donne accès qu'à la photo choisie. Littly la « peint », puis on ajoute une ligne de texte facultative (site, page Support).
- [Observé] Capture n° 4 : écran « Aujourd'hui, lundi 7 décembre », grand aperçu de la photo, phrase « Une photo. C'est tout ce qu'il faut aujourd'hui. », un déclencheur rond et un bouton pour changer de caméra.
- [Lu] Le site décrit trois étapes : « Take one photo », « Watch it get painted », « Keep the page ». L'animation montre d'abord un croquis au crayon, puis la gouache.
- [Lu] **Un seul souvenir par jour.** Si on refait la page du jour, l'app demande une confirmation avant de remplacer l'ancienne (Support).
- [Lu] Si la photo échoue au contrôle de sécurité, le message est « This one can't be painted » et l'essai n'est pas décompté.
- [Lu] On peut capturer depuis l'écran verrouillé (Lock Screen camera).

### 1.3 De la photo à l'illustration

- [Observé] Les captures 1 à 8 montrent le résultat : le **sujet principal est détouré** et peint à la gouache ou à l'aquarelle sur un fond blanc, sans décor. Un chien sans la plage, une tasse et un croissant sans la table du café. Le style ressemble à un autocollant peint.
- [Lu] Il n'y a **qu'un seul style**. Le site promet seulement que l'app ne peint « jamais deux fois le même jour ». On ne choisit aucun style.
- [Lu] Le traitement se fait **dans le cloud, pas sur l'iPhone**. La politique de confidentialité indique qu'une copie réduite de la photo est envoyée au « painting service » de Littly, qui la transmet à « un partenaire tiers de génération d'images par IA », **sans le nommer**. Un second partenaire, lui aussi sans nom, produit une description et des mots-clés pour la recherche.
- [Lu] **Il y a une nuance entre le marketing et la politique de confidentialité.** La capture n° 6 et la fiche disent « Ta photo est peinte, jamais stockée ». La politique précise que les partenaires peuvent garder une copie « no longer than 30 days » (jusqu'à 30 jours) pour détecter les abus.
- [Lu] Touche la page pour voir la photo d'origine « au dos ».
- [Supposé] Le modèle est probablement un modèle d'édition d'image du marché (de la famille Gemini, GPT Image ou FLUX), guidé par une consigne fixe. Rien ne permet de le confirmer.

### 1.4 Naviguer dans le temps

- [Observé] Capture n° 2, écran d'accueil : la page du jour est suspendue à un fil par deux pinces en bois. En dessous se trouvent une frise de la semaine (L M M J V S D) et un petit personnage qui regarde la page. En bas, on lit « 59 petites choses » et « **3 jours d'affilée** ».
- [Observé] Capture n° 5 : un sélecteur **Semaine / Mois / Année**. La vue Mois affiche les jours en grille de calendrier, et chaque rangée est un fil où pendent des vignettes. On voit aussi un filtre « Cornées », probablement les favoris en « coin corné », et un bouton de partage par mois.
- [Lu] Vue Année : « Every square is a day » (chaque case est un jour). On y crée aussi des affiches du mois et de l'année.
- [Lu] « Il y a un an, jour pour jour » : la page d'il y a un an est « plantée dans ton jardin » (fiche FR) et affichée à côté de celle d'aujourd'hui.
- [Observé] Les icônes calendrier, recherche et réglages sont en haut à droite de l'accueil.

### 1.5 Retrouver, modifier, supprimer, exporter, partager

- [Lu] **Recherche** par contenu de la peinture (« café, plage ») ou par le texte écrit.
- [Lu] **Suppression** : menu de la page, puis « Delete page ». La page disparaît de l'iPhone et d'iCloud.
- [Lu] **Modification** : refaire la page du jour la remplace. Rien n'indique qu'on puisse modifier la ligne de texte ou la date d'une ancienne page. [Supposé] Le texte est probablement modifiable, mais ce n'est pas documenté.
- [Lu] **Export** : Réglages, puis « Save all pages », enregistre dans l'app Fichiers les peintures, les photos d'origine et un tableur des dates et des lignes. **Aucune fonction d'import ou de restauration depuis cet export n'est documentée.**
- [Observé] **Partage** (capture n° 7) : quatre formats, « Page », « Story », « Avant, après » et « Peinture », avec les boutons Enregistrer et Partager.

### 1.6 Rappels, widgets, sauvegarde, synchronisation

- [Lu] Rappel : « un seul rappel doux, et seulement les jours sans page ». L'heure se règle, et le rappel est programmé localement par iOS.
- [Lu] Widgets : la page du jour (petit format), « cette semaine » (format moyen) et un compteur sur l'écran verrouillé.
- [Lu] La synchronisation iCloud est facultative (« Keep pages in iCloud »). Pour changer d'iPhone, il faut iCloud, une sauvegarde chiffrée ou le Démarrage rapide.
- [Lu] Pas de compte, ni e-mail ni mot de passe. Pas de publicité.
- [Lu] Des statistiques d'usage partent vers un partenaire d'analyse **non nommé** : identifiant d'appareil aléatoire, nombre de pages, statut Pro, modèle de l'appareil, ville approximative déduite de l'adresse IP, etc. Aucune durée de conservation n'est précisée. Ces données correspondent aux étiquettes App Store « Identifiants liés à vous ».

### 1.7 Gratuit ou payant

- [Lu] La **première page est gratuite** ; chaque page suivante demande Pro. Sans Pro, on peut toujours consulter, chercher, partager et enregistrer les pages existantes, mais on ne peut plus en peindre de nouvelles. La fiche FR range aussi les affiches, les widgets et les rappels dans Pro.
- [Lu] Les conditions évoquent un essai gratuit « peut-être un jour ». Il n'y en a donc aucun aujourd'hui.

### 1.8 Identité visuelle

[Observé] sur les captures, sauf mention contraire :

- **Matière** : papier blanc cassé, fines ombres portées sous les cartes, fil de chanvre et **pinces à linge en bois**, herbe en bas d'écran.
- **Personnages** : un **moineau** posé sur le fil et un **enfant en chemise jaune** vu de dos, qui regarde les pages.
- **Typographies** : un titre à empattements doux, élégant et de style éditorial (« Un jour, une peinture. »). Les dates et les légendes sont **manuscrites**, avec la date du jour en rouge. Les pages sont numérotées comme une collection (« N° 57 ») [Lu : le site parle d'une « handwriting typeface » propre à la marque].
- **Couleurs** : beaucoup de blanc, du noir pour l'interface (boutons pilules noirs), un rouge-orangé pour l'accent (icône oiseau rouge, date), et les couleurs viennent surtout des peintures.
- **Ton** : tutoiement, phrases courtes, refus explicite de la culpabilité (« pas de culpabilité si tu sautes un jour »).
- [Observé] **Une contradiction** : la fiche promet « pas de culpabilité », mais l'accueil affiche « 3 jours d'affilée », un compteur de série.

---

## 2. Ce que veulent les utilisateurs (applications voisines)

### 2.1 Méthode

Comme Littly n'a aucun avis, j'ai récupéré les **avis App Store publics** (flux RSS d'Apple, les 500 plus récents au maximum par pays) d'applications proches, aux **États-Unis, au Royaume-Uni et en France**. J'ai obtenu **8 089 avis**, dont environ 1 400 négatifs (1 ou 2 étoiles), et je les ai classés par thème au moyen de mots-clés.

**Limites :**

- Le flux d'Apple ne remonte que jusqu'à 500 avis par pays. Pour les grosses apps, la période couverte va de 2016 à décembre 2026.
- Le classement par mots-clés est approximatif.
- La France est peu représentée.
- **Je n'ai trouvé aucune discussion Reddit exploitable** : mes recherches web n'en ont fait remonter aucune. Je n'en tire donc aucune conclusion.

| App | Note moyenne (nb) | Avis analysés | Type |
|---|---|---|---|
| [Day One](https://apps.apple.com/us/app/id1044867788) | 4,83 (119 000) | 1 358 (285 négatifs) | journal complet |
| [Journal d'Apple](https://apps.apple.com/us/app/id6447391597) | 4,77 (351 000) | 1 500 (131 négatifs) | journal gratuit d'Apple |
| [1 Second Everyday](https://apps.apple.com/us/app/id587823548) | 4,79 (48 500) | 1 131 (384 négatifs) | une vidéo par jour |
| [Collect](https://apps.apple.com/us/app/id580393108) | 4,64 (1 562) | 681 (136 négatifs) | **une photo par jour** |
| [Momento](https://apps.apple.com/us/app/id980592846) | 4,11 (879) | 692 (211 négatifs) | journal photo et réseaux sociaux |
| [Journey](https://apps.apple.com/us/app/id1300202543) | 4,64 (5 073) | 892 (159 négatifs) | journal multiplateforme |
| [minutiae](https://apps.apple.com/us/app/id1192323032) | 4,68 (9 981) | 639 (100 négatifs) | une photo par jour, à heure aléatoire |
| [Birdy](https://apps.apple.com/us/app/id1537856610) | 4,92 (8 152) | 790 (12 négatifs) | journal photo et vidéo |
| [triday](https://apps.apple.com/us/app/id6777211278) (même développeur que Littly) | 4,65 (192) | 27 | journal en 3 lignes |
| [DOOD – Doodle Photo Journal](https://apps.apple.com/us/app/id6807305133) | 4,95 (21) | 6 | **photo transformée en dessin par IA** : le concurrent le plus direct |

### 2.2 Problèmes récurrents (plusieurs apps, plusieurs témoignages)

**1. La perte de souvenirs est le premier traumatisme.** Les avis négatifs qui parlent de perte, de disparition ou d'effacement se comptent ainsi : Day One 57, 1SE 81, Momento 61, Journey 43, Collect 31, Journal d'Apple 27. Exemples :

- *Day One*, US, 18/08/2026, 1★ : « J'ai perdu 2 mois entiers d'entrées… exportez vite votre journal. »
- *Journey*, US, 21/03/2025, 1★ : « 5 ans d'entrées perdus », sans réponse humaine du support.
- *Collect*, US, 17/08/2026 et 20/08/2026, 1★ : après une mise à jour, « j'ai perdu tout juillet 2026 », « plus de 60 % de mes photos ».
- *Collect*, GB, 16/01/2023, 1★ : « J'avais sauvegardé sur iCloud mais je n'arrive pas à accéder aux données de l'app dans la sauvegarde. » Une sauvegarde iCloud de l'iPhone ne permet pas de récupérer facilement les données d'une seule app.
- *1SE*, US, 23/03/2026, 1★ : un an de photos de son appareil dentaire supprimé.

→ **Conclusion solide** : l'export doit être complet, ouvert et lisible sans l'app, la restauration doit être testée et l'utilisateur doit savoir où sont ses données.

**2. L'export est difficile ou incomplet.**

- *Journal d'Apple*, US, 03/12/2026, 1★ : « Je n'arrive toujours pas à télécharger mes entrées pour changer d'app. »
- *Journal d'Apple*, GB, 23/10/2026 : l'export par date « tourne à l'infini ».
- *Collect*, US, 17/05/2023 : « je ne trouve plus où vont les sauvegardes ».

**3. Les abonnements déplaisent, surtout quand une fonction déjà acquise devient payante.** Le thème prix et abonnement revient 94 fois chez Day One, 103 chez 1SE, 71 chez Momento et 67 chez Journey. Exemples :

- *Day One*, GB, 20/11/2026 : « fatigué de payer et de ne rien posséder ».
- *Day One*, US, 19/08/2026 : un écran de paiement empêche l'accès aux anciennes entrées.
- *Momento*, US, 02/01/2025 : « Si c'était un achat unique, je paierais volontiers… ce n'est pas Netflix. »
- *triday*, US, juillet à décembre 2026 : 4 avis sur 27 se plaignent que des fonctions basiques soient payantes (mode sombre, police lisible, dessin du jour).

**4. L'app devient lourde, sociale ou envahie par l'IA.**

- *1SE*, US, 16/03/2026 et 27/12/2025 : un fil avec publicités et visages d'inconnus a été ajouté, « l'app a perdu son sens ».
- *Day One*, GB, 09/11/2026 : « l'app a perdu la joie de la simplicité ».
- *Day One*, US, 08/09/2026 : « De l'IA dans une app de journal ? »

→ C'est cohérent avec ton envie de « ne pas surcharger ».

**5. On adore revoir ses propres souvenirs passés.** Trois avis de 1SE, datés du 02/12, du 04/12 et du 05/12/2026, protestent parce que la fonction « Rewind » mélange désormais toute la pellicule au lieu des seuls souvenirs choisis : « Les souvenirs avaient déjà été choisis, c'est tout l'intérêt. » Chez Collect, un avis US du 02/10/2026 dit : « Revoir un mois de photos me rappelle où j'étais, ce que je faisais. »

→ Le « il y a un an » doit montrer **uniquement les souvenirs choisis**.

**6. Les rappels doivent rester prévisibles et non intrusifs.** Chez minutiae, 37 avis négatifs portent sur la notification aléatoire, qui arrive pendant le sommeil ou aux toilettes. Par exemple : US, 14/10/2026 ; 18/08/2026 ; 01/08/2026.

### 2.3 Demandes isolées (un seul témoignage, à ne pas généraliser)

- DOOD, US, 01/11/2026 : pouvoir faire **plusieurs dessins par jour** et avoir un **rappel**. Un autre avis DOOD, du 26/11/2026, demande aussi « plus de 5 par jour ». Cela fait 2 avis sur 6.
- triday : **lisibilité des polices manuscrites**. Cinq avis la mentionnent (10/07, 11/07, 11/08, 25/09 et 08/10/2026). C'est un signal faible mais concordant.
- Journal d'Apple, GB, 20/09/2026 : tags, dossiers, impression.
- Collect, US, 05/12/2026, 5★ : exporter pour **imprimer un scrapbook papier**. Chez Momento, plusieurs avis parlent de livres imprimés.

### 2.4 Ce qui plaît vraiment (avis positifs)

- **La simplicité et la rapidité** : triday, 16/06/2026, « trois lignes, pas besoin de trop réfléchir » ; DOOD, 19/10/2026, « so incredibly cute and simple ».
- **Le côté mignon des illustrations** : DOOD, 26/11, 01/11, 13/10/2026, « immédiatement obsédée », « les doodles sont tellement mignons ».
- **Le calendrier qui se remplit** : DOOD, 19/10/2026, « collectionner les souvenirs sur le calendrier ».
- **L'absence de pression quand on saute un jour** : triday, 24/06/2026.
- **L'usage pour suivre un bébé ou des enfants** : DOOD, 13/10/2026 ; Collect, 05/12/2026 ; Collect, GB, 16/01/2023.

---

## 3. Notre version

### 3.1 Ce qu'il faut garder de l'esprit de Littly

| À garder | Pourquoi |
|---|---|
| **Un geste qui prend moins de 10 secondes** : une photo et une ligne facultative | C'est ce que les avis de triday et DOOD saluent le plus |
| **L'illustration qui donne envie de collectionner** | Les avis de DOOD montrent un attachement fort au rendu mignon |
| **Une vue d'ensemble qui se remplit** (semaine, mois, année) | C'est le plaisir de « collectionner » ; Collect et DOOD sont aimés pour ça |
| **« Il y a un an »** | C'est le cœur émotionnel de la redécouverte (voir 1SE, déc. 2026) |
| **Ni fil, ni likes, ni public** | Les avis de 1SE fuient l'app quand un fil social y entre |
| **Un ton doux, sans culpabilité** | La promesse est juste, même si Littly la contredit avec son compteur de série |

### 3.2 Ce qu'il faut améliorer

| Amélioration | Besoin ou problème relié |
|---|---|
| **Export complet et restauration en un geste** : un fichier `.zip` avec les photos d'origine, les illustrations, les textes (JSON et CSV) et une page HTML lisible sans l'app. On le restaure en l'important sur n'importe quel appareil | Pertes chez Day One, 1SE, Collect et Journey ; export bloqué chez le Journal d'Apple ; Littly n'a pas d'import documenté |
| **Un indicateur « dernière sauvegarde : il y a X jours »** et un rappel discret de sauvegarde | Les utilisateurs découvrent l'absence de sauvegarde trop tard (Collect, 2023) |
| **Une transparence totale** : un écran qui dit en une phrase ce qui reste sur l'iPhone et ce qui part chez quel service, nommé | Littly ne nomme pas ses partenaires IA, qui conservent les photos jusqu'à 30 jours |
| **Une illustration jamais obligatoire** : si le service est indisponible ou hors connexion, le souvenir est enregistré tout de suite avec un rendu local, et on peut le « repeindre » plus tard | Chez Littly, pas de connexion veut dire pas de page [Supposé] ; une panne a été signalée chez DOOD (26/10/2026) |
| **Plusieurs souvenirs possibles par jour**, avec un souvenir « du jour » mis en avant | Demandes DOOD (2 avis) ; chez Littly, refaire la page remplace l'ancienne |
| **Pas de compteur de série** | Cohérence avec la promesse « sans culpabilité » |
| **Une typographie lisible pour le texte**, l'écriture manuscrite servant seulement à la décoration | Plaintes de lisibilité chez triday |
| **Un rappel à heure fixe, seulement les jours sans souvenir** | Problème de minutiae ; Littly le fait bien, on le garde |
| **Modifier le texte, la date et le style d'un ancien souvenir** | Non documenté chez Littly |
| **Pas de paywall pour toi** : c'est ton app personnelle | Colère contre les abonnements ; Littly est payant dès la 2ᵉ page |

### 3.3 Mes idées originales (propositions, pas besoins prouvés)

1. **Le concept du timbre et du cachet de la poste.** Chaque souvenir devient un **timbre illustré**, aux bords dentelés. La date est le **cachet** apposé dessus. Les mois forment des **planches de timbres** et l'année un **album de collectionneur**. Le timbre porte naturellement une date, un lieu et une petite valeur symbolique.
2. **La « Poste restante »** : un souvenir d'il y a un an arrive comme une **lettre** à ouvrir le jour anniversaire, avec une animation d'enveloppe.
3. **Le « mot du jour »** à la place d'un titre : une ligne facultative, affichée en petit sous le timbre.
4. **Une couleur du mois** extraite automatiquement des photos, pour teinter la page du mois.
5. **Un livret à imprimer** : générer un PDF d'un mois ou d'une année au format A5, pour un vrai carnet papier. Version 2, pour répondre aux souhaits de scrapbook (Collect, Momento).
6. **Des « Petites boîtes »** : regrouper des souvenirs par thème (le chien, les cafés) par simple étiquette, sans arborescence compliquée. Version 2.

### 3.4 Priorités

**Version 1 :**

- Ajout d'un souvenir : appareil photo ou photothèque, une ligne facultative, l'illustration, l'enregistrement.
- Illustration par IA (un style principal et un ou deux styles de secours), plus un rendu local sans IA.
- Vues Aujourd'hui, Mois (planche de timbres) et Année (album).
- Fiche d'un souvenir : retourner pour voir la photo, modifier le texte, la date ou le style, repeindre, supprimer.
- « Il y a un an » (Poste restante).
- Recherche dans les textes.
- Partage d'un timbre en image.
- **Export complet en `.zip` et import pour restaurer**, avec l'indicateur de dernière sauvegarde.
- Écran « Où sont mes souvenirs ? ».
- Installable sur l'écran d'accueil de l'iPhone, en plein écran, utilisable hors connexion.

**Plus tard :**

- Rappel quotidien par notification push (possible en web, mais demande un petit serveur ; voir 3.5).
- Synchronisation automatique entre appareils, chiffrée.
- Affiches du mois et de l'année, livret PDF à imprimer.
- Étiquettes et boîtes, couleur du mois, recherche dans le contenu des images.
- Widgets et capture depuis l'écran verrouillé (seulement en version native ; voir 3.5).

### 3.5 Technique, coûts et limites

#### a) Créer l'illustration : options vérifiées

| Option | Coût réel | Limites | Ce qui sort de l'iPhone |
|---|---|---|---|
| **Cloudflare Workers AI, FLUX.2 [klein]** (édition d'image à partir de la photo) | **Gratuit jusqu'à 10 000 « neurons » par jour** (remis à zéro à minuit UTC). Le modèle 9B coûte 1 363,64 neurons pour une image de 1024×1024, plus 181,82 par mégapixel de photo envoyée, soit environ 1 545 neurons (**environ 0,017 $**). Cela fait **environ 6 illustrations gratuites par jour**. Le modèle 4B, facturé à la tuile de 512 px, coûterait environ 10 fois moins : à confirmer par un essai. Au-delà, il faut l'offre Workers Paid (5 $ par mois) et 0,011 $ par 1 000 neurons | Connexion obligatoire. Rendu à régler par la consigne. Conditions de licence de BFL à relire. **Tu as déjà un compte Cloudflare** : ton app Wizbo y est hébergée | La photo, réduite, passe par Cloudflare. La fiche du modèle indique **« Zero data retention : Yes »** (aucune conservation) |
| Google Gemini « Nano Banana 2 Lite » | **0,0336 $ par image** en 1K, **pas d'offre gratuite** pour les images | Payant dès la 1ʳᵉ image, clé API à protéger derrière un serveur | La photo va chez Google |
| Google « Nano Banana 2 » | 0,067 $ par image en 1K | idem | idem |
| OpenAI GPT Image | Prix officiel **non vérifié** : la page de tarifs consultée ne l'affichait pas. Les sources tierces donnent environ 0,03 à 0,06 $ par retouche | idem | La photo va chez OpenAI |
| Apple Image Playground (sur l'iPhone) | Gratuit, rien ne sort de l'iPhone | **App native uniquement**, iPhone compatible Apple Intelligence. L'API automatique `ImageCreator` est **dépréciée et ne fonctionnera plus sous iOS 27** (WWDC26). Il ne reste qu'une feuille interactive, avec des styles imposés (animation, illustration, croquis) | Rien |
| **Rendu local sans IA** (filtres codés dans l'app : aquarelle, crayon, tons pastel, papier) | **0 €**, instantané, hors connexion | Moins « magique » qu'une vraie peinture : c'est un filtre artistique, pas une réinterprétation | Rien |

**Ma recommandation :**

- L'illustration principale passe par **Cloudflare FLUX.2 klein**, appelé depuis un petit serveur gratuit. Ta clé n'est donc jamais dans l'app. Coût : **0 € pour un usage personnel** (1 à 3 souvenirs par jour, largement sous le quota).
- Le **rendu local** sert de secours et d'option « 100 % privé ».
- On fait un essai réel des deux modèles (4B et 9B) au début du développement, pour vérifier le rendu et la consommation.

#### b) Le choix de la plateforme

| | **Web app installable (PWA)** | **App native iOS (Swift)** | **React Native / Expo ou Capacitor** |
|---|---|---|---|
| Tester sur ton iPhone | **Immédiat** : un lien, puis « Partager > Sur l'écran d'accueil » | Il faut un **Mac avec Xcode**. Sans compte développeur, l'app expire au bout de 7 jours | Expo Go pour tester. Pour une vraie installation, compte développeur et build dans le cloud |
| Coût | **0 €** (hébergement Cloudflare, comme Wizbo) | **99 € par an** (Apple Developer) et un Mac | 99 € par an pour l'installer durablement (ou TestFlight) |
| Appareil photo et photothèque | Oui | Oui | Oui |
| Hors connexion | Oui (service worker) | Oui | Oui |
| Stockage des photos | Sur l'iPhone, dans le stockage de Safari (IndexedDB). Une app ajoutée à l'écran d'accueil n'est pas soumise à l'effacement automatique de Safari, mais elle **n'est pas incluse de façon fiable dans iCloud**. **D'où l'export, qui est indispensable** | Fichiers de l'app et iCloud (CloudKit) | Comme le natif |
| Rappels | Notifications web possibles depuis iOS 16.4, mais un petit serveur doit les envoyer | Locales, simples | Locales |
| Widgets, écran verrouillé | **Impossible** | Oui | Avec du code natif en plus |
| Synchronisation | À construire (Supabase ou Cloudflare R2, chiffrée) | iCloud, quasi gratuit | À construire ou CloudKit |
| Développement depuis ici | **Oui, entièrement** | Non : je ne peux pas compiler ni signer une app iOS sur ce serveur Linux | En partie |

**Ma recommandation : une PWA pour la version 1.**

- C'est **la seule option que tu peux tester tout de suite sur ton iPhone, gratuitement**, et que je peux construire et mettre en ligne entièrement depuis ici, comme Wizbo.
- On écrit le code pour qu'il puisse plus tard être emballé dans **Capacitor** (app native), si tu veux les widgets et iCloud. Il faudra alors un compte Apple Developer.
- **Limites à accepter en V1** : pas de widget, pas de capture depuis l'écran verrouillé, pas de synchronisation automatique. La sécurité des souvenirs repose sur **l'export `.zip`**, que tu peux enregistrer dans iCloud Drive depuis l'app Fichiers, et sur l'**import** pour restaurer.

#### c) Où vont tes souvenirs (version recommandée)

- **Sur ton iPhone** : les photos d'origine, les illustrations, les textes et les dates.
- **Chez Cloudflare (Workers AI)**, uniquement au moment de peindre : une copie réduite de la photo. Rien n'est conservé, d'après la fiche du modèle. Le petit serveur ne garde rien non plus.
- **Nulle part ailleurs** : pas de compte, pas de statistiques.
- **Sauvegarde** : le fichier `.zip` que tu exportes, où tu veux (iCloud Drive, ordinateur, Google Drive).

---

## 4. Proposition de conception

### 4.1 Concept et noms

**Concept** : *une collection de timbres de ta vie.* Chaque jour, une photo devient un petit timbre peint, oblitéré à la date du jour. Au fil des mois, tu remplis ton album. Un an plus tard, la poste te renvoie le souvenir.

Idées de noms :

1. **Cachet** : le cachet de la poste, qui porte la date, et « avoir du cachet », c'est-à-dire du charme. Court, français, mémorisable.
2. **Poste restante** : poétique, les souvenirs qui t'attendent.
3. **Timbrée** : joueur et affectueux (« un peu timbrée »).
4. **Petites postes**
5. **Miettes** : les petits morceaux de journée.

### 4.2 Écrans principaux

1. **Aujourd'hui** : le timbre du jour, grand, ou un emplacement vide en pointillés avec « + ». En dessous, la bande de la semaine (7 petits timbres). Si c'est un anniversaire, une enveloppe « Poste restante ».
2. **Ajouter** :
   1. Choisir l'appareil photo ou la photothèque.
   2. Recadrer en carré.
   3. Écrire une ligne, facultative.
   4. Choisir un style (Gouache par défaut, ou Crayon de couleur, ou Original).
   5. « Oblitérer » : le tampon se pose et le timbre est enregistré immédiatement. L'illustration IA se peint en arrière-plan, avec une animation douce. Si elle échoue, le rendu local reste en place et un bouton « Repeindre » apparaît.
3. **Album** : bascule Mois / Année. Le Mois est une planche de timbres en calendrier. L'Année montre 12 mini-planches ; on pince pour zoomer.
4. **Fiche souvenir** : le timbre en grand. On touche pour le retourner et voir la photo d'origine au dos. Actions : modifier, repeindre, partager, supprimer (avec confirmation).
5. **Recherche** : par texte et par mois.
6. **Réglages et « Mes souvenirs »** : export, import, date de dernière sauvegarde, explication de la confidentialité, style par défaut.

### 4.3 Univers visuel (original, distinct de Littly)

| | Littly | Notre proposition |
|---|---|---|
| Métaphore | Fil à linge, pinces, jardin | **Timbres, cachets, album de philatéliste, enveloppes** |
| Fond | Blanc pur | **Papier crème légèrement texturé** (#F6F1E7), avec les pages de l'album en vert sauge très pâle |
| Accent | Rouge-orangé et noir | **Bleu encre de cachet** (#2F4A7A) et **rouge sceau de cire** (#B5483B) en touches rares |
| Typographie | Empattements et police manuscrite | **Titres en Fraunces** (douce, ronde). **Texte en Atkinson Hyperlegible ou Inter**, très lisible. **Dates sous forme de cachet circulaire** en petites capitales |
| Illustrations | Sujet détouré à la gouache | La **scène entière** peinte dans le cadre dentelé du timbre, en **gouache aux couleurs mates** et **pastel crayonné** |
| Personnages | Moineau, enfant | Aucun personnage : on laisse la place aux souvenirs |
| Animations | Croquis puis peinture | **Tampon qui s'abat** (léger rebond et vibration), timbre qui se décolle et se retourne, enveloppe qui s'ouvre |

### 4.4 Fonctions de la version 1

Ce sont les fonctions listées en 3.4 (Version 1). Je n'ajoute rien d'autre.

### 4.5 Solution technique recommandée

- **PWA** en HTML, CSS et JavaScript, **sans étape de compilation**, comme Wizbo.
- Stockage local dans IndexedDB.
- Un **Worker Cloudflare** sert l'app et appelle Workers AI pour l'illustration.
- Déployée sur une adresse `*.workers.dev`. Tu l'ouvres dans Safari, puis « Sur l'écran d'accueil ».
- Le code est rangé dans un **dossier séparé**, pour ne pas toucher à Wizbo.
- **Coût : 0 €.**

### 4.6 Questions avant de commencer

1. Quel nom préfères-tu, et l'univers « timbres » te plaît-il, ou veux-tu une autre piste ?
2. Acceptes-tu que la photo, réduite, passe par Cloudflare au moment de l'illustration ? Ou préfères-tu une V1 100 % locale, avec filtres seulement ?
3. Es-tu d'accord pour une PWA en V1, sans widgets ? As-tu un Mac ou un compte Apple Developer, pour une éventuelle version native plus tard ?
4. Faut-il un seul souvenir par jour, comme Littly, ou plusieurs, avec un souvenir mis en avant ?
