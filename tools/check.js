#!/usr/bin/env node
/* Comprobación estática del contenido: node tools/check.js
   Carga los scripts de index.html (menos app.js) en un sandbox y revisa los invariantes:
   ficheros en index.html y sw.js, unidades, temas, preguntas, generadores, traducciones.
   No forma parte del sitio (no va en ASSETS). Sin dependencias. Código de salida 1 si hay errores. */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
const GEN_RUNS = 25; // llamadas a cada generador

/* ---------- 1. Ficheros: index.html, sw.js ---------- */
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const sw = read('sw.js');
const assets = [...(sw.match(/const ASSETS = \[([\s\S]*?)\];/) || [, ''])[1].matchAll(/'([^']+)'/g)].map(m => m[1].replace(/^\.\//, ''));
const cache = (sw.match(/const CACHE = '([^']+)'/) || [])[1];

if (scripts[scripts.length - 1] !== 'js/app.js') err('index.html', 'js/app.js debe ser el último script');
for (const s of scripts) {
  if (!fs.existsSync(path.join(ROOT, s))) err('index.html', `no existe ${s}`);
  if (!assets.includes(s)) err('sw.js', `${s} está en index.html pero no en ASSETS`);
}
for (const a of assets) if (a && !fs.existsSync(path.join(ROOT, a))) err('sw.js', `ASSETS: no existe ${a}`);
for (const f of fs.readdirSync(path.join(ROOT, 'js/units')).filter(f => f.endsWith('.js'))) {
  if (!scripts.includes('js/units/' + f)) err('index.html', `falta <script src="js/units/${f}">`);
}
const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
for (const c of css) if (!assets.includes(c)) err('sw.js', `${c} no está en ASSETS`);

