# Архитектура

## Файлы
| Файл | Роль |
|---|---|
| `index.html` | Оболочка: `<div id="app">` и скрипты по порядку. |
| `js/svg.js` | `Fig`: SVG-рисунки (геометрия), строятся кодом. |
| `js/data.js` | `T()`, `UNITS = {}` (реестр), `SUBJECTS`, словари `UI_ES`, `UI_VA`, `UI_EN`. |
| `js/units/mates4.js` | Юнит Matemáticas 4. Генераторы в `js/generators.js`. |
| `js/generators.js` | `Rnd` (случайность), `Cells` (фигуры на клетках), `GEN` (генераторы математики). |
| `js/units/va4.js`, `en1.js`, `cas4.js`, `sci3.js` | Остальные юниты; свои генераторы добавляют через `Object.assign(GEN, {...})`. |
| `js/app.js` | Всё поведение: роутинг, рендер экранов, сессии, проверка ответов, `Store`, озвучка. Подключается последним. |
| `css/style.css` | Стили (iPad, касания). |
| `sw.js` | Service worker: сначала сеть, без сети — кэш `CACHE`. |
| `manifest.webmanifest`, `icons/` | PWA. |
| `tools/check.js` | Статическая проверка контента (не часть сайта, не в `ASSETS`). |
| `planes/` | Планы юнитов (md). |
| `photos/` | Фото учебника, в `.gitignore`. |

## Порядок скриптов и глобальная область
`svg.js → data.js → units/mates4.js → generators.js → units/va4.js → units/en1.js → units/cas4.js → units/sci3.js → app.js`

- `data.js` раньше юнитов: юниты вызывают `T()` и пишут в `UNITS`.
- `mates4.js` может стоять до `generators.js`: темы ссылаются на генераторы **строкой** (`gens: ['triAngles']`), `GEN` читается только при запуске сессии.
- Юниты, которые делают `Object.assign(GEN, …)`, должны идти **после** `generators.js`.
- `app.js` последний: при загрузке он сразу вызывает `render()`.
- Все файлы делят одну глобальную область. Верхнеуровневые `const` должны быть уникальны между файлами: повтор имени — `SyntaxError`, и весь сайт не загрузится. Уже заняты: `N`, `MATES4_TOPICS` (mates4); `NV`, `PERS`, `vaIcon`, `pronDesc`, `pairChoice`, `VA_*`, `VA4_TOPICS` (va4); `EI`, `enEmoji`, `enPair`, `enListenPic`, `enPicWord`, `gadgetOpt`, `haveForm`, `EN_*`, `EN1_TOPICS` (en1); `CN`, `cas*`, `CAS_*`, `CAS4_TOPICS` (cas4); а также `Fig`, `Rnd`, `Cells`, `GEN`, `T`, `UNITS`, `SUBJECTS`, `UI*` и всё верхнеуровневое из `app.js` (`Store`, `Session`, `Voice`, `U`, `tr`, `bl`, `esc`, `render`…). Новый юнит — со своим префиксом (`<id>_*`, `<id>Xxx`), без голых коротких имён. `tools/check.js` ловит такой конфликт (скрипты не загрузятся).
- В начале каждого файла `'use strict'`.

## Глобальные объекты (app.js)
- `U` — текущий юнит (`UNITS[id]`) или `null` на главной/странице предмета. `setUnit(id)` ставит `U`, подключает `Store` и выбирает `UI`.
- `UI` — словарь интерфейса: `uiFor(lang)` = `{...UI_ES, ...UI_<LANG>}` (недостающие ключи берутся из ES).
- `uh(path)` — ссылка внутри текущего юнита: `#/unidad/<U.id>/<path>`.
- `tr(t, cls, speak)` — фраза, которая переводится по нажатию (`.tr` → `.open`); `speak` добавляет кнопку 🔊.
- `bl(t)` — текст кнопки: язык юнита + русская подпись (видна в режиме RU).
- `esc(s)` — экранирование HTML. Тексты `T()` вставляются в `innerHTML` **как HTML без экранирования**: теги работают, а `<`/`&` в тексте надо писать как сущности.

