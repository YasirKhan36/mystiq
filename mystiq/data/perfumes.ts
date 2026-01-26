export type PerfumeNotes = {
  top_en: string[];
  top_ar: string[];
  heart_en: string[];
  heart_ar: string[];
  base_en: string[];
  base_ar: string[];
};

export type Perfume = {
  id: string;
  name_en: string;
  name_ar: string;
  tagline_en: string;
  tagline_ar: string;
  description_en: string;
  description_ar: string;
  image: ReturnType<typeof require>;
  notes: PerfumeNotes;
};

export const perfumes: Perfume[] = [
  {
    id: "deep-blue",
    name_en: "Deep Blue",
    name_ar: "ديب بلو",
    tagline_en: "Dive into Mystery",
    tagline_ar: "غُص في الغموض",
    description_en:
      "A crisp burst of grapefruit and mint opens the scent, flowing into spiced jasmine and settling into a deep, velvety base.",
    description_ar:
      "انفجار منعش من الجريب فروت والنعناع يفتتح العطر، يتدفق إلى ياسمين متبّل ويستقر في قاعدة عميقة ومخملية.",
    image: require("../assets/images/deep-blue.png"),
    notes: {
      top_en: ["Grapefruit", "Lemon", "Mint", "Pink Pepper"],
      top_ar: ["الجريب فروت", "الليمون", "النعناع", "الفلفل الوردي"],
      heart_en: ["Ginger", "Nutmeg", "Jasmine", "Iso E Super"],
      heart_ar: ["الزنجبيل", "جوزة الطيب", "الياسمين", "Iso E Super"],
      base_en: [
        "Cedarwood",
        "Sandalwood",
        "Vetiver",
        "Patchouli",
        "Incense",
        "Labdanum",
        "White Musk",
      ],
      base_ar: [
        "خشب الأرز",
        "خشب الصندل",
        "نجيل الهند (الفيتيفر)",
        "الباتشولي",
        "البخور",
        "اللابدانوم",
        "المسك الأبيض",
      ],
    },
  },
  {
    id: "desire",
    name_en: "Desire",
    name_ar: "ديزاير",
    tagline_en: "Bright fruit with elegant rose",
    tagline_ar: "فواكه مشرقة مع ورد أنيق",
    description_en:
      "A sparkling apple-citrus opening flows into rose and teakwood, resting on smooth vanilla musk.",
    description_ar:
      "افتتاحية فاكهية مشرقة تتدرج إلى ورد وخشب الساج، على قاعدة فانيليا ومسك ناعم.",
    image: require("../assets/images/desire.png"),
    notes: {
      top_en: ["Apple", "Lemon", "Bergamot", "Neroli / Orange Blossom"],
      top_ar: ["التفاح", "الليمون", "البرغموت", "زهر البرتقال / النيرولي"],
      heart_en: ["Rose", "Teakwood", "Patchouli"],
      heart_ar: ["الورد", "خشب الساج", "الباتشولي"],
      base_en: ["Vanilla", "Musk", "Labdanum"],
      base_ar: ["الفانيليا", "المسك", "اللابدانوم"],
    },
  },
  {
    id: "aura",
    name_en: "Aura",
    name_ar: "أورا",
    tagline_en: "Citrus-green with soft florals",
    tagline_ar: "حمضيات خضراء مع زهور ناعمة",
    description_en:
      "A vibrant citrus opening with green facets, softened by jasmine and orris over warm woods.",
    description_ar:
      "افتتاحية حمضية نابضة بلمسات خضراء، تلينها نغمات الياسمين والأوريس فوق أخشاب دافئة.",
    image: require("../assets/images/aura.png"),
    notes: {
      top_en: [
        "Bergamot",
        "Lemon Verbena",
        "Orange",
        "Mint",
        "Galbanum",
        "Petitgrain",
      ],
      top_ar: [
        "البرغموت",
        "ليمون فيربينا",
        "البرتقال",
        "النعناع",
        "الجالبانوم",
        "البيتيغرين",
      ],
      heart_en: ["Jasmine", "Geranium", "Nutmeg", "Orris"],
      heart_ar: ["الياسمين", "إبرة الراعي (جيرانيوم)", "جوزة الطيب", "جذور السوسن (أوريس)"],
      base_en: ["Sandalwood", "Cedarwood", "Moss", "Vanilla"],
      base_ar: ["خشب الصندل", "خشب الأرز", "الطحلب", "الفانيليا"],
    },
  },
  {
    id: "midnight",
    name_en: "Midnight",
    name_ar: "ميدنايت",
    tagline_en: "Unleash your midnight mystique",
    tagline_ar: "أطلق سحرك الليلي",
    description_en:
      "A radiant amber heart, sharpened by bergamot and ambroxan, softened by lingering musk.",
    description_ar:
      "قلب عنبري مشع، يتألق بحدة البرغموت والأمبروكسان، ويلين بمسك يدوم طويلاً.",
    image: require("../assets/images/midnight.png"),
    notes: {
      top_en: ["Bergamot", "Ambroxan"],
      top_ar: ["البرغموت", "أمبروكسان"],
      heart_en: ["Amber", "Floral Notes"],
      heart_ar: ["العنبر", "نفحات زهرية"],
      base_en: ["Musk", "Woody Notes"],
      base_ar: ["المسك", "نفحات خشبية"],
    },
  },
  {
    id: "areezo-leather",
    name_en: "Areezo Leather",
    name_ar: "أريزو ليذر",
    tagline_en: "Leather warmth with amber glow",
    tagline_ar: "دفء جلدي بوهج عنبري",
    description_en:
      "A luxurious leather accord with saffron, incense, and a smooth amber finish.",
    description_ar:
      "توليفة جلدية فاخرة مع الزعفران والبخور ولمسة عنبر ناعمة.",
    image: require("../assets/images/arizo-leather.png"),
    notes: {
      top_en: ["Raspberry", "Saffron", "Thyme"],
      top_ar: ["التوت العليق", "الزعفران", "الزعتر"],
      heart_en: ["Olibanum (Frankincense)", "Jasmine"],
      heart_ar: ["اللبان (البخور)", "الياسمين"],
      base_en: ["Leather", "Suede", "Woody Notes", "Amber"],
      base_ar: ["الجلد", "الشمواه", "نفحات خشبية", "العنبر"],
    },
  },
];
