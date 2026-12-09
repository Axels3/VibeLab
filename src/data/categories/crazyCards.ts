// CRAZY Category Cards - 500 Bilingual Couple Cards

import { BilingualCard } from '../cardTypes';


const CRAZY_TEMPLATES = {
  truth: [
    { tr: { t: "En Çılgın Hayal", d: "Yaptığın en çılgın şey neydi?" }, en: { t: "Самый безумный поступок", d: "Какой самый безумный поступок ты когда-либо совершал(а)?" }, i: 2 },
    { tr: { t: "Gizli Fantezi", d: "En çılgın gizli fantezin nedir?" }, en: { t: "Тайная фантазия", d: "Какая у тебя самая безумная тайная фантазия?" }, i: 3 },
    { tr: { t: "Riskli Hareket", d: "Hiç yaptığın en riskli şey neydi?" }, en: { t: "Рискованный поступок", d: "Какой самый рискованный поступок ты совершал(а)?" }, i: 2 },
    { tr: { t: "Adrenalin", d: "En çok adrenalin pompalayan deneyimin neydi?" }, en: { t: "Всплеск адреналина", d: "Какое событие подарило тебе самый сильный всплеск адреналина?" }, i: 2 },
    { tr: { t: "Çılgın Rüya", d: "Gördüğün en çılgın rüya neydi?" }, en: { t: "Безумный сон", d: "Какой самый безумный сон тебе когда-либо снился?" }, i: 2 },
  ],
  dare: [
    { tr: { t: "Çılgın Dans", d: "En çılgın dansını yap, 1 dakika boyunca!" }, en: { t: "Безумный танец", d: "Танцуй как можно безумнее в течение одной минуты!" }, i: 2 },
    { tr: { t: "Garip Ses", d: "En garip sesi çıkar, 30 saniye boyunca." }, en: { t: "Странный звук", d: "Издавай самый странный звук, на который способен(на), в течение 30 секунд." }, i: 1 },
    { tr: { t: "Rol Yapma", d: "Çılgın bir karakter canlandır, ben tahmin edeyim." }, en: { t: "Необычная роль", d: "Изобрази безумного персонажа, а я попробую угадать, кого именно." }, i: 2 },
    { tr: { t: "Hızlı Konuş", d: "30 saniye hızlı hızlı konuş, durmadan!" }, en: { t: "Скороговорка", d: "Говори очень быстро, не останавливаясь, в течение 30 секунд!" }, i: 1 },
  ],
  question: [
    { tr: { t: "Çılgın Macera", d: "Benimle yaşamak istediğin en çılgın macera nedir?" }, en: { t: "Безумное приключение", d: "Какое самое безумное приключение ты хотел(а) бы пережить вместе со мной?" }, i: 2 },
    { tr: { t: "Sınır Yok", d: "Eğer sınır olmasaydı, birlikte ne yapardık?" }, en: { t: "Без ограничений", d: "Что бы мы делали вместе, если бы у нас не было никаких ограничений?" }, i: 3 },
    { tr: { t: "Çılgın İddia", d: "Yapabileceğin en çılgın iddia nedir?" }, en: { t: "Безумное пари", d: "На какое самое безумное пари ты был(а) бы готов(а) пойти?" }, i: 2 },
  ],
  challenge: [
    { tr: { t: "Gülme Yasağı", d: "2 dakika birbirinize komik yüzler yapın ama gülmeyin!" }, en: { t: "Не смейся!", d: "Две минуты корчите друг другу смешные рожицы, но не смейтесь!" }, i: 2 },
    { tr: { t: "Hızlı Değişim", d: "30 saniyede 5 farklı duygu göster." }, en: { t: "Смена эмоций", d: "Покажи пять разных эмоций за 30 секунд." }, i: 2 },
    { tr: { t: "Çılgın İddia", d: "Birbirinize çılgın bir iddiada bulunun!" }, en: { t: "Безумное задание", d: "Придумайте друг для друга совершенно безумное задание!" }, i: 3 },
  ]
};


function generateCrazyCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  const types: Array<"truth" | "dare" | "question" | "challenge"> = ["truth", "dare", "question", "challenge"];
  
  types.forEach((type, typeIndex) => {
    const templates = CRAZY_TEMPLATES[type];
    for (let i = 0; i < 125; i++) {
      const template = templates[i % templates.length];
      const variant = Math.floor(i / templates.length);
      cards.push({
        id: `crazy_${String(typeIndex * 125 + i + 1).padStart(3, '0')}`,
        type,
        category: "crazy",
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

export const CRAZY_CARDS: BilingualCard[] = generateCrazyCards();
