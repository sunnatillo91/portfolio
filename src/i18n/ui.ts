export const languages = { en: 'English', uz: "O'zbekcha" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export type L = { en: string; uz: string };

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.blog': 'Writing',
    'nav.cv': 'CV',
    'nav.certs': 'Certificates',
    'certs.title': 'Certificates',
    'certs.lead': 'Courses and programs I have completed. Each certificate can be verified on the issuer\'s site.',
    'certs.verify': 'Verify',
    'certs.open': 'Open full size',
    'certs.id': 'ID',
    'certs.close': 'Close',
    'hero.role': 'AI/ML Engineer',
    'hero.title': 'I build machine learning systems that run on messy, real-world data.',
    'hero.lead':
      'Speech analytics for code-switched Uzbek–Russian calls, dynamic pricing for 176,000+ apartments, computer vision for industrial safety. Founder of SuhbatScore.uz.',
    'hero.cta.projects': 'See projects',
    'hero.cta.contact': 'Get in touch',
    'home.metrics': 'In numbers',
    'home.featured': 'Selected work',
    'home.all': 'All projects',
    'home.focus': 'What I work on',
    'home.experience': 'Experience',
    'home.writing': 'Latest writing',
    'home.contact.title': "Let's talk",
    'home.contact.text':
      'Hiring for ML, speech or applied AI? Or want to talk about a product? Write to me. I usually reply within a day.',
    'projects.title': 'Projects',
    'projects.lead': 'Production systems, research and hackathon work, each with the problem, the approach and honest results.',
    'projects.stat.total': 'projects',
    'projects.stat.founded': 'founded',
    'projects.stat.live': 'live demos & sites',
    'projects.stat.since': 'building ML since',
    'projects.overview': 'At a glance',
    'project.year': 'Year',
    'project.where': 'Where',
    'project.keyResult': 'Key result',
    'project.details': 'Full case study',
    'next.title': 'Keep exploring',
    'next.cv': 'One-page view for recruiters, printable',
    'next.blog': 'Notes on ML engineering',
    'next.contact': 'Email, GitHub, LinkedIn',
    'project.problem': 'Problem',
    'project.approach': 'Approach',
    'project.results': 'Results',
    'project.stack': 'Stack',
    'project.role': 'Role',
    'project.status': 'Status',
    'project.links': 'Links',
    'project.back': 'All projects',
    'project.demo': 'Live demo',
    'project.tryit': 'Try it',
    'project.embedNote': 'If the demo is asleep, click the wake-up button. Free hosting pauses idle apps.',
    'project.openNew': 'Open in a new tab',
    'blog.title': 'Writing',
    'blog.lead': 'Notes on ML engineering, speech AI and shipping products.',
    'blog.empty': 'No posts yet.',
    'blog.back': 'All posts',
    'blog.linkedin': 'Originally posted on LinkedIn',
    'blog.discuss': 'Join the discussion on LinkedIn',
    'cv.title': 'Curriculum Vitae',
    'cv.print': 'Save as PDF',
    'cv.summary': 'Summary',
    'cv.experience': 'Experience',
    'cv.projects': 'Key projects',
    'cv.awards': 'Awards & programs',
    'cv.skills': 'Skills',
    'cv.education': 'Education',
    'cv.languages': 'Languages',
    'theme.toggle': 'Toggle theme',
    'status.production': 'In production',
    'status.dev': 'In development',
    'status.research': 'Research',
    'status.paused': 'Paused',
    'status.award': 'Award',
    'status.prototype': 'Prototype',
  },
  uz: {
    'nav.home': 'Bosh sahifa',
    'nav.projects': 'Loyihalar',
    'nav.blog': 'Maqolalar',
    'nav.cv': 'CV',
    'nav.certs': 'Sertifikatlar',
    'certs.title': 'Sertifikatlarim',
    'certs.lead': "Tamomlagan kurs va dasturlarim. Har bir sertifikatni beruvchi tashkilot saytida tekshirish mumkin.",
    'certs.verify': 'Tekshirish',
    'certs.open': 'Kattalashtirish',
    'certs.id': 'ID',
    'certs.close': 'Yopish',
    'hero.role': 'AI/ML muhandis',
    'hero.title': "Real hayotdagi chalkash ma'lumotlar ustida ishlaydigan ML tizimlar quraman.",
    'hero.lead':
      "Aralash o'zbek–rus tilidagi qo'ng'iroqlar uchun nutq tahlili, 176 000+ kvartira uchun dinamik narxlash, sanoat xavfsizligi uchun kompyuter ko'rish. SuhbatScore.uz asoschisi.",
    'hero.cta.projects': "Loyihalarni ko'rish",
    'hero.cta.contact': "Bog'lanish",
    'home.metrics': 'Raqamlarda',
    'home.featured': 'Tanlangan ishlar',
    'home.all': 'Barcha loyihalar',
    'home.focus': "Nima bilan shug'ullanaman",
    'home.experience': 'Tajriba',
    'home.writing': "So'nggi maqolalar",
    'home.contact.title': 'Gaplashamiz',
    'home.contact.text':
      "ML, nutq yoki amaliy AI bo'yicha mutaxassis kerakmi? Yoki mahsulot haqida gaplashmoqchimisiz? Yozing, odatda bir kun ichida javob beraman.",
    'projects.title': 'Loyihalar',
    'projects.lead': 'Production tizimlar, tadqiqot va hakaton ishlari: har birida muammo, yondashuv va halol natijalar.',
    'projects.stat.total': 'loyiha',
    'projects.stat.founded': 'asos solgan',
    'projects.stat.live': 'jonli demo va sayt',
    'projects.stat.since': 'yildan beri ML bilan',
    'projects.overview': 'Qisqacha',
    'project.year': 'Yil',
    'project.where': 'Qayerda',
    'project.keyResult': 'Asosiy natija',
    'project.details': "Batafsil o'qish",
    'next.title': 'Davom eting',
    'next.cv': "Rekruterlar uchun qisqa ko'rinish, chop etsa bo'ladi",
    'next.blog': "ML muhandisligi bo'yicha yozuvlar",
    'next.contact': 'Email, GitHub, LinkedIn',
    'project.problem': 'Muammo',
    'project.approach': 'Yondashuv',
    'project.results': 'Natijalar',
    'project.stack': 'Texnologiyalar',
    'project.role': 'Rolim',
    'project.status': 'Holati',
    'project.links': 'Havolalar',
    'project.back': 'Barcha loyihalar',
    'project.demo': 'Jonli demo',
    'project.tryit': 'Sinab ko\'ring',
    'project.embedNote': 'Demo uxlab qolgan bo\'lsa, uyg\'otish tugmasini bosing. Bepul hosting ishlatilmayotgan ilovalarni to\'xtatib qo\'yadi.',
    'project.openNew': 'Yangi oynada ochish',
    'blog.title': 'Maqolalar',
    'blog.lead': "ML muhandisligi, nutq AI va mahsulot yaratish bo'yicha yozuvlar.",
    'blog.empty': "Hozircha maqola yo'q.",
    'blog.back': 'Barcha maqolalar',
    'blog.linkedin': "Asli LinkedIn'da e'lon qilingan",
    'blog.discuss': "LinkedIn'da muhokamaga qo'shiling",
    'cv.title': "Rezyume (CV)",
    'cv.print': 'PDF qilib saqlash',
    'cv.summary': 'Qisqacha',
    'cv.experience': 'Ish tajribasi',
    'cv.projects': 'Asosiy loyihalar',
    'cv.awards': "Yutuqlar va dasturlar",
    'cv.skills': "Ko'nikmalar",
    'cv.education': "Ta'lim",
    'cv.languages': 'Tillar',
    'theme.toggle': "Mavzuni almashtirish",
    'status.production': 'Productionda',
    'status.dev': 'Ishlab chiqilmoqda',
    'status.research': 'Tadqiqot',
    'status.paused': "To'xtatilgan",
    'status.award': 'Mukofot',
    'status.prototype': 'Prototip',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useT(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui.en[key];
}

/** Build a localized path: ('/projects', 'uz') -> '/uz/projects' */
export function localize(path: string, lang: Lang) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Strip a locale prefix from a pathname: '/uz/projects' -> '/projects' */
export function stripLang(pathname: string) {
  const m = pathname.match(/^\/(uz)(\/|$)/);
  if (!m) return pathname || '/';
  const rest = pathname.slice(m[1].length + 1);
  return rest.startsWith('/') ? rest : `/${rest}`;
}

export const pick = (v: L, lang: Lang) => v[lang];
