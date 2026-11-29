/* Generadores de preguntas: cada llamada crea una variante nueva. */
'use strict';

const Rnd = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  id: () => Math.random().toString(36).slice(2, 8),
};

/* ---------- utilidades para piezas en cuadrícula ---------- */
const Cells = {
  key: c => c[0] + ',' + c[1],
  norm(cells) {
    const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1]));
    return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  },
  sig(cells) { return Cells.norm(cells).map(Cells.key).join(';'); },
  bounds(cells) {
    const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]);
    return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
  },
  /* pieza conectada al azar de n cuadritos dentro de una caja size×size */
  random(n = 5, size = 4) {
    const set = new Map();
    const start = [Rnd.int(0, size - 1), Rnd.int(0, size - 1)];
    set.set(Cells.key(start), start);
    while (set.size < n) {
      const [x, y] = Rnd.pick([...set.values()]);
      const [dx, dy] = Rnd.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      const c = [x + dx, y + dy];
      if (c[0] < 0 || c[1] < 0 || c[0] >= size || c[1] >= size) continue;
      set.set(Cells.key(c), c);
    }
    return Cells.norm([...set.values()]);
  },
  flipX: cells => { const b = Cells.bounds(cells); return cells.map(([x, y]) => [b.minX + b.maxX - x, y]); },
  flipY: cells => { const b = Cells.bounds(cells); return cells.map(([x, y]) => [x, b.minY + b.maxY - y]); },
  rot: cells => Cells.norm(cells.map(([x, y]) => [y, -x])),
  move: (cells, dx, dy) => cells.map(([x, y]) => [x + dx, y + dy]),
  /* pieza sin simetrías (para que espejo, giro y traslación se distingan) */
  asymmetric(n = 5) {
    for (;;) {
      const c = Cells.random(n, 4);
      const s = Cells.sig(c);
      if (s !== Cells.sig(Cells.flipX(c)) && s !== Cells.sig(Cells.flipY(c)) && s !== Cells.sig(Cells.rot(c)) &&
          Cells.sig(Cells.flipX(c)) !== Cells.sig(Cells.rot(c)) && s !== Cells.sig(Cells.flipY(Cells.flipX(c)))) return c;
    }
  },
};

const DIRS = {
  derecha: { dx: 1, dy: 0, es: 'hacia la derecha', ru: 'вправо' },
  izquierda: { dx: -1, dy: 0, es: 'hacia la izquierda', ru: 'влево' },
  abajo: { dx: 0, dy: 1, es: 'hacia abajo', ru: 'вниз' },
  arriba: { dx: 0, dy: -1, es: 'hacia arriba', ru: 'вверх' },
};
const cuadritos = n => T(n === 1 ? '1 cuadrito' : n + ' cuadritos', n === 1 ? '1 клеточку' : n + (n < 5 ? ' клеточки' : ' клеточек'));

/* traslación aleatoria dentro de una cuadrícula 14×9 */
function randomTranslation() {
  const cols = 14, rows = 9;
  const piece = Cells.asymmetric(Rnd.pick([4, 5]));
  const b = Cells.bounds(piece), w = b.maxX + 1, h = b.maxY + 1;
  const dirName = Rnd.pick(Object.keys(DIRS)), d = DIRS[dirName];
  const maxN = d.dx ? cols - w - 1 : rows - h - 1;
  const n = Rnd.int(Math.min(3, maxN), maxN);
  const ox = d.dx > 0 ? Rnd.int(0, cols - w - n) : d.dx < 0 ? Rnd.int(n, cols - w) : Rnd.int(0, cols - w);
  const oy = d.dy > 0 ? Rnd.int(0, rows - h - n) : d.dy < 0 ? Rnd.int(n, rows - h) : Rnd.int(0, rows - h);
  const a = Cells.move(piece, ox, oy), z = Cells.move(a, d.dx * n, d.dy * n);
  const fig = Fig.grid({ cols, rows, cell: 20, shapes: [{ cells: a, cls: 'c1' }, { cells: z, cls: 'c2' }],
    marks: [{ x: a[0][0], y: a[0][1], cls: 'pt' }, { x: z[0][0], y: z[0][1], cls: 'pt' }] });
  return { fig, n, dirName, d };
}

