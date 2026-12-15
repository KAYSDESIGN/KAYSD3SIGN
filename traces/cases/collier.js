/* =====================================================================
   TRACES — Dossier 02 : « Le collier de Cassis »
   Toutes les personnes, lieux, comptes et messages sont fictifs.
   ===================================================================== */
(function () {
  var P = function (n) { return 'collier/' + n; };
  window.TRACES_CASES = window.TRACES_CASES || [];
  window.TRACES_CASES.push({
    id: 'collier',
    number: '02',
    title: 'Le collier de Cassis',
    pitch: "La veille d'un mariage à Cassis, le collier de famille de la mariée disparaît d'une chambre fermée par code. La wedding planner est en garde à vue. Son assistant te confie son téléphone.",
    owner: 'Margot',
    today: { label: 'samedi 19 décembre', short: 'Sam. 19 déc.', iso: '2026-12-19' },
    battery: 31,
    pin: '1306',
    wallpaperImg: P('wall'),
    people: {
      'Camille (mariée)': 'people/camille', 'Camille Roche': 'people/camille', 'camille.roche': 'people/camille', 'Camille': 'people/camille',
      'Solange Roche': 'people/solange', 'Yanis': 'people/yanis', 'Yanis (assistant)': 'people/yanis',
      'Jonas Roche': 'people/jonas', 'jonas.roche': 'people/jonas', 'Jonas': 'people/jonas',
      'Adrien (marié)': 'people/adrien', 'adrien.valette': 'people/adrien',
      'Salomé Photo': 'people/salome', 'salome.photo': 'people/salome',
      'Maman': 'people/maman2', 'Margot Delmas': 'people/margot', 'margot.events': 'people/margot', 'Margot Delmas — Événements': 'people/margot'
    },
    widgets: { next: { t: 'Cérémonie — Villa Les Pins', h: '16:00' }, weather: { city: 'Cassis', t: '13°', sky: 'Mistral', range: 'Rafales 70 km/h' } },

    intro: {
      from: 'Yanis', color: '#2b8f72',
      lines: [
        "C'est Yanis, l'assistant de Margot. Merci d'être venu·e aussi vite.",
        "Hier soir, pendant le dîner de répétition du mariage de Camille et Adrien, le collier de la grand-mère de Camille a disparu de la chambre 4 de la villa.",
        "Les chambres ferment avec des serrures à code. Margot a le code administrateur de toutes les portes : les gendarmes l'ont emmenée ce matin.",
        "Avant de monter dans leur voiture, elle m'a glissé son téléphone : « Trouve ce qui s'est passé. Tout est là-dedans. »",
        "Le mariage est à 16 h. Si on ne trouve rien d'ici là, Camille annule tout.",
        "Le code du téléphone, c'est 1306, comme le code postal de l'agence."
      ]
    },

    clues: {
      disparu: { title: "Le collier a disparu", text: "Vendredi à 0 h 40, Camille découvre que le coffret de la chambre 4 est vide. Le collier de sa grand-mère, estimé à 80 000 €, n'y est plus.", src: 'Messages · Camille' },
      code_mamie: { title: "Un code « Mamie »", text: "Camille a créé un code pour sa grand-mère Solange, qui devait venir la coiffer samedi à 8 h dans la chambre 4.", src: 'Messages · Camille' },
      expertise: { title: "Une expertise samedi à 9 h", text: "L'assureur de la famille d'Adrien exige qu'un expert examine le collier samedi à 9 h, avant la cérémonie.", src: 'Mail · Cabinet Leroux' },
      solange_reticente: { title: "Solange ne veut pas d'expertise", text: "Jeudi, Solange demande à Margot si l'expertise est « vraiment nécessaire ». Elle trouve cela « si triste ».", src: 'Messages · Solange' },
      solange_dessert: { title: "« À quelle heure le dessert ? »", text: "Vendredi à 19 h 30, Solange demande quand tout le monde passera au dessert. Réponse : vers 22 h, avec le feu d'artifice.", src: 'Messages · Solange' },
      boite: { title: "La boîte à couture", text: "Solange insiste : sa boîte à couture, posée sur la table des cadeaux, doit être remise à Camille APRÈS la cérémonie, pas avant.", src: 'Messages · Solange' },
      yanis_monte: { title: "Solange monte à 21 h 44", text: "Yanis écrit : « Mamie Solange monte, elle dit qu'elle va chercher son châle. » Elle redescend vers 21 h 58.", src: 'Messages · Yanis' },
      chale: { title: "Le châle, déjà sur ses épaules", text: "Sur la photo de 21 h 38, Solange porte déjà son châle clair. Elle n'avait aucune raison de monter le chercher.", src: 'Album partagé' },
      copie_2011: { title: "Une copie depuis 2011", text: "La bijouterie Castel retrouve une fiche de 2011 : une copie du collier (strass et argent) réalisée pour Mme Solange Roche. Elle demande s'il faut nettoyer « la copie ou l'original ».", src: 'Mail · Bijouterie Castel' },
      castel_appel: { title: "« Une petite subtilité »", text: "Message vocal de la bijouterie vendredi à 18 h 20 : il y a « une petite subtilité » au sujet du collier Roche.", src: 'Téléphone · messagerie' },
      cabanon: { title: "2011, l'année du Cabanon", text: "En 2011, après la mort de son mari, Solange a failli perdre son restaurant, Le Cabanon. Elle n'en parle jamais.", src: 'Messages · Camille' },
      jonas_alibi: { title: "Jonas demande un faux alibi", text: "Vendredi à 22 h 30, Jonas, le frère de Camille, demande à Margot de dire qu'il était en cuisine avec elle vers 21 h 45. « C'est pas ce que tu crois. »", src: 'Messages · Jonas' },
      jonas_paris: { title: "Jonas et les paris", text: "Jonas avait promis à sa sœur d'arrêter les paris en ligne. Jeudi, il publie « All in ce soir », et Margot lui a prêté 300 € le 10 décembre.", src: 'Lueur / Azur Pro' },
      jonas_terrasse: { title: "Jonas sur la terrasse à 21 h 50", text: "Sur la photo de Salomé à 21 h 50, Jonas est seul au bout de la terrasse, au téléphone. Il n'était pas à l'étage.", src: 'Album partagé' },
      log_mamie: { title: "21 h 47 : code « Mamie »", text: "Le journal des serrures montre que la chambre 4 a été ouverte vendredi à 21 h 47 avec le code « Mamie ». Aucune autre ouverture avant la découverte de Camille à 0 h 31.", src: 'Kéy · journal' },
      margot_code: { title: "Le code de Margot n'a pas servi", text: "Le code administrateur de Margot a été utilisé pour la dernière fois vendredi à 17 h 20, au portail. Jamais sur la chambre 4.", src: 'Kéy · codes' },
      giftnight: { title: "21 h 57, la main sur la boîte", text: "Sur une photo de Salomé à 21 h 57, une main âgée, avec une bague, est posée sur le couvercle de la boîte à couture, sur la table des cadeaux.", src: 'Album partagé' },
      gifts_photo: { title: "La boîte à couture, 18 h 31", text: "Margot a photographié la table des cadeaux à 18 h 31 : une vieille boîte à couture en bois, nouée d'un ruban crème, trône au centre.", src: 'Photos' },
      plaque: { title: "Villa Les Pins, 1928", text: "La plaque du portail indique l'année de construction de la villa : 1928.", src: 'Photos' },
      plan: { title: "La chambre nuptiale : la 4", text: "Sur le plan de Margot : chambre 1 Solange, 2 Jonas, 3 parents Roche, 4 Camille (avec le coffret du collier).", src: 'Photos' },
      ferrand: { title: "Le code administrateur de Kéy", text: "La propriétaire de la villa : le code admin de Kéy est l'année de construction de la villa suivie du numéro de la chambre nuptiale.", src: 'Mail · Mme Ferrand' },
      solange_appel: { title: "Solange veut parler à Margot", text: "Samedi à 7 h 58, Solange laisse un message : « Il faut que je vous parle avant la cérémonie. »", src: 'Téléphone · messagerie' },
      aveu: { title: "« Je dirai tout à Camille »", text: "Solange écrit à Margot : ce qu'on lui reproche n'est pas juste, elle dira tout à Camille après le « oui ».", src: 'Messages · Solange' }
    },

    objectives: [
      { id: 'o_album', done: 'album', title: "L'album de la photographe", steps: [
        "L'Album partagé de Salomé est protégé. Elle a donné un indice à Margot dans Messages.",
        "Il faut le prénom du chien des mariés. Regarde les publications de Camille sur Lueur.",
        "Le mot de passe est « biscotte2026 »." ] },
      { id: 'o_key', done: 'key', title: "Le journal des serrures", steps: [
        "L'application Kéy demande le code administrateur. La propriétaire de la villa l'a expliqué par mail.",
        "Il faut l'année de construction de la villa (photo du portail) et le numéro de la chambre nuptiale (photo du plan).",
        "1928 et chambre 4 : le code est 19284." ] }
    ],

    questions: [
      { q: "Qui a pris le collier dans la chambre 4 ?", a: 2, options: ["Margot, la wedding planner", "Jonas, le frère de Camille", "Solange, la grand-mère", "Adrien, le marié"] },
      { q: "Pourquoi ?", a: 1, options: ["Pour rembourser des dettes de jeu", "Le collier était une copie depuis 2011, et l'expertise l'aurait révélé", "Pour toucher l'argent de l'assurance", "Pour empêcher le mariage"] },
      { q: "Comment la porte de la chambre 4 a-t-elle été ouverte à 21 h 47 ?", a: 2, options: ["Avec le code administrateur de Margot", "Par la fenêtre, depuis le balcon", "Avec le code « Mamie » créé par Camille", "La porte était restée ouverte"] },
      { q: "Pourquoi Jonas a-t-il demandé à Margot de mentir ?", a: 1, options: ["Il avait volé le collier", "Il pariait en ligne sur la terrasse et l'avait promis à sa sœur", "Il protégeait sa grand-mère", "Il préparait une surprise pour les mariés"] },
      { q: "Où se trouve le collier aujourd'hui ?", a: 2, options: ["Vendu à un bijoutier de Marseille", "Jeté dans la calanque", "Dans la boîte à couture offerte à Camille", "Dans la chambre de Solange"] }
    ],
    ending: {
      title: "Le plus vrai des colliers",
      text: [
        "Il n'y a pas eu de voleur. Il y a eu une grand-mère qui avait peur.",
        "En 2011, après la mort de son mari, Solange a vendu en secret le collier de famille pour sauver son restaurant, Le Cabanon. Elle a fait faire une copie chez Castel, à Marseille, et ne l'a jamais dit à personne.",
        "Quinze ans plus tard, l'assureur de la famille d'Adrien a exigé une expertise, le matin même du mariage. Devant la mère d'Adrien, la copie aurait été démasquée.",
        "Vendredi, pendant le dîner, Solange a demandé l'heure du dessert. À 21 h 44, elle est montée « chercher son châle », qu'elle portait déjà. À 21 h 47, elle a ouvert la chambre 4 avec le code que Camille lui avait donné. À 21 h 57, elle a glissé le collier dans sa vieille boîte à couture, sur la table des cadeaux, avec une lettre.",
        "Jonas, lui, n'avait rien volé : il pariait en ligne au bout de la terrasse, et avait honte de l'avouer à sa sœur. Le code de Margot n'avait jamais touché la chambre 4.",
        "À 14 h 30, Yanis montre le journal des serrures aux gendarmes. Margot est libérée à 15 h. À 16 h, Camille dit oui, avec au cou un collier de strass. Elle a lu la lettre. Elle dit que c'est le plus vrai des colliers."
      ],
      letter: { title: 'La lettre trouvée dans la boîte à couture', body: "Ma Camille,\n\nCe collier est faux depuis quinze ans. En 2011, quand ton grand-père est parti, j'ai vendu le vrai pour garder Le Cabanon et tout ce qu'il nous restait de lui. J'ai fait faire cette copie pour que personne ne sache.\n\nJe n'ai pas eu le courage de l'avouer devant tout le monde ce matin. Alors je l'ai pris, comme une voleuse, pour qu'on ne le démasque pas le jour de ton mariage.\n\nPardonne-moi. Les pierres sont fausses, mais tout ce que je te souhaite est vrai.\n\nMamie" }
    },

    events: [
      { on: 'home', delay: 9000, app: 'messages', thread: 'camille', title: 'Camille', text: 'Les gendarmes gardent Margot jusqu\'à 15 h au moins.',
        msg: { from: 'them', t: "Yanis, c'est toi qui as le tel de Margot ? Les gendarmes la gardent jusqu'à 15 h au moins. Après, je crois que j'annule.", h: '11:32' } },
      { on: 'unlock:album', delay: 3500, app: 'messages', thread: 'jonas', title: 'Jonas', text: "J'ai dit la vérité aux gendarmes.",
        msg: { from: 'them', t: "Margot, si tu lis ça : j'ai dit la vérité aux gendarmes. J'étais sur la terrasse, au téléphone avec Lucky Pari. Pardon de t'avoir demandé de mentir.", h: '11:58' } },
      { on: 'unlock:key', delay: 3000, app: 'messages', thread: 'solange', title: 'Solange Roche', text: 'Ce n\'est pas juste. Je dirai tout à Camille.',
        msg: { from: 'them', t: "Margot, je sais ce qu'on vous reproche. Ce n'est pas juste, et c'est ma faute. Je dirai tout à Camille ce soir, après le oui. Pardonnez-moi.", h: '12:10', clue: 'aveu' } }
    ],

    notifications: [
      { app: 'messages', title: 'Camille', text: 'Je crois que je vais tout annuler.', time: '10:58' },
      { app: 'phone', title: 'Appels manqués', text: 'Gendarmerie de Cassis, Solange Roche', time: '08:12' },
      { app: 'key', title: 'Kéy', text: 'Chambre 4 : porte ouverte depuis 9 h.', time: '09:00' },
      { app: 'mail', title: 'Bijouterie Castel', text: 'Re : Devis nettoyage collier Roche', time: 'Hier' },
      { app: 'album', title: 'Album partagé', text: 'Salomé Photo a ajouté 6 photos.', time: 'Hier' }
    ],

    home: ['messages', 'mail', 'photos', 'album', 'agenda', 'plans', 'notes', 'lueur', 'key', 'azur', 'meteo', 'reglages'],
    dock: ['phone', 'messages', 'photos', 'carnet'],

    apps: {
      messages: { name: 'Messages', type: 'messages', threads: [
        { id: 'camille', name: 'Camille (mariée)', color: '#d86f8a', unread: 1, preview: 'Je crois que je vais tout annuler.', when: '10:58', msgs: [
          { day: 'Mercredi 16 décembre' },
          { from: 'them', t: "Tu as pensé à la place de Mamie ? Pas trop près des enceintes 😅", h: '18:02' },
          { from: 'me', t: "Bout de table côté oliviers, au calme. Promis.", h: '18:10' },
          { from: 'them', t: "Merci. Elle est fragile en ce moment. Tu savais qu'elle a failli perdre Le Cabanon, son restaurant, en 2011, après la mort de Papi ? Elle n'en parle jamais. Elle se ferme dès qu'on aborde cette année-là.", h: '18:14', clue: 'cabanon' },
          { day: 'Jeudi 17 décembre' },
          { from: 'them', t: "Jonas m'a juré qu'il avait arrêté les paris en ligne. Si tu le vois avec son téléphone collé à l'oreille ce week-end, tu me dis ?", h: '09:40' },
          { from: 'me', t: "Je ne suis pas sa baby-sitter 😄 Mais d'accord.", h: '09:45' },
          { day: 'Vendredi 18 décembre' },
          { from: 'them', t: "Le collier est dans son coffret sur la commode de la chambre 4. J'ai créé un code « Mamie » pour Solange : elle vient me coiffer demain à 8 h.", h: '18:05', clue: 'code_mamie' },
          { from: 'me', t: "Parfait. L'expert passe à 9 h, je l'accueillerai.", h: '18:07' },
          { day: 'Samedi 19 décembre' },
          { from: 'them', t: "MARGOT. LE COFFRET EST VIDE. LE COLLIER A DISPARU.", h: '00:40', clue: 'disparu' },
          { from: 'them', t: "J'ai appelé les gendarmes.", h: '00:52' },
          { from: 'them', t: "Ils disent que c'est forcément quelqu'un qui avait un code. Toi, Jonas ou Mamie. Mamie ?? Sérieusement ??", h: '08:20' },
          { from: 'them', t: 'Je crois que je vais tout annuler.', h: '10:58' }
        ] },
        { id: 'solange', name: 'Solange Roche', color: '#b28a5c', preview: 'Merci, Margot.', when: 'Ven.', msgs: [
          { day: 'Jeudi 17 décembre' },
          { from: 'them', t: "Bonjour Margot. Cette expertise de samedi matin, est-elle vraiment nécessaire ? Je trouve cela si triste, comme si l'on doutait de nous.", h: '11:02', clue: 'solange_reticente' },
          { from: 'me', t: "Je comprends, Solange. C'est la mère d'Adrien qui l'exige : sans expertise, l'assureur ne couvre pas le collier pendant le voyage de noces.", h: '11:30' },
          { from: 'them', t: 'Je vois.', h: '11:31' },
          { from: 'them', t: "Et si on la faisait après le mariage ?", h: '11:45' },
          { from: 'me', t: "J'ai demandé, ils refusent. Désolée.", h: '12:10' },
          { day: 'Vendredi 18 décembre' },
          { from: 'them', t: "À quelle heure passera-t-on au dessert, ce soir ?", h: '19:30', clue: 'solange_dessert' },
          { from: 'me', t: "Vers 22 h, avec le feu d'artifice sur la terrasse. Tout le monde sera dehors.", h: '19:34' },
          { from: 'them', t: "Merci. Autre chose : ma boîte à couture, sur la table des cadeaux. Elle doit être remise à Camille APRÈS la cérémonie, pas avant. C'est très important.", h: '19:36', clue: 'boite' },
          { from: 'me', t: "C'est noté, je la garde à l'œil.", h: '19:40' },
          { from: 'them', t: 'Merci, Margot.', h: '19:41' }
        ] },
        { id: 'yanis', name: 'Yanis (assistant)', color: '#2b8f72', preview: "Les gendarmes sont au portail…", when: '07:55', msgs: [
          { day: 'Vendredi 18 décembre' },
          { from: 'them', t: 'Traiteur arrivé, on sert le plat à 20 h 45 ?', h: '19:58' },
          { from: 'me', t: 'Oui. Et garde les bougies du fond allumées, le mistral les souffle.', h: '20:01' },
          { from: 'them', t: "Mamie Solange monte, elle dit qu'elle va chercher son châle 🧣", h: '21:44', clue: 'yanis_monte' },
          { from: 'them', t: 'Elle est redescendue. Dessert dans 5 min ?', h: '21:58' },
          { from: 'me', t: 'Go. Préviens l\'artificier.', h: '21:59' },
          { from: 'them', t: 'Feu d\'artifice dans 3, 2, 1… 🎆', h: '22:04' },
          { day: 'Samedi 19 décembre' },
          { from: 'them', t: "Les gendarmes sont au portail. Ils demandent après toi…", h: '07:55' }
        ] },
        { id: 'jonas', name: 'Jonas Roche', color: '#5b6cff', unread: 1, preview: "Ils pensent que c'est moi ou toi.", when: '09:10', msgs: [
          { day: 'Jeudi 10 décembre' },
          { from: 'them', t: "Margot, je sais que c'est gênant… tu pourrais m'avancer 300 € ? Je te rends tout en janvier. N'en parle pas à Camille.", h: '22:41' },
          { from: 'me', t: 'Viré. Mais c\'est la dernière fois.', h: '23:05' },
          { day: 'Vendredi 18 décembre' },
          { from: 'them', t: "Si on te demande, j'étais en cuisine avec toi vers 21 h 45. Stp.", h: '22:30', clue: 'jonas_alibi' },
          { from: 'me', t: 'Pourquoi ?', h: '22:31' },
          { from: 'them', t: "Je t'expliquerai. C'est pas ce que tu crois.", h: '22:31' },
          { day: 'Samedi 19 décembre' },
          { from: 'them', t: "Margot je suis désolé. Ils pensent que c'est moi ou toi.", h: '09:10' }
        ] },
        { id: 'adrien', name: 'Adrien (marié)', color: '#8e8e93', preview: "Ma mère ne lâchera pas.", when: 'Mer.', msgs: [
          { day: 'Mercredi 16 décembre' },
          { from: 'them', t: "Ma mère insiste pour l'expertise samedi 9 h. Son assureur ne couvre pas le collier sans ça. Désolé, je sais que ça froisse la famille de Camille.", h: '14:20' },
          { from: 'me', t: "Je m'en occupe. Je préviens Solange avec douceur.", h: '14:35' },
          { from: 'them', t: 'Merci. Ma mère ne lâchera pas.', h: '14:36' }
        ] },
        { id: 'salome', name: 'Salomé Photo', color: '#e06d3c', preview: 'Album en ligne 📸', when: 'Ven.', msgs: [
          { day: 'Vendredi 18 décembre' },
          { from: 'them', t: "Je mets mes photos du dîner dans l'album partagé au fur et à mesure, comme d'hab. Mot de passe : le prénom du chien des mariés + 2026, tout attaché, en minuscules 😉", h: '19:12' },
          { from: 'me', t: 'Parfait, merci !', h: '19:13' },
          { from: 'them', t: 'Album en ligne 📸 6 photos du dîner, le reste demain.', h: '23:40' }
        ] },
        { id: 'traiteur', name: 'Maison Sauvaire', color: '#7a6a5a', preview: 'Livraison confirmée samedi 14 h.', when: 'Jeu.', msgs: [
          { day: 'Jeudi 17 décembre' },
          { from: 'them', t: 'Bonjour Margot, livraison du cocktail confirmée samedi 14 h à la villa. 120 pièces salées, 80 sucrées. Bonne journée !', h: '10:05' }
        ] },
        { id: 'maman', name: 'Maman', color: '#c76b98', preview: 'Tu manges au moins ?', when: 'Mer.', msgs: [
          { day: 'Mercredi 16 décembre' },
          { from: 'them', t: 'Tu rentres pour Noël ou tu as encore un mariage ? Tu manges au moins ?', h: '20:10' },
          { from: 'me', t: 'Je rentre le 23 ! Promis. Et oui je mange 😄', h: '21:02' }
        ] }
      ] },

      phone: { name: 'Téléphone', type: 'phone', badge: 4, calls: [
        { name: 'Gendarmerie de Cassis', missed: true, when: '08:12', detail: 'Appel manqué · samedi 08:12' },
        { name: 'Solange Roche', missed: true, when: '07:58', detail: 'Appel manqué · samedi 07:58 · message vocal' },
        { name: 'Camille (mariée)', n: 3, missed: true, when: '00:44', detail: 'Appels manqués · samedi 00:41, 00:43, 00:44' },
        { name: 'Bijouterie Castel', missed: true, when: 'Ven.', detail: 'Appel manqué · vendredi 18:19 · message vocal' },
        { name: 'Maison Sauvaire', when: 'Ven.', detail: 'Appel entrant · vendredi 16:02 · 4 min' },
        { name: 'Cabinet Leroux Assurances', out: true, when: 'Jeu.', detail: 'Appel sortant · jeudi 12:00 · 6 min' },
        { name: 'Maman', when: 'Mer.', detail: 'Appel entrant · mercredi 20:30 · 18 min' }
      ], voicemail: [
        { from: 'Solange Roche', when: 'Sam. 07:58', len: '0:24', clue: 'solange_appel', text: "Margot, c'est Solange Roche. On me dit que les gendarmes sont venus pour vous. Je… rappelez-moi, s'il vous plaît. Il faut que je vous parle avant la cérémonie." },
        { from: 'Bijouterie Castel', when: 'Ven. 18:20', len: '0:19', clue: 'castel_appel', text: "Bonjour, ici la bijouterie Castel, au sujet du collier Roche. Je vous ai envoyé un mail, il y a une petite subtilité dans nos archives. Rappelez-nous avant samedi, s'il vous plaît." }
      ] },

      mail: { name: 'Mail', type: 'mail', folders: {
        inbox: { name: 'Réception', items: [
          { id: 'c1', from: 'Bijouterie Castel', subj: 'Re : Devis nettoyage collier Roche', when: 'Hier', unread: true, clue: 'copie_2011',
            body: "Bonjour Madame Delmas,\n\nMerci pour votre photo. Avant d'établir le devis de nettoyage, nous avons consulté nos archives et retrouvé une fiche au nom de Mme Solange Roche, datée du **14 mars 2011** :\n\n« Réalisation d'une **copie** du collier de famille (strass et argent rhodié), à l'identique, sur photo et moulage. »\n\nPourriez-vous nous préciser s'il s'agit de nettoyer **la copie ou l'original** ? Les tarifs et le temps nécessaire ne sont pas les mêmes.\n\nBien cordialement,\nAnne Castel\nBijouterie Castel, Marseille 6e" },
          { id: 'c2', from: 'Cabinet Leroux Assurances', subj: 'Expertise collier — samedi 19 déc. 9 h', when: 'Jeu.', clue: 'expertise',
            body: "Madame,\n\nÀ la demande de Mme Valette, nous confirmons l'expertise du collier de la famille Roche **samedi 19 décembre à 9 h 00**, à la Villa Les Pins, avant la cérémonie.\n\nSans ce certificat, le bijou ne pourra pas être couvert par le contrat « Voyage » des époux.\n\nNotre expert, M. Garnier, se présentera au portail.\n\nCabinet Leroux Assurances" },
          { id: 'c3', from: 'Hélène Ferrand', subj: 'Villa Les Pins — accès et codes', when: '14 déc.', clue: 'ferrand',
            body: "Bonjour Margot,\n\nPour votre week-end à la villa :\n\n— Portail : 0412B\n— Chaque chambre a sa serrure Kéy. Vous pouvez créer des codes invités depuis l'application.\n— **Le code administrateur de l'application Kéy est l'année de construction de la villa (gravée sur la plaque du portail), suivie du numéro de la chambre nuptiale.** Je préfère ne pas l'écrire en clair.\n\nLe journal de toutes les ouvertures est conservé 30 jours dans l'application.\n\nBon mariage à tous !\nHélène Ferrand, propriétaire" },
          { id: 'c4', from: 'Camille Roche', subj: 'Le programme du week-end ♥', when: '12 déc.',
            body: "Vendredi\n19 h 30 — dîner de répétition sous les pins\n22 h — dessert et feu d'artifice\n\nSamedi\n8 h — coiffure (Mamie !)\n9 h — expertise du collier (merci la belle-mère…)\n16 h — cérémonie\n19 h — cocktail et dîner\n\nMerci Margot, tu es la meilleure." },
          { id: 'c5', from: 'Artifices du Sud', subj: 'Confirmation tir du 18/12 — 22 h', when: '11 déc.', body: "Tir confirmé vendredi 18 décembre à 22 h depuis la pointe de la terrasse. Annulation possible jusqu'à 18 h en cas de mistral supérieur à 80 km/h." },
          { id: 'c6', from: 'Les Jardins d\'Eva', subj: 'Votre bouquet de mariée', when: '10 déc.', body: "Bonjour Margot, le bouquet (roses blanches, olivier, lavande) sera prêt samedi à 13 h. Bises, Eva" },
          { id: 'c7', from: 'Mariages & Provence', subj: 'Salon des mariés — 17 janvier', when: '8 déc.', body: "Réservez votre stand au salon des mariés d'Aix-en-Provence, le 17 janvier 2027." }
        ] },
        sent: { name: 'Envoyés', items: [
          { id: 'e1', from: 'À : Bijouterie Castel', subj: 'Devis nettoyage collier Roche', when: 'Jeu.', body: "Bonjour,\n\nPourriez-vous me faire un devis pour nettoyer ce collier avant un mariage samedi ? Photo jointe.\n\nMargot Delmas — Événements\n\n📎 collier_roche.jpg" },
          { id: 'e2', from: 'À : Cabinet Leroux Assurances', subj: 'Re : Expertise', when: 'Jeu.', body: "Bonjour,\n\nLa famille Roche demande s'il serait possible de décaler l'expertise après la cérémonie ?\n\nMargot Delmas" }
        ] },
        trash: { name: 'Corbeille', items: [
          { id: 'x1', from: 'Lucky Pari', subj: 'Jonas vous a parrainé : 10 € offerts !', when: '3 déc.', body: "Votre ami Jonas vous invite à rejoindre Lucky Pari. 10 € offerts pour votre premier pari !" }
        ] }
      } },

      photos: { name: 'Photos', type: 'photos', items: [
        { id: 'gifts', art: P('gifts'), title: 'Table des cadeaux', date: 'Vendredi 18 déc. · 18:31', place: 'Villa Les Pins, Cassis', clue: 'gifts_photo' },
        { id: 'setup', art: P('setup'), title: 'Installation du dîner', date: 'Vendredi 18 déc. · 17:40', place: 'Villa Les Pins, Cassis' },
        { id: 'gate', art: P('gate'), title: 'Portail', date: 'Vendredi 18 déc. · 16:32', place: 'Villa Les Pins, Cassis', clue: 'plaque' },
        { id: 'necklace', art: P('necklace'), title: 'Collier Roche', date: 'Jeudi 17 déc. · 10:12', place: 'Cassis', note: 'Photo envoyée à la bijouterie Castel pour un devis de nettoyage.' },
        { id: 'plan', art: P('plan'), title: 'Plan des chambres', date: 'Mercredi 16 déc. · 16:05', place: 'Agence, Marseille', clue: 'plan' },
        { id: 'cake', art: P('cake'), title: 'Dégustation', date: 'Mardi 15 déc. · 15:20', place: 'Maison Sauvaire, Aubagne' },
        { id: 'flowers', art: P('flowers'), title: 'Bouquet (essai)', date: 'Lundi 14 déc. · 11:48', place: 'Les Jardins d\'Eva, Cassis' },
        { id: 'calanque', art: P('calanque'), title: 'Repérage', date: 'Samedi 12 déc. · 14:03', place: 'Calanque de Port-Miou' },
        { id: 'port', art: P('wall'), title: 'Port de Cassis', date: 'Vendredi 11 déc. · 19:22', place: 'Cassis' }
      ] },

      album: { name: 'Album', type: 'photos', title: 'Album partagé', sub: 'Mariage C & A · partagé par Salomé Photo · 6 photos',
        lock: { text: true, code: 'biscotte2026', key: 'album', title: 'Album protégé', sub: 'Mariage C & A · partagé par Salomé Photo', hint: 'Le prénom du chien des mariés + 2026', btn: 'Ouvrir l\'album' },
        items: [
          { id: 'a1', art: P('setup'), title: 'Avant les invités', date: 'Vendredi 18 déc. · 19:20', place: 'Villa Les Pins · Salomé Photo' },
          { id: 'a2', art: P('toast'), title: 'Le toast', date: 'Vendredi 18 déc. · 21:38', place: 'Villa Les Pins · Salomé Photo', clue: 'chale', note: 'Au centre, Solange Roche, son châle clair sur les épaules.' },
          { id: 'a3', art: P('terrace'), title: 'Sur la terrasse', date: 'Vendredi 18 déc. · 21:50', place: 'Villa Les Pins · Salomé Photo', clue: 'jonas_terrasse', note: 'Jonas, seul au bout de la terrasse, téléphone à l\'oreille.' },
          { id: 'a4', art: P('giftnight'), title: 'Détail', date: 'Vendredi 18 déc. · 21:57', place: 'Villa Les Pins · Salomé Photo', clue: 'giftnight', note: 'Table des cadeaux. Une main âgée, une bague, sur la boîte à couture.' },
          { id: 'a5', art: P('fireworks'), title: 'Feu d\'artifice', date: 'Vendredi 18 déc. · 22:06', place: 'Villa Les Pins · Salomé Photo' },
          { id: 'a6', art: P('cake'), title: 'Le dessert', date: 'Vendredi 18 déc. · 22:20', place: 'Villa Les Pins · Salomé Photo' }
        ] },

      agenda: { name: 'Agenda', type: 'agenda', start: '2026-12', months: ['2026-11', '2026-12', '2027-01'], events: [
        { d: '2026-11-14', h: '15:00', t: 'Mariage Bensaïd — Aix', color: '#e06d3c' },
        { d: '2026-11-28', h: '16:00', t: 'Mariage Lopez — La Ciotat', color: '#e06d3c' },
        { d: '2026-12-12', h: '14:00', t: 'Repérage calanques (photos)', color: '#2b8f72' },
        { d: '2026-12-14', h: '11:30', t: 'Essai bouquet — Jardins d\'Eva', color: '#2b8f72' },
        { d: '2026-12-15', h: '15:00', t: 'Dégustation — Maison Sauvaire', color: '#2b8f72' },
        { d: '2026-12-17', h: '10:00', t: 'Photo du collier → devis bijouterie Castel', color: '#8e8e93' },
        { d: '2026-12-18', h: '16:30', t: 'Installation villa', place: 'Villa Les Pins', color: '#2b8f72' },
        { d: '2026-12-18', h: '19:30', t: 'Dîner de répétition Roche-Valette', place: 'Villa Les Pins', color: '#e06d3c' },
        { d: '2026-12-18', h: '22:00', t: 'Dessert + feu d\'artifice', color: '#e06d3c' },
        { d: '2026-12-19', h: '08:00', t: 'Coiffure Camille (Solange)', place: 'Chambre 4', color: '#d86f8a' },
        { d: '2026-12-19', h: '09:00', t: 'Expertise du collier — Cabinet Leroux', place: 'Villa Les Pins', color: '#ff9f0a', clue: 'expertise' },
        { d: '2026-12-19', h: '16:00', t: 'Cérémonie Camille & Adrien', place: 'Villa Les Pins', color: '#e06d3c' },
        { d: '2026-12-23', h: 'Journée', t: 'Chez Maman 🎄', color: '#c76b98' },
        { d: '2027-01-17', h: '10:00', t: 'Salon des mariés — Aix', color: '#8e8e93' }
      ] },

      plans: { name: 'Plans', type: 'plans', water: 'Port de Cassis',
        places: [
          { id: 'villa', name: 'Villa Les Pins', sub: 'Avenue des Calanques, Cassis', x: 120, y: 150, fav: true },
          { id: 'port', name: 'Port de Cassis', sub: 'Quai des Baux', x: 230, y: 270 },
          { id: 'gend', name: 'Gendarmerie', sub: 'Cassis', x: 300, y: 120 },
          { id: 'eva', name: "Les Jardins d'Eva", sub: 'Fleuriste · Cassis', x: 330, y: 200, fav: true },
          { id: 'sauvaire', name: 'Maison Sauvaire', sub: 'Traiteur · Aubagne', x: 380, y: 60, fav: true },
          { id: 'castel', name: 'Bijouterie Castel', sub: 'Marseille 6e · à 25 km', x: 40, y: 50, fav: true }
        ],
        searches: ['Bijouterie Castel Marseille', 'Villa Les Pins Cassis', 'Gendarmerie Cassis horaires', 'Artifices du Sud'],
        history: [
          { day: 'Samedi 19 décembre', items: [
            { h: '00:45', p: 'villa', t: 'Villa Les Pins (nuit sur place)' },
            { h: '08:05', p: 'gend', t: 'Gendarmerie de Cassis' }
          ] },
          { day: 'Vendredi 18 décembre', items: [
            { h: '15:10', p: 'eva', t: "Les Jardins d'Eva · 20 min" },
            { h: '16:30', p: 'villa', t: 'Villa Les Pins' }
          ] },
          { day: 'Jeudi 17 décembre', items: [
            { h: '09:30', p: 'villa', t: 'Villa Les Pins · photo du collier' },
            { h: '14:00', p: 'sauvaire', t: 'Maison Sauvaire' }
          ] }
        ] },

      notes: { name: 'Notes', type: 'notes', items: [
        { id: 'codes', title: 'Codes villa', when: '14/12', body: "Portail : 0412B\nWifi : pins-1928-wifi (?) → demander\nKéy admin : année de la villa + n° de la chambre nuptiale (cf. mail de Mme Ferrand). Jamais retenu, toujours chercher 🙃\n\nCodes invités créés par Camille elle-même." },
        { id: 'deroule', title: 'Déroulé vendredi', when: '17/12', body: "16 h 30 installation\n18 h 30 table des cadeaux\n19 h 30 accueil, apéritif sous les pins\n20 h 45 plat\n22 h dessert + feu d'artifice (si mistral < 80)\n23 h 30 fin, rangement" },
        { id: 'check', title: 'Checklist Roche-Valette', when: '16/12', body: "✓ traiteur\n✓ fleurs\n✓ artificier\n✓ photographe (Salomé)\n✓ plan de table — Mamie loin des enceintes\n✓ expertise collier samedi 9 h (Solange pas ravie)\n☐ discours de Jonas : le relire ?!\n☐ boîte à couture de Solange → APRÈS la cérémonie" },
        { id: 'idees', title: 'Idées déco 2027', when: '02/12', body: "Olivier + lin naturel\nBougies en verre recyclé\nMenus calligraphiés\nPhotobooth vintage" },
        { id: 'perso', title: 'Pour moi', when: '30/11', body: "Prendre un vrai jour de repos en janvier.\nDire non plus souvent.\nArrêter de prêter de l'argent (Jonas…)." }
      ] },

      lueur: { name: 'Lueur', type: 'social', me: { handle: 'margot.events', name: 'Margot Delmas — Événements', bio: 'Wedding planner · Marseille & Calanques\nMariages qui sentent le pin et le sel', followers: '3 480', following: '402' },
        feed: [
          { who: 'camille.roche', color: '#d86f8a', when: '15 déc.', art: P('dog'), text: "Biscotte, garçon d'honneur officiel. Il a déjà essayé de manger son nœud papillon 🐶🎀", likes: 211, comments: [['adrien.valette', 'Le vrai patron du mariage'], ['margot.events', 'Je lui prévois un coussin au premier rang 😄']] },
          { who: 'jonas.roche', color: '#5b6cff', when: '17 déc.', art: P('chips'), text: 'All in ce soir 🃏🔥 #luckypari', likes: 12, comments: [['camille.roche', 'Jonas. Tu avais promis.']] },
          { who: 'salome.photo', color: '#e06d3c', when: 'Hier', art: P('setup'), text: 'Golden hour sous les pins avant un dîner de répétition 🌲✨', likes: 340, comments: [['margot.events', 'Merci pour ce soir ❤️']] }
        ],
        posts: [
          { when: 'Hier', art: P('gifts'), text: 'Les derniers détails avant le grand jour ✨', likes: 154, comments: [['camille.roche', 'Tout est parfait ❤️']] },
          { when: '14 déc.', art: P('flowers'), text: 'Essai du bouquet : roses blanches, olivier, lavande. 🌿', likes: 233, comments: [] },
          { when: '12 déc.', art: P('calanque'), text: 'Repérage photo. Décembre, et toujours cette eau.', likes: 401, comments: [] }
        ] },

      key: { name: 'Kéy', type: 'locks', property: 'Villa Les Pins · Cassis', status: '7 serrures · 6 codes actifs',
        lock: { code: '19284', key: 'key', len: 5, title: 'Kéy · accès administrateur', hint: 'Code administrateur (5 chiffres)' },
        doors: [
          { name: 'Portail', state: 'Fermé' },
          { name: 'Chambre 1', state: 'Fermée' },
          { name: 'Chambre 2', state: 'Fermée' },
          { name: 'Chambre 3', state: 'Fermée' },
          { name: 'Chambre 4', state: 'Ouverte depuis 09:00 (gendarmerie)', open: true },
          { name: 'Chambre 5', state: 'Fermée' },
          { name: 'Pool house', state: 'Fermé' }
        ],
        log: [
          { day: 'Samedi 19 décembre', items: [
            { h: '09:00', door: 'Chambre 4', who: 'Ouverture manuelle (clé de secours)' },
            { h: '00:31', door: 'Chambre 4', who: 'Code « Camille »' }
          ] },
          { day: 'Vendredi 18 décembre', items: [
            { h: '23:48', door: 'Chambre 2', who: 'Code « Jonas »' },
            { h: '23:15', door: 'Chambre 1', who: 'Code « Mamie »' },
            { h: '21:51', door: 'Chambre 4', who: 'Fermeture automatique' },
            { h: '21:47', door: 'Chambre 4', who: 'Code « Mamie »', alert: true, clue: 'log_mamie' },
            { h: '19:10', door: 'Chambre 4', who: 'Code « Camille »' },
            { h: '18:02', door: 'Chambre 4', who: 'Code « Camille »' },
            { h: '17:20', door: 'Portail', who: 'Code « Margot (admin) »' },
            { h: '16:31', door: 'Portail', who: 'Code « Margot (admin) »' }
          ] }
        ],
        codes: [
          { who: 'Margot (admin)', role: 'Administratrice', scope: 'Toutes les portes', last: 'vendredi 17:20 · Portail', clue: 'margot_code' },
          { who: 'Camille', role: 'Invitée', scope: 'Chambre 4, portail', last: 'samedi 00:31 · Chambre 4' },
          { who: 'Mamie', role: 'Invitée · créé par Camille le 18 déc.', scope: 'Chambres 1 et 4', last: 'vendredi 23:15 · Chambre 1' },
          { who: 'Jonas', role: 'Invité', scope: 'Chambre 2', last: 'vendredi 23:48 · Chambre 2' },
          { who: 'Parents Roche', role: 'Invités', scope: 'Chambre 3', last: 'vendredi 23:30 · Chambre 3' },
          { who: 'Adrien', role: 'Invité', scope: 'Pool house', last: 'vendredi 23:55 · Pool house' }
        ] },

      azur: { name: 'Azur Pro', type: 'bank', bank: 'Azur Pro', account: 'Margot Delmas Événements', number: '•• 7710', balance: '8 214,60', color: '#2c7be5', clue: 'jonas_paris',
        tx: [
          { day: 'Jeudi 17 décembre', items: [['ARTIFICES DU SUD', '-900,00', 'Acompte feu d\'artifice']] },
          { day: 'Mardi 15 décembre', items: [['MAISON SAUVAIRE', '-2 800,00', 'Traiteur · acompte']] },
          { day: 'Lundi 14 décembre', items: [['LES JARDINS D\'EVA', '-640,00', 'Fleurs']] },
          { day: 'Jeudi 10 décembre', items: [['VIR J. ROCHE', '-300,00', 'Prêt personnel · « à rembourser en janvier »', true]] },
          { day: 'Lundi 7 décembre', items: [['VIR ROCHE-VALETTE', '+6 000,00', 'Solde prestation mariage']] },
          { day: 'Lundi 30 novembre', items: [['VIR LOPEZ', '+4 200,00', 'Mariage La Ciotat']] }
        ] },

      meteo: { name: 'Météo', type: 'weather', cities: [
        { name: 'Cassis', t: 13, sky: 'Mistral fort', hi: 15, lo: 8, days: [['Dim', 'Soleil', 14], ['Lun', 'Mistral', 12], ['Mar', 'Soleil', 15]] },
        { name: 'Marseille', t: 14, sky: 'Ensoleillé', hi: 16, lo: 9, days: [['Dim', 'Soleil', 15], ['Lun', 'Vent', 13], ['Mar', 'Soleil', 16]] }
      ] },

      reglages: { name: 'Réglages', type: 'settings', privacy: 'Normale', owner: { name: 'Margot Delmas', sub: 'Identifiant, iCloud+ et achats' }, ice: { name: 'Maman', rel: 'Mère' } },

      carnet: { name: 'Carnet', type: 'notebook' }
    }
  });
})();
