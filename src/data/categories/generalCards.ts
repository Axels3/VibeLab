// GENERAL Category Cards - 500 Bilingual Couple Cards (Mixed Topics)

import { BilingualCard } from '../cardTypes';


const GENERAL_TEMPLATES = {
  truth: [
    { tr: { t: "Favori Anın", d: "Bugüne kadar yaşadığın en favori an hangisi?" }, en: { t: "Любимый момент", d: "Какой момент в своей жизни ты вспоминаешь с наибольшим удовольствием?" }, i: 1 },
    { tr: { t: "Gizli Yetenek", d: "Kimsenin bilmediği bir yeteneğin var mı?" }, en: { t: "Скрытый талант", d: "Есть ли у тебя талант, о котором никто не знает?" }, i: 1 },
    { tr: { t: "Hayatın Değiştiren", d: "Hayatını değiştiren en önemli karar neydi?" }, en: { t: "Решение, изменившее жизнь", d: "Какое твоё решение сильнее всего изменило твою жизнь?" }, i: 2 },
    { tr: { t: "Mutluluk", d: "Seni gerçekten mutlu eden şey nedir?" }, en: { t: "Счастье", d: "Что делает тебя по-настоящему счастливым(ой)?" }, i: 2 },
    { tr: { t: "Geçmiş", d: "Geçmişte değiştirmek istediğin bir şey var mı?" }, en: { t: "Прошлое", d: "Есть ли что-нибудь в прошлом, что ты хотел(а) бы изменить?" }, i: 2 },
    { tr: { t: "Başarı", d: "En gurur duyduğun başarın nedir?" }, en: { t: "Достижение", d: "Каким своим достижением ты гордишься больше всего?" }, i: 2 },
  ],
  dare: [
    { tr: { t: "İlk Aklına Gelen", d: "Aklına gelen ilk şarkıyı söyle." }, en: { t: "Первая пришедшая в голову песня", d: "Спой первую песню, которая придёт тебе в голову." }, i: 1 },
    { tr: { t: "Taklit Et", d: "En sevdiğin ünlüyü taklit et." }, en: { t: "Изобрази знаменитость", d: "Изобрази свою любимую знаменитость." }, i: 1 },
    { tr: { t: "Komik Hikaye", d: "Başından geçen en komik hikayeyi anlat." }, en: { t: "Смешная история", d: "Расскажи самую смешную историю, которая произошла с тобой." }, i: 1 },
    { tr: { t: "Şükret", d: "Hayatındaki 5 şey için şükret." }, en: { t: "Будь благодарен", d: "Назови пять вещей в своей жизни, за которые ты благодарен(на)." }, i: 1 },
  ],
  question: [
    { tr: { t: "Hayat Felsefesi", d: "Hayat felsefeni özetleyecek bir cümle söyle." }, en: { t: "Жизненная философия", d: "Опиши свою жизненную философию одним предложением." }, i: 2 },
    { tr: { t: "En Büyük Korku", d: "En büyük korkun nedir?" }, en: { t: "Самый большой страх", d: "Чего ты боишься больше всего?" }, i: 2 },
    { tr: { t: "Hayal", d: "Gerçekleştirmek istediğin en büyük hayal nedir?" }, en: { t: "Мечта", d: "Какая твоя самая большая мечта, которую ты хотел(а) бы осуществить?" }, i: 2 },
    { tr: { t: "Tavsiye", d: "Genç haline bir tavsiye verecek olsan ne söylerdin?" }, en: { t: "Совет себе в прошлом", d: "Какой совет ты дал(а) бы себе в молодости?" }, i: 2 },
  ],
  challenge: [
    { tr: { t: "Hızlı Düşün", d: "30 saniyede hayatınızla ilgili 10 şey söyleyin." }, en: { t: "Быстро подумай", d: "За 30 секунд назовите десять фактов о своей жизни." }, i: 1 },
    { tr: { t: "Ortak Nokta", d: "1 dakikada birbirinizle 5 ortak nokta bulun." }, en: { t: "Найди общее", d: "За одну минуту найдите пять вещей, которые у вас есть общего." }, i: 1 },
    { tr: { t: "Teşekkür Et", d: "Sırayla birbirinize teşekkür edin." }, en: { t: "Поблагодарите друг друга", d: "По очереди поблагодарите друг друга за что-нибудь." }, i: 1 },
  ]
};


function generateGeneralCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  const types: Array<"truth" | "dare" | "question" | "challenge"> = ["truth", "dare", "question", "challenge"];
  
  types.forEach((type, typeIndex) => {
    const templates = GENERAL_TEMPLATES[type];
    for (let i = 0; i < 125; i++) {
      const template = templates[i % templates.length];
      const variant = Math.floor(i / templates.length);
      cards.push({
        id: `general_${String(typeIndex * 125 + i + 1).padStart(3, '0')}`,
        type,
        category: "general",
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

export const GENERAL_CARDS: BilingualCard[] = generateGeneralCards();
