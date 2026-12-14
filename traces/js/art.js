/* TRACES — illustrations SVG (photos fictives, fonds d'écran, icônes, carte).
   Tout est dessiné ici : aucune image externe, aucune donnée réelle. */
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

  // Grain photo léger, commun à toutes les images
  function grain(id) {
    return '<filter id="' + id + '"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .09 0"/></filter>';
  }
  function photo(draw) {
    var g = U('g');
    var r = draw();
    return svg(r.body + '<rect width="100%" height="100%" filter="url(#' + g + ')"/>', (r.defs || '') + grain(g));
  }

  // Petit chat roux (réutilisé)
  function cat(x, y, s, sleeping) {
    var eye = sleeping
      ? '<path d="M-14 -6q5 4 10 0M4 -6q5 4 10 0" stroke="#3b2414" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      : '<ellipse cx="-9" cy="-6" rx="3.5" ry="4.5" fill="#2a3b1f"/><ellipse cx="9" cy="-6" rx="3.5" ry="4.5" fill="#2a3b1f"/><circle cx="-8" cy="-7" r="1.2" fill="#fff"/><circle cx="10" cy="-7" r="1.2" fill="#fff"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M40 40q60 10 40 -40" stroke="#d9772b" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="18" cy="34" rx="46" ry="30" fill="#e8893a"/>' +
      '<path d="M-10 20q20 10 50 0M0 40q20 8 46 -2" stroke="#c4621d" stroke-width="4" fill="none" opacity=".6"/>' +
      '<path d="M-26 -22l6 -26 16 16zM26 -22l-6 -26 -16 16z" fill="#e8893a"/>' +
      '<path d="M-22 -26l4 -14 8 8zM22 -26l-4 -14 -8 8z" fill="#f5b3a0"/>' +
      '<circle r="30" fill="#ef9645"/>' +
      '<path d="M-6 -26q6 8 12 0M-4 -18q4 6 8 0" stroke="#c4621d" stroke-width="3" fill="none"/>' +
      eye +
      '<path d="M-3 4l3 3 3 -3z" fill="#d6596b"/><path d="M0 7v4m0 0q-5 4 -9 1m9 -1q5 4 9 1" stroke="#7a3a1a" stroke-width="1.6" fill="none"/>' +
      '<path d="M-14 6h-18M-14 10l-16 4M14 6h18M14 10l16 4" stroke="#fff" stroke-width="1" opacity=".8"/>' +
      '<ellipse cx="18" cy="30" rx="16" ry="10" fill="#fff3e3" opacity=".85"/>' +
      '</g>';
  }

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

  A.cat = function () { return photo(function () {
    return { defs: lg('cw', '#7d6b8a', '#4b3f58') + lg('cs', '#a5463f', '#7e2f2b'),
      body: '<rect width="300" height="400" fill="url(#cw)"/>' +
        '<rect x="0" y="0" width="300" height="400" fill="#ffd9a0" opacity=".08"/>' +
        '<circle cx="250" cy="60" r="90" fill="#ffd29a" opacity=".18"/>' +
        '<rect x="-20" y="200" width="340" height="230" rx="40" fill="url(#cs)"/>' +
        '<rect x="-20" y="160" width="90" height="140" rx="30" fill="#8e3a34"/>' +
        '<rect x="20" y="235" width="140" height="90" rx="22" fill="#d9c7a8"/>' +
        '<path d="M30 250h120M30 275h120M30 300h120" stroke="#c5b08d" stroke-width="2"/>' +
        cat(170, 230, 1.35, true) };
  }); };

  A.carrier = function () { return photo(function () {
    var bars = ''; for (var i = 0; i < 9; i++) bars += '<rect x="' + (78 + i * 17) + '" y="150" width="5" height="140" rx="2" fill="#d4d7de"/>';
    return { defs: lg('cr', '#c9b9a5', '#8f7c69'),
      body: '<rect width="300" height="400" fill="url(#cr)"/>' +
        '<rect x="0" y="300" width="300" height="100" fill="#6d5d4f"/>' +
        '<rect x="40" y="110" width="220" height="210" rx="28" fill="#5a8fb5"/>' +
        '<rect x="64" y="138" width="172" height="164" rx="14" fill="#1c2733"/>' +
        cat(150, 230, .95, false) + bars +
        '<rect x="110" y="88" width="80" height="26" rx="12" fill="none" stroke="#3f6d8e" stroke-width="10"/>' };
  }); };

  A.polaroid = function () { return photo(function () {
    return { defs: lg('pk', '#2f3a5c', '#f29c6b') + lg('ps', '#2c5a7a', '#173247') + lg('wood', '#5a3e2b', '#3b281c') +
        '<linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>' +
        '<clipPath id="pc"><rect x="40" y="58" width="220" height="210"/></clipPath>',
      body: '<rect width="300" height="400" fill="url(#wood)"/>' +
        '<path d="M0 60h300M0 150h300M0 260h300M0 340h300" stroke="#2e1f15" stroke-width="2" opacity=".5"/>' +
        '<g transform="rotate(-4 150 200)">' +
        '<rect x="26" y="44" width="248" height="300" fill="#f3efe4"/>' +
        '<g clip-path="url(#pc)"><rect x="40" y="58" width="220" height="210" fill="url(#pk)"/>' +
        '<circle cx="200" cy="200" r="26" fill="#ffd08a" opacity=".9"/>' +
        '<rect x="40" y="205" width="220" height="70" fill="url(#ps)"/>' +
        '<path d="M40 214h220M60 226h80M150 238h90" stroke="#ffcf9a" stroke-width="2" opacity=".5"/>' +
        '<path d="M40 268L40 220Q80 196 130 208L150 268z" fill="#1e1a1f"/>' +
        lighthouse(105, 212, .9, true) +
        '<path d="M190 110q6 -6 12 0q6 -6 12 0M215 130q5 -5 10 0q5 -5 10 0" stroke="#1e1a1f" stroke-width="2" fill="none"/>' +
        '</g>' +
        '<rect x="40" y="58" width="220" height="210" fill="#e8b36a" opacity=".12"/>' +
        '<text x="150" y="304" text-anchor="middle" font-family="Caveat, cursive" font-size="24" fill="#2a3a7a">Kerbel, août 2009</text>' +
        '<text x="150" y="330" text-anchor="middle" font-family="Caveat, cursive" font-size="21" fill="#2a3a7a">mes deux mouettes ♥</text>' +
        '</g>' };
  }); };

  A.cups = function () { return photo(function () {
    return { defs: '<radialGradient id="tb" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#9b6a45"/><stop offset="1" stop-color="#5a3a24"/></radialGradient>' + lg('cf', '#6b3f22', '#3a2010'),
      body: '<rect width="300" height="400" fill="#2a1d16"/>' +
        '<circle cx="150" cy="200" r="210" fill="url(#tb)"/>' +
        '<path d="M-20 120q170 30 340 -10M-20 300q170 -20 340 10" stroke="#4d321f" stroke-width="2" fill="none" opacity=".6"/>' +
        // prospectus
        '<g transform="rotate(14 190 300)"><rect x="140" y="250" width="120" height="150" fill="#eef3f7"/>' +
        '<rect x="140" y="250" width="120" height="44" fill="#1d4d6e"/>' +
        '<g transform="translate(160 288) scale(.28)"><path d="M-16 0L-11 -80h22L16 0z" fill="#fff"/><rect x="-9" y="-100" width="18" height="15" fill="#ffd36a"/></g>' +
        '<text x="176" y="272" font-family="Helvetica, Arial" font-size="13" font-weight="700" fill="#fff">LE PHARE</text>' +
        '<text x="176" y="286" font-family="Helvetica, Arial" font-size="7.5" fill="#cfe3f0">écoute &amp; accompagnement</text>' +
        '<path d="M152 308h96M152 318h86M152 328h92M152 338h70" stroke="#9fb3c2" stroke-width="3"/></g>' +
        // tasses
        '<g><circle cx="95" cy="150" r="52" fill="#f1ede6"/><circle cx="95" cy="150" r="34" fill="#fff"/><circle cx="95" cy="150" r="27" fill="url(#cf)"/><path d="M80 142q15 -10 30 0" stroke="#c99a6a" stroke-width="3" fill="none" opacity=".8"/><rect x="128" y="142" width="24" height="10" rx="5" fill="#f1ede6"/><path d="M135 128h20" stroke="#bbb" stroke-width="3" stroke-linecap="round"/></g>' +
        '<g><circle cx="205" cy="190" r="52" fill="#f1ede6"/><circle cx="205" cy="190" r="34" fill="#fff"/><circle cx="205" cy="190" r="27" fill="url(#cf)"/><path d="M180 172q8 -6 16 -2" stroke="#c43a52" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><rect x="158" y="196" width="24" height="10" rx="5" fill="#f1ede6"/></g>' +
        '<rect x="30" y="250" width="70" height="120" rx="10" fill="#14161c" transform="rotate(-8 65 310)"/>' +
        '<rect x="36" y="256" width="58" height="108" rx="6" fill="#273041" transform="rotate(-8 65 310)"/>' };
  }); };

  A.poster = function () { return photo(function () {
    var win = ''; for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) win += '<rect x="' + (114 + c * 22) + '" y="' + (190 + r * 24) + '" width="12" height="15" rx="2" fill="' + ((r + c) % 3 ? '#ffd36a' : '#ffefb0') + '"/>';
    return { defs: lg('pb', '#151d4a', '#2d3f8f') + '<linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></linearGradient><linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></linearGradient>',
      body: '<rect width="300" height="400" fill="#d8d3c8"/>' +
        '<g transform="rotate(-3 150 200)"><rect x="30" y="20" width="240" height="340" fill="url(#pb)"/>' +
        '<circle cx="220" cy="70" r="22" fill="#ffe9a0"/><circle cx="212" cy="64" r="22" fill="#1b2556"/>' +
        '<path d="M30 300q60 -30 120 -10t120 -10V360H30z" fill="#0d1433"/>' +
        '<rect x="104" y="176" width="78" height="120" fill="#e9e2cf"/>' + win +
        '<path d="M98 178h90l-45 -36z" fill="#c8323a"/>' +
        '<path d="M143 140L20 110L20 160Z" fill="#ffe9a0" opacity=".35"/>' +
        '<text x="150" y="332" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#ffe9a0" letter-spacing="1">NUIT DE LA LECTURE</text>' +
        '<text x="150" y="350" text-anchor="middle" font-family="Helvetica, Arial" font-size="9" fill="#cdd5ff">Médiathèque de Pantin · 16 janvier</text></g>' +
        '<rect x="200" y="330" width="120" height="16" rx="8" fill="#2b2b2b" transform="rotate(-30 260 338)"/><path d="M208 362l-14 8 4 -14z" fill="#c58a4a"/>' };
  }); };

  A.brunch = function () { return photo(function () {
    function croissant(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M-30 6q30 -40 60 0q-12 -8 -20 -2q-10 -10 -20 0q-8 -6 -20 2z" fill="#d99a4a"/><path d="M-16 -6l4 10M0 -12v12M16 -6l-4 10" stroke="#a86a2a" stroke-width="2"/></g>'; }
    return { defs: lg('bt', '#e9e1d4', '#cfc3b0'),
      body: '<rect width="300" height="400" fill="url(#bt)"/>' +
        '<path d="M0 0h300v400H0z" fill="none"/>' +
        '<circle cx="90" cy="110" r="64" fill="#fff"/><circle cx="90" cy="110" r="50" fill="#f6f1ea"/>' + croissant(90, 112, -10) + croissant(78, 90, 20) +
        '<circle cx="215" cy="160" r="58" fill="#fff"/><circle cx="215" cy="160" r="44" fill="#f6f1ea"/>' +
        '<circle cx="205" cy="152" r="26" fill="#f2c26b"/><circle cx="218" cy="164" r="26" fill="#f2c26b" stroke="#e0a64a"/><circle cx="226" cy="150" r="9" fill="#c43a52"/><circle cx="210" cy="172" r="7" fill="#5a3ec8"/>' +
        '<circle cx="90" cy="270" r="40" fill="#fff"/><circle cx="90" cy="270" r="28" fill="#f7a23c"/>' +
        '<circle cx="210" cy="300" r="44" fill="#fff"/><circle cx="210" cy="300" r="32" fill="#5b3520"/><path d="M196 292q14 -8 28 0" stroke="#e6c7a0" stroke-width="4" fill="none"/>' +
        '<rect x="140" y="220" width="14" height="80" rx="6" fill="#c0c4cc" transform="rotate(30 147 260)"/>' };
  }); };

  A.seine = function () { return photo(function () {
    return { defs: lg('ss', '#3a3f7a', '#f48b5b') + lg('sw', '#f19a6c', '#26305c'),
      body: '<rect width="300" height="260" fill="url(#ss)"/>' +
        '<circle cx="190" cy="210" r="30" fill="#ffcf8a"/>' +
        '<path d="M0 190h40v-40h20v40h30v-60h26v60h20v-30h30v30h40v-50h22v50h30v-24h42V260H0z" fill="#2a2440"/>' +
        '<rect y="250" width="300" height="150" fill="url(#sw)"/>' +
        '<path d="M0 244h300v12H0z" fill="#3a2f4a"/>' +
        '<path d="M0 256q25 -40 50 0q25 -40 50 0q25 -40 50 0q25 -40 50 0q25 -40 50 0q25 -40 50 0" fill="none" stroke="#3a2f4a" stroke-width="10"/>' +
        '<path d="M170 270h40M160 290h60M176 310h30M150 330h80" stroke="#ffcf8a" stroke-width="3" opacity=".6"/>' };
  }); };

  A.sketch = function () { return photo(function () {
    return { defs: '',
      body: '<rect width="300" height="400" fill="#efe9dc"/>' +
        '<path d="M0 0h300v400H0" fill="none"/>' +
        '<rect x="286" y="0" width="14" height="400" fill="#d8cfbd"/>' +
        '<g stroke="#4a4a52" stroke-width="1.6" fill="none" stroke-linecap="round">' +
        '<path d="M126 300L134 120h32L174 300M124 302l52 -1M120 300q30 6 60 0"/>' +
        '<path d="M128 250h44M130 200h40M132 160h36"/><path d="M127 255l45 -6M130 206l40 -5"/>' +
        '<path d="M130 120v-24h40v24M134 96v-20h32v20M130 76l20 -18 20 18"/>' +
        '<path d="M134 88L40 60M134 92L40 120M166 88l100 -30M166 92l100 40" stroke-dasharray="4 5"/>' +
        '<path d="M40 320q40 -14 80 -6t100 -4t60 8M30 340q60 -10 120 -2t120 -2"/>' +
        '</g>' +
        '<text x="40" y="380" font-family="Caveat, cursive" font-size="26" fill="#2a3a7a">Le Phare</text>' +
        '<text x="185" y="40" font-family="Caveat, cursive" font-size="20" fill="#2a3a7a">mardi 18h30</text>' +
        '<text x="200" y="64" font-family="Caveat, cursive" font-size="22" fill="#2a3a7a">— M.</text>' };
  }); };

  A.mom = function () { return photo(function () {
    var fl = ''; [[30, 330, '#e0679a'], [70, 350, '#f2c26b'], [240, 340, '#e0679a'], [270, 360, '#fff'], [200, 365, '#f2c26b'], [110, 372, '#fff']].forEach(function (f) {
      fl += '<g transform="translate(' + f[0] + ' ' + f[1] + ')"><circle r="7" cx="-6" fill="' + f[2] + '"/><circle r="7" cx="6" fill="' + f[2] + '"/><circle r="7" cy="-6" fill="' + f[2] + '"/><circle r="7" cy="6" fill="' + f[2] + '"/><circle r="4" fill="#f7d34a"/></g>'; });
    return { defs: lg('ms', '#bfe0f0', '#f4efd8') + lg('mg', '#7fb069', '#4d7f3c'),
      body: '<rect width="300" height="400" fill="url(#ms)"/>' +
        '<circle cx="60" cy="140" r="70" fill="#6a9e58"/><circle cx="250" cy="120" r="80" fill="#5d8f4e"/>' +
        '<rect y="250" width="300" height="150" fill="url(#mg)"/>' +
        '<g transform="translate(150 250)"><path d="M-40 150q0 -110 40 -120q40 10 40 120z" fill="#3f6fa8"/><circle cy="-50" r="26" fill="#e9b796"/><ellipse cy="-70" rx="52" ry="11" fill="#e8d5a6"/><path d="M-26 -72q26 -36 52 0z" fill="#e8d5a6"/><path d="M-30 -66h60" stroke="#c8323a" stroke-width="5"/><path d="M-10 -44q10 8 20 0" stroke="#7a3a2a" stroke-width="2.4" fill="none"/></g>' + fl };
  }); };

  A.couple = function () { return photo(function () {
    return { defs: lg('cs2', '#f6b26b', '#e25d6f'),
      body: '<rect width="300" height="400" fill="url(#cs2)"/>' +
        '<circle cx="150" cy="250" r="70" fill="#ffd6a0" opacity=".6"/>' +
        '<path d="M0 300h300v100H0z" fill="#5a2a3a"/>' +
        '<g fill="#2a1626"><circle cx="110" cy="200" r="38"/><path d="M50 400q0 -150 60 -160q60 10 60 160z"/>' +
        '<circle cx="190" cy="190" r="36"/><path d="M200 152q-50 -10 -46 50q-20 10 -12 30q50 -10 70 -60z"/><path d="M130 400q0 -150 60 -160q60 10 60 160z"/></g>' };
  }); };

  A.market = function () { return photo(function () {
    var lights = ''; for (var i = 0; i < 18; i++) { var x = i * 18 + 4; var y = 70 + Math.sin(i / 1.6) * 12; lights += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + ['#ffd36a', '#ff8a5b', '#fff2c0'][i % 3] + '"/><circle cx="' + x + '" cy="' + y + '" r="10" fill="#ffd36a" opacity=".18"/>'; }
    var stalls = ''; [[10, '#b5394a'], [110, '#2f6f5a'], [210, '#b5394a']].forEach(function (s) {
      stalls += '<path d="M' + s[0] + ' 230l40 -50 40 50z" fill="' + s[1] + '"/><rect x="' + (s[0] + 6) + '" y="230" width="68" height="90" fill="#6b4a32"/><rect x="' + (s[0] + 12) + '" y="240" width="56" height="30" fill="#ffd36a" opacity=".85"/>'; });
    return { defs: lg('mk', '#0f1430', '#2a2350'),
      body: '<rect width="300" height="400" fill="url(#mk)"/>' +
        '<path d="M0 70q75 30 150 0t150 0" stroke="#55506a" fill="none"/>' + lights + stalls +
        '<rect y="320" width="300" height="80" fill="#1b1a2a"/>' +
        '<g fill="#0a0b14"><circle cx="70" cy="330" r="16"/><path d="M48 400q0 -55 22 -58q22 3 22 58z"/><circle cx="230" cy="326" r="15"/><path d="M210 400q0 -55 20 -60q20 5 20 60z"/></g>' };
  }); };

  A.invite = function () { return photo(function () {
    return { defs: '',
      body: '<rect width="300" height="400" fill="#c9c1b4"/>' +
        '<g transform="rotate(3 150 200)"><rect x="40" y="50" width="220" height="300" fill="#fbfaf6"/>' +
        '<rect x="62" y="74" width="176" height="130" fill="#e8553f"/><circle cx="120" cy="140" r="40" fill="#f2c26b"/><rect x="150" y="100" width="70" height="80" fill="#2a3a7a"/>' +
        '<text x="150" y="236" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#1d1d24">Fragments</text>' +
        '<text x="150" y="258" text-anchor="middle" font-family="Helvetica, Arial" font-size="10" fill="#555">CLARA BENALI</text>' +
        '<text x="150" y="292" text-anchor="middle" font-family="Helvetica, Arial" font-size="10" fill="#1d1d24">Vernissage · vendredi 11 décembre · 19h</text>' +
        '<text x="150" y="308" text-anchor="middle" font-family="Helvetica, Arial" font-size="10" fill="#1d1d24">Galerie Nord · République</text></g>' };
  }); };

  A.gallery = function () { return photo(function () {
    return { defs: lg('gl', '#f4f1ea', '#d9d3c7'),
      body: '<rect width="300" height="400" fill="url(#gl)"/><rect y="300" width="300" height="100" fill="#a68a6a"/>' +
        '<rect x="30" y="100" width="90" height="120" fill="#e8553f"/><rect x="150" y="80" width="120" height="90" fill="#2a3a7a"/><rect x="160" y="190" width="70" height="70" fill="#f2c26b"/>' +
        '<g fill="#2a2430"><circle cx="90" cy="268" r="14"/><path d="M70 330q0 -48 20 -50q20 2 20 50z"/><circle cx="210" cy="262" r="15"/><path d="M188 330q0 -52 22 -54q22 2 22 54z"/></g>' };
  }); };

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
  A.map = function (places, active) {
    var streets = '';
    [[0, 60, 420, 110], [0, 150, 420, 130], [0, 230, 420, 260], [20, 0, 90, 420], [130, 0, 170, 420], [300, 0, 250, 420], [0, 330, 420, 280], [360, 0, 400, 420], [60, 0, 420, 380]]
      .forEach(function (l) { streets += '<path d="M' + l[0] + ' ' + l[1] + 'L' + l[2] + ' ' + l[3] + '" stroke="#3a3f4f" stroke-width="6" stroke-linecap="round"/>'; });
    var small = '';
    for (var i = 0; i < 14; i++) small += '<path d="M' + (i * 31) + ' 0L' + (i * 31 + 60) + ' 420" stroke="#2c303c" stroke-width="2"/>';
    var pins = places.map(function (p) {
      var on = p.id === active;
      return '<g class="mpin' + (on ? ' on' : '') + '" data-a="place" data-arg="' + p.id + '" transform="translate(' + p.x + ' ' + p.y + ')">' +
        (on ? '<circle r="22" fill="#0a84ff" opacity=".25"/>' : '') +
        '<path d="M0 0c-9 -10 -13 -16 -13 -22a13 13 0 0 1 26 0c0 6 -4 12 -13 22z" fill="' + (on ? '#0a84ff' : p.fav ? '#ff9f0a' : '#ff453a') + '" stroke="#fff" stroke-width="2"/>' +
        '<circle cy="-22" r="4.5" fill="#fff"/>' +
        '<text y="16" text-anchor="middle" font-size="11" font-weight="600" fill="#f2f2f7" stroke="#1c1f27" stroke-width="3" paint-order="stroke">' + p.name + '</text></g>';
    }).join('');
    return '<svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="420" height="420" fill="#23262f"/>' + small +
      '<rect x="40" y="250" width="60" height="70" rx="10" fill="#26402f"/><rect x="300" y="70" width="70" height="50" rx="10" fill="#26402f"/>' +
      '<path d="M-10 250q80 20 140 60t130 40t170 -40" stroke="#1f4a6e" stroke-width="22" fill="none"/>' +
      '<text x="70" y="290" font-size="10" fill="#5e8fb8" transform="rotate(14 70 290)">La Seine</text>' +
      streets + pins + '</svg>';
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
    carnet: '<rect x="5" y="3.5" width="13" height="17" rx="1.6" fill="#f3ead7"/><path d="M8 3.5v17" stroke="#b8945a" stroke-width="1.2"/><circle cx="13.5" cy="11" r="3.4" fill="none" stroke="#1e2a3f" stroke-width="1.6"/><path d="M16 13.6l3.2 3.2" stroke="#1e2a3f" stroke-width="2" stroke-linecap="round"/>'
  };
  var BG = {
    messages: ['#5df273', '#24c138'], phone: ['#5df273', '#24c138'], mail: ['#4fb4ff', '#1a7cf5'], photos: ['#ffffff', '#f2f2f2'],
    agenda: ['#ffffff', '#f2f2f2'], plans: ['#9ad18b', '#5da35d'], notes: ['#ffffff', '#f2f2f2'], lueur: ['#ff8a5b', '#d83d7c'],
    azur: ['#3f8cff', '#1d4fbf'], cabas: ['#ffb340', '#ff7a1a'], localiz: ['#3ad1c7', '#108a8f'], meteo: ['#56a8ff', '#2160d6'],
    murmure: ['#5a5470', '#2d2a3a'], nebula: ['#9b7bff', '#4b2fc4'], reglages: ['#9a9aa2', '#5c5c66'], carnet: ['#33415c', '#1e2a3f']
  };
  A.icon = function (id) {
    var b = BG[id] || ['#888', '#555'];
    var g = 'ig' + id;
    return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs>' + lg(g, b[0], b[1]) + '</defs><rect width="24" height="24" fill="url(#' + g + ')"/>' + (I[id] || '') + '</svg>';
  };
  A.glyph = function (id) { return I[id] || ''; };

  // Identifiants uniques à chaque rendu (plusieurs SVG coexistent dans la page)
  var n = 0;
  Object.keys(A).forEach(function (k) {
    var f = A[k];
    A[k] = function () {
      var out = f.apply(null, arguments), sfx = '_' + (++n);
      return out.replace(/id="([^"]+)"/g, 'id="$1' + sfx + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1' + sfx + ')');
    };
  });
  window.TRACES_ART = A;
})();
