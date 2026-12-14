import type { L } from '../i18n/ui';

export type Status = 'production' | 'dev' | 'research' | 'paused' | 'award' | 'prototype';
export type Group = 'founded' | 'work' | 'research' | 'archive';

export interface Project {
  slug: string;
  title: string;
  year: string;
  featured?: boolean;
  status: Status;
  group: Group;
  /** Plitkadagi qisqa belgi (logo o'rnida), 1–3 harf */
  mono: string;
  /** Plitka rangi (HSL hue, 0–360) */
  hue: number;
  /** Haqiqiy logo (public/ ichida). Bo'lmasa harf-plitka chiqadi. */
  logo?: {
    /** Kvadrat belgi (kichik joylar uchun) */
    icon: string;
    /** Tungi rejim uchun belgi (shaffof fonli logolar uchun) */
    iconDark?: string;
    /** Keng plitka uchun to'liq logo (nomi bilan) */
    wide?: string;
    /** Plitka foni: 'light' — doim oq, 'theme' — sayt mavzusiga moslashadi */
    bg: 'light' | 'theme';
  };
  /** Qayerda / kim uchun qilingan */
  org?: L;
  domain: L; // short tag, e.g. "Speech AI"
  tagline: L;
  role: L;
  problem: L;
  approach: L[];
  results: L[];
  metrics?: { value: string; label: L }[];
  stack: string[];
  links?: { label: string; href: string }[];
  /** Jonli demo manzili (Streamlit, HF Spaces). Kartada "Live demo" belgisi chiqadi. */
  demo?: string;
  /** Loyiha sahifasiga iframe qilib joylanadigan demo manzili. */
  embed?: string;
}

