/* Dibujos geométricos en SVG. Todo se genera aquí: no hay imágenes externas. */
'use strict';

const Fig = (() => {
  const W = 260, H = 200, PAD = 34;
  const r2 = n => Math.round(n * 10) / 10;
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;
  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
  const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
  const mul = (a, k) => ({ x: a.x * k, y: a.y * k });
  const len = a => Math.hypot(a.x, a.y);
  const unit = a => mul(a, 1 / (len(a) || 1));
  const dist = (a, b) => len(sub(a, b));

  function svg(inner, w = W, h = H, cls = '') {
    return `<svg class="fig ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
  }

  /* Escala puntos (coordenadas matemáticas, y hacia arriba) al lienzo. */
  function fit(pts, w = W, h = H, pad = PAD) {
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const s = Math.min((w - 2 * pad) / ((maxX - minX) || 1), (h - 2 * pad) / ((maxY - minY) || 1));
    const ox = (w - (maxX - minX) * s) / 2, oy = (h - (maxY - minY) * s) / 2;
    return pts.map(p => ({ x: ox + (p.x - minX) * s, y: h - (oy + (p.y - minY) * s) }));
  }

  function angleAt(P, Q, R) { // ángulo interior en P (grados)
    const u = unit(sub(Q, P)), v = unit(sub(R, P));
    return deg(Math.acos(Math.max(-1, Math.min(1, u.x * v.x + u.y * v.y))));
  }

  function angleMark(P, Q, R, label, opts = {}) {
    const u = unit(sub(Q, P)), v = unit(sub(R, P));
    const a = angleAt(P, Q, R);
    const r = opts.r || 16;
    let out = '';
    if (Math.abs(a - 90) < 0.6) {
      const p1 = add(P, mul(u, 12)), p2 = add(add(P, mul(u, 12)), mul(v, 12)), p3 = add(P, mul(v, 12));
      out += `<path d="M${r2(p1.x)} ${r2(p1.y)} L${r2(p2.x)} ${r2(p2.y)} L${r2(p3.x)} ${r2(p3.y)}" class="mk"/>`;
    } else {
      const s = add(P, mul(u, r)), e = add(P, mul(v, r));
      const cross = u.x * v.y - u.y * v.x;
      out += `<path d="M${r2(s.x)} ${r2(s.y)} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${r2(e.x)} ${r2(e.y)}" class="mk arc"/>`;
    }
    if (label) {
      const b = unit(add(u, v));
      const L = add(P, mul(b, r + (a < 40 ? 22 : 14)));
      out += `<text x="${r2(L.x)}" y="${r2(L.y + 4)}" class="lbl sm" text-anchor="middle">${label}</text>`;
    }
    return out;
  }

  function ticks(A, B, n) {
    if (!n) return '';
    const d = unit(sub(B, A)), nrm = { x: -d.y, y: d.x }, M = mul(add(A, B), .5);
    let out = '';
    for (let i = 0; i < n; i++) {
      const c = add(M, mul(d, (i - (n - 1) / 2) * 5));
      const p = add(c, mul(nrm, 6)), q = add(c, mul(nrm, -6));
      out += `<line x1="${r2(p.x)}" y1="${r2(p.y)}" x2="${r2(q.x)}" y2="${r2(q.y)}" class="tick"/>`;
    }
    return out;
  }

  function chevrons(A, B, n, dir) { // flechitas de lados paralelos
    const d = unit(dir), nrm = { x: -d.y, y: d.x };
    const C = add(A, mul(sub(B, A), .3));
    let out = '';
    for (let i = 0; i < n; i++) {
      const tip = add(C, mul(d, i * 6 + 4));
      const a = add(add(tip, mul(d, -6)), mul(nrm, 5)), b = add(add(tip, mul(d, -6)), mul(nrm, -5));
      out += `<path d="M${r2(a.x)} ${r2(a.y)} L${r2(tip.x)} ${r2(tip.y)} L${r2(b.x)} ${r2(b.y)}" class="chev"/>`;
    }
    return out;
  }

  /**
   * Polígono con marcas automáticas.
   * opts: angles (true | array de textos | false), sides (array de textos), ticks, parallel,
   *       right (marcar ángulos rectos), names (letras de vértices), w, h, fill
   */
  function polygon(mathPts, opts = {}) {
    const w = opts.w || W, h = opts.h || H;
    const P = fit(mathPts, w, h, opts.pad || PAD);
    const n = P.length;
    const cen = mul(P.reduce((s, p) => add(s, p), { x: 0, y: 0 }), 1 / n);
    let out = `<polygon points="${P.map(p => `${r2(p.x)},${r2(p.y)}`).join(' ')}" class="shape" ${opts.fill ? `style="fill:${opts.fill}"` : ''}/>`;
    // lados iguales
    if (opts.ticks !== false) {
      const L = P.map((p, i) => dist(p, P[(i + 1) % n]));
      const groups = [];
      L.forEach((l, i) => {
        const g = groups.find(g => Math.abs(g.l - l) / l < 0.015);
        if (g) g.idx.push(i); else groups.push({ l, idx: [i] });
      });
      let k = 0;
      groups.filter(g => g.idx.length > 1).forEach(g => { k++; g.idx.forEach(i => { out += ticks(P[i], P[(i + 1) % n], k); }); });
    }
    // lados paralelos (cuadriláteros)
    if (opts.parallel && n === 4) {
      let k = 0;
      [0, 1].forEach(i => {
        const d1 = sub(P[i + 1], P[i]), d2 = sub(P[(i + 3) % 4], P[i + 2]);
        const cr = (d1.x * d2.y - d1.y * d2.x) / (len(d1) * len(d2));
        if (Math.abs(cr) < 0.01) {
          k++;
          out += chevrons(P[i], P[i + 1], k, d1) + chevrons(P[(i + 3) % 4], P[i + 2], k, d1);
        }
      });
    }
    // ángulos
    for (let i = 0; i < n; i++) {
      const prev = P[(i + n - 1) % n], next = P[(i + 1) % n];
      const a = angleAt(P[i], prev, next);
      let label = null;
      if (Array.isArray(opts.angles)) label = opts.angles[i];
      else if (opts.angles === true) label = Math.round(a) + '°';
      const isRight = Math.abs(a - 90) < 0.6;
      if (label || (isRight && opts.right !== false)) out += angleMark(P[i], prev, next, isRight && opts.angles === true ? null : label);
    }
    // textos de lados
    if (opts.sides) {
      opts.sides.forEach((t, i) => {
        if (!t) return;
        const A = P[i], B = P[(i + 1) % n], M = mul(add(A, B), .5);
        const d = unit(sub(B, A));
        let nrm = { x: -d.y, y: d.x };
        if ((M.x + nrm.x - cen.x) ** 2 + (M.y + nrm.y - cen.y) ** 2 < (M.x - cen.x) ** 2 + (M.y - cen.y) ** 2) nrm = mul(nrm, -1);
        const T = add(M, mul(nrm, 15));
        out += `<text x="${r2(T.x)}" y="${r2(T.y + 4)}" class="lbl sm" text-anchor="middle">${t}</text>`;
      });
    }
    if (opts.names) {
      opts.names.forEach((t, i) => {
        const d = unit(sub(P[i], cen));
        const T = add(P[i], mul(d, 13));
        out += `<text x="${r2(T.x)}" y="${r2(T.y + 5)}" class="lbl" text-anchor="middle">${t}</text>`;
      });
    }
    if (opts.extra) out += opts.extra(P);
    return svg(out, w, h);
  }

  /* Triángulo a partir de dos ángulos (en A y en B). */
  function triAnglesPts(A, B) {
    const C = 180 - A - B;
    const b = Math.sin(rad(B)) / Math.sin(rad(C)); // AC con AB = 1
    return [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: b * Math.cos(rad(A)), y: b * Math.sin(rad(A)) }];
  }
  /* Triángulo a partir de sus tres lados: AB = c, BC = a, CA = b. */
  function triSidesPts(c, a, b) {
    const x = (b * b + c * c - a * a) / (2 * c);
    return [{ x: 0, y: 0 }, { x: c, y: 0 }, { x, y: Math.sqrt(Math.max(0, b * b - x * x)) }];
  }
  function triAngles(A, B, opts = {}) { return polygon(triAnglesPts(A, B), { angles: true, ...opts }); }
  function triSides(c, a, b, opts = {}) {
    return polygon(triSidesPts(c, a, b), { angles: false, sides: [c + ' cm', a + ' cm', b + ' cm'], ...opts });
  }

  /* Cuadriláteros tipo. */
  const quadPts = {
    cuadrado: (s = 3) => [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: s, y: s }, { x: 0, y: s }],
    rectangulo: (w = 5, h = 2.6) => [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }],
    rombo: (s = 3, a = 60) => [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: s + s * Math.cos(rad(a)), y: s * Math.sin(rad(a)) }, { x: s * Math.cos(rad(a)), y: s * Math.sin(rad(a)) }],
    romboide: (w = 4.5, h = 2.2, k = 1.4) => [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w + k, y: h }, { x: k, y: h }],
    trapecio: (b = 5, t = 2.6, h = 2.4, off = 1.2) => [{ x: 0, y: 0 }, { x: b, y: 0 }, { x: off + t, y: h }, { x: off, y: h }],
    trapezoide: (v = 0) => [[{ x: 0, y: 0 }, { x: 4.6, y: 0.5 }, { x: 3.7, y: 3 }, { x: 0.9, y: 2.1 }],
      [{ x: 0, y: 0.6 }, { x: 3.8, y: 0 }, { x: 4.4, y: 2.8 }, { x: 1.4, y: 2.2 }],
      [{ x: 0, y: 0 }, { x: 3.6, y: 0.2 }, { x: 4.6, y: 3 }, { x: 1.2, y: 2.2 }]][v % 3],
  };
  function quad(type, args = [], opts = {}) {
    return polygon(quadPts[type](...args), { parallel: true, ...opts });
  }

  function rotatePts(pts, a) {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a));
    return pts.map(p => ({ x: p.x * c - p.y * s, y: p.x * s + p.y * c }));
  }

  /* ---------- Circunferencia ---------- */
  const CX = 130, CY = 100, R = 72;
  const onC = (a, r = R) => ({ x: CX + r * Math.cos(rad(a)), y: CY - r * Math.sin(rad(a)) });
  function circleBase(filled) {
    return `<circle cx="${CX}" cy="${CY}" r="${R}" class="${filled ? 'shape' : 'line-c'}"/>`;
  }
  function dot(p, cls = 'dot') { return `<circle cx="${r2(p.x)}" cy="${r2(p.y)}" r="4" class="${cls}"/>`; }
  function seg(a, b, cls = 'hl') { return `<line x1="${r2(a.x)}" y1="${r2(a.y)}" x2="${r2(b.x)}" y2="${r2(b.y)}" class="${cls}"/>`; }

  /** kind: centro | radio | diametro | cuerda | arco | circunferencia | circulo */
  function circleElement(kind, a = 30) {
    let out = '';
    if (kind === 'circulo') return svg(circleBase(true) + dot({ x: CX, y: CY }, 'dot dim'));
    out += circleBase(false);
    if (kind === 'circunferencia') return svg(`<circle cx="${CX}" cy="${CY}" r="${R}" class="hl-c"/>` + dot({ x: CX, y: CY }, 'dot dim'));
    out += dot({ x: CX, y: CY }, kind === 'centro' ? 'dot hl-dot' : 'dot dim');
    if (kind === 'radio') out += seg({ x: CX, y: CY }, onC(a)) + dot(onC(a), 'dot hl-dot');
    if (kind === 'diametro') out += seg(onC(a), onC(a + 180)) + dot(onC(a), 'dot hl-dot') + dot(onC(a + 180), 'dot hl-dot');
    if (kind === 'cuerda') out += seg(onC(a), onC(a + 110)) + dot(onC(a), 'dot hl-dot') + dot(onC(a + 110), 'dot hl-dot');
    if (kind === 'arco') {
      const s = onC(a), e = onC(a + 80);
      out += `<path d="M${r2(s.x)} ${r2(s.y)} A${R} ${R} 0 0 0 ${r2(e.x)} ${r2(e.y)}" class="hl arc-hl"/>` + dot(s, 'dot hl-dot') + dot(e, 'dot hl-dot');
    }
    return svg(out);
  }

  function circleLabeled(kind, text, a = 20) {
    let out = circleBase(false) + dot({ x: CX, y: CY });
    if (kind === 'radio') {
      const p = onC(a);
      out += seg({ x: CX, y: CY }, p) + dot(p, 'dot hl-dot');
      const m = { x: (CX + p.x) / 2, y: (CY + p.y) / 2 - 10 };
      out += `<text x="${r2(m.x)}" y="${r2(m.y)}" class="lbl hl-t" text-anchor="middle">${text}</text>`;
    } else {
      out += seg(onC(180), onC(0)) + dot(onC(180), 'dot hl-dot') + dot(onC(0), 'dot hl-dot');
      out += `<text x="${CX}" y="${CY - 10}" class="lbl hl-t" text-anchor="middle">${text}</text>`;
    }
    return svg(out);
  }

  function circleAllElements() {
    const c = { x: CX, y: CY };
    let out = circleBase(true);
    const s = onC(115), e = onC(165);
    out += `<path d="M${r2(s.x)} ${r2(s.y)} A${R} ${R} 0 0 1 ${r2(e.x)} ${r2(e.y)}" class="e-arco"/>`;
    out += seg(c, onC(35), 'e-radio') + seg(onC(210), onC(330), 'e-cuerda') + seg(onC(100), onC(280), 'e-diam');
    out += dot(c);
    const t = (p, txt, cls) => `<text x="${r2(p.x)}" y="${r2(p.y)}" class="lbl sm ${cls}" text-anchor="middle">${txt}</text>`;
    out += t(onC(52, 48), 'radio', 't-radio') + t(onC(265, 88), 'cuerda', 't-cuerda') + t({ x: CX + 40, y: CY + 30 }, 'diámetro', 't-diam');
    out += t(onC(142, 88), 'arco', 't-arco') + t({ x: CX - 30, y: CY + 4 }, 'centro', '');
    return svg(out);
  }

  /* Recta respecto a una circunferencia. rel: exterior | tangente | secante */
  function lineCircle(rel, a = 25, opts = {}) {
    const r = opts.r || 58;
    const d = rel === 'exterior' ? r * 1.38 : rel === 'tangente' ? r : r * 0.42;
    const nx = Math.cos(rad(a)), ny = -Math.sin(rad(a));
    const F = { x: CX + nx * d, y: CY + ny * d }, T = { x: -ny, y: nx };
    const p = add(F, mul(T, 140)), q = add(F, mul(T, -140));
    let out = `<defs><clipPath id="cl${opts.id || ''}"><rect x="4" y="4" width="252" height="192"/></clipPath></defs>`;
    out += `<circle cx="${CX}" cy="${CY}" r="${r}" class="line-c"/>` + dot({ x: CX, y: CY }, 'dot dim');
    out += `<g clip-path="url(#cl${opts.id || ''})">${seg(p, q, 'hl')}</g>`;
    if (rel === 'tangente') out += dot(F, 'dot hl-dot');
    if (rel === 'secante') {
      const hh = Math.sqrt(r * r - d * d);
      out += dot(add(F, mul(T, hh)), 'dot hl-dot') + dot(add(F, mul(T, -hh)), 'dot hl-dot');
    }
    return svg(out);
  }

  /* Dos circunferencias (A y B) y una recta. */
  function twoCirclesLine() {
    let out = '';
    // recta horizontal y = 68: tangente a A (su punto más alto) y secante a B
    out += `<circle cx="80" cy="118" r="50" class="line-c c-a"/><text x="80" y="192" class="lbl" text-anchor="middle">A</text>`;
    out += `<circle cx="190" cy="86" r="44" class="line-c c-b"/><text x="190" y="152" class="lbl" text-anchor="middle">B</text>`;
    out += seg({ x: 6, y: 68 }, { x: 254, y: 68 }, 'hl');
    return svg(out);
  }

  function squareInscribed(side = '4 cm') {
    let out = `<rect x="60" y="30" width="140" height="140" class="shape" style="fill:var(--fill-2)"/>`;
    out += `<circle cx="130" cy="100" r="70" class="line-c" style="fill:var(--bg-card)"/>` + dot({ x: 130, y: 100 });
    out += `<text x="130" y="22" class="lbl sm" text-anchor="middle">${side}</text>`;
    return svg(out);
  }

  /* ---------- Cuadrícula ---------- */
  /**
   * grid({cols, rows, shapes:[{cells:[[x,y]], cls}], axis:{v:x} | {h:y}, arrow:{from:[x,y], to:[x,y]}, cell, marks:[{x,y,cls}]})
   * x, y en cuadritos, (0,0) arriba a la izquierda.
   */
  function grid(o) {
    const c = o.cell || 18, w = o.cols * c, h = o.rows * c, pad = 6;
    let out = `<g transform="translate(${pad},${pad})">`;
    for (let i = 0; i <= o.cols; i++) out += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="${h}" class="gl"/>`;
    for (let j = 0; j <= o.rows; j++) out += `<line x1="0" y1="${j * c}" x2="${w}" y2="${j * c}" class="gl"/>`;
    (o.shapes || []).forEach(s => {
      s.cells.forEach(([x, y]) => { out += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" class="cell ${s.cls || ''}"/>`; });
    });
    if (o.axis) {
      if (o.axis.v != null) out += `<line x1="${o.axis.v * c}" y1="-4" x2="${o.axis.v * c}" y2="${h + 4}" class="axis"/>`;
      if (o.axis.h != null) out += `<line x1="-4" y1="${o.axis.h * c}" x2="${w + 4}" y2="${o.axis.h * c}" class="axis"/>`;
    }
    (o.marks || []).forEach(m => { out += `<circle cx="${(m.x + .5) * c}" cy="${(m.y + .5) * c}" r="${c * .28}" class="${m.cls || 'pt'}"/>`; });
    if (o.arrow) {
      const [x1, y1] = o.arrow.from, [x2, y2] = o.arrow.to;
      out += `<line x1="${x1 * c}" y1="${y1 * c}" x2="${x2 * c}" y2="${y2 * c}" class="arrow" marker-end="url(#ah)"/>`;
    }
    out += '</g>';
    const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ah"/></marker></defs>`;
    return svg(defs + out, w + 2 * pad, h + 2 * pad, 'grid-fig');
  }

  /* Figura con sus ejes de simetría dibujados. */
  function withAxes(kind) {
    const axisLine = (a, b) => `<line x1="${r2(a.x)}" y1="${r2(a.y)}" x2="${r2(b.x)}" y2="${r2(b.y)}" class="axis"/>`;
    const through = (C, ang, L = 92) => axisLine({ x: C.x + L * Math.cos(rad(ang)), y: C.y - L * Math.sin(rad(ang)) }, { x: C.x - L * Math.cos(rad(ang)), y: C.y + L * Math.sin(rad(ang)) });
    const C = { x: 130, y: 100 };
    if (kind === 'circulo') {
      let out = `<circle cx="130" cy="100" r="62" class="shape"/>`;
      for (let a = 0; a < 180; a += 30) out += through(C, a, 80);
      return svg(out);
    }
    const map = {
      cuadrado: { pts: regular(4, 45), axes: [0, 45, 90, 135] },
      rectangulo: { pts: quadPts.rectangulo(5, 2.8), axes: [0, 90] },
      rombo: { pts: rotatePts(quadPts.rombo(3, 60), -30), axes: [0, 90] },
      equilatero: { pts: regular(3, 90), axes: [90, 210, 330] },
      isosceles: { pts: [{ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 1.5, y: 3.4 }], axes: [90] },
      hexagono: { pts: regular(6, 0), axes: [0, 30, 60, 90, 120, 150] },
      pentagono: { pts: regular(5, 90), axes: [90, 126, 162, 18, 54] },
      octogono: { pts: regular(8, 22.5), axes: [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5] },
      escaleno: { pts: triSidesPts(5, 3.4, 2.6), axes: [] },
      romboide: { pts: quadPts.romboide(), axes: [] },
    }[kind];
    return polygon(map.pts, {
      angles: false, right: false, ticks: false,
      extra: P => {
        const cen = mul(P.reduce((s, p) => add(s, p), { x: 0, y: 0 }), 1 / P.length);
        const c = kind === 'isosceles' ? { x: (P[0].x + P[1].x) / 2, y: (P[0].y + P[2].y) / 2 } : cen;
        return map.axes.map(a => through(c, a)).join('');
      },
    });
  }

  function regular(n, start = 90) {
    return Array.from({ length: n }, (_, i) => ({ x: Math.cos(rad(start + 360 * i / n)), y: Math.sin(rad(start + 360 * i / n)) }));
  }

  function plain(kind) { // figura sin ejes (para preguntar cuántos tiene)
    const m = {
      cuadrado: () => polygon(regular(4, 45), { ticks: true }),
      rectangulo: () => polygon(quadPts.rectangulo(5, 2.8), {}),
      rombo: () => polygon(rotatePts(quadPts.rombo(3, 60), -30), {}),
      equilatero: () => polygon(regular(3, 90), {}),
      isosceles: () => polygon([{ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 1.5, y: 3.4 }], {}),
      hexagono: () => polygon(regular(6, 0), {}),
      pentagono: () => polygon(regular(5, 90), {}),
      octogono: () => polygon(regular(8, 22.5), {}),
      escaleno: () => polygon(triSidesPts(5, 3.4, 2.6), {}),
      romboide: () => polygon(quadPts.romboide(), { ticks: false }),
    };
    return m[kind]();
  }

  function letter(ch) {
    return svg(`<text x="130" y="150" class="big-letter" text-anchor="middle">${ch}</text>`);
  }

  return { svg, polygon, triAngles, triSides, triAnglesPts, triSidesPts, quad, quadPts, rotatePts, regular,
    circleElement, circleLabeled, circleAllElements, lineCircle, twoCirclesLine, squareInscribed,
    grid, withAxes, plain, letter };
})();
