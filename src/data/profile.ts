import type { L } from '../i18n/ui';

export const summary: L = {
  en: 'AI/ML Engineer and founder with 4 years of experience building production machine learning systems on incomplete, noisy real-world data. I came to ML from heavy industry: a mining-engineering degree, the Muruntau open-pit gold mine and seven years in manufacturing quality control. I work across NLP and speech, LLM applications, tabular ML and computer vision, and I deploy what I build.',
  uz: "Real hayotdagi to'liq bo'lmagan, shovqinli ma'lumotlar ustida production ML tizimlar qurishda 4 yillik tajribaga ega AI/ML muhandis va asoschi. ML'ga og'ir sanoatdan kelganman: kon muhandisligi diplomi, Muruntov oltin koni va ishlab chiqarishda yetti yillik sifat nazorati. NLP va nutq, LLM ilovalari, jadvalli ML va kompyuter ko'rish bilan ishlayman va qurganimni o'zim ishga tushiraman.",
};

export const homeMetrics: { value: string; label: L }[] = [
  { value: '1.5M+', label: { en: 'sales calls analyzed by SuhbatScore', uz: "SuhbatScore tahlil qilgan qo'ng'iroqlar" } },
  { value: '4.99%', label: { en: 'MAPE on 176K+ apartment prices', uz: '176K+ kvartira narxida MAPE' } },
  { value: '0.83', label: { en: 'mAP50, BeltGuard (1st place)', uz: "mAP50, BeltGuard (1-o'rin)" } },
  { value: '25+', label: { en: 'B2B clients on my own product', uz: "o'z mahsulotimdagi B2B mijozlar" } },
];

export const focus: { title: L; text: L }[] = [
  {
    title: { en: 'Speech & NLP', uz: 'Nutq va NLP' },
    text: {
      en: 'ASR for low-resource and code-switched languages, call analytics, LLM scoring and coaching.',
      uz: "Kam resursli va aralash tillar uchun ASR, qo'ng'iroqlar analitikasi, LLM orqali baholash va maslahat.",
    },
  },
  {
    title: { en: 'LLM applications & agents', uz: 'LLM ilovalar va agentlar' },
    text: {
      en: 'RAG, AI search and customer-facing agents running in production for real businesses.',
      uz: "RAG, AI qidiruv va real bizneslar uchun productionda ishlayotgan mijoz agentlari.",
    },
  },
  {
    title: { en: 'Tabular ML & pricing', uz: 'Jadvalli ML va narxlash' },
    text: {
      en: 'Feature engineering, gradient boosting and data recovery when most of the inputs are missing.',
      uz: "Feature engineering, gradient boosting va ma'lumotlarning katta qismi yo'q bo'lganda ularni tiklash.",
    },
  },
  {
    title: { en: 'Computer vision', uz: "Kompyuter ko'rish" },
    text: {
      en: 'Detection and instance segmentation for industrial use, with edge deployment in mind.',
      uz: "Sanoat uchun detection va instance segmentation, edge qurilmalarda ishlatishni hisobga olgan holda.",
    },
  },
];

export interface Job {
  role: L;
  org: string | L;
  orgUrl?: string;
  period: string;
  points: L[];
}

