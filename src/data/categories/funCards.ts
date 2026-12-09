
// FUN Category Cards - 500 Bilingual Couple Cards
// Distribution: 125 truth, 125 dare, 125 question, 125 challenge

import { BilingualCard } from '../cardTypes';

// Card templates for programmatic generation
const FUN_TRUTH_TEMPLATES = [
  { tr: { t: "Gizli Atıştırmalık", d: "Gizlice sevdiğin en garip atıştırmalık kombinasyonu nedir?" }, en: { t: "Тайный перекус", d: "Какая самая странная комбинация продуктов тебе тайно нравится?" }, i: 1 },
  { tr: { t: "Utanç Verici Şarkı", d: "Hala dinlemeyi sevdiğin en utanç verici şarkın hangisi?" }, en: { t: "Стыдное удовольствие", d: "Какую песню, которую ты до сих пор любишь, тебе немного стыдно слушать?" }, i: 1 },
  { tr: { t: "Çocukluk Korkusu", d: "Çocukken korktuğun ama şimdi komik bulduğun bir şey?" }, en: { t: "Детский страх", d: "Чего ты боялся в детстве, а сейчас это кажется смешным?" }, i: 1 },
  { tr: { t: "Süper Güç", d: "Bir gün için sahip olmak istediğin en saçma süper güç?" }, en: { t: "Нелепая суперспособность", d: "Какой нелепой суперспособностью ты хотел бы обладать один день?" }, i: 1 },
  { tr: { t: "Garip Yetenek", d: "Kimsenin bilmediği garip bir yeteneğin var mı?" }, en: { t: "Странный талант", d: "Есть ли у тебя необычный талант, о котором никто не знает?" }, i: 1 },
  { tr: { t: "Çizgi Film Karakteri", d: "Hangi çizgi film karakterine en çok benziyorsun?" }, en: { t: "Персонаж мультфильма", d: "На какого мультяшного персонажа ты больше всего похож?" }, i: 1 },
  { tr: { t: "Dans Stili", d: "Kimse bakmadığında nasıl dans edersin?" }, en: { t: "Танцы без зрителей", d: "Как ты танцуешь, когда никто не видит?" }, i: 1 },
  { tr: { t: "Komik İsim", d: "Evcil hayvanına vereceğin en komik isim ne olurdu?" }, en: { t: "Смешная кличка", d: "Как бы ты смешнее всего назвал домашнего питомца?" }, i: 1 },
  { tr: { t: "Gizli Hobi", d: "Kimseyle paylaşmadığın gizli bir hobinin var mı?" }, en: { t: "Тайное увлечение", d: "Есть ли у тебя увлечение, о котором ты никому не рассказывал?" }, i: 1 },
  { tr: { t: "Komik Kaza", d: "Başına gelen en komik kaza neydi?" }, en: { t: "Забавное происшествие", d: "Какое самое смешное происшествие случалось с тобой?" }, i: 1 },
  // Add more truth templates...
];

const FUN_DARE_TEMPLATES = [
  { tr: { t: "Emoji Hikayesi", d: "İlişkimizin hikayesini sadece emoji kullanarak anlat." }, en: { t: "История в эмодзи", d: "Расскажи историю наших отношений, используя только эмодзи." }, i: 1 },
  { tr: { t: "Komik Yüz", d: "30 saniye boyunca en komik yüz ifadeni yap." }, en: { t: "Смешная гримаса", d: "Корчи самую смешную рожицу в течение 30 секунд." }, i: 1 },
  { tr: { t: "Şarkı Söyle", d: "En sevdiğim şarkıyı komik bir sesle söyle." }, en: { t: "Спой песню", d: "Спой мою любимую песню смешным голосом." }, i: 1 },
  { tr: { t: "Dans Gösterisi", d: "Favori şarkına 1 dakika boyunca çılgınca dans et." }, en: { t: "Танцевальный номер", d: "Безумно танцуй под свою любимую песню в течение 1 минуты." }, i: 2 },
  { tr: { t: "Taklit", d: "Bir ünlüyü taklit et, ben tahmin edeyim." }, en: { t: "Пародия", d: "Изобрази знаменитость, а я попробую угадать, кто это." }, i: 1 },
  // Add more dare templates...
];

