// src/data/truthOrDareData.ts

export type CardType = 'truth' | 'dare';
export type GameCategory = 'couple' | 'friends' | 'family' | 'party';
export type GameLevel = 'normal' | 'spicy' | 'extreme';

export interface BilingualTruthOrDareCard {
  type: CardType;
  text: {
    tr: string;
    en: string;
  };
  level: GameLevel;
  category: GameCategory;
}


export const BILINGUAL_TRUTH_OR_DARE_CARDS: BilingualTruthOrDareCard[] = [
  // ==================== TRUTH CARDS ====================

  // --- COUPLE / NORMAL ---
  { type: 'truth', category: 'couple', level: 'normal', text: { tr: 'İlk buluşmamızda ne hissettin?', en: "Что ты почувствовал(а) во время нашего первого свидания?" } },
  { type: 'truth', category: 'couple', level: 'normal', text: { tr: 'Bende en çok neyi seviyorsun?', en: "Что тебе нравится во мне больше всего?" } },
  { type: 'truth', category: 'couple', level: 'normal', text: { tr: 'Beraber yapmak istediğin çılgın bir şey var mı?', en: "Есть ли что-то безумное, что ты хотел(а) бы сделать вместе?" } },
  { type: 'truth', category: 'couple', level: 'normal', text: { tr: 'İlk ne zaman aşık olduğunu anladın?', en: "Когда ты впервые понял(а), что влюбился(ась)?" } },
  { type: 'truth', category: 'couple', level: 'normal', text: { tr: 'En romantik anımız hangisiydi?', en: "Какой момент в наших отношениях был самым романтичным?" } },

  // --- COUPLE / SPICY ---
  { type: 'truth', category: 'couple', level: 'spicy', text: { tr: 'Benimle ilgili gizli bir fantezin var mı?', en: "У тебя есть тайная фантазия, связанная со мной?" } },
  { type: 'truth', category: 'couple', level: 'spicy', text: { tr: 'Vücudumda en çok neyi beğeniyorsun?', en: "Какая часть моего тела тебе нравится больше всего?" } },
  { type: 'truth', category: 'couple', level: 'spicy', text: { tr: 'İlk öpüşmemizi hatırlıyor musun? Nasıldı?', en: "Помнишь наш первый поцелуй? Каким он был?" } },
  { type: 'truth', category: 'couple', level: 'spicy', text: { tr: 'En seksi bulduğun anım hangisi?', en: "В какой момент я казался(ась) тебе особенно сексуальным(ой)?" } },
  { type: 'truth', category: 'couple', level: 'spicy', text: { tr: 'Seni en çok ne tahrik ediyor?', en: "Что возбуждает тебя больше всего?" } },

  // --- COUPLE / EXTREME ---
  { type: 'truth', category: 'couple', level: 'extreme', text: { tr: 'En büyük cinsel fantezin nedir?', en: "Какая у тебя самая смелая сексуальная фантазия?" } },
  { type: 'truth', category: 'couple', level: 'extreme', text: { tr: 'Yatak odasında denemek istediğin bir şey var mı?', en: "Есть ли что-то, что ты хотел(а) бы попробовать в спальне?" } },
  { type: 'truth', category: 'couple', level: 'extreme', text: { tr: 'Birlikte en çok hangi pozisyonu seviyorsun?', en: "Какая поза тебе больше всего нравится, когда мы вместе?" } },

  // --- FRIENDS / NORMAL ---
  { type: 'truth', category: 'friends', level: 'normal', text: { tr: 'Hayatında en mutlu olduğun an neydi?', en: "Какой момент в твоей жизни был самым счастливым?" } },
  { type: 'truth', category: 'friends', level: 'normal', text: { tr: 'En büyük hayalin nedir?', en: "О какой самой большой мечте ты думаешь?" } },
  { type: 'truth', category: 'friends', level: 'normal', text: { tr: 'Kimseye söylemediğin bir korkun var mı?', en: "Есть ли у тебя страх, о котором ты никому не рассказывал(а)?" } },

  // --- FRIENDS / SPICY ---
  { type: 'truth', category: 'friends', level: 'spicy', text: { tr: 'Gizlice aşık olduğun biri var mı? Kim?', en: "Ты тайно в кого-нибудь влюблён(а)? В кого?" } },
  { type: 'truth', category: 'friends', level: 'spicy', text: { tr: 'Kimseye söylemediğin bir sırrın var mı?', en: "Есть ли у тебя секрет, которым ты ни с кем не делился(ась)?" } },
  { type: 'truth', category: 'friends', level: 'spicy', text: { tr: 'İlk öpücük deneyimin nasıldı?', en: "Каким был твой первый поцелуй?" } },

  // --- FRIENDS / EXTREME ---
  { type: 'truth', category: 'friends', level: 'extreme', text: { tr: 'Bu odadaki birine çekiliyor musun? Kim?', en: "Тебя кто-нибудь привлекает в этой комнате? Кто именно?" } },
  { type: 'truth', category: 'friends', level: 'extreme', text: { tr: 'Bir gecelik ilişki yaşadın mı?', en: "У тебя когда-нибудь была связь на одну ночь?" } },

  // --- FAMILY / NORMAL ---
  { type: 'truth', category: 'family', level: 'normal', text: { tr: 'Çocukken en çok hangi yaramazlığı yaptın?', en: "Какую самую большую шалость ты совершил(а) в детстве?" } },
  { type: 'truth', category: 'family', level: 'normal', text: { tr: 'En son ne zaman ağladın ve neden?', en: "Когда ты в последний раз плакал(а) и почему?" } },
  { type: 'truth', category: 'family', level: 'normal', text: { tr: 'Hayalindeki meslek ne?', en: "О какой профессии ты мечтаешь?" } },

  // --- PARTY / NORMAL ---
  { type: 'truth', category: 'party', level: 'normal', text: { tr: 'En garip takma ismin neydi?', en: "Какое самое странное прозвище у тебя было?" } },
  { type: 'truth', category: 'party', level: 'normal', text: { tr: 'Telefonunda silmek zorunda kaldığın utanç verici bir şey var mı?', en: "Есть ли в телефоне что-то настолько неловкое, что тебе пришлось это удалить?" } },

  // --- PARTY / SPICY ---
  { type: 'truth', category: 'party', level: 'spicy', text: { tr: 'Buraya gelirken iç çamaşırı giydin mü?', en: "Ты надел(а) нижнее бельё, когда собирался(ась) сюда?" } },
  { type: 'truth', category: 'party', level: 'spicy', text: { tr: 'Flört ederken kullandığın en garip yöntem neydi?', en: "Какой самый странный способ флирта ты когда-либо использовал(а)?" } },

  // --- PARTY / EXTREME ---
  { type: 'truth', category: 'party', level: 'extreme', text: { tr: 'En çılgın cinsel deneyimin neydi?', en: "Какой самый безумный сексуальный опыт был в твоей жизни?" } },
  { type: 'truth', category: 'party', level: 'extreme', text: { tr: 'Partide bir gece macerası yaşadın mı?', en: "У тебя когда-нибудь случалась интрижка на одну ночь после вечеринки?" } },

  // ==================== DARE CARDS ====================

  // --- COUPLE / NORMAL ---
  { type: 'dare', category: 'couple', level: 'normal', text: { tr: 'Partnerinin eline 30 saniye romantik bir şekilde bak.', en: "Романтично смотри на руку своего партнёра в течение 30 секунд." } },
  { type: 'dare', category: 'couple', level: 'normal', text: { tr: 'En sevdiğin anını anlat ve canlandır.', en: "Расскажи о своём любимом воспоминании и разыграй его." } },
  { type: 'dare', category: 'couple', level: 'normal', text: { tr: 'Partnerine neden aşık olduğunu anlat.', en: "Расскажи партнёру, за что ты его полюбил(а)." } },

  // --- COUPLE / SPICY ---
  { type: 'dare', category: 'couple', level: 'spicy', text: { tr: 'Partnerinin boynunu öp.', en: "Поцелуй партнёра в шею." } },
  { type: 'dare', category: 'couple', level: 'spicy', text: { tr: '30 saniye boyunca şehvetli bir şekilde bak.', en: "В течение 30 секунд смотри на партнёра соблазнительным взглядом." } },
  { type: 'dare', category: 'couple', level: 'spicy', text: { tr: 'Yavaş bir dans edin.', en: "Потанцуйте вместе медленный танец." } },

  // --- COUPLE / EXTREME ---
  { type: 'dare', category: 'couple', level: 'extreme', text: { tr: 'Partnerinle 7 saniye tutkuyla öpüş.', en: "Страстно целуйтесь с партнёром в течение 7 секунд." } },
  { type: 'dare', category: 'couple', level: 'extreme', text: { tr: 'Partnerine vücudundan bir bölge göster, 10 saniye masaj yapsın.', en: "Покажи партнёру часть своего тела, которую он должен массировать в течение 10 секунд." } },

  // --- FRIENDS / NORMAL ---
  { type: 'dare', category: 'friends', level: 'normal', text: { tr: 'Sağındaki kişiye 10 saniye boyunca göz göze bak, gülme!', en: "Смотри в глаза человеку справа от тебя 10 секунд и не смейся!" } },
  { type: 'dare', category: 'friends', level: 'normal', text: { tr: 'En son aldığın mesajı yüksek sesle oku.', en: "Прочитай вслух последнее полученное сообщение." } },

  // --- FRIENDS / SPICY ---
  { type: 'dare', category: 'friends', level: 'spicy', text: { tr: 'Grubun seçtiği biriyle yavaş dans et.', en: "Потанцуй медленный танец с человеком, которого выберет компания." } },
  { type: 'dare', category: 'friends', level: 'spicy', text: { tr: 'Karşındaki kişiye sensiz olamam de ve neden olduğunu anlat.', en: "Скажи человеку напротив: «Я не могу без тебя» — и объясни почему." } },

  // --- FRIENDS / EXTREME ---
  { type: 'dare', category: 'friends', level: 'extreme', text: { tr: 'Solundaki kişinin kulağını 5 saniye em.', en: "Пососи ухо человека слева от тебя в течение 5 секунд." } },
  { type: 'dare', category: 'friends', level: 'extreme', text: { tr: 'Grubun seçtiği biriyle 7 saniye öpüş.', en: "Поцелуйся в течение 7 секунд с человеком, которого выберет компания." } },

  // --- FAMILY / NORMAL ---
  { type: 'dare', category: 'family', level: 'normal', text: { tr: 'Gruba komik bir hikaye anlat.', en: "Расскажи компании смешную историю." } },
  { type: 'dare', category: 'family', level: 'normal', text: { tr: 'En sevdiğin şarkıyı söyle.', en: "Спой свою любимую песню." } },

  // --- PARTY / NORMAL ---
  { type: 'dare', category: 'party', level: 'normal', text: { tr: 'Sosyal medya hesaplarından birinde eğlenceli bir şey paylaş.', en: "Опубликуй что-нибудь забавное в одной из своих социальных сетей." } },
  { type: 'dare', category: 'party', level: 'normal', text: { tr: 'En sevdiğin şarkıyı söyle ama çok kötü söyle.', en: "Спой свою любимую песню, но сделай это как можно хуже." } },

  // --- PARTY / SPICY ---
  { type: 'dare', category: 'party', level: 'spicy', text: { tr: 'Karşındaki kişiyle yer değiştir ama sadece sürünerek.', en: "Поменяйся местами с человеком напротив, но только ползком." } },
  { type: 'dare', category: 'party', level: 'spicy', text: { tr: 'Grubun seçtiği bir kişiye lapdance yap 30 saniye.', en: "Исполни танец на коленях для человека, которого выберет компания, в течение 30 секунд." } },

  // --- PARTY / EXTREME ---
  { type: 'dare', category: 'party', level: 'extreme', text: { tr: 'Çıkar üstündeki bir kıyafeti (makul olanı)', en: "Сними с себя один предмет одежды (в разумных пределах)." } },
  { type: 'dare', category: 'party', level: 'extreme', text: { tr: 'Şişe çevir, çıkan kişiyle french kiss yap.', en: "Прокрути бутылочку и поцелуйся взасос с тем, на кого она укажет." } },
];


export const getTruthOrDareCards = (language: 'tr' | 'en') => {
  return BILINGUAL_TRUTH_OR_DARE_CARDS.map(card => ({
    type: card.type,
    text: card.text[language],
    level: card.level,
    category: card.category,
  }));
};