export const experience: Job[] = [
  {
    role: { en: 'Founder & CEO', uz: 'Asoschi va CEO' },
    org: 'SuhbatScore.uz',
    orgUrl: 'https://suhbatscore.uz',
    period: '2025 –',
    points: [
      {
        en: 'Built an AI sales-call analytics platform solo: transcription, 100-point scoring, intent and budget detection, daily agent coaching.',
        uz: "AI sotuv qo'ng'iroqlari analitikasi platformasini yolg'iz qurdim: transkripsiya, 100 ballik baholash, niyat va byudjetni aniqlash, operatorlarga kunlik maslahat.",
      },
      {
        en: '1.5M+ calls analyzed for 25+ B2B clients in 5 languages; accepted into the Global-to-GBA Program.',
        uz: "25+ B2B mijoz uchun 5 tilda 1.5M+ qo'ng'iroq tahlil qilindi; Global-to-GBA dasturiga qabul qilingan.",
      },
    ],
  },
  {
    role: { en: 'AI/ML Engineer', uz: 'AI/ML muhandis' },
    org: 'Uysot B2B',
    orgUrl: 'https://b2b.uysot.uz',
    period: '2025 –',
    points: [
      {
        en: 'Dynamic-pricing engine for 100+ developers: MAPE 7.91% → 4.99% on 176,000+ listings, shipped as a FastAPI service.',
        uz: "100+ quruvchi uchun dinamik narxlash tizimi: 176 000+ e'londa MAPE 7.91% → 4.99%, FastAPI servis sifatida ishga tushirilgan.",
      },
      {
        en: 'NLP-based AI search for natural-language property queries; an AI agent used by 5 construction companies.',
        uz: "Tabiiy tildagi so'rovlar uchun NLP asosidagi AI qidiruv; 5 ta quruvchi kompaniya foydalanayotgan AI agent.",
      },
      {
        en: 'Ran internal AI training (prompt engineering, MCP) that raised developer productivity by 15%.',
        uz: "Dasturchilar uchun ichki AI treninglar (prompt engineering, MCP) o'tkazdim, natijada samaradorlik 15% oshdi.",
      },
    ],
  },
  {
    role: { en: 'AI/ML Engineer (part-time)', uz: 'AI/ML muhandis (yarim stavka)' },
    org: { en: 'Softex LLC', uz: 'Softex MCHJ' },
    orgUrl: 'https://www.softex.uz/',
    period: '2022 – 2025',
    points: [
      {
        en: 'Fine-tuned Whisper for Uzbek speech-to-text; built prediction and computer-vision models for client projects.',
        uz: "O'zbekcha nutq uchun Whisper'ni fine-tune qildim; mijoz loyihalari uchun bashorat va kompyuter ko'rish modellarini qurdim.",
      },
    ],
  },
  {
    role: { en: 'Head of Quality Control', uz: "Sifat nazorati bo'limi boshlig'i" },
    org: 'Uzeraecable (Uzbekistan–Korea JV)',
    period: '2018 – 2025',
    points: [
      {
        en: 'Led quality control for manufacturing and managed cross-functional teams; earlier Manager of Standardization, Metrology and Certification.',
        uz: "Ishlab chiqarish sifat nazoratiga rahbarlik qildim va turli bo'lim jamoalarini boshqardim; undan oldin standartlashtirish, metrologiya va sertifikatlash bo'yicha menejer.",
      },
      {
        en: 'With the team, raised the plant\'s GM BIQS supplier-quality score from 48 to 90 points (GM audit; 86 required) through staff training and enforced work standards, for principal customer GM Uzbekistan (now UzAuto Motors).',
        uz: "Jamoa bilan birga asosiy mijoz GM Uzbekistan (hozirgi UzAuto Motors) talab qilgan GM BIQS sifat ko'rsatkichini 48 balldan 90 ballga ko'tardik (GM auditi; talab — kamida 86 ball): xodimlarni o'qitish va ish standartlarini joriy etish orqali.",
      },
      {
        en: '2020–2022, as an additional duty: Localization Projects Manager. The localization projects delivered measurable cost savings and earned a Certificate of Merit from Uzavtosanoat JSC.',
        uz: "2020–2022 yillarda qo'shimcha vazifa sifatida mahalliylashtirish loyihalari bo'yicha menejer. Loyihalar iqtisodiy samara keltirgani uchun O'zavtosanoat AJ Faxriy yorlig'i bilan taqdirlandim.",
      },
      {
        en: 'Brought automotive-wire and battery-harness testing in-house (2020–2021): trained the lab on the GMW15626 standard and ran 20+ short- and long-term tests (some over four months), approved by a GM product engineer, replacing costly external ISO 6722 testing in South Korea and Germany.',
        uz: "Avtomobil simlari va akkumulyator jgutlarini sinashni korxonaning o'z laboratoriyasiga olib kirdim (2020–2021): laboratoriya xodimlarini GMW15626 standarti bo'yicha o'qitdim, 20 dan ortiq qisqa va uzoq muddatli sinov (ayrimlari 4 oydan ortiq) o'tkazildi va GM mahsulot muhandisi tomonidan tasdiqlandi. Bu Janubiy Koreya va Germaniyadagi qimmat ISO 6722 sinovlari o'rnini bosdi.",
      },
    ],
  },
  {
    role: { en: 'Excavator Operator', uz: 'Ekskovator mashinisti yordamchisi' },
    org: { en: 'Muruntau open-pit gold mine (NMMC)', uz: "Muruntov oltin koni (NKMK)" },
    period: '2017 – 2018',
    points: [],
  },
];

