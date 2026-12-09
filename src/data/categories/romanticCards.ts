// ROMANTIC Category Cards - 500 Bilingual Couple Cards
// Distribution: 125 truth, 125 dare, 125 question, 125 challenge

import { BilingualCard } from '../cardTypes';


const ROMANTIC_TRUTH_TEMPLATES = [
  { tr: { t: "İlk İzlenim", d: "Beni ilk gördüğünde ne düşündün?" }, en: { t: "Первое впечатление", d: "Что ты подумал(а), когда впервые меня увидел(а)?" }, i: 2 },
  { tr: { t: "Aşık Olma Anı", d: "Bana aşık olduğunu ilk ne zaman anladın?" }, en: { t: "Момент влюблённости", d: "Когда ты впервые понял(а), что влюбляешься в меня?" }, i: 2 },
  { tr: { t: "En Romantik An", d: "Birlikte yaşadığımız en romantik an neydi?" }, en: { t: "Самый романтичный момент", d: "Какой момент в нашей совместной жизни был самым романтичным?" }, i: 2 },
  { tr: { t: "Sevdiğim Özellik", d: "Bendeki en çok sevdiğin fiziksel özellik nedir?" }, en: { t: "Любимая черта", d: "Какая моя внешняя черта тебе нравится больше всего?" }, i: 2 },
  { tr: { t: "Aşk Şarkısı", d: "Beni düşündüğünde aklına gelen şarkı hangisi?" }, en: { t: "Песня о любви", d: "Какая песня приходит тебе на ум, когда ты думаешь обо мне?" }, i: 2 },
  { tr: { t: "Hayalindeki Randevu", d: "Benimle hayalindeki randevu nasıl olurdu?" }, en: { t: "Идеальное свидание", d: "Как выглядело бы свидание твоей мечты со мной?" }, i: 2 },
  { tr: { t: "Özel Anlar", d: "Birlikte yaşadığımız en özel an hangisiydi?" }, en: { t: "Особенный момент", d: "Какой момент, пережитый вместе, был для тебя самым особенным?" }, i: 3 },
  { tr: { t: "Geleceğimiz", d: "5 yıl sonra bizi nasıl hayal ediyorsun?" }, en: { t: "Наше будущее", d: "Какими ты представляешь нас через пять лет?" }, i: 3 },
  { tr: { t: "Seni Mutlu Eden", d: "Yaptığım hangi küçük şey seni en çok mutlu ediyor?" }, en: { t: "Что радует тебя", d: "Какой мой небольшой поступок радует тебя больше всего?" }, i: 2 },
  { tr: { t: "İlk Öpücük", d: "İlk öpücüğümüzü hatırlıyor musun? Nasıl hissettirdi?" }, en: { t: "Первый поцелуй", d: "Помнишь наш первый поцелуй? Что ты тогда почувствовал(а)?" }, i: 2 },
];

const ROMANTIC_DARE_TEMPLATES = [
  { tr: { t: "Aşk Mektubu", d: "Bana kısa bir aşk mektubu yaz ve oku." }, en: { t: "Любовное письмо", d: "Напиши мне короткое любовное письмо и прочитай его вслух." }, i: 2 },
  { tr: { t: "Yavaş Dans", d: "En sevdiğim şarkıyla benimle yavaş dans et." }, en: { t: "Медленный танец", d: "Потанцуй со мной медленный танец под мою любимую песню." }, i: 2 },
  { tr: { t: "Şiir Oku", d: "Bana özel bir şiir yaz ve oku." }, en: { t: "Прочитай стихотворение", d: "Напиши для меня стихотворение и прочитай его." }, i: 2 },
  { tr: { t: "Tatlı Mesaj", d: "Bana şu an telefonundan çok tatlı bir mesaj gönder." }, en: { t: "Милое сообщение", d: "Прямо сейчас отправь мне со своего телефона очень милое сообщение." }, i: 1 },
  { tr: { t: "Gözlerime Bak", d: "Gözlerimin içine bakarak neden seni sevdiğimi söyle." }, en: { t: "Посмотри мне в глаза", d: "Глядя мне в глаза, расскажи, почему я тебя люблю." }, i: 3 },
  { tr: { t: "Sürpriz Öpücük", d: "Beklemediğim bir anda bana sürpriz bir öpücük ver." }, en: { t: "Неожиданный поцелуй", d: "Поцелуй меня неожиданно, когда я совсем этого не жду." }, i: 2 },
  { tr: { t: "Romantik Söz", d: "Bana en romantik sözünü söyle." }, en: { t: "Романтические слова", d: "Скажи мне самые романтичные слова, которые приходят тебе в голову." }, i: 2 },
  { tr: { t: "Güzel Anı", d: "Birlikte yaşadığımız en güzel anıyı anlat." }, en: { t: "Прекрасное воспоминание", d: "Расскажи о самом прекрасном нашем совместном воспоминании." }, i: 2 },
];

