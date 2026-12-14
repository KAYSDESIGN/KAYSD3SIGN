/* =====================================================================
   TRACES — Dossier 03 : « L'autre Elena »
   Toutes les personnes, lieux, comptes, numéros et messages sont fictifs.
   ===================================================================== */
(function () {
  var P = function (n) { return 'elena/' + n; };
  window.TRACES_CASES = window.TRACES_CASES || [];
  window.TRACES_CASES.push({
    id: 'elena',
    number: '03',
    title: "L'autre Elena",
    pitch: "Gérard, 68 ans, cheminot retraité, a vidé le livret d'études de sa petite-fille. Depuis son malaise d'hier, il refuse d'en parler. Sa fille te confie son téléphone.",
    owner: 'Gérard',
    today: { label: 'mardi 19 janvier', short: 'Mar. 19 janv.', iso: '2027-01-19' },
    battery: 64,
    pin: '1958',
    wallpaperImg: P('wall'),
    widgets: { next: { t: 'Sortie du CHU (prévue jeudi)', h: '—' }, weather: { city: 'Clermont-Fd', t: '2°', sky: 'Brouillard', range: 'Max. 5° Min. -3°' } },
    people: {
      'Sophie': 'people/sophie', 'Sophie (ma fille)': 'people/sophie',
      'Patrick': 'people/patrick', 'Patrick Morel': 'people/patrick',
      'Elena': P('elena'), 'Elena ❤': P('elena'), 'Gérard Lambert': 'people/gerard'
    },

    intro: {
      from: 'Sophie', color: '#c2617a',
      lines: [
        "Bonjour. Je suis Sophie, la fille de Gérard. Merci d'avoir accepté.",
        "Hier après-midi, papa a fait un malaise. Rien de grave, il est au CHU Estaing en observation jusqu'à jeudi.",
        "En cherchant sa carte Vitale, j'ai trouvé ses relevés : le livret qu'il avait ouvert pour les études de Jade, ma fille, est vide. 25 000 €.",
        "Quand je lui en ai parlé, il a tourné la tête vers la fenêtre. Il n'a rien dit.",
        "Je pense qu'il y a une femme. Et je me méfie de Patrick, son copain de pêche, qui lui tourne autour depuis la mort de maman.",
        "Voilà son téléphone. Le code, c'est 1958, son année de naissance. Il ne l'a jamais changé."
      ]
    },

    clues: {
      livret_vide: { title: "Le livret de Jade est vide", text: "Le « Livret Jade », ouvert en 2014 à la naissance de Jade pour ses études, a été vidé en sept virements depuis septembre : 25 000 € au total.", src: 'Crédit Volcan' },
      sophie_patrick: { title: "Sophie soupçonne Patrick", text: "Pour Sophie, Patrick « tourne autour » de son père depuis la mort de sa mère, Monique, en 2023.", src: 'Messages · Sophie' },
      elena_profil: { title: "Le profil d'Elena", text: "Elena, 52 ans, « ingénieure croate » sur une plateforme pétrolière en mer du Nord. Rencontrée sur Âmes Sœurs le 12 septembre.", src: 'Âmes Sœurs' },
      elena_numero: { title: "Le numéro d'Elena", text: "Le 3 octobre, Elena donne son numéro « de la plateforme » : +44 7700 900412.", src: 'Âmes Sœurs · Elena' },
      elena_demandes: { title: "Quatre demandes d'argent", text: "Visa (1 200 €), colis bloqué en douane (3 800 €), salaire bloqué (4 500 €), billet d'avion et quarantaine (5 000 €). Total : 14 500 €.", src: 'Âmes Sœurs · Elena' },
      elena_dieu: { title: "« Que Dieu te garde »", text: "Elena termine presque tous ses messages par « Que Dieu te garde 🙏 ».", src: 'Âmes Sœurs · Elena' },
      rupture: { title: "« Je sais qui tu es »", text: "Le 2 décembre à 22 h 31, Gérard écrit à Elena : « Je sais qui tu es. Tu ne t'appelles pas Elena. » Plus aucun échange ensuite.", src: 'Âmes Sœurs · Elena' },
      recherche: { title: "Les photos d'une autre", text: "Capture du 2 décembre à 21 h 14 : une recherche par image montre que les photos d'Elena sont celles de Lucía Ferrer, professeure de yoga à Valence (Espagne).", src: 'Photos · capture' },
      verite: { title: "Il savait depuis le 2 décembre", text: "Dans sa note verrouillée, Gérard écrit qu'Elena n'existe pas, qu'il a perdu 14 500 € et qu'il a trop honte pour le dire à Sophie.", src: 'Notes · Ce que je sais' },
      pas_plainte: { title: "« Je n'ai porté plainte nulle part »", text: "Gérard s'étonne lui-même : Cyber Recouvrement parle de son « signalement », alors qu'il n'a rien signalé à personne.", src: 'Notes · Ce que je sais' },
      cre_mail: { title: "Cyber Recouvrement Europe", text: "Le 9 décembre, sept jours après la rupture, un cabinet propose à Gérard de récupérer ses 14 500 €, contre des frais à payer d'avance.", src: 'Mail · CRE' },
      cre_numero: { title: "Le même numéro", text: "Le mail de Cyber Recouvrement Europe est signé « Thomas Keller », avec le numéro +44 7700 900412. C'est le numéro d'Elena.", src: 'Mail · CRE' },
      cre_dieu: { title: "« Que Dieu vous garde »", text: "Le « juriste » de Cyber Recouvrement termine ses mails par la même formule qu'Elena.", src: 'Mail · CRE' },
      meme_wallet: { title: "La même adresse bitcoin", text: "Dans Kripto, les envois « Elena » et les frais « CRE » partent tous vers la même adresse : bc1q8x…7f3k.", src: 'Kripto' },
      ticket: { title: "6 000 € au tabac, hier", text: "Ticket du distributeur de bitcoins du tabac Le Terminus, lundi 18 janvier à 11 h 40 : 6 000 € envoyés à bc1q8x…7f3k.", src: 'Photos' },
      keller_rdv: { title: "« Dernier versement »", text: "Lundi 18 janvier à 10 h : « Appel M. Keller (CRE) — dernier versement, après on récupère tout ». Le malaise survient à 15 h 20.", src: 'Agenda' },
      patrick_alerte: { title: "Patrick avait prévenu", text: "Le 11 janvier, Patrick écrit : le buraliste lui a dit que Gérard met des milliers d'euros dans sa machine à bitcoins. « C'est une arnaque. »", src: 'Messages · Patrick' },
      patrick_pret: { title: "Patrick prête de l'argent", text: "Le 15 janvier, Patrick vire 500 € à Gérard pour ses médicaments et son loyer. Il ne prend rien : il donne.", src: 'Messages · Patrick' },
      mensonge: { title: "« Tout va bien ma fille »", text: "Le 3 décembre, le lendemain de sa découverte, Gérard rassure Sophie : « Tout va bien. »", src: 'Messages · Sophie' },
      jade_13: { title: "Jade aura 13 ans", text: "Jade fête ses 13 ans le 2 février : elle est née en 2014, l'année où Gérard a ouvert son livret.", src: 'Agenda' },
      relance: { title: "La relance du même numéro", text: "Mardi, le +44 7700 900412 réclame encore 4 000 € « pour débloquer » les fonds. « Que Dieu vous garde. »", src: 'Messages · +44 7700 900412' }
    },

    objectives: [
      { id: 'o_kripto', done: 'kripto', title: "Le portefeuille Kripto", steps: [
        "Kripto demande un code à 6 chiffres. Gérard note toujours ses codes quelque part : regarde ses Notes.",
        "Le pense-bête dit que le code est « sur le frigo ». Cherche une photo de la cuisine dans Photos.",
        "Le post-it jaune, à côté du dessin de Jade : 482615." ] },
      { id: 'o_note', done: 'note', title: "La note « Ce que je sais »", steps: [
        "L'indice parle de sa petite-fille : son prénom et son année de naissance.",
        "Regarde dans l'Agenda quel âge Jade aura le 2 février.",
        "Jade aura 13 ans en 2027 : elle est née en 2014. Le mot de passe est « jade2014 »." ] }
    ],

    questions: [
      { q: "Qui est « Elena » ?", a: 1, options: ["Une vraie femme, bloquée sur sa plateforme", "Un faux profil, avec les photos d'une professeure de yoga espagnole", "Une complice de Patrick", "Une ancienne collègue de la SNCF"] },
      { q: "Depuis quand Gérard sait-il qu'Elena n'existe pas ?", a: 1, options: ["Il ne le sait toujours pas", "Depuis le 2 décembre", "Depuis son malaise, hier", "Depuis l'alerte de Patrick, le 11 janvier"] },
      { q: "Qui se cache derrière « Cyber Recouvrement Europe » ?", a: 2, options: ["Un vrai cabinet de recouvrement", "Un service de la police", "Les mêmes escrocs qu'« Elena »", "Un avocat engagé par Patrick"] },
      { q: "Quelle preuve relie Elena et Cyber Recouvrement ?", a: 0, options: ["Le même numéro +44 et la même adresse bitcoin", "La même adresse postale à Londres", "Un aveu de Thomas Keller", "Un signalement de la banque"] },
      { q: "Pourquoi Gérard a-t-il continué à payer après le 2 décembre ?", a: 1, options: ["Il était toujours amoureux d'Elena", "Pour récupérer l'argent des études de Jade sans avouer sa honte", "Patrick le faisait chanter", "Pour payer le billet d'Elena"] }
    ],
    ending: {
      title: "Deux arnaques, un seul numéro",
      text: [
        "Elena n'a jamais existé. Ses photos sont celles de Lucía Ferrer, une professeure de yoga de Valence qui ignore tout de cette histoire. Derrière le profil, un réseau qui cible les veufs et les veuves sur les sites de rencontre.",
        "Entre septembre et novembre, Gérard a envoyé 14 500 € : un visa, un colis en douane, un salaire bloqué, un billet d'avion. Le 2 décembre au soir, une simple recherche par image lui a tout révélé.",
        "Il n'a rien dit. Cet argent, c'était le livret de Jade, ouvert à sa naissance. Il avait trop honte pour l'avouer à Sophie.",
        "Sept jours plus tard, « Cyber Recouvrement Europe » lui écrivait pour « récupérer ses fonds ». Même numéro, même formule, même adresse bitcoin : les mêmes escrocs, qui revenaient le dépouiller une seconde fois. Gérard l'avait presque compris (« je n'ai porté plainte nulle part »), mais il voulait tant rendre l'argent de Jade qu'il a payé encore 10 500 €.",
        "Patrick, lui, n'a rien pris. Il a essayé de prévenir son ami, puis lui a prêté 500 € pour finir le mois.",
        "Jeudi, à sa sortie du CHU, Sophie accompagne son père au commissariat pour porter plainte, avec les captures, le ticket et l'adresse bitcoin. Le soir, Jade passe le voir avec son violon. Elle dit que les études, ça peut attendre un peu. Pas les grands-pères."
      ],
      letter: { title: "Le message que Gérard écrit à Sophie, mardi soir", body: "Ma Sophie,\n\nOn m'a rendu mon téléphone et j'ai vu que tu avais tout lu. Tant mieux. Je n'arrivais pas à te le dire.\n\nDepuis maman, les soirées sont longues. Elena m'écrivait tous les matins. Quand j'ai compris, j'ai eu tellement honte que j'ai voulu réparer tout seul, et j'ai donné encore plus à ces gens.\n\nJe rembourserai Jade, même si ça prend des années. Jeudi, on ira à la police ensemble, si tu veux bien.\n\nPapa\n\nPS : dis à Patrick de passer. Je lui dois des excuses, et 500 €." },
      help: "En cas d'arnaque en ligne en France : 17 ou commissariat pour porter plainte, et la plateforme officielle de signalement du ministère de l'Intérieur. Aucun vrai service de recouvrement ne demande de frais d'avance en cryptomonnaie."
    },

    events: [
      { on: 'home', delay: 9000, app: 'messages', thread: 'sophie', title: 'Sophie', text: "Il dort. Le médecin dit que c'est le stress.",
        msg: { from: 'them', t: "Il dort. Le médecin dit que c'est le stress, que son cœur a juste « tiré la sonnette ». Tu trouves quelque chose ?", h: '10:41' } },
      { on: 'unlock:note', delay: 3500, app: 'messages', thread: 'uk', title: '+44 7700 900412', text: 'Dernier délai : 4 000 € avant ce soir.',
        msg: { from: 'them', t: "M. Lambert, vos fonds (14 500 €) sont prêts mais bloqués. Dernier délai : 4 000 € avant ce soir 20 h, sinon ils seront perdus définitivement. Que Dieu vous garde. T. Keller, CRE", h: '11:52', clue: 'relance' } }
    ],

    notifications: [
      { app: 'messages', title: '+44 7700 900412', text: 'M. Lambert, merci de confirmer le virement.', time: '09:12' },
      { app: 'messages', title: 'Patrick', text: "T'es où ? Rappelle-moi.", time: 'Hier' },
      { app: 'phone', title: 'Appels manqués', text: 'Sophie (4), Patrick, CHU Estaing', time: 'Hier' },
      { app: 'ames', title: 'Âmes Sœurs', text: "Martine, 64 ans, vous a envoyé un sourire 😊", time: 'Hier' },
      { app: 'azur', title: 'Crédit Volcan', text: 'Alerte : solde du Livret Jade à 0,00 €.', time: 'Hier' }
    ],

    home: ['messages', 'mail', 'photos', 'agenda', 'plans', 'notes', 'ames', 'kripto', 'azur', 'meteo', 'reglages'],
    dock: ['phone', 'messages', 'photos', 'carnet'],

    apps: {
      messages: { name: 'Messages', type: 'messages', threads: [
        { id: 'uk', name: '+44 7700 900412', color: '#8e8e93', unread: 1, preview: 'M. Lambert, merci de confirmer le virement.', when: '09:12', msgs: [
          { day: 'Mardi 22 décembre' },
          { from: 'them', t: "M. Lambert, ici Thomas Keller, Cyber Recouvrement Europe. Frais juridiques bien reçus. La procédure avance, soyez patient.", h: '17:05' },
          { from: 'me', t: 'Merci monsieur Keller. Vous pensez récupérer tout ?', h: '17:20' },
          { from: 'them', t: "Nous avons localisé l'intégralité de vos fonds. Que Dieu vous garde.", h: '17:22' },
          { day: 'Lundi 18 janvier' },
          { from: 'them', t: "Comme convenu au téléphone : 6 000 € à l'adresse habituelle, avant midi. Ensuite nous débloquons tout.", h: '10:35' },
          { from: 'me', t: "C'est fait. Ticket gardé. C'est vraiment le dernier ?", h: '11:44' },
          { from: 'them', t: 'Le tout dernier. Vous êtes un homme courageux.', h: '11:50' },
          { day: "Aujourd'hui" },
          { from: 'them', t: 'M. Lambert, merci de confirmer le virement.', h: '09:12' }
        ] },
        { id: 'sophie', name: 'Sophie (ma fille)', color: '#c2617a', preview: "Papa, c'est moi qui ai ton téléphone.", when: '08:30', msgs: [
          { day: 'Jeudi 3 décembre' },
          { from: 'them', t: "Papa ça va ? Tu avais une drôle de voix hier soir au téléphone.", h: '08:12' },
          { from: 'me', t: 'Tout va bien ma fille. Un peu fatigué. Bisous papa', h: '09:40', clue: 'mensonge' },
          { day: 'Dimanche 13 décembre' },
          { from: 'them', t: "Merci d'être venu au concert ! Jade était si fière que tu sois au premier rang 🎻", h: '19:02' },
          { from: 'me', t: "C'est elle qui m'a rendu fier. Elle joue comme un ange. Bisous papa", h: '19:30' },
          { day: 'Lundi 11 janvier' },
          { from: 'them', t: "Pour l'anniversaire de Jade le 2/02 : on fait ça chez nous le samedi 30 ? Elle veut une raclette évidemment 😄", h: '18:20' },
          { from: 'me', t: "D'accord. J'apporte le fromage. Bisous papa", h: '20:05' },
          { day: 'Lundi 18 janvier' },
          { from: 'them', t: "Papa, le CHU m'a appelée. J'arrive.", h: '15:48' },
          { day: "Aujourd'hui" },
          { from: 'them', t: "Papa, c'est moi qui ai ton téléphone. J'ai vu les relevés du livret de Jade. Je ne suis pas fâchée, j'ai peur. Je suis sûre que Patrick est mêlé à ça, il te tourne autour depuis que maman est partie.", h: '08:30', clue: 'sophie_patrick' }
        ] },
        { id: 'patrick', name: 'Patrick', color: '#4e7d5b', unread: 1, preview: "T'es où ? Rappelle-moi.", when: 'Hier', msgs: [
          { day: 'Lundi 11 janvier' },
          { from: 'them', t: "Gérard, Marcel du Terminus m'a dit que tu mets des milliers d'euros dans sa machine à bitcoins. Tu fais quoi là ? C'est une arnaque, ces machins. Parle-moi.", h: '12:15', clue: 'patrick_alerte' },
          { from: 'me', t: "Occupe-toi de tes affaires Patrick. Je sais ce que je fais.", h: '19:48' },
          { from: 'them', t: "Comme tu veux. Mais je suis là.", h: '19:52' },
          { day: 'Vendredi 15 janvier' },
          { from: 'me', t: "Patrick, j'ai honte de te demander. Tu pourrais m'avancer un peu pour finir le mois ? Les médicaments et le loyer.", h: '09:10' },
          { from: 'them', t: "C'est viré, 500 €. Tu me rends quand tu peux, ou jamais. Mais promets-moi que t'arrêtes avec le tabac là-bas.", h: '09:31', clue: 'patrick_pret' },
          { from: 'me', t: 'Merci. Lundi c\'est fini, promis.', h: '09:40' },
          { day: 'Lundi 18 janvier' },
          { from: 'them', t: "T'es où ? Rappelle-moi.", h: '17:02' }
        ] },
        { id: 'jade', name: 'Jade 🎻', color: '#9c6ade', preview: "Papy tu viens à mon anniv ?", when: '12 janv.', msgs: [
          { day: 'Mardi 12 janvier' },
          { from: 'them', t: "Papy tu viens à mon anniv ?? Je vais avoir 13 ans !!! 🎉🎉", h: '17:44' },
          { from: 'me', t: "Bien sûr ma puce. Treize ans, tu te rends compte. Je t'ai vue naître hier.", h: '18:02' },
          { from: 'them', t: "Ahah papy 😂 Maman dit que tu m'as ouvert un compte pour mes études, c'est vrai ?", h: '18:05' },
          { from: 'me', t: "C'est vrai. Pour que tu fasses le conservatoire de Lyon. Bisous papy", h: '18:30' }
        ] },
        { id: 'pharma', name: 'Pharmacie des Salins', color: '#30a46c', preview: 'Votre commande est prête.', when: '8 janv.', msgs: [
          { day: 'Vendredi 8 janvier' },
          { from: 'them', t: 'Bonjour M. Lambert, votre commande (Kardégic, Bisoprolol) est prête. Pharmacie des Salins.', h: '10:02' }
        ] },
        { id: 'amicale', name: 'Amicale Cheminots 63', color: '#d1792a', preview: 'Galette des rois samedi 23 !', when: '5 janv.', msgs: [
          { day: 'Mardi 5 janvier' },
          { from: 'them', t: "Bonne année à tous ! Galette des rois de l'Amicale samedi 23 janvier, 15 h, salle Jaurès. Inscriptions auprès de Josiane.", h: '11:00' }
        ] }
      ] },

      ames: { name: 'Âmes Sœurs', type: 'messages', compose: 'Écrire un message…', threads: [
        { id: 'elena', name: 'Elena', sub: '52 ans · Ingénieure · Aberdeen', color: '#e8365d', preview: 'Tu fais une grave erreur Gérard.', when: '2 déc.', msgs: [
          { day: 'Samedi 12 septembre' },
          { from: 'them', t: "Bonjour Gérard ❤ Ton profil m'a touché. Tu as un regard honnête, rare aujourd'hui. Je suis Elena, 52 ans, ingénieure, d'origine croate. Je travaille sur une plateforme pétrolière en mer du Nord, à 200 km d'Aberdeen. Que Dieu te garde 🙏", h: '21:02', clue: 'elena_profil' },
          { from: 'me', t: "Bonsoir Elena. Je ne suis pas très doué avec ces applications, c'est ma fille qui m'a inscrit. Je suis veuf depuis 2 ans, cheminot retraité, à Clermont-Ferrand.", h: '21:40' },
          { from: 'them', t: "Je suis veuve aussi. Mon mari est parti il y a 4 ans. Je sais ce que c'est, le silence de la maison le soir.", h: '21:43' },
          { day: 'Vendredi 25 septembre' },
          { from: 'them', t: "Mon amour, je veux venir te voir à Noël. Mais mon visa de sortie coûte 1 200 € et mon salaire est payé seulement en fin de contrat. Je te rembourse dès que j'arrive. Que Dieu te garde 🙏", h: '08:10' },
          { from: 'me', t: "Je ne sais pas faire les bitcoins. Le tabac de la gare a une machine, je vais demander.", h: '10:30' },
          { day: 'Samedi 3 octobre' },
          { from: 'them', t: "Le réseau de l'application est mauvais sur la plateforme. Écris-moi aussi par SMS, c'est mon numéro de la plateforme : +44 7700 900412 ❤", h: '07:58', clue: 'elena_numero' },
          { day: 'Mercredi 14 octobre' },
          { from: 'them', t: "Gérard j'ai honte de demander. Je t'ai envoyé un colis avec mes affaires et un cadeau pour toi, il est bloqué à la douane de Paris. Ils veulent 3 800 € de taxes sinon ils détruisent tout.", h: '06:44' },
          { from: 'me', t: "C'est beaucoup Elena. Mais je ne veux pas que tu perdes tes affaires.", h: '18:10' },
          { day: 'Vendredi 6 novembre' },
          { from: 'them', t: "La compagnie a bloqué mon salaire à cause d'un audit. J'ai besoin de 4 500 € pour payer mon avocat. C'est la dernière fois mon amour, je te le jure devant Dieu.", h: '07:15' },
          { day: 'Samedi 28 novembre' },
          { from: 'them', t: "Mon billet est réservé ✈ J'arrive à Clermont le 12 décembre ! Il manque seulement 5 000 € pour le billet et la quarantaine sanitaire de la plateforme. Ensuite nous serons ensemble pour toujours. Que Dieu te garde 🙏", h: '09:02', clue: 'elena_demandes' },
          { from: 'me', t: "Envoyé. Je compte les jours. Je vais repeindre la chambre d'amis.", h: '16:40' },
          { from: 'them', t: "Tu es l'homme le plus doux du monde. Que Dieu te garde 🙏", h: '16:42', clue: 'elena_dieu' },
          { day: 'Mercredi 2 décembre' },
          { from: 'me', t: "Je sais qui tu es. Tu ne t'appelles pas Elena. Ces photos sont celles d'une dame de Valence qui fait du yoga.", h: '22:31', clue: 'rupture' },
          { from: 'them', t: "Tu fais une grave erreur Gérard. Que Dieu te pardonne.", h: '22:34' }
        ] },
        { id: 'martine', name: 'Martine', sub: '64 ans · Riom', color: '#d1792a', preview: 'Vous aimez la randonnée ?', when: 'Hier', msgs: [
          { day: 'Lundi 18 janvier' },
          { from: 'them', t: "Bonjour Gérard 😊 Je vois que vous aimez la pêche et les volcans. Vous aimez la randonnée ? Je marche tous les jeudis avec un club, à Volvic.", h: '14:12' }
        ] },
        { id: 'brigitte', name: 'Brigitte', sub: '61 ans · Vichy', color: '#7a8b99', preview: 'Bonne soirée Gérard.', when: '20 sept.', msgs: [
          { day: 'Dimanche 20 septembre' },
          { from: 'them', t: "Bonsoir Gérard, votre photo au bord du lac m'a fait sourire. Vous pêchez quoi, là-haut ?", h: '20:15' },
          { from: 'me', t: 'De la truite surtout. Merci Brigitte.', h: '21:02' },
          { from: 'them', t: 'Bonne soirée Gérard.', h: '21:05' }
        ] }
      ] },

      phone: { name: 'Téléphone', type: 'phone', badge: 6, calls: [
        { name: 'Sophie (ma fille)', n: 4, missed: true, when: 'Hier', detail: 'Appels manqués · lundi 15:50, 16:02, 16:15, 16:40' },
        { name: 'CHU Estaing', missed: true, when: 'Hier', detail: 'Appel manqué · lundi 16:05' },
        { name: 'Patrick', missed: true, when: 'Hier', detail: 'Appel manqué · lundi 17:00 · message vocal' },
        { name: '+44 7700 900412', when: 'Hier', detail: 'Appel entrant · lundi 10:00 · 32 min' },
        { name: '+44 7700 900412', when: '22 déc.', detail: 'Appel entrant · mardi 22 décembre 16:30 · 18 min' },
        { name: 'Sophie (ma fille)', out: true, when: '11 janv.', detail: 'Appel sortant · lundi 11 janvier · 12 min' },
        { name: 'Cabinet Dr Aubry', when: '6 janv.', detail: 'Appel entrant · 2 min' }
      ], voicemail: [
        { from: 'Patrick', when: 'Lun. 17:00', len: '0:21', text: "Gérard, c'est Patrick. Marcel m'a dit que t'es encore passé au Terminus ce matin, avec une enveloppe. Rappelle-moi, bon sang. Je m'inquiète, c'est tout." },
        { from: '+44 7700 900412', when: '22 déc. 16:20', len: '0:15', text: "Monsieur Lambert, Thomas Keller, Cyber Recouvrement Europe. Votre dossier est prioritaire. Rappelez-moi à ce numéro. Que Dieu vous garde." }
      ] },

      mail: { name: 'Mail', type: 'mail', folders: {
        inbox: { name: 'Réception', items: [
          { id: 'k3', from: 'Cyber Recouvrement Europe', subj: 'Dossier GL-2291 : dernière étape', when: '17 janv.', unread: true,
            body: "Monsieur Lambert,\n\nVotre dossier GL-2291 arrive à son terme. Un dernier versement de **6 000 €** (frais de déblocage interbancaire) est nécessaire avant le lundi 18 janvier, à la même adresse que précédemment.\n\nDès réception, l'intégralité de vos fonds (14 500 €) vous sera restituée sous 72 h.\n\nQue Dieu vous garde.\n\nThomas Keller\nJuriste principal\nCyber Recouvrement Europe — Londres\n+44 7700 900412" },
          { id: 'k2', from: 'Cyber Recouvrement Europe', subj: 'Dossier GL-2291 : frais juridiques', when: '21 déc.',
            body: "Monsieur Lambert,\n\nNos équipes ont localisé vos fonds sur un portefeuille aux Émirats. Des frais juridiques de **3 000 €** sont nécessaires pour engager la procédure.\n\nAdresse de règlement (bitcoin) :\n**bc1q8x4zt0…m2q97f3k**\n\nQue Dieu vous garde.\n\nThomas Keller\n+44 7700 900412" },
          { id: 'k1', from: 'Cyber Recouvrement Europe', subj: 'Vos fonds peuvent être récupérés', when: '9 déc.', clue: ['cre_mail', 'cre_numero', 'cre_dieu'],
            body: "Monsieur Lambert,\n\nSuite à votre signalement, notre cabinet spécialisé dans les escroqueries sentimentales a identifié les auteurs qui vous ont soustrait **14 500 €**.\n\nNotre taux de récupération est de 94 %. Seuls des frais de dossier de **1 500 €** sont à régler pour ouvrir votre dossier, à l'adresse bitcoin ci-dessous :\n**bc1q8x4zt0…m2q97f3k**\n\nPour toute question, appelez-moi directement au **+44 7700 900412**.\n\nQue Dieu vous garde.\n\nThomas Keller\nJuriste principal\nCyber Recouvrement Europe — Londres" },
          { id: 'm4', from: 'Crédit Volcan', subj: 'Alerte : solde de votre Livret Jade', when: 'Hier', unread: true, body: "Bonjour,\n\nLe solde de votre compte « Livret Jade » est désormais de **0,00 €**.\n\nVotre conseillère, Mme Pradier, reste à votre disposition au 04 73 00 00 00.\n\nCrédit Volcan — agence de Chamalières" },
          { id: 'm5', from: 'Âmes Sœurs', subj: 'Martine vous a envoyé un sourire 😊', when: 'Hier', body: "Martine, 64 ans, Riom, vous a envoyé un sourire. Répondez-lui vite !\n\nVotre abonnement Premium expire le 12 février." },
          { id: 'm6', from: 'Amicale des cheminots retraités 63', subj: 'Bulletin de janvier', when: '4 janv.', body: "Au sommaire : la galette du 23 janvier, la sortie au viaduc de Garabit en mai, et une photo de la BB 9200 « Capitole » retrouvée par Jean-Pierre." },
          { id: 'm7', from: 'Kripto', subj: 'Bienvenue sur Kripto 🚀', when: '25 sept.', body: "Bienvenue Gérard ! Votre portefeuille est prêt. Conseil sécurité : ne communiquez jamais votre code à 6 chiffres. Kripto ne vous demandera jamais d'envoyer des fonds à un tiers." },
          { id: 'm8', from: 'Cabinet Dr Aubry', subj: 'Rappel de rendez-vous', when: '6 janv.', body: "Rappel : contrôle cardiologique le jeudi 28 janvier à 9 h 30." }
        ] },
        sent: { name: 'Envoyés', items: [
          { id: 's1', from: 'À : Cyber Recouvrement Europe', subj: 'Re : Vos fonds peuvent être récupérés', when: '9 déc.', body: "Monsieur Keller,\n\nJe ne comprends pas comment vous savez pour mon argent, je n'en ai parlé à personne. Mais si vous pouvez le récupérer, je paierai. C'était l'argent de ma petite-fille.\n\nGérard Lambert" }
        ] },
        trash: { name: 'Corbeille', items: [
          { id: 't1', from: 'Âmes Sœurs', subj: 'Elena a consulté votre profil', when: '13 sept.', body: "Elena, 52 ans, a consulté votre profil. Elle vous a ajouté à ses favoris ❤" }
        ] }
      } },

      photos: { name: 'Photos', type: 'photos', items: [
        { id: 'receipt', art: P('receipt'), title: 'Ticket', date: 'Lundi 18 janv. · 11:41', place: 'Tabac Le Terminus, Clermont-Ferrand', clue: 'ticket', note: "Ticket du distributeur de bitcoins. Montant : 6 000 €. Destinataire : bc1q8x…7f3k." },
        { id: 'atm', art: P('atm'), title: 'La machine', date: 'Jeudi 10 déc. · 11:02', place: 'Tabac Le Terminus, Clermont-Ferrand' },
        { id: 'lunch', art: P('lunch'), title: 'Noël', date: 'Vendredi 25 déc. · 13:20', place: 'Chez Sophie, Royat' },
        { id: 'violin', art: P('violin'), title: 'Concert de Jade', date: 'Dimanche 13 déc. · 16:08', place: 'Conservatoire, Clermont-Ferrand' },
        { id: 'search', art: P('search'), title: "Capture d'écran", date: 'Mercredi 2 déc. · 21:14', place: 'Chamalières', clue: 'recherche', note: "Recherche par image : « Lucía Ferrer — Yoga · Valencia ». 37 résultats." },
        { id: 'fridge', art: P('fridge'), title: 'Le dessin de Jade', date: 'Lundi 30 nov. · 08:15', place: 'Chamalières', note: "Le dessin de Jade sur le frigo. À côté, un post-it jaune." },
        { id: 'elena1', art: P('elena'), title: 'Enregistrée', date: 'Samedi 12 sept. · 21:30', place: 'Enregistrée depuis Âmes Sœurs' },
        { id: 'rig', art: P('rig'), title: 'Enregistrée', date: 'Lundi 14 sept. · 07:12', place: 'Enregistrée depuis Âmes Sœurs', note: "« Ma plateforme, ma prison ❤ »" },
        { id: 'fishing', art: P('fishing'), title: 'Belle prise', date: 'Dimanche 6 sept. · 08:02', place: "Lac d'Aydat" },
        { id: 'puy', art: P('puy'), title: 'Balade', date: 'Samedi 22 août · 17:40', place: 'Puy de Pariou' },
        { id: 'loco', art: P('loco'), title: 'La BB 9200', date: 'Mardi 4 août · 10:15', place: 'Dépôt de Clermont-Ferrand', note: "Envoyée par Jean-Pierre, de l'Amicale. « Ta vieille machine, Gérard ! »" }
      ] },

      agenda: { name: 'Agenda', type: 'agenda', start: '2027-01', months: ['2026-11', '2026-12', '2027-01', '2027-02'], events: [
        { d: '2026-12-12', h: '17:42', t: 'Elena arrive ✈ gare de Clermont', color: '#e8365d' },
        { d: '2026-12-13', h: '16:00', t: 'Concert de Jade 🎻', place: 'Conservatoire', color: '#9c6ade' },
        { d: '2026-12-25', h: '12:30', t: 'Noël chez Sophie', color: '#c2617a' },
        { d: '2027-01-14', h: '08:00', t: 'Pêche avec Patrick (annulé)', color: '#4e7d5b' },
        { d: '2027-01-18', h: '10:00', t: 'Appel M. Keller (CRE) — dernier versement, après on récupère tout', color: '#ff9f0a', clue: 'keller_rdv' },
        { d: '2027-01-21', h: '11:00', t: 'Sortie CHU (Sophie vient me chercher)', color: '#8e8e93' },
        { d: '2027-01-23', h: '15:00', t: "Galette de l'Amicale", place: 'Salle Jaurès', color: '#d1792a' },
        { d: '2027-01-28', h: '09:30', t: 'Cardiologue Dr Aubry', color: '#8e8e93' },
        { d: '2027-01-30', h: '19:00', t: 'Raclette anniversaire Jade', place: 'Chez Sophie', color: '#9c6ade' },
        { d: '2027-02-02', h: 'Journée', t: 'Anniversaire Jade — 13 ans ! 🎂', color: '#9c6ade', clue: 'jade_13' }
      ] },

      plans: { name: 'Plans', type: 'plans', water: "Lac d'Aydat",
        places: [
          { id: 'home', name: 'Maison', sub: 'Avenue de Royat, Chamalières', x: 110, y: 150, fav: true },
          { id: 'tabac', name: 'Tabac Le Terminus', sub: 'Avenue de l\'Union-Soviétique · distributeur bitcoin', x: 300, y: 130 },
          { id: 'chu', name: 'CHU Estaing', sub: 'Clermont-Ferrand · urgences', x: 330, y: 230 },
          { id: 'sophie', name: 'Chez Sophie', sub: 'Royat', x: 50, y: 80, fav: true },
          { id: 'patrick', name: 'Chez Patrick', sub: 'Aubière', x: 380, y: 300, fav: true },
          { id: 'aydat', name: "Lac d'Aydat", sub: 'Coin de pêche', x: 180, y: 300, fav: true }
        ],
        searches: ['Lucía Ferrer yoga Valencia', 'Cyber Recouvrement Europe avis', 'distributeur bitcoin Clermont', 'plateforme pétrolière Aberdeen'],
        history: [
          { day: 'Lundi 18 janvier', items: [
            { h: '11:32', p: 'tabac', t: 'Tabac Le Terminus · 14 min' },
            { h: '15:25', p: 'chu', t: 'CHU Estaing (urgences)' }
          ] },
          { day: 'Mardi 22 décembre', items: [
            { h: '10:50', p: 'tabac', t: 'Tabac Le Terminus · 9 min' }
          ] },
          { day: 'Jeudi 10 décembre', items: [
            { h: '10:55', p: 'tabac', t: 'Tabac Le Terminus · 12 min' }
          ] }
        ] },

      notes: { name: 'Notes', type: 'notes', items: [
        { id: 'secret', title: 'Ce que je sais', when: '02/12', lock: { code: 'jade2014', key: 'note', hint: "Le prénom de ma petite-fille et son année de naissance" }, clue: ['verite', 'pas_plainte'],
          body: "Mercredi 2 décembre, 23 h 40\n\nElena n'existe pas. J'ai fait la recherche avec la photo, comme dans le reportage. C'est une dame de Valence, Lucía Ferrer, prof de yoga. Elle n'en sait rien.\n\nJ'ai envoyé **14 500 €**. L'argent du livret de Jade.\n\nJe ne peux pas le dire à Sophie. J'ai trop honte. Elle m'avait inscrit sur ce site pour que je sorte de la maison.\n\n—\n\nMercredi 9 décembre\n\nUn cabinet anglais dit qu'il peut tout récupérer. **Je n'ai porté plainte nulle part. Comment savent-ils ?** Peut-être que la banque a prévenu quelqu'un.\n\nTant pis, je dois essayer. Pour Jade.\n\n—\n\nLundi 18 janvier, 9 h\n\nDernier versement aujourd'hui. Après, je remets tout sur le livret et personne ne saura jamais." },
        { id: 'memo', title: 'Pense-bête', when: '25/09', body: "Code carte bleue : jamais écrit ici (Sophie a raison)\nCode Kripto : sur le frigo, comme d'hab\nCode portail Sophie : 1503\nMot de passe Âmes Sœurs : le même que tout" },
        { id: 'poeme', title: 'Pour Elena', when: '20/11', body: "Il y a des matins gris sur les puys,\nEt puis ton message arrive.\nJe n'avais plus personne à qui dire bonjour.\n\n(pas fini)" },
        { id: 'courses', title: 'Courses', when: '16/01', body: "Pain\nSaint-nectaire\nCafé\nPiles pour la radio\nFromage raclette (pour le 30)" },
        { id: 'peche', title: 'Pêche — matériel', when: '03/09', body: "Bas de ligne 14/100\nCuillères n° 2\nNouvelle épuisette\nPermis 2027 à renouveler" },
        { id: 'medocs', title: 'Médicaments', when: '08/01', body: "Kardégic 75 : le matin\nBisoprolol : matin et soir\nNe pas oublier le contrôle du 28" }
      ] },

      kripto: { name: 'Kripto', type: 'bank', dark: true, bank: 'Kripto', account: 'Portefeuille Bitcoin · Gérard', number: 'BTC', balance: '0,00', color: '#f08c1a', clue: 'meme_wallet',
        lock: { code: '482615', key: 'kripto', title: 'Kripto', hint: 'Code à 6 chiffres' },
        tx: [
          { day: 'Mardi 22 décembre', items: [['Envoi → bc1q8x…7f3k', '-3 000,00', 'Note : « CRE frais juridiques »']] },
          { day: 'Jeudi 10 décembre', items: [['Envoi → bc1q8x…7f3k', '-1 500,00', 'Note : « CRE dossier GL-2291 »', true]] },
          { day: 'Samedi 28 novembre', items: [['Envoi → bc1q8x…7f3k', '-5 000,00', 'Note : « Elena billet ✈ »']] },
          { day: 'Vendredi 6 novembre', items: [['Envoi → bc1q8x…7f3k', '-4 500,00', 'Note : « Elena avocat »']] },
          { day: 'Mercredi 14 octobre', items: [['Envoi → bc1q8x…7f3k', '-3 800,00', 'Note : « Elena douane colis »']] },
          { day: 'Vendredi 25 septembre', items: [['Envoi → bc1q8x…7f3k', '-1 200,00', 'Note : « Elena visa »'], ['Achat BTC · carte', '+1 200,00', 'Crédit Volcan •• 4471']] }
        ] },

      azur: { name: 'Crédit Volcan', type: 'bank', bank: 'Crédit Volcan', account: 'Livret Jade (études) · ouvert le 2 février 2014', number: '•• 0214', balance: '0,00', color: '#b5432f', clue: 'livret_vide',
        tx: [
          { day: 'Lundi 18 janvier', items: [['RETRAIT GUICHET CHAMALIÈRES', '-6 000,00', 'Retrait d\'espèces au guichet', true]] },
          { day: 'Vendredi 15 janvier', items: [['VIR P. MOREL', '+500,00', 'Compte courant · « Dépannage. Patrick »']] },
          { day: 'Mardi 22 décembre', items: [['VIR LIVRET JADE → COURANT', '-3 000,00', 'Puis achat Kripto']] },
          { day: 'Jeudi 10 décembre', items: [['VIR LIVRET JADE → COURANT', '-1 500,00', 'Puis achat Kripto']] },
          { day: 'Samedi 28 novembre', items: [['VIR LIVRET JADE → COURANT', '-5 000,00', 'Puis achat Kripto']] },
          { day: 'Vendredi 6 novembre', items: [['VIR LIVRET JADE → COURANT', '-4 500,00', 'Puis achat Kripto']] },
          { day: 'Mercredi 14 octobre', items: [['VIR LIVRET JADE → COURANT', '-3 800,00', 'Puis achat Kripto']] },
          { day: 'Vendredi 25 septembre', items: [['VIR LIVRET JADE → COURANT', '-1 200,00', 'Puis achat Kripto']] },
          { day: 'Lundi 2 février 2026', items: [['VERSEMENT ANNIVERSAIRE', '+500,00', '« Pour les 12 ans de Jade »']] }
        ] },

      meteo: { name: 'Météo', type: 'weather', cities: [
        { name: 'Chamalières', t: 2, sky: 'Brouillard', hi: 5, lo: -3, days: [['Mer', 'Gel', 4], ['Jeu', 'Soleil', 6], ['Ven', 'Neige', 1]] },
        { name: 'Aberdeen', t: 4, sky: 'Pluie', hi: 6, lo: 1, added: 'Ajoutée le 12 sept.', days: [['Mer', 'Pluie', 5], ['Jeu', 'Vent', 4], ['Ven', 'Pluie', 6]] }
      ] },

      reglages: { name: 'Réglages', type: 'settings', privacy: 'Normale', owner: { name: 'Gérard Lambert', sub: 'Identifiant, iCloud+ et achats' }, ice: { name: 'Sophie', rel: 'Fille' } },

      carnet: { name: 'Carnet', type: 'notebook' }
    }
  });
})();
