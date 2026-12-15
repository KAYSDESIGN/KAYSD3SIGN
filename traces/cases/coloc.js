/* =====================================================================
   TRACES — Dossier 04 : « La soupente »
   Toutes les personnes, lieux, comptes et messages sont fictifs.
   ===================================================================== */
(function () {
  var P = function (n) { return 'coloc/' + n; };
  window.TRACES_CASES = window.TRACES_CASES || [];
  window.TRACES_CASES.push({
    id: 'coloc',
    number: '04',
    title: 'La soupente',
    pitch: "Dans une colocation de la Croix-Rousse, la nourriture disparaît la nuit et le plafond craque à 3 h du matin. Léo est sûr de ne pas devenir fou. Il te prête son téléphone pour le prouver.",
    owner: 'Léo',
    today: { label: 'dimanche 17 janvier', short: 'Dim. 17 janv.', iso: '2027-01-17' },
    battery: 22,
    pin: '2304',
    wallpaperImg: P('wall'),
    widgets: { next: { t: 'Partiel de statistiques', h: 'Lun. 8:30' }, weather: { city: 'Lyon', t: '3°', sky: 'Couvert', range: 'Max. 6° Min. 0°' } },
    people: {
      'Maëlle': 'people/maelle', 'maelle.zzz': 'people/maelle',
      'Tom': 'people/tom', 'tom.brn': 'people/tom',
      'Bastien': 'people/bastien', 'bastien.rgb': 'people/bastien',
      'Mme Roux': 'people/roux', 'Léo': 'people/leo', 'Léo Garnier': 'people/leo', 'leo.grn': 'people/leo'
    },

    intro: {
      from: 'Léo', color: '#4c7bd9',
      lines: [
        "Salut. Je suis Léo, j'habite en coloc à la Croix-Rousse avec Maëlle et Tom depuis septembre.",
        "Depuis novembre, des trucs disparaissent du frigo. La nuit. Mes lasagnes, le fromage, même les yaourts avec mon prénom dessus.",
        "Et vers 3 h du matin, j'entends des craquements au-dessus de la salle de bain. Maëlle dit que c'est « le fantôme de la Croix-Rousse ». Elle trouve ça drôle.",
        "Le 10, j'ai installé une caméra dans la cuisine. Et cette nuit, elle a filmé quelque chose. Je n'ose pas regarder seul.",
        "Tu veux bien fouiller mon téléphone et me dire si je deviens fou ? Le code c'est 2304."
      ]
    },

    clues: {
      frigo: { title: "Le frigo se vide la nuit", text: "Depuis novembre, de la nourriture disparaît entre minuit et 6 h : lasagnes, fromage, yaourts étiquetés « Léo ».", src: 'Messages · Coloc' },
      bruits: { title: "Des craquements vers 3 h", text: "Léo note des craquements au plafond de la salle de bain presque chaque nuit, entre 2 h 50 et 3 h 40.", src: 'Notes · Journal des bruits' },
      maelle_yaourts: { title: "Maëlle avoue… les yaourts", text: "Maëlle reconnaît avoir mangé deux yaourts de Léo en octobre « pour rire ». Mais elle jure qu'elle n'a pas touché au reste.", src: 'Messages · Coloc' },
      maelle_absente: { title: "Maëlle dormait chez Nour", text: "La nuit du 15 au 16 janvier, Maëlle dormait chez sa copine Nour, à Villeurbanne.", src: 'Messages · Maëlle' },
      etat_lieux: { title: "Une soupente au-dessus de la salle de bain", text: "L'état des lieux mentionne une soupente « non habitable » au-dessus de la salle de bain, accessible par une trappe au plafond.", src: 'Mail · Mme Roux' },
      cles: { title: "Le troisième jeu de clés", text: "Bastien, l'ancien coloc dont Léo a repris la chambre, n'a jamais rendu le troisième jeu de clés.", src: 'Mail · Mme Roux' },
      bastien_plafond: { title: "« Le plafond fait toujours du bruit ? »", text: "Quand Léo lui réclame les clés, Bastien répond qu'il les a perdues… et demande si le plafond de la salle de bain « fait toujours du bruit la nuit ».", src: 'Messages · Bastien' },
      bastien_chomage: { title: "Fin de CDD, fin de bail", text: "En octobre, Bastien publie : « Fin de CDD, fin de bail, fin de tout. » Il a perdu son travail et son logement.", src: 'Lueur · bastien.rgb' },
      bastien_adresse: { title: "« Nouvelle adresse, vue imprenable »", text: "Le 22 novembre, Bastien publie un plancher poussiéreux sous une charpente, avec un cendrier. Lieu : Croix-Rousse, Lyon.", src: 'Lueur · bastien.rgb' },
      rugby: { title: "Le sweat de Lyon 2 Rugby", text: "Bastien jouait dans l'équipe de rugby de Lyon 2. Sur la photo d'équipe, tous portent le même sweat bordeaux floqué « LYON 2 RUGBY ».", src: 'Lueur · bastien.rgb' },
      still: { title: "03 h 12, quelqu'un au frigo", text: "La caméra filme une silhouette encapuchonnée devant le frigo ouvert, samedi à 3 h 12. Dans le dos de son sweat : « LYON 2 RUGBY ».", src: 'Vigil · événements' },
      veille: { title: "Tom met la caméra en veille", text: "Du 11 au 15 janvier, la caméra est mise en veille chaque nuit vers 2 h 50 depuis le téléphone de Tom, puis réactivée vers 3 h 40.", src: 'Vigil · événements' },
      reactivation: { title: "La mise à jour de 3 h 05", text: "Samedi, Tom met la caméra en veille à 2 h 52, mais une mise à jour automatique la réactive à 3 h 05. Sept minutes plus tard, elle filme la silhouette.", src: 'Vigil · événements' },
      tabac: { title: "Du tabac sur la liste de Tom", text: "Tom ajoute « tabac à rouler + feuilles » à la liste de courses commune. Maëlle : « Depuis quand tu fumes ?? »", src: 'Notes · Courses coloc' },
      pote: { title: "« C'est pour un pote »", text: "Tom ne fume pas. Il répond que le tabac est « pour un pote ».", src: 'Messages · Coloc' },
      kiwi: { title: "La cagnotte vers Bastien", text: "Le 9 janvier, Tom transfère 40 € de la cagnotte de la coloc à « Bastien R. », avec le commentaire « pour B., je remets demain ».", src: 'Kiwi' },
      trappe: { title: "La trappe entrouverte", text: "Photo de Léo, ce matin : la trappe du plafond de la salle de bain est entrouverte, avec des traces de doigts dans la poussière.", src: 'Photos' },
      tom_parler: { title: "Tom veut parler", text: "Tom écrit à Léo : il faut qu'ils parlent, ce soir, avant que Léo ne « fasse un truc qu'il regrettera ».", src: 'Messages · Tom' }
    },

    objectives: [
      { id: 'o_vigil', done: 'vigil', title: "La caméra Vigil", steps: [
        "Léo a protégé l'application Vigil par un code. Regarde ses Notes.",
        "Il a pris le code de la porte de l'immeuble, à l'envers. Le code de la porte est dans un mail de la propriétaire.",
        "La porte, c'est 4172. À l'envers : 2714." ] }
    ],

    questions: [
      { q: "Qui vide le frigo la nuit ?", a: 2, options: ["Maëlle, pour faire une blague", "Tom, somnambule", "Bastien, l'ancien colocataire", "Le voisin du dessus"] },
      { q: "Comment entre-t-il dans l'appartement ?", a: 1, options: ["Par la fenêtre de la cuisine", "Avec le troisième jeu de clés, jamais rendu", "Tom lui ouvre chaque nuit", "Par le toit"] },
      { q: "Où dort-il ?", a: 1, options: ["Dans la cave de l'immeuble", "Dans la soupente au-dessus de la salle de bain", "Dans la chambre de Maëlle", "Dans la cage d'escalier"] },
      { q: "Qui est au courant ?", a: 2, options: ["Personne", "Maëlle", "Tom", "Mme Roux, la propriétaire"] },
      { q: "Pourquoi se cache-t-il ?", a: 1, options: ["Il est recherché par la police", "Il a perdu son travail et son logement, et il a honte", "Il espionne Léo", "C'est un pari avec Maëlle"] }
    ],
    ending: {
      title: "Le fantôme de la Croix-Rousse",
      text: [
        "Il n'y avait pas de fantôme. Il y avait Bastien.",
        "En octobre, son CDD s'est arrêté, puis son bail. Trop fier pour demander de l'aide, il a gardé le troisième jeu de clés de son ancienne coloc et s'est installé dans la soupente au-dessus de la salle de bain, qu'il connaissait par cœur.",
        "Tom l'a découvert début décembre. Il n'a rien dit : il lui achetait du tabac, piochait un peu dans la cagnotte et mettait la caméra en veille chaque nuit pour que Bastien puisse descendre manger.",
        "Samedi, une mise à jour a rallumé la caméra à 3 h 05. À 3 h 12, elle a filmé un sweat « LYON 2 RUGBY » devant le frigo.",
        "Dimanche soir, Léo a frappé trois coups sous la trappe. Bastien est descendu, couvert de poussière, et s'est excusé pour les lasagnes.",
        "La coloc a voté à trois contre zéro : Bastien dort sur le canapé jusqu'à ce qu'il retrouve du travail. Maëlle l'a surnommé « le fantôme ». Mme Roux n'en sait rien. Pour l'instant."
      ],
      letter: { title: "Le mot glissé sous la porte de Léo", body: "Léo,\n\nJe te dois des lasagnes, deux fromages, une dizaine de yaourts et pas mal de nuits blanches. Pardon.\n\nJe ne savais pas où aller. J'avais trop honte pour le dire à mes parents, et ici, c'était encore un peu chez moi.\n\nTom n'y est pour rien. Enfin si, il m'a sauvé la mise. Ne lui en veux pas.\n\nJe te rends les clés demain. Promis.\n\nBastien\n\nPS : la planche à gauche de la trappe grince. C'est elle que tu entendais." }
    },

    events: [
      { on: 'home', delay: 9000, app: 'messages', thread: 'coloc', title: 'Coloc 🏠', text: "Maëlle : Qui a fini le comté ??",
        msg: { from: 'Maëlle', t: "QUI a fini le comté ?? Il restait la moitié hier soir 😤 (c'est pas moi, j'étais chez Nour)", h: '11:20' } },
      { on: 'unlock:vigil', delay: 3500, app: 'messages', thread: 'tom', title: 'Tom', text: "Léo, avant que tu regardes la caméra…",
        msg: { from: 'them', t: "Léo, avant que tu regardes la caméra… il faut qu'on parle. Ce soir, dans la cuisine. Ne fais pas un truc que tu regretterais, ok ?", h: '11:48', clue: 'tom_parler' } }
    ],

    notifications: [
      { app: 'vigil', title: 'Vigil', text: 'Mouvement détecté · Cuisine · 03:12', time: '03:12' },
      { app: 'messages', title: 'Maëlle', text: 'Le fantôme a encore frappé 👻', time: '09:40' },
      { app: 'kiwi', title: 'Kiwi', text: 'Tom a remis 40 € dans la cagnotte « Courses coloc »', time: 'Hier' },
      { app: 'mail', title: 'Mme Roux', text: 'Re : Bruits au plafond', time: 'Ven.' }
    ],

    home: ['messages', 'mail', 'photos', 'agenda', 'plans', 'notes', 'lueur', 'vigil', 'kiwi', 'meteo', 'reglages'],
    dock: ['phone', 'messages', 'photos', 'carnet'],

    apps: {
      messages: { name: 'Messages', type: 'messages', threads: [
        { id: 'coloc', name: 'Coloc 🏠', sub: 'Maëlle, Tom', group: true, color: '#e0679a', preview: 'Maëlle : Le fantôme a encore frappé 👻', when: '09:40', msgs: [
          { day: 'Mercredi 18 novembre' },
          { from: 'me', t: "Quelqu'un a mangé mes lasagnes ? La boîte avec mon nom ?", h: '08:02', clue: 'frigo' },
          { from: 'Maëlle', t: "Pas moi 🙅‍♀️", h: '08:15' },
          { from: 'Tom', t: 'Pas moi non plus', h: '09:30' },
          { day: 'Jeudi 3 décembre' },
          { from: 'me', t: "Encore ! Le fromage et 3 yaourts. Cette nuit. J'ai entendu des bruits vers 3 h aussi.", h: '07:50' },
          { from: 'Maëlle', t: "Bon ok j'avoue, en octobre j'ai mangé 2 de tes yaourts pour rire 😇 Mais là c'est pas moi, juré sur ma plante", h: '08:05', clue: 'maelle_yaourts' },
          { from: 'Maëlle', t: "Les bruits c'est le fantôme de la Croix-Rousse. Les canuts reviennent hanter les apparts 👻", h: '08:06' },
          { from: 'Tom', t: "C'est les tuyaux. L'immeuble a 150 ans.", h: '12:40' },
          { day: 'Lundi 4 janvier' },
          { from: 'Maëlle', t: "Tom depuis quand tu fumes ?? Tu as mis du tabac à rouler sur la liste 🤨", h: '18:22' },
          { from: 'Tom', t: "Je fume pas. C'est pour un pote.", h: '18:40', clue: 'pote' },
          { day: 'Dimanche 10 janvier' },
          { from: 'me', t: "J'ai installé une caméra dans la cuisine. Je vous ai ajoutés à l'appli Vigil, comme ça c'est transparent. Désolé mais je deviens fou.", h: '20:15' },
          { from: 'Maëlle', t: "Big Brother à la Croix-Rousse 😂 ok", h: '20:18' },
          { from: 'Tom', t: '…ok.', h: '21:47' },
          { day: "Aujourd'hui" },
          { from: 'Maëlle', t: 'Le fantôme a encore frappé 👻', h: '09:40' }
        ] },
        { id: 'tom', name: 'Tom', color: '#4e7d5b', preview: 'Tu me rapportes du pain ?', when: 'Ven.', msgs: [
          { day: 'Vendredi 15 janvier' },
          { from: 'them', t: 'Tu me rapportes du pain ? Je rentre tard du resto.', h: '17:10' },
          { from: 'me', t: 'Ok. Tu fais quoi debout à 3 h du mat en ce moment ? Je vois ta lumière.', h: '17:15' },
          { from: 'them', t: "J'arrive pas à dormir après le service. Rien de grave.", h: '18:02' }
        ] },
        { id: 'maelle', name: 'Maëlle', color: '#e0679a', unread: 1, preview: 'Je dors chez Nour ce soir 💕', when: 'Ven.', msgs: [
          { day: 'Vendredi 15 janvier' },
          { from: 'them', t: "Je dors chez Nour ce soir à Villeurbanne 💕 Si le fantôme vient, dis-lui bonjour de ma part", h: '19:30', clue: 'maelle_absente' },
          { from: 'me', t: 'Très drôle.', h: '19:32' },
          { day: "Aujourd'hui" },
          { from: 'them', t: "Alors, la caméra ? T'as vu le fantôme ? 👻👻", h: '09:41' }
        ] },
        { id: 'bastien', name: 'Bastien', color: '#8a3b3b', preview: "Le plafond de la salle de bain fait toujours du bruit ?", when: '6 janv.', msgs: [
          { day: 'Mercredi 6 janvier' },
          { from: 'me', t: "Salut Bastien, c'est Léo, j'ai repris ta chambre rue d'Austerlitz. Mme Roux demande le 3e jeu de clés, tu l'as encore ?", h: '14:02' },
          { from: 'them', t: "Salut. Je les ai perdues, désolé. Je lui dirai.", h: '23:51' },
          { from: 'them', t: "Ça va la coloc ? Le plafond de la salle de bain fait toujours du bruit la nuit ? 😅", h: '23:52', clue: 'bastien_plafond' },
          { day: 'Jeudi 7 janvier' },
          { from: 'me', t: 'Comment tu sais ça ?', h: '07:30' }
        ] },
        { id: 'maman', name: 'Maman', color: '#c76b98', preview: 'Tu révises au moins ?', when: 'Jeu.', msgs: [
          { day: 'Jeudi 14 janvier' },
          { from: 'them', t: "Ton partiel c'est lundi ? Tu révises au moins ? Et tu manges des légumes ?", h: '12:30' },
          { from: 'me', t: "Oui et oui. Enfin quand on me les vole pas.", h: '13:02' },
          { from: 'them', t: '??', h: '13:03' }
        ] },
        { id: 'sam', name: 'Sam (fac)', color: '#ff9f0a', preview: "Tu m'envoies tes fiches de stats ?", when: 'Sam.', msgs: [
          { day: 'Samedi 16 janvier' },
          { from: 'them', t: "Tu m'envoies tes fiches de stats ? Je suis à la ramasse 😭", h: '15:20' },
          { from: 'me', t: 'Sur le drive. Mais révise le test du khi-deux, il tombe à chaque fois.', h: '15:40' }
        ] }
      ] },

      phone: { name: 'Téléphone', type: 'phone', badge: 1, calls: [
        { name: 'Maman', missed: true, when: 'Hier', detail: 'Appel manqué · samedi 19:02' },
        { name: 'Mme Roux', when: 'Ven.', detail: 'Appel entrant · vendredi 10:15 · 3 min' },
        { name: 'Bastien', out: true, when: '7 janv.', detail: 'Appel sortant · jeudi 7 janvier · sans réponse' },
        { name: 'Tom', when: '2 janv.', detail: 'Appel entrant · 1 min' }
      ] },

      mail: { name: 'Mail', type: 'mail', folders: {
        inbox: { name: 'Réception', items: [
          { id: 'r3', from: 'Mme Roux', subj: 'Re : Bruits au plafond', when: 'Ven.', unread: true,
            body: "Bonjour Léo,\n\nDes bruits au plafond ? C'est la soupente, il n'y a rien là-haut à part de vieux cartons du précédent locataire. Ce sont sûrement les souris, ou le bois qui travaille avec le froid.\n\nJ'enverrai quelqu'un au printemps.\n\nCordialement,\nMme Roux" },
          { id: 'r2', from: 'Mme Roux', subj: 'Clés de l\'appartement', when: '4 janv.', clue: 'cles',
            body: "Bonjour à tous les trois,\n\nPour info, **Bastien ne m'a jamais rendu le troisième jeu de clés** quand il est parti en septembre. Je retiens 80 € sur sa caution.\n\nSi l'un de vous a son numéro, merci de lui rappeler.\n\nMme Roux" },
          { id: 'r1', from: 'Mme Roux', subj: 'Bienvenue — état des lieux et codes', when: '1er sept.', clue: 'etat_lieux',
            body: "Bonjour Léo,\n\nBienvenue rue d'Austerlitz ! Vous reprenez la chambre de Bastien.\n\nQuelques informations :\n— Code de la porte de l'immeuble : **4172**\n— Clés : **2 jeux remis sur 3** (le troisième est encore chez Bastien, il doit me le rendre)\n— Salle de bain : la trappe du plafond donne sur la **soupente** (non habitable, ne rien y entreposer)\n— Poubelles : mardi et vendredi\n\nBonne installation,\nMme Roux" },
          { id: 'u1', from: 'Université Lyon 2', subj: 'Convocation — partiel de statistiques', when: '8 janv.', body: "Épreuve de statistiques appliquées : lundi 18 janvier, 8 h 30, amphi C. Munissez-vous de votre carte d'étudiant." },
          { id: 'u2', from: 'Vigil', subj: 'Votre caméra est en ligne 🎥', when: '10 janv.', body: "Votre caméra « Cuisine » est en ligne. Vous avez partagé l'accès avec 2 membres : Maëlle, Tom. Les membres peuvent mettre la caméra en veille depuis leur application." },
          { id: 'u3', from: 'Kiwi', subj: 'Cagnotte « Courses coloc » : récapitulatif', when: '1er janv.', body: "Votre cagnotte a reçu 3 participations ce mois-ci. Solde : 62,40 €." },
          { id: 'u4', from: 'Pizzeria Il Gusto', subj: '-20 % ce week-end 🍕', when: 'Ven.', body: "Code GUSTO20 sur votre prochaine commande, valable jusqu'à dimanche." }
        ] },
        sent: { name: 'Envoyés', items: [
          { id: 'e1', from: 'À : Mme Roux', subj: 'Bruits au plafond', when: 'Ven.', body: "Bonjour Madame,\n\nNous entendons des craquements au plafond de la salle de bain presque toutes les nuits vers 3 h. Est-ce qu'il y a quelque chose dans la soupente ?\n\nLéo Garnier" }
        ] },
        trash: { name: 'Corbeille', items: [
          { id: 't1', from: 'Lueur', subj: 'bastien.rgb a publié une photo', when: '22 nov.', body: "bastien.rgb a publié une nouvelle photo : « Nouvelle adresse. Vue imprenable 🙃 »" }
        ] }
      } },

      photos: { name: 'Photos', type: 'photos', items: [
        { id: 'hatch', art: P('hatch'), title: 'Salle de bain', date: "Aujourd'hui · 08:12", place: "Rue d'Austerlitz, Lyon 4e", clue: 'trappe', note: "La trappe du plafond est entrouverte. Traces de doigts dans la poussière." },
        { id: 'fridge', art: P('fridge'), title: 'Preuve', date: 'Mercredi 13 janv. · 07:40', place: "Rue d'Austerlitz, Lyon 4e", note: "Le frigo ce matin. Il manque encore la moitié de mes restes." },
        { id: 'keys', art: P('keys'), title: 'État des lieux', date: 'Mardi 1er sept. · 10:20', place: "Rue d'Austerlitz, Lyon 4e", note: "Les deux jeux de clés remis par Mme Roux." },
        { id: 'pizza', art: P('pizza'), title: 'Soirée pizza', date: 'Samedi 5 sept. · 21:30', place: "Rue d'Austerlitz, Lyon 4e" },
        { id: 'living', art: P('living'), title: 'Le salon', date: 'Mercredi 2 sept. · 18:00', place: "Rue d'Austerlitz, Lyon 4e" },
        { id: 'view', art: P('view'), title: 'Depuis la Montée', date: 'Dimanche 11 oct. · 17:58', place: 'Croix-Rousse, Lyon' }
      ] },

      agenda: { name: 'Agenda', type: 'agenda', start: '2027-01', months: ['2026-12', '2027-01'], events: [
        { d: '2026-12-18', h: '19:00', t: 'Train pour Grenoble (Noël)', color: '#4c7bd9' },
        { d: '2027-01-03', h: '17:00', t: 'Retour coloc', color: '#4c7bd9' },
        { d: '2027-01-10', h: '14:00', t: 'Installer la caméra 🎥', color: '#e5483f' },
        { d: '2027-01-18', h: '08:30', t: 'Partiel de statistiques', place: 'Amphi C', color: '#ff9f0a' },
        { d: '2027-01-20', h: '14:00', t: 'Partiel d\'économétrie', color: '#ff9f0a' },
        { d: '2027-01-22', h: '20:00', t: 'Anniv Sam', place: 'Le Fantôme de l\'Opéra (bar)', color: '#30a46c' }
      ] },

      plans: { name: 'Plans', type: 'plans', water: 'La Saône',
        places: [
          { id: 'coloc', name: 'Coloc', sub: "Rue d'Austerlitz, Lyon 4e", x: 160, y: 120, fav: true },
          { id: 'fac', name: 'Université Lyon 2', sub: 'Campus Berges du Rhône', x: 330, y: 280, fav: true },
          { id: 'resto', name: 'Bouchon Chez Paulette', sub: 'Resto de Tom · Lyon 1er', x: 240, y: 200 },
          { id: 'nour', name: 'Chez Nour', sub: 'Villeurbanne', x: 400, y: 120 }
        ],
        searches: ['soupente définition', 'bruit plafond nuit souris', 'caméra wifi pas chère', 'Lyon 2 Rugby'],
        history: [
          { day: 'Samedi 16 janvier', items: [{ h: '10:30', p: 'fac', t: 'Bibliothèque universitaire · 5 h' }, { h: '17:40', p: 'coloc', t: 'Coloc' }] },
          { day: 'Vendredi 15 janvier', items: [{ h: '18:30', p: 'resto', t: 'Chez Paulette · pain pour Tom' }] }
        ] },

      notes: { name: 'Notes', type: 'notes', items: [
        { id: 'bruits', title: 'Journal des bruits', when: '16/01', clue: 'bruits', body: "Craquements au plafond de la salle de bain :\n\n03/12 — 3 h 10\n09/12 — 2 h 55 et 3 h 35\n05/01 — 3 h 05\n11/01 — 2 h 52, 3 h 38\n13/01 — 3 h\n16/01 — 3 h 15 (+ porte du frigo ??)\n\nToujours entre 2 h 50 et 3 h 40. Les souris ne mangent pas des lasagnes." },
        { id: 'codes', title: 'Codes', when: '10/01', body: "Wifi : canut-1831\nVigil : le code de la porte de l'immeuble, à l'envers (Maëlle ne devinera jamais 😎)\nCarte de bibliothèque : dans le portefeuille" },
        { id: 'courses', title: 'Courses coloc (partagée)', when: '04/01', clue: 'tabac', body: "Partagée avec Maëlle et Tom\n\n☐ pâtes (Léo)\n☐ PQ !!! (Maëlle)\n☐ comté (Léo)\n☐ tabac à rouler + feuilles (Tom)\n☐ lait d'avoine (Maëlle)\n☐ boîtes de conserve, n'importe (Tom)\n\n💬 Maëlle : depuis quand tu fumes ??" },
        { id: 'partiel', title: 'Stats — à revoir', when: '14/01', body: "Khi-deux !!\nIntervalles de confiance\nTest de Student apparié\nRégression : lire les sorties R" },
        { id: 'idees', title: 'Idées pièges', when: '11/01', body: "Farine devant le frigo ?\nClochette sur la porte ?\nPost-it « je te vois » sur les lasagnes\n→ la caméra c'est mieux" }
      ] },

      lueur: { name: 'Lueur', type: 'social', me: { handle: 'leo.grn', name: 'Léo Garnier', bio: "M1 éco · Lyon 2\nCroix-Rousse 🏔️", followers: '312', following: '290' },
        feed: [
          { who: 'bastien.rgb', color: '#8a3b3b', when: '22 nov.', art: P('ashtray'), text: "Nouvelle adresse. Vue imprenable 🙃 📍 Croix-Rousse, Lyon", likes: 9, comments: [['tom.brn', '🫂'], ['bastien.rgb', 'merci frère']], clue: 'bastien_adresse' },
          { who: 'maelle.zzz', color: '#e0679a', when: 'Hier', art: P('view'), text: "La Croix-Rousse, le soir, sans fantôme 👻✨", likes: 88, comments: [['leo.grn', 'Pas drôle']] },
          { who: 'bastien.rgb', color: '#8a3b3b', when: '12 oct.', art: P('rugby'), text: "Fin de CDD, fin de bail, fin de tout. Merci 2026. Au moins il me reste les gars de Lyon 2 Rugby 🏉", likes: 54, comments: [['tom.brn', 'Si t\'as besoin, tu sais où me trouver'], ['rugby.lyon2', 'Toujours un sweat bordeaux pour toi']], clue: ['bastien_chomage', 'rugby'] }
        ],
        posts: [
          { when: '5 sept.', art: P('pizza'), text: 'Première soirée coloc 🍕 Croix-Rousse me voilà', likes: 61, comments: [['maelle.zzz', 'Bienvenue au nouveau ❤']] },
          { when: '2 sept.', art: P('living'), text: 'Nouvel appart, nouvelle vie.', likes: 47, comments: [] }
        ] },

      vigil: { name: 'Vigil', type: 'locks', theme: 'vigil', headLabel: 'Domicile', property: "Coloc · rue d'Austerlitz", status: '1 caméra en ligne · 3 membres', doorIcon: 'cam',
        tabs: [['log', 'Événements'], ['doors', 'Caméras'], ['codes', 'Membres']],
        lock: { code: '2714', key: 'vigil', title: 'Vigil', hint: 'Code à 4 chiffres' },
        doors: [
          { name: 'Cuisine', state: 'En ligne · vision nocturne' },
          { name: 'Entrée', state: 'Hors ligne · batterie vide depuis le 12 janv.', open: true }
        ],
        log: [
          { day: 'Samedi 16 janvier', items: [
            { h: '03:41', door: 'Cuisine', who: 'Veille désactivée par Tom (app)' },
            { h: '03:13', door: 'Cuisine', who: 'Mouvement · porte d\'un placard', art: P('cam2'), note: "Placard ouvert, chaise déplacée. La silhouette est sortie du champ vers le couloir de la salle de bain." },
            { h: '03:12', door: 'Cuisine', who: 'Mouvement détecté · personne', art: P('cam1'), alert: true, clue: 'still', note: "Silhouette encapuchonnée devant le frigo ouvert. Dans le dos du sweat, en lettres claires : « LYON 2 RUGBY »." },
            { h: '03:05', door: 'Cuisine', who: 'Réactivation automatique (mise à jour du logiciel)', alert: true, clue: 'reactivation' },
            { h: '02:52', door: 'Cuisine', who: 'Mise en veille par Tom (app)' }
          ] },
          { day: 'Vendredi 15 janvier', items: [
            { h: '03:39', door: 'Cuisine', who: 'Veille désactivée par Tom (app)' },
            { h: '02:50', door: 'Cuisine', who: 'Mise en veille par Tom (app)', clue: 'veille' }
          ] },
          { day: 'Jeudi 14 janvier', items: [
            { h: '03:40', door: 'Cuisine', who: 'Veille désactivée par Tom (app)' },
            { h: '02:49', door: 'Cuisine', who: 'Mise en veille par Tom (app)' }
          ] },
          { day: 'Mercredi 13 janvier', items: [
            { h: '03:35', door: 'Cuisine', who: 'Veille désactivée par Tom (app)' },
            { h: '02:51', door: 'Cuisine', who: 'Mise en veille par Tom (app)' },
            { h: '01:10', door: 'Cuisine', who: 'Mouvement · Tom rentre du restaurant' }
          ] },
          { day: 'Lundi 11 janvier', items: [
            { h: '03:42', door: 'Cuisine', who: 'Veille désactivée par Tom (app)' },
            { h: '02:53', door: 'Cuisine', who: 'Mise en veille par Tom (app)' }
          ] },
          { day: 'Dimanche 10 janvier', items: [
            { h: '21:47', door: 'Cuisine', who: 'Tom a rejoint le domicile' },
            { h: '20:16', door: 'Cuisine', who: 'Maëlle a rejoint le domicile' },
            { h: '14:32', door: 'Cuisine', who: 'Caméra installée par Léo' }
          ] }
        ],
        codes: [
          { who: 'Léo', role: 'Propriétaire', scope: 'Tous les droits', last: "aujourd'hui 08:05" },
          { who: 'Tom', role: 'Membre', scope: 'Voir le direct, mettre en veille', last: 'samedi 03:41 · désactivation de la veille' },
          { who: 'Maëlle', role: 'Membre', scope: 'Voir le direct, mettre en veille', last: 'dimanche 10 janv. 20:20 · direct' }
        ] },

      kiwi: { name: 'Kiwi', type: 'bank', bank: 'Kiwi', account: 'Cagnotte « Courses coloc » · Léo, Maëlle, Tom', number: '3 membres', balance: '62,40', color: '#2f9e44', clue: 'kiwi',
        tx: [
          { day: 'Samedi 16 janvier', items: [['Tom', '+40,00', '« je remets ce que j\'avais pris »']] },
          { day: 'Mercredi 13 janvier', items: [['Carrefour City Croix-Rousse', '-23,80', 'Payé par Léo · courses']] },
          { day: 'Samedi 9 janvier', items: [['Bastien R.', '-40,00', 'Transféré par Tom · « pour B., je remets demain »', true]] },
          { day: 'Mardi 5 janvier', items: [['Maëlle', '+30,00', 'Participation janvier'], ['Léo', '+30,00', 'Participation janvier']] },
          { day: 'Lundi 4 janvier', items: [['Tom', '+30,00', 'Participation janvier']] },
          { day: 'Lundi 14 décembre', items: [['Bastien R.', '-25,00', 'Transféré par Tom · « dépannage »']] }
        ] },

      meteo: { name: 'Météo', type: 'weather', cities: [
        { name: 'Lyon 4e', t: 3, sky: 'Couvert', hi: 6, lo: 0, days: [['Lun', 'Pluie', 7], ['Mar', 'Gel', 2], ['Mer', 'Soleil', 5]] },
        { name: 'Grenoble', t: 1, sky: 'Neige', hi: 3, lo: -4, added: 'Maman', days: [['Lun', 'Neige', 1], ['Mar', 'Soleil', 3], ['Mer', 'Soleil', 4]] }
      ] },

      reglages: { name: 'Réglages', type: 'settings', privacy: 'Normale', owner: { name: 'Léo Garnier', sub: 'Identifiant, iCloud+ et achats' }, ice: { name: 'Maman', rel: 'Mère' } },

      carnet: { name: 'Carnet', type: 'notebook' }
    }
  });
})();