## Роутинг (hash)
`render()` вызывается на `hashchange`, сбрасывает сессию и озвучку.

| Hash | Экран |
|---|---|
| `#/` | `renderSubjects` — предметы |
| `#/asignatura/<subjectId>` | `renderSubject` — юниты предмета с готовностью |
| `#/unidad/<unitId>` | `renderUnit` — темы и режимы |
| `…/tema/<topicId>` | `renderTopic` — теория |
| `…/practica/<topicId>` | `Session.start('topic', id)` |
| `…/repaso` | `Session.start('repaso')` |
| `…/escribe` | `Session.start('write')` |
| `…/simulacro` | `renderSimIntro` |
| `…/examen` | `Session.start('sim')` |
| `…/progreso` | `renderProgress` |

Устаревшие ссылки (`#/mates4`, `#/tema/…`, `#/practica/…` и т. д., массив `LEGACY`) ведут в `mates4` — не удалять: они могут быть сохранены на iPad.

## Прогресс: `Store`
- Ключ `localStorage` — `U.storeKey` (`tema4-mates-v1`, `va4-v1`, `en1-v1`, `cas4-v1`, `sci3-v1`). Менять нельзя без миграции.
- Форма данных: `{ topics: { <topicId>: { best, attempts, last } }, q: { <questionId>: { box, right, wrong, seen, last } }, sims: [{ date, correct, total, nota, trans }] }` (последние 20 пробных экзаменов).
- Ключ задания: `q.id` у написанных вручную, `gen:<имяГенератора>` у сгенерированных. Переименовать генератор — значит потерять его статистику.
- Ящики Лейтнера: верно → `box + 1` (макс. 5), ошибка → `box = 0`. Вес при выборке (`Store.weight`): не видел — 3, ошибка в ящике 0 — 7, иначе `[4, 3, 2, 1.2, 0.6, 0.4][box]`.
- Готовность юнита (`readiness`) — среднее `best` по темам.
- Отдельно: `tema4-ui-ru` — включён ли режим RU (общий для всех юнитов).

## Сессии: `Session`
`buildQuestions(mode)`:
- `topic` — 7 написанных заданий темы (взвешенно по `Store.weight`) + **все** записи из `gens` (повтор имени в `gens` = больше сгенерированных вариантов), перемешано.
- `repaso` — 10 источников из всех тем, взвешенно; генератор считается одним источником.
- `write` (Escribe) — задания, которые можно превратить в ввод с клавиатуры (`writeVersion`, см. [questions.md](questions.md)), до 10.
- `sim` — по `U.simCounts[i]` случайных источников из темы `i` (в сумме 20).
- `interleave()` старается не ставить подряд два задания из одной темы.

Ход сессии: ответ → `check()` → `Store.record()`. Неверное задание (кроме `sim`) один раз повторяется в конце очереди с перемешанными вариантами; повтор не влияет на счёт и статистику. В `sim` нет обратной связи до конца; итог — оценка из 10 (шаг 0,5), разбор ошибок и сколько раз открывали перевод (`noteTranslation`). Итог практики темы обновляет `topics[id].best`.

## Озвучка: `Voice`
`speechSynthesis` с языком `U.voice`: сначала точный голос, потом любой голос с тем же префиксом. При `voice: false` кнопок 🔊 нет. Перед чтением `___` и `→` заменяются паузами, для `es` `×` читается как «por», ` : ` — как «entre». Задания с `listen` проигрывают текст сразу и по кнопке.

## Офлайн: `sw.js`
Сначала сеть (и обновление кэша), без сети — кэш, для навигации — `index.html`. При установке кэшируются `ASSETS`. Старые кэши удаляются на `activate` по имени `CACHE`, поэтому после любой правки файлов сайта нужно поднять `CACHE` (`estudiamos-vN` → `vN+1`). Новый файл сайта — в `ASSETS` и в `index.html`.
