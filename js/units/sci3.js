/* Science · Unit 3 «We protect our bones and muscles».
   Cada texto es T(inglés, ruso). Apóstrofo tipográfico ’.
   Dibujos SVG hechos en código: esqueleto, músculos (delante / detrás), codo, bíceps y tríceps.
   El esqueleto y la figura se dibujan con la mitad izquierda de la imagen (= lado derecho de la persona)
   y la otra mitad es su reflejo (x → 200 − x). */
'use strict';

/* ---------- Colores ---------- */
const SCI_C = {
  ink: '#212529',
  bone: '#f3ead3', boneS: '#6b5a43', hl: '#ff6b6b', hlS: '#a61e1e',
  skin: '#f6d7c8', skinS: '#b07b6e', mus: '#e4878d', musS: '#9c2f3a', mhl: '#ffd43b', mhlS: '#a87100',
  cart: '#74c0fc', cartS: '#1864ab', lig: '#69db7c', ligS: '#2b8a3e',
};
const sciSvg = (vb, inner, cls = '') =>
  `<svg class="fig ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const sciEmoji = e => () => `<span class="emoji-ic">${e}</span>`;
const SCI_MIRROR = inner => `<g transform="matrix(-1 0 0 1 200 0)">${inner}</g>`;

/* Etiquetas y flechas. items: [{ at: [x, y], side: 'L'|'R', text }] */
function sciLabels(items, bottom) {
  const gap = 20;
  let out = '';
  for (const side of ['L', 'R']) {
    const list = items.filter(i => i.side === side).sort((a, b) => a.at[1] - b.at[1]);
    const ys = [];
    list.forEach((it, i) => { ys.push(Math.max(it.at[1], i ? ys[i - 1] + gap : 8)); });
    for (let i = list.length - 1; i >= 0; i--) ys[i] = Math.min(ys[i], i < list.length - 1 ? ys[i + 1] - gap : bottom);
    list.forEach((it, i) => {
      const xe = side === 'L' ? -6 : 206, xt = side === 'L' ? -10 : 210;
      out += `<line x1="${it.at[0]}" y1="${it.at[1]}" x2="${xe}" y2="${ys[i]}" stroke="${SCI_C.ink}" stroke-width="1.2"/>
        <circle cx="${it.at[0]}" cy="${it.at[1]}" r="2.2" fill="${SCI_C.ink}"/>
        <text x="${xt}" y="${ys[i] + 4}" font-size="12.5" font-weight="700" fill="${SCI_C.ink}" text-anchor="${side === 'L' ? 'end' : 'start'}" font-family="Arial, sans-serif">${it.text}</text>`;
    });
  }
  return out;
}
/* Una sola flecha: con «?» (pregunta) o con un punto rojo (opciones con dibujo). */
function sciPointer(at, side, mode) {
  const xe = side === 'L' ? -4 : 204, xc = side === 'L' ? -16 : 216;
  const line = `<line x1="${at[0]}" y1="${at[1]}" x2="${xe}" y2="${at[1]}" stroke="${SCI_C.ink}" stroke-width="2"/><circle cx="${at[0]}" cy="${at[1]}" r="3" fill="${SCI_C.ink}"/>`;
  if (mode === 'dot') return line + `<circle cx="${xc}" cy="${at[1]}" r="8" fill="#e03131"/>`;
  return line + `<circle cx="${xc}" cy="${at[1]}" r="12" fill="#fff" stroke="${SCI_C.ink}" stroke-width="2"/>
    <text x="${xc}" y="${at[1] + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="${SCI_C.ink}" font-family="Arial, sans-serif">?</text>`;
}

/* ---------- Esqueleto (vista de frente, 200 × 440) ---------- */
const SCI_SK = (() => {
  const C = SCI_C;
  const col = on => on ? [C.hl, C.hlS] : [C.bone, C.boneS];
  const seg = (x1, y1, x2, y2, w) => on => {
    const [f, s] = col(on), r = w * 0.75;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w + 3}" stroke-linecap="round"/>
      <circle cx="${x1}" cy="${y1}" r="${r + 1.5}" fill="${s}"/><circle cx="${x2}" cy="${y2}" r="${r + 1.5}" fill="${s}"/>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>
      <circle cx="${x1}" cy="${y1}" r="${r}" fill="${f}"/><circle cx="${x2}" cy="${y2}" r="${r}" fill="${f}"/>`;
  };
  const shape = inner => on => { const [f, s] = col(on); return inner(f, s); };
  const fs = (f, s) => `fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"`;
  const lines = (arr, w) => on => {
    const [f, s] = col(on);
    return arr.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w + 2}" stroke-linecap="round"/>`).join('')
      + arr.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  };
  const dots = (arr, r) => shape((f, s) => arr.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" ${fs(f, s)}/>`).join(''));

  /* sym: se dibuja también el reflejo; whole: se colorean las dos mitades; side: de qué lado va la etiqueta */
  const P = [
    { k: 'vertebra', side: 'L', at: [100, 192], d: shape((f, s) => { let o = ''; for (let y = 80; y < 206; y += 7) o += `<rect x="95.5" y="${y}" width="9" height="5.5" rx="1.5" ${fs(f, s)}/>`; return o; }) },
    { k: 'pelvis', sym: true, whole: true, side: 'L', at: [72, 214], d: shape((f, s) => `<path d="M100 206 C 92 200, 76 196, 68 204 C 64 216, 72 234, 86 242 L 96 244 C 99 236, 100 228, 100 222 Z" ${fs(f, s)}/><circle cx="87" cy="229" r="4" fill="#fff" stroke="${s}" stroke-width="1.4"/>`) },
    { k: 'rib', sym: true, whole: true, side: 'L', at: [70, 122], d: on => {
      const [f, s] = col(on); let o = '';
      for (let i = 0; i < 7; i++) {
        const y = 102 + i * 8.5, d = `M98 ${y} Q ${64 + i} ${y - 6} ${70 + i * 1.5} ${y + 16}`;
        o += `<path d="${d}" fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`;
      }
      return o;
    } },
    { k: 'scapula', sym: true, side: 'R', at: [133, 110], d: shape((f, s) => `<path d="M59 96 L79 99 L69 128 Z" ${fs(f, s)}/>`) },
    { k: 'sternum', side: 'L', at: [97, 132], d: shape((f, s) => `<rect x="95" y="96" width="10" height="56" rx="3" ${fs(f, s)}/>`) },
    { k: 'clavicle', sym: true, side: 'L', at: [80, 93], d: seg(97, 96, 64, 90, 4.5) },
    { k: 'humerus', sym: true, side: 'R', at: [139, 134], d: seg(64, 98, 57, 170, 7) },
    { k: 'radius', sym: true, side: 'R', at: [154, 210], d: seg(52, 178, 41, 236, 4) },
    { k: 'ulna', sym: true, side: 'R', at: [145, 206], d: seg(60, 178, 50, 238, 4) },
    { k: 'carpus', sym: true, side: 'R', at: [154, 247], d: dots([[41, 245], [46, 243], [51, 245], [43, 250], [49, 250]], 2.7) },
    { k: 'metacarpus', sym: true, side: 'R', at: [154, 262], d: lines([[37, 255, 33, 268], [41, 255, 39, 269], [45, 255, 44, 270], [49, 255, 49, 269], [53, 254, 54, 267]], 2.4) },
    { k: 'phalange', sym: true, side: 'R', at: [156, 282], d: lines([[33, 271, 31, 285], [39, 272, 37, 290], [44, 273, 43, 292], [49, 272, 49, 290], [54, 270, 56, 284],
      [74, 426, 72, 434], [78, 426, 77, 435], [82, 426, 82, 436], [86, 426, 87, 435], [90, 425, 92, 433]], 2.2) },
    { k: 'femur', sym: true, side: 'L', at: [83, 282], d: seg(79, 240, 86, 320, 8) },
    { k: 'patella', sym: true, side: 'L', at: [87, 328], d: shape((f, s) => `<ellipse cx="87" cy="328" rx="5" ry="6" ${fs(f, s)}/>`) },
    { k: 'fibula', sym: true, side: 'R', at: [121, 366], d: seg(78, 338, 79, 394, 3.5) },
    { k: 'tibia', sym: true, side: 'L', at: [88, 366], d: seg(88, 336, 87, 398, 6.5) },
    { k: 'tarsus', sym: true, side: 'L', at: [83, 406], d: dots([[79, 404], [85, 403], [91, 405], [82, 409], [88, 410]], 3) },
    { k: 'metatarsus', sym: true, side: 'R', at: [118, 418], d: lines([[76, 413, 74, 424], [80, 414, 78, 424], [84, 414, 82, 424], [88, 414, 86, 424], [92, 413, 90, 423]], 2.4) },
    { k: 'parietal', side: 'R', at: [114, 12], d: shape((f, s) => `<path d="M77 26 C 80 2, 120 2, 123 26 C 110 17, 90 17, 77 26 Z" ${fs(f, s)}/>`) },
    { k: 'frontal', side: 'L', at: [88, 28], d: shape((f, s) => `<path d="M77 28 C 90 19, 110 19, 123 28 L 122 38 C 110 33, 90 33, 78 38 Z" ${fs(f, s)}/>`) },
    { k: 'temporal', sym: true, side: 'R', at: [122, 46], d: shape((f, s) => `<ellipse cx="78" cy="46" rx="3.6" ry="8" ${fs(f, s)}/>`) },
    { k: 'jaw', side: 'L', at: [86, 70], d: shape((f, s) => `<path d="M79 54 C 80 74, 92 80, 100 80 C 108 80, 120 74, 121 54 L 115 57 C 114 68, 108 72, 100 72 C 92 72, 86 68, 85 57 Z" ${fs(f, s)}/>`) },
  ];
  const skull = `<ellipse cx="100" cy="36" rx="25" ry="29" fill="${C.bone}" stroke="${C.boneS}" stroke-width="1.6"/>`;
  const face = `<ellipse cx="91" cy="44" rx="6" ry="5.5" fill="#495057"/><ellipse cx="109" cy="44" rx="6" ry="5.5" fill="#495057"/>
    <path d="M100 50 L96 58 L104 58 Z" fill="#495057"/><rect x="90" y="62" width="20" height="6" rx="1.5" fill="#fff" stroke="${C.boneS}" stroke-width="1"/>
    <path d="M95 62 V68 M100 62 V68 M105 62 V68" stroke="${C.boneS}" stroke-width="0.8"/>`;
  const byK = Object.fromEntries(P.map(p => [p.k, p]));

  /* o.hl: hueso coloreado; o.mode: 'q' (flecha con ?), 'dot' (flecha con punto), 'all' (todos los nombres); o.names: { k: texto } */
  function draw(o = {}) {
    let body = '';
    for (const p of P) {
      if (p.k === 'parietal') body += skull;
      const on = o.hl === p.k;
      body += p.d(on && (!p.sym || p.whole || p.side === 'L'));
      if (p.sym) body += SCI_MIRROR(p.d(on && (p.whole || p.side === 'R')));
    }
    body += face;
    if (o.mode === 'all') {
      const labels = P.map(p => ({ at: p.at, side: p.side, text: o.names[p.k] }));
      return sciSvg('-118 -4 436 448', body + sciLabels(labels, 436), 'sci-all');
    }
    if (o.mode && o.hl) {
      const p = byK[o.hl];
      return sciSvg('-30 -4 260 448', body + sciPointer(p.at, p.side, o.mode), 'sci-tall');
    }
    return sciSvg('-30 -4 260 448', body, 'sci-tall');
  }
  return { draw, keys: P.map(p => p.k) };
})();

