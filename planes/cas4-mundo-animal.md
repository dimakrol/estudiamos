# План: Castellano · Unidad 4 «Mundo animal» (`cas4`)

Источник: фото учебника `photos/castellano/tema_4` (IMG_5611–5618, с. 60–75).
Статус: реализовано (`js/units/cas4.js`, строгие тильды — `strictAccents` в `app.js`).

## Юнит
- Файл `js/units/cas4.js`, `UNITS.cas4`; в `SUBJECTS` → `castellano.units: ['cas4']`; подключить в `index.html` (перед `app.js`) и `ASSETS` в `sw.js`, поднять `CACHE`.
- `id: 'cas4'`, `subject: 'castellano'`, `lang: 'es'`, `storeKey: 'cas4-v1'`.
- `kicker: T('Unidad 4', 'Раздел 4')`, `title: T('Mundo animal', 'Мир животных')`.
- `voice: 'es-ES'`; режимы как обычно: Practicar, Repaso, Escribe, Simulacro.
- `simCounts: [5, 4, 6, 5]` (сумма 20).
- Каждый текст — `T(es, ru)`; у каждого задания уникальный `id` (`cas-tr-*`, `cas-ti-*`, `cas-hi-*`, `cas-sn-*`).
- Картинки — эмодзи (🍉 🌽 🦉 🦁 🐨 🦎 🧢 🏐 👟 🕶️ и т.п.).

## Режим Escribe — тильды
- В теме «Acentuación de hiatos» пропущенная или лишняя тильда = **ошибка** (показываем правильное написание).
- В остальных темах — как сейчас («почти верно»).
- Заглавные буквы и финальная точка нигде не учитываются.
- Нужна опция на уровне темы/задания (например, `strictAccents: true`) в `app.js`.

## Тема 1. La trufa canina (~10 заданий)
- Теория: полный текст из учебника дословно (блок `read`, 🔊 на каждый абзац, перевод по нажатию): вступление, «El poderoso olfato canino», «Una nariz muy especial».
- Задания:
  - Цифры: «diez mil veces» (во сколько раз нюх сильнее вкуса), «más de un millón de olores» — что означают и зачем включены.
  - Верно/неверно (6–8 утверждений): нет двух одинаковых носов (как отпечатки пальцев); полости носа независимы — дышат одной стороной, нюхают другой; нос меняет цвет (солнце, болезни); у длинномордых больше обонятельных клеток; «trufa» — название носа; и т.д.
  - Значение слов: rastreadores, extraviadas, apetecible, trufa, olfatear.
  - Какой раздел можно добавить: «¿Por qué suele estar húmeda la nariz de los perros?» (против «¿Cómo se comunican?», «La dieta ideal de los cachorros»).
  - Где мог бы быть опубликован: en una revista de animales (против periódico deportivo, manual de biología).
  - Схема: «¿Por qué es tan importante?» / «Algunas curiosidades» — к какому разделу относится факт.
  - На слух: прослушать фрагмент → выбрать, о чём он.

## Тема 2. El texto informativo · Hechos y opiniones (~10 заданий)
- Теория:
  - Texto informativo — текст с информацией на тему; 3 признака: упорядоченность, язык по адресату, точность и объективность (даты, данные).
  - Hecho — можно проверить; opinión — что думает человек, проверить нельзя. Маркеры мнения: *el mejor, el más bello, creo que, me encanta, ¡…!*
- Задания:
  - Какой заголовок для информативного текста: «¿Cómo se comunican las ballenas?» (против «Las aventuras del conejo saltarín», «Canción de cuna para una estrella»).
  - Что может быть в информативном тексте: ejemplos y aclaraciones (не opinión del autor).
  - Какой фрагмент информативный: B (патинаж артистический) против A («¡Me encanta patinar!»).
  - Неверное утверждение о texto informativo: «Su finalidad es convencer a los lectores».
  - Сортировка hecho/opinión 8–10 фраз (из учебника + свои про животных): «¡Es el mejor documental sobre delfines!», «Esa asociación se dedica a conservar las aves», «En el mundo hay numerosas especies en peligro de extinción», «Este bosque es el más bello del planeta»…
  - Hecho/opinión на слух (`listen`).
  - Сопоставить «Los hechos… / Las opiniones…» с определениями.
  - Бонус: порядок частей сказки (lugar y época → personajes → problema → solución/final), без отдельной теории.

## Тема 3. Acentuación de hiatos (~12 заданий, строгие тильды)
- Теория:
  - Hiato — две гласные в разных слогах; diptongo — в одном.
  - 3 вида hiato: abierta+abierta (*le-ón*), cerrada tónica+abierta (*crí-a*), dos iguales (*zo-o-lo-gí-a*).
  - Тильда: по общим правилам agudas/llanas/esdrújulas, **кроме** cerrada tónica + abierta — тильда всегда (*país, oído, búho, maíz, cría, reír, cacatúa*).
  - Разобранный пример: почему *aúllan* с тильдой, а *Croacia* без.