const ROMANTIC_QUESTION_TEMPLATES = [
  { tr: { t: "Rüya Tatil", d: "Benimle gitmek istediğin rüya tatil yeri neresi?" }, en: { t: "Отпуск мечты", d: "Куда бы ты хотел(а) отправиться со мной в отпуск своей мечты?" }, i: 2 },
  { tr: { t: "Mükemmel Gün", d: "Benimle geçireceğin mükemmel bir gün nasıl olurdu?" }, en: { t: "Идеальный день", d: "Как бы выглядел твой идеальный день, проведённый со мной?" }, i: 2 },
  { tr: { t: "Aşk Dili", d: "Sana olan sevgimi en iyi nasıl gösterebilirim?" }, en: { t: "Язык любви", d: "Как мне лучше всего показывать тебе свою любовь?" }, i: 2 },
  { tr: { t: "Özel Şarkı", d: "Bizim özel şarkımız olsaydı, hangisi olurdu?" }, en: { t: "Наша песня", d: "Если бы у нас была своя особенная песня, что бы это была за песня?" }, i: 2 },
  { tr: { t: "Gelecek Hayaller", d: "Gelecekte birlikte neler yapmak istersin?" }, en: { t: "Мечты о будущем", d: "Что бы ты хотел(а) делать вместе в будущем?" }, i: 2 },
  { tr: { t: "Romantik Hareket", d: "Yaptığım en romantik hareket neydi?" }, en: { t: "Романтический поступок", d: "Какой мой поступок показался тебе самым романтичным?" }, i: 2 },
  { tr: { t: "Aşk Tarifleme", d: "Aşkı nasıl tanımlarsın?" }, en: { t: "Что такое любовь", d: "Как бы ты определил(а), что такое любовь?" }, i: 3 },
];

const ROMANTIC_CHALLENGE_TEMPLATES = [
  { tr: { t: "30 Saniye Bakışma", d: "30 saniye durmadan gözlerine bakacağım, gülmemeye çalış." }, en: { t: "Взгляд на 30 секунд", d: "Я буду смотреть тебе в глаза 30 секунд. Постарайся не улыбаться." }, i: 2 },
  { tr: { t: "Övgü Yarışması", d: "Sırayla birbirinizi övün, kim daha romantik?" }, en: { t: "Соревнование комплиментов", d: "По очереди говорите друг другу комплименты. Кто окажется романтичнее?" }, i: 2 },
  { tr: { t: "Aşk Hikayesi", d: "İlişkinizin hikayesini 1 dakikada anlatın." }, en: { t: "История любви", d: "Расскажите историю ваших отношений за одну минуту." }, i: 2 },
  { tr: { t: "Kalp Atışı", d: "Elini kalbimin üstüne koy, hissettiklerini anlat." }, en: { t: "Биение сердца", d: "Положи руку мне на сердце и расскажи, что ты чувствуешь." }, i: 3 },
  { tr: { t: "Fısıldama", d: "Kulağıma en sevdiğin şeyleri fısılda." }, en: { t: "Шёпот на ушко", d: "Прошепчи мне на ухо, что тебе во мне нравится больше всего." }, i: 2 },
];


function generateRomanticCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  
  for (let i = 0; i < 125; i++) {
    const template = ROMANTIC_TRUTH_TEMPLATES[i % ROMANTIC_TRUTH_TEMPLATES.length];
    const variant = Math.floor(i / ROMANTIC_TRUTH_TEMPLATES.length);
    cards.push({
      id: `romantic_${String(i + 1).padStart(3, '0')}`,
      type: "truth",
      category: "romantic",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: { title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t, description: template.tr.d },
        en: { title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t, description: template.en.d }
      }
    });
  }
  
  for (let i = 0; i < 125; i++) {
    const template = ROMANTIC_DARE_TEMPLATES[i % ROMANTIC_DARE_TEMPLATES.length];
    const variant = Math.floor(i / ROMANTIC_DARE_TEMPLATES.length);
    cards.push({
      id: `romantic_${String(i + 126).padStart(3, '0')}`,
      type: "dare",
      category: "romantic",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: { title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t, description: template.tr.d },
        en: { title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t, description: template.en.d }
      }
    });
  }
  
  for (let i = 0; i < 125; i++) {
    const template = ROMANTIC_QUESTION_TEMPLATES[i % ROMANTIC_QUESTION_TEMPLATES.length];
    const variant = Math.floor(i / ROMANTIC_QUESTION_TEMPLATES.length);
    cards.push({
      id: `romantic_${String(i + 251).padStart(3, '0')}`,
      type: "question",
      category: "romantic",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: { title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t, description: template.tr.d },
        en: { title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t, description: template.en.d }
      }
    });
  }
  
  for (let i = 0; i < 125; i++) {
    const template = ROMANTIC_CHALLENGE_TEMPLATES[i % ROMANTIC_CHALLENGE_TEMPLATES.length];
    const variant = Math.floor(i / ROMANTIC_CHALLENGE_TEMPLATES.length);
    cards.push({
      id: `romantic_${String(i + 376).padStart(3, '0')}`,
      type: "challenge",
      category: "romantic",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: { title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t, description: template.tr.d },
        en: { title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t, description: template.en.d }
      }
    });
  }
  
  return cards;
}

export const ROMANTIC_CARDS: BilingualCard[] = generateRomanticCards();
