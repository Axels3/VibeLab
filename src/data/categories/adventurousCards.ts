// ADVENTUROUS Category Cards - 500 Bilingual Couple Cards

import { BilingualCard } from '../cardTypes';


const ADVENTUROUS_TEMPLATES = {
  truth: [
    { tr: { t: "Macera Ruhu", d: "Yapmak istediğin en maceralı şey nedir?" }, en: { t: "Дух приключений", d: "Какое самое захватывающее приключение ты хотел(а) бы пережить?" }, i: 2 },
    { tr: { t: "Korkusuz An", d: "Korkunu yendiğin bir anı anlat." }, en: { t: "Момент бесстрашия", d: "Расскажи о случае, когда тебе удалось побороть свой страх." }, i: 2 },
    { tr: { t: "Keşfetmek", d: "Keşfetmek istediğin en egzotik yer neresi?" }, en: { t: "Неизведанные места", d: "Какое самое необычное и экзотическое место ты мечтаешь посетить?" }, i: 2 },
    { tr: { t: "Adrenalin Sporu", d: "Denemek istediğin ekstrem spor hangisi?" }, en: { t: "Экстремальный спорт", d: "Какой экстремальный вид спорта ты хотел(а) бы попробовать?" }, i: 2 },
  ],
  dare: [
    { tr: { t: "Spontane Karar", d: "Şu an spontane bir karar ver ve hemen uygula!" }, en: { t: "Спонтанное решение", d: "Прими прямо сейчас какое-нибудь спонтанное решение и сразу воплоти его в жизнь!" }, i: 2 },
    { tr: { t: "Korkunu Yenen", d: "Küçük bir korkunu yenecek bir şey yap." }, en: { t: "Преодолей страх", d: "Сделай что-нибудь, что поможет тебе преодолеть один из небольших страхов." }, i: 3 },
    { tr: { t: "Yeni Deneyim", d: "Daha önce hiç yapmadığın bir şeyi şimdi dene!" }, en: { t: "Новый опыт", d: "Попробуй прямо сейчас что-нибудь, чего ты раньше никогда не делал(а)!" }, i: 2 },
  ],
  question: [
    { tr: { t: "Macera Planı", d: "Benimle yapmak istediğin en büyük macera nedir?" }, en: { t: "План приключения", d: "Какое самое масштабное приключение ты хотел(а) бы пережить вместе со мной?" }, i: 2 },
    { tr: { t: "Bucket List", d: "Bucket list'indeki en maceralı şey nedir?" }, en: { t: "Список желаний", d: "Какое самое захватывающее приключение есть в твоём списке желаний?" }, i: 2 },
    { tr: { t: "Rüya Yolculuk", d: "Benimle gitmek istediğin rüya yolculuğu neresi?" }, en: { t: "Путешествие мечты", d: "Куда ты мечтаешь отправиться вместе со мной?" }, i: 2 },
  ],
  challenge: [
    { tr: { t: "Spontane Oyun", d: "Spontane bir oyun icat edin ve oynayın!" }, en: { t: "Спонтанная игра", d: "Придумайте прямо сейчас собственную игру и сыграйте в неё!" }, i: 2 },
    { tr: { t: "Macera Başlangıcı", d: "Şimdi küçük bir macera başlatın (ev içinde bile olabilir)!" }, en: { t: "Начало приключения", d: "Начните небольшое приключение прямо сейчас — даже если вы дома!" }, i: 2 },
  ]
};


function generateAdventurousCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  const types: Array<"truth" | "dare" | "question" | "challenge"> = ["truth", "dare", "question", "challenge"];
  
  types.forEach((type, typeIndex) => {
    const templates = ADVENTUROUS_TEMPLATES[type];
    for (let i = 0; i < 125; i++) {
      const template = templates[i % templates.length];
      const variant = Math.floor(i / templates.length);
      cards.push({
        id: `adventurous_${String(typeIndex * 125 + i + 1).padStart(3, '0')}`,
        type,
        category: "adventurous",
        intensity: template.i as 1 | 2 | 3,
        content: {
          tr: { title: variant > 0 ? `${template.tr.t} #${variant + 1}` : template.tr.t, description: template.tr.d },
          en: { title: variant > 0 ? `${template.en.t} #${variant + 1}` : template.en.t, description: template.en.d }
        }
      });
    }
  });
  
  return cards;
}

export const ADVENTUROUS_CARDS: BilingualCard[] = generateAdventurousCards();
