/* ============================================================
   Winks Wizbo : courtes animations jouées au-dessus de la conversation.

   Chaque Wink = une pose de la mascotte (image existante dans stickers/)
   + des éléments séparés (cœur, larmes, bras, confettis, étoiles…) animés
   avec l'API Web Animations. Le corps de Wizbo n'est jamais déformé :
   il est seulement déplacé, incliné ou agrandi de façon uniforme.

   ➜ AJOUTER UN WINK (mode d'emploi en bas du fichier)
   ============================================================ */

const NS = 'http://www.w3.org/2000/svg';
const POSE = (n) => `winks/${n}.webp`; // poses tirées de la mascotte du démarrage (splash/blue.png)

/* ---------- petits outils ---------- */
function el(tag, cls, css = {}, parent) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  Object.assign(n.style, css);
  parent?.append(n);
  return n;
}
function svg(markup, cls, css, parent) {
  const n = el('div', cls, css, parent);
  n.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 100 100" width="100%" height="100%">${markup}</svg>`;
  return n;
}
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const HEART = '<defs><radialGradient id="wkh" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffd0e4"/><stop offset=".45" stop-color="#ff5fa2"/><stop offset="1" stop-color="#e0247a"/></radialGradient></defs><path fill="url(#wkh)" d="M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 18-14 34-44 56z"/><ellipse cx="30" cy="27" rx="9" ry="6" fill="#fff" opacity=".7" transform="rotate(-25 30 27)"/>';
const DROP = '<defs><linearGradient id="wkd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff2ff"/><stop offset="1" stop-color="#2ea8f5"/></linearGradient></defs><path fill="url(#wkd)" d="M50 6C62 30 80 46 80 64a30 30 0 0 1-60 0c0-18 18-34 30-58z"/><ellipse cx="40" cy="60" rx="7" ry="11" fill="#fff" opacity=".75"/>';
const STAR = (c = '#ffd23c') => `<path fill="${c}" stroke="#ffb400" stroke-width="3" stroke-linejoin="round" d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z"/><ellipse cx="40" cy="36" rx="7" ry="4" fill="#fff" opacity=".7"/>`;
const HAT = '<defs><linearGradient id="wkt" x1="0" x2="1"><stop offset="0" stop-color="#b38cff"/><stop offset="1" stop-color="#7c5cf0"/></linearGradient></defs><path fill="url(#wkt)" d="M50 6L84 90Q50 100 16 90z"/><path fill="#fff" opacity=".85" d="M41 28l18 9-3 8-20-10zM31 52l35 17-3 9-37-18z"/><circle cx="50" cy="7" r="9" fill="#ffd23c" stroke="#ffb400" stroke-width="3"/>';
const ARCS = (c) => `<path d="M30 20q22 30 0 60M52 8q34 42 0 84" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
const BANG = '<path d="M50 8v56" stroke="#ff6b3d" stroke-width="16" stroke-linecap="round"/><circle cx="50" cy="86" r="9" fill="#ff6b3d"/>';
const CONFETTI = ['#ff5fa2', '#ffd23c', '#5fe0a0', '#7c5cf0', '#3fc6ff', '#ff8a3d'];

/* ---------- les 6 Winks de la première collection ---------- */
export const WINKS = [
  {
    id: 'bisou', label: 'Bisou', pose: POSE('bisou'), duration: 3000,
    scene({ fx, body, a, D }) {
      a(body, [{ transform: 'rotate(0)' }, { transform: 'rotate(-6deg) translateX(-6px)', offset: 0.25 }, { transform: 'rotate(4deg) translateX(4px)', offset: 0.4 }, { transform: 'rotate(0)' }], { duration: D, easing: 'ease-in-out' });
      const big = svg(HEART, 'wk-fx', { left: '55%', top: '43%', width: '60px', height: '60px' }, fx);
      a(big, [
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 },
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 1, offset: 0.28 },
        { transform: 'translate(20%,-120%) scale(1.15)', opacity: 1, offset: 0.5 },
        { transform: 'translate(20%,-130%) scale(1)', offset: 0.6 },
        { transform: 'translate(20%,-135%) scale(1.15)', offset: 0.7 },
        { transform: 'translate(40%,-200%) scale(.9)', opacity: 0 },
      ], { duration: D, easing: 'ease-out' });
      for (let i = 0; i < 5; i++) {
        const h = svg(HEART, 'wk-fx', { left: `${rand(45, 75)}%`, top: '45%', width: '20px', height: '20px' }, fx);
        a(h, [{ transform: 'translate(-50%,0) scale(.3)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(${rand(-60, 60)}px,-${rand(110, 160)}px) scale(1)`, opacity: 0 }],
          { duration: 1500, delay: 900 + i * 220, easing: 'ease-out' });
      }
    },
  },
  {
    id: 'fou_rire', label: 'Fou rire', pose: POSE('rire'), duration: 3000,
    scene({ fx, body, a, D }) {
      const hop = [];
      for (let i = 0; i <= 8; i++) hop.push({ transform: `translateY(${i % 2 ? -12 : 0}px) rotate(${i % 2 ? (i % 4 === 1 ? -5 : 5) : 0}deg)`, offset: 0.1 + i * 0.09 });
      a(body, [{ transform: 'none', offset: 0 }, ...hop, { transform: 'none', offset: 1 }], { duration: D, easing: 'ease-in-out' });
      for (let i = 0; i < 12; i++) {
        const left = i % 2 === 0, d = svg(DROP, 'wk-fx', { left: left ? '39%' : '61%', top: '32%', width: '18px', height: '22px' }, fx);
        const dx = (left ? -1 : 1) * rand(50, 90);
        a(d, [{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: `translate(calc(-50% + ${dx * 0.6}px), -${rand(30, 50)}px) scale(1)`, opacity: 1, offset: 0.4 },
          { transform: `translate(calc(-50% + ${dx}px), ${rand(20, 60)}px) scale(.8)`, opacity: 0 }],
          { duration: 800, delay: 400 + Math.floor(i / 2) * 330, easing: 'cubic-bezier(.3,.6,.6,1)' });
      }
      for (let i = 0; i < 3; i++) {
        const t = el('div', 'wk-fx wk-ha', { left: `${i % 2 ? 80 : 18}%`, top: `${20 + i * 18}%` }, fx); t.textContent = 'HA';
        a(t, [{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.1) rotate(-8deg)', opacity: 1, offset: 0.3 }, { transform: 'translate(-50%,-90%) scale(1)', opacity: 0 }],
          { duration: 900, delay: 500 + i * 600, easing: 'ease-out' });
      }
    },
  },
  {
    id: 'coucou', label: 'Coucou', pose: POSE('content'), duration: 3000,
    scene({ fx, body, back, a, D }) {
      // Bras séparé, glissé derrière le corps : seul lui bouge pour saluer.
      const arm = el('img', 'wk-arm', {}, back); arm.src = 'winks/bras.webp'; arm.alt = '';
      a(arm, [{ transform: 'rotate(-30deg) scale(.4)', opacity: 0 }, { transform: 'rotate(0deg) scale(1)', opacity: 1, offset: 0.12 },
        ...[0.22, 0.32, 0.42, 0.52, 0.62, 0.72].map((o, i) => ({ transform: `rotate(${i % 2 ? -22 : 14}deg)`, offset: o })),
        { transform: 'rotate(0deg)', opacity: 1, offset: 0.85 }, { transform: 'rotate(-30deg) scale(.4)', opacity: 0 }],
      { duration: D, easing: 'ease-in-out' });
      a(body, [{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg)', offset: 0.3 }, { transform: 'rotate(3deg)', offset: 0.55 }, { transform: 'rotate(-2deg)', offset: 0.75 }, { transform: 'rotate(0)' }], { duration: D, easing: 'ease-in-out' });
      const arcs = svg(ARCS('#5fe0a0'), 'wk-fx', { left: '100%', top: '30%', width: '40px', height: '56px' }, fx);
      a(arcs, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(.6)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.3 }, { opacity: 0, transform: 'translate(-30%,-50%) scale(1.1)' }],
        { duration: 700, delay: 500, iterations: 3 });
    },
  },
  {
    id: 'fete', label: 'Fête', pose: POSE('joyeux'), duration: 3400,
    scene({ fx, front, body, a, D }) {
      a(body, [{ transform: 'none' }, { transform: 'translateY(-18px)', offset: 0.18 }, { transform: 'none', offset: 0.3 }, { transform: 'translateY(-14px)', offset: 0.45 }, { transform: 'none', offset: 0.57 }, { transform: 'none' }],
        { duration: D, easing: 'ease-in-out' });
      const hat = svg(HAT, 'wk-hat', {}, front);
      // Le chapeau est collé au corps (calque front) : il suit ses sauts tout seul.
      a(hat, [{ transform: 'translate(-50%,-70px) rotate(30deg)', opacity: 0 }, { transform: 'translate(-50%,0) rotate(12deg)', opacity: 1, offset: 0.12 },
        { transform: 'translate(-50%,0) rotate(18deg)', offset: 0.2 }, { transform: 'translate(-50%,0) rotate(8deg)', offset: 0.4 }, { transform: 'translate(-50%,0) rotate(14deg)', offset: 0.6 }, { transform: 'translate(-50%,0) rotate(12deg)', opacity: 1 }],
      { duration: D, easing: 'ease-in-out' });
      for (let i = 0; i < 34; i++) {
        const c = el('i', 'wk-fx wk-confetti', { left: '50%', top: '35%', background: pick(CONFETTI), borderRadius: i % 3 ? '2px' : '50%' }, fx);
        const ang = rand(-Math.PI, 0), sp = rand(90, 170), dx = Math.cos(ang) * sp, dy = Math.sin(ang) * sp;
        a(c, [{ transform: 'translate(-50%,-50%) rotate(0) scale(.4)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) rotate(${rand(180, 540)}deg) scale(1)`, opacity: 1, offset: 0.35 },
          { transform: `translate(${dx * 1.25}px, ${dy + 220}px) rotate(${rand(540, 900)}deg) scale(1)`, opacity: 0 }],
        { duration: rand(1700, 2300), delay: 350 + (i % 2) * 650, easing: 'cubic-bezier(.2,.7,.4,1)' });
      }
    },
  },
  {
    id: 'bonne_nuit', label: 'Bonne nuit', pose: POSE('dodo'), duration: 3600, night: true,
    scene({ fx, body, a, D }) {
      a(body, [{ transform: 'scale(1) translateY(0)' }, { transform: 'scale(1.035) translateY(-3px)', offset: 0.25 }, { transform: 'scale(1) translateY(2px)', offset: 0.5 },
        { transform: 'scale(1.035) translateY(-3px)', offset: 0.75 }, { transform: 'scale(1) translateY(2px)' }], { duration: D, easing: 'ease-in-out' });
      [['10%', '18%', 26], ['86%', '12%', 34], ['92%', '58%', 20], ['4%', '62%', 18], ['70%', '-8%', 16]].forEach(([l, t, s], i) => {
        const st = svg(STAR(), 'wk-fx', { left: l, top: t, width: `${s}px`, height: `${s}px` }, fx);
        a(st, [{ transform: 'translate(-50%,-50%) scale(0) rotate(0)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.2) rotate(20deg)', opacity: 1, offset: 0.3 },
          { transform: 'translate(-50%,-50%) scale(.8) rotate(0)', opacity: 0.7, offset: 0.6 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-10deg)', opacity: 1, offset: 0.8 }, { transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }],
        { duration: 2400, delay: 300 + i * 180, easing: 'ease-in-out' });
      });
      for (let i = 0; i < 3; i++) {
        const z = el('div', 'wk-fx wk-z', { left: '66%', top: '20%', fontSize: `${16 + i * 5}px` }, fx); z.textContent = 'Z';
        a(z, [{ transform: 'translate(0,0) rotate(-10deg)', opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: `translate(${30 + i * 6}px,-${60 + i * 8}px) rotate(10deg)`, opacity: 0 }],
          { duration: 1500, delay: 500 + i * 650, easing: 'ease-out' });
      }
    },
  },
  {
    id: 'surprise', label: 'Surprise', pose: POSE('surpris'), duration: 2800,
    scene({ fx, body, swap, a, D }) {
      // Commence content, puis la surprise (deuxième pose en fondu).
      const calm = swap(POSE('content'));
      a(calm, [{ opacity: 1 }, { opacity: 1, offset: 0.24 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }], { duration: D });
      a(body, [{ transform: 'none' }, { transform: 'none', offset: 0.25 }, { transform: 'translateY(-26px) scale(1.06)', offset: 0.36 }, { transform: 'translateY(0) scale(1)', offset: 0.5 },
        { transform: 'translateX(-3px)', offset: 0.56 }, { transform: 'translateX(3px)', offset: 0.62 }, { transform: 'none', offset: 0.68 }, { transform: 'none' }], { duration: D, easing: 'ease-out' });
      [[-38, 12, -25], [0, 0, 0], [38, 12, 25]].forEach(([x, y, r], i) => {
        const b = svg(BANG, 'wk-fx', { left: '50%', top: '0%', width: '22px', height: '40px' }, fx);
        a(b, [{ transform: `translate(-50%,-50%) translate(${x * 0.3}px, ${y + 20}px) rotate(${r}deg) scale(.2)`, opacity: 0 },
          { transform: `translate(-50%,-50%) translate(${x * 0.3}px, ${y + 20}px) rotate(${r}deg) scale(.2)`, opacity: 0, offset: 0.3 },
          { transform: `translate(-50%,-50%) translate(${x}px, ${y}px) rotate(${r}deg) scale(1.15)`, opacity: 1, offset: 0.42 },
          { transform: `translate(-50%,-50%) translate(${x}px, ${y}px) rotate(${r}deg) scale(1)`, opacity: 1, offset: 0.8 },
          { transform: `translate(-50%,-50%) translate(${x * 1.2}px, ${y - 10}px) rotate(${r}deg) scale(.9)`, opacity: 0 }],
        { duration: D, delay: i * 40, easing: 'ease-out' });
      });
    },
  },
];

export const winkById = (id) => WINKS.find((w) => w.id === id);

/* ---------- lecteur : une seule animation à la fois, les suivantes attendent ---------- */
let queue = Promise.resolve();
export function playWink(id, { reduced = false } = {}) {
  queue = queue.then(() => run(id, reduced)).catch(() => {});
  return queue;
}

function run(id, reduced) {
  const w = winkById(id); if (!w) return Promise.resolve();
  const stage = el('div', 'wk-stage' + (w.night ? ' night' : '') + (reduced ? ' reduced' : ''), {}, document.body);
  const box = el('div', 'wk-box', {}, stage);
  const back = el('div', 'wk-layer', {}, box);
  const bodyWrap = el('div', 'wk-layer wk-bodywrap', {}, box);
  const body = el('img', 'wk-body', {}, bodyWrap); body.src = w.pose; body.alt = '';
  const front = el('div', 'wk-layer', {}, bodyWrap); // suit le corps (ex. chapeau)
  const fx = el('div', 'wk-layer', {}, box);
  const D = reduced ? 1600 : w.duration;
  const anims = [];
  const a = (n, k, o) => { const x = n.animate(k, { fill: 'both', ...o }); anims.push(x); return x; };
  const swap = (src) => { const i = el('img', 'wk-body wk-swap', {}, bodyWrap); i.src = src; i.alt = ''; return i; };

  // Entrée / sortie communes ; en mode réduit : simple fondu, sans mouvement ni effets.
  a(stage, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], { duration: D });
  a(box, reduced ? [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1 }]
    : [{ transform: 'translateY(40px) scale(.6)', opacity: 0 }, { transform: 'translateY(-6px) scale(1.04)', opacity: 1, offset: 0.1 },
      { transform: 'none', opacity: 1, offset: 0.16 }, { transform: 'none', opacity: 1, offset: 0.86 }, { transform: 'translateY(-10px) scale(.9)', opacity: 0 }],
  { duration: D, easing: 'ease-out' });
  if (!reduced) w.scene({ fx, back, front, body: bodyWrap, swap, a, D });

  let done;
  const finished = new Promise((r) => { done = r; });
  const end = () => { if (!stage.isConnected) return; anims.forEach((x) => x.cancel()); stage.remove(); done(); };
  stage.onclick = end; // un toucher passe l'animation
  setTimeout(end, D + 50);
  return finished;
}

