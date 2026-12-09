// STRENGTH Category Cards - 500 Bilingual Couple Cards (Relationship Building & Trust)

import { BilingualCard } from '../cardTypes';


const STRENGTH_TEMPLATES = {
  truth: [
    { tr: { t: "En Zor An", d: "Birlikte yaşadığımız en zor an neydi ve nasıl atlattık?" }, en: { t: "Самый трудный момент", d: "Какой момент в наших отношениях был самым трудным и как мы смогли его преодолеть?" }, i: 3 },
    { tr: { t: "Güven", d: "Bana en çok güvendiğin konu nedir?" }, en: { t: "Доверие", d: "В чём ты доверяешь мне больше всего?" }, i: 2 },
    { tr: { t: "Destek", d: "Sana en çok destek olduğum an ne zaman?" }, en: { t: "Поддержка", d: "В какой момент ты особенно сильно почувствовал(а) мою поддержку?" }, i: 2 },
    { tr: { t: "Birlikte Büyümek", d: "İlişkimiz seni nasıl geliştirdi?" }, en: { t: "Расти вместе", d: "Как наши отношения помогли тебе измениться и стать лучше?" }, i: 3 },
    { tr: { t: "Zayıf Anlar", d: "Zayıf olduğun anlarda benden ne bekliyorsun?" }, en: { t: "В трудные минуты", d: "Чего ты ждёшь от меня, когда тебе тяжело и ты чувствуешь себя уязвимым(ой)?" }, i: 3 },
  ],
  dare: [
    { tr: { t: "Minnet İfadesi", d: "Bana minnetle karşı olduğun 3 şeyi söyle." }, en: { t: "Благодарность", d: "Назови три вещи, за которые ты мне благодарен(на)." }, i: 2 },
    { tr: { t: "Özür Dile", d: "Eğer bir özrün varsa, şimdi samimi bir şekilde söyle." }, en: { t: "Попроси прощения", d: "Если тебе есть за что извиниться, сделай это сейчас искренне." }, i: 3 },
    { tr: { t: "Açık Ol", d: "Bana söylemek isteyip de söyleyemediğin bir şeyi şimdi söyle." }, en: { t: "Будь откровенен", d: "Расскажи мне сейчас то, что давно хотел(а) сказать, но не решался(ась)." }, i: 3 },
    { tr: { t: "Destek Sözü", d: "Bana her zaman yanımda olacağına dair söz ver." }, en: { t: "Обещание поддержки", d: "Пообещай, что будешь поддерживать меня и оставаться рядом." }, i: 2 },
  ],
  question: [
    { tr: { t: "İletişim", d: "İletişimimizi nasıl daha iyi hale getirebiliriz?" }, en: { t: "Общение", d: "Как мы можем улучшить наше общение?" }, i: 3 },
    { tr: { t: "Hedefler", d: "Birlikte ulaşmak istediğimiz en önemli hedef nedir?" }, en: { t: "Общие цели", d: "Какая самая важная цель, которой мы хотим достичь вместе?" }, i: 2 },
    { tr: { t: "Anlaşılmak", d: "Seni en iyi ne zaman anladığımı hissediyorsun?" }, en: { t: "Чувство понимания", d: "В какие моменты ты сильнее всего чувствуешь, что я тебя понимаю?" }, i: 2 },
    { tr: { t: "Daha İyi İlişki", d: "İlişkimizi güçlendirmek için ne yapabiliriz?" }, en: { t: "Крепкие отношения", d: "Что мы можем сделать, чтобы укрепить наши отношения?" }, i: 3 },
  ],
  challenge: [
    { tr: { t: "Derin Konuşma", d: "5 dakika boyunca geleceğiniz hakkında derin bir konuşma yapın." }, en: { t: "Серьёзный разговор", d: "Поговорите по душам о вашем будущем в течение пяти минут." }, i: 3 },
    { tr: { t: "Birlikte Çözüm", d: "Küçük bir problemi birlikte çözün." }, en: { t: "Решение вместе", d: "Попробуйте вместе решить какую-нибудь небольшую проблему." }, i: 2 },
    { tr: { t: "Güven Alıştırması", d: "Gözlerini kapat, sana rehberlik edeceğim." }, en: { t: "Упражнение на доверие", d: "Закрой глаза — я буду направлять тебя." }, i: 2 },
  ]
};


function generateStrengthCards(): BilingualCard[] {
  const cards: BilingualCard[] = [];
  const types: Array<"truth" | "dare" | "question" | "challenge"> = ["truth", "dare", "question", "challenge"];
  
  types.forEach((type, typeIndex) => {
    const templates = STRENGTH_TEMPLATES[type];
    for (let i = 0; i < 125; i++) {
      const template = templates[i % templates.length];
      const variant = Math.floor(i / templates.length);
      cards.push({
        id: `strength_${String(typeIndex * 125 + i + 1).padStart(3, '0')}`,
        type,
        category: "strength",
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

export const STRENGTH_CARDS: BilingualCard[] = generateStrengthCards();