/* CACHE: si cambió algún fichero del sitio respecto a HEAD, CACHE también debe cambiar. */
try {
  const changed = execSync('git diff --name-only HEAD', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
  const site = changed.filter(f => assets.includes(f) && f !== 'sw.js');
  const oldCache = (execSync('git show HEAD:sw.js', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).match(/const CACHE = '([^']+)'/) || [])[1];
  if (site.length && oldCache === cache) err('sw.js', `CACHE sigue siendo '${cache}' y han cambiado: ${site.join(', ')}`);
} catch (e) { warn('git', 'no se pudo comparar CACHE con HEAD'); }

/* ---------- 2. Cargar los datos ---------- */
const code = scripts.filter(s => s !== 'js/app.js').map(read).join('\n;\n') +
  '\n;({ SUBJECTS, UNITS, GEN, Rnd, Fig, T, UI: { es: UI_ES, va: typeof UI_VA !== "undefined" ? UI_VA : null, en: typeof UI_EN !== "undefined" ? UI_EN : null } })';
let D;
try { D = vm.runInNewContext(code, { console }, { filename: 'site-scripts.js' }); } catch (e) {
  console.error('✖ Los scripts no cargan:', e.stack || e);
  process.exit(1);
}
const { SUBJECTS, UNITS, GEN, UI } = D;

/* ---------- utilidades ---------- */
const isT = t => t && typeof t === 'object' && typeof t.es === 'string' && t.es.trim() !== '' && typeof t.ru === 'string' && t.ru.trim() !== '';
/* Imágenes (<img src>) dentro de un HTML: el fichero existe y está en ASSETS (sin red). */
const checkImgs = (where, html) => {
  for (const [, src] of String(html).matchAll(/<img[^>]*\ssrc="([^"]+)"/g)) {
    if (!fs.existsSync(path.join(ROOT, src))) err(where, `no existe la imagen ${src}`);
    else if (!assets.includes(src)) err(where, `la imagen ${src} no está en ASSETS de sw.js`);
  }
};
const callFig = (where, f) => {
  if (f == null) return;
  if (typeof f === 'string') return checkImgs(where, f);
  if (typeof f !== 'function') return err(where, 'fig/icon debe ser función o string');
  try { const out = f(); if (typeof out !== 'string' || !out) err(where, 'fig/icon no devuelve HTML'); else checkImgs(where, out); } catch (e) { err(where, `fig/icon lanza: ${e.message}`); }
};
/* Recorre un objeto: todo lo que tiene «es» o «ru» debe ser un T() completo. */
function walkT(where, v, lang, seen = new Set()) {
  if (!v || typeof v !== 'object' || seen.has(v)) return;
  seen.add(v);
  if ('es' in v || 'ru' in v) {
    if (!isT(v)) err(where, `texto sin traducción: ${JSON.stringify({ es: v.es, ru: v.ru }).slice(0, 120)}`);
    else if ((lang === 'va' || lang === 'en') && /[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/.test(v.es)) warn(where, `apóstrofo recto en «${v.es.slice(0, 60)}» (usa ’)`);
  }
  for (const k of Object.keys(v)) if (typeof v[k] === 'object') walkT(where, v[k], lang, seen);
}

const QTYPES = ['choice', 'number', 'sort', 'split'];
function checkQuestion(where, q, lang, fromGen) {
  if (!q || typeof q !== 'object') return err(where, 'no es un objeto');
  if (!QTYPES.includes(q.type)) return err(where, `type desconocido: ${q.type}`);
  if (!isT(q.q)) err(where, 'q debe ser T(texto, ru)');
  if (q.explain === undefined) warn(where, 'sin explain');
  else if (!isT(q.explain)) err(where, 'explain debe ser T(texto, ru)');
  callFig(where + '.fig', q.fig);
  if (q.explainFig != null) { if (typeof q.explainFig !== 'string') err(where, 'explainFig debe ser string HTML'); else checkImgs(where + '.explainFig', q.explainFig); }
  if (q.type === 'choice') {
    if (!Array.isArray(q.options) || q.options.length < 2) return err(where, 'choice: options necesita ≥2 elementos');
    if (q.options.length > 4) err(where, 'choice: más de 4 opciones (letras A–D)');
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(where, `choice: answer ${q.answer} fuera de options`);
    q.options.forEach((o, i) => {
      if (!o.fig && !isT(o)) err(`${where}.options[${i}]`, 'opción sin T() ni fig');
      callFig(`${where}.options[${i}]`, o.fig);
    });
    const es = q.options.map(o => o.es).filter(Boolean);
    if (new Set(es).size !== es.length) err(where, `choice: opciones repetidas (${es.join(' | ')})`);
    if (q.listen !== undefined && (typeof q.listen !== 'string' || !q.listen)) err(where, 'listen debe ser un string');
    if (q.writeQ !== undefined && !isT(q.writeQ)) err(where, 'writeQ debe ser T()');
  }
  if (q.type === 'number' && typeof q.answer !== 'number') err(where, 'number: answer debe ser número');
  if (q.type === 'sort') {
    if (!Array.isArray(q.groups) || q.groups.length < 2) err(where, 'sort: groups necesita ≥2');
    if (!Array.isArray(q.items) || !q.items.length) return err(where, 'sort: items vacío');
    if (!Array.isArray(q.answer) || q.answer.length !== q.items.length) return err(where, 'sort: answer debe tener un grupo por item');
    q.answer.forEach((g, i) => { if (!Number.isInteger(g) || g < 0 || g >= q.groups.length) err(where, `sort: answer[${i}]=${g} fuera de groups`); });
    q.items.forEach((it, i) => { if (typeof it.label !== 'string' || !it.label) err(`${where}.items[${i}]`, 'sort: item sin label'); callFig(`${where}.items[${i}]`, it.fig); });
  }
  if (q.type === 'split') {
    if (typeof q.word !== 'string' || !q.word.replace(/[-·]/g, '')) err(where, 'split: word vacío');
    else if (/^-|-$|--/.test(q.word)) err(where, `split: guiones mal puestos en «${q.word}»`);
  }
  if (fromGen && q.id) warn(where, 'el generador no debe poner id (lo pone la app)');
}

/* ---------- 3. Interfaz ---------- */
for (const [lang, dict] of Object.entries(UI)) {
  if (!dict) continue;
  for (const [k, v] of Object.entries(dict)) {
    if (!isT(v)) err(`UI_${lang.toUpperCase()}.${k}`, 'debe ser T(texto, ru)');
    if (lang !== 'es' && !(k in UI.es)) warn(`UI_${lang.toUpperCase()}.${k}`, 'clave que no existe en UI_ES');
  }
}

/* ---------- 4. Asignaturas y unidades ---------- */
const listed = new Set();
for (const s of SUBJECTS) {
  if (!isT(s.title)) err(`SUBJECTS.${s.id}`, 'title debe ser T()');
  if (!UI[s.lang]) err(`SUBJECTS.${s.id}`, `no hay diccionario UI para lang '${s.lang}'`);
  for (const uid of s.units) {
    listed.add(uid);
    if (!UNITS[uid]) err(`SUBJECTS.${s.id}`, `la unidad '${uid}' no está registrada en UNITS`);
    else if (UNITS[uid].subject !== s.id) err(`UNITS.${uid}`, `subject '${UNITS[uid].subject}' ≠ '${s.id}'`);
  }
}

const storeKeys = new Map(), qids = new Map();
for (const [uid, u] of Object.entries(UNITS)) {
  const W = `UNITS.${uid}`;
  if (!listed.has(uid)) err(W, 'no está en ningún SUBJECTS[].units');
  if (u.id !== uid) err(W, `id '${u.id}' ≠ clave '${uid}'`);
  for (const k of ['subject', 'lang', 'storeKey', 'kicker', 'title', 'accents', 'filler', 'simCounts', 'topics']) if (u[k] === undefined) err(W, `falta ${k}`);
  if (!isT(u.kicker) || !isT(u.title)) err(W, 'kicker y title deben ser T()');
  if (!UI[u.lang]) err(W, `no hay diccionario UI para lang '${u.lang}' (añade UI_${String(u.lang).toUpperCase()} y la rama en uiFor())`);
  const subj = SUBJECTS.find(s => s.id === u.subject);
  if (subj && subj.lang !== u.lang) warn(W, `lang '${u.lang}' ≠ lang de la asignatura '${subj.lang}'`);
  if (u.voice !== false && typeof u.voice !== 'string') err(W, "voice debe ser un código ('es-ES') o false");
  if (storeKeys.has(u.storeKey)) err(W, `storeKey '${u.storeKey}' repetido con ${storeKeys.get(u.storeKey)}`);
  storeKeys.set(u.storeKey, uid);
  if (!Array.isArray(u.topics) || !u.topics.length) { err(W, 'topics vacío'); continue; }

  if (!Array.isArray(u.simCounts) || u.simCounts.length !== u.topics.length) err(W, `simCounts necesita ${u.topics.length} números (uno por tema)`);
  else if (u.simCounts.reduce((a, b) => a + b, 0) !== 20) err(W, `simCounts suma ${u.simCounts.reduce((a, b) => a + b, 0)}, debe sumar 20`);

  const tids = new Set();
  u.topics.forEach((t, ti) => {
    const TW = `${W}.topics.${t.id || ti}`;
    if (!t.id) err(TW, 'tema sin id');
    if (tids.has(t.id)) err(TW, 'id de tema repetido');
    tids.add(t.id);
    if (!isT(t.title)) err(TW, 'title debe ser T()');
    if (typeof t.color !== 'string') err(TW, 'falta color');
    callFig(TW + '.icon', t.icon);
    if (typeof t.icon !== 'function') err(TW, 'icon debe ser una función');
    walkT(TW + '.theory', t.theory, u.lang);
    (t.theory || []).forEach((b, bi) => {
      const BW = `${TW}.theory[${bi}]`;
      if (!['h', 'p', 'tip', 'fig', 'legend', 'cards', 'example', 'read'].includes(b.t)) err(BW, `bloque desconocido t='${b.t}'`);
      if (['h', 'p', 'tip'].includes(b.t) && !isT(b)) err(BW, 'bloque de texto sin T()');
      if (b.t === 'fig') callFig(BW, b.fig);
      if (b.t === 'cards') (b.items || []).forEach((c, ci) => { if (!isT(c.term) || !isT(c.def)) err(`${BW}.items[${ci}]`, 'card necesita term y def T()'); callFig(`${BW}.items[${ci}]`, c.fig); });
      if (b.t === 'example') { if (!isT(b.title) || !Array.isArray(b.steps)) err(BW, 'example necesita title T() y steps'); callFig(BW, b.fig); }
      if (b.t === 'read' && !Array.isArray(b.lines)) err(BW, 'read necesita lines');
    });
    if (!(t.theory || []).some(b => b.t === 'example')) warn(TW, 'sin ejemplo resuelto (bloque example)');

    (t.questions || []).forEach((q, qi) => {
      const QW = `${TW}.q.${q.id || qi}`;
      if (!q.id) err(QW, 'pregunta sin id');
      else if (q.id.startsWith('gen:')) err(QW, "el prefijo 'gen:' está reservado");
      else if (qids.has(q.id)) err(QW, `id repetido (también en ${qids.get(q.id)})`);
      qids.set(q.id, TW);
      walkT(QW, q, u.lang);
      checkQuestion(QW, q, u.lang, false);
    });
    for (const g of t.gens || []) {
      if (typeof GEN[g] !== 'function') { err(TW, `generador '${g}' no existe en GEN`); continue; }
      for (let i = 0; i < GEN_RUNS; i++) {
        let q;
        try { q = GEN[g](); } catch (e) { err(`GEN.${g}`, `lanza: ${e.message}`); break; }
        const before = errors.length;
        walkT(`GEN.${g}`, q, u.lang);
        checkQuestion(`GEN.${g}`, q, u.lang, true);
        if (errors.length > before) break; // un fallo por generador basta
      }
    }
    const sources = (t.questions || []).length + new Set(t.gens || []).size;
    if (Array.isArray(u.simCounts) && u.simCounts[ti] > sources) err(TW, `simCounts pide ${u.simCounts[ti]} preguntas y el tema solo tiene ${sources} fuentes`);
    if ((t.questions || []).length < 7) warn(TW, `solo ${(t.questions || []).length} preguntas escritas (la práctica toma 7 + generadores)`);
  });
}

/* ---------- Informe ---------- */
const uniq = a => [...new Set(a)];
const W = uniq(warnings), E = uniq(errors);
if (W.length) console.log(`⚠ ${W.length} avisos:\n  ` + W.join('\n  '));
if (E.length) { console.log(`✖ ${E.length} errores:\n  ` + E.join('\n  ')); process.exit(1); }
const nq = [...qids.keys()].length;
console.log(`✔ OK: ${Object.keys(UNITS).length} unidades, ${nq} preguntas, CACHE '${cache}'`);