/* ---------- Figura con músculos (delante / detrás, 200 × 420) ---------- */
const SCI_MU = (() => {
  const C = SCI_C;
  const col = on => on ? [C.mhl, C.mhlS] : [C.mus, C.musS];
  const fs = (f, s) => `fill="${f}" stroke="${s}" stroke-width="1.5" stroke-linejoin="round"`;
  const sh = inner => on => { const [f, s] = col(on); return inner(f, s); };
  const caps = [[64, 92, 57, 168, 20], [56, 170, 46, 238, 15], [86, 226, 85, 318, 28], [84, 322, 82, 392, 18]];
  const half = `<path d="M100 80 L 76 82 Q 62 84 60 96 L 64 130 Q 70 170 76 192 Q 72 205 74 222 L 100 228 Z" fill="${C.skin}" stroke="${C.skinS}" stroke-width="1.6"/>`
    + caps.map(([a, b, c, d, w]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${C.skinS}" stroke-width="${w + 3}" stroke-linecap="round"/>`).join('')
    + caps.map(([a, b, c, d, w]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${C.skin}" stroke-width="${w}" stroke-linecap="round"/>`).join('')
    + `<ellipse cx="44" cy="252" rx="8" ry="13" fill="${C.skin}" stroke="${C.skinS}" stroke-width="1.6"/><ellipse cx="80" cy="404" rx="10" ry="7" fill="${C.skin}" stroke="${C.skinS}" stroke-width="1.6"/>`
    + `<path d="M76 84 Q 62 84 60 96 L 62 106" fill="none" stroke="${C.skin}" stroke-width="4"/>`;
  const silhouette = half + SCI_MIRROR(half) + `<rect x="90" y="56" width="20" height="28" fill="${C.skin}" stroke="${C.skinS}" stroke-width="1.6"/>
    <ellipse cx="100" cy="34" rx="21" ry="26" fill="${C.skin}" stroke="${C.skinS}" stroke-width="1.6"/>`;
  const faceF = `<circle cx="91" cy="33" r="2.2" fill="#343a40"/><circle cx="109" cy="33" r="2.2" fill="#343a40"/><path d="M100 37 L 98 43 L 102 43" fill="none" stroke="${C.skinS}" stroke-width="1.2"/>`;
  const hairB = `<path d="M79 30 C 80 4, 120 4, 121 30 C 112 22, 88 22, 79 30 Z" fill="#8d6e63"/>`;

  const M = {
    front: [
      { k: 'pectorals', sym: true, side: 'R', at: [114, 101], d: sh((f, s) => `<path d="M99 88 L 77 88 Q 70 100 76 112 Q 90 118 99 112 Z" ${fs(f, s)}/>`) },
      { k: 'abdominals', side: 'L', at: [92, 150], d: sh((f, s) => { let o = ''; for (let r = 0; r < 3; r++) for (const x of [88.5, 101]) o += `<rect x="${x}" y="${120 + r * 19}" width="10.5" height="17" rx="2.5" ${fs(f, s)}/>`; return o; }) },
      { k: 'deltoids', sym: true, side: 'L', at: [63, 92], d: sh((f, s) => `<path d="M57 100 Q 56 84 74 82 L 77 92 Q 71 104 61 110 Z" ${fs(f, s)}/>`) },
      { k: 'biceps', sym: true, side: 'L', at: [60, 130], d: sh((f, s) => `<ellipse cx="60.5" cy="130" rx="6.5" ry="22" transform="rotate(5 60.5 130)" ${fs(f, s)}/>`) },
      { k: 'quadriceps', sym: true, side: 'L', at: [83, 268], d: sh((f, s) => `<ellipse cx="85" cy="268" rx="11" ry="38" ${fs(f, s)}/>`) },
      { k: 'tibialis', sym: true, side: 'L', at: [79, 356], d: sh((f, s) => `<ellipse cx="79" cy="356" rx="4.5" ry="26" ${fs(f, s)}/>`) },
      { k: 'scm', sym: true, side: 'L', at: [93, 70], d: sh((f, s) => `<path d="M86 55 L 90 54 L 99 82 L 95 83 Z" ${fs(f, s)}/>`) },
      { k: 'masseter', sym: true, side: 'L', at: [86, 47], d: sh((f, s) => `<ellipse cx="86" cy="47" rx="3.5" ry="6.5" ${fs(f, s)}/>`) },
      { k: 'orbEye', sym: true, whole: true, side: 'R', at: [114, 33], d: on => { const [f, s] = col(on); return `<circle cx="91" cy="33" r="5.2" fill="none" stroke="${s}" stroke-width="4.6"/><circle cx="91" cy="33" r="5.2" fill="none" stroke="${f}" stroke-width="2.8"/>`; } },
      { k: 'orbLips', side: 'R', at: [106, 50], d: on => { const [f, s] = col(on); return `<ellipse cx="100" cy="50" rx="6.5" ry="3.4" fill="none" stroke="${s}" stroke-width="4.6"/><ellipse cx="100" cy="50" rx="6.5" ry="3.4" fill="none" stroke="${f}" stroke-width="2.8"/>`; } },
    ],
    back: [
      { k: 'dorsal', sym: true, side: 'R', at: [122, 148], d: sh((f, s) => `<path d="M72 106 Q 63 136 76 178 L 95 172 Q 90 138 72 106 Z" ${fs(f, s)}/>`) },
      { k: 'trapezius', side: 'R', at: [104, 104], d: sh((f, s) => `<path d="M100 58 L 89 74 L 70 85 L 100 140 L 130 85 L 111 74 Z" ${fs(f, s)}/>`) },
      { k: 'triceps', sym: true, side: 'R', at: [140, 130], d: sh((f, s) => `<ellipse cx="60.5" cy="130" rx="6.5" ry="22" transform="rotate(5 60.5 130)" ${fs(f, s)}/>`) },
      { k: 'gluteus', sym: true, side: 'R', at: [112, 222], d: sh((f, s) => `<ellipse cx="88" cy="222" rx="12" ry="14" ${fs(f, s)}/>`) },
      { k: 'bicepsFem', sym: true, side: 'L', at: [86, 280], d: sh((f, s) => `<ellipse cx="86" cy="280" rx="9" ry="32" ${fs(f, s)}/>`) },
      { k: 'calf', sym: true, side: 'L', at: [83, 346], d: sh((f, s) => `<ellipse cx="83" cy="346" rx="9" ry="22" ${fs(f, s)}/>`) },
    ],
  };
  const viewOf = {};
  for (const v of ['front', 'back']) for (const p of M[v]) viewOf[p.k] = v;

  /* o.view; o.hl; o.mode: 'q' | 'dot' | 'all'; o.names */
  function draw(o = {}) {
    const view = o.view || viewOf[o.hl] || 'front';
    let body = silhouette + (view === 'front' ? faceF : hairB);
    for (const p of M[view]) {
      const on = o.hl === p.k;
      body += p.d(on && (!p.sym || p.whole || p.side === 'L'));
      if (p.sym) body += SCI_MIRROR(p.d(on && (p.whole || p.side === 'R')));
    }
    const title = `<text x="100" y="430" font-size="14" font-weight="800" text-anchor="middle" fill="#495057" font-family="Arial, sans-serif">${view === 'front' ? 'Front view' : 'Back view'}</text>`;
    if (o.mode === 'all') {
      const labels = M[view].map(p => ({ at: p.at, side: p.side, text: o.names[p.k] }));
      return sciSvg('-140 -4 480 444', body + title + sciLabels(labels, 410), 'sci-all');
    }
    if (o.mode && o.hl) {
      const p = M[view].find(x => x.k === o.hl);
      return sciSvg('-30 -4 260 444', body + title + sciPointer(p.at, p.side, o.mode), 'sci-tall');
    }
    return sciSvg('-30 -4 260 444', body + title, 'sci-tall');
  }
  return { draw, viewOf };
})();

/* ---------- Codo: A hueso, B cartílago, C ligamento ---------- */
function sciElbow(mode = 'letters', only = null) {
  const C = SCI_C;
  const b = `fill="${C.bone}" stroke="${C.boneS}" stroke-width="2" stroke-linejoin="round"`;
  const art = `<path d="M92 0 L128 0 L130 86 C 150 94, 154 120, 134 126 C 120 129, 100 129, 86 126 C 66 120, 70 94, 90 86 Z" ${b}/>
    <path d="M90 148 C 90 138, 120 136, 138 142 L 310 146 L 310 162 L 140 166 C 110 170, 90 160, 90 148 Z" ${b}/>
    <path d="M130 172 L 310 172 L 310 186 L 132 190 C 120 188, 120 174, 130 172 Z" ${b}/>
    <path d="M84 119 C 100 131, 120 131, 138 119 L 138 127 C 120 140, 100 140, 84 127 Z" fill="${C.cart}" stroke="${C.cartS}" stroke-width="1.5"/>
    <path d="M88 143 C 100 135, 124 135, 140 141 L 140 147 C 124 142, 100 142, 90 150 Z" fill="${C.cart}" stroke="${C.cartS}" stroke-width="1.5"/>
    <path d="M128 72 L 138 70 L 180 146 L 170 150 Z" fill="${C.lig}" stroke="${C.ligS}" stroke-width="1.5"/>
    <path d="M70 96 L 78 92 L 100 164 L 92 168 Z" fill="${C.lig}" stroke="${C.ligS}" stroke-width="1.5"/>`;
  const parts = [
    { k: 'A', name: 'bone', at: [110, 40], lab: [36, 34] },
    { k: 'B', name: 'cartilage', at: [126, 126], lab: [36, 196] },
    { k: 'C', name: 'ligament', at: [160, 116], lab: [240, 60] },
  ];
  let lab = '';
  for (const p of parts) {
    if (only && p.k !== only) continue;
    const text = mode === 'names' ? p.name : p.k;
    const w = mode === 'names' ? text.length * 9 + 16 : 30;
    lab += `<line x1="${p.at[0]}" y1="${p.at[1]}" x2="${p.lab[0]}" y2="${p.lab[1]}" stroke="${C.ink}" stroke-width="1.8"/><circle cx="${p.at[0]}" cy="${p.at[1]}" r="3.5" fill="${C.ink}"/>
      <rect x="${p.lab[0] - w / 2}" y="${p.lab[1] - 14}" width="${w}" height="28" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="2"/>
      <text x="${p.lab[0]}" y="${p.lab[1] + 6}" font-size="16" font-weight="800" text-anchor="middle" fill="${C.ink}" font-family="Arial, sans-serif">${text}</text>`;
  }
  return sciSvg('-30 -4 350 214', art + lab, 'sci-wide');
}

/* ---------- Músculo relajado / contraído ---------- */
function sciSpindle() {
  const m = (cx, rx, ry, label) => `<line x1="${cx}" y1="14" x2="${cx}" y2="${100 - ry}" stroke="#adb5bd" stroke-width="5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${100 + ry}" x2="${cx}" y2="186" stroke="#adb5bd" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="${cx}" cy="100" rx="${rx}" ry="${ry}" fill="${SCI_C.mus}" stroke="${SCI_C.musS}" stroke-width="2"/>
    <text x="${cx}" y="208" font-size="15" font-weight="800" text-anchor="middle" fill="#343a40" font-family="Arial, sans-serif">${label}</text>`;
  return sciSvg('0 0 280 216', m(70, 13, 66, 'relaxes') + m(210, 30, 42, 'contracts') + '<path d="M110 84 Q 140 70 170 84 M162 76 L 170 84 L 160 88" fill="none" stroke="#e03131" stroke-width="3" stroke-linecap="round"/>', 'sci-wide');
}

/* ---------- Brazo: bíceps y tríceps (flexionar / extender) ---------- */
function sciArm(which = 'both') {
  const C = SCI_C;
  const bone = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.boneS}" stroke-width="11" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.bone}" stroke-width="7" stroke-linecap="round"/>`;
  const mus = (cx, rx, ry, on) => `<ellipse cx="${cx}" cy="80" rx="${rx}" ry="${ry}" fill="${on ? '#e03131' : '#f4b6ba'}" stroke="${C.musS}" stroke-width="2"/>`;
  const t = (x, y, s, c = '#343a40', size = 13) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${c}" font-family="Arial, sans-serif">${s}</text>`;
  const flex = `${bone(70, 20, 70, 140)}${bone(70, 140, 160, 70)}${mus(86, 15, 34, true)}${mus(55, 6, 44, false)}
    ${t(140, 30, 'biceps')}${t(140, 46, 'contracts', '#e03131')}${t(26, 150, 'triceps')}${t(26, 166, 'relaxes', '#868e96')}${t(100, 218, 'The arm flexes', '#1c7ed6', 15)}`;
  const ext = `${bone(70, 20, 70, 140)}${bone(70, 140, 70, 200)}${mus(84, 6, 44, false)}${mus(56, 14, 36, true)}
    ${t(138, 72, 'biceps')}${t(138, 88, 'relaxes', '#868e96')}${t(20, 150, 'triceps')}${t(20, 166, 'contracts', '#e03131')}${t(100, 218, 'The arm extends', '#1c7ed6', 15)}`;
  if (which === 'flex') return sciSvg('-10 0 200 226', flex, 'sci-wide');
  if (which === 'extend') return sciSvg('-10 0 200 226', ext, 'sci-wide');
  return sciSvg('-10 0 420 226', flex + `<g transform="translate(220 0)">${ext}</g>`, 'sci-wide');
}

/* ---------- Iconos: tipos de huesos y formas de músculos (100 × 90) ---------- */
const SCI_IC = (() => {
  const C = SCI_C;
  const svg = inner => sciSvg('0 0 100 90', inner, 'ic');
  const b = `fill="${C.bone}" stroke="${C.boneS}" stroke-width="2"`;
  const m = `fill="${C.mus}" stroke="${C.musS}" stroke-width="2"`;
  const tendon = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#adb5bd" stroke-width="4" stroke-linecap="round"/>`;
  return {
    long: () => svg(`<g transform="rotate(-35 50 45)"><line x1="18" y1="45" x2="82" y2="45" stroke="${C.boneS}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="14" cy="39" r="8" ${b}/><circle cx="14" cy="51" r="8" ${b}/><circle cx="86" cy="39" r="8" ${b}/><circle cx="86" cy="51" r="8" ${b}/>
      <line x1="16" y1="45" x2="84" y2="45" stroke="${C.bone}" stroke-width="9" stroke-linecap="round"/></g>`),
    flat: () => svg(`<ellipse cx="50" cy="40" rx="30" ry="32" ${b}/><ellipse cx="40" cy="46" rx="7" ry="7" fill="#495057"/><ellipse cx="60" cy="46" rx="7" ry="7" fill="#495057"/>
      <path d="M32 62 C 34 84, 66 84, 68 62" ${b}/><path d="M42 70 H58" stroke="${C.boneS}" stroke-width="2"/>`),
    short: () => svg(`<rect x="34" y="30" width="32" height="24" rx="8" ${b}/><path d="M34 40 L 14 34 L 16 46 L 34 48 Z M66 40 L 86 34 L 84 46 L 66 48 Z" ${b}/>
      <path d="M44 54 L 50 76 L 56 54 Z" ${b}/><circle cx="50" cy="40" r="5" fill="#fff" stroke="${C.boneS}" stroke-width="1.5"/>`),
    mLong: () => svg(`${tendon(50, 4, 50, 18)}${tendon(50, 72, 50, 86)}<ellipse cx="50" cy="45" rx="11" ry="30" ${m}/>`),
    mShort: () => svg(`${tendon(50, 22, 50, 32)}${tendon(50, 58, 50, 68)}<ellipse cx="50" cy="45" rx="16" ry="14" ${m}/>`),
    mCircular: () => svg(`<circle cx="50" cy="45" r="27" fill="none" stroke="${C.musS}" stroke-width="16"/><circle cx="50" cy="45" r="27" fill="none" stroke="${C.mus}" stroke-width="12"/>`),
    mFlat: () => svg(`<path d="M18 12 L 82 20 L 70 78 L 24 70 Z" ${m}/><path d="M28 24 L 72 30 M26 40 L 74 46 M26 56 L 70 62" stroke="${C.musS}" stroke-width="1.2"/>`),
  };
})();

/* ---------- Datos ---------- */

/* Huesos: [clave, nombre, ruso, parte del cuerpo, tipo, pista en inglés, pista en ruso]
   tipo: 'long' | 'flat' | 'short' | null (no se pregunta). */
const SCI_BONES = [
  ['frontal', 'frontal bone', 'лобная кость', 'head', 'flat', 'It’s the flat bone of your forehead.', 'Плоская кость лба.'],
  ['parietal', 'parietal bone', 'теменная кость', 'head', 'flat', 'It’s the flat bone at the top of your skull.', 'Плоская кость сверху черепа (темя).'],
  ['temporal', 'temporal bone', 'височная кость', 'head', 'flat', 'It’s the bone at the side of your head, near your ear.', 'Кость сбоку головы, у уха (висок).'],
  ['jaw', 'jaw', 'нижняя челюсть', 'head', null, 'It’s the bone you move when you chew and speak.', 'Кость, которой мы двигаем, когда жуём и говорим.'],
  ['clavicle', 'clavicle', 'ключица', 'trunk', null, 'It’s the collarbone. It goes from the sternum to the shoulder.', 'Ключица: идёт от грудины к плечу.'],
  ['scapula', 'scapula', 'лопатка', 'trunk', 'flat', 'It’s the shoulder blade, a flat bone in your back.', 'Лопатка — плоская кость на спине.'],
  ['sternum', 'sternum', 'грудина', 'trunk', 'flat', 'It’s the flat bone in the middle of your chest. The ribs join it.', 'Плоская кость посередине груди, к ней крепятся рёбра.'],
  ['rib', 'rib', 'ребро', 'trunk', 'flat', 'The ribs protect your heart and lungs.', 'Рёбра защищают сердце и лёгкие.'],
  ['vertebra', 'vertebra', 'позвонок', 'trunk', 'short', 'The vertebrae make up the backbone. They protect the spinal cord.', 'Позвонки образуют позвоночник и защищают спинной мозг.'],
  ['pelvis', 'pelvis', 'таз', 'trunk', 'flat', 'It’s the big bone of your hips. Your legs join it.', 'Таз — большая кость бёдер, к нему крепятся ноги.'],
  ['humerus', 'humerus', 'плечевая кость', 'limbs', 'long', 'It’s the long bone in your upper arm.', 'Длинная кость плеча (от плечевого сустава до локтя).'],
  ['ulna', 'ulna', 'локтевая кость', 'limbs', 'long', 'It’s a long bone in your forearm, on the little finger side.', 'Длинная кость предплечья со стороны мизинца.'],
  ['radius', 'radius', 'лучевая кость', 'limbs', 'long', 'It’s a long bone in your forearm, on the thumb side.', 'Длинная кость предплечья со стороны большого пальца.'],
  ['carpus', 'carpus', 'запястье', 'limbs', 'short', 'They are the small bones of your wrist.', 'Мелкие кости запястья.'],
  ['metacarpus', 'metacarpus', 'пясть', 'limbs', null, 'They are the bones of your hand, between the wrist and the fingers.', 'Кости ладони между запястьем и пальцами.'],
  ['phalange', 'phalange', 'фаланга', 'limbs', null, 'Phalanges are the small bones of your fingers and toes.', 'Фаланги — мелкие кости пальцев рук и ног.'],
  ['femur', 'femur', 'бедренная кость', 'limbs', 'long', 'It’s the long bone in your thigh. It’s the longest bone in the body.', 'Длинная кость бедра — самая длинная кость тела.'],
  ['patella', 'patella', 'надколенник (коленная чашечка)', 'limbs', null, 'It’s the kneecap.', 'Это коленная чашечка.'],
  ['tibia', 'tibia', 'большеберцовая кость', 'limbs', 'long', 'It’s the big long bone in your lower leg, on the inside.', 'Большая длинная кость голени, с внутренней стороны.'],
  ['fibula', 'fibula', 'малоберцовая кость', 'limbs', 'long', 'It’s the thin long bone in your lower leg, on the outside.', 'Тонкая длинная кость голени, с внешней стороны.'],
  ['tarsus', 'tarsus', 'предплюсна', 'limbs', 'short', 'They are the bones of your ankle.', 'Кости предплюсны (лодыжка и пятка).'],
  ['metatarsus', 'metatarsus', 'плюсна', 'limbs', null, 'They are the bones of your foot, between the ankle and the toes.', 'Кости стопы между лодыжкой и пальцами.'],
];
/* Pares que se confunden: salen juntos en las opciones */
const SCI_BONE_PAIRS = { ulna: 'radius', radius: 'ulna', tibia: 'fibula', fibula: 'tibia', carpus: 'tarsus', tarsus: 'carpus',
  metacarpus: 'metatarsus', metatarsus: 'metacarpus', clavicle: 'scapula', scapula: 'clavicle', humerus: 'femur', femur: 'humerus',
  frontal: 'parietal', parietal: 'temporal', temporal: 'frontal', patella: 'pelvis', pelvis: 'patella', sternum: 'rib', rib: 'sternum' };

/* Músculos: [clave, nombre, ruso, parte del cuerpo o null, pista en inglés, pista en ruso] */
const SCI_MUSCLES = [
  ['orbEye', 'orbicular muscles', 'круговые мышцы глаз', 'head', 'They are around your eyes. They close your eyelids.', 'Вокруг глаз, закрывают веки.'],
  ['orbLips', 'orbicular muscles', 'круговая мышца рта', 'head', 'They are around your lips. You use them to speak.', 'Вокруг губ, нужны, чтобы говорить.'],
  ['masseter', 'masseter', 'жевательная мышца', 'head', 'You use it to chew.', 'Ей жуют.'],
  ['scm', 'sternocleidomastoid', 'грудино-ключично-сосцевидная мышца', null, 'It’s in your neck. It turns your head.', 'На шее, поворачивает голову.'],
  ['deltoids', 'deltoids', 'дельтовидные мышцы', null, 'They are on your shoulders. They lift your arms.', 'На плечах, поднимают руки.'],
  ['pectorals', 'pectorals', 'грудные мышцы', 'trunk', 'They are in your chest.', 'На груди.'],
  ['biceps', 'biceps', 'бицепс', 'limbs', 'It’s at the front of your upper arm. It flexes (bends) the arm.', 'Спереди на плече, сгибает руку.'],
  ['abdominals', 'abdominals', 'мышцы живота (пресс)', 'trunk', 'They protect the organs in the abdomen and help you breathe.', 'Защищают органы живота и помогают дышать.'],
  ['quadriceps', 'quadriceps', 'квадрицепс', 'limbs', 'It’s at the front of your thigh.', 'Спереди на бедре.'],
  ['tibialis', 'tibialis', 'большеберцовая мышца', 'limbs', 'It’s at the front of your lower leg.', 'Спереди на голени.'],
  ['trapezius', 'trapezius', 'трапециевидная мышца', 'trunk', 'It’s in your upper back and neck.', 'Вверху спины и на шее.'],
  ['triceps', 'triceps', 'трицепс', 'limbs', 'It’s at the back of your upper arm. It extends (straightens) the arm.', 'Сзади на плече, разгибает руку.'],
  ['dorsal', 'dorsal', 'широчайшая мышца спины', 'trunk', 'It’s a large flat muscle in your back.', 'Большая плоская мышца спины.'],
  ['gluteus', 'gluteus', 'ягодичная мышца', null, 'It’s in your bottom. You sit on it.', 'Ягодицы — на них сидят.'],
  ['bicepsFem', 'biceps femoris', 'двуглавая мышца бедра', 'limbs', 'It’s at the back of your thigh.', 'Сзади на бедре.'],
  ['calf', 'calf muscle', 'икроножная мышца', 'limbs', 'It’s at the back of your lower leg.', 'Сзади на голени (икра).'],
];
const SCI_MUSCLE_PAIRS = { biceps: 'triceps', triceps: 'biceps', quadriceps: 'bicepsFem', bicepsFem: 'biceps', tibialis: 'calf', calf: 'tibialis',
  pectorals: 'abdominals', abdominals: 'pectorals', trapezius: 'dorsal', dorsal: 'trapezius', deltoids: 'trapezius', masseter: 'scm', scm: 'masseter' };

const SCI_REGION = { head: T('head', 'голова'), trunk: T('trunk', 'туловище'), limbs: T('limbs', 'конечности') };
const SCI_TYPE = { long: T('long bone', 'длинная кость'), flat: T('flat bone', 'плоская кость'), short: T('short bone', 'короткая кость') };
const SCI_TRUE = T('True', 'Верно');
const SCI_FALSE = T('False', 'Неверно');
const SCI_BONE_NAMES = Object.fromEntries(SCI_BONES.map(b => [b[0], b[1]]));
const SCI_MUSCLE_NAMES = { ...Object.fromEntries(SCI_MUSCLES.map(m => [m[0], m[1]])), orbEye: 'orbicular muscles (eyelids)', orbLips: 'orbicular muscles (lips)' };

/* Formas de los músculos: [ejemplo, ruso, forma] */
const SCI_SHAPES = { long: T('long', 'длинные'), short: T('short', 'короткие'), circular: T('circular', 'круговые'), flat: T('flat', 'плоские') };
const SCI_SHAPE_EX = [
  ['the muscles of the eyes', 'мышцы глаз', 'circular'],
  ['the muscles of the mouth', 'мышцы рта', 'circular'],
  ['the muscles of the abdomen', 'мышцы живота', 'flat'],
  ['the muscles in the hands', 'мышцы кистей рук', 'short'],
  ['the muscles in the feet', 'мышцы стоп', 'short'],
  ['the biceps and the triceps', 'бицепс и трицепс', 'long'],
  ['the muscles in the arms and legs', 'мышцы рук и ног', 'long'],
];
const SCI_SHAPE_WHY = {
  long: ['Long muscles have narrow ends and the part in the middle is wider.', 'У длинных мышц узкие концы, а середина шире.'],
  short: ['Short muscles are in the hands and feet.', 'Короткие мышцы — в кистях и стопах.'],
  circular: ['Circular muscles are shaped like a ring, like the eye and mouth muscles.', 'Круговые мышцы похожи на кольцо: мышцы глаз и рта.'],
  flat: ['Flat muscles are like a sheet, like the muscles of the abdomen.', 'Плоские мышцы похожи на лист: мышцы живота.'],
};

/* Verdadero / falso sobre músculos: [frase, ruso, verdadera, explicación, ruso] */
const SCI_MUSCLE_TF = [
  ['Muscles are rigid organs.', 'Мышцы — жёсткие органы.', 0, 'False: muscles are elastic organs. Bones are hard.', 'Неверно: мышцы — эластичные органы. Твёрдые — кости.'],
  ['Muscles can contract or relax.', 'Мышцы могут сокращаться и расслабляться.', 1, 'True: muscles contract and then relax.', 'Верно: мышцы сокращаются и расслабляются.'],
  ['The muscles that enable the body to move are called skeletal muscles.', 'Мышцы, которые позволяют телу двигаться, называются скелетными.', 1, 'True: they are skeletal muscles.', 'Верно: это скелетные мышцы.'],
  ['Many muscles are attached to the bones by ligaments.', 'Многие мышцы прикреплены к костям связками.', 0, 'False: muscles are attached to the bones by tendons. Ligaments hold bones together.', 'Неверно: мышцы крепятся к костям сухожилиями (tendons). Связки (ligaments) соединяют кости.'],
  ['Many muscles are attached to the bones by tendons.', 'Многие мышцы прикреплены к костям сухожилиями.', 1, 'True: tendons attach muscles to bones.', 'Верно: сухожилия крепят мышцы к костям.'],
  ['Tendons are bands of very elastic tissue.', 'Сухожилия — полоски очень эластичной ткани.', 0, 'False: tendons are bands of very strong tissue.', 'Неверно: сухожилия — полоски очень прочной ткани.'],
  ['Tendons are bands of very strong tissue.', 'Сухожилия — полоски очень прочной ткани.', 1, 'True: tendons are very strong.', 'Верно: сухожилия очень прочные.'],
  ['Muscles contract in response to orders from the nervous system.', 'Мышцы сокращаются по приказу нервной системы.', 1, 'True: the nervous system sends the orders.', 'Верно: приказы посылает нервная система.'],
  ['Muscles contain calcium and they are hard.', 'В мышцах есть кальций, и они твёрдые.', 0, 'False: bones contain calcium and are hard. Muscles are elastic.', 'Неверно: кальций и твёрдость — это про кости. Мышцы эластичные.'],
  ['When a muscle relaxes, it returns to its original size.', 'Когда мышца расслабляется, она возвращается к своему размеру.', 1, 'True: when it stops receiving the order, it relaxes.', 'Верно: когда приказа больше нет, мышца расслабляется.'],
  ['We have about 600 skeletal muscles.', 'У нас около 600 скелетных мышц.', 1, 'True: about 600 muscles (and more than 200 bones).', 'Верно: около 600 мышц (и больше 200 костей).'],
  ['We have about 600 bones.', 'У нас около 600 костей.', 0, 'False: we have more than 200 bones and about 600 muscles.', 'Неверно: костей больше 200, а мышц около 600.'],
  ['Circular muscles are shaped like a ring.', 'Круговые мышцы похожи на кольцо.', 1, 'True: like the eye and mouth muscles.', 'Верно: как мышцы глаз и рта.'],
  ['The muscles of the abdomen are long muscles.', 'Мышцы живота — длинные.', 0, 'False: the muscles of the abdomen are flat, like a sheet.', 'Неверно: мышцы живота плоские, как лист.'],
];

/* Acciones: [acción, ruso, 0 voluntaria / 1 refleja] */
const SCI_ACTIONS = [
  ['running', 'бег', 0], ['clapping your hands', 'хлопать в ладоши', 0], ['holding your breath under water', 'задержать дыхание под водой', 0],
  ['writing', 'писать', 0], ['kicking a ball', 'ударить по мячу', 0], ['chewing your food', 'жевать еду', 0], ['crossing the street', 'переходить улицу', 0],
  ['blinking in bright light', 'моргнуть от яркого света', 1], ['pulling your hand away from a cactus', 'отдёрнуть руку от кактуса', 1],
  ['pulling your hand away from a hot pan', 'отдёрнуть руку от горячей сковородки', 1], ['sneezing', 'чихнуть', 1], ['coughing when you choke', 'закашляться, когда поперхнулся', 1],
];

/* ---------- Generadores ---------- */
const sciOpts = (list, pairs, pick, nameIdx, ruIdx, n = 4) => {
  const k = pick[0], used = new Set([pick[nameIdx]]);
  const out = [pick];
  const pair = pairs[k] && list.find(x => x[0] === pairs[k]);
  if (pair && !used.has(pair[nameIdx])) { out.push(pair); used.add(pair[nameIdx]); }
  for (const x of Rnd.shuffle(list)) {
    if (out.length >= n) break;
    if (!used.has(x[nameIdx])) { out.push(x); used.add(x[nameIdx]); }
  }
  return out.map(x => T(x[nameIdx], x[ruIdx]));
};
const sciFigOpts = (list, pick, nameIdx, draw) => {
  const used = new Set([pick[nameIdx]]), out = [pick];
  for (const x of Rnd.shuffle(list)) {
    if (out.length >= 4) break;
    if (!used.has(x[nameIdx])) { out.push(x); used.add(x[nameIdx]); }
  }
  return out.map(x => ({ fig: () => draw(x[0]), ...T(x[nameIdx], x[2]) }));
};
const sciArt = n => (/^[aeiou]/.test(n) ? 'an' : 'a');

Object.assign(GEN, {
  sciBonePic() {
    const b = Rnd.pick(SCI_BONES);
    return {
      type: 'choice', fig: () => SCI_SK.draw({ hl: b[0], mode: 'q' }),
      q: T('What’s the name of this bone?', 'Как называется эта кость?'),
      writeQ: T('Write the name of this bone.', 'Напиши название этой кости.'),
      options: sciOpts(SCI_BONES, SCI_BONE_PAIRS, b, 1, 2), answer: 0,
      explain: T(`It’s the ${b[1]}. ${b[5]}`, `Это ${b[1]} — ${b[2]}. ${b[6]}`),
    };
  },
  sciBoneListen() {
    const b = Rnd.pick(SCI_BONES);
    return {
      type: 'choice', listen: b[1],
      q: T('Listen and choose the bone.', 'Послушай и выбери кость.'),
      writeQ: T('Listen and write the name of the bone.', 'Послушай и напиши название кости.'),
      options: sciFigOpts(SCI_BONES, b, 1, k => SCI_SK.draw({ hl: k, mode: 'dot' })), answer: 0,
      explain: T(`You heard “${b[1]}”. ${b[5]}`, `Ты услышал «${b[1]}» — ${b[2]}. ${b[6]}`),
    };
  },
  sciBoneWhere() {
    const b = Rnd.pick(SCI_BONES);
    return {
      type: 'choice', write: false,
      q: T(`Find the ${b[1]}. Choose the picture.`, `Найди ${b[1]} (${b[2]}). Выбери картинку.`),
      options: sciFigOpts(SCI_BONES, b, 1, k => SCI_SK.draw({ hl: k, mode: 'dot' })), answer: 0,
      explain: T(b[5], b[6]),
    };
  },
  sciBoneRegion() {
    const b = Rnd.pick(SCI_BONES);
    const regs = ['head', 'trunk', 'limbs'];
    return {
      type: 'choice', keep: true, write: false, fig: () => SCI_SK.draw({ hl: b[0], mode: 'q' }),
      q: T(`Where is the ${b[1]}: in the head, the trunk or the limbs?`, `Где находится ${b[1]} (${b[2]}): в голове, туловище или конечностях?`),
      options: regs.map(r => SCI_REGION[r]), answer: regs.indexOf(b[3]),
      explain: T(`The ${b[1]} is in the ${b[3]}.`, `${b[1]} (${b[2]}) — ${SCI_REGION[b[3]].ru}.`),
    };
  },
  sciBoneType() {
    const b = Rnd.pick(SCI_BONES.filter(x => x[4]));
    const types = ['short', 'flat', 'long'];
    const why = { long: ['Long bones are in our limbs.', 'Длинные кости — в конечностях.'],
      flat: ['Flat bones are like the bones of the skull.', 'Плоские кости — как кости черепа.'],
      short: ['Short bones are small, like the vertebrae.', 'Короткие кости — маленькие, как позвонки.'] }[b[4]];
    return {
      type: 'choice', keep: true, fig: () => SCI_SK.draw({ hl: b[0], mode: 'q' }),
      q: T(`What type of bone is the ${b[1]}?`, `Какого типа кость ${b[1]} (${b[2]})?`),
      options: types.map(t => SCI_TYPE[t]), answer: types.indexOf(b[4]),
      explain: T(`The ${b[1]} is ${sciArt(b[4])} ${b[4]} bone. ${why[0]}`, `${b[1]} — ${SCI_TYPE[b[4]].ru}. ${why[1]}`),
    };
  },
  sciJointPart() {
    const parts = [['A', 'bone', 'кость', 'The bone is hard. Here it’s the humerus.', 'Кость твёрдая. Здесь это плечевая кость.'],
      ['B', 'cartilage', 'хрящ', 'Cartilage is the flexible tissue on the ends of the bones. It stops the bones rubbing together.', 'Хрящ — гибкая ткань на концах костей, чтобы кости не тёрлись друг о друга.'],
      ['C', 'ligament', 'связка', 'Ligaments are tissues that hold the bones together.', 'Связки — ткани, которые удерживают кости вместе.']];
    const p = Rnd.pick(parts);
    const opts = [T(p[1], p[2]), ...parts.filter(x => x !== p).map(x => T(x[1], x[2])), T('tendon', 'сухожилие')];
    return {
      type: 'choice', fig: () => sciElbow('letters'),
      q: T(`This is the elbow joint. What is ${p[0]}?`, `Это локтевой сустав. Что обозначено буквой ${p[0]}?`),
      writeQ: T(`This is the elbow joint. Write what ${p[0]} is: bone, cartilage or ligament.`, `Это локтевой сустав. Напиши, что такое ${p[0]}: bone, cartilage или ligament.`),
      options: opts, answer: 0,
      explain: T(`${p[0]} is the ${p[1]}. ${p[3]}`, `${p[0]} — ${p[1]} (${p[2]}). ${p[4]}`),
    };
  },
  sciMusclePic() {
    const m = Rnd.pick(SCI_MUSCLES);
    return {
      type: 'choice', fig: () => SCI_MU.draw({ hl: m[0], mode: 'q' }),
      q: T('What’s the name of this muscle?', 'Как называется эта мышца?'),
      writeQ: T('Write the name of this muscle.', 'Напиши название этой мышцы.'),
      options: sciOpts(SCI_MUSCLES, SCI_MUSCLE_PAIRS, m, 1, 2), answer: 0,
      explain: T(`It’s the ${m[1]}. ${m[4]}`, `Это ${m[1]} — ${m[2]}. ${m[5]}`),
    };
  },
  sciMuscleListen() {
    const m = Rnd.pick(SCI_MUSCLES);
    return {
      type: 'choice', listen: m[1],
      q: T('Listen and choose the muscle.', 'Послушай и выбери мышцу.'),
      writeQ: T('Listen and write the name of the muscle.', 'Послушай и напиши название мышцы.'),
      options: sciFigOpts(SCI_MUSCLES, m, 1, k => SCI_MU.draw({ hl: k, mode: 'dot' })), answer: 0,
      explain: T(`You heard “${m[1]}”. ${m[4]}`, `Ты услышал «${m[1]}» — ${m[2]}. ${m[5]}`),
    };
  },
  sciMuscleWhere() {
    const m = Rnd.pick(SCI_MUSCLES);
    return {
      type: 'choice', write: false,
      q: T(`Find the ${m[1]}. Choose the picture.`, `Найди ${m[1]} (${m[2]}). Выбери картинку.`),
      options: sciFigOpts(SCI_MUSCLES, m, 1, k => SCI_MU.draw({ hl: k, mode: 'dot' })), answer: 0,
      explain: T(m[4], m[5]),
    };
  },
  sciMuscleShape() {
    const [ex, ru, s] = Rnd.pick(SCI_SHAPE_EX);
    const shapes = ['long', 'short', 'circular', 'flat'];
    return {
      type: 'choice', keep: true,
      q: T(`What shape are ${ex}?`, `Какой формы ${ru}?`),
      writeQ: T(`What shape are ${ex}? Write: long, short, circular or flat.`, `Какой формы ${ru}? Напиши: long, short, circular или flat.`),
      options: shapes.map(x => SCI_SHAPES[x]), answer: shapes.indexOf(s),
      explain: T(`They are ${s}. ${SCI_SHAPE_WHY[s][0]}`, `Они ${SCI_SHAPES[s].ru}. ${SCI_SHAPE_WHY[s][1]}`),
    };
  },
  sciMuscleTF() {
    const [s, ru, ok, e, er] = Rnd.pick(SCI_MUSCLE_TF);
    return {
      type: 'choice', keep: true, write: false,
      q: T(`True or false? ${s}`, `Верно или неверно? ${ru}`),
      options: [SCI_TRUE, SCI_FALSE], answer: ok ? 0 : 1,
      explain: T(e, er),
    };
  },
  sciActionKind() {
    const [a, ru, r] = Rnd.pick(SCI_ACTIONS);
    return {
      type: 'choice', keep: true, write: false,
      q: T(`Is it a voluntary action or a reflex action? — ${a}`, `Это произвольное действие или рефлекс? — ${ru}`),
      options: [T('voluntary action', 'произвольное действие'), T('reflex action', 'рефлекс')], answer: r,
      explain: r
        ? T('It’s a reflex: fast and involuntary. The spinal cord sends the order, not the brain.', 'Это рефлекс: быстро и непроизвольно. Приказ посылает спинной мозг, а не головной.')
        : T('It’s voluntary: we are conscious of doing it. The brain decides and sends the order.', 'Это произвольное действие: мы делаем его сознательно. Решает и посылает приказ головной мозг.'),
    };
  },
});

/* ---------- Temas ---------- */
const sciTF = (id, s, ru, ok, e, er) => ({ id, type: 'choice', keep: true, write: false,
  q: T(`True or false? ${s}`, `Верно или неверно? ${ru}`), options: [SCI_TRUE, SCI_FALSE], answer: ok ? 0 : 1, explain: T(e, er) });
const sciBoneCard = k => {
  const b = SCI_BONES.find(x => x[0] === k);
  return { fig: () => SCI_SK.draw({ hl: k, mode: 'dot' }), term: T(b[1], b[2]), def: T(b[5], b[6]) };
};
const sciMuscleCard = k => {
  const m = SCI_MUSCLES.find(x => x[0] === k);
  return { fig: () => SCI_MU.draw({ hl: k, mode: 'dot' }), term: T(SCI_MUSCLE_NAMES[k], m[2]), def: T(m[4], m[5]) };
};

const SCI3_TOPICS = [
  /* ===================================================== 1. SISTEMA ESQUELÉTICO */
  {
    id: 'skeletal',
    color: '#c2410c',
    pages: '48',
    title: T('The skeletal system: bones and joints', 'Скелетная система: кости и суставы'),
    icon: sciEmoji('🦴'),
    theory: [
      { t: 'p', ...T('Our skeletal system is made up of all the bones in our body. They form a skeleton.', 'Скелетная система — это все кости нашего тела. Они образуют скелет.') },
      { t: 'h', ...T('Bones', 'Кости') },
      { t: 'p', ...T('Bones are hard, strong organs. They contain minerals, like calcium.', 'Кости — твёрдые, прочные органы. В них есть минералы, например кальций.') },
      { t: 'p', ...T('They are living organs. Bones grow and their cells need nutrients.', 'Это живые органы. Кости растут, а их клеткам нужны питательные вещества.') },
      { t: 'p', ...T('Our skeleton has more than 200 bones.', 'В нашем скелете больше 200 костей.') },
      { t: 'h', ...T('Three main types of bones', 'Три основных типа костей') },
      { t: 'cards', items: [
        { fig: SCI_IC.short, term: T('short bones', 'короткие кости'), def: T('Short bones, such as the vertebrae.', 'Короткие кости, например позвонки.') },
        { fig: SCI_IC.flat, term: T('flat bones', 'плоские кости'), def: T('Flat bones, like the bones of the skull (frontal bone).', 'Плоские кости, как кости черепа (лобная кость).') },
        { fig: SCI_IC.long, term: T('long bones', 'длинные кости'), def: T('Long bones, like the bones in our limbs (femur, humerus).', 'Длинные кости, как кости рук и ног (бедренная, плечевая).') },
      ] },
      { t: 'h', ...T('Joints', 'Суставы') },
      { t: 'p', ...T('The bones of the skeleton meet at the joints. There are two types of joints:', 'Кости скелета соединяются в суставах. Есть два типа суставов:') },
      { t: 'cards', items: [
        { fig: sciEmoji('💪'), term: T('moveable joints', 'подвижные суставы'), def: T('Like the elbow and the knee. The bones move.', 'Как локоть и колено. Кости двигаются.') },
        { fig: sciEmoji('💀'), term: T('fixed joints', 'неподвижные соединения'), def: T('Like the ones in our skull. The bones do not move.', 'Как в черепе. Кости не двигаются.') },
      ] },
      { t: 'h', ...T('Cartilage and ligaments', 'Хрящ и связки') },
      { t: 'p', ...T('In moveable joints, the ends of the bones are covered in cartilage. This is a flexible tissue that stops the bones rubbing together.', 'В подвижных суставах концы костей покрыты хрящом. Это гибкая ткань, которая не даёт костям тереться друг о друга.') },
      { t: 'p', ...T('Ligaments are tissues that hold the bones together.', 'Связки — это ткани, которые удерживают кости вместе.') },
      { t: 'fig', fig: () => sciElbow('names') },
      { t: 'p', ...T('The elbow joint: A bone, B cartilage, C ligament.', 'Локтевой сустав: A — кость, B — хрящ, C — связка.') },
      { t: 'tip', ...T('Don’t mix them up! Cartilage covers the ends of the bones. A ligament holds bone to bone. A tendon holds muscle to bone (topic 3).', 'Не перепутай! Хрящ (cartilage) покрывает концы костей. Связка (ligament) соединяет кость с костью. Сухожилие (tendon) соединяет мышцу с костью (тема 3).') },
      { t: 'example', title: T('Test question: What is cartilage? In which part of the skeletal and muscular system is it found?', 'Вопрос из теста: Что такое хрящ? В какой части опорно-двигательной системы он находится?'),
        fig: () => sciElbow('letters', 'B'), steps: [
          T('What is it? Cartilage is a flexible tissue.', 'Что это? Хрящ — гибкая ткань.'),
          T('Where is it? In the moveable joints, like the elbow and the knee. It covers the ends of the bones.', 'Где он? В подвижных суставах, например в локте и колене. Он покрывает концы костей.'),
          T('What is it for? It stops the bones rubbing together.', 'Зачем он? Чтобы кости не тёрлись друг о друга.'),
          T('Answer: “Cartilage is a flexible tissue. It is found in the moveable joints. It covers the ends of the bones and stops them rubbing together.”', 'Ответ: «Хрящ — гибкая ткань. Он находится в подвижных суставах. Он покрывает концы костей и не даёт им тереться друг о друга».'),
        ] },
    ],
    questions: [
      { id: 'sci-sk-1', type: 'choice', write: true, q: T('Choose the correct word: ___ are hard, strong organs. They contain minerals, like calcium.', 'Выбери правильное слово: ___ — твёрдые, прочные органы. В них есть минералы, например кальций.'),
        options: [T('Bones', 'Кости'), T('Muscles', 'Мышцы')], answer: 0,
        explain: T('Bones are hard. Muscles are elastic.', 'Кости твёрдые. Мышцы эластичные.') },
      { id: 'sci-sk-2', type: 'choice', write: true, q: T('Choose the correct word: The bones of the skeleton meet at the ___.', 'Выбери правильное слово: Кости скелета соединяются в ___.'),
        options: [T('limbs', 'конечностях'), T('joints', 'суставах')], answer: 1,
        explain: T('Bones meet at the joints. Limbs are arms and legs.', 'Кости соединяются в суставах (joints). Limbs — это руки и ноги.') },
      { id: 'sci-sk-3', type: 'choice', write: true, q: T('Choose the correct word: In ___ joints, the ends of the bones are covered in cartilage.', 'Выбери правильное слово: В ___ суставах концы костей покрыты хрящом.'),
        options: [T('moveable', 'подвижных'), T('fixed', 'неподвижных')], answer: 0,
        explain: T('Cartilage is in moveable joints, where the bones move and could rub together.', 'Хрящ — в подвижных суставах: там кости двигаются и могли бы тереться.') },
      { id: 'sci-sk-4', type: 'choice', q: T('The ends of the bones are covered in ___. This is a flexible tissue that stops the bones rubbing together.', 'Концы костей покрыты ___. Это гибкая ткань, которая не даёт костям тереться друг о друга.'),
        options: [T('cartilage', 'хрящом'), T('tendon', 'сухожилием'), T('ligament', 'связкой')], answer: 0,
        explain: T('Cartilage is a flexible tissue on the ends of the bones.', 'Хрящ — гибкая ткань на концах костей.') },
      { id: 'sci-sk-5', type: 'choice', q: T('Bones contain minerals, like ___.', 'В костях есть минералы, например ___.'),
        options: [T('calcium', 'кальций'), T('sugar', 'сахар'), T('oxygen', 'кислород')], answer: 0,
        explain: T('Bones contain calcium. That’s why milk is good for your bones.', 'В костях есть кальций. Поэтому молоко полезно для костей.') },
      { id: 'sci-sk-6', type: 'choice', write: false, q: T('What is cartilage?', 'Что такое хрящ (cartilage)?'),
        options: [T('A flexible tissue that covers the ends of the bones in moveable joints.', 'Гибкая ткань, которая покрывает концы костей в подвижных суставах.'),
          T('A band of very strong tissue that attaches muscles to bones.', 'Полоска очень прочной ткани, которая крепит мышцы к костям.'),
          T('A hard bone that protects the brain.', 'Твёрдая кость, которая защищает мозг.'),
          T('A muscle that bends the arm.', 'Мышца, которая сгибает руку.')], answer: 0,
        explain: T('Cartilage is flexible. It stops the bones rubbing together. (The band that attaches muscles to bones is a tendon.)', 'Хрящ гибкий, не даёт костям тереться. (Полоска, крепящая мышцу к кости, — это сухожилие.)') },
      { id: 'sci-sk-7', type: 'choice', write: false, q: T('Where is cartilage found?', 'Где находится хрящ?'),
        options: [T('In the moveable joints, on the ends of the bones.', 'В подвижных суставах, на концах костей.'), T('Inside the muscles.', 'Внутри мышц.'),
          T('In the blood.', 'В крови.'), T('Only in the skull.', 'Только в черепе.')], answer: 0,
        explain: T('Cartilage is in the moveable joints, like the elbow and the knee.', 'Хрящ — в подвижных суставах, например в локте и колене.') },
      { id: 'sci-sk-8', type: 'choice', write: false, q: T('What are ligaments?', 'Что такое связки (ligaments)?'),
        options: [T('Tissues that hold the bones together.', 'Ткани, которые удерживают кости вместе.'), T('The flexible tissue on the ends of the bones.', 'Гибкая ткань на концах костей.'),
          T('The small bones in our fingers.', 'Мелкие кости пальцев.'), T('Muscles in the trunk.', 'Мышцы туловища.')], answer: 0,
        explain: T('Ligaments hold the bones together in the joints.', 'Связки удерживают кости вместе в суставах.') },
      { id: 'sci-sk-9', type: 'sort', q: T('Moveable joint or fixed joint?', 'Подвижный сустав или неподвижное соединение?'),
        groups: [T('moveable', 'подвижный'), T('fixed', 'неподвижный')],
        items: [{ label: 'elbow' }, { label: 'knee' }, { label: 'skull' }, { label: 'shoulder' }, { label: 'fingers' }], answer: [0, 0, 1, 0, 0],
        explain: T('In the elbow, knee, shoulder and fingers the bones move. In the skull the bones do not move.', 'В локте, колене, плече и пальцах кости двигаются. В черепе кости не двигаются.') },
      { id: 'sci-sk-10', type: 'sort', q: T('What types of bones are these?', 'Какого типа эти кости?'),
        groups: [SCI_TYPE.short, SCI_TYPE.flat, SCI_TYPE.long],
        items: [{ label: 'frontal bone' }, { label: 'vertebra' }, { label: 'femur' }, { label: 'humerus' }, { label: 'parietal bone' }, { label: 'tibia' }], answer: [1, 0, 2, 2, 1, 2],
        explain: T('frontal and parietal bones → flat (skull); vertebra → short; femur, humerus, tibia → long (limbs).', 'Лобная и теменная → плоские (череп); позвонок → короткая; бедренная, плечевая, большеберцовая → длинные (конечности).') },
      sciTF('sci-sk-11', 'Bones are living organs: they grow and their cells need nutrients.', 'Кости — живые органы: они растут, а их клеткам нужны питательные вещества.', 1,
        'True: bones are living organs.', 'Верно: кости — живые органы.'),
      sciTF('sci-sk-12', 'In fixed joints, the bones move.', 'В неподвижных соединениях кости двигаются.', 0,
        'False: in fixed joints, like the skull, the bones do not move.', 'Неверно: в неподвижных соединениях, как в черепе, кости не двигаются.'),
      { id: 'sci-sk-13', type: 'choice', keep: true, write: false, q: T('How many bones does our skeleton have?', 'Сколько костей в нашем скелете?'),
        options: [T('about 20', 'около 20'), T('more than 200', 'больше 200'), T('about 600', 'около 600')], answer: 1,
        explain: T('More than 200 bones. (About 600 is the number of muscles!)', 'Больше 200 костей. (Около 600 — это мышцы!)') },
      { id: 'sci-sk-14', type: 'choice', write: true, q: T('The elbow and the knee are ___ joints.', 'Локоть и колено — ___ суставы.'),
        options: [T('moveable', 'подвижные'), T('fixed', 'неподвижные')], answer: 0,
        explain: T('In the elbow and the knee the bones move: moveable joints.', 'В локте и колене кости двигаются: это подвижные суставы.') },
      { id: 'sci-sk-15', type: 'choice', keep: true, write: false, fig: () => sciElbow('letters'),
        q: T('This is the elbow joint. Which letter shows the cartilage?', 'Это локтевой сустав. Какая буква показывает хрящ?'),
        options: [T('A', 'A'), T('B', 'B'), T('C', 'C')], answer: 1,
        explain: T('B is the cartilage: it covers the ends of the bones. A is the bone, C is a ligament.', 'B — хрящ: он покрывает концы костей. A — кость, C — связка.') },
      { id: 'sci-sk-16', type: 'choice', write: false, q: T('Which bones are flat?', 'Какие кости плоские?'),
        options: [T('the bones of the skull', 'кости черепа'), T('the bones in our limbs', 'кости рук и ног'), T('the vertebrae', 'позвонки')], answer: 0,
        explain: T('The skull bones are flat. Limbs have long bones. Vertebrae are short bones.', 'Кости черепа плоские. В конечностях — длинные кости. Позвонки — короткие кости.') },
    ],
    gens: ['sciJointPart', 'sciJointPart', 'sciBoneType', 'sciBoneType'],
  },

  /* ===================================================== 2. NOMBRES DE LOS HUESOS */
  {
    id: 'bones',
    color: '#9c36b5',
    pages: '49',
    title: T('The skeleton: names of bones', 'Скелет: названия костей'),
    icon: sciEmoji('💀'),
    theory: [
      { t: 'p', ...T('Our skeleton has more than 200 bones. They are distributed in three main parts: head, trunk and limbs.', 'В скелете больше 200 костей. Они распределены по трём основным частям: голова, туловище и конечности.') },
      { t: 'fig', fig: () => SCI_SK.draw({ mode: 'all', names: SCI_BONE_NAMES }) },
      { t: 'h', ...T('Head', 'Голова') },
      { t: 'p', ...T('There are bones in our skull and in our face. The skull bones are flat and they protect our brain.', 'Кости есть в черепе и в лице. Кости черепа плоские, они защищают мозг.') },
      { t: 'cards', items: ['frontal', 'parietal', 'temporal', 'jaw'].map(sciBoneCard) },
      { t: 'h', ...T('Trunk', 'Туловище') },
      { t: 'p', ...T('Our backbone is made up of vertebrae that protect our spinal cord.', 'Позвоночник состоит из позвонков, которые защищают спинной мозг.') },
      { t: 'p', ...T('The backbone, ribs and sternum protect our heart and lungs.', 'Позвоночник, рёбра и грудина защищают сердце и лёгкие.') },
      { t: 'cards', items: ['clavicle', 'scapula', 'sternum', 'rib', 'vertebra', 'pelvis'].map(sciBoneCard) },
      { t: 'h', ...T('Limbs', 'Конечности') },
      { t: 'p', ...T('Our arms and legs have long bones, such as the humerus and the femur.', 'В руках и ногах длинные кости, например плечевая и бедренная.') },
      { t: 'p', ...T('There are small bones in our fingers and toes. They are called phalanges.', 'В пальцах рук и ног мелкие кости. Они называются фаланги.') },
      { t: 'cards', items: ['humerus', 'ulna', 'radius', 'carpus', 'metacarpus', 'phalange'].map(sciBoneCard) },
      { t: 'cards', items: ['femur', 'patella', 'tibia', 'fibula', 'tarsus', 'metatarsus'].map(sciBoneCard) },
      { t: 'h', ...T('Don’t mix them up!', 'Не перепутай!') },
      { t: 'tip', ...T('radius — thumb side; ulna — little finger side.', 'radius (лучевая) — со стороны большого пальца; ulna (локтевая) — со стороны мизинца.') },
      { t: 'tip', ...T('tibia — big, on the inside; fibula — thin, on the outside.', 'tibia (большеберцовая) — большая, внутри; fibula (малоберцовая) — тонкая, снаружи.') },
      { t: 'tip', ...T('carpus — hand (wrist); tarsus — foot (ankle). metacarpus — hand; metatarsus — foot.', 'carpus — рука (запястье); tarsus — нога (лодыжка). metacarpus — ладонь; metatarsus — стопа.') },
      { t: 'tip', ...T('clavicle — at the front (collarbone); scapula — at the back (shoulder blade). patella — kneecap; pelvis — hips.', 'clavicle (ключица) — спереди; scapula (лопатка) — сзади. patella — коленная чашечка; pelvis — таз.') },
      { t: 'example', title: T('Learn the bones in order, from top to bottom', 'Учи кости по порядку, сверху вниз'), steps: [
        T('Head: frontal bone → parietal bone → temporal bone → jaw.', 'Голова: лобная → теменная → височная → челюсть.'),
        T('Trunk: clavicle → scapula → sternum → ribs → vertebrae → pelvis.', 'Туловище: ключица → лопатка → грудина → рёбра → позвонки → таз.'),
        T('Arm: humerus → (elbow) → ulna and radius → carpus → metacarpus → phalanges.', 'Рука: плечевая → (локоть) → локтевая и лучевая → запястье → пясть → фаланги.'),
        T('Leg: femur → patella (knee) → tibia and fibula → tarsus → metatarsus → phalanges.', 'Нога: бедренная → надколенник (колено) → большеберцовая и малоберцовая → предплюсна → плюсна → фаланги.'),
      ] },
    ],
    questions: [
      { id: 'sci-bn-1', type: 'sort', q: T('Classify the bones: head, trunk or limbs?', 'Распредели кости: голова, туловище или конечности?'),
        groups: [SCI_REGION.head, SCI_REGION.trunk, SCI_REGION.limbs],
        items: [{ label: 'ulna' }, { label: 'jaw' }, { label: 'rib' }, { label: 'patella' }, { label: 'pelvis' }, { label: 'clavicle' }, { label: 'frontal bone' }, { label: 'fibula' }],
        answer: [2, 0, 1, 2, 1, 1, 0, 2],
        explain: T('Head: jaw, frontal bone. Trunk: rib, pelvis, clavicle. Limbs: ulna, patella, fibula.', 'Голова: челюсть, лобная. Туловище: ребро, таз, ключица. Конечности: локтевая, надколенник, малоберцовая.') },
      { id: 'sci-bn-2', type: 'choice', write: false, q: T('Which bones protect our brain?', 'Какие кости защищают мозг?'),
        options: [T('the skull bones', 'кости черепа'), T('the ribs', 'рёбра'), T('the vertebrae', 'позвонки'), T('the phalanges', 'фаланги')], answer: 0,
        explain: T('The skull bones are flat and they protect our brain.', 'Кости черепа плоские и защищают мозг.') },
      { id: 'sci-bn-3', type: 'choice', q: T('Our backbone is made up of ___ that protect our spinal cord.', 'Позвоночник состоит из ___, которые защищают спинной мозг.'),
        options: [T('vertebrae', 'позвонков'), T('ribs', 'рёбер'), T('phalanges', 'фаланг'), T('ligaments', 'связок')], answer: 0,
        explain: T('The vertebrae make up the backbone.', 'Позвонки образуют позвоночник.') },
      { id: 'sci-bn-4', type: 'choice', write: false, q: T('The backbone, ribs and sternum protect our…', 'Позвоночник, рёбра и грудина защищают…'),
        options: [T('heart and lungs', 'сердце и лёгкие'), T('brain', 'мозг'), T('eyes', 'глаза'), T('feet', 'стопы')], answer: 0,
        explain: T('They protect the heart and lungs.', 'Они защищают сердце и лёгкие.') },
      { id: 'sci-bn-5', type: 'choice', q: T('The small bones in our fingers and toes are called…', 'Мелкие кости пальцев рук и ног называются…'),
        options: [T('phalanges', 'фаланги'), T('vertebrae', 'позвонки'), T('ribs', 'рёбра'), T('carpus', 'запястье')], answer: 0,
        explain: T('Phalanges are in the fingers and toes.', 'Фаланги — в пальцах рук и ног.') },
      { id: 'sci-bn-6', type: 'choice', q: T('The kneecap is called the…', 'Коленная чашечка называется…'),
        options: [T('patella', 'надколенник'), T('pelvis', 'таз'), T('fibula', 'малоберцовая кость'), T('femur', 'бедренная кость')], answer: 0,
        explain: T('patella = kneecap.', 'patella — коленная чашечка.') },
      { id: 'sci-bn-7', type: 'choice', q: T('The long bone in your thigh is the…', 'Длинная кость в бедре — это…'),
        options: [T('femur', 'бедренная кость'), T('humerus', 'плечевая кость'), T('tibia', 'большеберцовая кость'), T('radius', 'лучевая кость')], answer: 0,
        explain: T('The femur is in the thigh. It’s the longest bone in the body.', 'Бедренная кость (femur) — в бедре, самая длинная кость тела.') },
      { id: 'sci-bn-8', type: 'choice', q: T('The long bone in your upper arm is the…', 'Длинная кость в плече (между плечом и локтем) — это…'),
        options: [T('humerus', 'плечевая кость'), T('femur', 'бедренная кость'), T('ulna', 'локтевая кость'), T('fibula', 'малоберцовая кость')], answer: 0,
        explain: T('The humerus goes from the shoulder to the elbow.', 'Плечевая кость (humerus) — от плечевого сустава до локтя.') },
      { id: 'sci-bn-9', type: 'choice', write: false, q: T('There are two long bones in the forearm. Which ones?', 'В предплечье две длинные кости. Какие?'),
        options: [T('ulna and radius', 'локтевая и лучевая'), T('tibia and fibula', 'большеберцовая и малоберцовая'), T('carpus and tarsus', 'запястье и предплюсна'), T('humerus and femur', 'плечевая и бедренная')], answer: 0,
        explain: T('Forearm: ulna and radius. Lower leg: tibia and fibula.', 'Предплечье: ulna и radius. Голень: tibia и fibula.') },
      { id: 'sci-bn-10', type: 'choice', write: false, q: T('There are two long bones in the lower leg. Which ones?', 'В голени две длинные кости. Какие?'),
        options: [T('tibia and fibula', 'большеберцовая и малоберцовая'), T('ulna and radius', 'локтевая и лучевая'), T('femur and patella', 'бедренная и надколенник'), T('metacarpus and metatarsus', 'пясть и плюсна')], answer: 0,
        explain: T('Lower leg: tibia (big) and fibula (thin).', 'Голень: tibia (большая) и fibula (тонкая).') },
      { id: 'sci-bn-11', type: 'choice', q: T('Your shoulder blade is the…', 'Лопатка — это…'),
        options: [T('scapula', 'лопатка'), T('clavicle', 'ключица'), T('sternum', 'грудина'), T('pelvis', 'таз')], answer: 0,
        explain: T('scapula = shoulder blade (back). clavicle = collarbone (front).', 'scapula — лопатка (сзади). clavicle — ключица (спереди).') },
      { id: 'sci-bn-12', type: 'choice', q: T('The bones of your wrist are the…', 'Кости запястья — это…'),
        options: [T('carpus', 'запястье'), T('tarsus', 'предплюсна'), T('metatarsus', 'плюсна'), T('patella', 'надколенник')], answer: 0,
        explain: T('carpus — wrist (hand). tarsus — ankle (foot).', 'carpus — запястье (рука). tarsus — лодыжка (нога).') },
      { id: 'sci-bn-13', type: 'choice', q: T('The bones of your ankle are the…', 'Кости лодыжки — это…'),
        options: [T('tarsus', 'предплюсна'), T('carpus', 'запястье'), T('metacarpus', 'пясть'), T('phalanges', 'фаланги')], answer: 0,
        explain: T('tarsus — ankle (foot). carpus — wrist (hand).', 'tarsus — лодыжка (нога). carpus — запястье (рука).') },
      { id: 'sci-bn-14', type: 'choice', q: T('The flat bone in the middle of your chest is the…', 'Плоская кость посередине груди — это…'),
        options: [T('sternum', 'грудина'), T('scapula', 'лопатка'), T('pelvis', 'таз'), T('jaw', 'челюсть')], answer: 0,
        explain: T('The sternum is in the middle of the chest. The ribs join it.', 'Грудина (sternum) — посередине груди, к ней крепятся рёбра.') },
      { id: 'sci-bn-15', type: 'choice', q: T('The bone you move when you chew is the…', 'Кость, которой ты двигаешь, когда жуёшь, — это…'),
        options: [T('jaw', 'челюсть'), T('temporal bone', 'височная кость'), T('frontal bone', 'лобная кость'), T('clavicle', 'ключица')], answer: 0,
        explain: T('The jaw moves when we chew and speak.', 'Челюсть двигается, когда мы жуём и говорим.') },
      { id: 'sci-bn-16', type: 'choice', fig: () => SCI_SK.draw({ hl: 'frontal', mode: 'q' }), q: T('What’s the name of this bone?', 'Как называется эта кость?'),
        writeQ: T('Write the name of this bone.', 'Напиши название этой кости.'),
        options: [T('frontal bone', 'лобная кость'), T('parietal bone', 'теменная кость'), T('temporal bone', 'височная кость'), T('jaw', 'челюсть')], answer: 0,
        explain: T('It’s the frontal bone: the flat bone of your forehead.', 'Это лобная кость (frontal bone) — плоская кость лба.') },
    ],
    gens: ['sciBonePic', 'sciBonePic', 'sciBonePic', 'sciBoneListen', 'sciBoneWhere', 'sciBoneRegion'],
  },

  /* ===================================================== 3. SISTEMA MUSCULAR */
  {
    id: 'muscular',
    color: '#c92a2a',
    pages: '50',
    title: T('The muscular system', 'Мышечная система'),
    icon: sciEmoji('💪'),
    theory: [
      { t: 'p', ...T('The muscular system is made up of all the muscles in our body. Most of the muscles produce the movements that we make.', 'Мышечная система — это все мышцы тела. Большинство мышц производят наши движения.') },
      { t: 'h', ...T('Muscles', 'Мышцы') },
      { t: 'p', ...T('Muscles are elastic organs. They contract in response to orders they receive from the nervous system.', 'Мышцы — эластичные органы. Они сокращаются по приказам, которые получают от нервной системы.') },
      { t: 'p', ...T('When they stop receiving the order, they return to their original size.', 'Когда приказ перестаёт поступать, они возвращаются к своему размеру.') },
      { t: 'fig', fig: sciSpindle },
      { t: 'p', ...T('The muscles of the muscular system are called skeletal muscles. We have about 600 skeletal muscles.', 'Мышцы мышечной системы называются скелетными. У нас около 600 скелетных мышц.') },
      { t: 'p', ...T('Many muscles are attached to the bones by tendons. Tendons are bands of very strong tissue.', 'Многие мышцы прикреплены к костям сухожилиями. Сухожилия — полоски очень прочной ткани.') },
      { t: 'tip', ...T('Bones are hard. Muscles are elastic. Tendons: muscle → bone. Ligaments: bone → bone.', 'Кости твёрдые. Мышцы эластичные. Сухожилия: мышца → кость. Связки: кость → кость.') },
      { t: 'h', ...T('The four main shapes of skeletal muscles', 'Четыре основные формы скелетных мышц') },
      { t: 'cards', items: [
        { fig: SCI_IC.mLong, term: T('long muscles', 'длинные мышцы'), def: T('They have narrow ends. The part in the middle is wider. Like the muscles in the arms and legs.', 'У них узкие концы, а середина шире. Как мышцы рук и ног.') },
        { fig: SCI_IC.mShort, term: T('short muscles', 'короткие мышцы'), def: T('Such as those in the hands and feet.', 'Например, в кистях и стопах.') },
        { fig: SCI_IC.mCircular, term: T('circular muscles', 'круговые мышцы'), def: T('They are shaped like a ring. For example, the eye and the mouth muscles.', 'Похожи на кольцо. Например, мышцы глаз и рта.') },
        { fig: SCI_IC.mFlat, term: T('flat muscles', 'плоские мышцы'), def: T('They are like a sheet. For example, the muscles of the abdomen.', 'Похожи на лист. Например, мышцы живота.') },
      ] },
      { t: 'example', title: T('Test question: Name the four main shapes of skeletal muscles.', 'Вопрос из теста: Назови четыре основные формы скелетных мышц.'), steps: [
        T('long — arms and legs', 'long (длинные) — руки и ноги'),
        T('short — hands and feet', 'short (короткие) — кисти и стопы'),
        T('circular — eyes and mouth', 'circular (круговые) — глаза и рот'),
        T('flat — abdomen', 'flat (плоские) — живот'),
        T('Answer: long, short, circular and flat.', 'Ответ: long, short, circular and flat.'),
      ] },
      { t: 'example', title: T('Test question: True or false?', 'Вопрос из теста: верно или неверно?'), steps: [
        T('Muscles are rigid organs. → F (they are elastic)', 'Мышцы — жёсткие органы. → F (они эластичные)'),
        T('Muscles can contract or relax. → T', 'Мышцы могут сокращаться и расслабляться. → T'),
        T('The muscles that enable the body to move are called skeletal muscles. → T', 'Мышцы, которые двигают тело, называются скелетными. → T'),
        T('Many muscles are attached to the bones by ligaments. → F (by tendons)', 'Многие мышцы крепятся к костям связками. → F (сухожилиями)'),
        T('Tendons are bands of very elastic tissue. → F (very strong tissue)', 'Сухожилия — полоски очень эластичной ткани. → F (очень прочной)'),
      ] },
    ],
    questions: [
      sciTF('sci-mu-1', 'Muscles are rigid organs.', 'Мышцы — жёсткие органы.', 0, 'False: muscles are elastic organs.', 'Неверно: мышцы — эластичные органы.'),
      sciTF('sci-mu-2', 'Muscles can contract or relax.', 'Мышцы могут сокращаться и расслабляться.', 1, 'True: they contract and relax.', 'Верно: они сокращаются и расслабляются.'),
      sciTF('sci-mu-3', 'The muscles that enable the body to move are called skeletal muscles.', 'Мышцы, которые позволяют телу двигаться, называются скелетными.', 1, 'True: skeletal muscles move the body.', 'Верно: тело двигают скелетные мышцы.'),
      sciTF('sci-mu-4', 'Many muscles are attached to the bones by ligaments.', 'Многие мышцы прикреплены к костям связками.', 0, 'False: by tendons. Ligaments hold bones together.', 'Неверно: сухожилиями (tendons). Связки соединяют кости.'),
      sciTF('sci-mu-5', 'Tendons are bands of very elastic tissue.', 'Сухожилия — полоски очень эластичной ткани.', 0, 'False: tendons are bands of very strong tissue.', 'Неверно: сухожилия — полоски очень прочной ткани.'),
      { id: 'sci-mu-6', type: 'choice', write: false, q: T('Name the four main shapes of skeletal muscles.', 'Назови четыре основные формы скелетных мышц.'),
        options: [T('long, short, circular and flat', 'длинные, короткие, круговые и плоские'), T('long, short, hard and soft', 'длинные, короткие, твёрдые и мягкие'),
          T('big, small, round and square', 'большие, маленькие, круглые и квадратные'), T('flat, long, short and moveable', 'плоские, длинные, короткие и подвижные')], answer: 0,
        explain: T('long, short, circular and flat.', 'long, short, circular, flat — длинные, короткие, круговые, плоские.') },
      { id: 'sci-mu-7', type: 'choice', q: T('The muscles of the eye and the mouth are shaped like a ring. They are ___ muscles.', 'Мышцы глаз и рта похожи на кольцо. Это ___ мышцы.'),
        options: [T('circular', 'круговые'), T('flat', 'плоские'), T('long', 'длинные'), T('short', 'короткие')], answer: 0,
        explain: T('Like a ring → circular.', 'Как кольцо → circular (круговые).') },
      { id: 'sci-mu-8', type: 'choice', q: T('The muscles of the abdomen are like a sheet. They are ___ muscles.', 'Мышцы живота похожи на лист. Это ___ мышцы.'),
        options: [T('flat', 'плоские'), T('circular', 'круговые'), T('long', 'длинные'), T('short', 'короткие')], answer: 0,
        explain: T('Like a sheet → flat.', 'Как лист → flat (плоские).') },
      { id: 'sci-mu-9', type: 'choice', q: T('The muscles in the hands and feet are ___ muscles.', 'Мышцы в кистях и стопах — ___ мышцы.'),
        options: [T('short', 'короткие'), T('long', 'длинные'), T('flat', 'плоские'), T('circular', 'круговые')], answer: 0,
        explain: T('Hands and feet → short muscles.', 'Кисти и стопы → short (короткие).') },
      { id: 'sci-mu-10', type: 'choice', write: true, q: T('Long muscles have narrow ends. The part in the middle is ___.', 'У длинных мышц узкие концы. Середина ___.'),
        options: [T('wider', 'шире'), T('narrower', 'уже')], answer: 0,
        explain: T('Long muscles: narrow ends, wider middle.', 'Длинные мышцы: концы узкие, середина шире.') },
      { id: 'sci-mu-11', type: 'choice', q: T('Many muscles are attached to the bones by ___.', 'Многие мышцы крепятся к костям ___.'),
        options: [T('tendons', 'сухожилиями'), T('ligaments', 'связками'), T('cartilage', 'хрящом'), T('joints', 'суставами')], answer: 0,
        explain: T('Tendons attach muscles to bones.', 'Сухожилия (tendons) крепят мышцы к костям.') },
      { id: 'sci-mu-12', type: 'choice', write: false, q: T('Muscles contract in response to orders from the…', 'Мышцы сокращаются по приказу…'),
        options: [T('nervous system', 'нервной системы'), T('skeleton', 'скелета'), T('stomach', 'желудка'), T('cartilage', 'хряща')], answer: 0,
        explain: T('The nervous system sends the orders.', 'Приказы посылает нервная система.') },
      { id: 'sci-mu-13', type: 'choice', write: false, q: T('What happens when a muscle stops receiving the order?', 'Что происходит, когда мышца перестаёт получать приказ?'),
        options: [T('It relaxes and returns to its original size.', 'Она расслабляется и возвращается к своему размеру.'), T('It contracts more.', 'Она сокращается сильнее.'),
          T('It turns into a bone.', 'Она превращается в кость.'), T('It breaks.', 'Она ломается.')], answer: 0,
        explain: T('Without the order, the muscle relaxes.', 'Без приказа мышца расслабляется.') },
      { id: 'sci-mu-14', type: 'choice', keep: true, write: false, q: T('How many skeletal muscles do we have?', 'Сколько у нас скелетных мышц?'),
        options: [T('about 60', 'около 60'), T('more than 200', 'больше 200'), T('about 600', 'около 600')], answer: 2,
        explain: T('About 600 muscles. (More than 200 is the number of bones.)', 'Около 600 мышц. (Больше 200 — это кости.)') },
      { id: 'sci-mu-15', type: 'sort', q: T('Bone or muscle?', 'Кость или мышца?'),
        groups: [T('bone', 'кость'), T('muscle', 'мышца')],
        items: [{ label: 'hard' }, { label: 'elastic' }, { label: 'contains calcium' }, { label: 'contracts and relaxes' }, { label: 'femur' }, { label: 'biceps' }],
        answer: [0, 1, 0, 1, 0, 1],
        explain: T('Bones: hard, contain calcium (femur). Muscles: elastic, contract and relax (biceps).', 'Кости: твёрдые, с кальцием (femur). Мышцы: эластичные, сокращаются и расслабляются (biceps).') },
      { id: 'sci-mu-16', type: 'sort', q: T('What shape are these muscles?', 'Какой формы эти мышцы?'),
        groups: [SCI_SHAPES.long, SCI_SHAPES.short, SCI_SHAPES.circular, SCI_SHAPES.flat],
        items: [{ label: 'eye muscles' }, { label: 'muscles of the abdomen' }, { label: 'biceps' }, { label: 'muscles of the hand' }, { label: 'mouth muscles' }, { label: 'muscles of the foot' }],
        answer: [2, 3, 0, 1, 2, 1],
        explain: T('Eye and mouth → circular. Abdomen → flat. Biceps → long. Hand and foot → short.', 'Глаза и рот → круговые. Живот → плоские. Бицепс → длинная. Кисть и стопа → короткие.') },
    ],
    gens: ['sciMuscleShape', 'sciMuscleTF', 'sciMuscleTF'],
  },

  /* ===================================================== 4. NOMBRES DE LOS MÚSCULOS */
  {
    id: 'muscles',
    color: '#e8590c',
    pages: '51',
    title: T('Names of muscles', 'Названия мышц'),
    icon: sciEmoji('🏋️'),
    theory: [
      { t: 'p', ...T('We have about 600 skeletal muscles. They are distributed throughout the body in three parts: head, trunk and limbs.', 'У нас около 600 скелетных мышц. Они распределены по телу в трёх частях: голова, туловище и конечности.') },
      { t: 'fig', fig: () => SCI_MU.draw({ view: 'front', mode: 'all', names: SCI_MUSCLE_NAMES }) },
      { t: 'fig', fig: () => SCI_MU.draw({ view: 'back', mode: 'all', names: SCI_MUSCLE_NAMES }) },
      { t: 'h', ...T('Head', 'Голова') },
      { t: 'p', ...T('There are flat and circular muscles in our head. We use them for speaking, chewing and for facial expressions.', 'В голове есть плоские и круговые мышцы. Мы используем их, чтобы говорить, жевать и для мимики.') },
      { t: 'cards', items: ['orbEye', 'orbLips', 'masseter', 'scm'].map(sciMuscleCard) },
      { t: 'h', ...T('Trunk', 'Туловище') },
      { t: 'p', ...T('There are large, flat muscles in our trunk. They support the backbone and help it to bend.', 'В туловище большие плоские мышцы. Они поддерживают позвоночник и помогают ему сгибаться.') },
      { t: 'p', ...T('Our abdominal muscles protect the organs in the abdomen and help us to breathe.', 'Мышцы живота защищают органы брюшной полости и помогают дышать.') },
      { t: 'cards', items: ['pectorals', 'abdominals', 'trapezius', 'dorsal'].map(sciMuscleCard) },
      { t: 'h', ...T('Limbs', 'Конечности') },
      { t: 'p', ...T('There are many long muscles in our limbs. They move our arms and legs, hands and feet.', 'В конечностях много длинных мышц. Они двигают руки и ноги, кисти и стопы.') },
      { t: 'cards', items: ['deltoids', 'biceps', 'triceps', 'gluteus', 'quadriceps', 'bicepsFem', 'tibialis', 'calf'].map(sciMuscleCard) },
      { t: 'h', ...T('Front and back', 'Спереди и сзади') },
      { t: 'tip', ...T('Upper arm: biceps — front, triceps — back.', 'Плечо: biceps — спереди, triceps — сзади.') },
      { t: 'tip', ...T('Thigh: quadriceps — front, biceps femoris — back.', 'Бедро: quadriceps — спереди, biceps femoris — сзади.') },
      { t: 'tip', ...T('Lower leg: tibialis — front, calf muscle — back.', 'Голень: tibialis — спереди, calf muscle (икра) — сзади.') },
      { t: 'example', title: T('Learn the muscles in order, from top to bottom', 'Учи мышцы по порядку, сверху вниз'), steps: [
        T('Front view: orbicular muscles → masseter → sternocleidomastoid → deltoids → pectorals → biceps → abdominals → quadriceps → tibialis.', 'Спереди: круговые → жевательная → грудино-ключично-сосцевидная → дельтовидные → грудные → бицепс → пресс → квадрицепс → большеберцовая.'),
        T('Back view: trapezius → triceps → dorsal → gluteus → biceps femoris → calf muscle.', 'Сзади: трапециевидная → трицепс → широчайшая → ягодичная → двуглавая бедра → икроножная.'),
      ] },
    ],
    questions: [
      { id: 'sci-mn-1', type: 'choice', q: T('Which muscle do you use to chew?', 'Какой мышцей ты жуёшь?'),
        options: [T('masseter', 'жевательная мышца'), T('biceps', 'бицепс'), T('gluteus', 'ягодичная мышца'), T('trapezius', 'трапециевидная мышца')], answer: 0,
        explain: T('The masseter is in the face. We use it to chew.', 'Жевательная мышца (masseter) — на лице, ей жуют.') },
      { id: 'sci-mn-2', type: 'choice', q: T('Which muscles close your eyelids?', 'Какие мышцы закрывают веки?'),
        options: [T('orbicular muscles', 'круговые мышцы'), T('pectorals', 'грудные мышцы'), T('masseter', 'жевательная мышца'), T('tibialis', 'большеберцовая мышца')], answer: 0,
        explain: T('The orbicular muscles are circular, around the eyes and the lips.', 'Круговые мышцы (orbicular) — вокруг глаз и губ.') },
      { id: 'sci-mn-3', type: 'choice', q: T('The muscle at the front of the upper arm is the…', 'Мышца спереди на плече — это…'),
        options: [T('biceps', 'бицепс'), T('triceps', 'трицепс'), T('deltoids', 'дельтовидные'), T('quadriceps', 'квадрицепс')], answer: 0,
        explain: T('biceps — front; triceps — back.', 'biceps — спереди; triceps — сзади.') },
      { id: 'sci-mn-4', type: 'choice', q: T('The muscle at the back of the upper arm is the…', 'Мышца сзади на плече — это…'),
        options: [T('triceps', 'трицепс'), T('biceps', 'бицепс'), T('trapezius', 'трапециевидная'), T('calf muscle', 'икроножная')], answer: 0,
        explain: T('triceps — back; biceps — front.', 'triceps — сзади; biceps — спереди.') },
      { id: 'sci-mn-5', type: 'choice', q: T('The muscle at the front of the thigh is the…', 'Мышца спереди на бедре — это…'),
        options: [T('quadriceps', 'квадрицепс'), T('biceps femoris', 'двуглавая мышца бедра'), T('gluteus', 'ягодичная'), T('tibialis', 'большеберцовая')], answer: 0,
        explain: T('quadriceps — front of the thigh; biceps femoris — back.', 'quadriceps — спереди на бедре; biceps femoris — сзади.') },
      { id: 'sci-mn-6', type: 'choice', q: T('The muscle at the back of the thigh is the…', 'Мышца сзади на бедре — это…'),
        options: [T('biceps femoris', 'двуглавая мышца бедра'), T('quadriceps', 'квадрицепс'), T('triceps', 'трицепс'), T('calf muscle', 'икроножная')], answer: 0,
        explain: T('biceps femoris — back of the thigh.', 'biceps femoris — сзади на бедре.') },
      { id: 'sci-mn-7', type: 'choice', q: T('The muscle at the back of the lower leg is the…', 'Мышца сзади на голени — это…'),
        options: [T('calf muscle', 'икроножная мышца'), T('tibialis', 'большеберцовая'), T('gluteus', 'ягодичная'), T('quadriceps', 'квадрицепс')], answer: 0,
        explain: T('calf muscle — back; tibialis — front.', 'calf muscle (икра) — сзади; tibialis — спереди.') },
      { id: 'sci-mn-8', type: 'choice', q: T('Which muscles protect the organs in the abdomen and help us to breathe?', 'Какие мышцы защищают органы живота и помогают дышать?'),
        options: [T('abdominals', 'мышцы живота'), T('pectorals', 'грудные'), T('deltoids', 'дельтовидные'), T('dorsal', 'широчайшая')], answer: 0,
        explain: T('The abdominals.', 'Мышцы живота (abdominals).') },
      { id: 'sci-mn-9', type: 'choice', q: T('You sit on this muscle. It’s the…', 'На этой мышце ты сидишь. Это…'),
        options: [T('gluteus', 'ягодичная мышца'), T('calf muscle', 'икроножная'), T('dorsal', 'широчайшая'), T('quadriceps', 'квадрицепс')], answer: 0,
        explain: T('The gluteus is in your bottom.', 'Ягодичная мышца (gluteus).') },
      { id: 'sci-mn-10', type: 'choice', write: false, q: T('We use the muscles in our head for…', 'Мышцы головы нам нужны, чтобы…'),
        options: [T('speaking, chewing and facial expressions', 'говорить, жевать и для мимики'), T('walking and running', 'ходить и бегать'),
          T('protecting the heart', 'защищать сердце'), T('holding the bones together', 'удерживать кости вместе')], answer: 0,
        explain: T('Head muscles: speaking, chewing and facial expressions.', 'Мышцы головы: говорить, жевать, мимика.') },
      { id: 'sci-mn-11', type: 'sort', q: T('Do you see this muscle in the front view or in the back view?', 'Эту мышцу видно спереди или сзади?'),
        groups: [T('front view', 'спереди'), T('back view', 'сзади')],
        items: [{ label: 'biceps' }, { label: 'triceps' }, { label: 'quadriceps' }, { label: 'calf muscle' }, { label: 'abdominals' }, { label: 'gluteus' }, { label: 'pectorals' }, { label: 'trapezius' }],
        answer: [0, 1, 0, 1, 0, 1, 0, 1],
        explain: T('Front: biceps, quadriceps, abdominals, pectorals. Back: triceps, calf muscle, gluteus, trapezius.', 'Спереди: бицепс, квадрицепс, пресс, грудные. Сзади: трицепс, икроножная, ягодичная, трапециевидная.') },
      { id: 'sci-mn-12', type: 'sort', q: T('Classify the muscles: head, trunk or limbs?', 'Распредели мышцы: голова, туловище или конечности?'),
        groups: [SCI_REGION.head, SCI_REGION.trunk, SCI_REGION.limbs],
        items: [{ label: 'masseter' }, { label: 'pectorals' }, { label: 'biceps' }, { label: 'abdominals' }, { label: 'quadriceps' }, { label: 'orbicular muscles' }, { label: 'trapezius' }, { label: 'calf muscle' }],
        answer: [0, 1, 2, 1, 2, 0, 1, 2],
        explain: T('Head: masseter, orbicular muscles. Trunk: pectorals, abdominals, trapezius. Limbs: biceps, quadriceps, calf muscle.', 'Голова: жевательная, круговые. Туловище: грудные, пресс, трапециевидная. Конечности: бицепс, квадрицепс, икроножная.') },
      { id: 'sci-mn-13', type: 'choice', write: false, q: T('The large, flat muscles in our trunk support the backbone and help it to…', 'Большие плоские мышцы туловища поддерживают позвоночник и помогают ему…'),
        options: [T('bend', 'сгибаться'), T('grow', 'расти'), T('see', 'видеть'), T('chew', 'жевать')], answer: 0,
        explain: T('They support the backbone and help it to bend.', 'Они поддерживают позвоночник и помогают ему сгибаться.') },
      { id: 'sci-mn-14', type: 'choice', q: T('The muscles on your shoulders are the…', 'Мышцы на плечах — это…'),
        options: [T('deltoids', 'дельтовидные мышцы'), T('pectorals', 'грудные'), T('triceps', 'трицепс'), T('gluteus', 'ягодичная')], answer: 0,
        explain: T('The deltoids are on the shoulders.', 'Дельтовидные мышцы (deltoids) — на плечах.') },
    ],
    gens: ['sciMusclePic', 'sciMusclePic', 'sciMusclePic', 'sciMuscleListen', 'sciMuscleWhere'],
  },

  /* ===================================================== 5. CÓMO FUNCIONAN Y HÁBITOS SALUDABLES */
  {
    id: 'health',
    color: '#2b8a3e',
    pages: '52–55',
    title: T('How they work and how to keep them healthy', 'Как они работают и как их беречь'),
    icon: sciEmoji('🤸'),
    theory: [
      { t: 'h', ...T('How do the skeletal and muscular systems work?', 'Как работают кости и мышцы?') },
      { t: 'p', ...T('The skeletal and muscular systems move the body. Our bones and muscles work together. The muscles receive orders from the nervous system.', 'Скелетная и мышечная системы двигают тело. Кости и мышцы работают вместе. Мышцы получают приказы от нервной системы.') },
      { t: 'p', ...T('The skeleton moves thanks to moveable joints. In the joints, pairs of muscles called antagonists make opposite movements. For example, the biceps and the triceps.', 'Скелет двигается благодаря подвижным суставам. В суставах пары мышц-антагонистов делают противоположные движения. Например, бицепс и трицепс.') },
      { t: 'fig', fig: () => sciArm('both') },
      { t: 'cards', items: [
        { fig: () => sciArm('flex'), term: T('the arm flexes', 'рука сгибается'), def: T('The biceps contracts. The triceps relaxes.', 'Бицепс сокращается. Трицепс расслабляется.') },
        { fig: () => sciArm('extend'), term: T('the arm extends', 'рука разгибается'), def: T('The biceps relaxes. The triceps contracts.', 'Бицепс расслабляется. Трицепс сокращается.') },
      ] },
      { t: 'h', ...T('Voluntary actions', 'Произвольные действия') },
      { t: 'p', ...T('Many of the movements we make are voluntary actions: we are conscious of doing them.', 'Многие движения — произвольные: мы делаем их сознательно.') },
      { t: 'example', title: T('Crossing the street', 'Переходим улицу'), steps: [
        T('A sense organ (the eyes) detects a stimulus (the green light). It sends the information to the brain.', 'Орган чувств (глаза) замечает раздражитель (зелёный свет) и посылает информацию в головной мозг.'),
        T('The brain identifies the stimulus and decides how to act.', 'Мозг распознаёт раздражитель и решает, что делать.'),
        T('The brain sends orders along the nerves to the muscles. The muscles respond by moving the body.', 'Мозг посылает приказы по нервам к мышцам. Мышцы отвечают — тело двигается.'),
      ] },
      { t: 'h', ...T('Reflex actions', 'Рефлексы') },
      { t: 'p', ...T('Reflexes are fast, involuntary actions. Many reflex actions involve the spinal cord, not the brain.', 'Рефлексы — быстрые непроизвольные действия. Во многих рефлексах участвует спинной мозг, а не головной.') },
      { t: 'p', ...T('We are not conscious of the order to carry out a reflex action, but we know when it has happened. Some reflex actions protect us from dangerous situations.', 'Мы не осознаём приказ при рефлексе, но знаем, что он произошёл. Некоторые рефлексы защищают нас от опасности.') },
      { t: 'example', title: T('Touching a hot cup', 'Трогаем горячую чашку'), steps: [
        T('A sense organ (the skin) detects a stimulus (heat). It sends the information along the nerves to the spinal cord.', 'Орган чувств (кожа) замечает раздражитель (жар) и посылает информацию по нервам в спинной мозг.'),
        T('The spinal cord receives the information.', 'Спинной мозг получает информацию.'),
        T('The spinal cord sends an automatic order to the muscles. They respond immediately: you pull your hand away.', 'Спинной мозг посылает мышцам автоматический приказ. Они сразу отвечают — ты отдёргиваешь руку.'),
      ] },
      { t: 'h', ...T('Common injuries', 'Частые травмы') },
      { t: 'cards', items: [
        { fig: sciEmoji('🦴'), term: T('fracture', 'перелом'), def: T('A fracture is a broken bone. It can be broken completely or there can be a small crack.', 'Перелом — сломанная кость: полностью или с небольшой трещиной.') },
        { fig: sciEmoji('🦶'), term: T('sprain', 'растяжение'), def: T('A sprain occurs when one or more ligaments are stretched.', 'Растяжение — когда растянута одна или несколько связок.') },
        { fig: sciEmoji('😣'), term: T('muscle contracture', 'мышечная контрактура'), def: T('A muscle contracture is an involuntary and prolonged contraction of a muscle.', 'Контрактура — непроизвольное и долгое сокращение мышцы.') },
      ] },
      { t: 'h', ...T('Healthy habits', 'Полезные привычки') },
      { t: 'cards', items: [
        { fig: sciEmoji('🤸'), term: T('Do physical exercise', 'Занимайся спортом'), def: T('It strengthens our muscles and ligaments. Do warm-up exercises before sport and stretching exercises when you finish.', 'Укрепляет мышцы и связки. Перед спортом — разминка, после — растяжка.') },
        { fig: sciEmoji('🥛'), term: T('Have a healthy diet', 'Питайся правильно'), def: T('Calcium: dairy products. Phosphorus: grains. Vitamin D: oily fish. Vitamin D helps to absorb calcium.', 'Кальций — молочные продукты. Фосфор — зерновые. Витамин D — жирная рыба. Витамин D помогает усваивать кальций.') },
        { fig: sciEmoji('☀️'), term: T('Spend time outdoors', 'Бывай на улице'), def: T('Sunlight helps our body to produce vitamin D. Sunbathe in moderation and protect your skin.', 'Солнечный свет помогает телу вырабатывать витамин D. Загорай в меру и защищай кожу.') },
        { fig: sciEmoji('🪑'), term: T('Have good posture', 'Держи осанку'), def: T('Sit with your back straight and your feet on the floor. Wear both shoulder straps. Bend your knees to lift a box.', 'Сиди с прямой спиной, ноги на полу. Носи рюкзак на двух лямках. Поднимая коробку, сгибай колени.') },
      ] },
    ],
    questions: [
      { id: 'sci-hw-1', type: 'choice', write: true, q: T('When the arm flexes (bends), the biceps ___.', 'Когда рука сгибается, бицепс ___.'),
        options: [T('contracts', 'сокращается'), T('relaxes', 'расслабляется')], answer: 0, fig: () => sciArm('flex'),
        explain: T('Flex: the biceps contracts and the triceps relaxes.', 'Сгибание: бицепс сокращается, трицепс расслабляется.') },
      { id: 'sci-hw-2', type: 'choice', write: true, q: T('When the arm extends, the triceps ___.', 'Когда рука разгибается, трицепс ___.'),
        options: [T('relaxes', 'расслабляется'), T('contracts', 'сокращается')], answer: 1,
        explain: T('Extend: the triceps contracts and the biceps relaxes.', 'Разгибание: трицепс сокращается, бицепс расслабляется.') },
      { id: 'sci-hw-3', type: 'choice', q: T('Pairs of muscles that make opposite movements are called…', 'Пары мышц, которые делают противоположные движения, называются…'),
        options: [T('antagonists', 'антагонисты'), T('tendons', 'сухожилия'), T('ligaments', 'связки'), T('reflexes', 'рефлексы')], answer: 0,
        explain: T('Antagonists, like the biceps and the triceps.', 'Антагонисты — как бицепс и трицепс.') },
      { id: 'sci-hw-4', type: 'sort', q: T('Voluntary or reflex action?', 'Произвольное действие или рефлекс?'),
        groups: [T('voluntary', 'произвольное'), T('reflex', 'рефлекс')],
        items: [{ label: 'running' }, { label: 'blinking in bright light' }, { label: 'holding your breath under water' }, { label: 'pulling your hand away from a cactus' }, { label: 'clapping your hands' }],
        answer: [0, 1, 0, 1, 0],
        explain: T('Voluntary (the brain decides): running, holding your breath, clapping. Reflex (fast, involuntary): blinking in bright light, pulling your hand away from a cactus.', 'Произвольные (решает мозг): бег, задержать дыхание, хлопать. Рефлексы (быстро, непроизвольно): моргнуть от света, отдёрнуть руку от кактуса.') },
      { id: 'sci-hw-5', type: 'choice', write: false, q: T('Many reflex actions involve the ___, not the brain.', 'Во многих рефлексах участвует ___, а не головной мозг.'),
        options: [T('spinal cord', 'спинной мозг'), T('stomach', 'желудок'), T('heart', 'сердце')], answer: 0,
        explain: T('Reflexes: the spinal cord sends the order.', 'Рефлексы: приказ посылает спинной мозг.') },
      { id: 'sci-hw-6', type: 'choice', q: T('A broken bone is a…', 'Сломанная кость — это…'),
        options: [T('fracture', 'перелом'), T('sprain', 'растяжение'), T('contracture', 'контрактура')], answer: 0,
        explain: T('A fracture is a broken bone.', 'Перелом (fracture) — сломанная кость.') },
      { id: 'sci-hw-7', type: 'choice', q: T('A sprain occurs when one or more ___ are stretched.', 'Растяжение — когда растянута одна или несколько ___.'),
        options: [T('ligaments', 'связок'), T('bones', 'костей'), T('teeth', 'зубов')], answer: 0,
        explain: T('Sprain → ligaments are stretched.', 'Растяжение → растянуты связки.') },
      { id: 'sci-hw-8', type: 'choice', q: T('An involuntary and prolonged contraction of a muscle is a…', 'Непроизвольное и долгое сокращение мышцы — это…'),
        options: [T('muscle contracture', 'мышечная контрактура'), T('fracture', 'перелом'), T('sprain', 'растяжение')], answer: 0,
        explain: T('It’s a muscle contracture.', 'Это мышечная контрактура.') },
      { id: 'sci-hw-9', type: 'choice', write: false, q: T('Which food contains a lot of calcium?', 'В какой еде много кальция?'),
        options: [T('🥛 dairy products', '🥛 молочные продукты'), T('🍬 sweets', '🍬 сладости'), T('🥤 fizzy drinks', '🥤 газировка'), T('🍟 chips', '🍟 картошка фри')], answer: 0,
        explain: T('Dairy products (milk, yoghurt, cheese) contain calcium.', 'В молочных продуктах (молоко, йогурт, сыр) есть кальций.') },
      { id: 'sci-hw-10', type: 'choice', q: T('Vitamin D helps our body to absorb…', 'Витамин D помогает телу усваивать…'),
        options: [T('calcium', 'кальций'), T('sugar', 'сахар'), T('water', 'воду')], answer: 0,
        explain: T('Vitamin D helps to absorb calcium.', 'Витамин D помогает усваивать кальций.') },
      { id: 'sci-hw-11', type: 'choice', q: T('Sunlight helps our body to produce…', 'Солнечный свет помогает телу вырабатывать…'),
        options: [T('vitamin D', 'витамин D'), T('calcium', 'кальций'), T('phosphorus', 'фосфор')], answer: 0,
        explain: T('Sunlight → vitamin D. That’s why we need to spend time outdoors.', 'Солнце → витамин D. Поэтому нужно бывать на улице.') },
      { id: 'sci-hw-12', type: 'choice', write: false, q: T('How do you carry a school bag correctly?', 'Как правильно носить рюкзак?'),
        options: [T('Wear both shoulder straps.', 'На обеих лямках.'), T('Carry it on one shoulder.', 'На одном плече.'), T('Carry it in one hand.', 'В одной руке.')], answer: 0,
        explain: T('Wear both shoulder straps.', 'Носи рюкзак на обеих лямках.') },
      { id: 'sci-hw-13', type: 'choice', write: false, q: T('How do you lift a heavy box correctly?', 'Как правильно поднимать тяжёлую коробку?'),
        options: [T('Bend your knees.', 'Согнуть колени.'), T('Bend your back.', 'Согнуть спину.'), T('Keep your legs straight.', 'Держать ноги прямыми.')], answer: 0,
        explain: T('Bend your knees and keep your back straight.', 'Сгибай колени, а спину держи прямо.') },
      { id: 'sci-hw-14', type: 'choice', write: false, q: T('How do you sit correctly?', 'Как правильно сидеть?'),
        options: [T('Keep your back straight. Your feet must touch the floor.', 'Спина прямая, ноги касаются пола.'), T('Bend over the table.', 'Наклониться над столом.'), T('Sit on one leg.', 'Сидеть на одной ноге.')], answer: 0,
        explain: T('Good posture: back straight, feet on the floor.', 'Хорошая осанка: спина прямая, ноги на полу.') },
      { id: 'sci-hw-15', type: 'choice', write: false, q: T('To avoid injuries, we do ___ exercises before sport and ___ exercises when we finish.', 'Чтобы не травмироваться, перед спортом делаем ___, а после — ___.'),
        options: [T('warm-up … stretching', 'разминку … растяжку'), T('stretching … warm-up', 'растяжку … разминку')], answer: 0,
        explain: T('Warm-up before, stretching after.', 'Разминка — до, растяжка — после.') },
      { id: 'sci-hw-16', type: 'choice', write: false, q: T('A healthy diet includes phosphorus, such as…', 'Здоровое питание включает фосфор, например…'),
        options: [T('🌾 grains', '🌾 зерновые'), T('🍬 sweets', '🍬 сладости'), T('🥤 fizzy drinks', '🥤 газировка')], answer: 0,
        explain: T('Calcium: dairy products. Phosphorus: grains. Vitamin D: oily fish.', 'Кальций — молочные. Фосфор — зерновые. Витамин D — жирная рыба.') },
    ],
    gens: ['sciActionKind', 'sciActionKind'],
  },
];

UNITS.sci3 = {
  id: 'sci3', subject: 'science', lang: 'en',
  storeKey: 'sci3-v1',
  kicker: T('Unit 3', 'Раздел 3'),
  title: T('We protect our bones and muscles', 'Бережём кости и мышцы'),
  voice: 'en-GB',
  accents: [],
  filler: ['the', 'a', 'an'],
  simCounts: [5, 5, 3, 4, 3],
  topics: SCI3_TOPICS,
};