- Задания:
  1. Hiato или diptongo — сортировка: náufrago, rehén, caos, pieza, autobús, boa, púa, desafío, poesía, miedo, hierba, acuífero, oeste, mercancía, caimán.
  2. Деление на слоги (тип `split`, все границы слогов): po-e-sí-a, ca-os, a-cu-í-fe-ro, de-sa-fí-o, bo-a.
  3. Правильное написание: oído, país, héroe, Raúl, navío, peón, melodía; ловушки без тильды: aldea, creencia, Croacia.
  4. Почему тильда: aullaban/aúllan, maúlla, jabalíes (vs. liebres, cruzaron).
  5. Прилагательные на -ico: océano→oceánico, teoría→teórico, faraón→faraónico, poeta→poético, geometría→geométrico (подходит для Escribe).
  6. Сколько hiatos: teatro (1 hiato), Oceanía (2 hiatos), aeronáutica (hiato + diptongo), tráiler (diptongo).
  7. Найти hiato в предложении: pían/piaban, actúan/actuó.
  8. Картинки: 🍉 sandía, 🌽 maíz, 🦉 búho, 🦁 león, 🐨 koala, 🦎 camaleón, 🏗️ grúa — выбрать название с hiato и верной тильдой.
  9. «Listen and write»: maíz, raíz, sandía, Raúl, río, búho — написать с тильдой.
  10. Диктанты «Doñana» и «Eloísa, un ave especial» (текст с 🔊) + вопросы «¿Cómo se escribe…?» (maíz/maiz, sandía/sandia, oído/oido, alféizar…).
  11. Hiatos úa/aí/ía/ío: actúan, raíz, ría, mío — подобрать ещё слово с тем же hiato.

## Тема 4. El sintagma nominal (~12 заданий)
- Теория:
  - SN — группа слов вокруг существительного.
  - Núcleo — существительное (может быть один: *Laika*).
  - Determinante — артикль, указательное, притяжательное, числительное, неопределённое (*la, esa, mi, dos, algunas*).
  - Complementos — прилагательное или группа с предлогом (*adorable, de campo*).
  - Ловушка: complemento может стоять перед ядром (*un delicioso batido*) — не путать с determinante.
  - Разобранный пример: las (det.) + sábanas (núcleo) + limpias (compl.); примеры с ardilla из учебника.
- Задания:
  1. Найти núcleo: esas calles abarrotadas, un regalo sorpresa, mi mesa de estudio, cuatro importantes premios, vuestra ayuda desinteresada, el famoso actor de cine, un delicioso batido de chocolate.
  2. Найти determinante / complemento в той же фразе.
  3. Разбор по частям (`sort`): слова фразы → determinante / núcleo / complemento.
  4. SN или нет: да — unas vacaciones inolvidables, un fiel compañero, esas empanadillas de atún, el regalo de cumpleaños, las rosas rojas, los inseparables amigos; нет — dicho y hecho, increíblemente veloz, jugamos y reímos, muy alegre.
  5. Какое слово само по себе SN: linces, alegría, Silvia — да; lenta, amable, suavemente, proteger, hacia, hoy, cuidamos — нет.
  6. Найти SN в предложении: «Iván es campeón olímpico», «Esa arquitecta diseñó una casa ecológica», «Su vecina preparó un saludable desayuno».
  7. Вставить существительное: «una ___ de chocolate», «dos ___ maduros», «algunos ___ frutales», «el ___ de la chimenea».
  8. Вставить determinante: текст «Una buena compañía» (чихуахуа), пропуски по одному.
  9. Структура: det.+núcleo+compl. или det.+compl.+núcleo («el famoso actor de cine», «las sábanas limpias»).
  10. Ядро заголовка: «Inauguración del nuevo polideportivo», «Merecida victoria de la selección femenina», «Nueva alerta sanitaria por gripe», «Descubrimiento de una nueva especie».
  11. Картинки 🧢 🏐 👟 🕶️: выбрать верный SN «artículo + sustantivo + adjetivo» (*una gorra roja* vs *roja gorra una*).

## Не входит
- «Aprende a escribir: un cuento de animales» — только одно задание на порядок частей (в теме 2).
- «Repasa lo que sabes» (синонимы, сложные слова, agudas/llanas/esdrújulas, морфология) — отдельная задача позже.

## Проверка
- Node vm-тест генераторов/заданий (нет дублей, ответы среди вариантов, у всех `T` есть ru).
- Headless Chrome на ширине iPad, консоль без ошибок; проверить строгие тильды в Escribe для темы hiatos.
- README.md и CLAUDE.md обновить (cas4, `cas4-v1`, строгие тильды).
