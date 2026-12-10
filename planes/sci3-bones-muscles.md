# План: Science · Unit 3 «We protect our bones and muscles» (`sci3`)

Источник: фото учебника `photos/bones` (IMG_5681–5685, с. 46–55) и образец теста (IMG_6112–6113).
Статус: реализовано (`js/units/sci3.js`).

## Цель
Подготовить к тесту, похожему на образец. В тесте: выбрать слово в тексте, сопоставить кость с типом (short/flat/long), подписать части локтевого сустава (bone/cartilage/ligament), True/False про мышцы, «что такое хрящ и где он», четыре формы мышц, **подписать кости на скелете и мышцы на фигуре (пишется по-английски)**. Самое слабое место по образцу — названия костей и мышц и их написание, поэтому на них больше всего заданий, рисунков и режима Escribe.

## Юнит
- Новый предмет в `SUBJECTS`: `{ id: 'science', emoji: '🔬', title: T('Science', 'Естествознание'), lang: 'en', units: ['sci3'] }`.
- Файл `js/units/sci3.js`, `UNITS.sci3`; `storeKey: 'sci3-v1'`, `lang: 'en'`, `voice: 'en-GB'` (учебник британский), `filler: ['the','a','an']`.
- `kicker: T('Unit 3', 'Раздел 3')`, `title: T('We protect our bones and muscles', 'Бережём кости и мышцы')`.
- Префиксы id: `sci-sk-*`, `sci-bn-*`, `sci-mu-*`, `sci-mn-*`, `sci-hw-*`; генераторы `sci…`.
- `simCounts: [5, 5, 3, 4, 3]` (сумма 20) — больше всего на названия костей.
- Рисунки — SVG в коде (`SCI_FIG`): схематичный скелет спереди, фигура с мышцами спереди/сзади, локтевой сустав A/B/C. Нужная кость/мышца подсвечивается красным или отмечается номером со стрелкой — как в тесте. Без фото.
- Движок не меняется.

## Тема 1. The skeletal system: bones and joints (с. 48)
- Теория: bones — hard, strong, living organs, contain calcium; skeleton > 200 bones; 3 типа костей (short — vertebrae; flat — skull, frontal bone; long — limbs, femur, humerus); joints — moveable (elbow, knee) / fixed (skull); cartilage — flexible tissue, covers the ends of bones in moveable joints, stops bones rubbing together; ligaments hold bones together. Пример: локтевой сустав A bone / B cartilage / C ligament.
- Задания: текст теста «circle the correct word» по фразам (Bones/Muscles, limbs/joints, moveable/fixed, cartilage/tendon) + новые фразы; тип кости (sort: frontal bone, vertebra, femur, humerus, skull, rib, phalange…); подпись сустава по рисунку A/B/C (choice + Escribe); «What is cartilage? Where is it found?» (choice с полным ответом); moveable или fixed (elbow, knee, skull, shoulder); T/F про кости.

## Тема 2. The skeleton: names of bones (с. 49)
- Теория: голова / туловище / конечности (что защищают); карточки всех костей со схемой и 🔊: frontal, parietal, temporal, jaw, clavicle, scapula, sternum, rib, vertebra, pelvis, humerus, ulna, radius, carpus, metacarpus, phalange, femur, patella, tibia, fibula, tarsus, metatarsus.
- Задания: генератор «Which bone is red?» по скелету (choice, в Escribe — написать название); генератор «Listen and choose the bone» (на слух → выбрать подсвеченную на рисунке); sort Head/Trunk/Limbs (из учебника: ulna, jaw, rib, patella, pelvis, clavicle, frontal bone, fibula); пары-ловушки (ulna/radius, tibia/fibula, carpus/tarsus, clavicle/scapula); «Which bone protects the brain / heart and lungs / spinal cord?».

## Тема 3. The muscular system (с. 50)
- Теория: muscles — elastic organs, contract and relax по приказу нервной системы; skeletal muscles; tendons — bands of very strong tissue, attach muscles to bones (ловушка теста: не ligaments, не elastic); 4 формы: long, short, circular, flat (с примерами); ~600 skeletal muscles.
- Задания: T/F из теста + новые (Muscles are rigid → F; tendons attach muscles to bones → T; ligaments attach muscles → F…); форма мышцы по примеру (eye → circular, abdomen → flat, hands/feet → short, arm → long); «Name the four main shapes» — выбрать правильную четвёрку; tendon vs ligament vs cartilage; Escribe для shapes.

## Тема 4. Names of muscles (с. 51)
- Теория: голова (flat и circular: speaking, chewing, facial expressions), туловище (support backbone, abdominals protect organs, help breathe), конечности; карточки: orbicular (eyelids, lips), masseter, sternocleidomastoid, deltoids, pectorals, biceps, abdominals, quadriceps, tibialis, trapezius, triceps, dorsal, gluteus, biceps femoris, calf muscle.
- Задания: генератор «Which muscle is red?» на фигуре спереди/сзади (как №1–13 теста); на слух; sort Head/Trunk/Limbs; «Which muscle do you use to chew / smile / blink…»; front или back view.

## Тема 5. How they work & keeping healthy (с. 52–55)
- Теория: antagonists — biceps/triceps (flex: biceps contracts, triceps relaxes; extend — наоборот); voluntary actions (brain) / reflex actions (spinal cord, fast, involuntary); травмы: fracture, sprain (ligament stretched), muscle contracture; привычки: exercise (warm-up, stretching), healthy diet (calcium — dairy, phosphorus — grains, vitamin D — oily fish), sunlight → vitamin D, good posture (sit, carry a bag with both straps, bend your knees).
- Задания: что делает biceps/triceps при сгибании/разгибании; voluntary или reflex (sort: running, blinking in bright light, holding your breath, clapping, pulling hand from a cactus); травма по описанию; какой продукт что даёт; правильная/неправильная поза.

## Режимы
Practicar, Repaso, Escribe (названия костей, мышц, частей сустава, форм — пишем по-английски), Simulacro на 20 вопросов.
