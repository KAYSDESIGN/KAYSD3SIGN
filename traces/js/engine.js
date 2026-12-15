/* TRACES — moteur : faux système de téléphone + applications génériques.
   Les données de chaque enquête sont dans cases/*.js ; ce fichier ne contient aucune histoire. */
(function () {
  'use strict';
  var CASES = window.TRACES_CASES || [];
  var ART = window.TRACES_ART;
  var C = null;   // enquête en cours
  var S = null;   // progression (sauvegardée sur l'appareil)
  var cur = null; // application ouverte { id, def, el, stack: [] }
  var handlers = new WeakMap();

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var screen = $('#screen');

  /* ---------------- Utilitaires ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  function initials(n) { return n.replace(/[^A-Za-zÀ-ÿ ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || '?'; }
  // Avatar : photo du contact si l'enquête en fournit une (C.people), sinon initiales
  function avatar(name, color, size) {
    var ph = C && C.people && C.people[name];
    if (ph) return '<span class="av ph"' + (size ? ' style="--s:' + size + 'px"' : '') + '><img src="photos/' + ph + '.jpg" alt=""></span>';
    return '<span class="av" style="background:' + (color || '#8e8e93') + (size ? ';--s:' + size + 'px' : '') + '">' + esc(initials(name)) + '</span>';
  }
  function chevron() { return '<svg class="chev" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function lockGlyph() { return '<svg class="lk" viewBox="0 0 16 20"><rect x="1.5" y="8" width="13" height="11" rx="2.5" fill="currentColor"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; }
  function pic(n) { return ART[n] ? ART[n]() : ART.photo(n); }
  function wp() { return C && C.wallpaperImg ? '<img src="photos/' + C.wallpaperImg + '.jpg" alt="">' : ART.wallpaper(); }
  function vib(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }

  /* ---------------- Sauvegarde ---------------- */
  function skey(id) { return 'traces:' + (id || C.id); }
  function fresh() { return { v: 1, started: false, unlocked: {}, clues: [], read: {}, hints: {}, fired: {}, result: null }; }
  function load(id) { try { var s = JSON.parse(localStorage.getItem(skey(id))); return s && s.v === 1 ? s : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(skey(), JSON.stringify(S)); localStorage.setItem('traces:last', C.id); } catch (e) {} }

  /* ---------------- Horloge ---------------- */
  function now() { var d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function tick() { document.querySelectorAll('[data-clock]').forEach(function (e) { e.textContent = now(); }); }
  setInterval(tick, 15000);

  /* ---------------- Indices ---------------- */
  function hasClue(id) { return S.clues.indexOf(id) >= 0; }
  function addClue(id, quiet) {
    if (!C.clues[id] || hasClue(id)) return false;
    S.clues.push(id); save();
    if (!quiet) toast('Ajouté au carnet : ' + C.clues[id].title);
    document.querySelectorAll('[data-clue="' + id + '"]').forEach(function (b) { b.classList.add('on'); b.querySelector('span').textContent = 'Dans le carnet'; });
    updateBadges();
    return true;
  }
  function clueBtn(id) {
    if (Array.isArray(id)) return id.map(function (x) { return clueBtn(x); }).join('');
    if (!id || !C.clues[id]) return '';
    var on = hasClue(id);
    return '<button class="clue' + (on ? ' on' : '') + '" data-clue="' + id + '"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>' + (on ? 'Dans le carnet' : 'Noter l\'indice') + '</span></button>';
  }

  /* ---------------- Toast & bannières ---------------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function banner(app, title, text) {
    var b = $('#banner');
    b.innerHTML = '<span class="ic">' + ART.icon(app) + '</span><div><b>' + esc(title) + '</b><p>' + esc(text) + '</p></div><small>maintenant</small>';
    b.dataset.open = app; b.classList.add('show'); vib([60, 40, 60]);
    clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 5200);
  }
  function fire(trigger) {
    (C.events || []).forEach(function (ev, i) {
      if (ev.on !== trigger || S.fired[i]) return;
      S.fired[i] = 1; save();
      setTimeout(function () { banner(ev.app, ev.title, ev.text); updateBadges(); }, ev.delay || 3000);
    });
  }
  function firedMsgs(app, thread) {
    var out = [];
    (C.events || []).forEach(function (ev, i) { if (S.fired[i] && ev.app === app && ev.thread === thread && ev.msg) out.push(ev.msg); });
    return out;
  }

  /* =================================================================
     ÉCRANS DU JEU : titre, introduction, verrouillage, accueil
     ================================================================= */
  function show(id) {
    ['#title', '#story', '#lock', '#home'].forEach(function (s) { $(s).classList.toggle('on', s === '#' + id); });
    screen.dataset.mode = id;
  }

  /* ---------------- Accueil des enquêtes (style verre dépoli, dossiers) ---------------- */
  var titleTab = 'all';
  function caseState(c) {
    var st = load(c.id), n = Object.keys(c.clues).length, got = st ? st.clues.length : 0;
    if (st && st.result) return { k: 'done', label: 'Résolu', detail: 'Résolu · ' + st.result.score + ' / ' + c.questions.length + ' bonnes réponses', btn: 'Rouvrir le téléphone', st: st };
    if (st && st.started) return { k: 'wip', label: 'En cours', detail: 'En cours · ' + got + ' indice' + (got > 1 ? 's' : '') + ' sur ' + n, btn: 'Reprendre l\'enquête', st: st, pct: Math.round(got / n * 100) };
    return { k: 'new', label: 'À découvrir', detail: 'Nouvelle enquête · ' + n + ' indices à trouver', btn: 'Commencer l\'enquête', st: null };
  }
  var ICO = {
    folder: '<svg viewBox="0 0 24 24"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    box: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="4.5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 9v9.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8v.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  // Façade du dossier : un onglet haut à gauche, comme une chemise macOS
  var FRONT = '<svg class="f-shape" viewBox="0 0 200 170" preserveAspectRatio="none" aria-hidden="true"><defs>' +
    '<linearGradient id="fg" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#f7f9ff" stop-opacity=".93"/><stop offset=".55" stop-color="#e7ecfb" stop-opacity=".88"/><stop offset="1" stop-color="#e3e1f7" stop-opacity=".9"/></linearGradient></defs>' +
    '<path d="M0 20Q0 0 20 0H74C88 0 92 22 108 22H180Q200 22 200 42V150Q200 170 180 170H20Q0 170 0 150Z" fill="url(#fg)" stroke="#fff" stroke-opacity=".95" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>';
  function folder(c, i, lastId) {
    var s = caseState(c), cov = c.cover || c.wallpaperImg;
    var pill = s.k === 'done' ? '<em class="f-st done">' + ICO.check + 'Résolu</em>' : s.k === 'wip' ? '<em class="f-st wip"><i style="--p:' + s.pct + '%"></i>En cours</em>' : '<em class="f-st new">' + ICO.folder + 'À découvrir</em>';
    return '<button class="fold' + (c.id === lastId && s.st ? ' last' : '') + '" data-case="' + c.id + '" style="--i:' + i + '" aria-label="Dossier ' + esc(c.number) + ', ' + esc(c.title) + ', ' + s.label + '">' +
      '<span class="f-back"></span>' +
      '<span class="f-paper p1"></span><span class="f-paper p2"></span>' + (i % 3 === 0 ? '<span class="f-clip"></span>' : '') +
      '<span class="f-photo">' + (cov ? '<img src="photos/' + cov + '.jpg" alt="" loading="lazy">' : '') + '</span>' +
      '<span class="f-front">' + FRONT + '<span class="f-txt"><small>Dossier ' + esc(c.number) + '</small><b>' + esc(c.title) + '</b><hr>' + pill + '</span></span></button>';
  }
  function renderTitle() {
    var lastId = null; try { lastId = localStorage.getItem('traces:last'); } catch (e) {}
    var states = CASES.map(caseState), done = states.filter(function (s) { return s.k === 'done'; }).length;
    var list = CASES.map(function (c, i) { return { c: c, i: i, s: states[i] }; }).filter(function (x) { return titleTab === 'all' ? x.s.k !== 'done' : x.s.k === 'done'; });
    $('#title').innerHTML =
      '<div class="t-glass-bg"><i></i><i></i><i></i></div>' +
      '<div class="t-in">' +
        '<header class="t-top"><div><h1>Traces</h1><p>Un téléphone. Une histoire. Tout ce qu\'il faut savoir est là, quelque part.</p></div>' +
        '<div class="t-acts"><button class="t-round" data-how aria-label="Comment jouer">' + ICO.help + '</button><button class="t-round" data-tmore aria-label="Plus d\'options">' + ICO.more + '</button></div></header>' +
        '<div class="t-prog glass"><span>Progression</span><b>' + done + ' / ' + CASES.length + ' <span class="tw">enquêtes </span>résolues</b>' +
          '<i class="t-segs">' + states.map(function (s) { return '<i class="' + s.k + '"' + (s.k === 'wip' ? ' style="--p:' + s.pct + '%"' : '') + '></i>'; }).join('') + '</i></div>' +
        '<h2 class="t-h">' + (titleTab === 'all' ? 'Choisis ton enquête' : 'Enquêtes résolues') + '</h2>' +
        '<div class="t-grid">' + (list.length || titleTab === 'all' ? list.map(function (x) { return folder(x.c, x.i, lastId); }).join('') +
          (titleTab === 'all' && !list.length ? '<p class="t-empty glass">Bravo, toutes les enquêtes sont résolues ! Tu les retrouves dans Archives.</p>' : '') +
          (titleTab === 'all' ? '<div class="fold soon" aria-hidden="true"><span class="f-back"></span><span class="f-front">' + FRONT + '<span class="f-txt"><small>Dossier ' + String(CASES.length + 1).padStart(2, '0') + '</small><b>Bientôt</b><hr><em class="f-st new">' + ICO.folder + 'En préparation</em></span></span></div>' : '')
          : '<p class="t-empty glass">Aucune enquête résolue pour l\'instant. Ouvre un dossier et va jusqu\'à la conclusion !</p>') + '</div>' +
      '</div>' +
      '<nav class="t-tabs glass">' + [['all', 'Enquêtes', ICO.folder], ['done', 'Archives' + (done ? ' (' + done + ')' : ''), ICO.box], ['help', 'Aide', ICO.help]].map(function (t) {
        return '<button data-ttab="' + t[0] + '" class="' + (titleTab === t[0] ? 'on' : '') + '">' + t[2] + '<span>' + t[1] + '</span></button>'; }).join('') + '</nav>' +
      '<div class="t-detail" hidden></div>';
    show('title');
  }
  function caseDetail(id) {
    var c = CASES.filter(function (x) { return x.id === id; })[0], s = caseState(c), cov = c.cover || c.wallpaperImg;
    var d = $('#title .t-detail');
    d.innerHTML = '<div class="td-card glass" role="dialog" aria-label="' + esc(c.title) + '">' +
      (cov ? '<div class="td-img"><img src="photos/' + cov + '.jpg" alt=""></div>' : '') +
      '<button class="t-round td-x" data-tclose aria-label="Fermer">' + ICO.close + '</button>' +
      '<div class="td-in"><small>Dossier ' + esc(c.number) + '</small><h3>' + esc(c.title) + '</h3>' +
      '<p class="td-st ' + s.k + '">' + esc(s.detail) + '</p><p class="td-pitch">' + esc(c.pitch) + '</p>' +
      '<div class="td-btns"><button class="btn t-primary" data-start="' + c.id + '">' + esc(s.btn) + '</button>' +
      (s.st ? '<button class="btn t-ghost" data-reset="' + c.id + '">Recommencer</button>' : '') + '</div></div></div>';
    d.hidden = false; requestAnimationFrame(function () { d.classList.add('show'); });
  }
  function closeDetail() { var d = $('#title .t-detail'); if (!d) return; d.classList.remove('show'); setTimeout(function () { d.hidden = true; }, 260); }
  function titleMore() {
    sheet('<h3>Traces</h3><p>Toutes les enquêtes, personnes et données de ce jeu sont fictives. Ta progression reste sur cet appareil.</p>', [{ label: 'Installer sur l\'écran d\'accueil', cls: 'ghost', fn: installHelp }, { label: 'Fermer' }]);
  }

  function howTo() {
    sheet('<h3>Comment jouer</h3><ul class="how">' +
      '<li>Tu tiens le téléphone de quelqu\'un. Ouvre ses applications, lis, regarde, compare.</li>' +
      '<li>Quand un détail compte, touche <b>Noter l\'indice</b> : il rejoint ton <b>Carnet</b>.</li>' +
      '<li>Certains contenus sont verrouillés. Les codes sont cachés ailleurs dans le téléphone.</li>' +
      '<li>Touche la barre en bas de l\'écran pour revenir à l\'accueil. Glisse depuis le bord gauche, ou touche « ‹ », pour revenir en arrière.</li>' +
      '<li>Bloqué·e ? Le Carnet propose des coups de pouce.</li>' +
      '<li>Quand tu penses savoir, ouvre le Carnet et touche <b>Conclure l\'enquête</b>.</li>' +
      '<li>Ta progression est enregistrée sur cet appareil.</li></ul>', [{ label: 'Compris' }]);
  }

  function startCase(id, reset) {
    C = CASES.filter(function (c) { return c.id === id; })[0];
    S = (!reset && load(id)) || fresh();
    ART.setAgenda(C.today.short.split(' ')[0].toUpperCase(), C.today.short.split(' ')[1]);
    if (reset) save();
    if (!S.started) return playStory();
    showLock();
  }

  function playStory() {
    var st = $('#story'), i = 0;
    st.innerHTML = '<header>' + avatar(C.intro.from, C.intro.color || '#e0679a') + '<div><b>' + esc(C.intro.from) + '</b><small>maintenant</small></div></header><div class="s-msgs"></div><footer><button class="btn primary" data-take hidden>Prendre le téléphone</button></footer>';
    show('story');
    var box = $('.s-msgs', st);
    function next() {
      if (i >= C.intro.lines.length) { $('[data-take]', st).hidden = false; return; }
      var typing = document.createElement('div'); typing.className = 'bub them typing'; typing.innerHTML = '<i></i><i></i><i></i>';
      box.appendChild(typing); box.scrollTop = box.scrollHeight;
      var line = C.intro.lines[i++];
      setTimeout(function () {
        typing.className = 'bub them'; typing.textContent = line; box.scrollTop = box.scrollHeight; next();
      }, Math.min(1900, 500 + line.length * 14));
    }
    next();
  }

  /* ---------------- Écran verrouillé ---------------- */
  function showLock() {
    var l = $('#lock');
    l.innerHTML = '<div class="wp">' + wp() + '</div>' +
      '<div class="l-top"><p class="l-date">' + esc(C.today.label) + '</p><p class="l-time" data-clock>' + now() + '</p></div>' +
      '<div class="l-notifs">' + C.notifications.map(function (n) {
        var who = C.people && C.people[n.title];
        var ic = who ? '<span class="ic who"><img src="photos/' + who + '.jpg" alt=""><i>' + ART.icon(n.app) + '</i></span>' : '<span class="ic">' + ART.icon(n.app) + '</span>';
        return '<div class="notif">' + ic + '<div><b>' + esc(n.title) + '</b><p>' + esc(n.text) + '</p></div><small>' + esc(n.time) + '</small></div>';
      }).join('') + '</div>' +
      '<button class="l-open" data-unlock>' + lockGlyph() + '<span>Touche pour déverrouiller</span></button>';
    show('lock');
  }

  function pinPad(opts) {
    // opts: { len, title, sub, hint, check(code) -> bool, done(), cancel }
    var code = '';
    var wrap = document.createElement('div'); wrap.className = 'pin' + (opts.dark ? ' dark' : '');
    wrap.innerHTML = '<div class="p-head">' + lockGlyph() + '<h3>' + esc(opts.title) + '</h3><p>' + esc(opts.sub || '') + '</p></div>' +
      '<div class="dots">' + new Array(opts.len + 1).join('<i></i>') + '</div>' +
      '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(function (k) {
        return k === '' ? '<span></span>' : '<button data-k="' + k + '"' + (k === '⌫' ? ' class="del" aria-label="Effacer"' : '') + '>' + k + (typeof k === 'number' ? '<small>' + ['+', '', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'][k] + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      (opts.hint ? '<p class="p-hint">' + esc(opts.hint) + '</p>' : '') +
      (opts.cancel ? '<button class="p-cancel" data-cancel>Annuler</button>' : '');
    function paint() { wrap.querySelectorAll('.dots i').forEach(function (d, i) { d.classList.toggle('on', i < code.length); }); }
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]');
      if (e.target.closest('[data-cancel]')) { opts.cancel(); return; }
      if (!b) return;
      var k = b.dataset.k;
      if (k === '⌫') code = code.slice(0, -1);
      else if (code.length < opts.len) code += k;
      paint();
      if (code.length === opts.len) {
        setTimeout(function () {
          if (opts.check(code)) { wrap.classList.add('ok'); opts.done(); }
          else { wrap.classList.add('bad'); vib(200); setTimeout(function () { wrap.classList.remove('bad'); code = ''; paint(); }, 450); }
        }, 120);
      }
    });
    // clavier physique
    wrap._key = function (e) {
      if (/^[0-9]$/.test(e.key)) wrap.querySelector('[data-k="' + e.key + '"]').click();
      if (e.key === 'Backspace') wrap.querySelector('[data-k="⌫"]').click();
    };
    return wrap;
  }

  var keyTarget = null;
  document.addEventListener('keydown', function (e) {
    if (keyTarget && (!keyTarget.nodeType || document.body.contains(keyTarget))) keyTarget._key(e);
    if (e.key === 'Escape' && cur) { if (cur.stack.length > 1) pop(); else closeApp(); }
  });

  function askPin() {
    var l = $('#lock');
    var pad = pinPad({ len: C.pin.length, title: 'Saisis le code', sub: 'Téléphone de ' + C.owner, cancel: function () { pad.remove(); l.classList.remove('pinning'); },
      hint: C.intro.from + ' t\'a donné le code : ' + C.pin,
      check: function (c) { return c === C.pin; },
      done: function () { setTimeout(function () { l.classList.add('opening'); setTimeout(function () { l.classList.remove('opening', 'pinning'); openHome(); }, 420); }, 150); } });
    l.appendChild(pad); l.classList.add('pinning'); keyTarget = pad;
  }

  /* ---------------- Accueil ---------------- */
  function openHome() {
    var first = !S.started;
    S.started = true; save();
    var h = $('#home');
    var tile = function (id) {
      var a = C.apps[id];
      return '<button class="tile" data-open="' + id + '"><span class="ic">' + ART.icon(id) + '<b class="badge" data-badge="' + id + '"></b></span><span class="nm">' + esc(a.name) + '</span></button>';
    };
    h.innerHTML = '<div class="wp">' + wp() + '</div>' +
      '<div class="widgets"><div class="wg wg-date" data-open="agenda"><small>' + esc(C.today.label.split(' ')[0]) + '</small><b>' + esc(C.today.label.split(' ')[1]) + '</b><p>' + esc(C.widgets.next.t) + '<br><span>' + esc(C.widgets.next.h) + '</span></p></div>' +
      '<div class="wg wg-meteo" data-open="meteo"><small>' + esc(C.widgets.weather.city) + '</small><b>' + esc(C.widgets.weather.t) + '</b><p>' + esc(C.widgets.weather.sky) + '<br><span>' + esc(C.widgets.weather.range) + '</span></p></div></div>' +
      '<div class="grid">' + C.home.map(tile).join('') + '</div>' +
      '<div class="spot">' + '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>Rechercher</div>' +
      '<div class="dock">' + C.dock.map(tile).join('') + '</div>';
    show('home');
    updateBadges();
    if (first) setTimeout(howTo, 600);
    fire('home');
  }

  function unreadCount(id) {
    var a = C.apps[id];
    if (!a) return 0;
    if (a.type === 'messages') {
      if (a.lock && !S.unlocked[a.lock.key]) return 0;
      return a.threads.filter(function (t) { return (t.unread || firedMsgs(id, t.id).length) && !S.read[id + ':' + t.id + ':' + firedMsgs(id, t.id).length]; }).length;
    }
    if (a.type === 'mail') return a.folders.inbox.items.filter(function (m) { return m.unread && !S.read['mail:' + m.id]; }).length;
    if (a.type === 'phone') return S.read.phone ? 0 : a.badge;
    if (a.type === 'notebook') return S.clues.length;
    if (a.badge && !S.read[id]) return a.badge;
    return 0;
  }
  function updateBadges() {
    document.querySelectorAll('[data-badge]').forEach(function (b) {
      var n = unreadCount(b.dataset.badge);
      b.textContent = n || ''; b.hidden = !n;
      b.classList.toggle('gold', b.dataset.badge === 'carnet');
    });
  }

  /* =================================================================
     APPLICATIONS : ouverture, pile de vues, retour
     ================================================================= */
  function openApp(id, fromEl) {
    var def = C.apps[id];
    if (!def) return;
    if (cur) { cur.el.remove(); cur = null; }
    var el = document.createElement('div');
    el.className = 'app t-' + def.type + (def.dark || def.secure ? ' dark' : '') + (def.type === 'notebook' ? ' paper' : '');
    var r = (fromEl || screen).getBoundingClientRect(), s = screen.getBoundingClientRect();
    el.style.transformOrigin = (r.left + r.width / 2 - s.left) + 'px ' + (r.top + r.height / 2 - s.top) + 'px';
    $('#apps').appendChild(el);
    cur = { id: id, def: def, el: el, stack: [] };
    if (def.lock && !S.unlocked[def.lock.key]) push(def.lock.text ? appTextLock(def) : pinView(def));
    else push(R[def.type](def, id));
    void el.offsetWidth;
    el.classList.add('open');
    screen.classList.add('in-app');
    screen.classList.toggle('lightbar', def.type === 'notebook');
  }
  function closeApp() {
    if (!cur) return;
    var el = cur.el; cur = null; keyTarget = null;
    el.classList.remove('open'); el.classList.add('closing');
    screen.classList.remove('in-app', 'lightbar');
    setTimeout(function () { el.remove(); }, 380);
    updateBadges();
  }

  function viewHTML(v, back) {
    var head = v.nohead ? '' :
      '<header class="nav' + (v.large ? ' large' : '') + '">' +
      (back != null ? '<button class="back" data-back><svg viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(back) + '</span></button>' : '<span></span>') +
      '<h1>' + (v.titleHTML || esc(v.title || '')) + '</h1>' + (v.right || '<span></span>') + '</header>' +
      (v.large ? '<h2 class="big">' + esc(v.title) + '</h2>' : '');
    return head + '<div class="vb">' + v.render() + '</div>' + (v.foot ? v.foot() : '');
  }
  function push(v) {
    var el = document.createElement('section');
    el.className = 'view ' + (v.cls || '');
    var prev = cur.stack[cur.stack.length - 1];
    el.innerHTML = viewHTML(v, prev ? (prev.v.backLabel || prev.v.title || 'Retour') : null);
    handlers.set(el, v);
    cur.el.appendChild(el);
    if (prev) { void el.offsetWidth; el.classList.add('enter'); prev.el.classList.add('behind'); requestAnimationFrame(function () { el.classList.add('in'); }); }
    else el.classList.add('in');
    cur.stack.push({ v: v, el: el });
    if (v.after) v.after(el);
    if (v.keys) keyTarget = v.keys;
    return el;
  }
  function pop() {
    if (!cur || cur.stack.length < 2) return;
    var top = cur.stack.pop(), prev = cur.stack[cur.stack.length - 1];
    top.el.classList.remove('in');
    prev.el.classList.remove('behind');
    setTimeout(function () { top.el.remove(); }, 330);
    if (prev.v.onShow) prev.v.onShow(prev.el);
    keyTarget = prev.v.keys || null;
    updateBadges();
  }
  function replaceTop(v) {
    var top = cur.stack.pop(); top.el.remove();
    var el = push(v); el.classList.add('in');
  }
  function refresh(el) {
    var v = handlers.get(el);
    var vb = el.querySelector('.vb'), y = vb.scrollTop;
    vb.innerHTML = v.render(); vb.scrollTop = y;
    if (v.after) v.after(el, true);
  }

  /* Vue « verrouillée » d'une application (code chiffré) */
  function pinView(def) {
    var pad;
    return { nohead: true, cls: 'locked', render: function () { return ''; },
      after: function (el) {
        pad = pinPad({ len: def.lock.len || def.lock.code.length, title: def.lock.title || def.name, sub: def.lock.hint, dark: true,
          check: function (c) { return c === def.lock.code; },
          done: function () {
            S.unlocked[def.lock.key] = true; save();
            toast(def.name + ' déverrouillé');
            fire('unlock:' + def.lock.key);
            setTimeout(function () { replaceTop(R[def.type](def, cur.id)); }, 350);
          } });
        el.querySelector('.vb').appendChild(pad);
        this.keys = pad; keyTarget = pad;
      } };
  }

  /* ---------------- Feuille modale ---------------- */
  function sheet(html, buttons) {
    var sh = $('#sheet');
    sh.innerHTML = '<div class="sh-card">' + html + '<div class="sh-btns">' + (buttons || [{ label: 'OK' }]).map(function (b, i) {
      return '<button class="btn ' + (b.cls || (i === (buttons || []).length - 1 ? 'primary' : 'ghost')) + '" data-sh="' + i + '">' + esc(b.label) + '</button>';
    }).join('') + '</div></div>';
    sh.classList.add('show');
    sh.onclick = function (e) {
      var b = e.target.closest('[data-sh]');
      if (!b && e.target !== sh) return;
      sh.classList.remove('show');
      var fn = b && (buttons || [])[+b.dataset.sh] && buttons[+b.dataset.sh].fn;
      if (fn) fn();
    };
  }

  /* =================================================================
     RENDUS DES APPLICATIONS (R[type])
     ================================================================= */
  var R = {};

  /* ---------- Messages (et Murmure) ---------- */
  R.messages = function (def, appId) {
    return { title: def.name, large: true, cls: 'list-view',
      render: function () {
        return (def.secure ? '<p class="sec-note">' + lockGlyph() + ' Chiffré de bout en bout. Aucune sauvegarde.</p>' : '<div class="search">Rechercher</div>') +
          '<ul class="rows threads">' + def.threads.map(function (t) {
            var extra = firedMsgs(appId, t.id), last = extra.length ? extra[extra.length - 1] : null;
            var unread = (t.unread || extra.length) && !S.read[appId + ':' + t.id + ':' + extra.length];
            return '<li data-a="thread" data-arg="' + t.id + '">' + (unread ? '<i class="dot"></i>' : '<i class="dot off"></i>') + avatar(t.name, t.color, 46) +
              '<div class="r-main"><div class="r-top"><b>' + esc(t.name) + '</b><small>' + esc(last ? last.h : t.when) + '</small></div><p>' + esc(last ? last.t : t.preview) + '</p></div></li>';
          }).join('') + '</ul>';
      },
      onShow: function (el) { refresh(el); },
      on: { thread: function (id) {
        var t = def.threads.filter(function (x) { return x.id === id; })[0];
        var extra = firedMsgs(appId, t.id);
        S.read[appId + ':' + t.id + ':' + extra.length] = 1; save();
        push(threadView(t, def, extra));
      } } };
  };
  function threadView(t, def, extra) {
    var msgs = t.msgs.concat(extra);
    return { backLabel: def.name, titleHTML: '<span class="th-head">' + avatar(t.name, t.color, 28) + '<span>' + esc(t.name) + (t.sub || t.group ? '<small>' + esc(t.sub || t.group) + '</small>' : '') + '</span></span>', title: t.name, cls: 'thread',
      render: function () {
        var lastFrom = null, lastI = msgs.length - 1;
        var rcpt = msgs[lastI] && msgs[lastI].from === 'me' ? '<p class="rcpt">' + (def.secure ? 'Distribué' : 'Lu ' + esc(msgs[lastI].h)) + '</p>' : '';
        return '<div class="msgs">' + (def.secure ? '<p class="sec-note small">' + lockGlyph() + ' Les messages de cette conversation sont chiffrés.</p>' : '') + msgs.map(function (m, i) {
          if (m.day) { lastFrom = null; return '<p class="day">' + esc(m.day) + '</p>'; }
          var me = m.from === 'me', who = me ? 'me' : 'them';
          var label = (!me && m.from !== 'them' && m.from !== lastFrom) ? '<small class="who">' + esc(m.from) + '</small>' : '';
          lastFrom = m.from;
          var body = m.img ? '<button class="bub-img" data-a="photo" data-arg="' + m.img + '">' + pic(photoArt(m.img)) + '</button>' : '';
          var nx = msgs[i + 1], end = !nx || nx.day || nx.from !== m.from;
          return label + '<div class="bub ' + who + (end ? ' end' : '') + (m.img ? ' has-img' : '') + '">' + body + fmt(m.t) + '<time>' + esc(m.h) + '</time></div>' + (m.clue ? '<div class="clue-row ' + who + '">' + clueBtn(m.clue) + '</div>' : '');
        }).join('') + rcpt + '</div>';
      },
      foot: function () { return '<div class="compose"><span>' + (def.compose || (def.secure ? 'Message chiffré' : 'iMessage')) + '</span></div>'; },
      after: function (el) { var vb = el.querySelector('.vb'); vb.scrollTop = vb.scrollHeight; },
      on: { photo: openPhoto } };
  }
  function findPhoto(id) {
    var all = [];
    Object.keys(C.apps).forEach(function (k) { if (C.apps[k].type === 'photos') all = all.concat(C.apps[k].items); });
    return all.filter(function (x) { return x.id === id; })[0];
  }
  function photoArt(id) { var p = findPhoto(id); return p ? p.art : 'seine'; }

  /* ---------- Téléphone ---------- */
  R.phone = function (def) {
    S.read.phone = 1; save();
    var open = -1;
    return { title: 'Récents', large: true, cls: 'list-view',
      render: function () {
        return '<ul class="rows calls">' + def.calls.map(function (c, i) {
          return '<li data-a="call" data-arg="' + i + '"><span class="c-ic">' + (c.out ? '↗' : '') + '</span><div class="r-main"><div class="r-top"><b class="' + (c.missed ? 'miss' : '') + '">' + esc(c.name) + (c.n > 1 ? ' (' + c.n + ')' : '') + '</b><small>' + esc(c.when) + '</small></div><p>' + (c.missed ? 'Appel manqué' : c.out ? 'Sortant' : 'Entrant') + '</p>' +
            (open === i ? '<p class="c-det">' + esc(c.detail) + '</p>' : '') + '</div></li>';
        }).join('') + '</ul>' +
          (def.voicemail ? '<h3 class="sect">Messagerie vocale</h3><ul class="rows">' + def.voicemail.map(function (v) {
            return '<li class="vm"><div class="r-main"><div class="r-top"><b>' + esc(v.from) + '</b><small>' + esc(v.when) + '</small></div><p class="vm-t">« ' + esc(v.text) + ' »</p><small class="muted">Transcription · ' + esc(v.len) + '</small>' + (v.clue ? clueBtn(v.clue) : '') + '</div></li>';
          }).join('') + '</ul>' : '');
      },
      on: { call: function (i, el) { open = open === +i ? -1 : +i; refresh(el.closest('.view')); } } };
  };

  /* ---------- Mail ---------- */
  R.mail = function (def) {
    var keys = Object.keys(def.folders);
    return { title: 'Boîtes', large: true, cls: 'list-view',
      render: function () {
        return '<ul class="rows boxes">' + keys.map(function (k) {
          var f = def.folders[k], n = k === 'inbox' ? unreadCount('mail') : 0;
          return '<li data-a="folder" data-arg="' + k + '"><span class="f-ic f-' + k + '"></span><div class="r-main"><b>' + esc(f.name) + '</b></div><small>' + (n || f.items.length) + '</small>' + chevron() + '</li>';
        }).join('') + '</ul>';
      },
      onShow: function (el) { refresh(el); },
      on: { folder: function (k) { push(folderView(def, k)); } } };
  };
  function folderView(def, k) {
    var f = def.folders[k];
    return { title: f.name, large: true, backLabel: f.name, cls: 'list-view',
      render: function () {
        return '<ul class="rows mails">' + f.items.map(function (m) {
          var unread = m.unread && !S.read['mail:' + m.id];
          return '<li data-a="mail" data-arg="' + m.id + '">' + (unread ? '<i class="dot"></i>' : '<i class="dot off"></i>') + '<div class="r-main"><div class="r-top"><b>' + esc(m.from) + '</b><small>' + esc(m.when) + '</small></div><p class="subj">' + esc(m.subj) + '</p><p>' + esc(m.body.replace(/\*\*/g, '').slice(0, 90)) + '…</p></div></li>';
        }).join('') + '</ul>' + (k === 'trash' ? '<p class="foot-note">Les éléments sont supprimés définitivement après 30 jours.</p>' : '');
      },
      onShow: function (el) { refresh(el); },
      on: { mail: function (id) {
        var m = f.items.filter(function (x) { return x.id === id; })[0];
        S.read['mail:' + id] = 1; save();
        push(mailView(m));
      } } };
  }
  function mailView(m) {
    return { title: '', cls: 'mail-view',
      render: function () {
        var t = m.ticket;
        return '<h2 class="m-subj">' + esc(m.subj) + '</h2><div class="m-from">' + avatar(m.from.replace('À : ', ''), '#8e8e93', 40) + '<div><b>' + esc(m.from) + '</b><small>À : ' + esc(C.apps.reglages.owner.name) + ' · ' + esc(m.when) + '</small></div></div>' +
          (t ? '<div class="ticket' + (t.bus ? ' bus' : '') + '"><div><small>Départ</small><b>' + esc(t.a) + '</b></div><span class="tk-line"></span><div><small>Arrivée</small><b>' + esc(t.b) + '</b></div><p>' + esc(t.d) + '<br>' + esc(t.x) + '</p></div>' : '') +
          '<div class="m-body">' + fmt(m.body) + '</div>' +
          (m.quote ? '<blockquote>' + fmt(m.quote) + '</blockquote>' : '') +
          (m.img ? '<button class="m-img" data-a="photo" data-arg="' + m.img + '">' + pic(photoArt(m.img)) + '</button>' : '') +
          (m.clue ? '<div class="m-clue">' + clueBtn(m.clue) + '</div>' : '');
      }, on: { photo: openPhoto } };
  }

  /* ---------- Photos ---------- */
  R.photos = function (def) {
    return { title: def.title || 'Photothèque', large: true, cls: 'photos',
      render: function () {
        return '<p class="ph-count">' + esc(def.sub || def.items.length + ' photos') + '</p><div class="ph-grid">' + def.items.map(function (p, i) {
          return '<button data-a="open" data-arg="' + i + '">' + pic(p.art) + '</button>';
        }).join('') + '</div>';
      },
      on: { open: function (i) { push(viewer(def.items, +i)); } } };
  };
  function openPhoto(id) {
    var p = findPhoto(id);
    if (p) push(viewer([p], 0));
  }
  function viewer(items, start) {
    var idx = start, info = false;
    function meta() {
      var p = items[idx];
      return '<div class="pv-meta"><b>' + esc(p.title) + '</b><small>' + esc(p.date) + '</small>' +
        (info ? '<p class="pv-info">' + lockGlyph().replace('lk', 'lk pin-ic') + esc(p.place) + (p.note ? '<br><br>' + esc(p.note) : '') + '</p>' : '') +
        '<div class="pv-btns"><button class="btn ghost sm" data-a="info">' + (info ? 'Masquer les infos' : 'Infos') + '</button>' + clueBtn(p.clue) + '</div></div>';
    }
    return { title: '', cls: 'viewer', backLabel: 'Photos',
      right: '<span class="pv-n">' + (items.length > 1 ? '' : '') + '</span>',
      render: function () {
        return '<div class="pv-strip">' + items.map(function (p) { return '<figure>' + pic(p.art).replace('xMidYMid slice', 'xMidYMid meet') + '</figure>'; }).join('') + '</div>' +
          (items.length > 1 ? '<div class="pv-nav"><button data-a="prev" aria-label="Photo précédente">‹</button><button data-a="next" aria-label="Photo suivante">›</button></div>' : '') +
          '<div class="pv-m">' + meta() + '</div>';
      },
      after: function (el) {
        var strip = el.querySelector('.pv-strip');
        requestAnimationFrame(function () { strip.scrollLeft = idx * strip.clientWidth; });
        var t;
        strip.addEventListener('scroll', function () {
          clearTimeout(t);
          t = setTimeout(function () {
            var n = Math.round(strip.scrollLeft / strip.clientWidth);
            if (n !== idx) { idx = n; info = false; el.querySelector('.pv-m').innerHTML = meta(); }
          }, 80);
        });
        this._el = el;
      },
      keys: { _key: function (e) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); } },
      on: {
        info: function (a, b) { info = !info; b.closest('.view').querySelector('.pv-m').innerHTML = meta(); },
        prev: function (a, b) { go(-1, b); }, next: function (a, b) { go(1, b); }
      } };
    function go(d, b) {
      var el = b ? b.closest('.view') : cur.stack[cur.stack.length - 1].el;
      var strip = el.querySelector('.pv-strip');
      var n = Math.max(0, Math.min(items.length - 1, idx + d));
      strip.scrollTo({ left: n * strip.clientWidth, behavior: 'smooth' });
    }
  }

  /* ---------- Agenda ---------- */
  var MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  R.agenda = function (def) {
    var mi = def.months.indexOf(def.start), sel = C.today.iso;
    function evs(d) { return def.events.filter(function (e) { return e.d === d; }).sort(function (a, b) { return a.h < b.h ? -1 : 1; }); }
    function pad(n) { return String(n).padStart(2, '0'); }
    return { title: '', cls: 'agenda',
      render: function () {
        var ym = def.months[mi].split('-'), y = +ym[0], m = +ym[1] - 1;
        var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
        var cells = '';
        for (var i = 0; i < off; i++) cells += '<span></span>';
        for (var d = 1; d <= nd; d++) {
          var iso = y + '-' + pad(m + 1) + '-' + pad(d), e = evs(iso);
          cells += '<button data-a="day" data-arg="' + iso + '" class="' + (iso === sel ? 'sel ' : '') + (iso === C.today.iso ? 'today' : '') + '">' + d + (e.length ? '<i>' + e.slice(0, 3).map(function (x) { return '<b style="background:' + x.color + '"></b>'; }).join('') + '</i>' : '') + '</button>';
        }
        var sd = new Date(sel + 'T12:00:00'), list = evs(sel);
        return '<div class="cal-head"><button data-a="mon" data-arg="-1" ' + (mi ? '' : 'disabled') + '>‹</button><h2>' + MONTHS[m] + ' <span>' + y + '</span></h2><button data-a="mon" data-arg="1" ' + (mi < def.months.length - 1 ? '' : 'disabled') + '>›</button></div>' +
          '<div class="cal-dow">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<div class="cal-grid">' + cells + '</div>' +
          '<h3 class="sect">' + DAYS[sd.getDay()] + ' ' + sd.getDate() + ' ' + MONTHS[sd.getMonth()] + '</h3>' +
          (list.length ? '<ul class="evs">' + list.map(function (e) {
            return '<li style="--c:' + e.color + '"><small>' + esc(e.h) + '</small><div><b>' + esc(e.t) + '</b>' + (e.place ? '<p>' + esc(e.place) + '</p>' : '') + (e.clue ? clueBtn(e.clue) : '') + '</div></li>';
          }).join('') + '</ul>' : '<p class="empty">Aucun événement</p>');
      },
      on: {
        mon: function (d, b) { mi = Math.max(0, Math.min(def.months.length - 1, mi + +d)); refresh(b.closest('.view')); },
        day: function (iso, b) { sel = iso; refresh(b.closest('.view')); }
      } };
  };

  /* ---------- Plans ---------- */
  R.plans = function (def) {
    var tab = 'fav', active = null;
    function place(id) { return def.places.filter(function (p) { return p.id === id; })[0]; }
    return { title: '', nohead: true, cls: 'plans',
      render: function () {
        var p = active && place(active);
        var body = '';
        if (tab === 'fav') body = '<ul class="rows">' + def.places.filter(function (x) { return x.fav; }).map(function (x) {
          return '<li data-a="place" data-arg="' + x.id + '"><span class="pl-ic">★</span><div class="r-main"><b>' + esc(x.name) + '</b><p>' + esc(x.sub) + '</p>' + (x.clue ? clueBtn(x.clue) : '') + '</div></li>'; }).join('') + '</ul>';
        if (tab === 'hist') body = '<p class="foot-note">Historique des positions de cet iPhone, enregistré par Localiz.</p>' + def.history.map(function (d) {
          return '<h3 class="sect">' + esc(d.day) + '</h3><ul class="tl">' + d.items.map(function (it) {
            return '<li' + (it.p ? ' data-a="place" data-arg="' + it.p + '"' : '') + ' class="' + (it.p && it.p === active ? 'on' : '') + '"><small>' + esc(it.h) + '</small><div><b>' + esc(it.t) + '</b>' + (it.clue ? clueBtn(it.clue) : '') + '</div></li>';
          }).join('') + '</ul>';
        }).join('');
        if (tab === 'search') body = '<h3 class="sect">Recherches récentes</h3><ul class="rows">' + def.searches.map(function (s) { return '<li><span class="pl-ic">⌕</span><div class="r-main"><b>' + esc(s) + '</b></div></li>'; }).join('') + '</ul>' +
          (def.searchClue ? '<div class="m-clue">' + clueBtn(def.searchClue) + '</div>' : '');
        return '<div class="map">' + ART.map(def.places, active, def.water) + '</div>' +
          '<div class="map-sheet"><i class="grab"></i>' +
          (p ? '<div class="pl-card"><b>' + esc(p.name) + '</b><p>' + esc(p.sub) + '</p></div>' : '') +
          '<div class="seg">' + [['fav', 'Favoris'], ['hist', 'Historique'], ['search', 'Recherches']].map(function (t) { return '<button data-a="tab" data-arg="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' + body + '</div>';
      },
      on: {
        tab: function (t, b) { tab = t; refresh(b.closest('.view')); },
        place: function (id, b) { active = active === id ? null : id; refresh(b.closest('.view')); }
      } };
  };

  /* ---------- Notes ---------- */
  R.notes = function (def) {
    return { title: 'Notes', large: true, cls: 'list-view notes',
      render: function () {
        return '<ul class="rows card">' + def.items.map(function (n) {
          var locked = n.lock && !S.unlocked[n.lock.key];
          return '<li data-a="note" data-arg="' + n.id + '"><div class="r-main"><b>' + (n.lock ? lockGlyph() + ' ' : '') + esc(n.title) + '</b><p><span>' + esc(n.when) + '</span> ' + (locked ? 'Verrouillée' : esc(n.body.replace(/\*\*/g, '').split('\n').filter(Boolean)[n.lock ? 1 : 0] || '')) + '</p></div></li>';
        }).join('') + '</ul><p class="foot-note">' + def.items.length + ' notes</p>';
      },
      onShow: function (el) { refresh(el); },
      on: { note: function (id) {
        var n = def.items.filter(function (x) { return x.id === id; })[0];
        push(n.lock && !S.unlocked[n.lock.key] ? noteLock(n) : noteView(n));
      } } };
  };
  function noteView(n) {
    return { title: '', backLabel: 'Notes', cls: 'note-view',
      render: function () { return '<small class="n-date">' + esc(n.when) + '/2026</small><h2>' + esc(n.title) + '</h2><div class="n-body">' + fmt(n.body) + '</div>' + (n.clue ? '<div class="m-clue">' + clueBtn(n.clue) + '</div>' : ''); } };
  }
  /* Verrou par mot de passe (notes, albums…) */
  function textLock(o) {
    // o : { back, cls, h2, sub, lock, btn, onOk }
    return { title: '', backLabel: o.back, cls: 'note-lock ' + (o.cls || ''),
      render: function () {
        return '<div class="nl">' + lockGlyph() + '<h2>' + esc(o.h2) + '</h2><p>' + esc(o.sub) + '</p>' +
          '<p class="nl-hint">Indice : ' + esc(o.lock.hint) + '</p>' +
          '<form data-form><input type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Mot de passe" aria-label="Mot de passe"><button class="btn primary">' + esc(o.btn) + '</button></form><p class="nl-err" hidden>Mot de passe incorrect.</p></div>';
      },
      after: function (el) {
        var f = el.querySelector('[data-form]');
        var norm = function (x) { return String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s\-_.']/g, ''); };
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var v = norm(f.querySelector('input').value);
          if ([o.lock.code].concat(o.lock.alts || []).map(norm).indexOf(v) >= 0) {
            S.unlocked[o.lock.key] = true; save();
            o.onOk();
            fire('unlock:' + o.lock.key);
          } else {
            var err = el.querySelector('.nl-err'); err.hidden = false; f.classList.add('bad'); vib(200);
            setTimeout(function () { f.classList.remove('bad'); }, 450);
          }
        });
      } };
  }
  function noteLock(n) {
    return textLock({ back: 'Notes', h2: 'Cette note est verrouillée', sub: 'Saisis le mot de passe des notes pour afficher « ' + n.title + ' ».', lock: n.lock, btn: 'Afficher la note',
      onOk: function () { addClue(n.lock.key, true); toast('Note déverrouillée · ajoutée au carnet'); replaceTop(noteView(n)); } });
  }
  function appTextLock(def) {
    return textLock({ cls: 'app-lock', h2: def.lock.title || def.name, sub: def.lock.sub || '', lock: def.lock, btn: def.lock.btn || 'Ouvrir',
      onOk: function () { if (C.clues[def.lock.key]) addClue(def.lock.key, true); toast(def.name + ' déverrouillé'); replaceTop(R[def.type](def, cur.id)); } });
  }

  /* ---------- Réseau social (Lueur) ---------- */
  R.social = function (def) {
    var tab = 'feed';
    function post(p, who, color) {
      return '<article class="post"><header>' + avatar(who, color, 32) + '<b>' + esc(who) + '</b><small>' + esc(p.when) + '</small></header>' +
        '<div class="p-img">' + pic(p.art) + '</div>' +
        '<div class="p-act"><span>♡</span><span>◯</span><span>➤</span></div><p class="p-likes">' + p.likes + ' j\'aime</p>' +
        '<p class="p-txt"><b>' + esc(who) + '</b> ' + esc(p.text) + '</p>' +
        (p.comments.length ? '<ul class="p-com">' + p.comments.map(function (c) { return '<li><b>' + esc(c[0]) + '</b> ' + esc(c[1]) + '</li>'; }).join('') + '</ul>' : '') +
        (p.clue ? '<div class="p-clue">' + [].concat(p.clue).map(clueBtn).join('') + '</div>' : '') + '</article>';
    }
    return { title: '', titleHTML: '<span class="lueur-logo">Lueur</span>', cls: 'social',
      render: function () {
        var body = tab === 'feed'
          ? def.feed.map(function (p) { return post(p, p.who, p.color); }).join('')
          : '<div class="prof"><div class="pr-top">' + avatar(def.me.name, '#d83d7c', 78) + '<div class="pr-stats"><p><b>' + def.posts.length + '</b>publications</p><p><b>' + def.me.followers + '</b>abonnés</p><p><b>' + def.me.following + '</b>abonnements</p></div></div>' +
            '<b>' + esc(def.me.name) + '</b><p class="pr-bio">' + fmt(def.me.bio) + '</p></div>' +
            def.posts.map(function (p) { return post(p, def.me.handle, '#d83d7c'); }).join('');
        return '<div class="seg">' + [['feed', 'Fil'], ['me', '@' + def.me.handle]].map(function (t) { return '<button data-a="tab" data-arg="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>' + body;
      },
      on: { tab: function (t, b) { tab = t; var v = b.closest('.view'); refresh(v); v.querySelector('.vb').scrollTop = 0; } } };
  };

  /* ---------- Banques ---------- */
  R.bank = function (def) {
    var open = null;
    return { title: def.bank, cls: 'bank' + (def.dark ? ' nb' : ''),
      render: function () {
        var shown = false;
        return '<div class="b-card" style="--c:' + def.color + '"><small>' + esc(def.account) + '</small><b>' + esc(def.balance) + ' €</b><span>' + esc(def.number) + '</span></div>' +
          '<h3 class="sect">Opérations</h3>' + def.tx.map(function (d, di) {
            return '<p class="b-day">' + esc(d.day) + '</p><ul class="rows tx">' + d.items.map(function (t, ti) {
              var k = di + '-' + ti, flag = t[3] === true, cl = '';
              if (flag && !shown) { shown = true; cl = clueBtn(def.clue); }
              return '<li data-a="tx" data-arg="' + k + '" class="' + (flag ? 'flag' : '') + '"><div class="r-main"><div class="r-top"><b>' + esc(t[0]) + '</b><b class="' + (t[1][0] === '+' ? 'pos' : '') + '">' + esc(t[1]) + ' €</b></div><p>' + esc(t[2]) + '</p>' +
                (open === k ? '<p class="c-det">' + (t[1][0] === '+' ? 'Virement reçu' : 'Carte ' + esc(def.number)) + ' · ' + esc(d.day.toLowerCase()) + ' · opération validée</p>' : '') + cl + '</div></li>';
            }).join('') + '</ul>';
          }).join('');
      },
      on: { tx: function (k, b) { open = open === k ? null : k; refresh(b.closest('.view')); } } };
  };

  /* ---------- Courses (Cabas) ---------- */
  R.shop = function (def) {
    var tab = 'orders';
    return { title: 'Cabas', large: true, cls: 'list-view shop',
      render: function () {
        return '<div class="seg">' + [['orders', 'Commandes'], ['favs', 'Mes habituels']].map(function (t) { return '<button data-a="tab" data-arg="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
          (tab === 'orders' ? '<ul class="rows card">' + def.orders.map(function (o) {
            return '<li data-a="order" data-arg="' + o.id + '"><span class="sh-ic"><svg viewBox="0 0 24 24">' + ART.glyph('cabas') + '</svg></span><div class="r-main"><div class="r-top"><b>Commande n° ' + esc(o.id) + '</b><small>' + esc(o.when) + '</small></div><p>' + esc(o.status) + ' · ' + esc(o.total) + '</p></div>' + chevron() + '</li>';
          }).join('') + '</ul>' : '<ul class="rows card">' + def.favs.map(function (f) { return '<li><div class="r-main"><b>' + esc(f) + '</b></div><span class="add">+</span></li>'; }).join('') + '</ul>');
      },
      on: {
        tab: function (t, b) { tab = t; refresh(b.closest('.view')); },
        order: function (id) {
          var o = def.orders.filter(function (x) { return x.id === id; })[0];
          push({ title: 'Commande n° ' + o.id, backLabel: 'Cabas', cls: 'list-view shop', render: function () {
            return '<div class="o-status"><b>' + esc(o.status) + '</b><p>' + esc(o.when) + '</p></div><h3 class="sect">Adresse de livraison</h3><p class="o-addr">' + esc(o.addr) + '</p>' +
              '<h3 class="sect">Articles</h3><ul class="rows card">' + o.items.map(function (it) { return '<li><div class="r-main"><b>' + esc(it) + '</b></div></li>'; }).join('') + '</ul><p class="o-tot">Total <b>' + esc(o.total) + '</b></p>' +
              (o.clue ? '<div class="m-clue">' + clueBtn(o.clue) + '</div>' : '');
          } });
        }
      } };
  };

  /* ---------- Localiz ---------- */
  R.locator = function (def) {
    var max = Math.max.apply(null, def.week.map(function (w) { return w[1]; }));
    return { title: 'Localiz', cls: 'locator',
      render: function () {
        return '<div class="lz-radar"><i></i><i></i><i></i><span class="lz-dot"></span><p>Position partagée : <b>' + esc(def.where) + '</b></p></div>' +
          '<div class="lz-card"><div class="lz-row">' + avatar(def.with, '#5b6cff', 44) + '<div><b>' + esc(def.with) + '</b><p>voit votre position</p></div><span class="lz-live">EN DIRECT</span></div>' +
          '<dl><dt>Mode</dt><dd>Permanent</dd><dt>Depuis le</dt><dd>' + esc(def.since) + '</dd><dt>Dernière consultation</dt><dd>' + esc(def.last) + '</dd></dl></div>' +
          '<h3 class="sect">Consultations de votre position · cette semaine</h3><div class="lz-bars">' + def.week.map(function (w) {
            return '<div><span style="height:' + Math.round(w[1] / max * 100) + '%"><em>' + w[1] + '</em></span><small>' + w[0] + '</small></div>';
          }).join('') + '</div>' +
          '<div class="m-clue">' + clueBtn(def.clue) + '</div>' +
          '<button class="btn danger wide" data-a="stop">Arrêter le partage</button>';
      },
      on: { stop: function () {
        sheet('<h3>Arrêter le partage ?</h3><p>' + esc(def.with) + ' recevra immédiatement une notification.</p><p class="muted">' + esc(def.stopNote) + '</p>', [{ label: 'Ne rien toucher' }]);
      } } };
  };

  /* ---------- Serrures connectées (Kéy) ---------- */
  R.locks = function (def) {
    var tabs = def.tabs || [['log', 'Journal'], ['doors', 'Portes'], ['codes', 'Codes']], tab = tabs[0][0];
    var stills = [];
    return { title: def.name, cls: 'locks' + (def.theme ? ' th-' + def.theme : ''),
      render: function () {
        var body = ''; stills = [];
        if (tab === 'doors') body = '<ul class="rows card">' + def.doors.map(function (d) {
          return '<li><span class="k-ic' + (d.open ? ' open' : '') + '">' + (def.doorIcon === 'file' ? fileGlyph() : def.doorIcon === 'cam' ? camGlyph() : lockGlyph()) + '</span><div class="r-main"><b>' + esc(d.name) + '</b><p>' + esc(d.state) + '</p></div></li>'; }).join('') + '</ul>';
        if (tab === 'log') body = def.log.map(function (d) {
          return '<h3 class="sect">' + esc(d.day) + '</h3><ul class="rows card">' + d.items.map(function (it) {
            var th = '';
            if (it.art) { stills.push({ art: it.art, title: it.door, date: d.day + ' · ' + it.h, place: def.property, note: it.note || it.who }); th = '<button class="k-still" data-a="still" data-arg="' + (stills.length - 1) + '">' + pic(it.art) + '<i>' + esc(it.h) + '</i></button>'; }
            return '<li class="' + (it.alert ? 'flag' : '') + (it.art ? ' has-still' : '') + '"><small class="k-h">' + esc(it.h) + '</small><div class="r-main"><b>' + esc(it.door) + '</b><p>' + esc(it.who) + '</p>' + th + (it.clue ? clueBtn(it.clue) : '') + '</div></li>';
          }).join('') + '</ul>';
        }).join('');
        if (tab === 'codes') body = '<ul class="rows card">' + def.codes.map(function (c) {
          return '<li><div class="r-main"><div class="r-top"><b>' + esc(c.who) + '</b><small>' + esc(c.role) + '</small></div><p>' + esc(c.scope) + '<br>Dernière utilisation : ' + esc(c.last) + '</p>' + (c.clue ? clueBtn(c.clue) : '') + '</div></li>';
        }).join('') + '</ul>';
        return '<div class="k-head"><small>' + esc(def.headLabel || 'Propriété') + '</small><b>' + esc(def.property) + '</b><p>' + esc(def.status) + '</p></div>' +
          '<div class="seg">' + tabs.map(function (t) { return '<button data-a="tab" data-arg="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' + body;
      },
      on: { tab: function (t, b) { tab = t; refresh(b.closest('.view')); }, still: function (i) { push(viewer([stills[+i]], 0)); } } };
  };

  function fileGlyph() { return '<svg class="lk" viewBox="0 0 16 20"><path d="M2 2.5A1.5 1.5 0 0 1 3.5 1H10l4 4v12.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 17.5z" fill="currentColor"/><path d="M10 1v4h4" fill="none" stroke="#000" stroke-opacity=".35"/></svg>'; }
  function camGlyph() { return '<svg class="lk" viewBox="0 0 20 16"><rect x="1" y="3" width="13" height="10" rx="2" fill="currentColor"/><path d="M14 6.5l5-3v9l-5-3z" fill="currentColor"/></svg>'; }

  /* ---------- Météo ---------- */
  R.weather = function (def) {
    return { title: 'Météo', large: true, cls: 'weather',
      render: function () {
        return def.cities.map(function (c, i) {
          return '<div class="w-card' + (i ? '' : ' cur') + '"><div class="w-top"><div><b>' + esc(c.name) + '</b><small>' + (i ? esc(c.added || '') : 'Ma position') + '</small></div><span class="w-t">' + c.t + '°</span></div>' +
            '<div class="w-bot"><span>' + esc(c.sky) + '</span><span>Max. ' + c.hi + '° Min. ' + c.lo + '°</span></div>' +
            '<div class="w-days">' + c.days.map(function (d) { return '<p><small>' + d[0] + '</small><b>' + d[2] + '°</b><small>' + esc(d[1]) + '</small></p>'; }).join('') + '</div>' +
            (c.clue ? clueBtn(c.clue) : '') + '</div>';
        }).join('');
      } };
  };

  /* ---------- Réglages ---------- */
  R.settings = function (def) {
    return { title: 'Réglages', large: true, cls: 'list-view settings',
      render: function () {
        var row = function (ic, color, label, val, act) { return '<li' + (act ? ' data-a="' + act + '"' : '') + '><span class="s-ic" style="background:' + color + '">' + ic + '</span><div class="r-main"><b>' + esc(label) + '</b></div><small>' + esc(val || '') + '</small>' + (act ? chevron() : '') + '</li>'; };
        return '<ul class="rows card"><li class="me">' + avatar(def.owner.name, '#d83d7c', 56) + '<div class="r-main"><b>' + esc(def.owner.name) + '</b><p>' + esc(def.owner.sub) + '</p></div></li></ul>' +
          '<ul class="rows card">' + row('✈', '#ff9f0a', 'Mode avion', 'Non') + row('◉', '#0a84ff', 'Wi-Fi', 'Non connecté') + row('▮', '#30d158', 'Batterie', C.battery + ' %') + '</ul>' +
          '<ul class="rows card">' + row('SOS', '#ff3b30', 'Contact d\'urgence', def.ice.name, 'ice') + row('◎', '#5e5ce6', 'Confidentialité et localisation', def.privacy || 'Toujours', null) + row('⌗', '#8e8e93', 'Code', 'Activé') + '</ul>' +
          '<h3 class="sect">Traces · le jeu</h3><ul class="rows card">' +
          row('＋', '#1e2a3f', 'Installer sur l\'écran d\'accueil', '', 'install') +
          row('↺', '#1e2a3f', 'Recommencer cette enquête', '', 'reset') +
          row('▤', '#1e2a3f', 'Changer d\'enquête', '', 'menu') +
          row('?', '#1e2a3f', 'Comment jouer', '', 'how') + '</ul>' +
          '<p class="foot-note">Tous les personnages, messages, comptes et lieux de ce téléphone sont fictifs. Traces n\'accède à aucune donnée de ton appareil. Ta progression est enregistrée uniquement ici.</p>';
      },
      on: {
        ice: function () {
          push({ title: 'Urgence', backLabel: 'Réglages', cls: 'list-view settings', render: function () {
            return '<h3 class="sect">Contacts d\'urgence</h3><ul class="rows card"><li>' + avatar(def.ice.name, '#e0679a', 40) + '<div class="r-main"><b>' + esc(def.ice.name) + '</b><p>' + esc(def.ice.rel) + '</p></div></li></ul>' +
              '<p class="foot-note">En cas de perte ou d\'urgence, ce contact peut être appelé depuis l\'écran verrouillé, sans connaître le code. Modifié le 2 novembre 2026.</p><div class="m-clue">' + clueBtn(def.ice.clue) + '</div>';
          } });
        },
        install: installHelp, how: howTo,
        reset: function () { sheet('<h3>Recommencer l\'enquête ?</h3><p>Tes indices et les contenus déverrouillés seront effacés.</p>', [{ label: 'Annuler' }, { label: 'Recommencer', cls: 'danger', fn: function () { closeApp(); startCase(C.id, true); } }]); },
        menu: function () { closeApp(); renderTitle(); }
      } };
  };
  function installHelp() {
    sheet('<h3>Installer Traces</h3><ol class="how"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche).</li><li>Choisis <b>Sur l\'écran d\'accueil</b>, puis <b>Ajouter</b>.</li></ol><p class="muted">Le jeu s\'ouvre alors en plein écran, comme une vraie application, et garde ta progression.</p>', [{ label: 'OK' }]);
  }

  /* ---------- Carnet d'enquête ---------- */
  R.notebook = function () {
    return { title: 'Carnet d\'enquête', large: true, cls: 'notebook',
      render: function () {
        var all = Object.keys(C.clues), n = S.clues.length;
        var obj = C.objectives.filter(function (o) { return !S.unlocked[o.done]; })[0];
        var shown = obj ? (S.hints[obj.id] || 0) : 0;
        return '<div class="nb-prog"><b>' + n + '</b><span>indice' + (n > 1 ? 's' : '') + ' sur ' + all.length + '</span><i style="--p:' + Math.round(n / all.length * 100) + '%"></i></div>' +
          '<button class="btn primary wide" data-a="conclude">Conclure l\'enquête</button>' +
          (obj ? '<div class="nb-hint"><small>Piste en cours</small><b>' + esc(obj.title) + '</b>' +
            obj.steps.slice(0, shown).map(function (s, i) { return '<p class="' + (i === 2 ? 'spoil' : '') + '">' + esc(s) + '</p>'; }).join('') +
            (shown < obj.steps.length ? '<button class="btn ghost sm" data-a="hint" data-arg="' + obj.id + '">' + ['Un coup de pouce', 'Un autre', 'Donne-moi la réponse'][shown] + '</button>' : '') + '</div>'
            : '<div class="nb-hint"><small>Piste en cours</small><b>Tout est déverrouillé.</b><p>Relis tes indices, puis conclus l\'enquête.</p></div>') +
          '<h3 class="sect">Indices notés</h3>' +
          (n ? '<ul class="nb-list">' + S.clues.slice().reverse().map(function (id) { var c = C.clues[id]; return '<li><b>' + esc(c.title) + '</b><p>' + esc(c.text) + '</p><small>' + esc(c.src) + '</small></li>'; }).join('') + '</ul>'
            : '<p class="empty">Aucun indice pour l\'instant. Fouille le téléphone et touche « Noter l\'indice » quand un détail te paraît important.</p>') +
          (all.length - n > 0 ? '<p class="nb-left">Encore ' + (all.length - n) + ' indice' + (all.length - n > 1 ? 's' : '') + ' à trouver dans le téléphone.</p>' : '');
      },
      on: {
        hint: function (id, b) { S.hints[id] = (S.hints[id] || 0) + 1; save(); refresh(b.closest('.view')); },
        conclude: function () {
          if (S.clues.length < 8) sheet('<h3>Déjà ?</h3><p>Tu n\'as noté que ' + S.clues.length + ' indice' + (S.clues.length > 1 ? 's' : '') + '. Tu peux conclure maintenant, mais la vérité est peut-être plus loin.</p>', [{ label: 'Continuer à chercher' }, { label: 'Conclure quand même', fn: conclude }]);
          else conclude();
        }
      } };
  };

  /* =================================================================
     CONCLUSION
     ================================================================= */
  function conclude() {
    var f = $('#final'), ans = {};
    f.innerHTML = '<div class="f-in"><small>Dossier ' + esc(C.number) + '</small><h2>Tes conclusions</h2><p class="f-lead">Réponds à chaque question. Il n\'y a pas de retour en arrière.</p>' +
      C.questions.map(function (q, qi) {
        return '<fieldset><legend>' + (qi + 1) + '. ' + esc(q.q) + '</legend>' + q.options.map(function (o, oi) {
          return '<button type="button" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button>';
        }).join('') + '</fieldset>';
      }).join('') +
      '<button class="btn primary wide" data-submit disabled>Révéler la vérité</button><button class="btn ghost wide" data-close>Retourner au téléphone</button></div>';
    f.classList.add('show'); f.scrollTop = 0;
    f.onclick = function (e) {
      var b = e.target.closest('[data-q]');
      if (b) {
        ans[b.dataset.q] = +b.dataset.o;
        b.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('[data-submit]', f).disabled = Object.keys(ans).length < C.questions.length;
      }
      if (e.target.closest('[data-close]')) f.classList.remove('show');
      if (e.target.closest('[data-submit]')) {
        var score = C.questions.filter(function (q, i) { return ans[i] === q.a; }).length;
        S.result = { score: score, ans: ans }; save();
        reveal();
      }
      if (e.target.closest('[data-menu]')) { f.classList.remove('show'); closeApp(); renderTitle(); }
    };
  }
  function reveal() {
    var f = $('#final'), r = S.result, n = C.questions.length;
    var verdict = r.score === n ? 'Enquête parfaite.' : r.score >= n - 1 ? 'Presque tout juste.' : r.score >= n / 2 ? 'Tu as vu une partie de la vérité.' : 'Le téléphone gardait encore ses secrets.';
    var L = C.ending.letter || {}, note = L.key && C.apps.notes.items.filter(function (x) { return x.lock && x.lock.key === L.key; })[0];
    var letterBody = note ? note.body : L.body, seen = L.key ? S.unlocked[L.key] : true;
    f.innerHTML = '<div class="f-in reveal"><small>Dossier ' + esc(C.number) + ' · ' + r.score + ' / ' + n + '</small><h2>' + esc(verdict) + '</h2>' +
      '<ul class="f-res">' + C.questions.map(function (q, i) {
        var ok = r.ans[i] === q.a;
        return '<li class="' + (ok ? 'ok' : 'ko') + '"><b>' + esc(q.q) + '</b><p>' + (ok ? '' : '<s>' + esc(q.options[r.ans[i]]) + '</s><br>') + esc(q.options[q.a]) + '</p></li>';
      }).join('') + '</ul>' +
      '<h3>' + esc(C.ending.title) + '</h3>' + C.ending.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      (letterBody ? '<details class="f-letter"><summary>' + esc(seen ? L.title : L.missed || L.title) + '</summary><div>' + fmt(letterBody) + '</div></details>' : '') +
      (C.ending.help ? '<p class="f-help">' + esc(C.ending.help) + '</p>' : '') +
      '<button class="btn primary wide" data-close>Retourner au téléphone</button><button class="btn ghost wide" data-menu>Menu des enquêtes</button></div>';
    f.scrollTop = 0;
  }

  /* =================================================================
     ÉVÉNEMENTS GLOBAUX
     ================================================================= */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var c = t.closest('[data-clue]');
    if (c) { e.stopPropagation(); if (!addClue(c.dataset.clue)) toast('Déjà dans le carnet'); return; }
    if (t.closest('[data-back]')) return pop();
    var o = t.closest('[data-open]');
    if (o) { if (o.id === 'banner') o.classList.remove('show'); return openApp(o.dataset.open, o.querySelector('.ic') || o); }
    var a = t.closest('[data-a]');
    if (a) {
      var view = a.closest('.view'), v = view && handlers.get(view);
      if (v && v.on && v.on[a.dataset.a]) v.on[a.dataset.a](a.dataset.arg, a);
      return;
    }
    if (t.closest('[data-case]')) return caseDetail(t.closest('[data-case]').dataset.case);
    if (t.closest('[data-tclose]') || t.classList.contains('t-detail')) return closeDetail();
    if (t.closest('[data-ttab]')) { var tb = t.closest('[data-ttab]').dataset.ttab; if (tb === 'help') return howTo(); titleTab = tb; renderTitle(); $('#title .t-in').scrollTop = 0; return; }
    if (t.closest('[data-tmore]')) return titleMore();
    if (t.closest('[data-start]')) return startCase(t.closest('[data-start]').dataset.start);
    if (t.closest('[data-reset]')) { var id = t.closest('[data-reset]').dataset.reset; return sheet('<h3>Recommencer l\'enquête ?</h3><p>Ta progression sur ce dossier sera effacée.</p>', [{ label: 'Annuler' }, { label: 'Recommencer', cls: 'danger', fn: function () { startCase(id, true); } }]); }
    if (t.closest('[data-how]')) return howTo();
    if (t.closest('[data-take]')) { S.started = false; save(); return showLock(); }
    if (t.closest('[data-unlock]')) return askPin();
    if (t.closest('#homebar')) { if (cur) closeApp(); else if (screen.dataset.mode === 'lock' && !$('#lock .pin')) askPin(); return; }
  });

  /* Pas de zoom sur iPhone : ni double-tap (deux appuis rapides, ex. « 1 » puis « 1 »), ni pincement.
     Le deuxième appui est quand même transmis comme un appui normal. */
  var lastTap = 0;
  document.addEventListener('touchend', function (e) {
    var t = Date.now(), el = e.target;
    if (t - lastTap < 400 && e.changedTouches.length === 1 && !el.closest('input, textarea')) {
      e.preventDefault();
      var target = el.closest('button, [data-a], [data-open], [data-clue], [data-k], summary, a') || el;
      target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
    lastTap = t;
  }, { passive: false });
  document.addEventListener('dblclick', function (e) { e.preventDefault(); }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });

  /* Gestes : glisser depuis le bord gauche = retour ; glisser la barre du bas vers le haut = accueil */
  var tx0 = null, ty0 = null, edge = false, bottom = false;
  screen.addEventListener('touchstart', function (e) {
    var p = e.touches[0], r = screen.getBoundingClientRect();
    tx0 = p.clientX; ty0 = p.clientY;
    edge = cur && cur.stack.length > 1 && p.clientX - r.left < 26;
    bottom = r.bottom - p.clientY < 34;
  }, { passive: true });
  screen.addEventListener('touchend', function (e) {
    var p = e.changedTouches[0];
    if (edge && p.clientX - tx0 > 70 && Math.abs(p.clientY - ty0) < 80) pop();
    else if (bottom && ty0 - p.clientY > 40) { if (cur) closeApp(); else if (screen.dataset.mode === 'lock' && !$('#lock .pin')) askPin(); }
    edge = bottom = false;
  }, { passive: true });

  /* Quand on revient dans l'app après une absence (iOS la garde en mémoire au lieu de la relancer),
     on repart de la liste des enquêtes. La progression est déjà enregistrée. */
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 5 * 60 * 1000 && screen.dataset.mode !== 'title') {
      if (cur) closeApp();
      $('#sheet').classList.remove('show'); $('#final').classList.remove('show');
      renderTitle();
    }
    hiddenAt = 0;
  });

  /* ---------------- Démarrage ---------------- */
  tick();
  renderTitle();
  // Au démarrage, on reste toujours sur la liste des enquêtes : le joueur choisit laquelle reprendre.

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
