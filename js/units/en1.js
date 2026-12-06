/* English · Unit 1 «Gadgets and good habits».
   Cada texto es T(inglés, ruso). Apóstrofo tipográfico ’ en los textos que se leen;
   en las respuestas para escribir da igual (’ y ' se comparan igual). */
'use strict';

/* ---------- Iconos SVG (contorno simple, 100×80) ---------- */
const EI = (() => {
  const S = '#343a40';
  const svg = inner => `<svg class="fig ic" viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg" role="img"><g fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const cloud = 'M30 52 H70 A13 13 0 0 0 69 26 A19 19 0 0 0 33 27 A12.5 12.5 0 0 0 30 52 Z';
  const mic = '<rect x="40" y="8" width="20" height="36" rx="10" fill="#dee2e6"/><path d="M30 32 A20 20 0 0 0 70 32"/><line x1="50" y1="52" x2="50" y2="64"/><line x1="38" y1="66" x2="62" y2="66"/>';
  const keys = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) keys.push(`<rect x="${14 + c * 8.2}" y="${27 + r * 9}" width="5.6" height="5.6" rx="1" fill="${S}" stroke="none"/>`);
  return {
    keyboard: () => svg(`<rect x="8" y="20" width="84" height="44" rx="6" fill="#e9ecef"/>${keys.join('')}<rect x="30" y="54" width="40" height="5" rx="1.5" fill="${S}" stroke="none"/>`),
    laptop: () => svg('<rect x="22" y="10" width="56" height="40" rx="3" fill="#a5d8ff"/><path d="M10 56 H90 L84 68 H16 Z" fill="#dee2e6"/><line x1="44" y1="62" x2="56" y2="62"/>'),
    tablet: () => svg('<rect x="12" y="12" width="76" height="56" rx="8" fill="#495057"/><rect x="19" y="18" width="62" height="44" rx="2" fill="#a5d8ff" stroke="none"/><rect x="26" y="25" width="9" height="9" rx="2" fill="#ff8787" stroke="none"/><rect x="40" y="25" width="9" height="9" rx="2" fill="#ffd43b" stroke="none"/><rect x="54" y="25" width="9" height="9" rx="2" fill="#69db7c" stroke="none"/><rect x="26" y="40" width="9" height="9" rx="2" fill="#b197fc" stroke="none"/><rect x="40" y="40" width="9" height="9" rx="2" fill="#4dabf7" stroke="none"/>'),
    mouse: () => svg('<rect x="34" y="8" width="32" height="62" rx="16" fill="#74c0fc"/><line x1="50" y1="8" x2="50" y2="32"/><line x1="34" y1="32" x2="66" y2="32"/><rect x="47" y="16" width="6" height="10" rx="3" fill="#495057"/>'),
    screen: () => svg('<rect x="12" y="6" width="76" height="48" rx="3" fill="#a5d8ff"/><path d="M44 54 L41 68 M56 54 L59 68"/><line x1="32" y1="70" x2="68" y2="70"/>'),
    headphones: () => svg('<path d="M22 52 V44 A28 28 0 0 1 78 44 V52"/><rect x="14" y="44" width="16" height="26" rx="6" fill="#ffa94d"/><rect x="70" y="44" width="16" height="26" rx="6" fill="#ffa94d"/>'),
    charger: () => svg('<rect x="10" y="24" width="30" height="32" rx="5" fill="#495057"/><path d="M27 30 L20 41 H27 L22 51" stroke="#ffd43b"/><line x1="40" y1="33" x2="50" y2="33"/><line x1="40" y1="47" x2="50" y2="47"/><path d="M25 56 C25 76 60 76 64 52 C67 34 80 34 82 46"/><rect x="77" y="46" width="10" height="16" rx="2" fill="#dee2e6"/>'),
    microphone: () => svg('<line x1="44" y1="38" x2="74" y2="70" stroke-width="9"/><circle cx="34" cy="26" r="16" fill="#adb5bd"/><path d="M24 18 L42 36 M20 26 L34 40 M28 12 L46 30"/>'),
    camera: () => svg('<rect x="24" y="12" width="20" height="10" rx="2" fill="#ffc9c9"/><rect x="10" y="20" width="80" height="48" rx="7" fill="#ff8787"/><circle cx="50" cy="44" r="16" fill="#dee2e6"/><circle cx="50" cy="44" r="8" fill="#495057"/><rect x="72" y="26" width="10" height="6" rx="1.5" fill="#fff"/>'),
    phone: () => svg('<rect x="32" y="4" width="36" height="72" rx="8" fill="#9775fa"/><rect x="37" y="12" width="26" height="54" rx="2" fill="#e5dbff" stroke="none"/><line x1="45" y1="8" x2="55" y2="8"/><circle cx="50" cy="71" r="1.5" fill="#fff" stroke="none"/>'),
    speaker: () => svg('<rect x="28" y="6" width="44" height="68" rx="8" fill="#dee2e6"/><circle cx="50" cy="24" r="7" fill="#868e96"/><circle cx="50" cy="52" r="14" fill="#868e96"/><circle cx="50" cy="52" r="5" fill="#495057"/>'),
    printer: () => svg('<rect x="28" y="8" width="44" height="22" fill="#fff"/><rect x="10" y="28" width="80" height="30" rx="5" fill="#ced4da"/><circle cx="78" cy="38" r="2.5" fill="#51cf66" stroke="none"/><rect x="26" y="48" width="48" height="26" fill="#fff"/><line x1="33" y1="58" x2="67" y2="58"/><line x1="33" y1="66" x2="58" y2="66"/>'),
    /* acciones */
    download: () => svg(`<path d="${cloud}" fill="#e7f5ff"/><line x1="50" y1="34" x2="50" y2="72"/><path d="M40 62 L50 72 L60 62"/>`),
    upload: () => svg(`<path d="${cloud}" fill="#e7f5ff"/><line x1="50" y1="74" x2="50" y2="34"/><path d="M40 44 L50 34 L60 44"/>`),
    mute: () => svg(`${mic}<line x1="24" y1="8" x2="76" y2="70" stroke="#e03131" stroke-width="5"/>`),
    unmute: () => svg(mic),
    send: () => svg('<path d="M10 40 L90 12 L64 70 L48 48 Z" fill="#343a40"/><path d="M48 48 L90 12" stroke="#fff" stroke-width="2.5"/>'),
    record: () => svg('<path d="M12 24 V12 H24 M76 12 H88 V24 M88 56 V68 H76 M24 68 H12 V56"/><circle cx="30" cy="40" r="8" fill="#e03131" stroke="none"/><text x="44" y="48" font-size="22" font-weight="800" font-family="Arial, sans-serif" fill="#343a40" stroke="none">REC</text>'),
  };
})();
const enEmoji = e => () => `<span class="emoji-ic">${e}</span>`;

/* ---------- Datos ---------- */

/* Aparatos: [palabra, ruso]. Los 10 primeros son los del libro. */
const EN_GADGETS = [
  ['camera', 'фотоаппарат'], ['charger', 'зарядное устройство'], ['headphones', 'наушники'], ['keyboard', 'клавиатура'],
  ['laptop', 'ноутбук'], ['microphone', 'микрофон'], ['mouse', 'компьютерная мышь'], ['phone', 'телефон'],
  ['screen', 'экран, монитор'], ['tablet', 'планшет'], ['speaker', 'колонка'], ['printer', 'принтер'],
];
/* Para qué sirve: [palabra, definición, ruso] */
const EN_GADGET_DEF = [
  ['camera', 'You take photos with it.', 'Им фотографируют.'],
  ['charger', 'You use it to give power to your phone or tablet.', 'Им заряжают телефон или планшет.'],
  ['headphones', 'You wear them on your ears to listen to music.', 'Их надевают на уши, чтобы слушать музыку.'],
  ['keyboard', 'You type letters and numbers with it.', 'На ней печатают буквы и цифры.'],
  ['laptop', 'It’s a small computer you can carry and open.', 'Небольшой компьютер, который можно носить с собой и открывать.'],
  ['microphone', 'You speak or sing into it.', 'В него говорят или поют.'],
  ['mouse', 'You move it and click it to use a computer.', 'Её двигают и на неё нажимают, чтобы работать с компьютером.'],
  ['phone', 'You call your friends and send messages with it.', 'По нему звонят друзьям и отправляют сообщения.'],
  ['screen', 'You look at it to see pictures and words.', 'На него смотрят, чтобы видеть картинки и слова.'],
  ['tablet', 'It’s a flat computer with a big touch screen.', 'Плоский компьютер с большим сенсорным экраном.'],
  ['speaker', 'Music and sounds come out of it.', 'Из неё звучит музыка.'],
  ['printer', 'It puts your pictures and texts on paper.', 'Он переносит картинки и тексты на бумагу.'],
];

/* Acciones: [palabra, ruso] */
const EN_ACTIONS = [
  ['download', 'скачать'], ['upload', 'загрузить (в интернет)'], ['mute', 'выключить звук / микрофон'],
  ['unmute', 'включить звук / микрофон'], ['send', 'отправить'], ['record', 'записать (видео, звук)'],
];
/* Frases con hueco: [frase, ruso, respuesta, explicación en, explicación ru] */
const EN_ACTION_GAPS = [
  ['I want to ___ this game from the internet to my tablet.', 'Я хочу скачать эту игру из интернета на планшет.', 'download', 'From the internet to your tablet: download.', 'Из интернета на планшет — download (скачать).'],
  ['Can I ___ the song to my phone? Then I can listen without internet.', 'Можно скачать песню на телефон? Тогда я смогу слушать без интернета.', 'download', 'From the internet to your phone: download.', 'Из интернета на телефон — download.'],
  ['I ___ my photos to the cloud.', 'Я загружаю фото в облако.', 'upload', 'From your device to the internet (the cloud): upload.', 'С устройства в интернет (облако) — upload.'],
  ['Please ___ your homework to the school website.', 'Пожалуйста, загрузи домашнее задание на сайт школы.', 'upload', 'From your computer to a website: upload.', 'С компьютера на сайт — upload.'],
  ['There’s a lot of noise. Please ___ your microphone.', 'Очень шумно. Пожалуйста, выключи микрофон.', 'mute', 'Mute = turn off the sound or the microphone.', 'Mute — выключить звук или микрофон.'],
  ['The baby is sleeping. ___ the TV, please.', 'Малыш спит. Выключи звук у телевизора, пожалуйста.', 'Mute', 'Mute = no sound.', 'Mute — без звука.'],
  ['We can’t hear you! ___ your microphone.', 'Мы тебя не слышим! Включи микрофон.', 'Unmute', 'Unmute = turn the sound or the microphone on again.', 'Unmute — снова включить звук или микрофон.'],
  ['It’s your turn to speak in the video call. Please ___ yourself.', 'Твоя очередь говорить в видеозвонке. Включи, пожалуйста, микрофон.', 'unmute', 'You need to speak, so you unmute.', 'Тебе нужно говорить, значит, unmute.'],
  ['Can you ___ me the photo by email?', 'Можешь отправить мне фото по почте?', 'send', 'Send = make a message or a photo go to another person.', 'Send — отправить сообщение или фото другому человеку.'],
  ['Write the message and press ___.', 'Напиши сообщение и нажми «отправить».', 'send', 'The paper plane button is “send”.', 'Кнопка с бумажным самолётиком — send.'],
  ['Press the red button to ___ a video.', 'Нажми красную кнопку, чтобы записать видео.', 'record', 'Record = make a video or a sound file. REC!', 'Record — записать видео или звук. REC!'],
  ['Let’s ___ ourselves singing and listen to it later.', 'Давай запишем, как мы поём, и потом послушаем.', 'record', 'To listen later, first you record.', 'Чтобы послушать потом, сначала нужно записать (record).'],
];
const EN_OPPOSITE = [['download', 'upload'], ['upload', 'download'], ['mute', 'unmute'], ['unmute', 'mute']];

/* Posesivos: [sujeto, adjetivo, pronombre, ruso] */
const EN_POSS = [
  ['I', 'my', 'mine', 'моя'], ['you', 'your', 'yours', 'твоя'], ['he', 'his', 'his', 'его'],
  ['she', 'her', 'hers', 'её'], ['we', 'our', 'ours', 'наша'], ['they', 'their', 'theirs', 'их'],
];
/* Frases: elegir adjetivo (antes de nombre) o pronombre (solo) */
const EN_POSS_PAIRS = [
  ['This is ___ laptop. (my / mine)', 'Это мой ноутбук.', 'my', 'mine', 'There’s a noun after it (laptop): my.', 'После слова есть существительное (laptop): my.'],
  ['This laptop is ___. (my / mine)', 'Этот ноутбук мой.', 'mine', 'my', 'There’s no noun after it: mine.', 'После слова нет существительного: mine.'],
  ['Are these ___ headphones? (your / yours)', 'Это твои наушники?', 'your', 'yours', 'A noun comes after it (headphones): your.', 'Дальше идёт существительное (headphones): your.'],
  ['Is this charger ___? (your / yours)', 'Эта зарядка твоя?', 'yours', 'your', 'No noun after it: yours.', 'Существительного дальше нет: yours.'],
  ['It’s Sara’s. It’s ___ book. (her / hers)', 'Это Сары. Это её книга.', 'her', 'hers', 'Noun after it (book): her.', 'Дальше существительное (book): her.'],
  ['It’s Michelle’s. It’s ___. (her / hers)', 'Это Мишель. Это её.', 'hers', 'her', 'No noun after it: hers.', 'Существительного нет: hers.'],
  ['They’re Liam’s. They’re ___. (his / hers)', 'Они Лиама. Они его.', 'his', 'hers', 'Liam is a boy: his.', 'Лиам — мальчик: his.'],
  ['It’s Grandad and Grandma’s. It’s ___. (his / theirs)', 'Это дедушки и бабушки. Это их.', 'theirs', 'his', 'Two people (Grandad and Grandma) and no noun after it: theirs.', 'Два человека (дедушка и бабушка), существительного нет: theirs.'],
  ['We have a new printer. It’s ___ printer. (our / ours)', 'У нас новый принтер. Это наш принтер.', 'our', 'ours', 'Noun after it (printer): our.', 'Дальше существительное (printer): our.'],
  ['That camera isn’t ___. It’s Dad’s. (our / ours)', 'Этот фотоаппарат не наш. Он папин.', 'ours', 'our', 'No noun after it: ours.', 'Существительного нет: ours.'],
  ['Tom and Lucy have got a tablet. It’s ___ tablet. (their / theirs)', 'У Тома и Люси есть планшет. Это их планшет.', 'their', 'theirs', 'Noun after it (tablet): their.', 'Дальше существительное (tablet): their.'],
  ['Whose is the green jacket? It’s ___. (his / he)', 'Чья зелёная куртка? Его.', 'his', 'he', '“He” is a subject (he plays). For things we say “his”.', '«He» — «он» (он играет). Про принадлежность — his.'],
];
/* ¿De quién es?: dueños (emoji, nombre) para las preguntas con dibujo */
const EN_OWNERS = [
  ['👦', 'Liam'], ['👧', 'Sara'], ['👩', 'Michelle'], ['👨', 'Dad'], ['👴👵', 'Grandad and Grandma'], ['🧒', 'Tom'],
];
const EN_PLURAL = ['headphones']; // se dice «these headphones»

/* have to: [frase con hueco, ruso, sujeto, +/−] */
const EN_HAVE = [
  ['I ___ get up early on Mondays.', 'Мне нужно рано вставать по понедельникам.', 'I', 1],
  ['She ___ wear a uniform at school.', 'Ей нужно носить форму в школе.', 'She', 1],
  ['He ___ do his homework every day.', 'Ему нужно делать домашнее задание каждый день.', 'He', 1],
  ['We ___ brush our teeth before bed.', 'Нам нужно чистить зубы перед сном.', 'We', 1],
  ['My dad ___ work late today.', 'Папе сегодня нужно работать допоздна.', 'He', 1],
  ['They ___ charge the tablet. It’s at 2%.', 'Им нужно зарядить планшет. Там 2%.', 'They', 1],
  ['You ___ mute your microphone in the online class.', 'На онлайн-уроке тебе нужно выключить микрофон.', 'You', 1],
  ['Sara ___ feed her cat every morning.', 'Саре нужно кормить кошку каждое утро.', 'She', 1],
  ['It’s Saturday! I ___ get up early.', 'Суббота! Мне не нужно рано вставать.', 'I', 0],
  ['You ___ be good at football to play with us.', 'Чтобы играть с нами, не обязательно хорошо играть в футбол.', 'You', 0],
  ['She ___ walk to school. Her mum takes her by car.', 'Ей не нужно идти в школу пешком. Мама отвозит её на машине.', 'She', 0],
  ['He ___ buy a new charger. He’s got one.', 'Ему не нужно покупать новую зарядку. У него она есть.', 'He', 0],
  ['We ___ wear a uniform on Fridays.', 'По пятницам нам не нужно носить форму.', 'We', 0],
  ['They ___ download the game. It’s on the tablet.', 'Им не нужно скачивать игру. Она уже на планшете.', 'They', 0],
  ['Liam ___ do homework today. It’s a holiday!', 'Лиаму сегодня не нужно делать домашку. Праздник!', 'He', 0],
];
const haveForm = (subj, pos) => {
  const third = subj === 'She' || subj === 'He';
  return pos ? (third ? 'has to' : 'have to') : (third ? 'doesn’t have to' : 'don’t have to');
};
/* Significado: [situación, ruso, respuesta correcta (have to / don’t have to), explicación en, ru] */
const EN_HAVE_MEANING = [
  ['It’s Sunday. There’s no school. I ___ get up at 7.', 'Воскресенье. Школы нет. Мне ___ вставать в 7.', 'don’t have to', 'No school, so it isn’t necessary.', 'Школы нет, значит, не обязательно.'],
  ['The tablet is at 1%. I ___ charge it.', 'У планшета 1%. Мне ___ его зарядить.', 'have to', 'It’s necessary: the battery is nearly empty.', 'Это необходимо: батарея почти села.'],
  ['The game is free. You ___ pay for it.', 'Игра бесплатная. Тебе ___ за неё платить.', 'don’t have to', 'Free = no money. Paying isn’t necessary.', 'Free — бесплатно. Платить не нужно.'],
  ['It’s very cold. You ___ wear a coat.', 'Очень холодно. Тебе ___ надеть пальто.', 'have to', 'It’s cold, so it’s necessary.', 'Холодно, значит, это нужно.'],
  ['You know the answer. You ___ look at the book.', 'Ты знаешь ответ. Тебе ___ смотреть в учебник.', 'don’t have to', 'You know it, so it isn’t necessary.', 'Ты знаешь, значит, не нужно.'],
  ['The teacher says: “Be quiet in the library.” We ___ be quiet.', 'Учитель говорит: «В библиотеке тихо». Нам ___ вести себя тихо.', 'have to', 'It’s a rule: it’s necessary.', 'Это правило: обязательно.'],
  ['We have a lot of food at home. We ___ go to the supermarket.', 'Дома много еды. Нам ___ идти в супермаркет.', 'don’t have to', 'There’s food, so it isn’t necessary.', 'Еда есть, значит, не нужно.'],
  ['My headphones are broken. I ___ buy new ones.', 'Мои наушники сломались. Мне ___ купить новые.', 'have to', 'Broken headphones: it’s necessary.', 'Наушники сломаны: это нужно.'],
];

/* Hábitos: [frase, ruso, emoji, verbo, ¿bueno?] */
const EN_HABITS = [
  ['I brush my teeth.', 'Я чищу зубы.', '🪥', 'brush', 1],
  ['I drink a lot of water.', 'Я пью много воды.', '💧', 'drink', 1],
  ['I like doing sports.', 'Я люблю заниматься спортом.', '⚽', 'like', 1],
  ['I eat a healthy breakfast.', 'Я ем полезный завтрак.', '🥣', 'eat', 1],
  ['I don’t spend a long time using screens.', 'Я не провожу много времени за экранами.', '📵', 'spend', 1],
  ['I wash my hands before meals.', 'Я мою руки перед едой.', '🧼', 'wash', 1],
  ['I go to bed early.', 'Я рано ложусь спать.', '🛏️', 'go', 1],
  ['I eat fruit and vegetables.', 'Я ем фрукты и овощи.', '🍎', 'eat', 1],
  ['I walk to school.', 'Я хожу в школу пешком.', '🚶', 'walk', 1],
  ['I sleep nine hours.', 'Я сплю девять часов.', '😴', 'sleep', 1],
  ['I eat a lot of sweets.', 'Я ем много сладкого.', '🍬', 'eat', 0],
  ['I spend hours on my tablet.', 'Я часами сижу в планшете.', '📱', 'spend', 0],
  ['I go to bed very late.', 'Я ложусь спать очень поздно.', '🌙', 'go', 0],
  ['I drink a lot of fizzy drinks.', 'Я пью много газировки.', '🥤', 'drink', 0],
];
const EN_GOOD_HABITS = EN_HABITS.filter(h => h[4]);

/* ---------- Generadores ---------- */
const gadgetOpt = ([w, ru]) => ({ fig: EI[w], ...T(w, ru) });
const enPair = list => {
  const [s, ru, ok, bad, ee, er] = Rnd.pick(list);
  return { type: 'choice', write: true, q: T(s, ru), options: [T(ok, ok), T(bad, bad)], answer: 0, explain: T(ee, er) };
};
function enListenPic(list, extra = {}) { // escucha una palabra → elige el dibujo
  const pick = Rnd.shuffle(list).slice(0, 4);
  const [w, ru] = pick[0];
  return {
    type: 'choice', listen: w,
    q: T('Listen and choose the picture.', 'Послушай и выбери картинку.'),
    writeQ: T('Listen and write the word.', 'Послушай и напиши слово.'),
    options: pick.map(gadgetOpt), answer: 0,
    explain: T(`You heard “${w}”.`, `Ты услышал «${w}» — ${ru}.`), ...extra,
  };
}
function enPicWord(list) { // dibujo → elige la palabra
  const pick = Rnd.shuffle(list).slice(0, 4);
  const [w, ru] = pick[0];
  return {
    type: 'choice', fig: EI[w],
    q: T('What’s this? Choose the word.', 'Что это? Выбери слово.'),
    options: pick.map(([x]) => T(x, x)), answer: 0,
    explain: T(`It’s ${/^[aeiou]/.test(w) ? 'an' : 'a'} ${w}.`, `Это ${w} — ${ru}.`),
  };
}
Object.assign(GEN, {
  enGadgetListen: () => enListenPic(EN_GADGETS),
  enGadgetPic: () => enPicWord(EN_GADGETS),
  enGadgetDef() {
    const pick = Rnd.shuffle(EN_GADGET_DEF).slice(0, 4);
    const [w, d, dr] = pick[0];
    return {
      type: 'choice', q: T(`${d} What is it?`, `${dr} Что это?`),
      options: pick.map(([x]) => T(x, x)), answer: 0,
      explain: T(`${d} It’s the ${w}.`, `${dr} Это ${w} — ${EN_GADGETS.find(g => g[0] === w)[1]}.`),
    };
  },
  enActionListen: () => enListenPic(EN_ACTIONS),
  enActionPic: () => enPicWord(EN_ACTIONS),
  enActionGap() {
    const [s, ru, ans, ee, er] = Rnd.pick(EN_ACTION_GAPS);
    const cap = /^___/.test(s);
    const fix = w => (cap ? w[0].toUpperCase() + w.slice(1) : w);
    const others = Rnd.shuffle(EN_ACTIONS.map(a => a[0]).filter(a => a !== ans.toLowerCase())).slice(0, 3);
    return {
      type: 'choice', q: T(s, ru),
      options: [ans, ...others].map(w => T(fix(w), fix(w))), answer: 0, explain: T(ee, er),
    };
  },
  enActionOpposite() {
    const [w, o] = Rnd.pick(EN_OPPOSITE);
    const others = Rnd.shuffle(EN_ACTIONS.map(a => a[0]).filter(a => a !== o && a !== w)).slice(0, 2);
    return {
      type: 'choice', q: T(`What’s the opposite of “${w}”?`, `Какое слово противоположно «${w}»?`),
      options: [o, ...others].map(x => T(x, x)), answer: 0,
      explain: T(`${w} ↔ ${o}`, `${w} (${EN_ACTIONS.find(a => a[0] === w)[1]}) ↔ ${o} (${EN_ACTIONS.find(a => a[0] === o)[1]})`),
    };
  },
  enPossPair: () => enPair(EN_POSS_PAIRS),
  enPossPron() { // It’s my tablet. → It’s mine.
    const [subj, adj, pron, ru] = Rnd.pick(EN_POSS);
    const [g] = Rnd.pick(EN_GADGETS.filter(x => !EN_PLURAL.includes(x[0])));
    const opts = adj === pron ? [pron] : [pron, adj]; // he: his = his, sin opciones repetidas
    opts.push(...Rnd.shuffle(EN_POSS.map(p => p[2]).filter(p => !opts.includes(p))).slice(0, 4 - opts.length));
    return {
      type: 'choice',
      q: T(`It’s ${adj} ${g}. → It’s ___.`, `Это ${ru} вещь (${g}). → Она ___.`),
      options: opts.map(x => T(x, x)), answer: 0,
      explain: T(`${adj} + noun (${adj} ${g}) → alone: ${pron}.`, `${adj} + существительное (${adj} ${g}) → без существительного: ${pron}.`),
    };
  },
  enPossWhose() { // dibujo con dueños → Whose is/are …?
    const owners = Rnd.shuffle(EN_OWNERS).slice(0, 3);
    const things = Rnd.shuffle(EN_GADGETS.slice(0, 10)).slice(0, 3);
    const k = Rnd.int(0, 2);
    const [thing] = things[k], [, name] = owners[k];
    const pl = EN_PLURAL.includes(thing);
    const fig = `<div class="own">${owners.map((o, i) => `<div class="own-c"><span class="own-e">${o[0]}</span><span class="own-n">${o[1]}</span><span class="own-f">${EI[things[i][0]]()}</span></div>`).join('')}</div>`;
    const ans = `${pl ? 'They’re' : 'It’s'} ${name}’s.`;
    const opts = [ans, `${pl ? 'They’re' : 'It’s'} ${name}.`, ...owners.filter((_, i) => i !== k).map(o => `${pl ? 'They’re' : 'It’s'} ${o[1]}’s.`)];
    return {
      type: 'choice', write: false, fig,
      q: T(`Whose ${pl ? 'are these' : 'is this'} ${thing}?`, pl ? `Чьи это ${thing}?` : `Чья это вещь (${thing})?`),
      options: opts.map(x => T(x, x)), answer: 0,
      explain: T(`The ${thing} ${pl ? 'are' : 'is'} next to ${name}: ${ans} We add ’s to the name.`, `${thing} рядом с ${name}: ${ans} К имени добавляем ’s.`),
    };
  },
  enWhoseVerb() {
    const [g] = Rnd.pick(EN_GADGETS.filter(x => x[0] !== 'mouse')); // mouse → mice: mejor no
    const isPl = EN_PLURAL.includes(g) || Math.random() < 0.4;
    const word = isPl && !EN_PLURAL.includes(g) ? g + 's' : g;
    return {
      type: 'choice', write: true,
      q: T(`Whose ___ ${isPl ? 'these' : 'this'} ${word}? (is / are)`, isPl ? `Чьи это ${word}?` : `Чья это вещь (${word})?`),
      options: isPl ? [T('are', 'are'), T('is', 'is')] : [T('is', 'is'), T('are', 'are')], answer: 0,
      explain: isPl ? T('These + plural → are: Whose are these …?', 'These + множественное число → are.') : T('This + one thing → is: Whose is this …?', 'This + один предмет → is.'),
    };
  },
  enHaveForm() {
    const [s, ru, subj, pos] = Rnd.pick(EN_HAVE);
    const ans = haveForm(subj, pos);
    const all = ['have to', 'has to', 'don’t have to', 'doesn’t have to'];
    const third = subj === 'She' || subj === 'He';
    return {
      type: 'choice', q: T(`${s} (${pos ? '+' : '−'})`, `${ru} (${pos ? '+' : '−'})`),
      options: [ans, ...all.filter(x => x !== ans)].map(x => T(x, x)), answer: 0,
      explain: T(`${third ? 'He / She' : 'I / You / We / They'} → ${ans}.${!pos && third ? ' After “doesn’t” we say “have”, not “has”.' : ''}`,
        `${third ? 'He / She (он / она)' : 'I / You / We / They'} → ${ans}.${!pos && third ? ' После «doesn’t» — have, а не has.' : ''}`),
    };
  },
  enHaveMeaning() {
    const [s, ru, ans, ee, er] = Rnd.pick(EN_HAVE_MEANING);
    return {
      type: 'choice', write: true, q: T(s, ru),
      options: [T(ans, ans), T(ans === 'have to' ? 'don’t have to' : 'have to', ans === 'have to' ? 'don’t have to' : 'have to')], answer: 0,
      explain: T(ee, er),
    };
  },
  enHabitPic() {
    const pick = Rnd.shuffle(EN_HABITS).slice(0, 4);
    const [p, ru, e] = pick[0];
    return {
      type: 'choice', fig: enEmoji(e),
      q: T('Look at the picture. Choose the sentence.', 'Посмотри на картинку. Выбери фразу.'),
      options: pick.map(h => T(h[0], h[1])), answer: 0,
      explain: T(`${e} ${p}`, `${e} ${ru}`),
    };
  },
  enHabitListen() {
    const pick = Rnd.shuffle(EN_HABITS).slice(0, 4);
    const [p, ru] = pick[0];
    return {
      type: 'choice', listen: p, write: false,
      q: T('Listen and choose the picture.', 'Послушай и выбери картинку.'),
      options: pick.map(h => ({ fig: enEmoji(h[2]), ...T(h[0], h[1]) })), answer: 0,
      explain: T(`You heard: “${p}”`, `Ты услышал: «${p}» — ${ru}`),
    };
  },
  enHabitVerb() {
    const verbs = ['brush', 'drink', 'eat', 'wash', 'go', 'walk', 'sleep', 'spend'];
    const clash = { go: 'walk', walk: 'go', sleep: 'spend', spend: 'sleep' }; // también tendrían sentido
    const h = Rnd.pick(EN_GOOD_HABITS.filter(x => verbs.includes(x[3])));
    const [p, ru, e, v] = h;
    const s = p.replace(new RegExp(`\\b${v}\\b`), '___');
    return {
      type: 'choice', q: T(`${e} ${s}`, `${e} ${ru}`),
      options: [v, ...Rnd.shuffle(verbs.filter(x => x !== v && x !== clash[v])).slice(0, 3)].map(x => T(x, x)), answer: 0,
      explain: T(p, ru),
    };
  },
});

/* ---------- Temas ---------- */
const EN1_TOPICS = [
  /* ===================================================== 1. GADGETS */
  {
    id: 'gadgets',
    color: '#862e9c',
    pages: '',
    title: T('Gadgets', 'Гаджеты (устройства)'),
    icon: EI.laptop,
    theory: [
      { t: 'p', ...T('Gadgets are machines and devices that we use every day: at home, at school and to talk to our friends.', 'Гаджеты — это устройства, которыми мы пользуемся каждый день: дома, в школе и чтобы общаться с друзьями.') },
      { t: 'tip', ...T('Tap 🔊 to listen to each word. Say it after the voice!', 'Нажми 🔊, чтобы послушать каждое слово. Повтори за голосом!') },
      { t: 'cards', items: EN_GADGET_DEF.map(([w, d, dr]) => ({ fig: EI[w], term: T(w, EN_GADGETS.find(g => g[0] === w)[1]), def: T(d, dr) })) },
      { t: 'h', ...T('a, an or nothing?', 'a, an или ничего?') },
      { t: 'p', ...T('We say “a” before a consonant sound: a camera, a laptop, a phone.', 'Перед согласным звуком говорим «a»: a camera, a laptop, a phone.') },
      { t: 'p', ...T('We say “an” before a vowel sound (a, e, i, o, u): an old phone, an iPad.', 'Перед гласным звуком (a, e, i, o, u) говорим «an»: an old phone, an iPad.') },
      { t: 'p', ...T('Headphones is always plural: these headphones, my headphones are…', 'Headphones — всегда множественное число: these headphones, my headphones are…') },
      { t: 'example', title: T('Example', 'Пример'), steps: [
        T('Look: there’s a flat computer with a big touch screen.', 'Смотри: плоский компьютер с большим сенсорным экраном.'),
        T('It isn’t a laptop: a laptop has a keyboard and you open it.', 'Это не laptop: у ноутбука есть клавиатура, и его открывают.'),
        T('It’s a tablet!', 'Это tablet (планшет)!'),
      ] },
    ],
    questions: [
      { id: 'en-ga-1', type: 'choice', q: T('Which one do you wear on your ears?', 'Что надевают на уши?'),
        options: [T('headphones', 'headphones'), T('keyboard', 'keyboard'), T('charger', 'charger'), T('mouse', 'mouse')], answer: 0,
        explain: T('You wear headphones on your ears.', 'Headphones (наушники) надевают на уши.') },
      { id: 'en-ga-2', type: 'choice', q: T('My phone is at 1%. I need my ___.', 'У телефона 1%. Мне нужна ___.'),
        options: [T('charger', 'charger'), T('camera', 'camera'), T('microphone', 'microphone'), T('screen', 'screen')], answer: 0,
        explain: T('A charger gives power to your phone.', 'Charger (зарядка) заряжает телефон.') },
      { id: 'en-ga-3', type: 'choice', q: T('I sing a song into the ___.', 'Я пою песню в ___.'),
        options: [T('microphone', 'microphone'), T('mouse', 'mouse'), T('printer', 'printer'), T('tablet', 'tablet')], answer: 0,
        explain: T('You sing or speak into a microphone.', 'В microphone (микрофон) поют или говорят.') },
      { id: 'en-ga-4', type: 'choice', q: T('I type my name on the ___.', 'Я печатаю своё имя на ___.'),
        options: [T('keyboard', 'keyboard'), T('headphones', 'headphones'), T('camera', 'camera'), T('speaker', 'speaker')], answer: 0,
        explain: T('You type letters on a keyboard.', 'Буквы печатают на keyboard (клавиатура).') },
      { id: 'en-ga-5', type: 'choice', q: T('Which word is NOT a gadget?', 'Какое слово НЕ гаджет?'),
        options: [T('jacket', 'jacket'), T('tablet', 'tablet'), T('laptop', 'laptop'), T('camera', 'camera')], answer: 0,
        explain: T('A jacket is clothes, not a gadget.', 'Jacket — это куртка (одежда), а не гаджет.') },
      { id: 'en-ga-6', type: 'choice', q: T('Choose the correct sentence.', 'Выбери правильное предложение.'),
        options: [T('These headphones are new.', 'Эти наушники новые.'), T('This headphones is new.', 'This headphones is new.'), T('This headphone are new.', 'This headphone are new.')], answer: 0,
        explain: T('Headphones is plural: these headphones are…', 'Headphones — множественное число: these headphones are…') },
      { id: 'en-ga-7', type: 'choice', q: T('Choose: ___ old laptop.', 'Выбери: ___ old laptop.'),
        options: [T('an', 'an'), T('a', 'a')], answer: 0, write: true,
        explain: T('“old” starts with a vowel sound: an old laptop.', '«old» начинается с гласного звука: an old laptop.') },
      { id: 'en-ga-8', type: 'choice', q: T('Choose: ___ red camera.', 'Выбери: ___ red camera.'),
        options: [T('a', 'a'), T('an', 'an')], answer: 0, write: true,
        explain: T('“red” starts with a consonant sound: a red camera.', '«red» начинается с согласного звука: a red camera.') },
      { id: 'en-ga-9', type: 'choice', q: T('You click it to use a computer. It isn’t an animal!', 'На неё нажимают, чтобы работать с компьютером. Это не животное!'),
        options: [T('mouse', 'mouse'), T('cat', 'cat'), T('keyboard', 'keyboard'), T('screen', 'screen')], answer: 0,
        explain: T('A computer mouse!', 'Компьютерная мышь — mouse!') },
      { id: 'en-ga-10', type: 'sort', q: T('Where do you use it? Mostly to listen or mostly to look?', 'Для чего это больше? Слушать или смотреть?'),
        groups: [T('to listen 👂', 'слушать 👂'), T('to look 👀', 'смотреть 👀')],
        items: [
          { label: 'headphones', fig: EI.headphones }, { label: 'screen', fig: EI.screen }, { label: 'speaker', fig: EI.speaker }, { label: 'camera', fig: EI.camera },
        ], answer: [0, 1, 0, 1],
        explain: T('Headphones and speakers are for listening. Screens and cameras are for looking and taking photos.', 'Наушники и колонки — чтобы слушать. Экран и фотоаппарат — чтобы смотреть и фотографировать.') },
    ],
    gens: ['enGadgetListen', 'enGadgetPic', 'enGadgetDef'],
  },

  /* ===================================================== 2. ACTIONS */
  {
    id: 'actions',
    color: '#1971c2',
    pages: '',
    title: T('Actions', 'Действия'),
    icon: EI.download,
    theory: [
      { t: 'p', ...T('These are words for the things we do with our gadgets. They are verbs.', 'Это слова для того, что мы делаем с гаджетами. Это глаголы.') },
      { t: 'cards', items: [
        { fig: EI.download, term: T('download', 'скачать'), def: T('Take something from the internet to your device: a game, a song, a photo.', 'Взять что-то из интернета на своё устройство: игру, песню, фото.') },
        { fig: EI.upload, term: T('upload', 'загрузить'), def: T('Put something from your device on the internet: in the cloud, on a website.', 'Отправить что-то со своего устройства в интернет: в облако, на сайт.') },
        { fig: EI.mute, term: T('mute', 'выключить звук'), def: T('Turn off the sound or the microphone.', 'Выключить звук или микрофон.') },
        { fig: EI.unmute, term: T('unmute', 'включить звук'), def: T('Turn the sound or the microphone on again.', 'Снова включить звук или микрофон.') },
        { fig: EI.send, term: T('send', 'отправить'), def: T('Make a message, an email or a photo go to another person.', 'Отправить сообщение, письмо или фото другому человеку.') },
        { fig: EI.record, term: T('record', 'записать'), def: T('Make a video or a sound file to watch or listen to later.', 'Записать видео или звук, чтобы посмотреть или послушать потом.') },
      ] },
      { t: 'h', ...T('Opposites', 'Противоположности') },
      { t: 'p', ...T('download ↔ upload: down = to you, up = to the internet.', 'download ↔ upload: down — вниз, к тебе; up — вверх, в интернет.') },
      { t: 'p', ...T('mute ↔ unmute: “un-” means “the opposite”.', 'mute ↔ unmute: «un-» значит «наоборот».') },
      { t: 'example', title: T('Example', 'Пример'), steps: [
        T('In the video call, your friends say: “We can’t hear you!”', 'В видеозвонке друзья говорят: «Мы тебя не слышим!»'),
        T('Your microphone is off (muted).', 'Твой микрофон выключен (muted).'),
        T('So you have to unmute it: “Unmute your microphone!”', 'Значит, нужно его включить: «Unmute your microphone!»'),
      ] },
    ],
    questions: [
      { id: 'en-ac-1', type: 'choice', q: T('You want a new game from the internet on your tablet. What do you do?', 'Хочешь новую игру из интернета на планшет. Что ты делаешь?'),
        options: [T('download', 'download'), T('upload', 'upload'), T('mute', 'mute'), T('record', 'record')], answer: 0,
        explain: T('From the internet to you: download.', 'Из интернета к тебе — download.') },
      { id: 'en-ac-2', type: 'choice', q: T('You want to put your video on the school website. What do you do?', 'Хочешь выложить своё видео на сайт школы. Что ты делаешь?'),
        options: [T('upload', 'upload'), T('download', 'download'), T('unmute', 'unmute'), T('send', 'send')], answer: 0,
        explain: T('From you to the internet: upload.', 'От тебя в интернет — upload.') },
      { id: 'en-ac-3', type: 'choice', q: T('Your dog is barking in the online class. What do you do?', 'Во время онлайн-урока лает твоя собака. Что ты делаешь?'),
        options: [T('mute', 'mute'), T('unmute', 'unmute'), T('download', 'download'), T('upload', 'upload')], answer: 0,
        explain: T('Mute your microphone, so nobody hears the dog.', 'Выключи микрофон (mute), чтобы собаку никто не слышал.') },
      { id: 'en-ac-4', type: 'choice', q: T('The teacher asks you a question in the online class. Your microphone is off. What do you do?', 'Учитель задаёт тебе вопрос на онлайн-уроке. Микрофон выключен. Что ты делаешь?'),
        options: [T('unmute', 'unmute'), T('mute', 'mute'), T('record', 'record'), T('download', 'download')], answer: 0,
        explain: T('You need to speak: unmute.', 'Тебе нужно говорить: unmute.') },
      { id: 'en-ac-5', type: 'choice', q: T('Which button do you press to make a video?', 'Какую кнопку нажать, чтобы снять видео?'),
        options: [T('record', 'record'), T('send', 'send'), T('mute', 'mute'), T('upload', 'upload')], answer: 0,
        explain: T('REC = record.', 'REC — record (записать).') },
      { id: 'en-ac-6', type: 'choice', q: T('You write a message to your grandma. Then you ___ it.', 'Ты пишешь сообщение бабушке. Потом ты его ___.'),
        options: [T('send', 'send'), T('record', 'record'), T('download', 'download'), T('unmute', 'unmute')], answer: 0,
        explain: T('A message goes to another person: send.', 'Сообщение уходит другому человеку — send.') },
      { id: 'en-ac-7', type: 'choice', q: T('Which word is the opposite of “upload”?', 'Какое слово противоположно «upload»?'),
        options: [T('download', 'download'), T('unmute', 'unmute'), T('send', 'send')], answer: 0,
        explain: T('upload ↔ download.', 'upload ↔ download.') },
      { id: 'en-ac-8', type: 'sort', q: T('Is it about sound or about the internet?', 'Это про звук или про интернет?'),
        groups: [T('sound 🔊', 'звук 🔊'), T('internet ☁️', 'интернет ☁️')],
        items: [
          { label: 'mute', fig: EI.mute }, { label: 'download', fig: EI.download }, { label: 'unmute', fig: EI.unmute }, { label: 'upload', fig: EI.upload },
        ], answer: [0, 1, 0, 1],
        explain: T('mute / unmute are about sound. download / upload are about the internet.', 'mute / unmute — про звук. download / upload — про интернет.') },
    ],
    gens: ['enActionListen', 'enActionPic', 'enActionGap', 'enActionGap', 'enActionOpposite'],
  },

  /* ===================================================== 3. POSSESSIVES */
  {
    id: 'possessives',
    color: '#e8590c',
    pages: '',
    title: T('Possessives', 'Притяжательные (чей?)'),
    icon: enEmoji('🎒'),
    theory: [
      { t: 'p', ...T('We ask “Whose…?” to know who has something.', 'Спрашиваем «Whose…?» («Чей?»), чтобы узнать, кому принадлежит вещь.') },
      { t: 'p', ...T('Whose is this green jacket? (one thing → is this)', 'Чья это зелёная куртка? (один предмет → is this)') },
      { t: 'p', ...T('Whose are these headphones? (two or more → are these)', 'Чьи это наушники? (два и больше → are these)') },
      { t: 'h', ...T('my or mine?', 'my или mine?') },
      { t: 'tip', ...T('Is there a noun after it? Yes → my, your, her… No → mine, yours, hers…', 'После слова есть существительное? Да → my, your, her… Нет → mine, yours, hers…') },
      { t: 'cards', items: EN_POSS.map(([s, a, p, ru]) => ({ term: T(`${s} → ${a} → ${p}`, `${s} → ${ru}`), def: T(`It’s ${a} charger. It’s ${p}.`, `Это ${ru} зарядка. Она ${ru}.`) })) },
      { t: 'h', ...T('’s with names', '’s с именами') },
      { t: 'p', ...T('Liam has a tablet. → It’s Liam’s tablet. → It’s Liam’s.', 'У Лиама есть планшет. → Это планшет Лиама. → Это Лиама.') },
      { t: 'p', ...T('It’s Dad’s tablet. It’s his tablet.', 'Это папин планшет. Это его планшет.') },
      { t: 'h', ...T('Watch out!', 'Осторожно, ловушки!') },
      { t: 'p', ...T('1. “his” is the same in both forms: It’s his laptop. It’s his.', '1. «his» одинаковое в обеих формах: It’s his laptop. It’s his.') },
      { t: 'p', ...T('2. Two people have one thing: we put ’s only once, at the end. It’s Grandad and Grandma’s. (not Grandad’s and Grandma’s)', '2. Одна вещь у двух людей: ’s ставим один раз, в конце. It’s Grandad and Grandma’s. (не Grandad’s and Grandma’s)') },
      { t: 'example', title: T('Example', 'Пример'), steps: [
        T('Whose is the grey laptop? It’s Michelle’s.', 'Чей серый ноутбук? Мишель.'),
        T('Michelle is a girl. With a noun → her laptop. Alone → hers.', 'Мишель — девочка. С существительным → her laptop. Без него → hers.'),
        T('So: It’s Michelle’s. It’s hers.', 'Итак: It’s Michelle’s. It’s hers.'),
      ] },
    ],
    questions: [
      { id: 'en-po-1', type: 'choice', write: true, q: T('Whose is the green jacket? It’s Grandad and Grandma’s. It’s ___. (his / theirs)', 'Чья зелёная куртка? Дедушки и бабушки. Она ___.'),
        options: [T('theirs', 'theirs'), T('his', 'his')], answer: 0,
        explain: T('Two people → theirs.', 'Два человека → theirs (их).') },
      { id: 'en-po-2', type: 'choice', write: true, q: T('Whose is the tablet? It’s ___. It’s his tablet. (Dad / Dad’s)', 'Чей планшет? ___. Это его планшет.'),
        options: [T('Dad’s', 'Dad’s'), T('Dad', 'Dad')], answer: 0,
        explain: T('We add ’s to show who has it: Dad’s.', 'Добавляем ’s, чтобы показать, чья вещь: Dad’s.') },
      { id: 'en-po-3', type: 'choice', write: true, q: T('Whose is the grey laptop? It’s Michelle’s. It’s ___. (her / hers)', 'Чей серый ноутбук? Мишель. Он ___.'),
        options: [T('hers', 'hers'), T('her', 'her')], answer: 0,
        explain: T('No noun after it → hers.', 'После слова нет существительного → hers.') },
      { id: 'en-po-4', type: 'choice', write: true, q: T('Whose are the headphones? They’re Liam’s. They’re ___. (his / hers)', 'Чьи наушники? Лиама. Они ___.'),
        options: [T('his', 'his'), T('hers', 'hers')], answer: 0,
        explain: T('Liam is a boy → his.', 'Лиам — мальчик → his.') },
      { id: 'en-po-5', type: 'choice', write: true, q: T('Whose is the book? It’s Sara’s. It’s ___ book. (her / your)', 'Чья книга? Сары. Это ___ книга.'),
        options: [T('her', 'her'), T('your', 'your')], answer: 0,
        explain: T('Sara is a girl and “book” comes after it → her book.', 'Сара — девочка, дальше идёт «book» → her book.') },
      { id: 'en-po-6', type: 'choice', q: T('Which sentence is correct?', 'Какое предложение правильное?'),
        options: [T('It’s Grandad and Grandma’s.', 'Это дедушки и бабушки.'), T('It’s Grandad’s and Grandma’s.', 'It’s Grandad’s and Grandma’s.'), T('It’s Grandad and Grandma.', 'It’s Grandad and Grandma.')], answer: 0,
        explain: T('One thing, two people: ’s only once, at the end.', 'Одна вещь у двух людей: ’s один раз, в конце.') },
      { id: 'en-po-7', type: 'choice', q: T('Which sentence is correct?', 'Какое предложение правильное?'),
        options: [T('It’s his. It’s his phone.', 'Это его. Это его телефон.'), T('It’s hiss. It’s his phone.', 'It’s hiss. It’s his phone.'), T('It’s his. It’s hiss phone.', 'It’s his. It’s hiss phone.')], answer: 0,
        explain: T('“his” is the same in both forms.', '«his» одинаковое в обеих формах.') },
      { id: 'en-po-8', type: 'choice', write: true, q: T('Whose ___ these headphones? (is / are)', 'Чьи это наушники?'),
        options: [T('are', 'are'), T('is', 'is')], answer: 0,
        explain: T('These headphones → are.', 'These headphones (мн. ч.) → are.') },
      { id: 'en-po-9', type: 'choice', write: true, q: T('Whose is ___ charger? (this / these)', 'Чья это зарядка?'),
        options: [T('this', 'this'), T('these', 'these')], answer: 0,
        explain: T('One charger → this.', 'Одна зарядка → this.') },
      { id: 'en-po-10', type: 'choice', q: T('We’ve got a new camera. It’s ___.', 'У нас новый фотоаппарат. Он ___.'),
        options: [T('ours', 'ours'), T('our', 'our'), T('mine', 'mine'), T('theirs', 'theirs')], answer: 0,
        explain: T('We → ours (no noun after it).', 'We → ours (существительного нет).') },
      { id: 'en-po-11', type: 'sort', q: T('Is there a noun after it? Sort the words.', 'Есть ли после слова существительное? Распредели.'),
        groups: [T('+ noun (my laptop)', '+ существительное'), T('alone (It’s mine.)', 'без существительного')],
        items: [{ label: 'my' }, { label: 'mine' }, { label: 'your' }, { label: 'yours' }, { label: 'her' }, { label: 'hers' }, { label: 'our' }, { label: 'theirs' }],
        answer: [0, 1, 0, 1, 0, 1, 0, 1],
        explain: T('my, your, her, our, their + noun. mine, yours, hers, ours, theirs alone. his — both!', 'my, your, her, our, their — с существительным. mine, yours, hers, ours, theirs — без него. his — и так и так!') },
    ],
    gens: ['enPossPair', 'enPossPair', 'enPossPron', 'enPossWhose', 'enWhoseVerb'],
  },

  /* ===================================================== 4. HAVE TO / DON’T HAVE TO */
  {
    id: 'haveto',
    color: '#2b8a3e',
    pages: '',
    title: T('have to / don’t have to', 'have to / don’t have to (надо / не обязательно)'),
    icon: enEmoji('✅'),
    theory: [
      { t: 'p', ...T('have to = it’s necessary. You must do it.', 'have to — надо, обязательно.') },
      { t: 'p', ...T('don’t have to = it isn’t necessary. You can do it, but you don’t need to.', 'don’t have to — не обязательно. Можно сделать, но не нужно.') },
      { t: 'cards', items: [
        { term: T('I / You / We / They have to', 'Я / ты / мы / они должны'), def: T('We have to work late.', 'Нам надо работать допоздна.') },
        { term: T('He / She has to', 'Он / она должен(на)'), def: T('She has to work late.', 'Ей надо работать допоздна.') },
        { term: T('I / You / We / They don’t have to', 'Мне / тебе / нам / им не обязательно'), def: T('You don’t have to be good at football.', 'Тебе не обязательно хорошо играть в футбол.') },
        { term: T('He / She doesn’t have to', 'Ему / ей не обязательно'), def: T('He doesn’t have to be good at football.', 'Ему не обязательно хорошо играть в футбол.') },
      ] },
      { t: 'tip', ...T('He / She: has to. But after “doesn’t” we say “have”: She doesn’t have to… (not “doesn’t has to”).', 'He / She: has to. Но после «doesn’t» — have: She doesn’t have to… (а не «doesn’t has to»).') },
      { t: 'h', ...T('Good habits with have to', 'Полезные привычки с have to') },
      { t: 'p', ...T('You have to brush your teeth every day.', 'Тебе надо чистить зубы каждый день.') },
      { t: 'p', ...T('She has to drink a lot of water.', 'Ей надо пить много воды.') },
      { t: 'example', title: T('Example', 'Пример'), steps: [
        T('“My brother ___ go to school on Saturdays.” (−)', '«Моему брату ___ ходить в школу по субботам». (−)'),
        T('My brother = he. Negative → doesn’t have to.', 'My brother — это he. Отрицание → doesn’t have to.'),
        T('My brother doesn’t have to go to school on Saturdays.', 'Моему брату не нужно ходить в школу по субботам.'),
      ] },
    ],
    questions: [
      { id: 'en-ht-1', type: 'choice', q: T('She ___ work late. (+)', 'Ей надо работать допоздна.'),
        options: [T('has to', 'has to'), T('have to', 'have to'), T('doesn’t have to', 'doesn’t have to')], answer: 0,
        explain: T('She → has to.', 'She → has to.') },
      { id: 'en-ht-2', type: 'choice', q: T('They ___ be good at football. (−)', 'Им не обязательно хорошо играть в футбол.'),
        options: [T('don’t have to', 'don’t have to'), T('doesn’t have to', 'doesn’t have to'), T('have to', 'have to')], answer: 0,
        explain: T('They → don’t have to.', 'They → don’t have to.') },
      { id: 'en-ht-3', type: 'choice', q: T('Which sentence is correct?', 'Какое предложение правильное?'),
        options: [T('He doesn’t have to go.', 'Ему не нужно идти.'), T('He doesn’t has to go.', 'He doesn’t has to go.'), T('He don’t have to go.', 'He don’t have to go.')], answer: 0,
        explain: T('He doesn’t + have to.', 'He doesn’t + have to.') },
      { id: 'en-ht-4', type: 'choice', q: T('Which sentence is correct?', 'Какое предложение правильное?'),
        options: [T('I have to brush my teeth.', 'Мне надо почистить зубы.'), T('I has to brush my teeth.', 'I has to brush my teeth.'), T('I have brush my teeth.', 'I have brush my teeth.')], answer: 0,
        explain: T('I → have to + verb.', 'I → have to + глагол.') },
      { id: 'en-ht-5', type: 'choice', q: T('What does “You don’t have to come” mean?', 'Что значит «You don’t have to come»?'),
        options: [T('It isn’t necessary to come.', 'Приходить не обязательно.'), T('You can’t come.', 'Тебе нельзя приходить.'), T('You have to come.', 'Ты должен прийти.')], answer: 0,
        explain: T('don’t have to = not necessary. It doesn’t mean “you can’t”.', 'don’t have to — «не обязательно», а не «нельзя».') },
      { id: 'en-ht-6', type: 'choice', q: T('My mum ___ get up at 6. She starts work at 7. (+)', 'Маме надо вставать в 6. Она начинает работать в 7.'),
        options: [T('has to', 'has to'), T('have to', 'have to'), T('doesn’t have to', 'doesn’t have to'), T('don’t have to', 'don’t have to')], answer: 0,
        explain: T('My mum = she → has to.', 'My mum — это she → has to.') },
      { id: 'en-ht-7', type: 'sort', q: T('Necessary or not necessary at school?', 'В школе это обязательно или нет?'),
        groups: [T('have to ✅', 'обязательно ✅'), T('don’t have to 🆗', 'не обязательно 🆗')],
        items: [{ label: 'do your homework' }, { label: 'bring a toy' }, { label: 'listen to the teacher' }, { label: 'wear a hat' }],
        answer: [0, 1, 0, 1],
        explain: T('You have to do your homework and listen to the teacher. You don’t have to bring a toy or wear a hat.', 'Домашку делать и слушать учителя — надо. Приносить игрушку и носить шапку — не обязательно.') },
    ],
    gens: ['enHaveForm', 'enHaveForm', 'enHaveMeaning'],
  },

  /* ===================================================== 5. HEALTHY HABITS */
  {
    id: 'habits',
    color: '#c2255c',
    pages: '',
    title: T('Healthy habits', 'Полезные привычки'),
    icon: enEmoji('🍎'),
    theory: [
      { t: 'p', ...T('A habit is something you do again and again, every day or every week.', 'Привычка — это то, что ты делаешь снова и снова: каждый день или каждую неделю.') },
      { t: 'cards', items: EN_GOOD_HABITS.map(([p, ru, e]) => ({ fig: enEmoji(e), term: T(p, ru), def: T('Good habit 👍', 'Полезная привычка 👍') })) },
      { t: 'h', ...T('Bad habits', 'Вредные привычки') },
      { t: 'cards', items: EN_HABITS.filter(h => !h[4]).map(([p, ru, e]) => ({ fig: enEmoji(e), term: T(p, ru), def: T('Bad habit 👎', 'Вредная привычка 👎') })) },
      { t: 'tip', ...T('“I don’t…” = I never do it: I don’t spend a long time using screens.', '«I don’t…» — я так не делаю: I don’t spend a long time using screens.') },
      { t: 'p', ...T('You have to brush your teeth. You have to drink a lot of water.', 'Надо чистить зубы. Надо пить много воды.') },
      { t: 'example', title: T('Example', 'Пример'), steps: [
        T('Say other good habits you have.', 'Назови другие полезные привычки, которые у тебя есть.'),
        T('I wash my hands before meals. I go to bed early.', 'Я мою руки перед едой. Я рано ложусь спать.'),
        T('I don’t eat a lot of sweets.', 'Я не ем много сладкого.'),
      ] },
    ],
    questions: [
      { id: 'en-hb-1', type: 'choice', q: T('Which one is a good habit?', 'Какая привычка полезная?'),
        options: [T('I drink a lot of water.', 'Я пью много воды.'), T('I eat a lot of sweets.', 'Я ем много сладкого.'), T('I go to bed very late.', 'Я ложусь очень поздно.')], answer: 0,
        explain: T('Water is good for you!', 'Вода полезна!') },
      { id: 'en-hb-2', type: 'choice', q: T('I ___ my teeth after breakfast.', 'Я ___ зубы после завтрака.'),
        options: [T('brush', 'brush'), T('drink', 'drink'), T('eat', 'eat'), T('walk', 'walk')], answer: 0,
        explain: T('I brush my teeth.', 'I brush my teeth — я чищу зубы.') },
      { id: 'en-hb-3', type: 'choice', q: T('I like ___ sports.', 'Я люблю ___ спортом.'),
        options: [T('doing', 'doing'), T('do', 'do'), T('does', 'does')], answer: 0,
        explain: T('like + -ing: I like doing sports.', 'like + -ing: I like doing sports.') },
      { id: 'en-hb-4', type: 'choice', q: T('I ___ spend a long time using screens.', 'Я ___ провожу много времени за экранами.'),
        options: [T('don’t', 'don’t'), T('doesn’t', 'doesn’t'), T('not', 'not')], answer: 0,
        explain: T('I don’t + verb.', 'I don’t + глагол.') },
      { id: 'en-hb-5', type: 'choice', q: T('I eat a ___ breakfast: fruit, milk and cereal.', 'Я ем ___ завтрак: фрукты, молоко и хлопья.'),
        options: [T('healthy', 'healthy'), T('long', 'long'), T('late', 'late')], answer: 0,
        explain: T('Healthy = good for your body.', 'Healthy — полезный для здоровья.') },
      { id: 'en-hb-6', type: 'sort', q: T('Good habit or bad habit?', 'Полезная привычка или вредная?'),
        groups: [T('good 👍', 'полезная 👍'), T('bad 👎', 'вредная 👎')],
        items: [
          { label: 'I brush my teeth.' }, { label: 'I eat a lot of sweets.' }, { label: 'I walk to school.' },
          { label: 'I spend hours on my tablet.' }, { label: 'I go to bed early.' }, { label: 'I drink a lot of fizzy drinks.' },
        ], answer: [0, 1, 0, 1, 0, 1],
        explain: T('Good: brushing teeth, walking, going to bed early. Bad: sweets, hours on the tablet, fizzy drinks.', 'Полезно: чистить зубы, ходить пешком, рано ложиться. Вредно: сладкое, часы в планшете, газировка.') },
      { id: 'en-hb-7', type: 'choice', q: T('You ___ wash your hands before meals.', 'Тебе ___ мыть руки перед едой.'),
        options: [T('have to', 'have to'), T('has to', 'has to'), T('doesn’t have to', 'doesn’t have to')], answer: 0,
        explain: T('You → have to. It’s a good habit!', 'You → have to. Это полезная привычка!') },
    ],
    gens: ['enHabitPic', 'enHabitListen', 'enHabitVerb'],
  },
];

UNITS.en1 = {
  id: 'en1', subject: 'english', lang: 'en',
  storeKey: 'en1-v1',
  kicker: T('Unit 1', 'Раздел 1'),
  title: T('Gadgets and good habits', 'Гаджеты и полезные привычки'),
  voice: 'en-US',
  accents: ['’'],
  filler: ['the', 'a', 'an'],
  simCounts: [4, 4, 4, 4, 4],
  topics: EN1_TOPICS,
};
