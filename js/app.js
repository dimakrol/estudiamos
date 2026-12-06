/* Aplicación: navegación, sesiones de práctica, repaso, simulacro y progreso. */
'use strict';

/* ================= Almacenamiento ================= */
const Store = {
  KEY: null, // cada unidad guarda su progreso en su propia clave (unit.storeKey)
  data: null,
  blank: () => ({ topics: {}, q: {}, sims: [] }),
  read(key) {
    let d;
    try { d = JSON.parse(localStorage.getItem(key)) || this.blank(); } catch (e) { d = this.blank(); }
    ['topics', 'q'].forEach(k => { if (!d[k]) d[k] = {}; });
    if (!Array.isArray(d.sims)) d.sims = [];
    return d;
  },
  use(unit) {
    if (this.KEY === unit.storeKey) return;
    this.KEY = unit.storeKey;
    this.data = this.read(this.KEY);
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { /* sin almacenamiento */ } },
  reset() { this.data = this.blank(); this.save(); },
  topic(id) { return this.data.topics[id] || { best: 0, attempts: 0 }; },
  /* Caja de Leitner: 0 = hay que repasar … 5 = dominada */
  record(qid, ok) {
    const s = this.data.q[qid] || { box: 0, right: 0, wrong: 0, seen: false };
    s.seen = true;
    if (ok) { s.right++; s.box = Math.min(5, s.box + 1); } else { s.wrong++; s.box = 0; }
    s.last = Date.now();
    this.data.q[qid] = s;
  },
  weight(qid) {
    const s = this.data.q[qid];
    if (!s || !s.seen) return 3;
    if (s.box === 0 && s.wrong > 0) return 7;
    return [4, 3, 2, 1.2, 0.6, 0.4][s.box];
  },
};

/* ================= Utilidades de texto ================= */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Frase que se traduce al tocarla. */
function tr(t, cls = '', speak = false) {
  if (!t || !t.es) return '';
  const spk = speak && U && U.voice ? `<button class="spk" data-say="${esc(t.es)}" aria-label="Escuchar">🔊</button>` : '';
  return `<div class="tr ${cls}"><div class="es">${t.es}${spk}</div><div class="ru">${t.ru}</div></div>`;
}
/* Texto de botón: español + subtítulo ruso (visible con el modo RU). */
const bl = t => `<span class="b-es">${t.es}</span><span class="b-ru">${t.ru}</span>`;
const stars = n => `<span class="stars" aria-label="${n} estrellas">${[0, 1, 2].map(i => `<span class="${i < n ? 'on' : ''}">★</span>`).join('')}</span>`;
const starsFor = pct => pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
const app = () => document.getElementById('app');
const topicById = id => U.topics.find(t => t.id === id);

/* Unidad actual (U) y textos de la interfaz en su lengua (UI). */
let U = null;
let UI = UI_ES;
const uiFor = lang => ({ ...UI_ES, ...({ va: UI_VA, en: UI_EN }[lang] || {}) });
function setUnit(id) {
  U = UNITS[id] || null;
  if (U) { Store.use(U); UI = uiFor(U.lang); }
  return U;
}
const uh = (path = '') => `#/unidad/${U.id}${path ? '/' + path : ''}`; // enlace dentro de la unidad actual
const subjectOf = unit => SUBJECTS.find(s => s.id === unit.subject);

function readiness(unit = U, data = Store.data) {
  const v = unit.topics.map(t => (data.topics[t.id] || { best: 0 }).best);
  return Math.round(v.reduce((a, b) => a + b, 0) / v.length);
}

