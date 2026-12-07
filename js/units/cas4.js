/* Castellano · Unidad 4 «Mundo animal» (libro, pág. 60–75).
   Cada texto es T(castellano, ruso). En el tema de los hiatos, el modo Escribe
   exige las tildes exactas (strictAccents). */
'use strict';

const casIcon = e => () => `<span class="emoji-ic">${e}</span>`;
const CN = {
  imp: T('¿Por qué es tan importante?', 'Почему он так важен?'),
  cur: T('Algunas curiosidades', 'Некоторые любопытные факты'),
  ver: T('Verdadero', 'Верно'),
  fal: T('Falso', 'Неверно'),
  hecho: T('Hecho', 'Факт'),
  opinion: T('Opinión', 'Мнение'),
  hiato: T('Tiene hiato', 'Есть зияние (hiato)'),
  dipt: T('Tiene diptongo', 'Есть дифтонг'),
  det: T('Determinante', 'Определитель (determinante)'),
  nuc: T('Núcleo', 'Ядро (núcleo)'),
  comp: T('Complemento', 'Дополнение (complemento)'),
};

/* ---------- Tildes: variantes mal escritas de una palabra ---------- */
const CAS_ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú' };
const casPlain = w => w.replace(/[áéíóúÁÉÍÓÚ]/g, c => 'aeiouAEIOU'['áéíóúÁÉÍÓÚ'.indexOf(c)]);
function casWrong(w) { // dos formas incorrectas: sin tilde y con la tilde en otra vocal
  const p = casPlain(w), out = new Set();
  [...p].forEach((ch, i) => {
    if (CAS_ACUTE[ch]) { const v = p.slice(0, i) + CAS_ACUTE[ch] + p.slice(i + 1); if (v !== w) out.add(v); }
  });
  const moved = Rnd.shuffle([...out]);
  return p !== w ? [p, moved[0]] : moved.slice(0, 2);
}
const casSpellOpts = w => [T(w, w), ...casWrong(w).map(x => T(x, x))];

/* ---------- Imágenes ---------- */
const casTr = t => (typeof tr === 'function' ? tr(t) : t.es); // tr() es de app.js (no existe en tools/check.js)

/* Fotos de Wikimedia Commons con licencia libre (créditos completos en img/cas4/CREDITOS.md):
   clave → [pie de foto T, autor y licencia] */
const CAS_PHOTO = {
  olfatear: [T('Un perro olisquea a otro perro.', 'Собака обнюхивает другую собаку.'), 'Slyronit, CC BY-SA 4.0'],
  policia: [T('Un perro policía olfatea una bolsa.', 'Полицейская собака обнюхивает сумку.'), 'Bjwhite66212, CC BY-SA 4.0'],
  rescate: [T('Darcy, un perro de rescate, con un bombero.', 'Дарси, собака-спасатель, с пожарным.'), 'DFID, CC BY 2.0'],
  nariz: [T('La trufa: la nariz de un perro.', '«Трюфель»: нос собаки.'), 'Pittigrilli, CC BY-SA 4.0'],
  'trufa-hongo': [T('La trufa, un hongo: se parece a la nariz del perro.', 'Трюфель — гриб: он похож на нос собаки.'), 'Poppy, CC BY-SA 3.0'],
  galgo: [T('Galgo: hocico largo.', 'Галго (борзая): длинная морда.'), 'Joselodos, CC0'],
  carlino: [T('Carlino: hocico corto.', 'Мопс: короткая морда.'), 'existentist, CC BY 2.0'],
  ballena: [T('Una ballena jorobada. Las ballenas son mamíferos.', 'Горбатый кит. Киты — млекопитающие.'), 'NPS / Kaitlin Thoreson, dominio público'],
  donana: [T('Las marismas de Doñana, con aves.', 'Болота Доньяны с птицами.'), 'Dvazquezq, CC BY-SA 3.0 es'],
  eloisa: [T('Un pájaro come semillas en el alféizar de una ventana.', 'Птица ест семечки на подоконнике.'), 'Vitalii Shmorgun, CC BY 3.0'],
  ardilla: [T('Una adorable ardilla de campo.', 'Милая полевая белка.'), 'Peter Trimming, CC BY 2.0'],
  chihuahua: [T('Una perrita chihuahua tomando el sol.', 'Собачка чихуахуа греется на солнце.'), 'JackyM59, CC BY-SA 4.0'],
};
const casPhoto = (...keys) => () => `<div class="photos">${keys.map(k => {
  const [cap, credit] = CAS_PHOTO[k];
  return `<figure class="photo"><img src="img/cas4/${k}.jpg" alt="${cap.es}" loading="lazy"><figcaption>${casTr(cap)}<small>Foto: ${credit} · Wikimedia Commons</small></figcaption></figure>`;
}).join('')}</div>`;

/* Sílabas en cajitas; las vocales, en color: hiato = vocales en cajas distintas, diptongo = en la misma */
const casSylWord = w => `<span class="syl-w">${w.split('-').map(s => `<span class="syl">${s.replace(/[aeiouáéíóúü]/gi, v => `<b>${v}</b>`)}</span>`).join('')}</span>`;
const casSylFig = rows => `<div class="syl-fig">${rows.map(([label, words]) =>
  `<div class="syl-row"><div class="syl-tag">${casTr(label)}</div><div class="syl-ws">${words.map(casSylWord).join('')}</div></div>`).join('')}</div>`;

/* Sintagma nominal en colores: [[palabra, 'd'|'n'|'c'], …] */
const casSNFig = parts => `<div class="sn-fig">${parts.map(([w, r]) =>
  `<span class="sn-p sn-${r}"><span class="sn-w">${w}</span><span class="sn-r">${casTr({ d: CN.det, n: CN.nuc, c: CN.comp }[r])}</span></span>`).join('')}</div>`;

/* Pasos con dibujos (orden de un cuento, etc.): [[emoji, T], …] */
const casStepsFig = steps => `<div class="steps-fig">${steps.map(([e, t], i) =>
  `${i ? '<span class="st-arr">→</span>' : ''}<div class="st"><span class="st-e">${e}</span>${casTr(t)}</div>`).join('')}</div>`;
const CAS_CUENTO = [
  ['🏰', T('1. Lugar y época', '1. Место и время')],
  ['🐷', T('2. Personajes', '2. Герои')],
  ['🐺', T('3. Problema', '3. Проблема')],
  ['🧱', T('4. Solución y final', '4. Решение и концовка')],
];

/* Cifras del texto «La trufa canina» */
const casCifrasFig = () => `<div class="info-fig">
  <div class="info"><div class="info-n">👃 × 10 000</div>${casTr(T('El olfato es unas diez mil veces más sensible que el gusto 👅.', 'Обоняние примерно в 10 000 раз чувствительнее вкуса 👅.'))}</div>
  <div class="info"><div class="info-n">1 000 000+</div>${casTr(T('Puede distinguir más de un millón de olores.', 'Различает больше миллиона запахов.'))}</div></div>`;

/* Las cavidades de la nariz son independientes: por un lado entra el aire y por el otro, los olores */
const casCavidadesSvg = () => `<svg class="fig" viewBox="0 10 300 190" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M78 74 Q150 22 222 74 Q244 122 196 146 Q150 164 104 146 Q56 122 78 74 Z" fill="#343a40"/>
  <path d="M150 112 V150" stroke="#1f2430" stroke-width="4" stroke-linecap="round"/>
  <path d="M104 104 Q116 92 136 102 Q140 116 126 124 Q108 126 104 104 Z" fill="#000"/>
  <path d="M196 104 Q184 92 164 102 Q160 116 174 124 Q192 126 196 104 Z" fill="#000"/>
  <path d="M30 190 L104 132" stroke="#1c7ed6" stroke-width="6" stroke-linecap="round"/><path d="M90 130 L106 130 L102 146" fill="none" stroke="#1c7ed6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 190 Q250 176 262 164 Q274 152 250 142 Q228 134 200 132" fill="none" stroke="#f76707" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/>
  <text x="6" y="180" font-size="34">🫁</text><text x="256" y="196" font-size="30">🍖</text>
</svg>`;
const casCavidadesFig = () => `<div class="cav-fig">${casCavidadesSvg()}${casTr(T('Por un lado respira 🫁 y por el otro huele 🍖: las dos cavidades de la nariz son independientes.', 'Одной стороной собака дышит 🫁, а другой нюхает 🍖: две полости носа независимы.'))}</div>`;

/* ---------- Datos ---------- */

/* Tema 1: afirmaciones sobre «La trufa canina» [es, ru, ¿verdadera?] */
const CAS_TRUFA_VF = [
  ['El olfato es el sentido más desarrollado de los perros.', 'Обоняние — самое развитое чувство у собак.', 1],
  ['Los perros huelen los alimentos antes de comérselos.', 'Собаки нюхают еду, прежде чем её съесть.', 1],
  ['Es el sabor, y no el olor, lo que hace que una comida les guste a los perros.', 'Именно вкус, а не запах, делает еду для собак приятной.', 0],
  ['La nariz de los perros puede distinguir más de un millón de olores.', 'Нос собаки различает больше миллиона запахов.', 1],
  ['Los perros ayudan a la policía y a los bomberos en emergencias.', 'Собаки помогают полиции и пожарным в чрезвычайных ситуациях.', 1],
  ['Todas las narices de los perros son iguales.', 'Все собачьи носы одинаковые.', 0],
  ['Los perros pueden respirar por un lado de la nariz y oler por el otro.', 'Собаки могут дышать одной стороной носа, а нюхать другой.', 1],
  ['Las personas también podemos respirar por un lado y oler por el otro.', 'Люди тоже могут дышать одной стороной носа, а нюхать другой.', 0],
  ['La nariz de un perro nunca cambia de color.', 'Нос собаки никогда не меняет цвет.', 0],
  ['El sol sin protección puede cambiar el color de la nariz de un perro.', 'Солнце без защиты может изменить цвет носа собаки.', 1],
  ['Las razas con el hocico corto tienen más células olfativas que las de hocico largo.', 'У пород с короткой мордой больше обонятельных клеток, чем у длинномордых.', 0],
  ['La «trufa» es el nombre con el que se denomina a la nariz del perro.', '«Трюфель» — так называют нос собаки.', 1],
  ['Algunos perros han conseguido regresar a sus hogares desde muy lejos.', 'Некоторые собаки смогли вернуться домой издалека.', 1],
  ['El olfato de los perros es diez veces más sensible que su gusto.', 'Обоняние собак в десять раз чувствительнее их вкуса.', 0],
];

/* Tema 1: vocabulario [palabra, ruso, definición es, definición ru, dibujo] */
const CAS_TRUFA_VOC = [
  ['rastreadores', 'ищейки', 'Que siguen un rastro o un olor para encontrar algo.', 'Те, кто идёт по следу или запаху, чтобы что-то найти.', '🐕‍🦺'],
  ['extraviadas', 'потерявшиеся', 'Que se han perdido.', 'Те, кто потерялся.', '🧭'],
  ['apetecible', 'аппетитный', 'Que da ganas de comerlo o de tenerlo.', 'Такой, что хочется съесть или получить.', '🍖'],
  ['olisquear', 'обнюхивать', 'Oler algo poco a poco y con cuidado.', 'Нюхать что-то понемногу и внимательно.', '👃'],
  ['olfatear', 'нюхать, принюхиваться', 'Aplicar el olfato para buscar u oler algo.', 'Использовать нюх, чтобы что-то искать или чуять.', '🔎'],
  ['trufa', 'трюфель (нос собаки)', 'Nombre con el que se denomina a la nariz del perro.', 'Так называют нос собаки.', '🐶'],
  ['hocico', 'морда', 'Parte de la cara de algunos animales donde están la boca y la nariz.', 'Часть головы животного, где находятся рот и нос.', '🐕'],
  ['canes', 'псы, собаки', 'Perros.', 'Собаки.', '🐩'],
  ['rechazo', 'отказ, неприятие', 'Lo que sentimos cuando no queremos algo.', 'То, что мы чувствуем, когда чего-то не хотим.', '🙅'],
  ['supervivientes', 'выжившие', 'Personas que siguen vivas después de una catástrofe.', 'Люди, которые остались живы после катастрофы.', '🆘'],
  ['huellas dactilares', 'отпечатки пальцев', 'Marcas que dejan las yemas de los dedos.', 'Следы, которые оставляют подушечки пальцев.', '👆'],
];

