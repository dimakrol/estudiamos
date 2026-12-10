# Формат юнита

Юнит — один файл `js/units/<id>.js`, который регистрирует `UNITS.<id>`. Лучший образец для языковых юнитов — `va4.js` или `cas4.js`; для математики с рисунками — `mates4.js`.

## Тексты: `T(текст, ru)`
`T = (es, ru) => ({ es, ru })`. Поле называется `es`, но в нём текст **на языке юнита** (es / va / en); `ru` — перевод на русский, без него текстов не бывает (`check.js` это проверяет). Внутри объектов используй распаковку: `{ t: 'p', ...T('…', '…') }`, `{ fig, ...T('word', 'слово') }`.
- В va и en апостроф типографский: `’` (`l’examen`, `don’t`). `check.js` предупреждает о прямом `'` между буквами.
- Текст вставляется как HTML (см. [architecture.md](architecture.md)).
- Повторяющиеся термины выносят в объект юнита (`N` в mates4, `NV` в va4, `CN` в cas4) и используют повторно.

## `UNITS.<id>`
```js
UNITS.va4 = {
  id: 'va4',                 // = ключ в UNITS и в SUBJECTS[].units, часть URL
  subject: 'valenciano',     // id из SUBJECTS
  lang: 'va',                // 'es' | 'va' | 'en' — язык интерфейса (UI_*) и сравнения ответов
  storeKey: 'va4-v1',        // ключ localStorage; после релиза не менять
  kicker: T('Unitat 4', 'Раздел 4'),
  title: T('El problema del fem', 'Проблема мусора'),
  voice: 'ca-ES',            // язык speechSynthesis или false
  accents: ['à', 'è', …],    // кнопки над полем ввода в Escribe (можно многосимвольные: 'l·l')
  filler: ['el', 'la', …],   // слова, которые игнорируются при сравнении ответа в Escribe (артикли и т. п.); без тильд
  simCounts: [4, 4, 5, 3, 4],// сколько заданий из каждой темы в Simulacro; длина = числу тем, сумма = 20
  topics: VA4_TOPICS,
};
```
Голоса: `es-ES` (Castellano, Matemáticas), `ca-ES` (Valencià — валенсийского голоса нет, каталанский), `en-US` (English), `en-GB` (Science — британский учебник).

Рисунки-схемы тела (скелет, мышцы спереди/сзади, локоть, бицепс/трицепс) — в `sci3.js` (`SCI_SK.draw`, `SCI_MU.draw`, `sciElbow`, `sciArm`): часть подсвечивается и/или отмечается стрелкой с «?» (`mode: 'q'`), точкой (`'dot'`) или подписываются все части (`'all'`).

`simCounts[i]` не может быть больше числа источников темы (написанные задания + уникальные генераторы).

## Тема
```js
{
  id: 'paronims',              // уникален в юните, часть URL и ключ прогресса темы; не менять
  color: '#2b8a3e',            // акцент темы (CSS --tc)
  pages: '61, 69, 71',         // страницы учебника (строка, можно '')
  title: T('Paraules parònimes', 'Паронимы'),
  icon: vaIcon('🔤'),          // функция → HTML (SVG или <span class="emoji-ic">…</span>)
  strictAccents: true,         // необязательно: в Escribe тильды строго (см. questions.md)
  theory: [ /* блоки */ ],
  questions: [ /* задания, ~10+ */ ],
  gens: ['vaParonim', 'vaParonim'], // имена функций в GEN; повтор = больше вариантов в практике; [] если нет
}
```
Состав темы: теория → разобранный пример (`example`) → задания. Практика берёт 7 написанных заданий + все `gens`, так что написанных нужно не меньше 7, лучше 10–17.

Иконки-эмодзи: хелпер вида `const xxIcon = e => () => \`<span class="emoji-ic">${e}</span>\`` (`vaIcon`, `enEmoji`, `casIcon`). Каждый юнит объявляет свой хелпер под своим именем (глобальная область).