const GEN = {
  /* ---------- triángulos ---------- */
  triAngles() {
    const type = Rnd.pick(['acut', 'rect', 'obt']);
    let ang;
    if (type === 'acut') {
      for (;;) { const A = Rnd.int(50, 80), B = Rnd.int(50, 80), C = 180 - A - B; if (C > 40 && C < 88) { ang = [A, B, C]; break; } }
    } else if (type === 'rect') {
      const a = Rnd.int(25, 65); ang = [90, a, 90 - a];
    } else {
      const o = Rnd.int(100, 130), a = Rnd.int(20, 180 - o - 20); ang = [o, a, 180 - o - a];
    }
    // colocar el ángulo especial en un vértice al azar
    const rot = Rnd.int(0, 2); ang = [ang[rot], ang[(rot + 1) % 3], ang[(rot + 2) % 3]];
    const ans = { acut: 0, rect: 1, obt: 2 }[type];
    const big = Math.max(...ang);
    const explain = [
      T(`Los tres ángulos (${ang.join('°, ')}°) son menores de 90°: es acutángulo.`, `Все три угла (${ang.join('°, ')}°) меньше 90°: это остроугольный треугольник.`),
      T('Tiene un ángulo recto (90°): es rectángulo.', 'У него есть прямой угол (90°): это прямоугольный треугольник.'),
      T(`Tiene un ángulo de ${big}°, mayor de 90°: es obtusángulo.`, `У него есть угол ${big}°, больше 90°: это тупоугольный треугольник.`),
    ][ans];
    return { type: 'choice', q: T('¿Cómo es este triángulo según sus ángulos?', 'Какой это треугольник по углам?'),
      fig: Fig.triAngles(ang[0], ang[1]), options: [N.acutangulo, N.rectanguloT, N.obtusangulo], answer: ans, explain };
  },

  triSides() {
    const type = Rnd.pick(['equi', 'iso', 'esc']);
    let s;
    if (type === 'equi') { const a = Rnd.int(3, 9); s = [a, a, a]; }
    else if (type === 'iso') {
      for (;;) { const a = Rnd.int(3, 9), b = Rnd.int(2, 2 * a - 1); if (b !== a && b <= 12) { s = [b, a, a]; break; } }
    } else {
      for (;;) {
        const x = [Rnd.int(3, 11), Rnd.int(3, 11), Rnd.int(3, 11)].sort((p, q) => q - p);
        if (x[0] !== x[1] && x[1] !== x[2] && x[0] < x[1] + x[2]) { s = x; break; }
      }
    }
    const ans = { equi: 0, iso: 1, esc: 2 }[type];
    const showFig = Math.random() < 0.55;
    const order = Rnd.shuffle(s);
    const txt = `${order[0]} cm, ${order[1]} cm y ${order[2]} cm`, txtRu = `${order[0]} см, ${order[1]} см и ${order[2]} см`;
    const explain = [
      T('Los 3 lados son iguales: es equilátero.', 'Все 3 стороны равны: это равносторонний треугольник.'),
      T('Tiene 2 lados iguales: es isósceles.', 'Две стороны равны: это равнобедренный треугольник.'),
      T('Los 3 lados son distintos: es escaleno.', 'Все 3 стороны разные: это разносторонний треугольник.'),
    ][ans];
    return {
      type: 'choice',
      q: showFig ? T('¿Cómo es este triángulo según sus lados?', 'Какой это треугольник по сторонам?')
        : T(`Los lados de un triángulo miden ${txt}. ¿Cómo es según sus lados?`, `Стороны треугольника ${txtRu}. Какой он по сторонам?`),
      fig: showFig ? Fig.triSides(s[0], s[1], s[2]) : null,
      options: [N.equilatero, N.isosceles, N.escaleno], answer: ans, explain,
    };
  },

  /* ---------- cuadriláteros ---------- */
  quadFamily() {
    const fam = Rnd.pick(['para', 'trap', 'trapz']);
    let fig;
    if (fam === 'para') {
      const k = Rnd.pick(['cuadrado', 'rectangulo', 'rombo', 'romboide']);
      fig = GEN._para(k).fig;
    } else if (fam === 'trap') {
      const b = Rnd.int(45, 60) / 10, t = Rnd.int(18, 32) / 10, h = Rnd.int(20, 28) / 10;
      const off = Rnd.pick([0, (b - t) / 2, Rnd.int(3, 15) / 10, b - t]);
      fig = Fig.polygon(Fig.rotatePts(Fig.quadPts.trapecio(b, t, h, off), Rnd.pick([0, 0, 90, 180])), { parallel: true });
    } else {
      fig = Fig.quad('trapezoide', [Rnd.int(0, 2)]);
    }
    const ans = { para: 0, trap: 1, trapz: 2 }[fam];
    const explain = [
      T('Tiene 2 pares de lados paralelos: es un paralelogramo.', 'У него 2 пары параллельных сторон: это параллелограмм.'),
      T('Tiene solo 1 par de lados paralelos: es un trapecio.', 'У него только 1 пара параллельных сторон: это трапеция.'),
      T('No tiene lados paralelos: es un trapezoide.', 'У него нет параллельных сторон: это трапезоид.'),
    ][ans];
    return { type: 'choice', q: T('¿Qué tipo de cuadrilátero es?', 'Какой это вид четырёхугольника?'),
      fig, options: [N.paralelogramo, N.trapecio, N.trapezoide], answer: ans, explain };
  },

  _para(k) {
    let pts;
    if (k === 'cuadrado') pts = Fig.quadPts.cuadrado(3);
    if (k === 'rectangulo') pts = Fig.quadPts.rectangulo(Rnd.int(45, 56) / 10, Rnd.int(20, 30) / 10);
    if (k === 'rombo') pts = Fig.quadPts.rombo(3, Rnd.int(48, 68));
    if (k === 'romboide') pts = Fig.quadPts.romboide(Rnd.int(40, 50) / 10, Rnd.int(18, 24) / 10, Rnd.int(10, 16) / 10);
    pts = Fig.rotatePts(pts, Rnd.pick([0, 0, 0, 20, -25, 90]));
    return { fig: Fig.polygon(pts, { parallel: true }) };
  },

  paraType() {
    const k = Rnd.pick(['cuadrado', 'rectangulo', 'rombo', 'romboide']);
    const ans = ['cuadrado', 'rectangulo', 'rombo', 'romboide'].indexOf(k);
    const explain = [
      T('Tiene 4 ángulos rectos y 4 lados iguales: es un cuadrado.', 'У него 4 прямых угла и 4 равные стороны: это квадрат.'),
      T('Tiene 4 ángulos rectos y los lados iguales dos a dos: es un rectángulo.', 'У него 4 прямых угла, а стороны попарно равны: это прямоугольник.'),
      T('No tiene ángulos rectos y sus 4 lados son iguales: es un rombo.', 'Прямых углов нет, все 4 стороны равны: это ромб.'),
      T('No tiene ángulos rectos y sus lados son iguales dos a dos: es un romboide.', 'Прямых углов нет, стороны попарно равны: это ромбоид.'),
    ][ans];
    return { type: 'choice', q: T('¿Qué paralelogramo es?', 'Какой это параллелограмм?'),
      fig: GEN._para(k).fig, options: [N.cuadrado, N.rectangulo, N.rombo, N.romboide], answer: ans, explain };
  },

  /* ---------- circunferencia ---------- */
  radDiam() {
    const r = Rnd.int(2, 15);
    if (Math.random() < 0.5) {
      return { type: 'number', unit: 'cm', answer: 2 * r,
        q: T(`El radio de una circunferencia mide ${r} cm. ¿Cuánto mide su diámetro?`, `Радиус окружности ${r} см. Чему равен её диаметр?`),
        fig: Fig.circleLabeled('radio', r + ' cm', Rnd.int(10, 60)),
        explain: T(`El diámetro es el doble del radio: ${r} × 2 = ${2 * r} cm.`, `Диаметр в два раза больше радиуса: ${r} × 2 = ${2 * r} см.`) };
    }
    return { type: 'number', unit: 'cm', answer: r,
      q: T(`El diámetro de una circunferencia mide ${2 * r} cm. ¿Cuánto mide su radio?`, `Диаметр окружности ${2 * r} см. Чему равен её радиус?`),
      fig: Fig.circleLabeled('diametro', 2 * r + ' cm'),
      explain: T(`El radio es la mitad del diámetro: ${2 * r} : 2 = ${r} cm.`, `Радиус — половина диаметра: ${2 * r} : 2 = ${r} см.`) };
  },

  circElem() {
    const kinds = ['centro', 'radio', 'diametro', 'cuerda', 'arco'];
    const k = Rnd.pick(kinds);
    const opts = Rnd.shuffle(kinds.filter(x => x !== k)).slice(0, 3).concat(k);
    const explain = {
      centro: T('Es el punto que está a la misma distancia de todos los puntos de la circunferencia: el centro.', 'Это точка на одинаковом расстоянии от всех точек окружности: центр.'),
      radio: T('Une el centro con un punto de la circunferencia: es un radio.', 'Соединяет центр с точкой окружности: это радиус.'),
      diametro: T('Une dos puntos de la circunferencia pasando por el centro: es un diámetro.', 'Соединяет две точки окружности через центр: это диаметр.'),
      cuerda: T('Une dos puntos de la circunferencia sin pasar por el centro: es una cuerda.', 'Соединяет две точки окружности, не проходя через центр: это хорда.'),
      arco: T('Es una parte de la circunferencia entre dos puntos: es un arco.', 'Это часть окружности между двумя точками: это дуга.'),
    }[k];
    return { type: 'choice', q: T('¿Qué elemento está marcado en rojo?', 'Какой элемент отмечен красным?'),
      fig: Fig.circleElement(k, Rnd.int(0, 359)), options: opts.map(x => N[x]), answer: 3, explain };
  },

  /* ---------- posiciones ---------- */
  lineCirc() {
    const rels = ['exterior', 'tangente', 'secante'];
    const rel = Rnd.pick(rels), ans = rels.indexOf(rel);
    const explain = [
      T('La recta no toca la circunferencia: 0 puntos en común. Es exterior.', 'Прямая не касается окружности: 0 общих точек. Она внешняя.'),
      T('La recta toca la circunferencia en 1 solo punto. Es tangente.', 'Прямая касается окружности в 1 точке. Это касательная.'),
      T('La recta corta la circunferencia en 2 puntos. Es secante.', 'Прямая пересекает окружность в 2 точках. Это секущая.'),
    ][ans];
    return { type: 'choice', q: T('¿Cómo es la recta roja respecto a la circunferencia?', 'Как расположена красная прямая относительно окружности?'),
      fig: Fig.lineCircle(rel, Rnd.int(0, 359), { id: Rnd.id() }), options: [N.exterior, N.tangente, N.secante], answer: ans, explain };
  },

  lineCircCount() {
    const rels = ['exterior', 'tangente', 'secante'];
    const n = Rnd.int(0, 2);
    const name = [T('exterior', 'внешняя'), T('tangente', 'касательная'), T('secante', 'секущая')][n];
    return { type: 'number', answer: n,
      q: T('¿Cuántos puntos en común tienen la recta roja y la circunferencia?', 'Сколько общих точек у красной прямой и окружности?'),
      fig: Fig.lineCircle(rels[n], Rnd.int(0, 359), { id: Rnd.id() }),
      explain: T(`Tienen ${n} puntos en común: la recta es ${name.es}.`, `У них ${n} общ${n === 1 ? 'ая точка' : n === 0 ? 'их точек' : 'ие точки'}: прямая ${name.ru}.`) };
  },

  /* ---------- simetrías ---------- */
  axesCount() {
    const data = {
      cuadrado: [4, T('un cuadrado', 'квадрата')], rectangulo: [2, T('un rectángulo', 'прямоугольника')],
      rombo: [2, T('un rombo', 'ромба')], equilatero: [3, T('un triángulo equilátero', 'равностороннего треугольника')],
      isosceles: [1, T('un triángulo isósceles', 'равнобедренного треугольника')], escaleno: [0, T('un triángulo escaleno', 'разностороннего треугольника')],
      hexagono: [6, T('un hexágono regular', 'правильного шестиугольника')], pentagono: [5, T('un pentágono regular', 'правильного пятиугольника')],
      octogono: [8, T('un octógono regular', 'правильного восьмиугольника')], romboide: [0, T('un romboide', 'ромбоида')],
    };
    const k = Rnd.pick(Object.keys(data)), [n, name] = data[k];
    const extra = ['hexagono', 'pentagono', 'octogono'].includes(k)
      ? T(' Un polígono regular tiene tantos ejes como lados.', ' У правильного многоугольника столько осей, сколько сторон.') : T('', '');
    return { type: 'number', answer: n,
      q: T(`¿Cuántos ejes de simetría tiene ${name.es}?`, `Сколько осей симметрии у ${name.ru}?`),
      fig: Fig.plain(k),
      explainFig: Fig.withAxes(k),
      explain: T(`Tiene ${n} eje${n === 1 ? '' : 's'} de simetría.${extra.es}`, `Осей симметрии: ${n}.${extra.ru}`) };
  },

  symPick() {
    const cols = 10, rows = 6, axis = 5;
    const piece = Cells.asymmetric(5);
    const b = Cells.bounds(piece);
    const ox = Rnd.int(Math.max(0, axis - 2 - b.maxX), axis - 1 - b.maxX), oy = Rnd.int(0, rows - 1 - b.maxY);
    const a = Cells.move(piece, ox, oy);
    const mirror = a.map(([x, y]) => [2 * axis - 1 - x, y]);
    const mb = Cells.bounds(mirror), ab = Cells.bounds(a);
    const shifted = Cells.move(a, mb.minX - ab.minX, 0);
    const upside = Cells.flipY(mirror);
    const g = cells => Fig.grid({ cols, rows, cell: 16, axis: { v: axis }, shapes: [{ cells: a, cls: 'c1 faint' }, { cells, cls: 'c2' }] });
    const cands = Rnd.shuffle([{ c: mirror, ok: true }, { c: shifted }, { c: upside }]);
    return { type: 'choice', q: T('¿Cuál es la figura simétrica de la naranja respecto del eje rojo?', 'Какая фигура симметрична оранжевой относительно красной оси?'),
      fig: Fig.grid({ cols, rows, cell: 22, axis: { v: axis }, shapes: [{ cells: a, cls: 'c1' }] }),
      options: cands.map(x => ({ fig: () => g(x.c) })), answer: cands.findIndex(x => x.ok), keep: true,
      explain: T('La figura simétrica queda al revés, como en un espejo: cada cuadrito está a la misma distancia del eje, pero al otro lado.', 'Симметричная фигура получается зеркальной: каждая клеточка на том же расстоянии от оси, но с другой стороны.') };
  },

  /* ---------- traslaciones ---------- */
  transCount() {
    const t = randomTranslation();
    return { type: 'number', answer: t.n,
      q: T(`La figura azul es la trasladada de la naranja ${t.d.es}. ¿Cuántos cuadritos se ha trasladado?`, `Синяя фигура получена переносом оранжевой ${t.d.ru}. На сколько клеточек её перенесли?`),
      fig: t.fig,
      explain: T(`Cuenta los cuadritos desde el punto de la figura naranja hasta el mismo punto de la azul: ${t.n}.`, `Посчитай клеточки от точки на оранжевой фигуре до такой же точки на синей: ${t.n}.`) };
  },

  transDir() {
    const t = randomTranslation();
    const label = (n, dn) => { const c = cuadritos(n); return T(`${c.es} ${DIRS[dn].es}`, `На ${c.ru} ${DIRS[dn].ru}`); };
    const others = Object.keys(DIRS).filter(x => x !== t.dirName);
    const wrongN = t.n > 1 ? t.n - 1 : t.n + 1;
    const opts = [label(t.n, t.dirName), label(t.n, Rnd.pick(others)), label(wrongN, t.dirName), label(t.n + 1, t.dirName)];
    const order = Rnd.shuffle([0, 1, 2, 3]);
    const correct = opts[0];
    return { type: 'choice', q: T('¿Qué traslación se ha aplicado a la figura naranja para obtener la azul?', 'Какой перенос применили к оранжевой фигуре, чтобы получить синюю?'),
      fig: t.fig, options: order.map(i => opts[i]), answer: order.indexOf(0), keep: true,
      explain: T(`Fíjate en un punto y cuenta: se ha movido ${correct.es.toLowerCase()}.`, `Выбери точку и посчитай: фигуру перенесли ${correct.ru.toLowerCase()}.`) };
  },

  transPick() {
    const piece = Cells.asymmetric(5);
    const place = c => Cells.move(Cells.norm(c), 1, 1);
    const g = c => Fig.grid({ cols: 6, rows: 6, cell: 16, shapes: [{ cells: place(c), cls: 'c2' }] });
    const cands = Rnd.shuffle([{ c: piece, ok: true }, { c: Cells.flipX(piece) }, { c: Cells.rot(piece) }]);
    return { type: 'choice', q: T('¿Qué figura se ha obtenido trasladando la figura naranja?', 'Какая фигура получена параллельным переносом оранжевой?'),
      fig: Fig.grid({ cols: 6, rows: 6, cell: 22, shapes: [{ cells: place(piece), cls: 'c1' }] }),
      options: cands.map(x => ({ fig: () => g(x.c) })), answer: cands.findIndex(x => x.ok), keep: true,
      explain: T('En una traslación la figura no gira ni se da la vuelta: queda exactamente igual, solo en otro sitio.', 'При переносе фигура не поворачивается и не переворачивается: остаётся точно такой же, только в другом месте.') };
  },
};