/* Tema 2: hechos y opiniones [es, ru, ¿hecho?] */
const CAS_HECHOS = [
  ['Esa asociación se dedica a conservar las aves de la zona.', 'Эта ассоциация занимается охраной птиц района.', 1],
  ['En el mundo hay numerosas especies animales en peligro de extinción.', 'В мире много видов животных под угрозой исчезновения.', 1],
  ['¡Es el mejor documental sobre delfines que he visto!', 'Это лучший документальный фильм о дельфинах, что я видел!', 0],
  ['Este bosque es el más bello del planeta.', 'Этот лес — самый красивый на планете.', 0],
  ['El olfato de los perros es unas diez mil veces más sensible que su gusto.', 'Обоняние собак примерно в десять тысяч раз чувствительнее их вкуса.', 1],
  ['Las ballenas son mamíferos.', 'Киты — млекопитающие.', 1],
  ['El guepardo es el animal terrestre más rápido.', 'Гепард — самое быстрое наземное животное.', 1],
  ['Los koalas viven en Australia.', 'Коалы живут в Австралии.', 1],
  ['Los búhos cazan de noche.', 'Совы охотятся ночью.', 1],
  ['Según una encuesta, las tareas domésticas no se reparten por igual en los hogares españoles.', 'Согласно опросу, домашние дела в испанских семьях распределяются неравномерно.', 1],
  ['Creo que los gatos son más listos que los perros.', 'Я думаю, что кошки умнее собак.', 0],
  ['Los loros son los animales más divertidos.', 'Попугаи — самые весёлые животные.', 0],
  ['¡Me encanta patinar!', 'Обожаю кататься на коньках!', 0],
  ['Las jirafas son preciosas.', 'Жирафы прекрасны.', 0],
  ['Pienso que todo el mundo debería tener una mascota.', 'Я думаю, что у каждого должен быть питомец.', 0],
  ['Los documentales de animales son aburridos.', 'Документальные фильмы о животных скучные.', 0],
  ['Los conejos son las mascotas más bonitas.', 'Кролики — самые милые питомцы.', 0],
];

/* Tema 3: palabras con hiato para escribir (tildes) [palabra, ruso] */
const CAS_HIATO_SPELL = [
  ['oído', 'слух, ухо'], ['país', 'страна'], ['héroe', 'герой'], ['Raúl', 'Рауль'], ['navío', 'корабль'],
  ['peón', 'пешка, рабочий'], ['melodía', 'мелодия'], ['aldea', 'деревня'], ['creencia', 'вера, убеждение'],
  ['Croacia', 'Хорватия'], ['países', 'страны'], ['raíz', 'корень'], ['áreas', 'области, зоны'], ['avería', 'поломка'],
  ['baúles', 'сундуки'], ['sombrío', 'мрачный'], ['orquídea', 'орхидея'], ['roedor', 'грызун'], ['poesía', 'поэзия'],
  ['caos', 'хаос'], ['león', 'лев'], ['búho', 'филин'], ['maíz', 'кукуруза'], ['Andalucía', 'Андалусия'],
  ['vacío', 'пустой'], ['Eloísa', 'Элоиса'], ['Matías', 'Матиас'], ['tenía', 'имел(а)'], ['frío', 'холод'],
  ['desafío', 'вызов'], ['mercancía', 'товар'], ['boa', 'удав'], ['oeste', 'запад'], ['teatro', 'театр'],
];

/* Tema 3: dibujos [emoji, palabra, ruso] */
const CAS_HIATO_PIC = [
  ['🍉', 'sandía', 'арбуз'], ['🌽', 'maíz', 'кукуруза'], ['🦉', 'búho', 'филин'], ['🦁', 'león', 'лев'],
  ['🐨', 'koala', 'коала'], ['🦎', 'camaleón', 'хамелеон'], ['🏗️', 'grúa', 'подъёмный кран'], ['🏞️', 'río', 'река'],
  ['👂', 'oído', 'ухо, слух'], ['🦜', 'cacatúa', 'какаду'], ['🌊', 'océano', 'океан'], ['🛶', 'canoa', 'каноэ'],
  ['🎭', 'teatro', 'театр'], ['🚢', 'navío', 'корабль'], ['👮', 'policía', 'полицейский'], ['🥶', 'frío', 'холод'],
];

/* Tema 3: palabras para «escucha y escribe» [palabra, ruso] */
const CAS_HIATO_LISTEN = [
  ['maíz', 'кукуруза'], ['raíz', 'корень'], ['sandía', 'арбуз'], ['Raúl', 'Рауль'], ['río', 'река'], ['búho', 'филин'],
  ['país', 'страна'], ['oído', 'слух, ухо'], ['día', 'день'], ['tío', 'дядя'], ['baúl', 'сундук'], ['reír', 'смеяться'],
  ['frío', 'холод'], ['todavía', 'ещё'], ['policía', 'полиция'], ['león', 'лев'], ['poesía', 'поэзия'], ['grúa', 'подъёмный кран'],
];

/* Tema 3: separar en sílabas ('-' entre sílabas) */
const CAS_SYLL = [
  'po-e-sí-a', 'ca-os', 'a-cu-í-fe-ro', 'de-sa-fí-o', 'bo-a', 'náu-fra-go', 're-hén', 'mer-can-cí-a', 'cai-mán',
  'pie-za', 'o-es-te', 'mie-do', 'au-to-bús', 'pú-a', 'le-ón', 'ma-íz', 'ba-úl', 'te-a-tro', 'hé-ro-e',
  'ca-ma-le-ón', 'trái-ler', 'hier-ba', 'pa-ís', 'rí-o', 'O-ce-a-ní-a', 'a-e-ro-náu-ti-ca',
];

/* Tema 4: sintagmas nominales: lista de [palabras, función d/n/c] y ruso */
const CAS_SN = [
  [[['esas', 'd'], ['calles', 'n'], ['abarrotadas', 'c']], 'эти переполненные улицы'],
  [[['un', 'd'], ['regalo', 'n'], ['sorpresa', 'c']], 'подарок-сюрприз'],
  [[['mi', 'd'], ['mesa', 'n'], ['de estudio', 'c']], 'мой письменный стол'],
  [[['cuatro', 'd'], ['importantes', 'c'], ['premios', 'n']], 'четыре важные награды'],
  [[['vuestra', 'd'], ['ayuda', 'n'], ['desinteresada', 'c']], 'ваша бескорыстная помощь'],
  [[['el', 'd'], ['famoso', 'c'], ['actor', 'n'], ['de cine', 'c']], 'известный киноактёр'],
  [[['un', 'd'], ['delicioso', 'c'], ['batido', 'n'], ['de chocolate', 'c']], 'вкусный шоколадный коктейль'],
  [[['las', 'd'], ['sábanas', 'n'], ['limpias', 'c']], 'чистые простыни'],
  [[['las', 'd'], ['rosas', 'n'], ['rojas', 'c']], 'красные розы'],
  [[['un', 'd'], ['producto', 'n'], ['innovador', 'c']], 'инновационный продукт'],
  [[['una', 'd'], ['antigua', 'c'], ['tradición', 'n'], ['familiar', 'c']], 'старая семейная традиция'],
  [[['los', 'd'], ['inseparables', 'c'], ['amigos', 'n']], 'неразлучные друзья'],
  [[['unas', 'd'], ['vacaciones', 'n'], ['inolvidables', 'c']], 'незабываемые каникулы'],
  [[['un', 'd'], ['fiel', 'c'], ['compañero', 'n']], 'верный товарищ'],
  [[['esas', 'd'], ['empanadillas', 'n'], ['de atún', 'c']], 'эти пирожки с тунцом'],
  [[['esa', 'd'], ['adorable', 'c'], ['ardilla', 'n'], ['de campo', 'c']], 'эта милая полевая белка'],
  [[['algunas', 'd'], ['ardillas', 'n'], ['adorables', 'c']], 'некоторые милые белки'],
  [[['estas', 'd'], ['deliciosas', 'c'], ['magdalenas', 'n'], ['caseras', 'c']], 'эти вкусные домашние кексы'],
];
const CAS_ROLE = { d: CN.det, n: CN.nuc, c: CN.comp };
const casSNText = sn => sn[0].map(p => p[0]).join(' ');

/* Tema 4: titulares [titular, ruso, núcleo] */
const CAS_TITULARES = [
  ['Inauguración del nuevo polideportivo', 'Открытие нового спортивного комплекса', 'Inauguración'],
  ['Merecida victoria de la selección femenina', 'Заслуженная победа женской сборной', 'victoria'],
  ['Nueva alerta sanitaria por gripe', 'Новая санитарная тревога из-за гриппа', 'alerta'],
  ['Espectaculares imágenes de la Tierra', 'Захватывающие снимки Земли', 'imágenes'],
  ['Descubrimiento de una nueva especie', 'Открытие нового вида', 'Descubrimiento'],
];

/* Tema 4: dibujos → artículo + sustantivo + adjetivo [emoji, correcto, mal1, mal2, ruso] */
const CAS_SN_PIC = [
  ['🧢', 'una gorra roja', 'una gorra rojo', 'un gorra roja', 'красная кепка'],
  ['🏐', 'un balón blanco', 'un balón blanca', 'una balón blanco', 'белый мяч'],
  ['👟', 'unas zapatillas rosas', 'unas zapatillas rosa', 'unos zapatillas rosas', 'розовые кроссовки'],
  ['🕶️', 'unas gafas verdes', 'unas gafas verde', 'unos gafas verdes', 'зелёные очки'],
  ['🐿️', 'una ardilla adorable', 'unas ardilla adorable', 'un ardilla adorable', 'милая белка'],
  ['🌹', 'unas rosas rojas', 'unas rosas rojos', 'unos rosas rojas', 'красные розы'],
  ['🐕', 'un perro tranquilo', 'un perro tranquila', 'una perro tranquilo', 'спокойная собака'],
  ['🦉', 'un búho sabio', 'un búho sabia', 'una búho sabio', 'мудрый филин'],
];

