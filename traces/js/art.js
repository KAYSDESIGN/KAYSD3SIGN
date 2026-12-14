/* TRACES — visuels : photos du téléphone (JPEG fictifs dans photos/), fond d'écran, icônes et carte en SVG.
   Aucune donnée réelle. */
(function () {
  var W = 300, H = 400;
  function svg(body, defs, w, h) {
    w = w || W; h = h || H;
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
      (defs ? '<defs>' + defs + '</defs>' : '') + body + '</svg>';
  }
  function lg(id, a, b, vertical) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vertical === false ? 1 : 0) + '" y2="' + (vertical === false ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  var uid = 0;
  function U(p) { return p + (++uid); }

  function lighthouse(x, y, s, beam) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      (beam ? '<path d="M0 -92L-260 -150L-260 -40Z" fill="url(#beamL)" opacity=".55"/><path d="M0 -92L260 -130L260 -60Z" fill="url(#beamR)" opacity=".35"/>' : '') +
      '<path d="M-16 0L-11 -80h22L16 0z" fill="#f4f1ea"/>' +
      '<path d="M-14.6 -20h29.2l-1.3 -16h-26.6zM-12.6 -52h25.2l-1 -14h-23.2z" fill="#c8323a"/>' +
      '<rect x="-14" y="-90" width="28" height="10" rx="2" fill="#2b2b33"/>' +
      '<rect x="-9" y="-104" width="18" height="15" fill="#ffe08a"/>' +
      '<path d="M-12 -104h24l-12 -12z" fill="#c8323a"/>' +
      '<rect x="-24" y="-1" width="48" height="8" fill="#3c3c46"/>' +
      '</g>';
  }

  var A = {};

  // Photos du téléphone : vraies images JPEG (générées, fictives) rangées dans photos/.
  // Pour une nouvelle enquête, ajouter le fichier puis son nom dans cette liste.
  ['cat', 'carrier', 'polaroid', 'cups', 'poster', 'brunch', 'seine', 'sketch', 'mom', 'couple', 'market', 'invite', 'gallery'].forEach(function (n) {
    A[n] = function () {
      return '<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="300" height="400" fill="#1c1c1e"/>' +
        '<image href="photos/' + n + '.jpg" width="300" height="400" preserveAspectRatio="xMidYMid slice"/></svg>';
    };
  });

  /* ---------- Fond d'écran ---------- */
  A.wallpaper = function () {
    return '<svg viewBox="0 0 390 844" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs>' +
      lg('wsk', '#0b1030', '#3b2a5a') + lg('wse', '#1c2650', '#070a1c') +
      '<radialGradient id="wglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd99a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient>' +
      '</defs><rect width="390" height="844" fill="url(#wsk)"/>' +
      (function () { var s = ''; for (var i = 0; i < 60; i++) { s += '<circle cx="' + ((i * 97) % 390) + '" cy="' + ((i * 53) % 470) + '" r="' + (i % 4 ? .8 : 1.4) + '" fill="#fff" opacity="' + (.25 + (i % 5) / 8) + '"/>'; } return s; })() +
      '<circle cx="290" cy="560" r="120" fill="url(#wglow)"/>' +
      '<rect y="640" width="390" height="204" fill="url(#wse)"/>' +
      '<path d="M0 650q60 -8 120 0t140 -2t130 4" stroke="#ffd99a" stroke-width="1.4" fill="none" opacity=".35"/>' +
      '<path d="M210 700h150M240 720h100M260 745h70" stroke="#ffd99a" stroke-width="2" opacity=".18"/>' +
      '<path d="M190 660q40 -70 110 -72q60 4 90 40V660z" fill="#05060f"/>' +
      '<g class="wp-beam">' + lighthouse(290, 594, 1.05, true) + '</g>' +
      '</svg>';
  };

  /* ---------- Carte (Plans) ---------- */
  A.map = function (places, active, water) {
    // Pâtés de maisons irréguliers (graine fixe) sur une trame légèrement tournée, façon appli Plans en mode sombre
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var blocks = '', parks = '';
    for (var y = -80; y < 520; y += 34) for (var x = -80; x < 520; x += 40) {
      var w = 30 + rnd() * 6, h = 24 + rnd() * 6, r = rnd();
      if (r < .06) parks += '<rect x="' + x + '" y="' + y + '" width="' + (w + 40) + '" height="' + (h + 34) + '" rx="6" fill="#28402f"/>';
      else blocks += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2.5" fill="' + (r > .7 ? '#353a44' : '#30353e') + '"/>';
    }
    var avenues = [['M-20 70C120 60 260 110 440 90', 10], ['M60 -20C90 120 140 260 120 440', 9], ['M-20 300C150 270 300 330 440 280', 10], ['M300 -20C280 140 340 300 320 440', 8]]
      .map(function (a) { return '<path d="' + a[0] + '" stroke="#1b1e24" stroke-width="' + (a[1] + 3) + '" fill="none"/><path d="' + a[0] + '" stroke="#646b78" stroke-width="' + a[1] + '" fill="none" stroke-linecap="round"/>'; }).join('');
    var pins = places.map(function (p) {
      var on = p.id === active, c = on ? '#0a84ff' : p.fav ? '#ff9f0a' : '#ff453a';
      return '<g class="mpin' + (on ? ' on' : '') + '" data-a="place" data-arg="' + p.id + '" transform="translate(' + p.x + ' ' + p.y + ')">' +
        (on ? '<circle r="24" fill="#0a84ff" opacity=".22"/>' : '') +
        '<circle r="13" fill="' + c + '" stroke="#fff" stroke-width="2.5"/>' +
        '<path d="M-4 -1l4 -5 4 5v5h-8z" fill="#fff"/>' +
        '<text y="27" text-anchor="middle" font-size="11" font-weight="600" fill="#f2f2f7" stroke="#1b1e24" stroke-width="3" paint-order="stroke" font-family="-apple-system,Helvetica,Arial">' + p.name + '</text></g>';
    }).join('');
    return '<svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="420" height="420" fill="#4a505b"/>' +
      '<g transform="rotate(-9 210 210)">' + blocks + parks + '</g>' +
      '<path d="M-20 360C80 330 170 380 260 350S400 300 440 330V440H-20z" fill="#1d3550"/>' +
      '<text x="40" y="400" font-size="11" font-style="italic" fill="#6f9cc7" font-family="-apple-system,Helvetica,Arial">' + (water || 'La Seine') + '</text>' +
      avenues + pins + '</svg>';
  };

  /* ---------- Icônes ---------- */
  var I = {
    messages: '<path d="M12 4C7 4 3 7.3 3 11.4c0 2.3 1.2 4.3 3.2 5.7L5.5 20.5l4-2.1c.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.3S17 4 12 4z" fill="#fff"/>',
    phone: '<path d="M6.6 3.5l2.6-.4 1.6 4.2-1.9 1.4a11 11 0 0 0 5.3 5.4l1.4-1.9 4.3 1.6-.4 2.6c-.2 1.2-1.3 2.1-2.6 2C10 17.9 6 13.9 5.5 6.1c-.1-1.3.8-2.4 1.1-2.6z" fill="#fff"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="#fff"/><path d="M3.8 7l8.2 6 8.2-6" stroke="#1a7cf5" stroke-width="1.8" fill="none"/>',
    photos: '<g transform="translate(12 12)">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (r, i) { return '<ellipse rx="3" ry="6" cy="-4.6" transform="rotate(' + r + ')" fill="' + ['#ff9f0a', '#ffd60a', '#30d158', '#64d2ff', '#0a84ff', '#bf5af2', '#ff375f', '#ff6b3d'][i] + '" opacity=".88"/>'; }).join('') + '</g>',
    agenda: '<text x="12" y="8.6" text-anchor="middle" font-size="5" font-weight="700" fill="#ff3b30" font-family="-apple-system,Helvetica">DIM.</text><text x="12" y="19.5" text-anchor="middle" font-size="11" font-weight="300" fill="#111" font-family="-apple-system,Helvetica">13</text>',
    plans: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#fff" opacity=".9"/><path d="M9 4v14M15 6v14" stroke="#7ab87a" stroke-width="1.2"/><path d="M12 15.5s-3.2-3-3.2-5.4a3.2 3.2 0 0 1 6.4 0c0 2.4-3.2 5.4-3.2 5.4z" fill="#ff3b30"/><circle cx="12" cy="10" r="1.2" fill="#fff"/>',
    notes: '<rect x="4" y="3.5" width="16" height="17" rx="2" fill="#fff"/><rect x="4" y="3.5" width="16" height="4.5" rx="2" fill="#ffd60a"/><path d="M7 11.5h10M7 14.5h10M7 17.5h6" stroke="#c7c7cc" stroke-width="1.2"/>',
    lueur: '<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#fff"/><circle cx="17.6" cy="6.4" r="1.3" fill="#fff"/>',
    azur: '<path d="M12 3l9 4.5v1.5H3V7.5z" fill="#fff"/><path d="M5 10.5h2v6.5H5zM9.3 10.5h2v6.5h-2zM12.7 10.5h2v6.5h-2zM17 10.5h2v6.5h-2z" fill="#fff"/><rect x="3" y="18" width="18" height="2.5" rx=".6" fill="#fff"/>',
    cabas: '<path d="M5 8.5h14l-1.3 11a1.5 1.5 0 0 1-1.5 1.3H7.8a1.5 1.5 0 0 1-1.5-1.3z" fill="#fff"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" stroke="#fff" stroke-width="1.8" fill="none"/>',
    localiz: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="#fff"/><path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
    meteo: '<circle cx="9" cy="9" r="4" fill="#ffd60a"/><path d="M8 19.5h9a3.5 3.5 0 0 0 .3-7 4.8 4.8 0 0 0-9.2 1.2A2.9 2.9 0 0 0 8 19.5z" fill="#fff"/>',
    murmure: '<path d="M12 4C7.3 4 3.5 7 3.5 10.8c0 2.2 1.3 4.1 3.3 5.4l-.6 3.3 3.5-2.1c.7.1 1.5.2 2.3.2 4.7 0 8.5-3 8.5-6.8S16.7 4 12 4z" fill="#fff"/><rect x="9" y="10" width="6" height="4.5" rx="1" fill="#2d2a3a"/><path d="M10.2 10V8.8a1.8 1.8 0 0 1 3.6 0V10" stroke="#2d2a3a" stroke-width="1.2" fill="none"/>',
    nebula: '<circle cx="12" cy="12" r="5" fill="#fff"/><ellipse cx="12" cy="12" rx="10" ry="3.2" fill="none" stroke="#fff" stroke-width="1.5" transform="rotate(-24 12 12)"/><circle cx="18.5" cy="5.5" r="1" fill="#fff"/>',
    reglages: '<circle cx="12" cy="12" r="7.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="3 2.6"/><circle cx="12" cy="12" r="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="1.8" fill="#fff"/>',
    key: '<rect x="6" y="10.5" width="12" height="9.5" rx="2" fill="#fff"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="14.6" r="1.4" fill="#2b6a5a"/><path d="M12 15.5v2" stroke="#2b6a5a" stroke-width="1.4"/>',
    album: '<rect x="4" y="6" width="13" height="11" rx="2" fill="#fff" opacity=".55"/><rect x="7" y="8.5" width="13" height="11" rx="2" fill="#fff"/><path d="M8.5 18l3.5-3.5 2.5 2.5 2-2 2.5 3" stroke="#e06d3c" stroke-width="1.4" fill="none"/><circle cx="16.5" cy="11.5" r="1.2" fill="#e06d3c"/>',
    ames: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" fill="#fff"/><path d="M12 20s-3-2.2-4.6-4.7" stroke="#e8365d" stroke-width="1.2" fill="none" opacity=".5"/>',
    kripto: '<circle cx="12" cy="12" r="8" fill="#fff"/><path d="M10 7.5v9M12.5 7.5v1.2M12.5 15.3v1.2M9 8.7h4.6a2 2 0 0 1 0 4H9.6h4.6a2 2 0 0 1 0 4H9" stroke="#f08c1a" stroke-width="1.6" fill="none" stroke-linejoin="round"/>',
    vigil: '<circle cx="12" cy="11" r="7.5" fill="#fff"/><circle cx="12" cy="11" r="4" fill="#1a1a1e"/><circle cx="12" cy="11" r="1.6" fill="#e5483f"/><circle cx="13.2" cy="9.8" r=".7" fill="#fff"/><path d="M9 20h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    kiwi: '<path d="M4.5 9.5h15M4.5 14.5h15" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M15.5 5.5l4 4M8.5 18.5l-4-4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    nuage: '<path d="M7 18.5h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.4A3.4 3.4 0 0 0 7 18.5z" fill="#fff"/>',
    labo: '<path d="M9.5 3.5h5M10.3 3.5v5.2L5.6 17.3A2.2 2.2 0 0 0 7.5 20.5h9a2.2 2.2 0 0 0 1.9-3.2l-4.7-8.6V3.5" stroke="#fff" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M7.7 15h8.6l1.4 2.6a1 1 0 0 1-.9 1.4H7.2a1 1 0 0 1-.9-1.4z" fill="#fff"/>',
    carnet: '<rect x="5" y="3.5" width="13" height="17" rx="1.6" fill="#f3ead7"/><path d="M8 3.5v17" stroke="#b8945a" stroke-width="1.2"/><circle cx="13.5" cy="11" r="3.4" fill="none" stroke="#1e2a3f" stroke-width="1.6"/><path d="M16 13.6l3.2 3.2" stroke="#1e2a3f" stroke-width="2" stroke-linecap="round"/>'
  };
  var BG = {
    messages: ['#5df273', '#24c138'], phone: ['#5df273', '#24c138'], mail: ['#4fb4ff', '#1a7cf5'], photos: ['#ffffff', '#f2f2f2'],
    agenda: ['#ffffff', '#f2f2f2'], plans: ['#9ad18b', '#5da35d'], notes: ['#ffffff', '#f2f2f2'], lueur: ['#ff8a5b', '#d83d7c'],
    azur: ['#3f8cff', '#1d4fbf'], cabas: ['#ffb340', '#ff7a1a'], localiz: ['#3ad1c7', '#108a8f'], meteo: ['#56a8ff', '#2160d6'],
    murmure: ['#5a5470', '#2d2a3a'], key: ['#3fb58f', '#1f6b55'], album: ['#ffb38a', '#e06d3c'], nebula: ['#9b7bff', '#4b2fc4'], reglages: ['#9a9aa2', '#5c5c66'],
    ames: ['#ff7a95', '#e8365d'], kripto: ['#2b2b33', '#111116'], vigil: ['#3a3a40', '#141417'], kiwi: ['#7ed957', '#2f9e44'], nuage: ['#6aa1ff', '#2a5bd7'], labo: ['#c7a77a', '#8a6a3e'], carnet: ['#33415c', '#1e2a3f']
  };
  A.icon = function (id) {
    var b = BG[id] || ['#888', '#555'];
    var g = 'ig' + id;
    return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs>' + lg(g, b[0], b[1]) + '</defs><rect width="24" height="24" fill="url(#' + g + ')"/>' + (I[id] || '') + '</svg>';
  };
  A.glyph = function (id) { return I[id] || ''; };
  // Photo quelconque rangée dans photos/ (ex. 'collier/gate')
  A.photo = function (n) {
    return '<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="300" height="400" fill="#1c1c1e"/>' +
      '<image href="photos/' + n + '.jpg" width="300" height="400" preserveAspectRatio="xMidYMid slice"/></svg>';
  };
  // Icône Agenda : jour et date de l'enquête en cours
  A.setAgenda = function (dow, num) {
    I.agenda = '<text x="12" y="8.6" text-anchor="middle" font-size="5" font-weight="700" fill="#ff3b30" font-family="-apple-system,Helvetica">' + dow + '</text><text x="12" y="19.5" text-anchor="middle" font-size="11" font-weight="300" fill="#111" font-family="-apple-system,Helvetica">' + num + '</text>';
  };

  // Identifiants uniques à chaque rendu (plusieurs SVG coexistent dans la page)
  var n = 0;
  Object.keys(A).forEach(function (k) {
    var f = A[k];
    A[k] = function () {
      var out = f.apply(null, arguments), sfx = '_' + (++n);
      if (typeof out !== 'string') return out;
      return out.replace(/id="([^"]+)"/g, 'id="$1' + sfx + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1' + sfx + ')');
    };
  });
  window.TRACES_ART = A;
})();