// Tartib: saytda shu tartibda chiqadi.
export const projects: Project[] = [
  {
    slug: 'suhbatscore',
    logo: { icon: '/logos/suhbatscore-light.png', iconDark: '/logos/suhbatscore-dark.png', bg: 'theme' },
    title: 'SuhbatScore.uz',
    year: '2025 –',
    featured: true,
    status: 'production',
    group: 'founded',
    mono: 'SS',
    hue: 18,
    org: { en: 'Own company', uz: "O'z kompaniyam" },
    domain: { en: 'Speech AI · SaaS', uz: 'Nutq AI · SaaS' },
    tagline: {
      en: 'AI sales-call analytics that scores every call, including the Uzbek–Russian code-switched ones global tools cannot handle.',
      uz: "Har bir sotuv qo'ng'irog'ini baholaydigan AI analitika, jumladan global vositalar tushunmaydigan aralash o'zbek–rus suhbatlarini ham.",
    },
    role: { en: 'Founder & CEO, built solo end to end', uz: "Asoschi va CEO, yolg'iz o'zim boshidan oxirigacha qurganman" },
    problem: {
      en: 'Sales teams in Central Asia record thousands of calls, but QA staff can listen to only around 10% of them. Global tools like Gong and Chorus do not support real Uzbek speech, which often switches between Uzbek and Russian mid-sentence.',
      uz: "O'rta Osiyodagi sotuv bo'limlari minglab qo'ng'iroqlarni yozib oladi, lekin sifat nazorati ularning taxminan 10 foizinigina eshita oladi. Gong, Chorus kabi global vositalar o'zbekcha nutqni, ayniqsa gap o'rtasida rus tiliga o'tib ketadigan suhbatlarni qo'llab-quvvatlamaydi.",
    },
    approach: [
      {
        en: 'Speech-to-text pipeline tuned for code-switched Uzbek–Russian audio.',
        uz: "Aralash o'zbek–rus audiosi uchun moslashtirilgan nutqni matnga aylantirish pipeline'i.",
      },
      {
        en: 'LLM scoring on a 100-point rubric, plus detection of purchase intent and budget.',
        uz: "LLM yordamida 100 ballik mezon bo'yicha baholash, xarid niyati va byudjetni aniqlash.",
      },
      {
        en: 'Daily automated coaching for each agent and automatic bonus calculation.',
        uz: "Har bir operatorga kunlik avtomatik maslahat va bonuslarni avtomatik hisoblash.",
      },
      {
        en: 'Backend, frontend, design and AI pipeline built and run by one person.',
        uz: "Backend, frontend, dizayn va AI pipeline'ni bir o'zim qurganman va yuritaman.",
      },
    ],
    results: [
      { en: 'QA coverage raised from ~10% to 100% of calls.', uz: "Sifat nazorati qamrovi ~10% dan 100% gacha oshdi." },
      { en: 'Works in 5 languages: Uzbek, Russian, English, Tajik and Kyrgyz.', uz: "5 tilda ishlaydi: o'zbek, rus, ingliz, tojik va qirg'iz." },
      { en: 'Self-sustaining since launch; accepted into the Global-to-GBA Program.', uz: "Ishga tushganidan beri o'zini o'zi moliyalaydi; Global-to-GBA dasturiga qabul qilingan." },
    ],
    metrics: [
      { value: '1.5M+', label: { en: 'calls analyzed', uz: "tahlil qilingan qo'ng'iroq" } },
      { value: '25+', label: { en: 'B2B clients', uz: 'B2B mijoz' } },
      { value: '5', label: { en: 'languages', uz: 'til' } },
    ],
    stack: ['Python', 'FastAPI', 'Whisper', 'LLMs', 'PostgreSQL', 'MinIO', 'React', 'Docker'],
    links: [{ label: 'suhbatscore.uz', href: 'https://suhbatscore.uz' }],
  },
  {
    slug: 'dynamic-pricing',
    title: 'Dynamic Pricing Engine',
    year: '2025',
    featured: true,
    status: 'production',
    group: 'work',
    mono: 'DP',
    hue: 210,
    org: { en: 'Uysot B2B', uz: 'Uysot B2B' },
    domain: { en: 'Tabular ML · PropTech', uz: 'Jadvalli ML · PropTech' },
    tagline: {
      en: 'Production pricing model for 176,000+ new-build apartments from 100+ construction companies.',
      uz: "100+ quruvchi kompaniyaning 176 000+ yangi kvartirasi uchun production narxlash modeli.",
    },
    role: { en: 'AI/ML Engineer, Uysot B2B', uz: 'AI/ML muhandis, Uysot B2B' },
    problem: {
      en: 'Developers needed data-driven price recommendations, but the listing data was incomplete: about 95% of apartments had no GPS location, and construction-phase data was scattered across companies.',
      uz: "Quruvchilarga ma'lumotga asoslangan narx tavsiyalari kerak edi, lekin e'lonlar ma'lumoti to'liq emas edi: kvartiralarning taxminan 95 foizida GPS lokatsiya yo'q edi, qurilish bosqichi ma'lumotlari esa kompaniyalar bo'ylab tarqoq edi.",
    },
    approach: [
      {
        en: 'Recovered locations for 176,000+ apartments from external sources and by working directly with 100+ developers.',
        uz: "176 000+ kvartiraning lokatsiyasini tashqi manbalardan va 100+ quruvchi bilan bevosita ishlash orqali tikladim.",
      },
      {
        en: 'Built a Telegram bot, handed to the Support team, for ongoing construction-phase data collection.',
        uz: "Qurilish bosqichlari ma'lumotini doimiy yig'ish uchun Telegram bot qurib, Support bo'limiga topshirdim.",
      },
      {
        en: 'Two-model design (capital region vs. provinces) plus a rule engine for business constraints.',
        uz: "Ikki modelli arxitektura (poytaxt va viloyatlar uchun alohida) hamda biznes cheklovlari uchun rule engine.",
      },
      {
        en: 'Shipped as a FastAPI service, with a dashboard showing model accuracy and value delivered to each developer.',
        uz: "FastAPI servis sifatida ishga tushirildi; model aniqligi va har bir quruvchiga keltiradigan foydasini ko'rsatuvchi dashboard ham bor.",
      },
    ],
    results: [
      { en: 'MAPE reduced from 7.91% to 4.99%.', uz: 'MAPE 7.91% dan 4.99% gacha kamaydi.' },
    ],
    metrics: [
      { value: '4.99%', label: { en: 'MAPE (from 7.91%)', uz: 'MAPE (7.91% dan)' } },
      { value: '176K+', label: { en: 'apartments', uz: 'kvartira' } },
      { value: '100+', label: { en: 'developers', uz: 'quruvchi' } },
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'FastAPI', 'PostgreSQL'],
    links: [{ label: 'uysotcrm.uz', href: 'https://uysotcrm.uz/' }],
  },
  {
    slug: 'beltguard',
    title: 'BeltGuard',
    year: '2026',
    featured: true,
    status: 'award',
    group: 'research',
    mono: 'BG',
    hue: 28,
    org: { en: 'National AI Hackathon, Navoi', uz: 'Milliy AI hakatoni, Navoiy' },
    domain: { en: 'Computer vision · Industry', uz: "Kompyuter ko'rish · Sanoat" },
    tagline: {
      en: 'Conveyor-belt damage detection with one camera and instance segmentation. 1st place, National AI Hackathon.',
      uz: "Bitta kamera va instance segmentation yordamida konveyer lentasi shikastlarini aniqlash. Milliy AI hakatonida 1-o'rin.",
    },
    role: { en: 'AI Engineer & Team Lead (5-person team), trained the model', uz: "AI muhandis va jamoa sardori (5 kishilik jamoa), modelni o'zim o'qitganman" },
    problem: {
      en: 'Tears and punctures in mining conveyor belts cause costly downtime. Imported monitoring systems are expensive for local operations.',
      uz: "Kon konveyer lentalaridagi yirtiq va teshiklar qimmatga tushadigan to'xtalishlarga olib keladi. Import qilinadigan monitoring tizimlari mahalliy korxonalar uchun qimmat.",
    },
    approach: [
      {
        en: 'Fine-tuned YOLO11s-seg on a public dataset of 922 annotated images (8 damage classes).',
        uz: "YOLO11s-seg modelini 922 ta belgilangan rasmdan iborat ochiq datasetda (8 sinf) fine-tune qildim.",
      },
      {
        en: 'Estimated damage size in millimetres from the segmentation mask, using belt width as the scale.',
        uz: "Shikast o'lchamini lenta enini masshtab sifatida olib, segmentatsiya niqobidan millimetrlarda hisobladim.",
      },
      {
        en: 'Each defect is tracked across frames with ByteTrack and logged once, with size and severity, to a CSV journal; a Streamlit dashboard shows it live, covered by unit and end-to-end tests.',
        uz: "Har bir nuqson ByteTrack bilan kadrlar bo'ylab kuzatiladi va o'lchami hamda xavflilik darajasi bilan CSV jurnalga bir marta yoziladi; Streamlit dashboard uni jonli ko'rsatadi, unit va e2e testlar bilan qoplangan.",
      },
      {
        en: 'Planned next: NVIDIA Jetson edge deployment and a PLC emergency-stop signal.',
        uz: "Keyingi bosqich: NVIDIA Jetson'da ishga tushirish va PLC orqali avariya to'xtatish signali.",
      },
    ],
    results: [
      { en: 'Precision 0.82 / recall 0.82 (box); 16.6 ms per frame on a T4 GPU.', uz: "Precision 0.82 / recall 0.82 (box); T4 GPU'da bir kadrga 16.6 ms." },
      { en: 'Box mAP50 0.83 and mask mAP50 0.78 on validation; weakest class “puncture” at 0.48.', uz: "Validatsiyada box mAP50 0.83, mask mAP50 0.78; eng zaif sinf «teshik» — 0.48." },
      { en: '1st place at the National AI Hackathon (Navoi); advanced to the Republic stage.', uz: "Milliy AI hakatoni (Navoiy)da 1-o'rin; Respublika bosqichiga chiqdi." },
    ],
    metrics: [
      { value: '0.83', label: { en: 'box mAP50', uz: 'box mAP50' } },
      { value: '0.78', label: { en: 'mask mAP50', uz: 'mask mAP50' } },
      { value: '1st', label: { en: 'National AI Hackathon', uz: "Milliy AI hakatoni" } },
    ],
    stack: ['Python', 'Ultralytics YOLO11', 'PyTorch', 'OpenCV', 'Streamlit', 'NVIDIA Jetson'],
    demo: 'https://beltguard.streamlit.app/',
    embed: 'https://beltguard.streamlit.app/?embed=true',
    links: [
      { label: 'Live demo (Streamlit)', href: 'https://beltguard.streamlit.app/' },
      { label: 'GitHub', href: 'https://github.com/sunnatillo91/belt_guard' },
    ],
  },
  {
    slug: 'block-missingness-imputation',
    title: 'Imputation under Block-wise Missingness',
    year: '2026',
    featured: true,
    status: 'research',
    group: 'research',
    mono: 'MI',
    hue: 235,
    org: { en: 'Independent study', uz: 'Mustaqil tadqiqot' },
    domain: { en: 'Statistics · Population health', uz: "Statistika · Aholi salomatligi" },
    tagline: {
      en: 'Independent study on NHANES: how imputation choices bias regression estimates when whole blocks of data are missing.',
      uz: "NHANES ma'lumotlarida mustaqil tadqiqot: butun ma'lumot bloklari yo'q bo'lganda imputatsiya usuli regressiya natijalarini qanday buzadi.",
    },
    role: { en: 'Independent researcher', uz: 'Mustaqil tadqiqotchi' },
    problem: {
      en: 'Large health cohorts often lose entire blocks of variables (a skipped lab panel, a missed visit). Most imputation benchmarks only test scattered, cell-wise missingness.',
      uz: "Yirik sog'liq kohortalarida ko'pincha o'zgaruvchilarning butun bloki yo'qoladi (o'tkazib yuborilgan tahlil, kelmagan tashrif). Imputatsiya benchmarklarining aksariyati esa faqat tarqoq, katak darajasidagi bo'shliqlarni sinaydi.",
    },
    approach: [
      {
        en: 'Small-scale follow-up to Radosavljević, Smith & Nichols (2025).',
        uz: "Radosavljević, Smith va Nichols (2025) ishining kichik hajmdagi davomi.",
      },
      {
        en: '2 × 3 design: cell vs. block missingness × MCAR, MAR, MNAR, on 3,655 NHANES adults with 10 seeds.',
        uz: "2 × 3 dizayn: katak va blok bo'shliq × MCAR, MAR, MNAR; 3 655 nafar NHANES kattalari, 10 ta seed.",
      },
    ],
    results: [
      {
        en: 'Under block missingness, single deterministic imputation biased the BMI → HbA1c coefficient by +10.8% (80% CI coverage).',
        uz: "Blok bo'shliqda yagona deterministik imputatsiya BMI → HbA1c koeffitsiyentini +10.8% ga siljitdi (80% CI qamrovi).",
      },
      {
        en: "Multiple imputation with Rubin's rules: +0.5% bias, 100% coverage.",
        uz: "Rubin qoidalari bilan multiple imputation: +0.5% siljish, 100% qamrov.",
      },
      {
        en: 'Under MNAR, every method underestimated the coefficient by 26–45%.',
        uz: "MNAR holatida barcha usullar koeffitsiyentni 26–45% ga past baholadi.",
      },
    ],
    metrics: [
      { value: '+10.8%', label: { en: 'bias, single imputation', uz: 'siljish, yagona imputatsiya' } },
      { value: '+0.5%', label: { en: 'bias, multiple imputation', uz: 'siljish, multiple imputation' } },
    ],
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sunnatillo91/block-missingness-imputation' },
    ],
  },
  {
    slug: 'uzbek-whisper',
    title: 'Whisper Fine-tuning for Uzbek',
    year: '2022 – 2025',
    status: 'production',
    group: 'work',
    mono: 'Wh',
    hue: 160,
    org: { en: 'Softex LLC', uz: 'Softex MCHJ' },
    domain: { en: 'Speech recognition', uz: 'Nutqni tanish' },
    tagline: {
      en: 'Fine-tuned OpenAI Whisper for Uzbek speech-to-text in local voice applications.',
      uz: "Mahalliy ovozli ilovalar uchun OpenAI Whisper'ni o'zbekcha nutqni matnga aylantirishga fine-tune qildim.",
    },
    role: { en: 'AI/ML Engineer (part-time), Softex LLC', uz: "AI/ML muhandis (yarim stavka), Softex MCHJ" },
    problem: {
      en: 'Off-the-shelf speech models performed poorly on Uzbek, a low-resource language.',
      uz: "Tayyor nutq modellari kam resursli til bo'lgan o'zbek tilida yomon ishlardi.",
    },
    approach: [
      { en: 'Fine-tuned Whisper on Uzbek audio and evaluated with WER.', uz: "Whisper'ni o'zbekcha audioda fine-tune qilib, WER bilan baholadim." },
    ],
    results: [
      { en: 'Improved transcription quality for local voice applications; the groundwork for SuhbatScore.', uz: "Mahalliy ovozli ilovalarda transkripsiya sifati oshdi; SuhbatScore uchun poydevor bo'ldi." },
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'Whisper'],
  },
  {
    slug: 'floor-plan-detection',
    title: 'Room-Boundary Detection in Floor Plans',
    year: '2024',
    status: 'prototype',
    group: 'archive',
    mono: 'FP',
    hue: 270,
    org: { en: 'Softex LLC', uz: 'Softex MCHJ' },
    domain: { en: 'Computer vision', uz: "Kompyuter ko'rish" },
    tagline: {
      en: 'YOLOv5m fine-tuned on ~42,000 annotated floor plans, with a visual error-analysis tool.',
      uz: "~42 000 ta belgilangan uy rejasida fine-tune qilingan YOLOv5m va vizual xatolar tahlili vositasi.",
    },
    role: { en: 'AI/ML Engineer, Softex LLC', uz: 'AI/ML muhandis, Softex MCHJ' },
    problem: {
      en: 'Extracting room layouts from floor-plan images by hand is slow.',
      uz: "Uy rejasi rasmlaridan xonalar joylashuvini qo'lda ajratib olish sekin.",
    },
    approach: [
      { en: 'Annotated ~42,000 images (33,609 train / 8,355 validation) and fine-tuned YOLOv5m.', uz: "~42 000 rasmni belgiladim (33 609 train / 8 355 validation) va YOLOv5m'ni fine-tune qildim." },
      { en: 'Built a tool comparing predictions with ground truth, filtering by confidence and flagging missed detections.', uz: "Bashoratlarni haqiqiy belgilar bilan solishtiradigan, ishonch darajasi bo'yicha filtrlaydigan va o'tkazib yuborilganlarni belgilaydigan vosita qurdim." },
    ],
    results: [
      { en: 'Paused after the prototype stage for lack of compute.', uz: "Hisoblash resursi yetishmagani uchun prototip bosqichidan keyin to'xtatildi." },
    ],
    stack: ['Python', 'YOLOv5', 'PyTorch', 'OpenCV'],
  },
  {
    slug: 'obi-ai',
    logo: { icon: '/logos/obiai-icon.webp', wide: '/logos/obiai-wordmark.webp', bg: 'light' },
    title: 'Obi-AI: Smart Irrigation',
    year: '2025',
    status: 'paused',
    group: 'archive',
    mono: 'Obi',
    hue: 140,
    org: { en: 'Own startup', uz: "O'z startapim" },
    domain: { en: 'Time series · AgriTech', uz: "Vaqt qatorlari · AgriTech" },
    tagline: {
      en: 'XGBoost on 10 years of weather data plus live soil sensors, targeting 30–35% water savings. Top 10, AI500.',
      uz: "10 yillik ob-havo ma'lumoti va jonli tuproq sensorlari asosidagi XGBoost, 30–35% suv tejashni maqsad qilgan. AI500'da Top 10.",
    },
    role: { en: 'Founder', uz: 'Asoschi' },
    problem: {
      en: 'Farmers over-irrigate because they lack timely data on soil moisture and upcoming weather.',
      uz: "Fermerlar tuproq namligi va kelgusi ob-havo haqida o'z vaqtida ma'lumot yo'qligi uchun ortiqcha sug'oradi.",
    },
    approach: [
      { en: 'Forecasting model combining historical weather with live sensor readings.', uz: "Tarixiy ob-havo va jonli sensor ko'rsatkichlarini birlashtirgan prognoz modeli." },
    ],
    results: [
      { en: 'Top 10 at the AI500 Hackathon.', uz: "AI500 hakatonida Top 10." },
      { en: 'Paused on purpose after market research showed target users could not pay for it.', uz: "Bozor tadqiqoti mijozlarning to'lov qobiliyati yo'qligini ko'rsatgach, ataylab to'xtatildi." },
    ],
    stack: ['Python', 'XGBoost', 'IoT sensors'],
    demo: 'https://obiai-web.onrender.com/',
    links: [{ label: 'Live demo (Render)', href: 'https://obiai-web.onrender.com/' }],
  },
];

export const groups: { id: Group; title: L; note: L }[] = [
  {
    id: 'founded',
    title: { en: 'Founded', uz: 'Asos solganlarim' },
    note: { en: 'Products I started and run myself.', uz: "O'zim boshlagan va yuritayotgan mahsulotlar." },
  },
  {
    id: 'work',
    title: { en: 'Built at work', uz: 'Ish joyida qurganlarim' },
    note: { en: 'Production systems I designed and shipped for employers.', uz: "Ish beruvchilar uchun loyihalab, ishga tushirgan production tizimlarim." },
  },
  {
    id: 'research',
    title: { en: 'Research & competitions', uz: 'Tadqiqot va musobaqalar' },
    note: { en: 'Independent studies and hackathon work.', uz: 'Mustaqil tadqiqotlar va hakaton ishlari.' },
  },
  {
    id: 'archive',
    title: { en: 'Archive', uz: 'Arxiv' },
    note: { en: 'Paused on purpose, with the reason stated.', uz: "Sababi ko'rsatilgan holda ataylab to'xtatilganlar." },
  },
];
