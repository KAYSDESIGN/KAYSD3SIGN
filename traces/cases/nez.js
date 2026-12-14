/* =====================================================================
   TRACES — Dossier 05 : « Le nez »
   Toutes les personnes, maisons de parfum, lieux et messages sont fictifs.
   ===================================================================== */
(function () {
  var P = function (n) { return 'nez/' + n; };
  window.TRACES_CASES = window.TRACES_CASES || [];
  window.TRACES_CASES.push({
    id: 'nez',
    number: '05',
    title: 'Le nez',
    pitch: "À Grasse, la formule du parfum le plus attendu de l'année se retrouve chez un concurrent milanais. L'apprentie qui l'a créé est renvoyée pour espionnage. Son frère te confie son téléphone.",
    owner: 'Lina',
    today: { label: 'lundi 16 novembre', short: 'Lun. 16 nov.', iso: '2026-11-16' },
    battery: 48,
    pin: '0312',
    wallpaperImg: P('wall'),
    widgets: { next: { t: 'Avocate — Me Bonnefoy', h: '17:00' }, weather: { city: 'Grasse', t: '14°', sky: 'Ensoleillé', range: 'Max. 17° Min. 8°' } },
    people: {
      'Karim': 'people/karim', 'Armand Béraud': 'people/armand', 'Victor Clairval': 'people/victor',
      'Giulia Conti': 'people/giulia', 'Lina Haddad': 'people/lina', 'lina.nez': 'people/lina',
      'victor.clairval': 'people/victor', 'armand.beraud': 'people/armand'
    },

    intro: {
      from: 'Karim', color: '#3d7bff',
      lines: [
        "Salut. Moi c'est Karim, le frère de Lina.",
        "Lina est apprentie parfumeuse chez Clairval, à Grasse. Le mois dernier, elle a composé « Nuit Blanche », le grand lancement de Noël de la maison.",
        "Jeudi, la maison Orsini, à Milan, a sorti « Neige Noire ». Même formule, à la molécule près.",
        "Vendredi, Victor Clairval, le patron, l'a renvoyée devant tout le labo. Il dit qu'elle a vendu la formule à Orsini, et il a une photo d'elle au restaurant avec une RH d'Orsini.",
        "Lina est chez l'avocate jusqu'à ce soir. Elle m'a laissé son téléphone : « Tout est dedans. Prouve que ce n'est pas moi. »",
        "Le code, c'est 0312, son anniversaire."
      ]
    },

    clues: {
      renvoi: { title: "Renvoyée pour espionnage", text: "Victor Clairval accuse Lina d'avoir transmis la formule de Nuit Blanche à Orsini. Sa preuve : un dîner avec Giulia Conti, RH d'Orsini, à Nice, le 7 novembre.", src: 'Mail · Victor Clairval' },
      neige_noire: { title: "Neige Noire = Nuit Blanche", text: "Lancé à Milan le 12 novembre, Neige Noire a exactement la même formule que Nuit Blanche, d'après l'analyse demandée par Armand.", src: 'Messages · Armand' },
      createur: { title: "Essai n° 47 : c'est Lina", text: "Le cahier de labo de Lina : l'essai n° 47, validé le 28 octobre, devient Nuit Blanche. C'est sa création.", src: 'Photos · cahier' },
      premier_parfum: { title: "Son premier parfum signé", text: "Armand avait promis à Lina que son nom figurerait sur la fiche de Nuit Blanche : son premier parfum signé. Elle n'avait aucun intérêt à le faire fuiter.", src: 'Messages · Armand' },
      victor_demande: { title: "Victor demande la formule", text: "Le 30 octobre, Victor demande à Lina de déposer la formule complète v47 sur Nuage, « pour le dossier distributeurs de Milan ».", src: 'Messages · Victor' },
      offre: { title: "Une offre d'emploi refusée", text: "Giulia Conti a invité Lina à dîner pour lui proposer un poste chez Orsini. Le lendemain, Lina refuse par écrit : « Je reste chez Clairval. »", src: 'Messages · Giulia Conti' },
      giulia_avant: { title: "La formule est arrivée avant le dîner", text: "Giulia écrit que la formule était chez Orsini « depuis le 2 novembre, par un lien », cinq jours avant leur dîner.", src: 'Messages · Giulia Conti' },
      lien_cree: { title: "Un lien public créé par Victor", text: "Le 30 octobre à 19 h 48, victor.clairval crée un lien public vers NB_formule_v47.pdf.", src: 'Nuage · liens' },
      lien_milan: { title: "Ouvert depuis Milan", text: "Le lien est ouvert le lundi 2 novembre à 14 h 22, depuis Milan (Italie).", src: 'Nuage · activité' },
      lien_supprime: { title: "Lien supprimé le lendemain", text: "Le 3 novembre à 8 h 10, victor.clairval supprime le lien public.", src: 'Nuage · activité' },
      acces: { title: "Trois personnes seulement", text: "Seuls Armand, Lina et Victor ont accès au dossier « Nuit Blanche » sur Nuage.", src: 'Nuage · fichiers' },
      victor_milan: { title: "Victor à Milan le 2 novembre", text: "Le 2 novembre à 13 h 50, Victor publie une photo de la galerie Vittorio-Emanuele, à Milan : « Rendez-vous prometteurs. »", src: 'Lueur · victor.clairval' },
      salon: { title: "Le salon de Milan", text: "Dans l'agenda de l'équipe : « Victor à Milan — salon Essenza » du 1er au 3 novembre.", src: 'Agenda' },
      lina_grasse: { title: "Lina était au labo", text: "Le 2 novembre, Lina est au labo de Grasse de 8 h 52 à 18 h 40. Elle n'a pas quitté la ville.", src: 'Plans · historique' },
      rachat: { title: "Orsini veut racheter une maison grassoise", text: "La presse spécialisée révèle qu'Orsini négocie le rachat d'une « maison grassoise familiale » d'ici la fin de l'année.", src: 'Mail · Parfums Hebdo' },
      entendu: { title: "« Ils baisseront le prix »", text: "Armand a entendu Victor au téléphone : « Avec Neige Noire, la maison perd la moitié de sa valeur. Ils baisseront le prix, et je garde la direction. »", src: 'Téléphone · messagerie' },
      victor_presente: { title: "« C'est moi qui le présenterai »", text: "Le 29 octobre, Victor annonce à l'équipe qu'il présentera lui-même Nuit Blanche aux distributeurs à Milan, sans Lina.", src: 'Mail · Victor Clairval' },
      diner: { title: "Le dîner du 7 novembre", text: "Photo de Lina au restaurant Le Galet, à Nice : deux verres, son carnet fermé. Rien sur la table ne ressemble à une formule.", src: 'Photos' }
    },

    objectives: [
      { id: 'o_nuage', done: 'nuage', title: "L'espace Nuage du labo", steps: [
        "Nuage demande un code à 6 chiffres. Lina a laissé un pense-bête dans Notes.",
        "Le code, c'est le numéro de l'essai validé suivi de l'année. Le numéro est dans le cahier de labo (Photos).",
        "Essai n° 47, en 2026 : le code est 472026." ] }
    ],

    questions: [
      { q: "Qui a fait fuiter la formule de Nuit Blanche ?", a: 2, options: ["Lina, l'apprentie", "Armand, le maître parfumeur", "Victor Clairval, le patron", "Giulia Conti, d'Orsini"] },
      { q: "Comment la formule est-elle sortie ?", a: 1, options: ["Par mail, depuis la boîte de Lina", "Par un lien public Nuage, ouvert à Milan le 2 novembre", "En photo du cahier de labo", "Sur une clé USB, au dîner de Nice"] },
      { q: "Pourquoi Lina ne peut-elle pas être la source ?", a: 0, options: ["Le 2 novembre, elle était au labo de Grasse toute la journée", "Elle n'avait pas accès à Nuage", "Elle était en congé maladie", "Elle ne connaît pas la formule"] },
      { q: "Que faisait Lina au dîner avec Giulia Conti ?", a: 1, options: ["Elle vendait la formule", "On lui proposait un poste, qu'elle a refusé", "Elle négociait pour Victor", "Elle n'y était pas, la photo est truquée"] },
      { q: "Pourquoi Victor a-t-il fait ça ?", a: 0, options: ["Faire baisser le prix de la maison et garder la direction après le rachat par Orsini", "Se venger d'Armand", "Toucher une prime de lancement", "C'était une erreur de partage"] }
    ],
    ending: {
      title: "La signature de Lina",
      text: [
        "Lina n'a rien vendu. C'est Victor Clairval qui a livré la formule.",
        "Depuis l'été, il négocie en secret la vente de la maison familiale à Orsini. Une maison qui vient de « perdre » son parfum de Noël vaut beaucoup moins cher. Moins cher pour Orsini, et Victor garde la direction de la future filiale française : c'est son prix.",
        "Le 30 octobre, il demande la formule à Lina « pour Milan ». Le soir même, il crée un lien public sur Nuage. Le 2 novembre, à Milan pour le salon Essenza, il le fait ouvrir chez Orsini. Le lendemain, il supprime le lien.",
        "Il lui fallait un coupable. Quand Giulia Conti a invité Lina à dîner pour lui proposer un poste, Victor a eu sa photo. Lina avait pourtant refusé l'offre par écrit le lendemain.",
        "Lundi soir, Me Bonnefoy transmet le journal de Nuage, la publication de Victor à Milan et le message d'Armand au conseil de famille Clairval. La vente à Orsini est suspendue, Victor écarté.",
        "En janvier, Nuit Blanche sort enfin, avec sur la fiche technique une ligne que Lina relit dix fois : « Parfumeuse : Lina Haddad »."
      ],
      letter: { title: "Le message d'Armand à Lina, lundi soir", body: "Lina,\n\nJ'aurais dû parler vendredi, devant tout le labo, au lieu de baisser les yeux. Pardonne au vieil homme que je suis.\n\nTon essai 47 est le plus bel accord que j'aie senti depuis trente ans. Personne ne pourra te prendre ça, ni Victor, ni Milan.\n\nDemain, 8 h, au labo. Ta blouse t'attend.\n\nArmand" }
    },

    events: [
      { on: 'home', delay: 9000, app: 'messages', thread: 'karim', title: 'Karim', text: "Lina : je sors à 17 h. Tu as trouvé ?",
        msg: { from: 'them', t: "C'est Lina, je t'écris du tel de l'avocate. Elle dit qu'il nous faut une preuve matérielle, pas des impressions. Je sors à 17 h. Tu as trouvé quelque chose ?", h: '11:05' } },
      { on: 'unlock:nuage', delay: 3500, app: 'messages', thread: 'giulia', title: 'Giulia Conti', text: "Lina, je n'aurais pas dû vous écrire. Mais…",
        msg: { from: 'them', t: "Lina, je n'aurais pas dû vous écrire. Mais je sais ce qu'on vous reproche, et c'est injuste. La formule était chez nous depuis le 2 novembre, par un lien, cinq jours avant notre dîner. Je ne peux pas en dire plus.", h: '11:40', clue: 'giulia_avant' } }
    ],

    notifications: [
      { app: 'messages', title: 'Armand Béraud', text: "Lina, rappelle-moi. J'ai entendu quelque chose.", time: 'Sam.' },
      { app: 'mail', title: 'Victor Clairval', text: 'Rupture de votre contrat d\'apprentissage', time: 'Ven.' },
      { app: 'lueur', title: 'Lueur', text: 'victor.clairval a été identifié dans une publication', time: 'Ven.' },
      { app: 'nuage', title: 'Nuage', text: 'Votre accès à « Labo Création » expire le 20 novembre', time: 'Ven.' }
    ],

    home: ['messages', 'mail', 'photos', 'agenda', 'plans', 'notes', 'lueur', 'nuage', 'azur', 'meteo', 'reglages'],
    dock: ['phone', 'messages', 'photos', 'carnet'],

    apps: {
      messages: { name: 'Messages', type: 'messages', threads: [
        { id: 'armand', name: 'Armand Béraud', color: '#8a6a3e', unread: 1, preview: "Rappelle-moi. J'ai entendu quelque chose.", when: 'Sam.', msgs: [
          { day: 'Mercredi 28 octobre' },
          { from: 'them', t: "L'essai 47. Lina, c'est lui. Le jasmin, la note de riz, ce fond de bois blanc… Nuit Blanche est née.", h: '17:42' },
          { from: 'them', t: "Ce sera ton premier parfum signé. Ton nom sur la fiche technique, j'y veillerai.", h: '17:44', clue: 'premier_parfum' },
          { from: 'me', t: "Je n'arrive pas à y croire. Merci Armand 🥹", h: '17:50' },
          { day: 'Jeudi 12 novembre' },
          { from: 'them', t: "Orsini vient de sortir « Neige Noire » à Milan. J'ai fait passer un flacon en chromatographie. C'est Nuit Blanche. Exactement. Même le dosage du riz.", h: '16:20', clue: 'neige_noire' },
          { from: 'me', t: "Quoi ?? C'est impossible. Seuls nous trois avions la formule.", h: '16:22' },
          { day: 'Vendredi 13 novembre' },
          { from: 'me', t: "Vous auriez pu dire quelque chose devant tout le monde.", h: '12:30' },
          { from: 'them', t: 'Je sais. Pardon.', h: '21:15' },
          { day: 'Samedi 14 novembre' },
          { from: 'them', t: "Lina, rappelle-moi. J'ai entendu quelque chose. Je t'ai laissé un message.", h: '10:02' }
        ] },
        { id: 'victor', name: 'Victor Clairval', color: '#1d1d1f', preview: 'Parfait. Merci.', when: '30 oct.', msgs: [
          { day: 'Vendredi 30 octobre' },
          { from: 'them', t: "Lina, mettez-moi la formule complète v47 sur Nuage, dossier Nuit Blanche. J'en ai besoin pour le dossier distributeurs de Milan.", h: '18:55', clue: 'victor_demande' },
          { from: 'me', t: "D'accord. Armand est au courant ? D'habitude la formule ne sort pas du labo.", h: '19:01' },
          { from: 'them', t: "Je suis le directeur de cette maison, Lina.", h: '19:02' },
          { from: 'me', t: "C'est déposé : NB_formule_v47.pdf.", h: '19:30' },
          { from: 'them', t: 'Parfait. Merci.', h: '19:31' }
        ] },
        { id: 'giulia', name: 'Giulia Conti', color: '#b3261e', preview: 'Je comprends. Bonne continuation.', when: '8 nov.', msgs: [
          { day: 'Mardi 3 novembre' },
          { from: 'them', t: "Bonjour Lina, je suis Giulia Conti, responsable des talents chez Orsini. On parle beaucoup de vous à Grasse. Seriez-vous libre pour dîner à Nice samedi ? Sans engagement.", h: '10:12' },
          { from: 'me', t: "Bonjour. Je peux venir écouter, mais je suis très bien chez Clairval.", h: '19:40' },
          { day: 'Dimanche 8 novembre' },
          { from: 'me', t: "Merci pour le dîner et pour votre offre. J'ai réfléchi : je reste chez Clairval. Mon premier parfum sort en janvier, je veux être là.", h: '10:30', clue: 'offre' },
          { from: 'them', t: 'Je comprends. Bonne continuation.', h: '11:02' }
        ] },
        { id: 'karim', name: 'Karim', color: '#3d7bff', preview: "T'inquiète, je m'en occupe.", when: '09:30', msgs: [
          { day: 'Vendredi 13 novembre' },
          { from: 'me', t: "Il m'a virée. Devant tout le labo. Il dit que j'ai vendu la formule à Orsini.", h: '11:48' },
          { from: 'them', t: "Quoi ?! J'arrive. Ne signe rien.", h: '11:49' },
          { day: "Aujourd'hui" },
          { from: 'me', t: "Je te laisse mon tel, l'avocate veut qu'on regarde tout. Tout est dedans.", h: '09:28' },
          { from: 'them', t: "T'inquiète, je m'en occupe.", h: '09:30' }
        ] },
        { id: 'labo', name: 'Labo Création', sub: 'Armand, Victor, Sabine, Lina', group: true, color: '#c7a77a', preview: 'Sabine : Réunion annulée.', when: 'Ven.', msgs: [
          { day: 'Lundi 2 novembre' },
          { from: 'Sabine', t: 'Qui a fini le jasmin absolu ?? 😩', h: '09:10' },
          { from: 'me', t: "Moi, pardon, essais de stabilité du 47. J'en recommande ce matin.", h: '09:14' },
          { from: 'Armand Béraud', t: "Victor est à Milan jusqu'à demain. Réunion lancement mercredi.", h: '10:02' },
          { day: 'Vendredi 13 novembre' },
          { from: 'Sabine', t: 'Réunion annulée.', h: '12:05' }
        ] },
        { id: 'maman', name: 'Maman', color: '#c76b98', preview: 'On t\'attend dimanche ma fille.', when: 'Sam.', msgs: [
          { day: 'Samedi 14 novembre' },
          { from: 'them', t: "Karim m'a raconté. Je sais que tu n'as rien fait. On t'attend dimanche ma fille, je fais le couscous.", h: '13:20' },
          { from: 'me', t: 'Merci maman ❤️', h: '13:45' }
        ] }
      ] },

      phone: { name: 'Téléphone', type: 'phone', badge: 2, calls: [
        { name: 'Armand Béraud', missed: true, when: 'Sam.', detail: 'Appel manqué · samedi 10:00 · message vocal' },
        { name: 'Me Bonnefoy', when: 'Sam.', detail: 'Appel entrant · samedi 15:10 · 26 min' },
        { name: 'Karim', out: true, when: 'Ven.', detail: 'Appel sortant · vendredi 11:50 · 14 min' },
        { name: 'Victor Clairval', when: 'Ven.', detail: 'Appel entrant · vendredi 08:30 · 2 min' },
        { name: 'Maman', when: 'Sam.', detail: 'Appel entrant · 40 min' }
      ], voicemail: [
        { from: 'Armand Béraud', when: 'Sam. 10:00', len: '0:38', clue: 'entendu', text: "Lina, c'est Armand. Hier soir, en partant, je suis passé devant le bureau de Victor. Il était au téléphone, en italien puis en français. Il a dit, mot pour mot : « Avec Neige Noire, la maison perd la moitié de sa valeur. Ils baisseront le prix, et je garde la direction. » Je ne sais pas quoi faire de ça. Rappelle-moi." }
      ] },

      mail: { name: 'Mail', type: 'mail', folders: {
        inbox: { name: 'Réception', items: [
          { id: 'v2', from: 'Victor Clairval', subj: "Rupture de votre contrat d'apprentissage", when: 'Ven.', unread: true, clue: 'renvoi', img: 'diner',
            body: "Mademoiselle Haddad,\n\nLa formule de Nuit Blanche a été transmise à la maison Orsini, qui l'a commercialisée le 12 novembre sous le nom « Neige Noire ».\n\nVous avez été vue le **samedi 7 novembre**, au restaurant Le Galet à Nice, en compagnie de **Mme Giulia Conti**, responsable des talents d'Orsini (photo ci-jointe, transmise par un client).\n\nEn conséquence, nous mettons fin à votre contrat d'apprentissage pour faute grave. Votre accès aux locaux et aux espaces numériques sera désactivé le 20 novembre.\n\nVictor Clairval\nDirecteur général, Maison Clairval — Grasse" },
          { id: 'ph', from: 'Parfums Hebdo', subj: 'Orsini prépare un rachat à Grasse', when: 'Jeu.', clue: 'rachat',
            body: "**Exclusif.** Selon nos informations, le groupe milanais Orsini négocie le rachat d'une **maison grassoise familiale** de taille moyenne, pour une signature d'ici la fin de l'année.\n\nLe prix dépendrait fortement du succès des lancements de Noël. La direction actuelle serait maintenue à la tête de la future filiale française.\n\nÀ lire aussi : Neige Noire, le pari hivernal d'Orsini." },
          { id: 'v1', from: 'Victor Clairval', subj: 'Lancement Nuit Blanche — organisation', when: '29 oct.', clue: 'victor_presente',
            body: "Bonjour à tous,\n\nNuit Blanche sera notre lancement de Noël. Je présenterai moi-même le parfum aux distributeurs, à **Milan, lors du salon Essenza (1er-3 novembre)**. **C'est moi qui le présenterai** : inutile que le labo se déplace.\n\nMerci de garder la formule strictement confidentielle.\n\nVictor" },
          { id: 'n1', from: 'Nuage', subj: 'Nouvelle activité sur « Nuit Blanche »', when: '30 oct.', body: "victor.clairval a créé un lien de partage dans le dossier « Nuit Blanche ».\n\nGérer vos notifications depuis l'application Nuage." },
          { id: 'b1', from: 'Me Bonnefoy', subj: 'Rendez-vous lundi 14 h', when: 'Sam.', body: "Bonjour Lina,\n\nJe vous attends lundi à 14 h au cabinet. Apportez tout ce qui peut prouver où vous étiez et qui avait accès à la formule. Il nous faut des faits, datés.\n\nMe Claire Bonnefoy, avocate en droit du travail, Nice" },
          { id: 'g1', from: 'École supérieure du parfum', subj: 'Votre attestation d\'apprentissage', when: '2 nov.', body: "Veuillez trouver votre attestation pour le semestre d'automne. Bon courage pour la suite de votre apprentissage chez Clairval." }
        ] },
        sent: { name: 'Envoyés', items: [
          { id: 's1', from: 'À : Victor Clairval', subj: 'Re : Rupture de votre contrat', when: 'Ven.', body: "Monsieur,\n\nJe n'ai jamais transmis la formule à personne. J'ai dîné avec Mme Conti, qui m'a proposé un poste. Je l'ai refusé par écrit le lendemain.\n\nJe conteste ce licenciement.\n\nLina Haddad" }
        ] },
        trash: { name: 'Corbeille', items: [
          { id: 't1', from: 'Orsini Careers', subj: 'Votre candidature spontanée', when: '4 nov.', body: "Nous avons bien reçu les informations transmises par Mme Conti. Nous reviendrons vers vous rapidement." }
        ] }
      } },

      photos: { name: 'Photos', type: 'photos', items: [
        { id: 'bottles', art: P('bottles'), title: 'Les deux flacons', date: 'Jeudi 12 nov. · 16:25', place: 'Envoyée par Armand', note: "À gauche, le prototype de Nuit Blanche. À droite, Neige Noire, acheté à Milan." },
        { id: 'diner', art: P('dinner'), title: 'Le Galet', date: 'Samedi 7 nov. · 21:10', place: 'Nice', clue: 'diner', note: "Dîner avec Giulia Conti. Deux verres de blanc, mon carnet fermé." },
        { id: 'notebook', art: P('notebook'), title: 'Cahier de labo', date: 'Mercredi 28 oct. · 17:38', place: 'Maison Clairval, Grasse', clue: 'createur', note: "Essai n° 47 — validé. Signé L. H. et A. B." },
        { id: 'blotters', art: P('blotters'), title: 'Touches', date: 'Lundi 26 oct. · 11:02', place: 'Maison Clairval, Grasse' },
        { id: 'lab', art: P('lab'), title: "L'orgue", date: 'Lundi 26 oct. · 09:15', place: 'Maison Clairval, Grasse' },
        { id: 'jasmine', art: P('jasmine'), title: 'Cueillette', date: 'Mercredi 15 juil. · 06:40', place: 'Champs de jasmin, Pégomas' },
        { id: 'grasse', art: P('grasse'), title: 'Grasse', date: 'Dimanche 10 mai · 17:20', place: 'Vieille ville, Grasse' }
      ] },

      agenda: { name: 'Agenda', type: 'agenda', start: '2026-11', months: ['2026-10', '2026-11', '2026-12'], events: [
        { d: '2026-10-28', h: '17:00', t: 'Validation essai 47 avec Armand', color: '#8a6a3e' },
        { d: '2026-11-01', h: 'Journée', t: 'Victor à Milan — salon Essenza (1er-3 nov.)', color: '#8e8e93', clue: 'salon' },
        { d: '2026-11-02', h: '09:00', t: 'Labo · stabilité essai 47', place: 'Maison Clairval', color: '#8a6a3e' },
        { d: '2026-11-04', h: '10:00', t: 'Réunion lancement Nuit Blanche', color: '#8a6a3e' },
        { d: '2026-11-07', h: '20:30', t: 'Dîner G. Conti (Orsini) — juste écouter', place: 'Le Galet, Nice', color: '#b3261e' },
        { d: '2026-11-16', h: '14:00', t: 'Me Bonnefoy', place: 'Nice', color: '#3d7bff' },
        { d: '2026-11-20', h: 'Journée', t: 'Fin des accès Clairval', color: '#ff3b30' },
        { d: '2026-12-03', h: 'Journée', t: 'Mon anniversaire 🎂', color: '#c76b98' }
      ] },

      plans: { name: 'Plans', type: 'plans', water: 'Baie de Cannes',
        places: [
          { id: 'labo', name: 'Maison Clairval', sub: 'Labo Création · Grasse', x: 150, y: 110, fav: true },
          { id: 'home', name: 'Domicile', sub: 'Vieille ville, Grasse', x: 210, y: 150, fav: true },
          { id: 'galet', name: 'Le Galet', sub: 'Restaurant · Nice', x: 390, y: 260 },
          { id: 'avocate', name: 'Cabinet Bonnefoy', sub: 'Nice', x: 360, y: 300 },
          { id: 'pegomas', name: 'Champs de jasmin', sub: 'Pégomas', x: 60, y: 260 }
        ],
        searches: ['Orsini Neige Noire', 'avocat droit du travail Nice', 'salon Essenza Milan 2026', 'Giulia Conti Orsini'],
        history: [
          { day: 'Samedi 7 novembre', items: [{ h: '20:25', p: 'galet', t: 'Le Galet, Nice · 2 h 10' }, { h: '23:15', p: 'home', t: 'Domicile' }] },
          { day: 'Lundi 2 novembre', items: [{ h: '08:52', p: 'labo', t: 'Maison Clairval · jusqu\'à 18 h 40', clue: 'lina_grasse' }, { h: '18:48', p: 'home', t: 'Domicile' }] },
          { day: 'Vendredi 30 octobre', items: [{ h: '08:45', p: 'labo', t: 'Maison Clairval · jusqu\'à 19 h 35' }] }
        ] },

      notes: { name: 'Notes', type: 'notes', items: [
        { id: 'codes', title: 'Codes', when: '29/10', body: "Badge labo : dans le sac\nNuage : n° de l'essai validé + l'année (Armand change le code à chaque projet)\nWifi labo : demander à Sabine" },
        { id: 'accord', title: 'Essai 47 — accord', when: '28/10', body: "Tête : bergamote, poivre rose\nCœur : jasmin sambac, note de riz\nFond : bois blanc, musc\n\nDosages : uniquement dans le cahier et sur Nuage. Jamais ailleurs." },
        { id: 'pourmoi', title: 'Pour Me Bonnefoy', when: '15/11', body: "Qui avait la formule ? Armand, Victor, moi.\nOù j'étais le 2 nov. : au labo toute la journée (Sabine peut confirmer)\nDîner Giulia : elle m'a proposé un poste. J'ai dit NON par écrit le 8.\n→ trouver comment Orsini l'a eue AVANT le 7 ??" },
        { id: 'courses', title: 'Courses', when: '12/11', body: "Pâtes\nTomates\nCafé\nMouchoirs (beaucoup)" }
      ] },

      lueur: { name: 'Lueur', type: 'social', me: { handle: 'lina.nez', name: 'Lina Haddad', bio: "Apprentie parfumeuse · Grasse\nLe jasmin avant le café ☕️🌼", followers: '1 204', following: '388' },
        feed: [
          { who: 'victor.clairval', color: '#1d1d1f', when: '2 nov.', art: P('milan'), text: "Milano, toujours. Rendez-vous prometteurs aujourd'hui. 🇮🇹 📍 Galleria Vittorio Emanuele, Milan · 13:50", likes: 212, comments: [['armand.beraud', 'Bon salon.'], ['orsini.official', '❤️']], clue: 'victor_milan' },
          { who: 'armand.beraud', color: '#8a6a3e', when: '28 oct.', art: P('blotters'), text: "Trente ans de métier, et toujours ce frisson quand un accord naît. Bravo à mon apprentie.", likes: 98, comments: [['lina.nez', '🥹🥹']] }
        ],
        posts: [
          { when: '15 juil.', art: P('jasmine'), text: 'Cueillette à l\'aube. Le jasmin se ramasse avant que le soleil le fatigue. 🌼', likes: 340, comments: [['armand.beraud', 'Tu as compris l\'essentiel.']] },
          { when: '10 mai', art: P('grasse'), text: 'Ma ville sent bon, littéralement.', likes: 156, comments: [] }
        ] },

      nuage: { name: 'Nuage', type: 'locks', theme: 'nuage', headLabel: 'Espace partagé', property: 'Labo Création · Maison Clairval', status: 'Dossier « Nuit Blanche » · 3 membres', doorIcon: 'file',
        tabs: [['codes', 'Liens partagés'], ['log', 'Activité'], ['doors', 'Fichiers']],
        lock: { code: '472026', key: 'nuage', title: 'Nuage', hint: 'Code de l\'espace (6 chiffres)' },
        doors: [
          { name: 'NB_formule_v47.pdf', state: 'Déposé par lina.haddad · 30 oct. 19:29' },
          { name: 'NB_essais_01-47.xlsx', state: 'Modifié par lina.haddad · 2 nov. 09:12' },
          { name: 'NB_stabilite.pdf', state: 'Modifié par armand.beraud · 4 nov.' },
          { name: 'Membres du dossier', state: 'armand.beraud, lina.haddad, victor.clairval', open: true }
        ],
        log: [
          { day: 'Mardi 3 novembre', items: [
            { h: '08:10', door: 'NB_formule_v47.pdf', who: 'Lien public supprimé par victor.clairval', alert: true, clue: 'lien_supprime' }
          ] },
          { day: 'Lundi 2 novembre', items: [
            { h: '14:22', door: 'NB_formule_v47.pdf', who: 'Ouvert via lien public · Milan, Italie · navigateur inconnu', alert: true, clue: 'lien_milan' },
            { h: '09:12', door: 'NB_essais_01-47.xlsx', who: 'Modifié par lina.haddad · Grasse, France' }
          ] },
          { day: 'Vendredi 30 octobre', items: [
            { h: '19:48', door: 'NB_formule_v47.pdf', who: 'Lien public créé par victor.clairval · Grasse, France' },
            { h: '19:35', door: 'NB_formule_v47.pdf', who: 'Ouvert par victor.clairval' },
            { h: '19:29', door: 'NB_formule_v47.pdf', who: 'Déposé par lina.haddad' }
          ] }
        ],
        codes: [
          { who: 'NB_formule_v47.pdf', role: 'Lien public · supprimé', scope: 'Créé par victor.clairval le 30 oct. à 19:48 · « Toute personne disposant du lien »', last: '2 nov. 14:22 · Milan, Italie', clue: 'lien_cree' },
          { who: 'Dossier Nuit Blanche', role: 'Membres', scope: 'armand.beraud, lina.haddad, victor.clairval', last: '4 nov. · armand.beraud', clue: 'acces' },
          { who: 'Planning_2027.pdf', role: 'Lien public · actif', scope: 'Créé par sabine.roux le 2 oct.', last: '12 nov.' }
        ] },

      azur: { name: 'Banque Riviera', type: 'bank', bank: 'Banque Riviera', account: 'Compte courant · Lina Haddad', number: '•• 3012', balance: '612,38', color: '#0f766e',
        tx: [
          { day: 'Samedi 14 novembre', items: [['PHARMACIE DU COURS', '-12,40', 'Grasse']] },
          { day: 'Samedi 7 novembre', items: [['PÉAGE A8', '-4,20', 'Nice · aller-retour']] },
          { day: 'Lundi 2 novembre', items: [['BOULANGERIE DU LABO', '-6,80', 'Grasse · 12:40']] },
          { day: 'Vendredi 30 octobre', items: [['VIR MAISON CLAIRVAL', '+987,00', 'Salaire apprentie · octobre']] }
        ] },

      meteo: { name: 'Météo', type: 'weather', cities: [
        { name: 'Grasse', t: 14, sky: 'Ensoleillé', hi: 17, lo: 8, days: [['Mar', 'Soleil', 18], ['Mer', 'Nuages', 15], ['Jeu', 'Pluie', 12]] },
        { name: 'Milan', t: 9, sky: 'Brouillard', hi: 11, lo: 4, added: 'Ajoutée le 12 nov.', days: [['Mar', 'Brouillard', 10], ['Mer', 'Pluie', 9], ['Jeu', 'Nuages', 11]] }
      ] },

      reglages: { name: 'Réglages', type: 'settings', privacy: 'Normale', owner: { name: 'Lina Haddad', sub: 'Identifiant, iCloud+ et achats' }, ice: { name: 'Karim', rel: 'Frère' } },

      carnet: { name: 'Carnet', type: 'notebook' }
    }
  });
})();
