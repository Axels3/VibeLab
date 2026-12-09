// src/data/quizQuestions.ts - Bilingual Quiz Questions

export type QuizCategory =
  | "general_knowledge"
  | "fun_facts"
  | "relationship"
  | "pop_culture"
  | "this_or_that"
  | "speed_round";

export interface BilingualQuizQuestion {
  id: string;
  category: QuizCategory;
  question: {
    tr: string;
    en: string;
  };
  options: {
    tr: string[];
    en: string[];
  };
  correctIndex: number;
  explanation?: {
    tr: string;
    en: string;
  };
  difficulty: 1 | 2 | 3;
}


export const BILINGUAL_QUIZ_QUESTIONS: BilingualQuizQuestion[] = [
  // ========== GENERAL KNOWLEDGE ==========
  {
    id: "gk-001",
    category: "general_knowledge",
    question: {
      tr: "Güneş sistemindeki en büyük gezegen hangisidir?",
      en: "Какая планета самая большая в нашей Солнечной системе?"
    },
    options: {
      tr: ["Dünya", "Jüpiter", "Satürn", "Mars"],
      en: ["Земля", "Юпитер", "Сатурн", "Марс"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Jüpiter, güneş sistemindeki en büyük gezegendir ve 300'den fazla Dünya sığabilir.",
      en: "Юпитер — самая большая планета Солнечной системы. В него поместилось бы более 300 Земель."
    },
    difficulty: 1
  },
  {
    id: "gk-002",
    category: "general_knowledge",
    question: {
      tr: "Dünyadaki en derin okyanus hangisidir?",
      en: "Какой океан самый глубокий на Земле?"
    },
    options: {
      tr: ["Atlas Okyanusu", "Hint Okyanusu", "Pasifik Okyanusu", "Arktik Okyanusu"],
      en: ["Атлантический", "Индийский", "Тихий", "Северный Ледовитый"]
    },
    correctIndex: 2,
    explanation: {
      tr: "Pasifik Okyanusu, Mariana Çukuru ile dünyanın en derin okyanusudur.",
      en: "В Тихом океане находится Марианская впадина — самая глубокая известная точка Земли."
    },
    difficulty: 2
  },
  {
    id: "gk-003",
    category: "general_knowledge",
    question: {
      tr: "Fotosentez için bitkiler hangi gazı kullanır?",
      en: "Какой газ растения используют для фотосинтеза?"
    },
    options: {
      tr: ["Oksijen", "Karbondioksit", "Azot", "Hidrojen"],
      en: ["Кислород", "Углекислый газ", "Азот", "Водород"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Bitkiler karbondioksit alır ve oksijen üretir.",
      en: "Растения поглощают углекислый газ и выделяют кислород."
    },
    difficulty: 1
  },
  {
    id: "gk-004",
    category: "general_knowledge",
    question: {
      tr: "En çok ülkeye sahip kıta hangisidir?",
      en: "На каком континенте больше всего стран?"
    },
    options: {
      tr: ["Asya", "Afrika", "Avrupa", "Güney Amerika"],
      en: ["Азия", "Африка", "Европа", "Южная Америка"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Afrika, 54 ülke ile en fazla ülkeye sahip kıtadır.",
      en: "В Африке находится больше всего стран — 54."
    },
    difficulty: 2
  },
  {
    id: "gk-005",
    category: "general_knowledge",
    question: {
      tr: "Einstein'ın ünlü denklemi nedir?",
      en: "Как выглядит знаменитая формула Эйнштейна?"
    },
    options: {
      tr: ["E=mc²", "F=ma", "a²+b²=c²", "PV=nRT"],
      en: ["E=mc²", "F=ma", "a²+b²=c²", "PV=nRT"]
    },
    correctIndex: 0,
    explanation: {
      tr: "E=mc² (Enerji = kütle × ışık hızının karesi) Einstein'ın en ünlü denklemidir.",
      en: "E=mc² (энергия = масса × квадрат скорости света) — самая известная формула Эйнштейна."
    },
    difficulty: 2
  },
  {
    id: "gk-006",
    category: "general_knowledge",
    question: {
      tr: "Hangi element en hafiftir?",
      en: "Какой химический элемент самый лёгкий?"
    },
    options: {
      tr: ["Helyum", "Hidrojen", "Lityum", "Karbon"],
      en: ["Гелий", "Водород", "Литий", "Углерод"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Hidrojen, periyodik tablodaki en hafif elementtir.",
      en: "Водород — самый лёгкий химический элемент в периодической таблице."
    },
    difficulty: 2
  },
  {
    id: "gk-007",
    category: "general_knowledge",
    question: {
      tr: "Mona Lisa tablosunu kim yapmıştır?",
      en: "Кто написал картину «Мона Лиза»?"
    },
    options: {
      tr: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
      en: ["Микеланджело", "Леонардо да Винчи", "Рафаэль", "Донателло"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Leonardo da Vinci, Mona Lisa'yı 1503-1519 yılları arasında yarattı.",
      en: "Леонардо да Винчи создал «Мону Лизу» в период с 1503 по 1519 год."
    },
    difficulty: 1
  },
  {
    id: "gk-008",
    category: "general_knowledge",
    question: {
      tr: "DNA'nın açılımı nedir?",
      en: "Как расшифровывается аббревиатура ДНК?"
    },
    options: {
      tr: ["Deoksiribonükleik Asit", "Dijital Nükleer Asit", "Deoksit Asit", "Dinamik Asit"],
      en: ["Дезоксирибонуклеиновая кислота", "Цифровая ядерная кислота", "Дезоксикислота", "Динамическая кислота"]
    },
    correctIndex: 0,
    explanation: {
      tr: "DNA (Deoksiribonükleik Asit), genetik bilgiyi taşıyan moleküldür.",
      en: "ДНК (дезоксирибонуклеиновая кислота) — молекула, которая хранит генетическую информацию."
    },
    difficulty: 2
  },
  {
    id: "gk-009",
    category: "general_knowledge",
    question: {
      tr: "Dünya'nın en yüksek dağı hangisidir?",
      en: "Какая гора самая высокая на Земле?"
    },
    options: {
      tr: ["K2", "Everest", "Kilimanjaro", "Denali"],
      en: ["К2", "Эверест", "Килиманджаро", "Денали"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Everest, 8,849 metre yüksekliğiyle dünyanın en yüksek dağıdır.",
      en: "Эверест — самая высокая гора в мире, её высота составляет 8849 метров."
    },
    difficulty: 1
  },
  {
    id: "gk-010",
    category: "general_knowledge",
    question: {
      tr: "Hangi hayvan en iyi hafızaya sahiptir?",
      en: "У какого животного самая хорошая память?"
    },
    options: {
      tr: ["Fil", "Yunus", "Şempanze", "Köpek"],
      en: ["Слон", "Дельфин", "Шимпанзе", "Собака"]
    },
    correctIndex: 0,
    explanation: {
      tr: "Filler olağanüstü hafızaları ile bilinirler ve yıllar sonra bile olayları hatırlayabilirler.",
      en: "Слоны известны своей превосходной памятью и способны помнить события даже спустя годы."
    },
    difficulty: 1
  },

  // ========== FUN FACTS ==========
  {
    id: "fun-001",
    category: "fun_facts",
    question: {
      tr: "Hangi meyve aslında bir çilektir?",
      en: "Какой фрукт с точки зрения ботаники является ягодой?"
    },
    options: {
      tr: ["Elma", "Muz", "Çilek", "Kavun"],
      en: ["Яблоко", "Банан", "Клубника", "Арбуз"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Botanik olarak muz bir çilektir, ama çilek değildir!",
      en: "С точки зрения ботаники банан — ягода, а клубника — нет!"
    },
    difficulty: 2
  },
  {
    id: "fun-002",
    category: "fun_facts",
    question: {
      tr: "Hangi hayvan asla uyumaz?",
      en: "Какое животное никогда не спит?"
    },
    options: {
      tr: ["Köpek balığı", "Balina", "Yunus", "Ahtapot"],
      en: ["Акула", "Кит", "Дельфин", "Осьминог"]
    },
    correctIndex: 0,
    explanation: {
      tr: "Bazı köpek balığı türleri sürekli hareket halinde kalmalıdır ve asla tam olarak uyumaz.",
      en: "Некоторые виды акул должны постоянно двигаться и никогда не погружаются в полноценный сон."
    },
    difficulty: 2
  },
  {
    id: "fun-003",
    category: "fun_facts",
    question: {
      tr: "İnsan vücudunda kaç kemik vardır?",
      en: "Сколько костей в человеческом теле?"
    },
    options: {
      tr: ["186", "206", "226", "246"],
      en: ["186", "206", "226", "246"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Yetişkin bir insanda 206 kemik bulunur.",
      en: "В организме взрослого человека 206 костей."
    },
    difficulty: 2
  },
  {
    id: "fun-004",
    category: "fun_facts",
    question: {
      tr: "Hangi gezegen saat yönünün tersine döner?",
      en: "Какая планета вращается в противоположном направлении?"
    },
    options: {
      tr: ["Mars", "Venüs", "Uranüs", "Neptün"],
      en: ["Марс", "Венера", "Уран", "Нептун"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Venüs, diğer gezegenlerin tersine saat yönünde döner.",
      en: "Венера вращается по часовой стрелке, в отличие от большинства других планет."
    },
    difficulty: 3
  },
  {
    id: "fun-005",
    category: "fun_facts",
    question: {
      tr: "Bal hiç bozulmaz mı?",
      en: "Может ли мёд испортиться?"
    },
    options: {
      tr: ["Evet, 1 yılda", "Hayır, asla", "Evet, 6 ayda", "Evet, 2 yılda"],
      en: ["Да, через год", "Нет, никогда", "Да, через полгода", "Да, через два года"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Bal doğal koruyucuları sayesinde asla bozulmaz. 3000 yıllık bal bile yenilebilir!",
      en: "Благодаря своим природным свойствам мёд практически не портится. Даже мёд возрастом 3000 лет может оставаться пригодным в пищу!"
    },
    difficulty: 2
  },

  // ========== RELATIONSHIP ==========
  {
    id: "rel-001",
    category: "relationship",
    question: {
      tr: "Sağlıklı bir ilişkide en önemli olan nedir?",
      en: "Что самое важное в здоровых отношениях?"
    },
    options: {
      tr: ["Para", "İletişim", "Fiziksel çekim", "Ortak hobiler"],
      en: ["Деньги", "Общение", "Физическое влечение", "Общие увлечения"]
    },
    correctIndex: 1,
    explanation: {
      tr: "İletişim, güven ve anlayışın temelidir.",
      en: "Общение — основа доверия и взаимопонимания."
    },
    difficulty: 1
  },
  {
    id: "rel-002",
    category: "relationship",
    question: {
      tr: "İlk buluşmada en çok ne konuşulur?",
      en: "О чём чаще всего говорят на первом свидании?"
    },
    options: {
      tr: ["İş/Okul", "Hobiler", "Aile", "Gelecek planları"],
      en: ["Работа и учёба", "Увлечения", "Семья", "Планы на будущее"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Çoğu çift ilk buluşmada hobiler ve ilgi alanları hakkında konuşur.",
      en: "На первом свидании многие пары обсуждают свои увлечения и интересы."
    },
    difficulty: 1
  },
  {
    id: "rel-003",
    category: "relationship",
    question: {
      tr: "Ortalama bir çift günde kaç kez öpüşür?",
      en: "Сколько раз в день в среднем целуются пары?"
    },
    options: {
      tr: ["2-3", "5-7", "10-12", "15+"],
      en: ["2–3", "5–7", "10–12", "15 и более"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Araştırmalar ortalama bir çiftin günde 5-7 kez öpüştüğünü gösteriyor.",
      en: "Согласно некоторым исследованиям, средняя пара целуется 5–7 раз в день."
    },
    difficulty: 2
  },

  // ========== POP CULTURE ==========
  {
    id: "pop-001",
    category: "pop_culture",
    question: {
      tr: "En çok izlenen Netflix dizisi hangisidir?",
      en: "Какой сериал Netflix посмотрело больше всего зрителей?"
    },
    options: {
      tr: ["Stranger Things", "Squid Game", "Wednesday", "Money Heist"],
      en: ["Очень странные дела", "Игра в кальмара", "Уэнсдей", "Бумажный дом"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Squid Game, Netflix'in en çok izlenen dizisi unvanını aldı.",
      en: "«Игра в кальмара» стала одним из самых просматриваемых сериалов Netflix."
    },
    difficulty: 2
  },
  {
    id: "pop-002",
    category: "pop_culture",
    question: {
      tr: "Taylor Swift'in ilk albümünün adı nedir?",
      en: "Как называется дебютный альбом Тейлор Свифт?"
    },
    options: {
      tr: ["Fearless", "Taylor Swift", "Speak Now", "Red"],
      en: ["Fearless", "Taylor Swift", "Speak Now", "Red"]
    },
    correctIndex: 1,
    explanation: {
      tr: "Taylor Swift'in ilk albümü kendi adını taşıyor ve 2006'da çıktı.",
      en: "Дебютный альбом Тейлор Свифт носит её имя и вышел в 2006 году."
    },
    difficulty: 2
  },

  // ========== THIS OR THAT ==========
  {
    id: "tot-001",
    category: "this_or_that",
    question: {
      tr: "Hangisini tercih edersin?",
      en: "Что ты предпочитаешь?"
    },
    options: {
      tr: ["Kahve", "Çay", "Her ikisi", "Hiçbiri"],
      en: ["Кофе", "Чай", "И то и другое", "Ничего из этого"]
    },
    correctIndex: 0,
    explanation: {
      tr: "Kahve dünyada en popüler içecektir!",
      en: "Кофе — один из самых популярных напитков в мире!"
    },
    difficulty: 1
  },
  {
    id: "tot-002",
    category: "this_or_that",
    question: {
      tr: "Tatil için hangisi?",
      en: "Что выберешь для отпуска?"
    },
    options: {
      tr: ["Deniz", "Dağ", "Şehir turu", "Ev"],
      en: ["Море", "Горы", "Путешествие по городу", "Дом"]
    },
    correctIndex: 0,
    explanation: {
      tr: "Deniz tatilleri en çok tercih edilen tatil türüdür.",
      en: "Отдых у моря — один из самых популярных вариантов отпуска."
    },
    difficulty: 1
  },

  // ========== SPEED ROUND ==========
  {
    id: "speed-001",
    category: "speed_round",
    question: {
      tr: "1 + 1 = ?",
      en: "1 + 1 = ?"
    },
    options: {
      tr: ["1", "2", "3", "11"],
      en: ["1", "2", "3", "11"]
    },
    correctIndex: 1,
    difficulty: 1
  },
  {
    id: "speed-002",
    category: "speed_round",
    question: {
      tr: "Türkiye'nin başkenti neresidir?",
      en: "Как называется столица Турции?"
    },
    options: {
      tr: ["İstanbul", "Ankara", "İzmir", "Bursa"],
      en: ["Стамбул", "Анкара", "Измир", "Бурса"]
    },
    correctIndex: 1,
    difficulty: 1
  },
  {
    id: "speed-003",
    category: "speed_round",
    question: {
      tr: "Bir haftada kaç gün vardır?",
      en: "Сколько дней в одной неделе?"
    },
    options: {
      tr: ["5", "6", "7", "8"],
      en: ["5", "6", "7", "8"]
    },
    correctIndex: 2,
    difficulty: 1
  }
];


// Helper to get questions by language
export const getQuizQuestionsByLanguage = (language: 'tr' | 'en') => {
  return BILINGUAL_QUIZ_QUESTIONS.map(q => ({
    id: q.id,
    category: q.category,
    question: q.question[language],
    options: q.options[language],
    correctIndex: q.correctIndex,
    explanation: q.explanation?.[language],
    difficulty: q.difficulty
  }));
};

// Get random questions
export const getRandomQuestions = (count: number, language: 'tr' | 'en', category?: QuizCategory) => {
  let questions = getQuizQuestionsByLanguage(language);
  
  if (category) {
    questions = questions.filter(q => q.category === category);
  }
  
  // Shuffle and return
  return questions
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(count, questions.length));
};