/* ============================================================
   ➜ AJOUTER UN WINK

   1. Choisir une pose dans public/winks/ (joyeux, content, bisou, rire,
      dodo, surpris) ou en ajouter une : image .webp 400 × 400 px, fond
      transparent, Wizbo centré en bas (même cadrage que les autres pour
      que les fondus d'expression tombent juste).
   2. Ajouter un objet dans le tableau WINKS ci-dessus :
        { id: 'merci', label: 'Merci', pose: POSE('joyeux'), duration: 3000,
          scene({ fx, back, front, body, swap, a, D }) { … } }
      - id : lettres minuscules, chiffres ou _ (2 à 24 caractères).
      - fx / back / front : calques devant, derrière, ou collés au corps.
      - a(élément, keyframes, options) anime un élément (API Web Animations).
      - swap(image) superpose une deuxième pose (fondu d'expression).
      - D : durée totale en ms (2000 à 4000 recommandé).
   3. Rien à changer dans la base de données ni ailleurs : le Wink apparaît
      dans l'onglet « Winks » du bouton + et se joue chez les deux personnes.
      (Optionnel : l'ajouter à la liste des réponses de Léa dans
      wz_bot_reply, supabase/schema.sql.)
   4. Augmenter la version du cache dans public/sw.js et ajouter les
      nouveaux fichiers à la liste SHELL si besoin.
   ============================================================ */