## Блоки теории (`theory[]`, рендер — `renderBlock` в app.js)
| `t` | Поля | Вид |
|---|---|---|
| `h` | `...T()` | подзаголовок |
| `p` | `...T()` | абзац с 🔊 |
| `tip` | `...T()` | подсказка 💡 |
| `fig` | `fig: () => html` | рисунок |
| `legend` | — | легенда обозначений на рисунках (чёрточки, прямой угол, параллельность) — для геометрии |
| `cards` | `items: [{ term: T, def: T, fig?: () => html }]` | сетка карточек; у `term` есть 🔊 |
| `example` | `title: T, steps: [T, …], fig?: () => html` | разобранный пример ✏️ (по шагам) |
| `read` | `title?: T, lines: [{ who?: 'P.', ...T() }]` | текст для чтения (статья, интервью), у каждой строки 🔊 |

Неизвестный `t` молча не рисуется — `check.js` ловит это как ошибку.

## Рисунки: `Fig` (js/svg.js)
Рисунки строятся кодом (SVG/HTML). Исключение — фото в `img/<юнит>/` (пока только cas4). Рисунок в данных — **функция** (`fig: () => Fig.…`), она вызывается при рендере.
- `Fig.svg(inner, w=260, h=200, cls)` — обёртка `<svg class="fig">`.
- Многоугольники: `polygon(pts, opts)` (`opts`: `angles`, `right`, `ticks`, `pad`…), `regular(n, start)`, `rotatePts`.
- Треугольники: `triAngles(A, B, opts)`, `triSides(c, a, b, opts)`, `triAnglesPts`, `triSidesPts`.
- Четырёхугольники: `quad(type, args, opts)`, `quadPts.<type>()`.
- Окружность: `circleElement(kind)`, `circleLabeled(kind, text)`, `circleAllElements()`, `lineCircle(rel)`, `twoCirclesLine()`, `squareInscribed(side)`.
- Клетки, симметрия, перенос: `grid(o)`, `withAxes(kind)`, `plain(kind)`, `letter(ch)`.
Подробности параметров — в самом `js/svg.js`. Для языковых юнитов обычно хватает эмодзи; en1 рисует иконки гаджетов в своём `EI` (SVG).

### Фото (cas4)
- Фото берутся только со свободной лицензией (Wikimedia Commons: CC0, PD, CC BY, CC BY-SA). Фото из учебника не берём.
- Фото уменьшаются до 640 px по длинной стороне, JPEG ~60 % (`sips -s format jpeg -s formatOptions 58 -Z 640`), ~70–100 КБ.
- Файл кладётся в `img/<юнит>/`. Автор и лицензия записываются в `img/<юнит>/CREDITOS.md` и в подпись под фото («Foto: автор, лицензия · Wikimedia Commons»).
- Каждое фото добавляется в `ASSETS` в `sw.js`, чтобы работало без сети. `check.js` проверяет, что каждый `<img src>` существует и есть в `ASSETS`.
- В cas4: `casPhoto('ключ', …)` → `fig` (несколько фото в ряд), подписи — `T()` в `CAS_PHOTO`.
- Схемы-HTML в cas4: `casSylFig` (слоги в клетках), `casSNFig` (части sintagma nominal цветом), `casStepsFig` (шаги с эмодзи). Их же можно отдавать в `explainFig` (рисунок в разборе ответа).

## Тексты интерфейса: `UI_ES`, `UI_VA`, `UI_EN` (js/data.js)
Ключ → `T()`. Базовый словарь — `UI_ES`; в `UI_VA`/`UI_EN` только переведённые ключи, недостающие берутся из ES. Новый ключ интерфейса добавляй в `UI_ES` и, если нужно, в остальные. В коде — `UI.<ключ>`. Для `lang: 'es'` отдельного словаря нет.

## Регистрация
1. `SUBJECTS` в `js/data.js`: предмет `{ id, emoji, color, title: T, lang, units: ['<id>'] }` — добавить id юнита в `units`.
2. `<script src="js/units/<id>.js">` в `index.html` перед `app.js` (и после `generators.js`, если юнит пишет в `GEN`).
3. `./js/units/<id>.js` в `ASSETS` в `sw.js`, поднять `CACHE`.