/* ---------- Generadores ---------- */
Object.assign(GEN, {
  casTrufaVF() {
    const [s, ru, v] = Rnd.pick(CAS_TRUFA_VF);
    return {
      type: 'choice', q: T(`¿Verdadero o falso? «${s}»`, `Верно или неверно? «${ru}»`),
      options: [CN.ver, CN.fal], answer: v ? 0 : 1,
      explain: T(v ? 'Es verdadero: lo dice el texto «La trufa canina».' : 'Es falso: el texto «La trufa canina» dice otra cosa.', v ? 'Верно: так сказано в тексте «La trufa canina».' : 'Неверно: в тексте «La trufa canina» сказано иначе.'),
    };
  },
  casTrufaVocab() {
    const pick = Rnd.shuffle(CAS_TRUFA_VOC).slice(0, 4);
    const [w, wr, d, dr] = pick[0];
    if (Math.random() < 0.5) {
      return {
        type: 'choice', q: T(`¿Qué palabra corresponde a esta definición? «${d}»`, `Какое слово подходит к определению? «${dr}»`),
        options: pick.map(x => T(x[0], x[1])), answer: 0,
        explain: T(`${w}: ${d}`, `${w} — ${wr}: ${dr}`),
      };
    }
    return {
      type: 'choice', q: T(`¿Qué significa «${w}»?`, `Что значит «${w}»?`),
      options: pick.map(x => T(x[2], x[3])), answer: 0,
      explain: T(`${w}: ${d}`, `${w} — ${wr}: ${dr}`),
    };
  },
  casHechoOp() {
    const [s, ru, h] = Rnd.pick(CAS_HECHOS);
    return {
      type: 'choice', q: T(`¿Hecho u opinión? «${s}»`, `Факт или мнение? «${ru}»`),
      options: [CN.hecho, CN.opinion], answer: h ? 0 : 1,
      explain: h ? T('Es un hecho: se puede comprobar.', 'Это факт: его можно проверить.')
        : T('Es una opinión: expresa lo que piensa una persona y no se puede comprobar.', 'Это мнение: оно выражает то, что думает человек, и его нельзя проверить.'),
    };
  },
  casHechoListen() {
    const [s, ru, h] = Rnd.pick(CAS_HECHOS);
    return {
      type: 'choice', listen: s, write: false,
      q: T('Escucha la frase. ¿Es un hecho o una opinión?', 'Послушай фразу. Это факт или мнение?'),
      options: [CN.hecho, CN.opinion], answer: h ? 0 : 1,
      explain: T(`Has oído: «${s}» → ${h ? 'hecho (se puede comprobar)' : 'opinión (no se puede comprobar)'}.`, `Ты услышал: «${ru}» → ${h ? 'факт (можно проверить)' : 'мнение (нельзя проверить)'}.`),
    };
  },
  casHiatoSpell() {
    const [w, ru] = Rnd.pick(CAS_HIATO_SPELL);
    return {
      type: 'choice', write: true,
      q: T('¿Cuál está bien escrita?', 'Какое слово написано правильно?'),
      writeQ: T(`Escribe bien esta palabra (con tilde, si la necesita): «${casPlain(w)}»`, `Напиши это слово правильно (с тильдой, если нужна): «${casPlain(w)}» — ${ru}`),
      options: casSpellOpts(w), answer: 0,
      explain: T(`Se escribe «${w}».`, `Пишется «${w}» — ${ru}.`),
    };
  },
  casHiatoPic() {
    const [e, w, ru] = Rnd.pick(CAS_HIATO_PIC);
    return {
      type: 'choice', write: true, fig: casIcon(e),
      q: T('¿Qué es? Elige la palabra bien escrita.', 'Что это? Выбери правильно написанное слово.'),
      writeQ: T('¿Qué es? Escribe la palabra (¡cuidado con la tilde!).', 'Что это? Напиши слово (внимание на тильду!).'),
      options: casSpellOpts(w), answer: 0,
      explain: T(`${e} ${w}`, `${e} ${w} — ${ru}`),
    };
  },
  casHiatoListen() {
    const [w, ru] = Rnd.pick(CAS_HIATO_LISTEN);
    return {
      type: 'choice', listen: w,
      q: T('Escucha y elige la palabra bien escrita.', 'Послушай и выбери правильно написанное слово.'),
      writeQ: T('Escucha y escribe la palabra (¡cuidado con la tilde!).', 'Послушай и напиши слово (внимание на тильду!).'),
      options: casSpellOpts(w), answer: 0,
      explain: T(`Has oído «${w}».`, `Ты услышал «${w}» — ${ru}.`),
    };
  },
  casSyll() {
    const word = Rnd.pick(CAS_SYLL), plain = word.replace(/-/g, '');
    return {
      type: 'split', word,
      q: T(`Separa «${plain}» en sílabas: toca entre las letras donde termina cada sílaba.`, `Раздели «${plain}» на слоги: нажми между буквами там, где кончается каждый слог.`),
      explain: T(`${word}. En un hiato, las dos vocales van en sílabas distintas; un diptongo no se separa.`, `${word}. В зиянии (hiato) две гласные в разных слогах; дифтонг не разделяется.`),
      explainFig: `<div class="syl-fig">${casSylWord(word)}</div>`,
    };
  },
  casSNRole() {
    const sn = Rnd.pick(CAS_SN), parts = sn[0], txt = casSNText(sn);
    const roles = ['d', 'n'].concat(parts.filter(p => p[1] === 'c').length === 1 ? ['c'] : []);
    const r = Rnd.pick(roles), idx = parts.findIndex(p => p[1] === r);
    const name = { d: ['el determinante', 'определитель (determinante)'], n: ['el núcleo', 'ядро (núcleo)'], c: ['el complemento', 'дополнение (complemento)'] }[r];
    const opts = [parts[idx], ...parts.filter((_, i) => i !== idx)].map(p => T(p[0], p[0]));
    return {
      type: 'choice', q: T(`¿Cuál es ${name[0]} del sintagma nominal «${txt}»?`, `Что является ${name[1]} в именной группе «${txt}» (${sn[1]})?`),
      options: opts, answer: 0, explainFig: casSNFig(parts),
      explain: T(parts.map(p => `${p[0]} (${CAS_ROLE[p[1]].es.toLowerCase()})`).join(' + '), parts.map(p => `${p[0]} (${CAS_ROLE[p[1]].ru.toLowerCase()})`).join(' + ')),
    };
  },
  casSNParts() {
    const sn = Rnd.pick(CAS_SN.filter(s => s[0].length >= 3)), parts = sn[0];
    return {
      type: 'sort', q: T(`Analiza el sintagma nominal «${casSNText(sn)}»: ¿qué función tiene cada parte?`, `Разбери именную группу «${casSNText(sn)}» (${sn[1]}): какую роль играет каждая часть?`),
      groups: [CN.det, CN.nuc, CN.comp],
      items: parts.map(p => ({ label: p[0] })), answer: parts.map(p => 'dnc'.indexOf(p[1])), explainFig: casSNFig(parts),
      explain: T(parts.map(p => `${p[0]} (${CAS_ROLE[p[1]].es.toLowerCase()})`).join(' + '), parts.map(p => `${p[0]} (${CAS_ROLE[p[1]].ru.toLowerCase()})`).join(' + ')),
    };
  },
  casTitular() {
    const [t, ru, n] = Rnd.pick(CAS_TITULARES);
    const words = t.split(' ').filter(x => x.length > 3 && x !== n);
    return {
      type: 'choice', q: T(`¿Cuál es el núcleo del titular «${t}»?`, `Какое ядро у заголовка «${t}» (${ru})?`),
      options: [T(n, n), ...Rnd.shuffle(words).slice(0, 2).map(x => T(x, x))], answer: 0,
      explain: T(`El titular es un sintagma nominal y su núcleo es el sustantivo «${n}».`, `Заголовок — именная группа, её ядро — существительное «${n}».`),
    };
  },
  casSNPic() {
    const [e, ok, b1, b2, ru] = Rnd.pick(CAS_SN_PIC);
    return {
      type: 'choice', write: false, fig: casIcon(e),
      q: T('Mira el dibujo. ¿Qué sintagma nominal está bien formado (artículo + sustantivo + adjetivo)?', 'Посмотри на картинку. Какая именная группа составлена правильно (артикль + существительное + прилагательное)?'),
      options: [T(ok, ru), T(b1, b1), T(b2, b2)], answer: 0,
      explain: T(`«${ok}»: el artículo y el adjetivo concuerdan con el sustantivo en género y número.`, `«${ok}» — ${ru}: артикль и прилагательное согласуются с существительным в роде и числе.`),
    };
  },
});

