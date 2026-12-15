/* =====================================================================
   TRACES — Dossier 01 : « Le banc de la gare de Lyon »
   Toutes les personnes, lieux, comptes et messages sont fictifs.

   Pour créer une nouvelle enquête : copier ce fichier, changer l'id,
   remplir les mêmes sections, puis l'ajouter dans index.html.
   ===================================================================== */
(function () {
  // Rendez-vous du mardi avec « M. » (du 20 octobre au 15 décembre 2026)
  var tuesdays = ['2026-10-20', '2026-10-27', '2026-11-03', '2026-11-10', '2026-11-17', '2026-11-24', '2026-12-01', '2026-12-08', '2026-12-15'];

  window.TRACES_CASES = window.TRACES_CASES || [];
  window.TRACES_CASES.push({
    id: 'nora',
    number: '01',
    title: 'Le banc de la gare de Lyon',
    pitch: "Nora Vidal, 32 ans, illustratrice, n'est pas rentrée chez elle vendredi soir. Son téléphone a été retrouvé sur un banc de la gare de Lyon. Sa sœur te le confie.",
    owner: 'Nora',
    today: { label: 'dimanche 13 décembre', short: 'Dim. 13 déc.', iso: '2026-12-13' },
    battery: 14,
    pin: '1407',
    cover: 'seine',
    people: {
      'Julien': 'people/julien', 'Inès': 'people/ines', 'ines.v': 'people/ines',
      'Clara Atelier': 'people/clara', 'Clara Benali': 'people/clara', 'clara.benali': 'people/clara', 'Clara': 'people/clara',
      'Nora Vidal': 'people/nora', 'nora.dessine': 'people/nora'
    },
    wallpaper: 'lighthouse',
    widgets: { next: { t: 'Brunch — Chez Lulu', h: '11:30' }, weather: { city: 'Paris', t: '6°', sky: 'Pluie fine', range: 'Max. 8° Min. 3°' } },

    /* ---------- Introduction (messages d'Inès au joueur) ---------- */
    intro: {
      from: 'Inès',
      lines: [
        "C'est Inès. Merci d'être venu·e si vite.",
        "Les objets trouvés de la gare de Lyon m'ont appelée hier soir : le téléphone de Nora était posé sur un banc du hall 1. Je suis son contact d'urgence.",
        "Julien, son mari, a signalé sa disparition à la police. Il voulait récupérer le téléphone. Je ne le lui ai pas dit que je l'avais.",
        "Je n'arrive pas à réfléchir. Toi, tu sauras regarder là-dedans mieux que moi.",
        "Son code, c'est la date d'anniversaire de Pixel, son chat : le 14 juillet. Donc 1407.",
        "Trouve ce qui lui est arrivé. S'il te plaît."
      ]
    },

    /* ---------- Indices à noter dans le carnet ---------- */
    clues: {
      julien_sait: { title: "Julien sait toujours où elle est", text: "Le 1er décembre, Nora dit qu'elle est « au café ». Julien répond aussitôt : « Je vois que t'es rue Oberkampf. »", src: 'Messages · Julien' },
      gare_julien: { title: "« Pourquoi t'es à la gare de Lyon ? »", text: "Vendredi à 19 h 02, Julien sait que Nora est à la gare de Lyon alors qu'elle lui avait dit aller au vernissage de Clara, à République.", src: 'Messages · Julien' },
      julien_galerie: { title: "Julien est allé la chercher", text: "Clara raconte que Julien est passé à la galerie vendredi soir pour chercher Nora, « l'air bizarre ».", src: 'Messages · Clara' },
      ines_message: { title: "Un message pour Inès", text: "Vendredi matin, Nora écrit à sa sœur : « Si un jour tu as mon téléphone entre les mains, tu sauras quoi faire. »", src: 'Messages · Inès' },
      croquettes: { title: "Pixel confié à Inès", text: "Jeudi, Nora fait livrer trois sacs de croquettes chez Inès et lui demande de garder le chat « quelque temps ».", src: 'Messages · Inès / Cabas' },
      journal: { title: "« Ce qu'il dit »", text: "Une note où Nora consigne, dates à l'appui, des phrases de Julien : « Ton argent c'est notre argent », « Si tu me quittes, je saurai toujours où tu es ».", src: 'Notes' },
      agenda_m: { title: "« M. », tous les mardis à 18 h 30", text: "Depuis le 20 octobre, Nora voit chaque mardi une personne notée « M. » au Café Ondine. Julien a remarqué ces rendez-vous.", src: 'Agenda' },
      phare_logo: { title: "Le prospectus du Café Ondine", text: "Sur la photo des deux tasses, au Café Ondine, un prospectus dépasse : « Le Phare — écoute & accompagnement ». La deuxième tasse porte une trace de rouge à lèvres.", src: 'Photos · 1er déc.' },
      billet_lyon: { title: "Un billet de train pour Lyon", text: "Train 6611, vendredi 11 décembre, 19 h 04, gare de Lyon → Lyon Part-Dieu. Payé jeudi avec la carte du compte joint.", src: 'Mail · RailFrance' },
      hotel_lyon: { title: "Une nuit d'hôtel à Lyon", text: "Hôtel Bellecour, nuit du 11 au 12 décembre, « arrivée tardive notée ». Payé aussi avec la carte commune.", src: 'Mail · Hôtel Bellecour' },
      localiz: { title: "Localiz : Julien la suit", text: "Le téléphone partage sa position en permanence avec Julien depuis le 3 mars. 143 consultations cette semaine, dont 47 vendredi.", src: 'Localiz / Mail' },
      retraits: { title: "Des retraits réguliers", text: "Un retrait de 200 € en liquide chaque semaine sur le compte joint depuis fin novembre. Julien les a remarqués.", src: 'Azur · compte joint' },
      rib: { title: "Un nouveau RIB", text: "Hugo, de la médiathèque de Pantin, confirme que les factures de Nora seront désormais payées sur son « nouveau compte (Nébula) ». En octobre, elles arrivaient encore sur le compte joint.", src: 'Mail · Hugo Lemaire' },
      kerbel: { title: "Le phare de Kerbel, 2009", text: "Une vieille photo scannée : le phare de Kerbel, août 2009, avec l'écriture de leur mère : « mes deux mouettes ».", src: 'Photos' },
      maman_60: { title: "Maman aurait eu 60 ans", text: "Le 9 décembre 2026, la mère de Nora et d'Inès aurait eu 60 ans.", src: 'Agenda / Messages · Inès' },
      nebula_mail: { title: "Un compte secret", text: "Dans la corbeille : « Bienvenue chez Nébula ». Un compte personnel ouvert le 4 novembre, protégé par un code à 6 chiffres.", src: 'Mail · Corbeille' },
      rouleo: { title: "Un billet de car effacé", text: "Dans la corbeille : car Rouléo, vendredi 11 décembre à 19 h 15, gare routière de Bercy → Rennes. Payé avec la carte Nébula.", src: 'Mail · Corbeille' },
      bercy_fav: { title: "Gare routière de Bercy", text: "Ajoutée aux lieux favoris le 7 décembre. Dernière recherche : « Paris → Rennes en car ».", src: 'Plans' },
      rennes_meteo: { title: "La météo de Rennes", text: "Rennes a été ajoutée à l'application Météo le 24 novembre.", src: 'Météo' },
      ice: { title: "Contact d'urgence : Inès", text: "Nora a choisi Inès comme contact d'urgence. C'est elle que les objets trouvés devaient appeler, pas Julien.", src: 'Réglages' },
      planb: { title: "Le Plan B", text: "La note verrouillée de Nora : un compte à son seul nom, un faux billet pour Lyon payé avec la carte commune, ne pas couper Localiz, laisser le téléphone pour Inès.", src: 'Notes · verrouillée' },
      murmure: { title: "« M. », c'est Margaux", text: "Margaux Lenoir, de l'association Le Phare, accompagne Nora depuis octobre. Le plan : car de 19 h 15 à Bercy, une place dans une maison relais à Rennes, et le téléphone laissé à la gare de Lyon pour tromper Localiz.", src: 'Murmure' },
      boulangerie_rennes: { title: "Samedi matin, à Rennes", text: "Samedi 12 décembre à 9 h 12, la carte Nébula paie 3,80 € à la boulangerie du Thabor, à Rennes. Nora est vivante, et à Rennes.", src: 'Nébula' },
      lettre: { title: "La lettre à Inès", text: "« Je ne pars pas avec quelqu'un : je pars de quelqu'un. » Nora est en sécurité et demande à Inès de ne rien dire à Julien.", src: 'Notes · verrouillée' }
    },

    /* ---------- Coups de pouce (carnet) ---------- */
    objectives: [
      { id: 'o_planb', done: 'planb', title: "Une note fermée à clé", steps: [
        "Dans Notes, la note « Plan B » est verrouillée. Son indice parle d'un phare et d'une année.",
        "Une vieille photo, dans Photos, montre un phare. Lis ce qui est écrit dessous et ses informations.",
        "Le mot de passe est « kerbel2009 »." ] },
      { id: 'o_murmure', done: 'murmure', title: "La messagerie cachée", steps: [
        "Le Plan B dit que le code de Murmure est l'année de naissance de leur mère.",
        "Regarde l'agenda du 9 décembre, ou les messages d'Inès de ce jour-là.",
        "Elle aurait eu 60 ans en 2026 : le code est 1966." ] },
      { id: 'o_nebula', done: 'nebula', title: "Le compte à son seul nom", steps: [
        "Le Plan B dit que le code de Nébula est « la date du départ », au format JJMMAA.",
        "Quel jour Nora est-elle partie ? Regarde les derniers messages de Julien.",
        "Vendredi 11 décembre 2026 : le code est 111226." ] },
      { id: 'o_lettre', done: 'lettre', title: "La lettre", steps: [
        "Il reste une note verrouillée, « Pour Inès ». Sa clé, c'est un surnom de famille.",
        "Margaux en parle dans Murmure, et la photo du phare le montre aussi.",
        "Le mot de passe est « mouettes »." ] }
    ],

    /* ---------- Questions finales ---------- */
    questions: [
      { q: "Qu'est-il arrivé à Nora ?", a: 2, options: ["Elle a été enlevée", "Elle est partie avec un amant", "Elle est partie d'elle-même pour échapper à Julien", "Elle a eu un accident"] },
      { q: "Qui est « M. », qu'elle voyait tous les mardis ?", a: 1, options: ["Un amant", "Margaux, d'une association d'aide", "Une professeure de dessin", "Un détective engagé par Julien"] },
      { q: "Où se trouve Nora aujourd'hui ?", a: 1, options: ["À Lyon", "À Rennes", "Chez Inès", "Au phare de Kerbel"] },
      { q: "Pourquoi son téléphone était-il sur un banc de la gare de Lyon ?", a: 2, options: ["On le lui a volé", "Elle l'a oublié en courant prendre son train", "Elle l'a laissé exprès, parce que Julien la suivait avec Localiz", "Julien l'y a déposé pour faire croire à une fugue"] },
      { q: "Comment a-t-elle payé son départ sans que Julien le voie ?", a: 1, options: ["Avec le compte joint", "Avec un compte Nébula où ses clients la payaient", "Inès lui a prêté de l'argent", "Margaux a tout payé"] }
    ],
    ending: {
      title: "Je pars de quelqu'un",
      text: [
        "Nora n'a pas disparu. Elle est partie.",
        "Depuis des mois, Julien contrôlait tout : son argent, ses amies, et sa position à chaque minute grâce à Localiz, installée « pour sa sécurité ». En octobre, Nora a appelé l'association Le Phare. Margaux, la mystérieuse « M. », l'a aidée à préparer son départ.",
        "Elle a ouvert un compte à son seul nom, demandé à ses clients de la payer dessus, confié Pixel à Inès. Jeudi, elle a acheté un billet pour Lyon et une nuit d'hôtel avec la carte commune, pour que Julien les voie et la cherche là-bas.",
        "Vendredi, elle a dit qu'elle allait au vernissage de Clara. À 18 h 47, elle a posé son téléphone sur un banc de la gare de Lyon, sans couper Localiz, puis elle a marché jusqu'à la gare routière de Bercy. À 19 h 15, son car partait pour Rennes.",
        "Elle avait choisi Inès comme contact d'urgence. Elle savait que les objets trouvés l'appelleraient, elle, et pas Julien.",
        "Trois semaines plus tard, Inès reçoit un message d'un numéro inconnu : une photo du phare de Kerbel, sans un mot. Elle répond : « Pixel va bien. Moi aussi. »"
      ],
      letter: { key: 'lettre', title: 'Relire la lettre de Nora', missed: 'Lire la lettre que tu n\'avais pas ouverte' },
      help: "Si toi ou quelqu'un que tu connais vit une situation de contrôle ou de violence dans son couple, en France : 3919 (gratuit, anonyme, 24 h/24). En cas de danger immédiat : 17 ou 112."
    },

    /* ---------- Événements en direct (bannières pendant la partie) ---------- */
    events: [
      { on: 'home', delay: 9000, app: 'messages', thread: 'julien', title: 'Julien', text: "Inès. Je sais que c'est toi qui as son téléphone.",
        msg: { from: 'them', t: "Inès. Je sais que c'est toi qui as son téléphone. Le point est chez toi. Rends-le-moi.", h: '10:31' } },
      { on: 'unlock:planb', delay: 2500, app: 'localiz', title: 'Localiz', text: 'Julien a consulté votre position.' },
      { on: 'unlock:murmure', delay: 4000, app: 'messages', thread: 'julien', title: 'Julien', text: "J'arrive à Montreuil.",
        msg: { from: 'them', t: "J'arrive à Montreuil.", h: '10:52' } }
    ],

    /* ---------- Notifications de l'écran verrouillé ---------- */
    notifications: [
      { app: 'phone', title: 'Appels manqués', text: 'Julien (14)', time: '09:48' },
      { app: 'messages', title: 'Julien', text: 'Rappelle-moi. Tout de suite.', time: '09:47' },
      { app: 'localiz', title: 'Localiz', text: 'Julien a consulté votre position.', time: '09:47' },
      { app: 'nebula', title: 'Nébula', text: 'Nouvelle opération sur votre compte.', time: 'Hier' },
      { app: 'lueur', title: 'Lueur', text: 'clara.benali vous a mentionnée dans une publication.', time: 'Hier' },
      { app: 'mail', title: 'RailFrance', text: 'Votre train 6611 est parti. Bon voyage !', time: 'Ven.' }
    ],

    /* ---------- Applications ---------- */
    home: ['messages', 'mail', 'photos', 'agenda', 'plans', 'notes', 'lueur', 'azur', 'cabas', 'localiz', 'meteo', 'murmure', 'nebula', 'reglages'],
    dock: ['phone', 'messages', 'photos', 'carnet'],

    apps: {
      /* ---------------- MESSAGES ---------------- */
      messages: { name: 'Messages', type: 'messages', badge: 3, threads: [
        { id: 'julien', name: 'Julien', color: '#5b6cff', unread: 1, preview: 'Rappelle-moi. Tout de suite.', when: '09:47', msgs: [
          { day: 'Mardi 1 décembre' },
          { from: 'them', t: "T'es où ?", h: '18:41' },
          { from: 'me', t: 'Au café avec une amie, je rentre vers 20h', h: '18:52' },
          { from: 'them', t: 'Quelle amie ?', h: '18:52' },
          { from: 'them', t: "Je vois que t'es rue Oberkampf.", h: '18:53', clue: 'julien_sait' },
          { from: 'me', t: "Une amie de l'atelier. Tu me fais peur quand tu fais ça.", h: '19:10' },
          { from: 'them', t: "Je m'inquiète c'est tout. C'est normal non ?", h: '19:11' },
          { day: 'Samedi 5 décembre' },
          { from: 'them', t: "J'ai vu un retrait de 200€ sur le compte. C'est pour quoi ?", h: '11:02' },
          { from: 'me', t: "Les cadeaux de Noël. Au marché c'est plus simple en liquide.", h: '11:20' },
          { from: 'them', t: 'Tu me montreras.', h: '11:21' },
          { day: 'Mardi 8 décembre' },
          { from: 'them', t: "C'est qui « M. » dans ton agenda ? Tous les mardis.", h: '18:35' },
          { from: 'me', t: "Une prof de dessin. Je t'en ai parlé.", h: '18:50' },
          { from: 'them', t: "Non. Tu m'en as jamais parlé.", h: '18:51' },
          { from: 'them', t: 'Rentre.', h: '18:51' },
          { day: 'Jeudi 10 décembre' },
          { from: 'me', t: 'Demain soir je suis au vernissage de Clara à République, je rentrerai tard', h: '20:14' },
          { from: 'them', t: "Ok. Envoie-moi une photo quand t'y es.", h: '20:15' },
          { day: 'Vendredi 11 décembre' },
          { from: 'them', t: "Pourquoi t'es à la gare de Lyon ?", h: '19:02', clue: 'gare_julien' },
          { from: 'them', t: "Le vernissage c'est à République.", h: '19:02' },
          { from: 'them', t: 'Réponds.', h: '19:09' },
          { from: 'them', t: "Ton point bouge plus. T'es où exactement ???", h: '19:31' },
          { from: 'them', t: "Nora je suis pas en colère. Rappelle-moi.", h: '20:47' },
          { from: 'them', t: 'Si tu fais ça je te le pardonnerai jamais', h: '23:58' },
          { day: 'Samedi 12 décembre' },
          { from: 'them', t: "J'ai appelé la police.", h: '08:15' },
          { from: 'them', t: 'Ta sœur sait quelque chose ? Elle répond pas.', h: '14:22' },
          { from: 'them', t: "Ton téléphone est à Montreuil maintenant. Chez elle ?", h: '21:40' },
          { day: "Aujourd'hui" },
          { from: 'them', t: 'Rappelle-moi. Tout de suite.', h: '09:47' }
        ] },
        { id: 'ines', name: 'Inès', color: '#e0679a', preview: 'Nora ? Julien m\'appelle en boucle', when: 'Ven.', msgs: [
          { day: 'Mercredi 9 décembre' },
          { from: 'them', t: 'Ça aurait fait 60 ans à maman aujourd\'hui 🕯️', h: '09:03', clue: 'maman_60' },
          { from: 'me', t: "Je sais. J'ai allumé une bougie ce matin.", h: '09:20' },
          { from: 'them', t: "Elle t'aurait dit de prendre soin de toi. Je te le dis à sa place ❤️", h: '09:21' },
          { from: 'me', t: 'Bientôt. Promis.', h: '09:25' },
          { day: 'Jeudi 10 décembre' },
          { from: 'them', t: 'Euh… on vient de me livrer TROIS sacs de croquettes ?? 😂', h: '17:40' },
          { from: 'me', t: 'C\'est pour Pixel. Tu peux le garder quelque temps ? Je te le dépose demain matin.', h: '17:52', clue: 'croquettes' },
          { from: 'them', t: 'Quelque temps ?? Tout va bien ?', h: '17:53' },
          { from: 'me', t: "Je t'expliquerai. Je t'aime fort.", h: '17:58' },
          { day: 'Vendredi 11 décembre' },
          { from: 'them', t: 'Pixel a pris possession du canapé. Tu fais quoi ce week-end ?', h: '08:31' },
          { from: 'me', t: "Si un jour tu as mon téléphone entre les mains, tu sauras quoi faire. Tu me connais mieux que personne.", h: '08:44', clue: 'ines_message' },
          { from: 'them', t: '??? Tu me fais flipper là', h: '08:45' },
          { from: 'them', t: "Nora ? Julien m'appelle en boucle", h: '19:30' }
        ] },
        { id: 'clara', name: 'Clara Atelier', color: '#2fb59a', unread: 1, preview: 'Ton mari est passé à l\'atelier ce matin…', when: 'Hier', msgs: [
          { day: 'Lundi 7 décembre' },
          { from: 'them', t: "Tu as reçu l'invitation ? Vendredi 19h, Galerie Nord. J'ai le trac 😬", h: '10:12' },
          { from: 'me', t: 'Tes nouvelles toiles sont magnifiques. Tout va bien se passer.', h: '10:40' },
          { day: 'Vendredi 11 décembre' },
          { from: 'them', t: 'Tu viens toujours ce soir ? 🥂', h: '16:20' },
          { from: 'me', t: "Je vais essayer… ne m'en veux pas si je ne viens pas. Je suis fière de toi.", h: '16:45' },
          { from: 'them', t: "Tu m'as manqué ! Julien est passé à la galerie te chercher vers 20h, il avait l'air bizarre", h: '21:10', clue: 'julien_galerie' },
          { day: 'Samedi 12 décembre' },
          { from: 'them', t: "Nora ? Ton mari est passé à l'atelier ce matin. Il a fouillé ton bureau. Tout va bien ?", h: '10:02' }
        ] },
        { id: 'brunch', name: 'Brunch du dimanche 🥐', group: 'Clara, Sofia, Inès', color: '#f0a03c', preview: 'Sofia : On annule du coup ?', when: 'Hier', msgs: [
          { day: 'Dimanche 29 novembre' },
          { from: 'Sofia', t: 'Merci pour ce matin les filles, je suis encore pleine 😂', h: '15:10' },
          { from: 'Clara', t: 'Les pancakes de Chez Lulu > tout', h: '15:12' },
          { from: 'me', t: 'On remet ça le 13 ?', h: '15:30', img: 'brunch' },
          { from: 'Inès', t: 'Validé !!', h: '15:31' },
          { day: 'Mercredi 9 décembre' },
          { from: 'Sofia', t: 'Dimanche 11h30 Chez Lulu, je réserve pour 4 ?', h: '12:02' },
          { from: 'Clara', t: 'Oui !', h: '12:05' },
          { from: 'me', t: 'Réservez sans moi pour l\'instant, je vous dis', h: '13:40' },
          { day: 'Samedi 12 décembre' },
          { from: 'Clara', t: "Quelqu'un a des nouvelles de Nora ?", h: '11:15' },
          { from: 'Inès', t: 'Je m\'en occupe. Je vous tiens au courant.', h: '19:02' },
          { from: 'Sofia', t: 'On annule du coup ?', h: '19:20' }
        ] },
        { id: 'azur', name: 'Azur Banque', color: '#2c7be5', preview: 'Votre code de validation : 482 913', when: 'Jeu.', msgs: [
          { day: 'Jeudi 10 décembre' },
          { from: 'them', t: 'Azur Banque : votre code de validation pour un paiement de 64,00 € chez RAILFRANCE est 482 913. Ne le communiquez jamais.', h: '21:01' },
          { from: 'them', t: 'Azur Banque : votre code de validation pour un paiement de 89,00 € chez HOTEL BELLECOUR est 715 044.', h: '21:09' }
        ] },
        { id: 'pharma', name: 'Pharmacie Saint-Martin', color: '#3aa35b', preview: 'Votre commande est prête.', when: '2 déc.', msgs: [
          { day: 'Mercredi 2 décembre' },
          { from: 'them', t: 'Bonjour, votre commande est prête. Elle vous attend au comptoir jusqu\'au 9/12. Pharmacie Saint-Martin.', h: '14:30' }
        ] },
        { id: 'dentiste', name: 'Cabinet Dr Amrani', color: '#8c8c99', preview: 'Rappel : rendez-vous jeudi 3 décembre à 10h00', when: '1 déc.', msgs: [
          { day: 'Mardi 1 décembre' },
          { from: 'them', t: 'Rappel : rendez-vous jeudi 3 décembre à 10h00 avec le Dr Amrani. Pour annuler, répondez STOP.', h: '09:00' }
        ] }
      ] },

      /* ---------------- TÉLÉPHONE ---------------- */
      phone: { name: 'Téléphone', type: 'phone', badge: 14, calls: [
        { name: 'Julien', n: 14, missed: true, when: '09:48', detail: 'Appels manqués · du vendredi 19:03 à aujourd\'hui 09:48' },
        { name: 'Inès', n: 2, missed: true, when: 'Ven.', detail: 'Appels manqués · vendredi 19:25 et 22:10' },
        { name: 'Clara Atelier', n: 1, missed: true, when: 'Ven.', detail: 'Appel manqué · vendredi 21:12' },
        { name: 'Julien', out: true, when: 'Ven.', detail: 'Appel sortant · vendredi 17:58 · 2 min' },
        { name: 'Numéro masqué', when: 'Mar. 8', detail: 'Appel entrant · mardi 8 décembre 14:02 · 9 min' },
        { name: 'Inès', out: true, when: 'Mer. 9', detail: 'Appel sortant · mercredi 9 décembre 20:30 · 41 min' },
        { name: 'Cabinet Dr Amrani', when: '1 déc.', detail: 'Appel entrant · 1 min' },
        { name: 'Numéro masqué', when: '20 oct.', detail: 'Appel sortant · mardi 20 octobre 11:47 · 23 min' }
      ], voicemail: [
        { from: 'Julien', when: 'Ven. 19:40', len: '0:38', clue: 'gare_julien', text: "Nora, c'est moi. Je vois ton point à la gare de Lyon depuis une demi-heure. Il bouge plus. Qu'est-ce que tu fais là-bas ? T'avais dit République. Rappelle-moi. Tout de suite." },
        { from: 'Inès', when: 'Ven. 22:11', len: '0:21', text: "Nora, c'est Inès. Julien m'a appelée six fois, il est fou d'inquiétude… ou fou tout court. Dis-moi juste que tu vas bien. Un mot. Bisous." }
      ] },

      /* ---------------- MAIL ---------------- */
      mail: { name: 'Mail', type: 'mail', badge: 2, folders: {
        inbox: { name: 'Réception', items: [
          { id: 'm1', from: 'Localiz', subj: 'Votre résumé de la semaine', when: '07:00', unread: true, clue: 'localiz',
            body: "Bonjour Nora,\n\nVoici l'activité de votre partage de position cette semaine.\n\n**Julien Mercier** a consulté votre position **143 fois**.\nJour le plus actif : vendredi (47 consultations).\nDernière consultation : aujourd'hui, 06:52.\n\nVotre position est partagée en mode **permanent** depuis le 3 mars 2026.\n\nL'équipe Localiz — Restez proches de ceux qui comptent." },
          { id: 'm2', from: 'Lueur', subj: 'clara.benali vous a mentionnée', when: 'Hier', unread: true,
            body: "clara.benali vous a mentionnée dans une publication :\n« Merci à tous d'être venus ! Il manquait juste @nora.dessine 💔 »\n\nOuvrez Lueur pour répondre." },
          { id: 'm3', from: 'RailFrance', subj: 'Votre e-billet : Paris → Lyon', when: 'Jeu.', clue: 'billet_lyon', ticket: { a: 'Paris Gare de Lyon', b: 'Lyon Part-Dieu', d: 'Ven. 11 déc. · 19:04 → 21:00', x: 'Train 6611 · Voiture 14 · Place 82' },
            body: "Bonjour Nora Vidal,\n\nMerci pour votre commande. Voici votre e-billet.\n\nPassagère : Nora VIDAL\nTarif : Seconde, plein tarif — **64,00 €**\nPayé avec la carte Azur •• 0291 (compte joint)\n\nPrésentez ce billet à bord. Bon voyage avec RailFrance." },
          { id: 'm4', from: 'Hôtel Bellecour', subj: 'Confirmation de réservation n° 88213', when: 'Jeu.', clue: 'hotel_lyon',
            body: "Chère Madame Vidal,\n\nNous avons le plaisir de confirmer votre réservation :\n\nHôtel Bellecour ★★★, 4 rue de la Charité, Lyon 2e\nArrivée : vendredi 11 décembre — **arrivée tardive notée**\nDépart : samedi 12 décembre\nChambre simple — **89,00 €**, payée par carte Azur •• 0291\n\nÀ très bientôt à Lyon." },
          { id: 'm5', from: 'Cabas', subj: 'Votre commande n° 4471 a été livrée', when: 'Jeu.', clue: 'croquettes',
            body: "Bonne nouvelle, Nora !\n\nVotre commande n° 4471 a été livrée jeudi 10 décembre à 17:36.\n\n**Adresse de livraison : Inès Vidal, 8 rue des Pêchers, 93100 Montreuil**\n\n3 × Croquettes chat adulte 7 kg\n1 × Litière agglomérante\n2 × Friandises au saumon\n\nTotal : 52,30 €" },
          { id: 'm6', from: 'Clara Benali', subj: 'Invitation — « Fragments », Galerie Nord', when: '7 déc.',
            body: "Chers amis,\n\nJ'ai la joie de vous inviter au vernissage de mon exposition **« Fragments »**\nvendredi 11 décembre à partir de 19h\nGalerie Nord, 22 rue Notre-Dame-de-Nazareth (métro République).\n\nVenez nombreux, il y aura du vin chaud !\n\nClara", img: 'invite' },
          { id: 'm7', from: 'Azur Banque', subj: 'Votre relevé de novembre est disponible', when: '2 déc.',
            body: "Madame, Monsieur,\n\nVotre relevé de compte de novembre (compte joint Mercier-Vidal) est disponible dans votre espace client.\n\nAzur Banque" },
          { id: 'm8', from: 'Le Papetier', subj: '-20 % sur tout le papier aquarelle 🎨', when: '30 nov.',
            body: "Jusqu'à dimanche : -20 % sur tout le papier aquarelle, les carnets et les encres.\n\nCode : AQUA20" },
          { id: 'm9', from: 'Hugo Lemaire', subj: 'Re : Nouveau RIB', when: '5 nov.', clue: 'rib',
            body: "Bonjour Nora,\n\nC'est noté : à partir de maintenant, vos factures seront réglées sur votre nouveau compte (Nébula). J'ai prévenu la compta de ne plus utiliser l'ancien.\n\nEt bravo pour les premières esquisses des affiches, toute l'équipe de la médiathèque est conquise !\n\nHugo Lemaire\nMédiathèque de Pantin",
            quote: "Le 3 nov., Nora Vidal a écrit :\n> Bonjour Hugo, pourriez-vous désormais régler mes factures sur le RIB ci-joint ? Merci de ne plus utiliser l'ancien. Nora" },
          { id: 'm10', from: 'Cabinet Dr Amrani', subj: 'Confirmation de rendez-vous', when: '20 nov.',
            body: "Votre rendez-vous du jeudi 3 décembre à 10h00 est confirmé." }
        ] },
        sent: { name: 'Envoyés', items: [
          { id: 's1', from: 'À : Hugo Lemaire', subj: 'Nouveau RIB', when: '3 nov.', body: "Bonjour Hugo,\n\nPourriez-vous désormais régler mes factures sur le RIB ci-joint ? Merci de ne plus utiliser l'ancien.\n\nBelle journée,\nNora\n\n📎 RIB_Nebula_NVidal.pdf" },
          { id: 's2', from: 'À : Médiathèque de Pantin', subj: 'Affiches — fichiers définitifs', when: 'Ven.', body: "Bonjour,\n\nVoici les fichiers définitifs des trois affiches pour la Nuit de la lecture. Ce fut un plaisir de travailler avec vous.\n\nNora Vidal\n\n📎 affiches_HD.zip" }
        ] },
        trash: { name: 'Corbeille', items: [
          { id: 't1', from: 'Rouléo', subj: 'Votre billet de car', when: '7 déc.', clue: 'rouleo', ticket: { a: 'Paris Bercy Seine', b: 'Rennes', d: 'Ven. 11 déc. · 19:15 → 00:40', x: 'Car R-214 · Place libre', bus: true },
            body: "Merci d'avoir choisi Rouléo !\n\nPassagère : N. VIDAL\nDépart : Paris — **Gare routière de Bercy Seine**, quai 12\nArrivée : **Rennes**, gare routière\n\nPrix : **32,90 €** — payé avec la carte Nébula •• 4471\n\nPrésentez-vous 15 minutes avant le départ." },
          { id: 't2', from: 'Nébula', subj: 'Bienvenue chez Nébula, Nora', when: '4 nov.', clue: 'nebula_mail',
            body: "Bienvenue Nora !\n\nVotre compte personnel Nébula est ouvert, **à votre seul nom**.\nVotre carte arrivera sous 5 jours à l'adresse que vous avez indiquée (Atelier Cobalt).\n\nPensez à choisir votre **code d'accès à 6 chiffres** dans l'application. Choisissez un code dont vous vous souviendrez, mais que personne ne devinera.\n\nL'équipe Nébula" },
          { id: 't3', from: 'Le Papetier', subj: 'Votre panier vous attend', when: '15 nov.', body: "Vous avez oublié quelque chose ! Papier aquarelle 300 g, 10 feuilles." }
        ] }
      } },

      /* ---------------- PHOTOS ---------------- */
      photos: { name: 'Photos', type: 'photos', items: [
        { id: 'pixel_carrier', art: 'carrier', title: 'Pixel', date: 'Vendredi 11 déc. · 08:21', place: 'Montreuil' },
        { id: 'noel', art: 'market', title: 'Marché de Noël', date: 'Samedi 5 déc. · 18:10', place: 'Paris 10e' },
        { id: 'pixel', art: 'cat', title: 'Pixel', date: 'Dimanche 6 déc. · 10:02', place: 'Domicile' },
        { id: 'invite', art: 'invite', title: 'Carton d\'invitation', date: 'Lundi 7 déc. · 10:05', place: 'Atelier Cobalt' },
        { id: 'affiche', art: 'poster', title: 'Affiche en cours', date: 'Vendredi 4 déc. · 16:40', place: 'Atelier Cobalt' },
        { id: 'ondine', art: 'cups', title: 'Café Ondine', date: 'Mardi 1 déc. · 19:02', place: 'Café Ondine, rue Oberkampf', clue: 'phare_logo' },
        { id: 'brunch', art: 'brunch', title: 'Brunch', date: 'Dimanche 29 nov. · 12:14', place: 'Chez Lulu, Paris 11e' },
        { id: 'seine', art: 'seine', title: 'Seine', date: 'Samedi 28 nov. · 16:52', place: 'Quai de la Tournelle' },
        { id: 'sketch', art: 'sketch', title: 'Carnet de croquis', date: 'Mardi 24 nov. · 18:20', place: 'Café Ondine, rue Oberkampf' },
        { id: 'kerbel', art: 'polaroid', title: 'Photo scannée', date: 'Scannée le 2 nov. 2026', place: 'Phare de Kerbel, Finistère · août 2009', clue: 'kerbel', note: "Écrit au dos, de la main de maman : « Kerbel, août 2009 — mes deux mouettes »." },
        { id: 'maman', art: 'mom', title: 'Maman', date: 'Dimanche 12 mai 2019', place: 'Jardin de Plouzané' },
        { id: 'couple', art: 'couple', title: '4 ans ♥', date: 'Samedi 13 juin · 21:30', place: 'Belleville' }
      ] },

      /* ---------------- AGENDA ---------------- */
      agenda: { name: 'Agenda', type: 'agenda', start: '2026-12', months: ['2026-10', '2026-11', '2026-12', '2027-01'], events: tuesdays.map(function (d) {
          return { d: d, h: '18:30', t: 'M.', place: 'Café Ondine', color: '#a970ff', clue: 'agenda_m' };
        }).concat([
          { d: '2026-12-03', h: '10:00', t: 'Dentiste — Dr Amrani', color: '#8c8c99' },
          { d: '2026-12-05', h: '17:00', t: 'Marché de Noël avec Julien', color: '#ff6b5b' },
          { d: '2026-12-09', h: 'Journée', t: 'Maman 🕯️ — elle aurait eu 60 ans', color: '#e0679a', clue: 'maman_60' },
          { d: '2026-12-11', h: '10:00', t: 'Rendu affiches médiathèque', color: '#2fb59a' },
          { d: '2026-12-11', h: '19:00', t: 'Vernissage de Clara — Galerie Nord', place: 'République', color: '#f0a03c' },
          { d: '2026-12-13', h: '11:30', t: 'Brunch — Chez Lulu', color: '#f0a03c' },
          { d: '2026-12-24', h: '19:00', t: 'Réveillon chez les parents de Julien', color: '#ff6b5b' },
          { d: '2026-11-19', h: '14:00', t: 'Réunion médiathèque', color: '#2fb59a' },
          { d: '2026-11-29', h: '11:30', t: 'Brunch — Chez Lulu', color: '#f0a03c' },
          { d: '2026-10-14', h: '20:00', t: 'Dîner chez la mère de Julien', color: '#ff6b5b' },
          { d: '2027-01-08', h: '10:00', t: 'Renouveler passeport', color: '#8c8c99' }
        ]) },

      /* ---------------- PLANS ---------------- */
      plans: { name: 'Plans', type: 'plans',
        places: [
          { id: 'home', name: 'Domicile', sub: 'Rue Lacaze, Paris 10e', x: 168, y: 118, fav: true },
          { id: 'atelier', name: 'Atelier Cobalt', sub: 'Atelier partagé · Paris 11e', x: 268, y: 168, fav: true },
          { id: 'ondine', name: 'Café Ondine', sub: 'Rue Oberkampf · Paris 11e', x: 232, y: 196, fav: true },
          { id: 'galerie', name: 'Galerie Nord', sub: 'République', x: 150, y: 172, fav: true },
          { id: 'ines', name: 'Chez Inès', sub: 'Montreuil', x: 372, y: 210, fav: true },
          { id: 'gdl', name: 'Gare de Lyon', sub: 'Hall 1', x: 214, y: 312 },
          { id: 'bercy', name: 'Gare routière Bercy Seine', sub: 'Ajouté aux favoris le 7 déc.', x: 262, y: 356, fav: true, clue: 'bercy_fav' }
        ],
        searchClue: 'bercy_fav',
        searches: ['Paris → Rennes en car', 'Hôtel Bellecour Lyon', 'Galerie Nord horaires', 'Pharmacie Saint-Martin'],
        history: [
          { day: 'Vendredi 11 décembre', items: [
            { h: '07:55', p: 'home', t: 'Domicile' },
            { h: '08:20', p: 'ines', t: 'Chez Inès · 25 min' },
            { h: '09:15', p: 'atelier', t: 'Atelier Cobalt · 8 h 45' },
            { h: '18:12', p: null, t: 'À pied · boulevard Richard-Lenoir' },
            { h: '18:40', p: 'gdl', t: 'Gare de Lyon, hall 1' },
            { h: '18:47', p: 'gdl', t: 'Gare de Lyon, hall 1 · immobile jusqu\'au lendemain', clue: 'gare_julien' }
          ] },
          { day: 'Samedi 12 décembre', items: [
            { h: '07:30', p: 'gdl', t: 'Gare de Lyon · objets trouvés' },
            { h: '18:55', p: 'ines', t: 'Montreuil' }
          ] },
          { day: 'Mardi 8 décembre', items: [
            { h: '09:10', p: 'atelier', t: 'Atelier Cobalt' },
            { h: '18:28', p: 'ondine', t: 'Café Ondine · 1 h 05' },
            { h: '19:50', p: 'home', t: 'Domicile' }
          ] }
        ] },

      /* ---------------- NOTES ---------------- */
      notes: { name: 'Notes', type: 'notes', items: [
        { id: 'courses', title: 'Courses', when: '10/12', body: "lait d'avoine\ncitrons\npâtes\ncroquettes Pixel → commander 3 gros sacs (livraison chez Inès)\npapier aquarelle 300 g\nbougie pour maman" },
        { id: 'planb', title: 'Plan B', when: '08/12', lock: { code: 'kerbel2009', key: 'planb', hint: "Indice pour moi : le nom du phare + l'année, attachés, en minuscules." },
          body: "**PLAN B — ne rien oublier**\n\n✓ Parler à quelqu'un → M., le mardi 18h30, Café Ondine\n✓ Un compte à mon seul nom : **Nébula**. Code = la date du départ (JJMMAA)\n✓ Demander à Hugo de me payer sur le nouveau RIB\n✓ Retirer un peu de liquide chaque semaine (200 max, il vérifie)\n✓ Pixel chez Inès, croquettes commandées\n✓ Billet de train pour **Lyon** + hôtel, AVEC LA CARTE COMMUNE → qu'il me cherche là-bas\n✓ Parler à M. uniquement sur **Murmure**. Code : l'année de naissance de maman\n✗ NE PAS couper Localiz avant de partir. Il serait prévenu.\n☐ Laisser le téléphone. Inès saura." },
        { id: 'journal', title: "Ce qu'il dit", when: '04/12', clue: 'journal', body: "On m'a conseillé d'écrire les dates. J'écris.\n\n12 sept. — « Tu n'as pas besoin de voir Clara si souvent. »\n3 oct. — « Ton argent, c'est notre argent. » (il a pris ma carte)\n19 oct. — « Si tu me quittes, je saurai toujours où tu es. »\n2 nov. — Il a lu mes messages pendant que je dormais.\n4 déc. — « Tu étais où quand t'as posté ça ? »" },
        { id: 'ines', title: 'Pour Inès', when: '11/12', lock: { code: 'mouettes', alts: ['lesmouettes'], key: 'lettre', hint: 'Tu sais comment maman nous appelait.' },
          body: "Inès,\n\nSi tu lis ça, c'est que les objets trouvés t'ont appelée, et pas lui. J'ai fait en sorte que ce soit toi.\n\nJe vais bien. Je suis en sécurité, avec des gens qui m'aident. Je ne pars pas avec quelqu'un : **je pars de quelqu'un.**\n\nDepuis des mois, Julien sait où je suis à chaque minute, il compte mon argent, il choisit qui je vois. Je n'arrivais plus à respirer.\n\nNe lui donne pas ce téléphone. Ne lui dis pas que tu l'as.\n\nJe t'appellerai d'un nouveau numéro dès que ce sera possible. Garde Pixel au chaud.\n\nJe t'aime, ma mouette.\nN." },
        { id: 'idees', title: 'Affiches médiathèque — idées', when: '26/11', body: "Nuit de la lecture : thème « la nuit des phares »\n- une bibliothèque-phare au bord de la mer\n- les livres comme des fenêtres allumées\n- bleu nuit + jaune de lampe\nRendu : vendredi 11/12" },
        { id: 'wifi', title: 'Codes', when: '02/10', body: "Wifi atelier : cobalt-2024\nDigicode atelier : 4B72\nDigicode Inès : 1985A\nNetflix : demander à Julien (il a changé le mot de passe)" },
        { id: 'cadeaux', title: 'Cadeaux de Noël', when: '20/11', body: "Inès → le livre de photos de Kerbel ?\nClara → encres Sennelier\nSofia → bougie figue\nJulien → ?" }
      ] },

      /* ---------------- LUEUR (réseau social) ---------------- */
      lueur: { name: 'Lueur', type: 'social', me: { handle: 'nora.dessine', name: 'Nora Vidal', bio: 'Illustratrice · affiches, livres, phares.\nAtelier Cobalt, Paris', followers: '1 204', following: '312' },
        feed: [
          { who: 'clara.benali', color: '#2fb59a', when: 'Hier', art: 'gallery', text: "Merci à tous d'être venus ! Il manquait juste @nora.dessine 💔", likes: 86, comments: [['sofia.k', 'Bravo ma belle 🔥'], ['julien.mercier', 'Quelqu\'un l\'a vue ?']] },
          { who: 'ines.v', color: '#e0679a', when: 'Ven.', art: 'cat', text: 'Coloc temporaire. Il ronfle.', likes: 41, comments: [['clara.benali', 'PIXEL 😍']] },
          { who: 'sofia.k', color: '#f0a03c', when: '29 nov.', art: 'brunch', text: 'Brunch rituel 🥐☕', likes: 58, comments: [] }
        ],
        posts: [
          { when: '4 déc.', art: 'poster', text: 'En cours : les affiches de la Nuit de la lecture pour la médiathèque de Pantin 🌙📚', likes: 212, comments: [['clara.benali', 'Sublime !!'], ['julien.mercier', 'Tu étais où quand t\'as posté ça ? 🙂'], ['hugo.lemaire', 'On a hâte !']] },
          { when: '28 nov.', art: 'seine', text: 'Les quais, avant la pluie.', likes: 167, comments: [] },
          { when: '2 nov.', art: 'polaroid', text: 'Retrouvé dans les cartons de maman. Kerbel, 2009. 🌊', likes: 301, comments: [['ines.v', 'Les mouettes ❤️'], ['julien.mercier', 'C\'est où ça ?']] },
          { when: '13 juin', art: 'couple', text: '4 ans.', likes: 188, comments: [['julien.mercier', 'Pour toujours ♥']] }
        ] },

      /* ---------------- AZUR (banque, compte joint) ---------------- */
      azur: { name: 'Azur', type: 'bank', bank: 'Azur Banque', account: 'Compte joint Mercier-Vidal', number: '•• 0291', balance: '1 284,52', color: '#2c7be5', clue: 'retraits',
        tx: [
          { day: 'Jeudi 10 décembre', items: [['RAILFRANCE E-BILLET', '-64,00', 'Transport'], ['HOTEL BELLECOUR LYON', '-89,00', 'Hébergement'], ['CABAS COURSES', '-52,30', 'Courses']] },
          { day: 'Mercredi 9 décembre', items: [['LES JARDINS DE LOU', '-18,00', 'Fleuriste']] },
          { day: 'Mardi 8 décembre', items: [['CAFE ONDINE', '-7,40', 'Restaurants']] },
          { day: 'Lundi 7 décembre', items: [['RETRAIT DAB PARIS 11', '-200,00', 'Espèces', true]] },
          { day: 'Samedi 5 décembre', items: [['MARCHE DE NOEL', '-32,00', 'Loisirs']] },
          { day: 'Mardi 1 décembre', items: [['VIR SALAIRE J. MERCIER', '+2 640,00', 'Revenus'], ['NETFLIX', '-13,49', 'Abonnements']] },
          { day: 'Lundi 30 novembre', items: [['RETRAIT DAB PARIS 10', '-200,00', 'Espèces', true], ['LOYER RUE LACAZE', '-1 150,00', 'Logement']] },
          { day: 'Lundi 23 novembre', items: [['RETRAIT DAB PARIS 11', '-200,00', 'Espèces', true], ['CABAS COURSES', '-74,10', 'Courses']] },
          { day: 'Lundi 2 novembre', items: [['VIR SALAIRE J. MERCIER', '+2 640,00', 'Revenus'], ['LOYER RUE LACAZE', '-1 150,00', 'Logement']] },
          { day: 'Vendredi 9 octobre', items: [['VIR MEDIATHEQUE PANTIN', '+1 450,00', 'Revenus · facture sept.']] }
        ] },

      /* ---------------- NÉBULA (banque secrète) ---------------- */
      nebula: { name: 'Nébula', type: 'bank', bank: 'Nébula', account: 'Compte personnel · Nora Vidal', number: '•• 4471', balance: '3 912,40', color: '#7b5cff', dark: true,
        lock: { code: '111226', key: 'nebula', len: 6, title: 'Code d\'accès Nébula', hint: '6 chiffres' }, clue: 'boulangerie_rennes',
        tx: [
          { day: 'Samedi 12 décembre', items: [['BOULANGERIE DU THABOR · RENNES', '-3,80', 'Paiement sans contact · 09:12', true]] },
          { day: 'Lundi 7 décembre', items: [['ROULEO · PARIS-RENNES', '-32,90', 'Transport']] },
          { day: 'Mercredi 2 décembre', items: [['VIR MEDIATHEQUE PANTIN', '+1 450,00', 'Facture novembre']] },
          { day: 'Vendredi 20 novembre', items: [['VIR STUDIO BRUME', '+980,00', 'Illustrations couverture']] },
          { day: 'Vendredi 13 novembre', items: [['VIR MEDIATHEQUE PANTIN', '+1 450,00', 'Facture octobre (acompte)']] },
          { day: 'Mercredi 4 novembre', items: [['BONUS DE BIENVENUE', '+10,00', 'Ouverture de compte'], ['DÉPÔT', '+58,10', 'Premier versement']] }
        ] },

      /* ---------------- CABAS (courses) ---------------- */
      cabas: { name: 'Cabas', type: 'shop', orders: [
        { id: '4471', when: 'Jeu. 10 déc.', status: 'Livrée', total: '52,30 €', addr: 'Inès Vidal · 8 rue des Pêchers, Montreuil', clue: 'croquettes', items: ['3 × Croquettes chat adulte 7 kg', '1 × Litière agglomérante', '2 × Friandises au saumon'] },
        { id: '4433', when: 'Jeu. 3 déc.', status: 'Livrée', total: '81,45 €', addr: 'Domicile · rue Lacaze, Paris 10e', items: ['Lait d\'avoine × 4', 'Pâtes complètes', 'Citrons bio', 'Café en grains', 'Tomates pelées × 3', 'Chocolat noir 70 %'] },
        { id: '4398', when: 'Lun. 23 nov.', status: 'Livrée', total: '74,10 €', addr: 'Domicile · rue Lacaze, Paris 10e', items: ['Bières × 12 (pour Julien)', 'Riz basmati', 'Yaourts nature × 8', 'Pommes', 'Lessive'] }
      ], favs: ['Lait d\'avoine', 'Croquettes Pixel', 'Café en grains', 'Citrons bio'] },

      /* ---------------- LOCALIZ ---------------- */
      localiz: { name: 'Localiz', type: 'locator', clue: 'localiz', where: 'Montreuil', stopNote: 'Dans le Plan B, Nora avait écrit de ne surtout pas le couper. Mieux vaut ne rien toucher.', with: 'Julien Mercier', since: '3 mars 2026', last: "aujourd'hui, 09:47", week: [['L', 8], ['M', 19], ['M', 11], ['J', 14], ['V', 47], ['S', 38], ['D', 6]] },

      /* ---------------- MÉTÉO ---------------- */
      meteo: { name: 'Météo', type: 'weather', cities: [
        { name: 'Paris', t: 6, sky: 'Pluie fine', hi: 8, lo: 3, days: [['Lun', 'Pluie', 7], ['Mar', 'Nuageux', 8], ['Mer', 'Éclaircies', 9]] },
        { name: 'Rennes', t: 8, sky: 'Averses', hi: 10, lo: 5, added: 'Ajoutée le 24 novembre', clue: 'rennes_meteo', days: [['Lun', 'Averses', 9], ['Mar', 'Vent', 10], ['Mer', 'Soleil', 11]] },
        { name: 'Montreuil', t: 6, sky: 'Pluie fine', hi: 8, lo: 2, days: [['Lun', 'Pluie', 7], ['Mar', 'Nuageux', 8], ['Mer', 'Éclaircies', 8]] }
      ] },

      /* ---------------- MURMURE (messagerie chiffrée) ---------------- */
      murmure: { name: 'Murmure', type: 'messages', secure: true,
        lock: { code: '1966', key: 'murmure', len: 4, title: 'Murmure est verrouillé', hint: 'Code à 4 chiffres' },
        threads: [
          { id: 'm', name: 'M.', sub: 'Margaux Lenoir · Le Phare', color: '#a970ff', preview: 'Vous êtes courageuse. À très bientôt.', when: 'Ven.', clue: 'murmure', msgs: [
            { day: 'Mardi 20 octobre' },
            { from: 'them', t: "Bonjour Nora, c'est Margaux, de l'association Le Phare. Merci pour votre appel de ce matin.", h: '12:20' },
            { from: 'them', t: "Ce que vous décrivez, le contrôle de vos dépenses, la localisation permanente, l'isolement de vos amies, a un nom : c'est de l'emprise. Vous n'êtes pas seule.", h: '12:21', clue: 'murmure' },
            { from: 'me', t: "Je ne sais même pas si j'ai le droit de me plaindre. Il ne m'a jamais frappée.", h: '12:40' },
            { from: 'them', t: 'Le contrôle est une violence, lui aussi. On peut se voir ce soir, au Café Ondine, 18h30 ? Je ne vous demanderai rien que vous ne vouliez dire.', h: '12:42' },
            { day: 'Mardi 3 novembre' },
            { from: 'them', t: 'Pour l\'argent : ouvrez un compte dans une banque en ligne, à votre seul nom, et demandez à vos clients de vous payer dessus.', h: '19:30' },
            { from: 'me', t: "C'est fait. Nébula. J'ai écrit à Hugo pour le nouveau RIB.", h: '21:12' },
            { day: 'Mardi 24 novembre' },
            { from: 'them', t: "Bonne nouvelle : une place se libère dans notre maison relais, à Rennes. Elle est à vous à partir du 11 décembre.", h: '19:05' },
            { from: 'me', t: "Rennes… Loin de tout ce que je connais. C'est parfait.", h: '19:20' },
            { day: 'Mardi 8 décembre' },
            { from: 'them', t: 'On récapitule. Vendredi 11, car Rouléo de 19h15, gare routière de Bercy Seine. Solène vous attendra à l\'arrivée à Rennes.', h: '19:40' },
            { from: 'them', t: "Et surtout, ne prenez pas votre téléphone : tant que Localiz est actif, il saura où vous êtes. Ne le coupez pas avant, il serait prévenu.", h: '19:41' },
            { from: 'me', t: "Je le laisserai à la gare de Lyon, c'est à dix minutes à pied de Bercy. S'il regarde, il croira que je pars à Lyon. J'ai même pris un billet de train et un hôtel là-bas avec la carte commune.", h: '19:55' },
            { from: 'them', t: 'Et votre sœur ?', h: '19:56' },
            { from: 'me', t: "Inès est mon contact d'urgence. Si quelqu'un trouve le téléphone, c'est elle qu'on appellera. Je lui laisse une lettre dans mes notes.", h: '19:58' },
            { from: 'them', t: 'Elle saura l\'ouvrir ?', h: '19:58' },
            { from: 'me', t: 'Le mot de passe, c\'est le surnom que maman nous donnait. Les mouettes. Elle trouvera.', h: '20:01' },
            { day: 'Vendredi 11 décembre' },
            { from: 'me', t: 'Je suis à la gare. Je pose le téléphone. Merci pour tout, Margaux.', h: '18:47' },
            { from: 'them', t: 'Vous êtes courageuse. À très bientôt, de l\'autre côté.', h: '18:48' }
          ] }
        ] },

      /* ---------------- RÉGLAGES ---------------- */
      reglages: { name: 'Réglages', type: 'settings', privacy: 'Localiz : toujours', owner: { name: 'Nora Vidal', sub: 'Identifiant, iCloud+ et achats' }, ice: { name: 'Inès Vidal', rel: 'Sœur', clue: 'ice' } },

      carnet: { name: 'Carnet', type: 'notebook' }
    }
  });
})();
