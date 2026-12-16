import type { L } from '../i18n/ui';

// Ko'nikmalar. `since` — boshlangan yil. Bilmasangiz, bo'sh qoldiring (saytda "—" chiqadi).
// Yangi ko'nikma qo'shish: kerakli guruhning `items` ro'yxatiga bitta qator qo'shing.
export interface Skill {
  name: L | string;
  since?: number;
  /** Shu ko'nikma ishlatilgan loyiha (sahifaga havola bo'ladi) */
  project?: string;
}

export interface SkillGroup {
  id: string;
  title: L;
  icon: 'ai' | 'data' | 'server' | 'tools' | 'product' | 'industry';
  hue: number;
  items: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    title: { en: 'AI & machine learning', uz: "Sun'iy intellekt va ML" },
    icon: 'ai',
    hue: 18,
    items: [
      { name: { en: 'Machine learning', uz: 'Machine learning' }, since: 2022 },
      { name: { en: 'Prediction models', uz: 'Bashorat modellari' }, since: 2022, project: 'dynamic-pricing' },
      { name: { en: 'Speech recognition (Whisper)', uz: 'Nutqni tanish (Whisper)' }, project: 'uzbek-whisper' },
      { name: { en: 'Computer vision', uz: "Kompyuter ko'rish" }, since: 2024, project: 'floor-plan-detection' },
      { name: 'YOLO (detection, segmentation)', since: 2024, project: 'beltguard' },
      { name: { en: 'Gradient boosting (XGBoost, LightGBM)', uz: 'Gradient boosting (XGBoost, LightGBM)' }, since: 2025, project: 'dynamic-pricing' },
      { name: { en: 'LLM applications', uz: 'LLM ilovalar' }, since: 2025, project: 'suhbatscore' },
      { name: { en: 'AI agents', uz: 'AI agentlar' }, since: 2025 },
      { name: { en: 'Prompt engineering', uz: 'Prompt engineering' }, since: 2025 },
      { name: 'RAG' },
      { name: 'NLP' },
      { name: 'Transformers' },
      { name: 'PyTorch' },
      { name: 'TensorFlow / Keras' },
      { name: 'scikit-learn', since: 2022 },
      { name: { en: 'Model evaluation (MAPE, WER, mAP)', uz: 'Modelni baholash (MAPE, WER, mAP)' } },
      { name: { en: 'Time series', uz: 'Vaqt qatorlari' }, since: 2025, project: 'obi-ai' },
      { name: { en: 'Missing data & imputation', uz: "Yo'qolgan ma'lumotlar va imputatsiya" }, since: 2026, project: 'block-missingness-imputation' },
    ],
  },
  {
    id: 'data',
    title: { en: 'Data', uz: "Ma'lumotlar" },
    icon: 'data',
    hue: 210,
    items: [
      { name: 'Python', since: 2022 },
      { name: 'pandas, NumPy', since: 2022 },
      { name: { en: 'Data science', uz: 'Data science' }, since: 2024 },
      { name: { en: 'Data collection & enrichment', uz: "Ma'lumot yig'ish va boyitish" }, since: 2025, project: 'dynamic-pricing' },
      { name: { en: 'Data annotation', uz: "Ma'lumotlarni belgilash (annotatsiya)" }, since: 2024, project: 'floor-plan-detection' },
      { name: 'Matplotlib, Seaborn' },
      { name: 'Jupyter' },
      { name: 'SQL / PostgreSQL' },
      { name: { en: 'Statistics', uz: 'Statistika' }, since: 2026, project: 'block-missingness-imputation' },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend & infrastructure', uz: 'Backend va infratuzilma' },
    icon: 'server',
    hue: 160,
    items: [
      { name: 'FastAPI', since: 2025, project: 'dynamic-pricing' },
      { name: 'REST API' },
      { name: 'SQLAlchemy' },
      { name: 'Celery' },
      { name: 'Docker' },
      { name: 'Google Cloud (GCP)' },
      { name: 'MinIO' },
      { name: 'Git, GitHub' },
      { name: { en: 'Telegram bots', uz: 'Telegram botlar' }, since: 2025 },
      { name: 'React' },
      { name: 'Streamlit', since: 2026, project: 'beltguard' },
      { name: 'NVIDIA Jetson (edge)', since: 2026, project: 'beltguard' },
      { name: 'Cloudflare, Astro', since: 2026 },
    ],
  },
  {
    id: 'tools',
    title: { en: 'AI tools', uz: 'AI vositalari' },
    icon: 'tools',
    hue: 270,
    items: [
      { name: 'Claude', since: 2025 },
      { name: 'Claude Code' },
      { name: 'MCP', since: 2025 },
      { name: 'Gemini', since: 2023 },
      { name: 'ChatGPT', since: 2022 },
      { name: 'Apify' },
      { name: 'VS Code', since: 2022 },
    ],
  },
  {
    id: 'product',
    title: { en: 'Product & leadership', uz: 'Mahsulot va boshqaruv' },
    icon: 'product',
    hue: 45,
    items: [
      { name: { en: 'Team leadership', uz: 'Jamoani boshqarish' }, since: 2019 },
      { name: { en: 'Founding a startup', uz: 'Startap asoslash' }, since: 2025, project: 'obi-ai' },
      { name: { en: 'Product development', uz: 'Mahsulot yaratish' }, since: 2025, project: 'suhbatscore' },
      { name: { en: 'B2B sales', uz: 'B2B sotuv' }, since: 2025, project: 'suhbatscore' },
      { name: { en: 'Training teams on AI', uz: "Jamoalarga AI'ni o'rgatish" }, since: 2025 },
      { name: { en: 'Hackathon team lead', uz: 'Hakatonda jamoa sardori' }, since: 2026, project: 'beltguard' },
    ],
  },
  {
    id: 'industry',
    title: { en: 'Industry & engineering', uz: 'Sanoat va muhandislik' },
    icon: 'industry',
    hue: 0,
    items: [
      { name: { en: 'Mining engineering', uz: 'Kon muhandisligi' }, since: 2013 },
      { name: { en: 'Higher mathematics, probability, physics', uz: 'Oliy matematika, ehtimollar nazariyasi, fizika' }, since: 2013 },
      { name: { en: 'Excavator work', uz: 'Ekskovatorda ishlash' }, since: 2017 },
      { name: { en: 'Standardization, metrology & certification', uz: 'Standartlashtirish, metrologiya va sertifikatlash' }, since: 2018 },
      { name: { en: 'Quality control', uz: 'Sifat nazorati' }, since: 2019 },
      { name: { en: 'Automotive supplier quality (GM BIQS)', uz: 'Avtomobil yetkazib beruvchi sifati (GM BIQS)' }, since: 2018 },
      { name: { en: 'Lab testing to GMW15626 / ISO 6722', uz: "GMW15626 / ISO 6722 bo'yicha laboratoriya sinovlari" }, since: 2020 },
      { name: { en: 'Localization project management', uz: 'Mahalliylashtirish loyihalarini boshqarish' }, since: 2020 },
      { name: { en: 'Staff training & work standards', uz: "Xodimlarni o'qitish va ish standartlari" }, since: 2018 },
    ],
  },
];

export const skillName = (s: Skill, lang: 'en' | 'uz') => (typeof s.name === 'string' ? s.name : s.name[lang]);