/* ================= Voz ================= */
const Voice = {
  all: [],
  init() {
    if (!('speechSynthesis' in window)) return;
    const load = () => { this.all = speechSynthesis.getVoices(); };
    load();
    speechSynthesis.onvoiceschanged = load;
  },
  /* lang: 'es-ES' o 'ca-ES' (U.voice). Primero la voz exacta, después cualquiera del idioma. */
  pick(lang) {
    const base = lang.slice(0, 2), norm = l => (l || '').replace('_', '-');
    return this.all.find(v => norm(v.lang) === lang) || this.all.find(v => norm(v.lang).startsWith(base)) || null;
  },
  say(text) {
    if (!('speechSynthesis' in window) || !U || !U.voice) return;
    speechSynthesis.cancel();
    const lang = U.voice;
    let t = text.replace(/_{2,}/g, ', ').replace(/→/g, ', ');
    if (lang.startsWith('es')) t = t.replace(/×/g, ' por ').replace(/ : /g, ' entre ');
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lang; u.rate = 0.9;
    const v = this.pick(lang);
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
};

/* ================= Traducciones (y su recuento en el simulacro) ================= */
function noteTranslation(es) {
  if (Session.cur && Session.cur.mode === 'sim' && !Session.cur.done) {
    Session.cur.trans++;
    Session.cur.transPhrases.add(es);
  }
}

document.addEventListener('click', e => {
  const spk = e.target.closest('.spk');
  if (spk) { e.stopPropagation(); Voice.say(spk.dataset.say); return; }
  const t = e.target.closest('.tr');
  if (t && !e.target.closest('button, a')) {
    t.classList.toggle('open');
    if (t.classList.contains('open')) noteTranslation(t.querySelector('.es').firstChild.textContent.trim());
  }
});

/* ================= Navegación ================= */
const routes = { '': renderSubjects, asignatura: renderSubject };
/* Dentro de una unidad: #/unidad/<id>/<ruta>/<arg> */
const unitRoutes = {
  '': renderUnit,
  tema: renderTopic,
  practica: id => Session.start('topic', id),
  repaso: () => Session.start('repaso'),
  escribe: () => Session.start('write'),
  simulacro: renderSimIntro,
  examen: () => Session.start('sim'),
  progreso: renderProgress,
};
const LEGACY = ['mates4', 'tema', 'practica', 'repaso', 'escribe', 'simulacro', 'examen', 'progreso']; // enlaces antiguos de Matemáticas

function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  Session.cur = null;
  if (window.speechSynthesis) speechSynthesis.cancel();
  let uid = null, sub = '', arg;
  if (parts[0] === 'unidad') [, uid, sub = '', arg] = parts;
  else if (LEGACY.includes(parts[0])) { uid = 'mates4'; sub = parts[0] === 'mates4' ? '' : parts[0]; arg = parts[1]; }
  if (uid && setUnit(uid)) (unitRoutes[sub] || renderUnit)(arg);
  else { U = null; UI = UI_ES; (routes[parts[0]] || renderSubjects)(parts[1]); }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

function topbar(back, title) {
  return `<header class="topbar">
    ${back ? `<a class="tb-back" href="${back}" aria-label="${UI.volver.es}">‹ ${bl(UI.volver)}</a>` : `<span class="tb-logo">△□○</span>`}
    <div class="tb-title">${title ? tr(title) : ''}</div>
    <button class="ru-mode" id="ruMode" aria-pressed="${document.body.classList.contains('ui-ru')}">RU</button>
  </header>`;
}

document.addEventListener('click', e => {
  if (e.target.closest('#ruMode')) {
    const on = document.body.classList.toggle('ui-ru');
    try { localStorage.setItem('tema4-ui-ru', on ? '1' : ''); } catch (err) { /* nada */ }
    document.querySelectorAll('#ruMode').forEach(b => b.setAttribute('aria-pressed', on));
    if (on) noteTranslation('[RU]');
  }
});

/* ================= Inicio: asignaturas ================= */

function renderSubjects() {
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  app().innerHTML = `${topbar(null, null)}
  <main class="wrap">
    <section class="hero">
      <h1>${tr(UI.hola)}</h1>
      ${tr(UI.eligeAsignatura)}
      <div class="hint">👆 ${tr(UI.toca)}</div>
    </section>
    <h2 class="sec">${tr(UI.asignaturas)}</h2>
    <div class="subjects">
      ${SUBJECTS.map(s => `<a class="subject-card" href="#/asignatura/${s.id}" style="--tc:${s.color}">
        <span class="sc-ic">${s.emoji}</span>
        <span class="sc-t">${bl(s.title)}</span>
        <span class="sc-d">${s.units.length ? bl(T(`${s.units.length} ${s.units.length === 1 ? 'tema' : 'temas'}`, `тем: ${s.units.length}`)) : bl(UI.pronto)}</span>
      </a>`).join('')}
    </div>
    ${standalone ? '' : `<div class="install">${tr(UI.instalar)}</div>`}
  </main>`;
}

function renderSubject(id) {
  const s = SUBJECTS.find(x => x.id === id);
  if (!s) return renderSubjects();
  UI = uiFor(s.lang);
  app().innerHTML = `${topbar('#/', s.title)}
  <main class="wrap">
    <section class="hero" style="background:${s.color}">
      <div class="kicker" style="font-size:34px;opacity:1">${s.emoji}</div>
      <h1>${tr(s.title)}</h1>
      ${tr(UI.eligeTema)}
    </section>
    <h2 class="sec">${tr(UI.temas)}</h2>
    ${s.units.length ? `<div class="units">${s.units.map(uid => {
      const u = UNITS[uid], r = readiness(u, Store.read(u.storeKey));
      return `<a class="unit-card" href="#/unidad/${uid}" style="--tc:${s.color}">
        <span class="uc-k">${bl(u.kicker)}</span>
        <span class="uc-t">${bl(u.title)}</span>
        <span class="uc-p"><span class="bar"><span style="width:${r}%"></span></span><b>${r}%</b></span>
      </a>`;
    }).join('')}</div>` : `<div class="empty">🚧 ${tr(UI.prontoLargo)}</div>`}
  </main>`;
}

/* ================= Unidad: temas ================= */
function renderUnit() {
  const r = readiness();
  const last = Store.data.sims[Store.data.sims.length - 1];
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const subj = subjectOf(U);
  app().innerHTML = `${topbar('#/asignatura/' + U.subject, null)}
  <main class="wrap">
    <section class="hero" style="background:${subj.color}">
      ${tr(T(`${subj.title.es} · ${U.kicker.es}`, `${subj.title.ru} · ${U.kicker.ru}`), 'kicker')}
      <h1>${tr(U.title)}</h1>
      <div class="ready">
        <div class="ready-row">${tr(UI.preparado, 'ready-label')}<b>${r}%</b></div>
        <div class="bar"><span style="width:${r}%"></span></div>
        ${last ? `<div class="ready-last">${bl(UI.ultimo)}: <b>${last.nota}/10</b></div>` : ''}
      </div>
      <div class="hint">👆 ${tr(UI.toca)}</div>
    </section>

    <h2 class="sec">${tr(UI.temas)}</h2>
    <div class="topics">
      ${U.topics.map((t, i) => {
        const s = Store.topic(t.id);
        return `<a class="topic-card" href="${uh('tema/' + t.id)}" style="--tc:${t.color}">
          <span class="tc-num">${i + 1}</span>
          <span class="tc-icon">${t.icon()}</span>
          <span class="tc-title">${bl(t.title)}</span>
          <span class="tc-meta">${stars(starsFor(s.best))}<span class="tc-pct">${s.attempts ? s.best + '%' : ''}</span></span>
        </a>`;
      }).join('')}
    </div>

    <div class="modes">
      <a class="mode-card repaso" href="${uh('repaso')}"><span class="mc-ic">🔁</span><span class="mc-t">${bl(UI.repaso)}</span><span class="mc-d">${bl(UI.repasoDesc)}</span></a>
      <a class="mode-card write" href="${uh('escribe')}"><span class="mc-ic">✍️</span><span class="mc-t">${bl(UI.escribeModo)}</span><span class="mc-d">${bl(UI.escribeModoDesc)}</span></a>
      <a class="mode-card sim" href="${uh('simulacro')}"><span class="mc-ic">📝</span><span class="mc-t">${bl(UI.simulacro)}</span><span class="mc-d">${bl(UI.simulacroDesc)}</span></a>
    </div>
    <a class="link-progress" href="${uh('progreso')}">📊 ${bl(UI.progreso)}</a>
    ${standalone ? '' : `<div class="install">${tr(UI.instalar)}</div>`}
  </main>`;
}

/* ================= Tema: teoría ================= */
function legend() {
  const tick = Fig.svg('<line x1="10" y1="30" x2="70" y2="30" class="line-s"/><line x1="37" y1="22" x2="37" y2="38" class="tick"/><line x1="43" y1="22" x2="43" y2="38" class="tick"/>', 80, 60);
  const right = Fig.svg('<path d="M15 50 L15 10 M15 50 L70 50" class="line-s"/><path d="M15 38 L27 38 L27 50" class="mk"/>', 80, 60);
  const par = Fig.svg('<line x1="5" y1="18" x2="75" y2="18" class="line-s"/><line x1="5" y1="44" x2="75" y2="44" class="line-s"/><path d="M34 13 L40 18 L34 23 M34 39 L40 44 L34 49" class="chev"/>', 80, 60);
  return `<div class="legend"><h3>${tr(UI.leyenda)}</h3>
    <div class="leg-row"><span class="leg-fig">${tick}</span>${tr(UI.leyLados)}</div>
    <div class="leg-row"><span class="leg-fig">${right}</span>${tr(UI.leyRecto)}</div>
    <div class="leg-row"><span class="leg-fig">${par}</span>${tr(UI.leyParalelos)}</div></div>`;
}

function renderBlock(b) {
  switch (b.t) {
    case 'h': return `<h2 class="th">${tr(b)}</h2>`;
    case 'p': return `<div class="tp">${tr(b, '', true)}</div>`;
    case 'tip': return `<div class="tip">💡 ${tr(b)}</div>`;
    case 'fig': return `<div class="tfig">${b.fig()}</div>`;
    case 'legend': return legend();
    case 'cards': return `<div class="cards">${b.items.map(c => `
      <div class="card">${c.fig ? `<div class="card-fig">${c.fig()}</div>` : ''}
        <div class="card-term">${tr(c.term, 'term', true)}</div>
        <div class="card-def">${tr(c.def)}</div></div>`).join('')}</div>`;
    case 'example': return `<div class="example"><h3>✏️ ${tr(b.title)}</h3>
      <div class="ex-body">${b.fig ? `<div class="ex-fig">${b.fig()}</div>` : ''}
      <ol class="ex-steps">${b.steps.map(s => `<li>${tr(s)}</li>`).join('')}</ol></div></div>`;
    case 'read': return `<div class="reading">${b.title ? `<div class="rd-h">${tr(b.title)}</div>` : ''}
      ${b.lines.map(l => `<div class="rd-l">${l.who ? `<span class="rd-who">${l.who}</span>` : ''}${tr(l, '', true)}</div>`).join('')}</div>`;
    default: return '';
  }
}

function renderTopic(id) {
  const t = topicById(id);
  if (!t) return renderUnit();
  const s = Store.topic(t.id);
  app().innerHTML = `${topbar(uh(), null)}
  <main class="wrap theory" style="--tc:${t.color}">
    <div class="t-head">
      <div class="t-icon">${t.icon()}</div>
      <div><h1>${tr(t.title, '', true)}</h1>
      <div class="t-meta">${t.pages ? `${bl(UI.pagina)} ${t.pages} · ` : ''}${stars(starsFor(s.best))}</div></div>
    </div>
    <div class="hint">👆 ${tr(UI.toca)}</div>
    ${t.theory.map(renderBlock).join('')}
    <div class="sticky-cta"><a class="btn big primary" href="${uh('practica/' + t.id)}">✍️ ${bl(UI.practicarTema)}</a></div>
  </main>`;
}

/* ================= Construcción de preguntas ================= */
function weightedSample(items, n, wfn) {
  const pool = items.slice(), out = [];
  while (out.length < n && pool.length) {
    const ws = pool.map(wfn), total = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * total, i = 0;
    while (r > ws[i] && i < ws.length - 1) { r -= ws[i]; i++; }
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

/* Fuentes: preguntas escritas a mano y generadores. */
function sourcesOf(topic) {
  return topic.questions.map(q => ({ id: q.id, topic: topic.id, q }))
    .concat([...new Set(topic.gens)].map(g => ({ id: 'gen:' + g, topic: topic.id, gen: g })));
}

function instantiate(src) {
  const base = src.gen ? GEN[src.gen]() : src.q;
  const q = { ...base, id: src.id, topic: src.topic };
  if (base.strictAccents || (topicById(src.topic) || {}).strictAccents) q.strict = true; // Escribe: tildes exactas
  q.figHtml = typeof base.fig === 'function' ? base.fig() : base.fig || '';
  if (q.type === 'choice') {
    const idx = q.options.map((_, i) => i);
    q.order = q.keep || q.options.length <= 2 ? idx : Rnd.shuffle(idx);
  }
  if (q.type === 'sort') q.itemOrder = Rnd.shuffle(q.items.map((_, i) => i));
  if (q.type === 'split') Object.assign(q, splitParse(q.word), { answer: splitParse(q.word).breaks });
  return q;
}

/* Modo «Escribe»: las preguntas de elegir se convierten en preguntas para escribir
   cuando la respuesta correcta es un término corto (no un dibujo, no Sí/No, no una frase). */
function writeVersion(src) {
  for (let k = 0; k < (src.gen ? 4 : 1); k++) {
    const q = instantiate(src);
    if (q.type === 'number') return q;
    if (q.type !== 'choice') return null;
    const o = q.options[q.answer], es = o.es ? o.es.trim() : '';
    if (q.write !== false && (q.write || q.listen || (!o.fig && q.options.length > 2 && es && es.split(/\s+/).length <= 3 && !/[.…]$/.test(es))))
      return { ...q, type: 'text', answer: es, answerT: T(es, o.ru), q: q.writeQ || q.q, figHtml: q.listen ? '' : q.figHtml };
  }
  return null;
}

/* Comparación de respuestas escritas: sin mayúsculas, sin artículos, en cualquier orden.
   Devuelve 'exact', 'casi' (bien, pero con fallos de tildes o de plural) o false. */
const noTilde = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
function wordKey(str, loose) {
  let w = String(str).toLowerCase().normalize('NFC').replace(/[’`´]/g, "'");
  if (loose) w = w.replace(/n't\b/g, 'nt'); // inglés: «dont» por «don't» cuenta como casi
  w = w.replace(/'/g, "' ")
    .replace(/[¿?¡!.,;:«»"()]/g, ' ').split(/\s+/).filter(Boolean);
  const core = w.filter(x => !(U.filler || []).includes(noTilde(x)));
  w = core.length ? core : w;
  // loose: sin tildes ni plural (en inglés sin quitar la -s: her / hers, your / yours son respuestas distintas)
  return (loose ? w.map(x => (U.lang === 'en' ? noTilde(x) : noTilde(x).replace(/s$/, ''))) : w).sort().join(' ');
}
function textMatch(answer, typed, strict) { // strict: sin «casi» (una tilde de más o de menos es un error)
  if (!typed) return false;
  if (wordKey(answer) === wordKey(typed)) return 'exact';
  if (!strict && wordKey(answer, true) === wordKey(typed, true)) return 'casi';
  return false;
}

/* Tipo «split» (partición a final de línea). La palabra se escribe con «-» en cada sitio
   donde se puede partir: 'con-ta-mi-na-ció', 'il·-lu-sió', 'idea' (no se puede partir).
   Unidades = letras que se muestran juntas («l·» va con su punto); huecos = entre unidad i e i+1. */
function splitParse(word) {
  const units = [], breaks = [];
  for (const ch of word) {
    if (ch === '-') breaks.push(units.length - 1);
    else if (ch === '·' && units.length) units[units.length - 1] += ch;
    else units.push(ch);
  }
  return { units, breaks };
}
function splitShow(units, gaps) { // palabra con guiones en los huecos indicados
  return units.map((u, i) => (gaps.includes(i) ? u.replace('·', '') + '-' : u)).join('');
}

function interleave(list) { // evita dos preguntas seguidas del mismo tema
  const out = [], rest = list.slice();
  while (rest.length) {
    const prev = out[out.length - 1];
    let i = rest.findIndex(x => !prev || x.topic !== prev.topic);
    if (i < 0) i = 0;
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

function buildQuestions(mode, topicId) {
  if (mode === 'topic') {
    const t = topicById(topicId);
    const hand = weightedSample(t.questions.map(q => ({ id: q.id, topic: t.id, q })), 7, s => Store.weight(s.id));
    const gens = t.gens.map(g => ({ id: 'gen:' + g, topic: t.id, gen: g }));
    return Rnd.shuffle(hand.concat(gens)).map(instantiate);
  }
  if (mode === 'repaso') {
    const all = U.topics.flatMap(sourcesOf);
    return interleave(Rnd.shuffle(weightedSample(all, 10, s => Store.weight(s.id)))).map(instantiate);
  }
  if (mode === 'write') {
    const all = U.topics.flatMap(sourcesOf);
    const out = [];
    for (const src of weightedSample(all, all.length, s => Store.weight(s.id))) {
      const q = writeVersion(src);
      if (q) out.push(q);
      if (out.length >= 10) break;
    }
    return interleave(Rnd.shuffle(out));
  }
  // simulacro: 20 preguntas repartidas entre los temas (unit.simCounts)
  const picked = U.topics.flatMap((t, i) => Rnd.shuffle(sourcesOf(t)).slice(0, U.simCounts[i]));
  return interleave(Rnd.shuffle(picked)).map(instantiate);
}

/* ================= Sesión ================= */
const Session = {
  cur: null,

  start(mode, topicId) {
    if (mode === 'topic' && !topicById(topicId)) return renderUnit();
    const qs = buildQuestions(mode, topicId);
    this.cur = { mode, topicId, queue: qs.map(q => ({ q, retry: false })), i: 0, total: qs.length, correct: 0,
      trans: 0, transPhrases: new Set(), log: [], done: false };
    this.show();
  },

  backHref() { return this.cur.mode === 'topic' ? uh('tema/' + this.cur.topicId) : uh(); },

  title() {
    const c = this.cur;
    if (c.mode === 'topic') return topicById(c.topicId).title;
    return c.mode === 'sim' ? UI.simulacro : c.mode === 'write' ? UI.escribeModo : UI.repaso;
  },

  show() {
    const c = this.cur, item = c.queue[c.i], q = item.q;
    c.answer = null;
    const t = topicById(q.topic);
    const n = Math.min(c.i + 1, c.queue.length);
    const pct = Math.round(c.i / c.queue.length * 100);
    app().innerHTML = `${topbar(this.backHref(), this.title())}
    <main class="wrap session ${c.mode}" style="--tc:${t.color}">
      <div class="progress"><div class="bar"><span style="width:${pct}%"></span></div>
        <span class="pnum">${n} / ${c.queue.length}</span></div>
      <article class="qcard" id="qcard">
        <div class="qtop"><span class="qtopic">${bl(t.title)}</span>
          <button class="ru-q" id="ruQ" aria-label="${UI.ruBtn.es}">RU</button></div>
        ${item.retry ? `<div class="retry-note">↻ ${tr(UI.repetida)}</div>` : ''}
        <div class="qtext">${tr(q.q, '', !q.listen)}</div>
        ${q.listen ? `<div class="listen"><button class="btn big listen-btn" id="listenBtn" data-say="${esc(q.listen)}">🔊 ${bl(UI.escuchar)}</button></div>` : ''}
        ${q.figHtml ? `<div class="qfig">${q.figHtml}</div>` : ''}
        <div class="qbody">${this.body(q)}</div>
        <div class="feedback" id="fb" hidden></div>
        <div class="actions"><button class="btn big primary" id="go" disabled>${bl(c.mode === 'sim' ? UI.siguiente : UI.comprobar)}</button></div>
      </article>
    </main>`;
    this.bind(q);
  },

  body(q) {
    if (q.type === 'choice') {
      const hasFig = q.options.some(o => o.fig);
      return `<div class="opts ${hasFig ? 'fig-opts' : ''}">${q.order.map((oi, k) => {
        const o = q.options[oi];
        const inner = o.fig ? `<span class="opt-fig">${o.fig()}</span><span class="opt-letter">${'ABCD'[k]}</span>` : bl(o);
        return `<button class="opt" data-i="${oi}">${inner}</button>`;
      }).join('')}</div>`;
    }
    if (q.type === 'number') {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫'];
      return `<div class="numwrap"><div class="numdisp" id="nd" aria-live="polite"><span class="nd-val" id="ndv"></span><span class="nd-unit">${q.unit || ''}</span></div>
        <div class="keypad">${keys.map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}</div></div>`;
    }
    if (q.type === 'text') {
      return `<div class="txtwrap">
        <input id="txt" class="txtin" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="${esc(UI.escribeAqui.es)}">
        <div class="accents">${U.accents.map(ch => `<button class="key acc" data-ch="${ch}">${ch}</button>`).join('')}</div>
        <button class="btn hint-btn" id="hintBtn">💡 ${bl(UI.pista)}</button>
        <div class="pista" id="pista" hidden>${esc(q.answer).replace(/\S/g, (ch, i) => (i === 0 || /\s/.test(q.answer[i - 1]) ? ch : '_'))}</div>
      </div>`;
    }
    if (q.type === 'split') {
      return `<p class="sort-hint">${tr(UI.tocaPartir)}</p>
        <div class="split" id="split">${q.units.map((u, i) => `<span class="sl">${esc(u)}</span>${i < q.units.length - 1 ? `<button class="gap" data-g="${i}" aria-label="${i + 1}"><span>-</span></button>` : ''}`).join('')}</div>
        <div class="split-none"><button class="btn" id="noSplit">🚫 ${bl(UI.noPartir)}</button></div>`;
    }
    if (q.type === 'sort') {
      return `<p class="sort-hint">${tr(UI.tocaGrupo)}</p><div class="sort">${q.itemOrder.map(ii => {
        const it = q.items[ii];
        return `<div class="sitem ${it.fig ? '' : 'no-fig'}" data-item="${ii}">${it.fig ? `<div class="s-fig">${it.fig()}</div>` : ''}<div class="s-label">${it.label}</div>
          <div class="chips">${q.groups.map((g, gi) => `<button class="chip" data-g="${gi}">${bl(g)}</button>`).join('')}</div></div>`;
      }).join('')}</div>`;
    }
    return '';
  },

  bind(q) {
    const card = document.getElementById('qcard'), go = document.getElementById('go');
    const c = this.cur;
    if (q.listen) { // «Listen and choose / write»: se oye al empezar y cada vez que se toca el botón
      document.getElementById('listenBtn').onclick = () => Voice.say(q.listen);
      Voice.say(q.listen);
    }
    document.getElementById('ruQ').onclick = () => {
      card.classList.toggle('show-ru');
      if (card.classList.contains('show-ru')) noteTranslation(q.q.es);
    };
    if (q.type === 'choice') {
      card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (c.locked) return;
        card.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); c.answer = +b.dataset.i; go.disabled = false;
      });
    }
    if (q.type === 'number') {
      let val = '';
      const v = document.getElementById('ndv');
      card.querySelectorAll('.key').forEach(b => b.onclick = () => {
        if (c.locked) return;
        const k = b.dataset.k;
        if (k === '⌫') val = val.slice(0, -1);
        else if (k === ',') { if (val && !val.includes(',')) val += ','; }
        else if (val.length < 6) val = val === '0' ? k : val + k;
        v.textContent = val; c.answer = val === '' ? null : val; go.disabled = val === '' || val.endsWith(',');
      });
    }
    if (q.type === 'text') {
      const inp = document.getElementById('txt');
      const upd = () => { c.answer = inp.value.trim() || null; go.disabled = !c.answer; };
      inp.oninput = upd;
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!go.disabled) go.click(); } };
      card.querySelectorAll('.acc').forEach(b => {
        b.onpointerdown = e => e.preventDefault(); // no quitar el foco del campo
        b.onclick = () => {
          if (c.locked) return;
          const st = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? st;
          inp.value = inp.value.slice(0, st) + b.dataset.ch + inp.value.slice(en);
          const p = st + b.dataset.ch.length;
          inp.focus(); inp.setSelectionRange(p, p); upd();
        };
      });
      document.getElementById('hintBtn').onclick = e => {
        e.currentTarget.style.display = 'none';
        document.getElementById('pista').hidden = false;
      };
    }
    if (q.type === 'split') {
      const gaps = new Set(), none = document.getElementById('noSplit');
      const upd = () => {
        c.answer = none.classList.contains('sel') ? [] : gaps.size ? [...gaps].sort((x, y) => x - y) : null;
        go.disabled = c.answer == null;
      };
      card.querySelectorAll('.gap').forEach(b => b.onclick = () => {
        if (c.locked) return;
        const g = +b.dataset.g;
        if (gaps.has(g)) gaps.delete(g); else gaps.add(g);
        b.classList.toggle('sel', gaps.has(g));
        none.classList.remove('sel'); upd();
      });
      none.onclick = () => {
        if (c.locked) return;
        gaps.clear(); card.querySelectorAll('.gap').forEach(x => x.classList.remove('sel'));
        none.classList.toggle('sel'); upd();
      };
    }
    if (q.type === 'sort') {
      c.answer = {};
      card.querySelectorAll('.sitem').forEach(si => si.querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
        if (c.locked) return;
        si.querySelectorAll('.chip').forEach(x => x.classList.remove('sel'));
        ch.classList.add('sel'); si.classList.add('done');
        c.answer[si.dataset.item] = +ch.dataset.g;
        go.disabled = Object.keys(c.answer).length < q.items.length;
      }));
    }
    c.locked = false;
    go.onclick = () => (c.locked ? this.next() : this.check(q));
  },

  isRight(q, a) {
    if (a == null) return false;
    if (q.type === 'choice') return a === q.answer;
    if (q.type === 'number') return Math.abs(parseFloat(String(a).replace(',', '.')) - q.answer) < 1e-9;
    if (q.type === 'sort') return q.answer.every((g, i) => a[i] === g);
    if (q.type === 'text') return !!textMatch(q.answer, a, q.strict);
    if (q.type === 'split') return a.join() === q.answer.join();
    return false;
  },

  answerText(q, a) {
    if (a == null) return UI.sinRespuesta;
    if (q.type === 'choice') { const o = q.options[a], L = 'ABCD'[q.order.indexOf(a)]; return o.fig && !o.es ? T(`${UI.opcion.es} ${L}`, `${UI.opcion.ru} ${L}`) : o; }
    if (q.type === 'number') { const s = String(a).replace('.', ',') + (q.unit ? (q.unit === '°' ? '°' : ' ' + q.unit) : ''); return T(s, s); }
    if (q.type === 'text') return a === q.answer ? q.answerT : T(esc(a), esc(a));
    if (q.type === 'split') {
      if (!a.length) return UI.noPartir;
      const w = splitShow(q.units, a);
      return T(w, w);
    }
    if (q.type === 'sort') {
      const parts = q.items.map((it, i) => ({ es: `${it.label}: ${q.groups[a[i]] ? q.groups[a[i]].es : '—'}`, ru: `${it.label}: ${q.groups[a[i]] ? q.groups[a[i]].ru : '—'}` }));
      return T(parts.map(p => p.es).join(' · '), parts.map(p => p.ru).join(' · '));
    }
    return T('', '');
  },

  check(q) {
    const c = this.cur, item = c.queue[c.i], a = c.answer;
    const ok = this.isRight(q, a);
    c.locked = true;
    if (!item.retry) {
      Store.record(q.id, ok);
      if (ok) c.correct++;
      c.log.push({ q, a, ok });
    }
    if (c.mode === 'sim') { Store.save(); return this.next(); }
    if (!ok && !item.retry) {
      const again = { ...q };
      if (q.type === 'choice' && !q.keep && q.options.length > 2) again.order = Rnd.shuffle(q.order);
      if (q.type === 'sort') again.itemOrder = Rnd.shuffle(q.itemOrder);
      c.queue.push({ q: again, retry: true });
    }
    Store.save();

    const card = document.getElementById('qcard');
    card.classList.add(ok ? 'is-ok' : 'is-bad');
    if (q.type === 'choice') {
      card.querySelectorAll('.opt').forEach(b => {
        const i = +b.dataset.i;
        if (i === q.answer) b.classList.add('right');
        else if (i === a) b.classList.add('wrong');
        b.disabled = true;
      });
    }
    if (q.type === 'number') document.getElementById('nd').classList.add(ok ? 'right' : 'wrong');
    if (q.type === 'text') {
      const inp = document.getElementById('txt');
      inp.disabled = true; inp.classList.add(ok ? 'right' : 'wrong'); inp.blur();
      card.querySelectorAll('.acc, #hintBtn').forEach(b => { b.disabled = true; });
    }
    if (q.type === 'split') {
      card.querySelectorAll('.gap').forEach(b => {
        const g = +b.dataset.g, should = q.answer.includes(g), sel = a.includes(g);
        b.disabled = true;
        if (sel) b.classList.add(should ? 'right' : 'wrong');
        else if (should) b.classList.add('missed');
      });
      const none = document.getElementById('noSplit');
      none.disabled = true;
      if (!q.answer.length) none.classList.add(a.length ? 'missed' : 'right');
      else if (!a.length) none.classList.add('wrong');
    }
    if (q.type === 'sort') {
      card.querySelectorAll('.sitem').forEach(si => {
        const ii = +si.dataset.item, good = a[ii] === q.answer[ii];
        si.classList.add(good ? 'right' : 'wrong');
        si.querySelectorAll('.chip').forEach(ch => { ch.disabled = true; if (+ch.dataset.g === q.answer[ii]) ch.classList.add('should'); });
      });
    }
    const correctText = q.type === 'sort' ? null : this.answerText(q, q.answer);
    const casi = q.type === 'text' && textMatch(q.answer, a, q.strict) === 'casi';
    const tilde = q.type === 'text' && q.strict && !ok && textMatch(q.answer, a) === 'casi';
    const fb = document.getElementById('fb');
    fb.hidden = false;
    fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<div class="fb-title">${ok ? '✅' : '❌'} ${tr(ok ? Rnd.pick([UI.correcto, UI.muyBien]) : UI.incorrecto)}</div>
      ${!ok && correctText ? `<div class="fb-ans">${tr(UI.laRespuesta)} <b>${tr(correctText)}</b></div>` : ''}
      ${casi ? `<div class="fb-ans">${tr(UI.fijate)} <b>${esc(q.answer)}</b></div>` : ''}
      ${tilde ? `<div class="fb-ans">${tr(UI.ojoTilde)}</div>` : ''}
      ${q.explainFig ? `<div class="fb-fig">${q.explainFig}</div>` : ''}
      <div class="fb-exp">${tr(q.explain)}</div>`;
    const go = document.getElementById('go');
    go.innerHTML = bl(c.i + 1 >= c.queue.length ? UI.terminar : UI.siguiente);
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  next() {
    const c = this.cur;
    c.i++;
    if (c.i >= c.queue.length) return this.finish();
    this.show();
    window.scrollTo(0, 0);
  },

  finish() {
    const c = this.cur;
    c.done = true;
    const pct = Math.round(c.correct / c.total * 100);
    let extra = '';
    if (c.mode === 'topic') {
      const s = Store.topic(c.topicId);
      Store.data.topics[c.topicId] = { best: Math.max(s.best, pct), attempts: s.attempts + 1, last: pct };
    }
    if (c.mode === 'sim') {
      const nota = Math.round(c.correct / c.total * 20) / 2;
      Store.data.sims.push({ date: Date.now(), correct: c.correct, total: c.total, nota, trans: c.trans });
      Store.data.sims = Store.data.sims.slice(-20);
      const wrong = c.log.filter(l => !l.ok);
      extra = `<div class="nota">${tr(UI.nota)}<b>${String(nota).replace('.', ',')} / 10</b></div>
        <div class="trans-box"><div class="tb-row">${tr(UI.traducciones)}<b>${c.trans}</b></div>
          ${c.transPhrases.size ? `<div class="tp-list">${tr(UI.frasesTraducidas)}<ul>${[...c.transPhrases].filter(p => p !== '[RU]').map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}</div>
        ${wrong.length ? `<h2 class="sec">${tr(UI.errores)}</h2><div class="review">${wrong.map(l => `
          <div class="rv"><div class="rv-q">${tr(l.q.q)}</div>
            ${l.q.figHtml ? `<div class="rv-fig">${l.q.figHtml}</div>` : ''}
            <div class="rv-a bad">${bl(UI.tuRespuesta)} ${tr(this.answerText(l.q, l.a))}</div>
            ${l.q.type !== 'sort' ? `<div class="rv-a ok">${bl(UI.laRespuesta)} ${tr(this.answerText(l.q, l.q.answer))}</div>` : ''}
            <div class="rv-exp">💡 ${tr(l.q.explain)}</div></div>`).join('')}</div>` : ''}`;
    }
    Store.save();
    const st = starsFor(pct);
    const msg = pct >= 90 ? UI.muyBien : pct >= 60 ? UI.casi : UI.sigue;
    const again = uh(c.mode === 'topic' ? 'practica/' + c.topicId : c.mode === 'sim' ? 'examen' : c.mode === 'write' ? 'escribe' : 'repaso');
    app().innerHTML = `${topbar(this.backHref(), this.title())}
    <main class="wrap result">
      <div class="res-card ${st === 3 ? 'party' : ''}">
        <div class="res-stars">${stars(st)}</div>
        <div class="res-pct">${pct}%</div>
        <div class="res-sub">${c.correct} / ${c.total} ${bl(UI.aciertos)}</div>
        <div class="res-msg">${tr(msg)}</div>
        ${extra}
        <div class="res-actions">
          <a class="btn big primary" href="${again}" onclick="if(location.hash==='${again}'){render();return false;}">↻ ${bl(UI.otraVez)}</a>
          ${c.mode === 'topic' ? `<a class="btn big" href="${uh('tema/' + c.topicId)}">📖 ${bl(UI.teoria)}</a>` : ''}
          <a class="btn big" href="${uh()}">🏠 ${bl(UI.temas)}</a>
        </div>
      </div>
    </main>`;
  },
};

/* ================= Simulacro: portada ================= */
function renderSimIntro() {
  app().innerHTML = `${topbar(uh(), UI.simulacro)}
  <main class="wrap sim-intro">
    <div class="res-card">
      <div class="big-ic">📝</div>
      <h1>${tr(UI.simulacro)}</h1>
      ${tr(UI.simulacroDesc)}
      ${tr(UI.simAviso)}
      <div class="res-actions"><a class="btn big primary" href="${uh('examen')}">▶ ${bl(UI.empezar)}</a></div>
    </div>
  </main>`;
}

/* ================= Progreso ================= */
function renderProgress() {
  const fmt = d => new Date(d).toLocaleDateString(({ va: 'ca-ES', en: 'en-GB' }[U.lang] || 'es-ES'), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const sims = Store.data.sims.slice().reverse();
  const r = readiness();
  app().innerHTML = `${topbar(uh(), UI.progreso)}
  <main class="wrap progress-page">
    <div class="ready big"><div class="ready-row">${tr(UI.preparado, 'ready-label')}<b>${r}%</b></div>
      <div class="bar"><span style="width:${r}%"></span></div></div>
    <div class="ptable">
      ${U.topics.map(t => {
        const s = Store.topic(t.id);
        return `<a class="prow" href="${uh('tema/' + t.id)}" style="--tc:${t.color}">
          <span class="pr-ic">${t.icon()}</span><span class="pr-t">${bl(t.title)}</span>
          <span class="pr-s">${stars(starsFor(s.best))}</span>
          <span class="pr-n"><small>${bl(UI.mejor)}</small> ${s.attempts ? s.best + '%' : '—'}<br><small>${bl(UI.intentos)}</small> ${s.attempts}</span></a>`;
      }).join('')}
    </div>
    <h2 class="sec">${tr(UI.historial)}</h2>
    ${sims.length ? `<div class="sims">${sims.map(s => `<div class="sim-row"><span>${fmt(s.date)}</span><b>${String(s.nota).replace('.', ',')}/10</b><span>${s.correct}/${s.total}</span><span>RU: ${s.trans}</span></div>`).join('')}</div>` : tr(UI.ninguno)}
    <button class="btn danger" id="reset">🗑 ${bl(UI.borrar)}</button>
  </main>`;
  document.getElementById('reset').onclick = () => {
    if (confirm(`${UI.borrarSeguro.es}\n${UI.borrarSeguro.ru}`)) { Store.reset(); renderProgress(); }
  };
}

/* ================= Arranque ================= */
Voice.init();
try { if (localStorage.getItem('tema4-ui-ru')) document.body.classList.add('ui-ru'); } catch (e) { /* nada */ }
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