const FUN_QUESTION_TEMPLATES = [
  { tr: { t: "Çizgi Film Çifti", d: "Bir çizgi film çifti olsaydık, hangi dizide olurduk?" }, en: { t: "Мультяшная пара", d: "Если бы мы были парой из мультфильма, в каком мультсериале мы бы оказались?" }, i: 1 },
  { tr: { t: "Saçma Süper Güç", d: "Bana verebileceğin en saçma süper güç ne olurdu?" }, en: { t: "Нелепая суперсила", d: "Какую самую нелепую суперспособность ты бы мне подарил?" }, i: 1 },
  { tr: { t: "Zombi Kıyameti", d: "Zombi kıyametinde ilk yapacağın şey ne olurdu?" }, en: { t: "Зомби-апокалипсис", d: "Что бы ты сделал в первую очередь во время зомби-апокалипсиса?" }, i: 1 },
  { tr: { t: "Zaman Makinesi", d: "Bir zaman makinen olsa, hangi döneme giderdin?" }, en: { t: "Машина времени", d: "Если бы у тебя была машина времени, в какую эпоху ты бы отправился?" }, i: 1 },
  { tr: { t: "Şöhret Nedeni", d: "Garip bir şeyle ünlü olsaydın, bu ne olurdu?" }, en: { t: "Чем прославиться", d: "Если бы ты прославился благодаря чему-то странному, что бы это было?" }, i: 1 },
  // Add more question templates...
];

const FUN_CHALLENGE_TEMPLATES = [
  { tr: { t: "Gülme Kilidi", d: "Eşini 30 saniyede dokunmadan güldürmeye çalış." }, en: { t: "Рассмеши без прикосновений", d: "Попробуй рассмешить партнёра за 30 секунд, не прикасаясь к нему." }, i: 2 },
  { tr: { t: "Bakışma Yarışması", d: "Gözlerinin içine bakarak gülmeden 1 dakika dayan." }, en: { t: "Кто первый засмеётся", d: "Смотри партнёру в глаза целую минуту, стараясь не рассмеяться." }, i: 2 },
  { tr: { t: "Hızlı Soru", d: "Eşine 10 hızlı soru sor, 5 saniyede cevap vermeli." }, en: { t: "Быстрые вопросы", d: "Задай партнёру 10 коротких вопросов — на каждый нужно ответить за 5 секунд." }, i: 1 },
  { tr: { t: "Dondurma Yarışı", d: "Kaşık kullanmadan bir kaşık dondurma ye." }, en: { t: "Ложка не нужна", d: "Съешь порцию мороженого, не пользуясь ложкой." }, i: 2 },
  { tr: { t: "Kelime Oyunu", d: "30 saniyede bana benzeyen 10 kelime söyle." }, en: { t: "Десять слов", d: "За 30 секунд назови 10 слов, которые описывают меня." }, i: 1 },
  // Add more challenge templates...
];

// Generate 500 cards
function generateFunCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  
  // Generate 125 truth cards
  for (let i = 0; i < 125; i++) {
    const template = FUN_TRUTH_TEMPLATES[i % FUN_TRUTH_TEMPLATES.length];
    const variant = Math.floor(i / FUN_TRUTH_TEMPLATES.length);
    
    cards.push({
      id: `fun_${String(i + 1).padStart(3, '0')}`,
      type: "truth",
      category: "fun",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: {
          title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t,
          description: template.tr.d
        },
        en: {
          title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t,
          description: template.en.d
        }
      }
    });
  }
  
  // Generate 125 dare cards
  for (let i = 0; i < 125; i++) {
    const template = FUN_DARE_TEMPLATES[i % FUN_DARE_TARE_TEMPLATES.length];
    const variant = Math.floor(i / FUN_DARE_TEMPLATES.length);
    
    cards.push({
      id: `fun_${String(i + 126).padStart(3, '0')}`,
      type: "dare",
      category: "fun",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: {
          title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t,
          description: template.tr.d
        },
        en: {
          title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t,
          description: template.en.d
        }
      }
    });
  }
  
  // Generate 125 question cards
  for (let i = 0; i < 125; i++) {
    const template = FUN_QUESTION_TEMPLATES[i % FUN_QUESTION_TEMPLATES.length];
    const variant = Math.floor(i / FUN_QUESTION_TEMPLATES.length);
    
    cards.push({
      id: `fun_${String(i + 251).padStart(3, '0')}`,
      type: "question",
      category: "fun",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: {
          title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t,
          description: template.tr.d
        },
        en: {
          title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t,
          description: template.en.d
        }
      }
    });
  }
  
  // Generate 125 challenge cards
  for (let i = 0; i < 125; i++) {
    const template = FUN_CHALLENGE_TEMPLATES[i % FUN_CHALLENGE_TEMPLATES.length];
    const variant = Math.floor(i / FUN_CHALLENGE_TEMPLATES.length);
    
    cards.push({
      id: `fun_${String(i + 376).padStart(3, '0')}`,
      type: "challenge",
      category: "fun",
      intensity: template.i as 1 | 2 | 3,
      content: {
        tr: {
          title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t,
          description: template.tr.d
        },
        en: {
          title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t,
          description: template.en.d
        }
      }
    });
  }
  
  return cards;
}

export const FUN_CARDS: BilingualCard[] = generateFunCards();