/* ---------- Temas ---------- */
const CAS4_TOPICS = [
  /* ===================================================== 1. LA TRUFA CANINA */
  {
    id: 'trufa',
    color: '#e8590c',
    pages: '62–63',
    title: T('La trufa canina', 'Собачий «трюфель»'),
    icon: casIcon('🐶'),
    theory: [
      { t: 'p', ...T('Lee el texto con atención. Toca 🔊 para escucharlo y toca el texto para ver la traducción.', 'Внимательно прочитай текст. Нажми 🔊, чтобы послушать, и нажми на текст, чтобы увидеть перевод.') },
      { t: 'fig', fig: casPhoto('olfatear') },
      { t: 'read', title: T('La trufa canina', 'Собачий «трюфель»'), lines: [
        T('¿Cuántas veces has visto a un perro acercándose a olisquear a otro perro o a cualquier cosa que se encuentre en su camino? ¿Por qué en ocasiones están tan concentrados olfateando que no atienden a nada más? El olfato es el sentido más desarrollado de estos animales. ¡Su nariz es increíblemente poderosa!', 'Сколько раз ты видел, как собака подходит обнюхать другую собаку или любую вещь на своём пути? Почему иногда они так сосредоточенно принюхиваются, что ни на что больше не обращают внимания? Обоняние — самое развитое чувство у этих животных. Их нос невероятно мощный!'),
      ] },
      { t: 'read', title: T('El poderoso olfato canino', 'Мощное собачье обоняние'), lines: [
        T('El olfato de los perros es unas diez mil veces más sensible que su sentido del gusto. Por eso, los perros huelen siempre los alimentos antes de comérselos. Es el olor, y no el sabor, lo que hace que una comida les resulte apetecible o les provoque rechazo.', 'Обоняние собак примерно в десять тысяч раз чувствительнее их вкуса. Поэтому собаки всегда нюхают еду, прежде чем её съесть. Именно запах, а не вкус, делает еду для них аппетитной или вызывает отвращение.'),
        T('La nariz de los perros puede distinguir más de un millón de olores. Por eso estos animales son tan buenos rastreadores. Eso explica que haya perros entrenados para colaborar con la policía y los bomberos en emergencias. Gracias a su olfato, consiguen rescatar a supervivientes de catástrofes o localizar a personas extraviadas en la montaña.', 'Нос собаки может различать больше миллиона запахов. Поэтому эти животные — такие хорошие ищейки. Вот почему есть собаки, обученные помогать полиции и пожарным в чрезвычайных ситуациях. Благодаря нюху они спасают выживших после катастроф или находят людей, потерявшихся в горах.'),
        T('Además, a menudo los medios de comunicación nos cuentan historias increíbles de perros que han conseguido regresar a sus hogares desde muy lejos, guiados por su olfato.', 'Кроме того, СМИ часто рассказывают невероятные истории о собаках, которые смогли вернуться домой издалека, ориентируясь по запаху.'),
      ] },
      { t: 'fig', fig: casCifrasFig },
      { t: 'fig', fig: casPhoto('policia', 'rescate') },
      { t: 'read', title: T('Una nariz muy especial', 'Очень особенный нос'), lines: [
        T('La nariz de los canes presenta algunas características un tanto especiales.', 'У собачьего носа есть несколько довольно особенных черт.'),
        T('En primer lugar, ninguna es igual a otra. Podría decirse que la nariz de los perros es algo parecido a las huellas dactilares de los humanos.', 'Во-первых, нет двух одинаковых носов. Можно сказать, что нос собаки — что-то вроде отпечатков пальцев у людей.'),
        T('En segundo lugar, las cavidades de la nariz son independientes. Eso les da cierta ventaja a los perros respecto a los seres humanos. Ellos pueden respirar por un lado y oler por el otro. Nosotros, no.', 'Во-вторых, полости носа независимы. Это даёт собакам некоторое преимущество перед людьми. Они могут дышать одной стороной и нюхать другой. А мы — нет.'),
        T('Finalmente, la nariz de un perro puede cambiar de color en determinadas épocas. Las causas más comunes son la exposición al sol sin protección o ciertas enfermedades.', 'Наконец, нос собаки может менять цвет в определённые периоды. Самые частые причины — солнце без защиты или некоторые болезни.'),
        T('Se dice que las razas con el hocico largo tienen más células receptoras olfativas que las razas con el hocico corto. Por eso algunos perros tienen mayor capacidad para oler que otros. Pero para todos ellos la trufa, que es el nombre con el que se denomina a su nariz, es un órgano fundamental.', 'Говорят, что у пород с длинной мордой больше обонятельных клеток, чем у пород с короткой мордой. Поэтому одни собаки чуют лучше других. Но для всех них «трюфель» — так называют их нос — важнейший орган.'),
      ] },
      { t: 'fig', fig: casPhoto('nariz', 'trufa-hongo') },
      { t: 'fig', fig: casCavidadesFig },
      { t: 'fig', fig: casPhoto('galgo', 'carlino') },
      { t: 'h', ...T('Esquema del texto', 'Схема текста') },
      { t: 'cards', items: [
        { term: CN.imp, def: T('El poderoso olfato canino: diez mil veces más sensible que el gusto, más de un millón de olores, perros rastreadores que ayudan a la policía y a los bomberos.', 'Мощное обоняние: в 10 000 раз чувствительнее вкуса, больше миллиона запахов, собаки-ищейки помогают полиции и пожарным.') },
        { term: CN.cur, def: T('Una nariz muy especial: ninguna es igual a otra, respiran por un lado y huelen por el otro, cambia de color, la trufa.', 'Очень особенный нос: нет двух одинаковых, дышат одной стороной и нюхают другой, меняет цвет, «трюфель».') },
      ] },
      { t: 'h', ...T('Palabras del texto', 'Слова из текста') },
      { t: 'cards', items: CAS_TRUFA_VOC.map(([w, wr, d, dr, e]) => ({ term: T(w, wr), def: T(d, dr), fig: casIcon(e) })) },
      { t: 'example', title: T('Ejemplo resuelto', 'Разобранный пример'), steps: [
        T('Pregunta: ¿por qué se incluye la cifra «más de un millón de olores»?', 'Вопрос: зачем в тексте число «больше миллиона запахов»?'),
        T('Los textos informativos usan datos precisos para que la información sea rigurosa.', 'Информационные тексты используют точные данные, чтобы информация была точной и достоверной.'),
        T('La cifra demuestra lo poderoso que es el olfato de los perros y explica por qué son tan buenos rastreadores.', 'Это число показывает, насколько мощный нюх у собак, и объясняет, почему они такие хорошие ищейки.'),
      ] },
    ],
    questions: [
      { id: 'cas-tr-1', type: 'choice', q: T('¿Cuál es el sentido más desarrollado de los perros?', 'Какое чувство у собак самое развитое?'),
        options: [T('el olfato', 'обоняние'), T('la vista', 'зрение'), T('el oído', 'слух'), T('el gusto', 'вкус')], answer: 0,
        explain: T('«El olfato es el sentido más desarrollado de estos animales.»', '«Обоняние — самое развитое чувство у этих животных.»') },
      { id: 'cas-tr-2', type: 'choice', q: T('¿Cuántas veces es más sensible el olfato de los perros que su sentido del gusto?', 'Во сколько раз обоняние собак чувствительнее их вкуса?'),
        options: [T('Unas diez mil veces.', 'Примерно в десять тысяч раз.'), T('Unas diez veces.', 'Примерно в десять раз.'), T('Unas cien veces.', 'Примерно в сто раз.'), T('Un millón de veces.', 'В миллион раз.')], answer: 0,
        explain: T('«El olfato de los perros es unas diez mil veces más sensible que su sentido del gusto.»', '«Обоняние собак примерно в десять тысяч раз чувствительнее их вкуса.»') },
      { id: 'cas-tr-3', type: 'number', q: T('La nariz de los perros puede distinguir más de… ¿cuántos olores? (escribe la cifra)', 'Нос собаки различает больше… скольких запахов? (напиши число)'),
        answer: 1000000,
        explain: T('Más de un millón de olores (1 000 000).', 'Больше миллиона запахов (1 000 000).') },
      { id: 'cas-tr-4', type: 'choice', q: T('¿Por qué se habrán incluido esas cifras en el primer apartado?', 'Зачем, по-твоему, в первом разделе эти числа?'),
        options: [T('Para demostrar con datos precisos lo poderoso que es el olfato de los perros.', 'Чтобы точными данными показать, какой мощный нюх у собак.'), T('Para que el texto sea más divertido.', 'Чтобы текст был веселее.'), T('Para hacer un problema de matemáticas.', 'Чтобы составить задачу по математике.')], answer: 0,
        explain: T('Los textos informativos incluyen datos precisos: así la información es rigurosa.', 'Информационные тексты содержат точные данные: так информация достоверна.') },
      { id: 'cas-tr-5', type: 'choice', fig: casPhoto('policia'), q: T('¿Por qué los perros son tan buenos rastreadores?', 'Почему собаки — такие хорошие ищейки?'),
        options: [T('Porque pueden distinguir más de un millón de olores.', 'Потому что различают больше миллиона запахов.'), T('Porque ven muy bien de noche.', 'Потому что хорошо видят ночью.'), T('Porque tienen las orejas grandes.', 'Потому что у них большие уши.')], answer: 0,
        explain: T('«La nariz de los perros puede distinguir más de un millón de olores. Por eso estos animales son tan buenos rastreadores.»', '«Нос собаки различает больше миллиона запахов. Поэтому они такие хорошие ищейки.»') },
      { id: 'cas-tr-6', type: 'choice', fig: casPhoto('nariz'), q: T('¿En qué se parece la nariz de los perros a las huellas dactilares de los humanos?', 'Чем нос собаки похож на отпечатки пальцев человека?'),
        options: [T('En que ninguna es igual a otra.', 'Тем, что нет двух одинаковых.'), T('En que son muy pequeñas.', 'Тем, что они очень маленькие.'), T('En que cambian cada día.', 'Тем, что меняются каждый день.')], answer: 0,
        explain: T('«Ninguna es igual a otra», igual que nuestras huellas dactilares.', '«Нет двух одинаковых» — как наши отпечатки пальцев.') },
      { id: 'cas-tr-7', type: 'choice', fig: casCavidadesSvg, q: T('¿Qué ventaja tienen los perros porque las cavidades de su nariz son independientes?', 'Какое преимущество у собак благодаря тому, что полости носа независимы?'),
        options: [T('Pueden respirar por un lado y oler por el otro.', 'Могут дышать одной стороной и нюхать другой.'), T('Pueden ver en la oscuridad.', 'Могут видеть в темноте.'), T('Nunca se resfrían.', 'Никогда не простужаются.')], answer: 0,
        explain: T('«Ellos pueden respirar por un lado y oler por el otro. Nosotros, no.»', '«Они могут дышать одной стороной и нюхать другой. А мы — нет.»') },
      { id: 'cas-tr-8', type: 'choice', q: T('¿Qué puede hacer que la nariz de un perro cambie de color?', 'Из-за чего нос собаки может поменять цвет?'),
        options: [T('El sol sin protección o ciertas enfermedades.', 'Солнце без защиты или некоторые болезни.'), T('Comer demasiado.', 'Слишком много есть.'), T('Bañarse en el mar.', 'Купаться в море.')], answer: 0,
        explain: T('«Las causas más comunes son la exposición al sol sin protección o ciertas enfermedades.»', '«Самые частые причины — солнце без защиты или некоторые болезни.»') },
      { id: 'cas-tr-9', type: 'choice', fig: casPhoto('galgo', 'carlino'), q: T('Según el texto, ¿qué perros tienen más células receptoras olfativas?', 'По тексту, у каких собак больше обонятельных клеток?'),
        options: [T('Las razas con el hocico largo.', 'У пород с длинной мордой.'), T('Las razas con el hocico corto.', 'У пород с короткой мордой.'), T('Los cachorros.', 'У щенков.')], answer: 0,
        explain: T('«Las razas con el hocico largo tienen más células receptoras olfativas que las razas con el hocico corto.»', '«У пород с длинной мордой больше обонятельных клеток, чем у короткомордых.»') },
      { id: 'cas-tr-10', type: 'choice', q: T('¿Qué es la «trufa» de un perro?', 'Что такое «трюфель» собаки?'),
        options: [T('El nombre con el que se denomina a su nariz.', 'Так называют его нос.'), T('Un hongo que le gusta comer.', 'Гриб, который он любит есть.'), T('Su cola.', 'Его хвост.')], answer: 0,
        explain: T('La trufa es la nariz del perro. También hay un hongo comestible llamado trufa: se parecen en el color y la forma.', '«Трюфель» — нос собаки. Есть и съедобный гриб трюфель: они похожи цветом и формой.') },
      { id: 'cas-tr-11', type: 'choice', write: false, q: T('¿Qué otro apartado se podría añadir al texto?', 'Какой ещё раздел можно было бы добавить в текст?'),
        options: [T('¿Por qué suele estar húmeda la nariz de los perros?', 'Почему нос у собак обычно влажный?'), T('¿Cómo se comunican los perros?', 'Как общаются собаки?'), T('La dieta ideal de los cachorros.', 'Идеальное питание щенков.')], answer: 0,
        explain: T('El texto habla de la nariz de los perros, así que el nuevo apartado debe tratar de la nariz.', 'Текст о носе собаки, поэтому новый раздел тоже должен быть о носе.') },
      { id: 'cas-tr-12', type: 'choice', write: false, q: T('¿Dónde podrías ver publicado este texto?', 'Где мог бы быть опубликован этот текст?'),
        options: [T('En una revista de animales.', 'В журнале о животных.'), T('En un periódico deportivo.', 'В спортивной газете.'), T('En un manual de biología.', 'В учебнике биологии.')], answer: 0,
        explain: T('Es un texto informativo sobre perros, con curiosidades y un lenguaje sencillo: encaja en una revista de animales. No trata de deportes, y un manual de biología usaría un lenguaje más técnico.', 'Это информационный текст о собаках, с любопытными фактами и простым языком: подходит для журнала о животных. Он не о спорте, а в учебнике биологии язык был бы научнее.') },
      { id: 'cas-tr-13', type: 'sort', q: T('Esquema del texto: ¿en qué apartado va cada dato?', 'Схема текста: в какой раздел относится каждый факт?'),
        groups: [CN.imp, CN.cur],
        items: [
          { label: 'Distingue más de un millón de olores.' },
          { label: 'Ayuda a la policía y a los bomberos.' },
          { label: 'Rescata a supervivientes de catástrofes.' },
          { label: 'Ninguna nariz es igual a otra.' },
          { label: 'Respiran por un lado y huelen por el otro.' },
          { label: 'La nariz puede cambiar de color.' },
        ], answer: [0, 0, 0, 1, 1, 1],
        explain: T('«El poderoso olfato canino» explica por qué es tan importante; «Una nariz muy especial» cuenta curiosidades.', '«El poderoso olfato canino» объясняет, почему нос так важен; «Una nariz muy especial» — любопытные факты.') },
      { id: 'cas-tr-14', type: 'sort', q: T('¿Verdadero o falso, según el texto?', 'Верно или неверно по тексту?'),
        groups: [CN.ver, CN.fal],
        items: [
          { label: 'Los perros huelen los alimentos antes de comérselos.' },
          { label: 'Todas las narices de perro son iguales.' },
          { label: 'Las personas podemos respirar por un lado y oler por el otro.' },
          { label: 'La trufa es la nariz del perro.' },
          { label: 'Algunos perros vuelven a casa desde muy lejos guiados por el olfato.' },
        ], answer: [0, 1, 1, 0, 0],
        explain: T('Ninguna nariz es igual a otra, y solo los perros pueden respirar por un lado y oler por el otro.', 'Нет двух одинаковых носов, и только собаки могут дышать одной стороной носа и нюхать другой.') },
      { id: 'cas-tr-15', type: 'choice', listen: 'Gracias a su olfato, los perros consiguen rescatar a supervivientes de catástrofes o localizar a personas extraviadas en la montaña.', write: false,
        q: T('Escucha el fragmento. ¿De qué trata?', 'Послушай отрывок. О чём он?'),
        options: [T('De cómo el olfato de los perros ayuda a salvar personas.', 'О том, как нюх собак помогает спасать людей.'), T('De lo que comen los perros.', 'О том, что едят собаки.'), T('Del color de la nariz de los perros.', 'О цвете собачьего носа.')], answer: 0,
        explain: T('Has oído: «Gracias a su olfato, los perros consiguen rescatar a supervivientes de catástrofes o localizar a personas extraviadas en la montaña».', 'Ты услышал: «Благодаря нюху собаки спасают выживших после катастроф или находят людей, потерявшихся в горах».') },
      { id: 'cas-tr-16', type: 'choice', q: T('¿Qué oración resume el apartado «Una nariz muy especial»?', 'Какое предложение кратко передаёт раздел «Una nariz muy especial»?'),
        options: [T('La nariz de los perros tiene características curiosas: es única, respira y huele a la vez y puede cambiar de color.', 'У собачьего носа любопытные особенности: он уникален, дышит и нюхает одновременно и может менять цвет.'), T('Los perros ayudan a la policía y a los bomberos.', 'Собаки помогают полиции и пожарным.'), T('Los perros prefieren el sabor al olor de la comida.', 'Собаки предпочитают вкус еды её запаху.')], answer: 0,
        explain: T('Ese apartado cuenta curiosidades de la nariz del perro.', 'Этот раздел рассказывает любопытные факты о носе собаки.') },
    ],
    gens: ['casTrufaVF', 'casTrufaVocab'],
  },

  /* ===================================================== 2. EL TEXTO INFORMATIVO · HECHOS Y OPINIONES */
  {
    id: 'informativo',
    color: '#c2255c',
    pages: '64–65, 72',
    title: T('El texto informativo · Hechos y opiniones', 'Информационный текст · Факты и мнения'),
    icon: casIcon('📰'),
    theory: [
      { t: 'h', ...T('El texto informativo', 'Информационный текст') },
      { t: 'p', ...T('Los textos informativos son textos que contienen información sobre un tema. En el ámbito escolar es muy frecuente este tipo de textos. Por ejemplo, un texto sobre los mamíferos es un texto informativo. También es un texto informativo la explicación de un tema que hace un profesor o una profesora.', 'Информационные тексты — это тексты, которые содержат сведения на какую-то тему. В школе такие тексты встречаются очень часто. Например, текст о млекопитающих — информационный. Объяснение темы учителем — тоже информационный текст.') },
      { t: 'fig', fig: casPhoto('ballena') },
      { t: 'p', ...T('Para que la información se entienda, el texto informativo debe cumplir estas características:', 'Чтобы информацию поняли, информационный текст должен отвечать таким требованиям:') },
      { t: 'cards', items: [
        { term: T('Ordenada', 'Упорядоченность'), fig: casIcon('🗂️'), def: T('La información debe estar ordenada.', 'Информация должна быть изложена по порядку.') },
        { term: T('Adecuada al destinatario', 'Подходит адресату'), fig: casIcon('👧'), def: T('El lenguaje debe ser adecuado al destinatario. No es lo mismo un texto sobre animales para estudiantes de diez años que para especialistas en zoología.', 'Язык должен подходить читателю. Текст о животных для десятилетних школьников и для специалистов-зоологов — не одно и то же.') },
        { term: T('Rigurosa y objetiva', 'Точность и объективность'), fig: casIcon('📅'), def: T('La información debe ser rigurosa y objetiva. Los textos informativos suelen incluir fechas y datos precisos.', 'Информация должна быть точной и объективной. В таких текстах обычно есть даты и точные данные.') },
      ] },
      { t: 'tip', ...T('Un texto informativo NO intenta convencer ni da la opinión del autor: explica el tema con ejemplos y aclaraciones.', 'Информационный текст НЕ пытается убедить и не высказывает мнение автора: он объясняет тему с примерами и пояснениями.') },
      { t: 'h', ...T('¿Qué son hechos y qué son opiniones?', 'Что такое факты и что такое мнения?') },
      { t: 'p', ...T('Cada día recibimos información a través de distintos medios: la radio, la televisión, los periódicos y revistas, las redes sociales… Para interpretar correctamente esa información, es importante distinguir entre los hechos que se cuentan y las opiniones de quienes los cuentan.', 'Каждый день мы получаем информацию из разных источников: радио, телевидения, газет и журналов, соцсетей… Чтобы правильно её понимать, важно отличать факты, о которых рассказывают, от мнений тех, кто рассказывает.') },
      { t: 'cards', items: [
        { term: T('Los hechos…', 'Факты…'), fig: casIcon('🔍'), def: T('se refieren a algo que ocurre o se puede observar. Por lo tanto, se pueden comprobar.', 'относятся к тому, что происходит или что можно наблюдать. Поэтому их можно проверить.') },
        { term: T('Las opiniones…', 'Мнения…'), fig: casIcon('💭'), def: T('expresan lo que piensa una persona. Por eso, no se pueden comprobar.', 'выражают то, что думает человек. Поэтому их нельзя проверить.') },
      ] },
      { t: 'tip', ...T('Pistas de opinión: el mejor, el más bello, precioso, aburrido, creo que, pienso que, me encanta, ¡…!', 'Подсказки, что это мнение: el mejor, el más bello, precioso, aburrido, creo que, pienso que, me encanta, восклицание ¡…!') },
      { t: 'example', title: T('Ejemplo resuelto', 'Разобранный пример'), steps: [
        T('«¡Es el mejor documental sobre delfines que he visto!»', '«Это лучший документальный фильм о дельфинах, что я видел!»'),
        T('«El mejor» y «que he visto» expresan lo que piensa una persona. Otra persona podría pensar lo contrario.', '«Лучший» и «что я видел» выражают то, что думает человек. Другой может думать иначе.'),
        T('No se puede comprobar → es una OPINIÓN.', 'Проверить нельзя → это МНЕНИЕ.'),
        T('«En el mundo hay numerosas especies animales en peligro de extinción» se puede comprobar con datos → es un HECHO.', '«В мире много видов животных под угрозой исчезновения» можно проверить по данным → это ФАКТ.'),
      ] },
      { t: 'h', ...T('Un cuento de animales', 'Сказка о животных') },
      { t: 'p', ...T('Para escribir un cuento: 1) di en qué lugar y en qué época transcurre; 2) presenta a los personajes; 3) explica el problema; 4) cuenta cómo se soluciona y escribe el final.', 'Как написать сказку: 1) скажи, где и когда происходит действие; 2) представь героев; 3) объясни проблему; 4) расскажи, как она решается, и напиши концовку.') },
      { t: 'fig', fig: () => casStepsFig(CAS_CUENTO) },
    ],
    questions: [
      { id: 'cas-ti-1', type: 'choice', write: false, fig: casIcon('🐋 📖 🐰 🌟'), q: T('¿Qué título corresponde a un texto informativo?', 'Какой заголовок подходит для информационного текста?'),
        options: [T('¿Cómo se comunican las ballenas?', 'Как общаются киты?'), T('Las aventuras del conejo saltarín', 'Приключения кролика-прыгунка'), T('Canción de cuna para una estrella', 'Колыбельная для звезды')], answer: 0,
        explain: T('«¿Cómo se comunican las ballenas?» promete información sobre un tema. Los otros son títulos de un cuento y de un poema.', '«Как общаются киты?» обещает сведения на тему. Остальные — названия сказки и стихотворения.') },
      { id: 'cas-ti-2', type: 'choice', q: T('¿Qué contenido podría aparecer en un texto informativo?', 'Что может быть в информационном тексте?'),
        options: [T('Ejemplos y aclaraciones para explicar el contenido del texto.', 'Примеры и пояснения, объясняющие содержание.'), T('La opinión del autor o autora sobre el tema.', 'Мнение автора о теме.')], answer: 0,
        explain: T('La información debe ser objetiva: se explica con ejemplos y aclaraciones, no con opiniones.', 'Информация должна быть объективной: её объясняют примерами и пояснениями, а не мнениями.') },
      { id: 'cas-ti-3', type: 'choice', q: T('¿Qué fragmento es parte de un texto informativo?', 'Какой отрывок — часть информационного текста?'),
        options: [T('A: «¡Me encanta patinar! El año pasado iba todos los sábados a la pista de patinaje del polideportivo de mi barrio. No es fácil y hay que esforzarse mucho. ¡Pero merece la pena!»', 'A: «Обожаю кататься! В прошлом году я каждую субботу ходил на каток в спорткомплексе моего района. Это непросто, нужно много стараться. Но оно того стоит!»'),
          T('B: «El patinaje artístico consiste en interpretar una pieza musical sobre patines mientras se realizan piruetas, giros y acrobacias.»', 'B: «Фигурное катание — это исполнение музыкального произведения на коньках с пируэтами, вращениями и акробатикой.»')], answer: 1,
        explain: T('B explica qué es el patinaje artístico (información). A cuenta gustos y experiencias personales (opiniones).', 'B объясняет, что такое фигурное катание (информация). A рассказывает о личных вкусах и опыте (мнения).') },
      { id: 'cas-ti-4', type: 'choice', write: false, q: T('¿Qué afirmación sobre los textos informativos es FALSA?', 'Какое утверждение об информационных текстах НЕВЕРНО?'),
        options: [T('Su finalidad es convencer a los lectores.', 'Их цель — убедить читателей.'), T('Su contenido se expone de forma ordenada.', 'Их содержание изложено по порядку.'), T('Aportan información objetiva y rigurosa.', 'Они дают объективную и точную информацию.')], answer: 0,
        explain: T('Los textos informativos quieren informar, no convencer.', 'Информационные тексты хотят сообщить, а не убедить.') },
      { id: 'cas-ti-5', type: 'choice', q: T('¿Cómo debe ser el lenguaje de un texto informativo?', 'Каким должен быть язык информационного текста?'),
        options: [T('Adecuado al destinatario.', 'Подходящим для читателя.'), T('Siempre muy difícil.', 'Всегда очень сложным.'), T('Lleno de rimas.', 'Полным рифм.')], answer: 0,
        explain: T('No es lo mismo un texto sobre animales para estudiantes de diez años que para especialistas en zoología.', 'Текст о животных для десятилетних и для зоологов — не одно и то же.') },
      { id: 'cas-ti-6', type: 'choice', q: T('¿Qué suelen incluir los textos informativos para ser rigurosos?', 'Что обычно есть в информационных текстах, чтобы они были точными?'),
        options: [T('Fechas y datos precisos.', 'Даты и точные данные.'), T('Diálogos entre personajes.', 'Диалоги героев.'), T('Opiniones del autor.', 'Мнения автора.')], answer: 0,
        explain: T('Las fechas y los datos precisos hacen que la información sea rigurosa y objetiva.', 'Даты и точные данные делают информацию точной и объективной.') },
      { id: 'cas-ti-7', type: 'choice', q: T('Completa: «Los hechos…»', 'Продолжи: «Факты…»'),
        options: [T('se refieren a algo que ocurre o se puede observar. Se pueden comprobar.', 'относятся к тому, что происходит или наблюдается. Их можно проверить.'), T('expresan lo que piensa una persona. No se pueden comprobar.', 'выражают то, что думает человек. Их нельзя проверить.')], answer: 0,
        explain: T('Un hecho se puede comprobar.', 'Факт можно проверить.') },
      { id: 'cas-ti-8', type: 'choice', q: T('Completa: «Las opiniones…»', 'Продолжи: «Мнения…»'),
        options: [T('expresan lo que piensa una persona. No se pueden comprobar.', 'выражают то, что думает человек. Их нельзя проверить.'), T('se refieren a algo que ocurre o se puede observar. Se pueden comprobar.', 'относятся к тому, что происходит или наблюдается. Их можно проверить.')], answer: 0,
        explain: T('Una opinión es lo que piensa alguien: no se puede comprobar.', 'Мнение — то, что кто-то думает: его нельзя проверить.') },
      { id: 'cas-ti-9', type: 'sort', q: T('Clasifica las afirmaciones: ¿hecho u opinión?', 'Распредели высказывания: факт или мнение?'),
        groups: [CN.hecho, CN.opinion],
        items: [
          { label: '¡Es el mejor documental sobre delfines que he visto!' },
          { label: 'Esa asociación se dedica a conservar las aves de la zona.' },
          { label: 'En el mundo hay numerosas especies animales en peligro de extinción.' },
          { label: 'Este bosque es el más bello del planeta.' },
        ], answer: [1, 0, 0, 1],
        explain: T('«El mejor…» y «el más bello…» son opiniones. Lo de la asociación y las especies en peligro se puede comprobar: son hechos.', '«Лучший…» и «самый красивый…» — мнения. Про ассоциацию и исчезающие виды можно проверить — это факты.') },
      { id: 'cas-ti-10', type: 'sort', q: T('Clasifica estas frases sobre animales: ¿hecho u opinión?', 'Распредели фразы о животных: факт или мнение?'),
        groups: [CN.hecho, CN.opinion],
        items: [
          { label: 'Las ballenas son mamíferos.' },
          { label: 'Creo que los gatos son más listos que los perros.' },
          { label: 'El guepardo es el animal terrestre más rápido.' },
          { label: 'Las jirafas son preciosas.' },
          { label: 'Los búhos cazan de noche.' },
          { label: 'Los documentales de animales son aburridos.' },
        ], answer: [0, 1, 0, 1, 0, 1],
        explain: T('¡Cuidado! «El más rápido» se puede medir y comprobar: es un hecho. «Preciosas» y «aburridos» son opiniones.', 'Осторожно! «Самый быстрый» можно измерить и проверить — это факт. «Прекрасные» и «скучные» — мнения.') },
      { id: 'cas-ti-11', type: 'choice', write: false, q: T('¿Qué expresión indica que la frase es una opinión?', 'Какое выражение показывает, что фраза — мнение?'),
        options: [T('«creo que»', '«я думаю, что»'), T('«en el año 2023»', '«в 2023 году»'), T('«mide dos metros»', '«имеет длину два метра»')], answer: 0,
        explain: T('«Creo que» expresa lo que piensa una persona. Las fechas y las medidas son datos que se pueden comprobar.', '«Я думаю, что» выражает мнение. Даты и размеры — данные, которые можно проверить.') },
      { id: 'cas-ti-12', type: 'choice', write: false, q: T('¿Qué titular cuenta un hecho?', 'Какой заголовок сообщает факт?'),
        options: [T('Los expertos alertan del peligro de que los menores pasen demasiado tiempo ante las pantallas.', 'Эксперты предупреждают об опасности, если дети слишком много времени проводят у экранов.'), T('Las pantallas son lo peor que se ha inventado.', 'Экраны — худшее изобретение.'), T('¡Qué aburrido es hacer las tareas domésticas!', 'Как скучно делать домашние дела!')], answer: 0,
        explain: T('Que los expertos alertan se puede comprobar. Los otros dos expresan lo que piensa alguien.', 'То, что эксперты предупреждают, можно проверить. Два других выражают чьё-то мнение.') },
      { id: 'cas-ti-13', type: 'choice', write: false, q: T('¿Cuál es el orden de las partes de un cuento?', 'В каком порядке идут части сказки?'),
        options: [T('Lugar y época → personajes → problema → solución y final.', 'Место и время → герои → проблема → решение и концовка.'), T('Final → problema → personajes → lugar y época.', 'Концовка → проблема → герои → место и время.'), T('Problema → final → lugar y época → personajes.', 'Проблема → концовка → место и время → герои.')], answer: 0,
        explain: T('Primero dónde y cuándo, luego los personajes, después el problema y, al final, la solución.', 'Сначала где и когда, потом герои, затем проблема и в конце решение.') },
      { id: 'cas-ti-14', type: 'choice', write: false, fig: casIcon('🐷🐷🐷 🏠 🐺'), q: T('En «Los tres cerditos», ¿cuál es el problema?', 'В «Трёх поросятах» в чём проблема?'),
        options: [T('El lobo ataca las casas de los cerditos.', 'Волк нападает на домики поросят.'), T('Los cerditos construyen tres casas.', 'Поросята строят три домика.'), T('La casa de ladrillo no se cae.', 'Кирпичный домик не падает.')], answer: 0,
        explain: T('«Tres cerditos construyen casas para protegerse del lobo… Cuando el lobo los ataca, consigue derribar las dos primeras, pero no la de ladrillo.» El problema es el ataque del lobo; la solución, la casa de ladrillo.', '«Три поросёнка строят домики, чтобы защититься от волка… Волк разрушает первые два, но не кирпичный.» Проблема — нападение волка; решение — кирпичный домик.') },
    ],
    gens: ['casHechoOp', 'casHechoListen'],
  },

  /* ===================================================== 3. ACENTUACIÓN DE HIATOS */
  {
    id: 'hiatos',
    color: '#5f3dc4',
    pages: '66–67, 73',
    strictAccents: true,
    title: T('Acentuación de hiatos', 'Ударение в зиянии (hiato)'),
    icon: casIcon('🦁'),
    theory: [
      { t: 'p', ...T('Un hiato es la presencia en una palabra de dos vocales seguidas que pertenecen a sílabas diferentes: le-ón, frí-o, ca-os.', 'Зияние (hiato) — это две гласные подряд в слове, которые относятся к разным слогам: le-ón, frí-o, ca-os.') },
      { t: 'p', ...T('Un diptongo son dos vocales seguidas que van en la misma sílaba: pie-za, au-to-bús, cai-mán.', 'Дифтонг — две гласные подряд в одном слоге: pie-za, au-to-bús, cai-mán.') },
      { t: 'fig', fig: () => casSylFig([
        [T('Hiato: dos sílabas', 'Зияние: два слога'), ['le-ón', 'frí-o', 'ca-os']],
        [T('Diptongo: una sílaba', 'Дифтонг: один слог'), ['pie-za', 'au-to-bús', 'cai-mán']],
      ]) },
      { t: 'tip', ...T('Vocales abiertas: a, e, o. Vocales cerradas: i, u.', 'Открытые гласные: a, e, o. Закрытые гласные: i, u.') },
      { t: 'h', ...T('Tres clases de hiatos', 'Три вида зияния') },
      { t: 'cards', items: [
        { term: T('Abierta + abierta', 'Открытая + открытая'), fig: casIcon('🦁'), def: T('le-ón, ca-os, bo-a, te-a-tro', 'le-ón, ca-os, bo-a, te-a-tro') },
        { term: T('Cerrada tónica + abierta', 'Ударная закрытая + открытая'), fig: casIcon('🌽'), def: T('crí-a, pú-a, rí-o, ma-íz, Ra-úl', 'crí-a, pú-a, rí-o, ma-íz, Ra-úl') },
        { term: T('Dos vocales iguales', 'Две одинаковые гласные'), fig: casIcon('👩‍🔬'), def: T('zo-ó-lo-ga, re-hén, cre-en-cia', 'zo-ó-lo-ga, re-hén, cre-en-cia') },
      ] },
      { t: 'h', ...T('¿Cuándo llevan tilde?', 'Когда ставится тильда?') },
      { t: 'p', ...T('Las palabras con hiato siguen las normas generales de acentuación (agudas, llanas y esdrújulas), excepto los hiatos formados por vocal cerrada tónica y vocal abierta, que siempre llevan tilde sobre la vocal cerrada. Por ejemplo: cría, reír, cacatúa.', 'Слова с зиянием подчиняются общим правилам ударения (agudas, llanas, esdrújulas), кроме зияния «ударная закрытая + открытая»: там тильда всегда ставится на закрытую гласную. Например: cría, reír, cacatúa.') },
      { t: 'fig', fig: () => casSylFig([[T('í, ú tónica + a, e, o → ¡tilde!', 'Ударная í, ú + a, e, o → тильда!'), ['bú-ho', 'ma-íz', 'san-dí-a', 'ca-ca-tú-a']]]) },
      { t: 'cards', items: [
        { term: T('Normas generales', 'Общие правила'), def: T('Agudas: tilde si acaban en vocal, -n o -s (león, rehén). Llanas: tilde si NO acaban en vocal, -n o -s (tráiler). Esdrújulas: siempre (océano, oceánico).', 'Agudas — тильда, если кончаются на гласную, -n, -s (león, rehén). Llanas — если НЕ кончаются на гласную, -n, -s (tráiler). Esdrújulas — всегда (océano, oceánico).') },
        { term: T('¡Siempre tilde!', 'Тильда всегда!'), fig: casIcon('🦉'), def: T('í / ú tónica junto a a, e, o: país, oído, búho, maíz, sandía, Raúl, actúan, jabalíes.', 'Ударная í / ú рядом с a, e, o: país, oído, búho, maíz, sandía, Raúl, actúan, jabalíes.') },
        { term: T('Sin tilde', 'Без тильды'), def: T('Hiatos de vocales abiertas que no la necesitan por las normas generales: aldea, caos, Croacia, teatro, koala.', 'Зияние открытых гласных, если по общим правилам тильда не нужна: aldea, caos, Croacia, teatro, koala.') },
      ] },
      { t: 'example', title: T('Ejemplo resuelto', 'Разобранный пример'), steps: [
        T('«Los lobos aúllan»: a-ú-llan. La u es tónica y va junto a la a → hiato de cerrada tónica + abierta → siempre tilde: aúllan.', '«Волки воют»: a-ú-llan. Ударная u рядом с a → зияние «закрытая ударная + открытая» → тильда всегда: aúllan.'),
        T('«Los lobos aullaban»: au-lla-ban. Aquí la u no es tónica: «au» es un diptongo. Es llana acabada en -n → sin tilde.', '«Волки выли»: au-lla-ban. Здесь u безударная: «au» — дифтонг. Слово llana на -n → без тильды.'),
        T('«Croacia»: Cro-a-cia. Hiato de dos abiertas (o-a) → normas generales: llana acabada en vocal → sin tilde.', '«Croacia»: Cro-a-cia. Зияние двух открытых (o-a) → общие правила: llana на гласную → без тильды.'),
      ] },
      { t: 'h', ...T('Dictados', 'Диктанты') },
      { t: 'tip', ...T('Fíjate bien en las palabras que contienen hiatos.', 'Обрати внимание на слова с зиянием.') },
      { t: 'fig', fig: casPhoto('donana') },
      { t: 'read', title: T('Doñana', 'Доньяна'), lines: [
        T('El espacio natural protegido de Doñana se encuentra al suroeste de Andalucía. Comprende municipios de las provincias de Huelva, Sevilla y Cádiz, y alberga un importante parque nacional. En su litoral hay increíbles playas de arena fina y sus marismas son un espacio privilegiado para la observación de aves al ser lugar de paso para muchas especies europeas y africanas.', 'Охраняемая природная территория Доньяна находится на юго-западе Андалусии. Она включает муниципалитеты провинций Уэльва, Севилья и Кадис, и в ней есть важный национальный парк. На её побережье — невероятные пляжи с мелким песком, а её болота — особое место для наблюдения за птицами, ведь здесь пролегает путь многих европейских и африканских видов.'),
      ] },
      { t: 'fig', fig: casPhoto('eloisa') },
      { t: 'read', title: T('Eloísa, un ave especial', 'Элоиса, особенная птица'), lines: [
        T('Una mañana Eloísa se posó en el alféizar de nuestra ventana. Nos hizo ilusión y en un tarro vacío le ofrecimos granos de maíz y pepitas de sandía. Ahora nos visita cada día para tomar su ración.', 'Однажды утром Элоиса села на подоконник нашего окна. Мы обрадовались и в пустой баночке предложили ей зёрна кукурузы и семечки арбуза. Теперь она прилетает каждый день за своей порцией.'),
        T('A veces, mientras paladea la comida, nos mira de reojo y aletea con gracia. Dice Matías, mi hermano, que en ocasiones la ha oído piar y canturrear saltando de rama en rama. Realmente, es un ejemplar extraordinario.', 'Иногда, смакуя еду, она поглядывает на нас искоса и изящно машет крыльями. Мой брат Матиас говорит, что иногда слышал, как она чирикает и напевает, прыгая с ветки на ветку. Это действительно необыкновенная птица.'),
      ] },
    ],
    questions: [
      { id: 'cas-hi-1', type: 'sort', q: T('Clasifica las palabras: ¿hiato o diptongo?', 'Распредели слова: зияние или дифтонг?'),
        groups: [CN.hiato, CN.dipt],
        items: [{ label: 'náufrago' }, { label: 'rehén' }, { label: 'caos' }, { label: 'pieza' }, { label: 'autobús' }, { label: 'boa' }, { label: 'púa' }, { label: 'desafío' }],
        answer: [1, 0, 0, 1, 1, 0, 0, 0],
        explain: T('Hiato: re-hén, ca-os, bo-a, pú-a, de-sa-fí-o. Diptongo: náu-fra-go, pie-za, au-to-bús.', 'Зияние: re-hén, ca-os, bo-a, pú-a, de-sa-fí-o. Дифтонг: náu-fra-go, pie-za, au-to-bús.') },
      { id: 'cas-hi-2', type: 'sort', q: T('Clasifica las palabras: ¿hiato o diptongo?', 'Распредели слова: зияние или дифтонг?'),
        groups: [CN.hiato, CN.dipt],
        items: [{ label: 'poesía' }, { label: 'miedo' }, { label: 'hierba' }, { label: 'acuífero' }, { label: 'oeste' }, { label: 'mercancía' }, { label: 'caimán' }],
        answer: [0, 1, 1, 0, 0, 0, 1],
        explain: T('Hiato: po-e-sí-a, a-cu-í-fe-ro, o-es-te, mer-can-cí-a. Diptongo: mie-do, hier-ba, cai-mán.', 'Зияние: po-e-sí-a, a-cu-í-fe-ro, o-es-te, mer-can-cí-a. Дифтонг: mie-do, hier-ba, cai-mán.') },
      { id: 'cas-hi-3', type: 'split', word: 'po-e-sí-a', q: T('Separa «poesía» en sílabas.', 'Раздели «poesía» на слоги.'),
        explain: T('po-e-sí-a: dos hiatos (o-e, í-a).', 'po-e-sí-a: два зияния (o-e, í-a).') },
      { id: 'cas-hi-4', type: 'split', word: 'a-cu-í-fe-ro', q: T('Separa «acuífero» en sílabas.', 'Раздели «acuífero» на слоги.'),
        explain: T('a-cu-í-fe-ro: la í tónica se separa de la u.', 'a-cu-í-fe-ro: ударная í отделяется от u.') },
      { id: 'cas-hi-5', type: 'split', word: 'de-sa-fí-o', q: T('Separa «desafío» en sílabas.', 'Раздели «desafío» на слоги.'),
        explain: T('de-sa-fí-o: hiato í-o.', 'de-sa-fí-o: зияние í-o.') },
      { id: 'cas-hi-6', type: 'sort', q: T('¿Qué tiene cada palabra?', 'Что есть в каждом слове?'),
        groups: [T('Un hiato', 'Одно зияние'), T('Dos hiatos', 'Два зияния'), T('Un hiato y un diptongo', 'Зияние и дифтонг'), T('Un diptongo', 'Один дифтонг')],
        items: [{ label: 'teatro' }, { label: 'Oceanía' }, { label: 'aeronáutica' }, { label: 'tráiler' }],
        answer: [0, 1, 2, 3],
        explain: T('te-a-tro (hiato e-a) · O-ce-a-ní-a (e-a, í-a) · a-e-ro-náu-ti-ca (hiato a-e, diptongo au) · trái-ler (diptongo ai).', 'te-a-tro (зияние e-a) · O-ce-a-ní-a (e-a, í-a) · a-e-ro-náu-ti-ca (зияние a-e, дифтонг au) · trái-ler (дифтонг ai).') },
      { id: 'cas-hi-7', type: 'choice', write: false, q: T('«El gato maúlla desde el tejado.» ¿Por qué lleva tilde «maúlla»?', '«Кот мяукает с крыши.» Почему в «maúlla» тильда?'),
        options: [T('Es un hiato de vocal cerrada tónica y abierta: siempre lleva tilde.', 'Это зияние «ударная закрытая + открытая»: тильда всегда.'), T('Porque es una palabra esdrújula.', 'Потому что слово esdrújula.'), T('Porque es aguda acabada en vocal.', 'Потому что это aguda на гласную.')], answer: 0,
        explain: T('ma-ú-lla: la ú tónica va junto a la a → siempre tilde, aunque sea llana acabada en vocal.', 'ma-ú-lla: ударная ú рядом с a → тильда всегда, хотя слово llana на гласную.') },
      { id: 'cas-hi-8', type: 'choice', write: false, q: T('«Los lobos aullaban en el bosque.» ¿Por qué NO lleva tilde «aullaban»?', '«Волки выли в лесу.» Почему в «aullaban» НЕТ тильды?'),
        options: [T('La u no es tónica: «au» es diptongo, y es llana acabada en -n.', 'u безударная: «au» — дифтонг, и слово llana на -n.'), T('Porque las palabras largas no llevan tilde.', 'Потому что длинные слова без тильды.'), T('Porque es esdrújula.', 'Потому что это esdrújula.')], answer: 0,
        explain: T('au-lla-ban: no hay hiato. Llana acabada en -n → sin tilde. En cambio, «aúllan» sí la lleva (a-ú-llan).', 'au-lla-ban: зияния нет. Llana на -n → без тильды. А вот «aúllan» — с тильдой (a-ú-llan).') },
      { id: 'cas-hi-9', type: 'choice', write: false, q: T('«Los jabalíes se acercaban.» ¿Por qué lleva tilde «jabalíes»?', '«Кабаны приближались.» Почему в «jabalíes» тильда?'),
        options: [T('Hiato de í tónica y e: siempre lleva tilde.', 'Зияние ударной í и e: тильда всегда.'), T('Porque es aguda acabada en -s.', 'Потому что это aguda на -s.'), T('Porque es un plural.', 'Потому что это множественное число.')], answer: 0,
        explain: T('ja-ba-lí-es: hiato í-e → tilde siempre. En «Dos liebres cruzaron el camino», liebres (lie-bres) tiene diptongo y no lleva tilde.', 'ja-ba-lí-es: зияние í-e → тильда всегда. В «liebres» (lie-bres) дифтонг, тильды нет.') },
      { id: 'cas-hi-10', type: 'choice', write: false, q: T('¿Por qué «Croacia» NO lleva tilde?', 'Почему в «Croacia» НЕТ тильды?'),
        options: [T('Su hiato es de dos vocales abiertas y es llana acabada en vocal.', 'Зияние двух открытых гласных, и слово llana на гласную.'), T('Porque los nombres de países nunca llevan tilde.', 'Потому что названия стран никогда без тильды.'), T('Porque no tiene hiato.', 'Потому что в нём нет зияния.')], answer: 0,
        explain: T('Cro-a-cia: hiato o-a (abiertas) → normas generales → llana acabada en vocal → sin tilde.', 'Cro-a-cia: зияние o-a (открытые) → общие правила → llana на гласную → без тильды.') },
      { id: 'cas-hi-11', type: 'choice', q: T('Forma un adjetivo acabado en -ico a partir de «teoría».', 'Образуй прилагательное на -ico от «teoría».'),
        options: [T('teórico', 'теоретический'), T('teorico', 'teorico'), T('teoríco', 'teoríco')], answer: 0,
        explain: T('teórico es esdrújula (te-ó-ri-co): siempre lleva tilde. La tilde cambia de sitio: teoría → teórico.', 'teórico — esdrújula (te-ó-ri-co): тильда всегда. Тильда переходит: teoría → teórico.') },
      { id: 'cas-hi-12', type: 'choice', q: T('Forma un adjetivo acabado en -ico a partir de «océano».', 'Образуй прилагательное на -ico от «océano».'),
        options: [T('oceánico', 'океанический'), T('oceanico', 'oceanico'), T('océanico', 'océanico')], answer: 0,
        explain: T('o-ce-á-ni-co: esdrújula → tilde en la á.', 'o-ce-á-ni-co: esdrújula → тильда на á.') },
      { id: 'cas-hi-13', type: 'choice', q: T('Forma un adjetivo acabado en -ico a partir de «faraón».', 'Образуй прилагательное на -ico от «faraón».'),
        options: [T('faraónico', 'фараонов'), T('faraonico', 'faraonico'), T('fáraonico', 'fáraonico')], answer: 0,
        explain: T('fa-ra-ó-ni-co: esdrújula → tilde.', 'fa-ra-ó-ni-co: esdrújula → тильда.') },
      { id: 'cas-hi-14', type: 'choice', q: T('Forma un adjetivo acabado en -ico a partir de «poeta».', 'Образуй прилагательное на -ico от «poeta».'),
        options: [T('poético', 'поэтический'), T('poetico', 'poetico'), T('póetico', 'póetico')], answer: 0,
        explain: T('po-é-ti-co: esdrújula → tilde en la é.', 'po-é-ti-co: esdrújula → тильда на é.') },
      { id: 'cas-hi-15', type: 'choice', q: T('Forma un adjetivo acabado en -ico a partir de «geometría».', 'Образуй прилагательное на -ico от «geometría».'),
        options: [T('geométrico', 'геометрический'), T('geometrico', 'geometrico'), T('geometríco', 'geometríco')], answer: 0,
        explain: T('ge-o-mé-tri-co: esdrújula → tilde en la é.', 'ge-o-mé-tri-co: esdrújula → тильда на é.') },
      { id: 'cas-hi-16', type: 'choice', write: false, q: T('¿En qué oración la palabra destacada tiene hiato?', 'В каком предложении выделенное слово содержит зияние?'),
        options: [T('Los pollitos y los gorriones PÍAN.', 'Цыплята и воробьи пищат.'), T('Los pájaros PIABAN entre los matorrales.', 'Птицы пищали в кустах.')], answer: 0,
        explain: T('pí-an: í tónica + a → hiato con tilde. pia-ban: la i no es tónica → diptongo.', 'pí-an: ударная í + a → зияние с тильдой. pia-ban: i безударная → дифтонг.') },
      { id: 'cas-hi-17', type: 'choice', write: false, q: T('¿En qué oración la palabra destacada tiene hiato?', 'В каком предложении выделенное слово содержит зияние?'),
        options: [T('Iván y Sonia ACTÚAN en la obra.', 'Иван и Соня играют в спектакле.'), T('Al final ACTUÓ de forma correcta.', 'В конце он поступил правильно.')], answer: 0,
        explain: T('ac-tú-an: ú tónica + a → hiato con tilde. ac-tuó: la u no es tónica → diptongo; lleva tilde por ser aguda acabada en vocal.', 'ac-tú-an: ударная ú + a → зияние с тильдой. ac-tuó: u безударная → дифтонг; тильда — потому что aguda на гласную.') },
      { id: 'cas-hi-18', type: 'choice', fig: casIcon('🐱📋'), q: T('Anuncio: «Esta gatita apareció un ___ en nuestra puerta.»', 'Объявление: «Эта кошечка однажды появилась у нашей двери.»'),
        writeQ: T('Anuncio: «Esta gatita apareció un ___ en nuestra puerta.» Escribe la palabra que falta (un día).', 'Объявление: «Эта кошечка однажды (un día) появилась у нашей двери.» Напиши пропущенное слово.'),
        options: [T('día', 'день'), T('dia', 'dia'), T('diá', 'diá')], answer: 0,
        explain: T('dí-a: í tónica + a → siempre tilde.', 'dí-a: ударная í + a → тильда всегда.') },
      { id: 'cas-hi-19', type: 'choice', fig: casIcon('🐱📋'), q: T('Anuncio: «___ hambre y parecía asustada.»', 'Объявление: «Она была голодна и казалась испуганной.»'),
        writeQ: T('Anuncio: «___ hambre y parecía asustada.» Escribe la palabra que falta (del verbo tener).', 'Объявление: «___ hambre y parecía asustada.» Напиши пропущенное слово (от глагола tener — «была голодна»).'),
        options: [T('Tenía', 'Имела (была)'), T('Tenia', 'Tenia'), T('Ténia', 'Ténia')], answer: 0,
        explain: T('te-ní-a: í tónica + a → siempre tilde (igual que parecía).', 'te-ní-a: ударная í + a → тильда всегда (как в parecía).') },
      { id: 'cas-hi-20', type: 'choice', fig: casIcon('🐱📋'), q: T('Anuncio: «Si quieres adoptarla, llama al número 555 449 664 y pregunta por ___ Díaz.»', 'Объявление: «Если хочешь её взять, позвони по номеру 555 449 664 и спроси Рауля Диаса.»'),
        writeQ: T('Anuncio: «…y pregunta por ___ Díaz.» Escribe el nombre que falta (Raul…).', 'Объявление: «…спроси ___ Díaz.» Напиши пропущенное имя (Рауль).'),
        options: [T('Raúl', 'Рауль'), T('Raul', 'Raul'), T('Rául', 'Rául')], answer: 0,
        explain: T('Ra-úl: ú tónica + a → siempre tilde. Díaz también: Dí-az.', 'Ra-úl: ударная ú + a → тильда всегда. Díaz тоже: Dí-az.') },
      { id: 'cas-hi-21', type: 'choice', write: false, q: T('¿Qué palabra tiene el mismo hiato que «actúan» (úa)?', 'В каком слове то же зияние, что в «actúan» (úa)?'),
        options: [T('grúa', 'подъёмный кран'), T('cuatro', 'четыре'), T('guapo', 'красивый')], answer: 0,
        explain: T('grú-a: ú tónica + a. En cua-tro y gua-po, «ua» es diptongo.', 'grú-a: ударная ú + a. В cua-tro и gua-po «ua» — дифтонг.') },
      { id: 'cas-hi-22', type: 'choice', write: false, q: T('¿Qué palabra tiene el mismo hiato que «raíz» (aí)?', 'В каком слове то же зияние, что в «raíz» (aí)?'),
        options: [T('maíz', 'кукуруза'), T('aire', 'воздух'), T('baile', 'танец')], answer: 0,
        explain: T('ma-íz: a + í tónica. En ai-re y bai-le, «ai» es diptongo.', 'ma-íz: a + ударная í. В ai-re и bai-le «ai» — дифтонг.') },
      { id: 'cas-hi-23', type: 'choice', write: false, q: T('¿Qué palabra tiene el mismo hiato que «ría» y «mío» (ía, ío)?', 'В каком слове то же зияние, что в «ría» и «mío» (ía, ío)?'),
        options: [T('tío', 'дядя'), T('piano', 'пианино'), T('Mario', 'Марио')], answer: 0,
        explain: T('tí-o: í tónica + o. En pia-no y Ma-rio, la i no es tónica → diptongo.', 'tí-o: ударная í + o. В pia-no и Ma-rio i безударная → дифтонг.') },
      { id: 'cas-hi-24', type: 'choice', write: false, q: T('¿Qué animal tiene un hiato en su nombre?', 'В названии какого животного есть зияние?'),
        options: [T('🦉 búho', '🦉 филин'), T('🐪 camello', '🐪 верблюд'), T('🐓 gallo', '🐓 петух')], answer: 0,
        explain: T('bú-ho: ú tónica + o (la h no impide el hiato). León también tiene hiato (le-ón); cigüeña tiene diptongo (ci-güe-ña).', 'bú-ho: ударная ú + o (h не мешает зиянию). В león тоже зияние (le-ón); в cigüeña — дифтонг (ci-güe-ña).') },
      { id: 'cas-hi-25', type: 'choice', write: false, fig: casPhoto('eloisa'), q: T('Dictado «Eloísa»: ¿qué palabra NO tiene hiato?', 'Диктант «Eloísa»: в каком слове НЕТ зияния?'),
        options: [T('alféizar', 'подоконник'), T('vacío', 'пустой'), T('sandía', 'арбуз'), T('reojo', 'взгляд искоса')], answer: 0,
        explain: T('al-féi-zar tiene diptongo (ei); lleva tilde por ser llana acabada en -z. va-cí-o, san-dí-a y re-o-jo tienen hiato.', 'al-féi-zar — дифтонг (ei); тильда — потому что llana на -z. В va-cí-o, san-dí-a и re-o-jo — зияние.') },
    ],
    gens: ['casHiatoSpell', 'casHiatoPic', 'casHiatoListen', 'casSyll'],
  },

  /* ===================================================== 4. EL SINTAGMA NOMINAL */
  {
    id: 'sintagma',
    color: '#1c7ed6',
    pages: '68–69, 73',
    title: T('El sintagma nominal', 'Именная группа (sintagma nominal)'),
    icon: casIcon('🐿️'),
    theory: [
      { t: 'p', ...T('Un sintagma nominal es un conjunto de palabras que se agrupan en torno a un sustantivo. Por ejemplo: la ardilla adorable.', 'Именная группа (sintagma nominal) — это группа слов вокруг существительного. Например: la ardilla adorable (милая белка).') },
      { t: 'fig', fig: casPhoto('ardilla') },
      { t: 'fig', fig: () => casSNFig([['esa', 'd'], ['adorable', 'c'], ['ardilla', 'n'], ['de campo', 'c']]) },
      { t: 'cards', items: [
        { term: CN.nuc, def: T('El sustantivo es la palabra más importante del sintagma nominal: es el núcleo. Ejemplo: la ARDILLA adorable. El sintagma puede estar formado solo por un sustantivo: Laika.', 'Существительное — главное слово группы, её ядро. Пример: la ARDILLA adorable. Группа может состоять из одного существительного: Laika.') },
        { term: CN.det, def: T('Va delante del sustantivo y lo concreta: LA ardilla, UNA ardilla, ESA ardilla, DOS ardillas, ALGUNAS ardillas (artículos, demostrativos, posesivos, numerales…).', 'Стоит перед существительным и уточняет его: LA, UNA, ESA, DOS, ALGUNAS ardillas (артикли, указательные, притяжательные, числительные…).') },
        { term: CN.comp, def: T('Palabras que complementan el significado del sustantivo: adjetivos (la ardilla ADORABLE) o grupos con preposición (una ardilla DE CAMPO).', 'Слова, дополняющие значение существительного: прилагательные (ADORABLE) или группы с предлогом (DE CAMPO).') },
      ] },
      { t: 'tip', ...T('¡Cuidado! A veces el complemento va delante del núcleo: «un DELICIOSO batido», «esa ADORABLE ardilla de campo». No lo confundas con el determinante.', 'Осторожно! Иногда дополнение стоит перед ядром: «un DELICIOSO batido», «esa ADORABLE ardilla». Не путай его с определителем.') },
      { t: 'tip', ...T('Para encontrar un sintagma nominal, busca primero el sustantivo. Los verbos (jugamos), los adverbios (hoy, suavemente) y los adjetivos solos (lenta) no forman un sintagma nominal.', 'Чтобы найти именную группу, сначала ищи существительное. Глаголы (jugamos), наречия (hoy, suavemente) и одиночные прилагательные (lenta) именную группу не образуют.') },
      { t: 'example', title: T('Análisis sintáctico', 'Синтаксический разбор'), fig: () => casSNFig([['un', 'd'], ['delicioso', 'c'], ['batido', 'n'], ['de chocolate', 'c']]), steps: [
        T('las sábanas limpias → las (determinante) + sábanas (núcleo) + limpias (complemento).', 'las sábanas limpias → las (определитель) + sábanas (ядро) + limpias (дополнение).'),
        T('un delicioso batido de chocolate → un (determinante) + delicioso (complemento) + batido (núcleo) + de chocolate (complemento).', 'un delicioso batido de chocolate → un (определитель) + delicioso (дополнение) + batido (ядро) + de chocolate (дополнение).'),
        T('Estructuras: núcleo (Laika) · determinante + núcleo (mi perro) · determinante + núcleo + complemento (las rosas rojas) · determinante + complemento + núcleo (un fiel compañero).', 'Структуры: ядро (Laika) · определитель + ядро (mi perro) · определитель + ядро + дополнение (las rosas rojas) · определитель + дополнение + ядро (un fiel compañero).'),
      ] },
    ],
    questions: [
      { id: 'cas-sn-1', type: 'choice', write: false, q: T('¿Qué es un sintagma nominal?', 'Что такое именная группа?'),
        options: [T('Un conjunto de palabras que se agrupan en torno a un sustantivo.', 'Группа слов вокруг существительного.'), T('Un verbo con sus complementos.', 'Глагол с дополнениями.'), T('Una oración completa con punto final.', 'Целое предложение с точкой.')], answer: 0,
        explain: T('El sintagma nominal gira en torno a un sustantivo, que es su núcleo.', 'Именная группа строится вокруг существительного — её ядра.') },
      { id: 'cas-sn-2', type: 'choice', q: T('¿Qué clase de palabra es el núcleo de un sintagma nominal?', 'Какая часть речи — ядро именной группы?'),
        options: [T('el sustantivo', 'существительное'), T('el adjetivo', 'прилагательное'), T('el verbo', 'глагол'), T('el adverbio', 'наречие')], answer: 0,
        explain: T('El núcleo es siempre un sustantivo: la ARDILLA adorable.', 'Ядро — всегда существительное: la ARDILLA adorable.') },
      { id: 'cas-sn-3', type: 'sort', q: T('¿Es un sintagma nominal?', 'Это именная группа?'),
        groups: [T('Sí, es un sintagma nominal', 'Да, именная группа'), T('No', 'Нет')],
        items: [{ label: 'unas vacaciones inolvidables' }, { label: 'dicho y hecho' }, { label: 'un fiel compañero' }, { label: 'increíblemente veloz' }, { label: 'esas empanadillas de atún' }, { label: 'jugamos y reímos' }, { label: 'las rosas rojas' }, { label: 'muy alegre' }],
        answer: [0, 1, 0, 1, 0, 1, 0, 1],
        explain: T('Los sintagmas nominales tienen un sustantivo como núcleo (vacaciones, compañero, empanadillas, rosas). «Dicho y hecho», «increíblemente veloz», «jugamos y reímos» y «muy alegre» no tienen sustantivo.', 'У именных групп ядро — существительное (vacaciones, compañero, empanadillas, rosas). В «dicho y hecho», «increíblemente veloz», «jugamos y reímos» и «muy alegre» существительного нет.') },
      { id: 'cas-sn-4', type: 'sort', q: T('¿Qué palabras pueden formar solas un sintagma nominal?', 'Какие слова могут сами по себе образовать именную группу?'),
        groups: [T('Sí (es un sustantivo)', 'Да (существительное)'), T('No', 'Нет')],
        items: [{ label: 'linces' }, { label: 'lenta' }, { label: 'alegría' }, { label: 'suavemente' }, { label: 'Silvia' }, { label: 'proteger' }, { label: 'hacia' }, { label: 'hoy' }, { label: 'cuidamos' }, { label: 'amable' }],
        answer: [0, 1, 0, 1, 0, 1, 1, 1, 1, 1],
        explain: T('Solo los sustantivos pueden formar solos un sintagma nominal: linces, alegría, Silvia. Lenta y amable son adjetivos; suavemente y hoy, adverbios; proteger y cuidamos, verbos; hacia, preposición.', 'Только существительные могут сами образовать именную группу: linces, alegría, Silvia. Lenta и amable — прилагательные; suavemente и hoy — наречия; proteger и cuidamos — глаголы; hacia — предлог.') },
      { id: 'cas-sn-5', type: 'number', q: T('¿Cuántos sintagmas nominales hay en «Iván es campeón olímpico»?', 'Сколько именных групп в «Iván es campeón olímpico» (Иван — олимпийский чемпион)?'),
        answer: 2,
        explain: T('Dos: «Iván» y «campeón olímpico».', 'Две: «Iván» и «campeón olímpico».') },
      { id: 'cas-sn-6', type: 'number', q: T('¿Cuántos sintagmas nominales hay en «Esa arquitecta diseñó una casa ecológica»?', 'Сколько именных групп в «Esa arquitecta diseñó una casa ecológica» (Эта архитектор спроектировала экодом)?'),
        answer: 2,
        explain: T('Dos: «esa arquitecta» y «una casa ecológica».', 'Две: «esa arquitecta» и «una casa ecológica».') },
      { id: 'cas-sn-7', type: 'choice', write: false, q: T('¿Cuál es el sintagma nominal en «Adoro estas deliciosas magdalenas caseras»?', 'Где именная группа в «Adoro estas deliciosas magdalenas caseras» (Обожаю эти вкусные домашние кексы)?'),
        options: [T('estas deliciosas magdalenas caseras', 'эти вкусные домашние кексы'), T('adoro estas', 'обожаю эти'), T('adoro deliciosas', 'обожаю вкусные')], answer: 0,
        explain: T('estas (det.) + deliciosas (compl.) + magdalenas (núcleo) + caseras (compl.). «Adoro» es un verbo.', 'estas (опр.) + deliciosas (доп.) + magdalenas (ядро) + caseras (доп.). «Adoro» — глагол.') },
      { id: 'cas-sn-8', type: 'choice', write: false, fig: casIcon('🍰'), q: T('Completa con un sustantivo: «una ___ de chocolate»', 'Вставь существительное: «una ___ de chocolate»'),
        options: [T('tarta', 'торт'), T('pasteles', 'пирожные'), T('batido', 'коктейль')], answer: 0,
        explain: T('«una» es femenino singular → el sustantivo también: una tarta de chocolate.', '«una» — женский род, ед. число → существительное тоже: una tarta de chocolate.') },
      { id: 'cas-sn-9', type: 'choice', write: false, fig: casIcon('🍌🍌'), q: T('Completa con un sustantivo: «dos ___ maduros»', 'Вставь существительное: «dos ___ maduros»'),
        options: [T('plátanos', 'банана'), T('manzanas', 'яблока'), T('plátano', 'банан')], answer: 0,
        explain: T('«maduros» es masculino plural → dos plátanos maduros.', '«maduros» — мужской род, мн. число → dos plátanos maduros.') },
      { id: 'cas-sn-10', type: 'choice', write: false, fig: casIcon('🔥'), q: T('Completa con un sustantivo: «el ___ de la chimenea»', 'Вставь существительное: «el ___ de la chimenea»'),
        options: [T('fuego', 'огонь'), T('leña', 'дрова'), T('fuegos', 'огни')], answer: 0,
        explain: T('«el» es masculino singular → el fuego de la chimenea.', '«el» — мужской род, ед. число → el fuego de la chimenea.') },
      { id: 'cas-sn-11', type: 'choice', write: false, fig: casPhoto('chihuahua'), q: T('«Una buena compañía»: «___ perrita es un animal muy tranquilo.» ¿Qué determinante encaja?', '«Хорошая компания»: «___ собачка — очень спокойное животное.» Какой определитель подходит?'),
        options: [T('Mi', 'Моя'), T('Unos', 'Какие-то (м. р., мн. ч.)'), T('Los', 'Эти (м. р., мн. ч.)')], answer: 0,
        explain: T('«perrita» es femenino singular: mi perrita (también: esta, la…).', '«perrita» — женский род, ед. число: mi perrita (также esta, la…).') },
      { id: 'cas-sn-12', type: 'choice', write: false, fig: casPhoto('chihuahua'), q: T('«Por ___ mañanas, se pasa mucho tiempo durmiendo en su manta.» ¿Qué determinante encaja?', '«По утрам она подолгу спит на своём пледе.» Какой определитель подходит?'),
        options: [T('las', 'эти (ж. р., мн. ч.)'), T('el', 'этот (м. р., ед. ч.)'), T('una', 'одна (ж. р., ед. ч.)')], answer: 0,
        explain: T('«mañanas» es femenino plural: por las mañanas.', '«mañanas» — женский род, мн. число: por las mañanas.') },
      { id: 'cas-sn-13', type: 'choice', write: false, fig: casPhoto('chihuahua'), q: T('«Cuando oye ruidos extraños, se esconde debajo de ___ muebles.» ¿Qué determinante encaja?', '«Когда слышит странные звуки, прячется под мебелью.» Какой определитель подходит?'),
        options: [T('los', 'эти (м. р., мн. ч.)'), T('la', 'эта (ж. р., ед. ч.)'), T('un', 'один (м. р., ед. ч.)')], answer: 0,
        explain: T('«muebles» es masculino plural: los muebles (también: unos, esos…).', '«muebles» — мужской род, мн. число: los muebles (также unos, esos…).') },
      { id: 'cas-sn-14', type: 'choice', write: false, q: T('¿Qué estructura tiene «cuatro importantes premios»?', 'Какая структура у «cuatro importantes premios»?'),
        options: [T('determinante + complemento + núcleo', 'определитель + дополнение + ядро'), T('determinante + núcleo + complemento', 'определитель + ядро + дополнение'), T('determinante + núcleo', 'определитель + ядро')], answer: 0,
        explain: T('cuatro (det.) + importantes (compl.) + premios (núcleo): el complemento va delante.', 'cuatro (опр.) + importantes (доп.) + premios (ядро): дополнение стоит впереди.') },
      { id: 'cas-sn-15', type: 'choice', write: false, q: T('¿Qué estructura tiene «las sábanas limpias»?', 'Какая структура у «las sábanas limpias»?'),
        options: [T('determinante + núcleo + complemento', 'определитель + ядро + дополнение'), T('determinante + complemento + núcleo', 'определитель + дополнение + ядро'), T('núcleo', 'ядро')], answer: 0,
        explain: T('las (det.) + sábanas (núcleo) + limpias (compl.).', 'las (опр.) + sábanas (ядро) + limpias (доп.).') },
      { id: 'cas-sn-16', type: 'choice', fig: casIcon('🥤🍫'), q: T('En «un delicioso batido de chocolate», ¿qué función tiene «delicioso»?', 'Какую роль играет «delicioso» в «un delicioso batido de chocolate»?'),
        options: [T('complemento', 'дополнение'), T('determinante', 'определитель'), T('núcleo', 'ядро')], answer: 0,
        explain: T('«delicioso» es un adjetivo: es complemento aunque vaya delante del núcleo «batido».', '«delicioso» — прилагательное: это дополнение, хотя стоит перед ядром «batido».') },
    ],
    gens: ['casSNRole', 'casSNParts', 'casTitular', 'casSNPic'],
  },
];

UNITS.cas4 = {
  id: 'cas4', subject: 'castellano', lang: 'es',
  storeKey: 'cas4-v1',
  kicker: T('Unidad 4', 'Раздел 4'),
  title: T('Mundo animal', 'Мир животных'),
  voice: 'es-ES',
  accents: ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ'],
  filler: ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas'],
  simCounts: [5, 4, 6, 5],
  topics: CAS4_TOPICS,
};