export const awards: L[] = [
  { en: 'Certificate of Merit, Uzavtosanoat JSC (2020): cost-effective localization projects at UzEraeCable', uz: "Faxriy yorliq, O'zavtosanoat AJ (2020): UzEraeCable'da mahalliylashtirish loyihalarining iqtisodiy samarasi uchun" },
  { en: '1st Place, National AI Hackathon (Navoi): BeltGuard; advanced to the Republic stage', uz: "1-o'rin, Milliy AI hakatoni (Navoiy): BeltGuard; Respublika bosqichiga chiqdi" },
  { en: 'Global-to-GBA Program: accepted with SuhbatScore.uz', uz: "Global-to-GBA dasturi: SuhbatScore.uz bilan qabul qilingan" },
  { en: 'Top 10, AI500 Hackathon: Obi-AI smart irrigation', uz: "Top 10, AI500 hakatoni: Obi-AI aqlli sug'orish" },
];

export const skills: { group: L; items: string[] }[] = [
  { group: { en: 'ML / DL', uz: 'ML / DL' }, items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'LightGBM', 'Ultralytics YOLO'] },
  { group: { en: 'NLP & speech', uz: 'NLP va nutq' }, items: ['Whisper', 'Transformers', 'LLMs (Claude, Gemini)', 'RAG', 'AI agents', 'Prompt engineering'] },
  { group: { en: 'Data', uz: "Ma'lumotlar" }, items: ['Python', 'NumPy', 'pandas', 'PostgreSQL', 'Matplotlib', 'Jupyter'] },
  { group: { en: 'Engineering', uz: 'Muhandislik' }, items: ['FastAPI', 'SQLAlchemy', 'Celery', 'Docker', 'GCP', 'MinIO', 'NVIDIA Jetson', 'Git'] },
  { group: { en: 'Evaluation', uz: 'Baholash' }, items: ['MAPE', 'WER', 'mAP', 'Multiple imputation', 'Time series'] },
];

export const education: { title: L; org: string | L; period: string }[] = [
  { title: { en: 'Bachelor of Engineering (Mining)', uz: "Muhandislik bakalavri (Kon ishi)" }, org: { en: 'Navoi State Mining Institute', uz: 'Navoiy Davlat Konchilik Instituti' }, period: '2013 – 2017' },
  { title: { en: 'Data Science & AI Bootcamp', uz: "Data Science va AI bootcamp" }, org: 'Mohirdev', period: '2024' },
  { title: { en: 'Programming Fundamentals. Python', uz: 'Dasturlash asoslari. Python' }, org: 'Mohirdev', period: '2026' },
];

export const spokenLanguages: { name: L; level: L }[] = [
  { name: { en: 'Uzbek', uz: "O'zbek" }, level: { en: 'Native', uz: 'Ona tili' } },
  { name: { en: 'English', uz: 'Ingliz' }, level: { en: 'Professional working', uz: 'Professional darajada' } },
  { name: { en: 'German', uz: 'Nemis' }, level: { en: 'Intermediate (B1)', uz: "O'rta (B1)" } },
  { name: { en: 'Russian', uz: 'Rus' }, level: { en: 'Basic', uz: "Boshlang'ich" } },
];

export const orgName = (o: string | L, lang: 'en' | 'uz') => (typeof o === 'string' ? o : o[lang]);
