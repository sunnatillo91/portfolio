import type { L } from '../i18n/ui';

// Sertifikatlar. Rasmlar: public/certificates/<slug>-<til>.webp (katta) va -sm.webp (kichik).
// Yangi sertifikat qo'shish: PDF'ning o'zbekcha va inglizcha sahifalarini rasm qilib shu papkaga qo'ying.
export interface Certificate {
  slug: string;
  title: L;
  issuer: string | L;
  kind: L;
  date?: L;
  id?: string;
  verify?: string;
}

export const certificates: Certificate[] = [
  {
    slug: 'merit',
    title: {
      en: 'Certificate of Merit: cost-effective localization projects at UzEraeCable',
      uz: "Faxriy yorliq: UzEraeCable'da mahalliylashtirish loyihalarining iqtisodiy samarasi uchun",
    },
    issuer: { en: 'Uzavtosanoat JSC (UzAuto)', uz: "O'zavtosanoat AJ (UzAuto)" },
    kind: { en: 'Award · notarized English translation', uz: 'Mukofot' },
    date: { en: '2020', uz: '2020-yil' },
  },
  {
    slug: 'data-science',
    title: { en: 'Data Science and Artificial Intelligence', uz: "Data Science va sun'iy intellekt" },
    issuer: 'Mohirdev',
    kind: { en: 'Bootcamp program', uz: 'Kasbga yo\'naltirilgan kurs (bootcamp)' },
    date: { en: 'July 2024', uz: '2024-yil iyul' },
    id: 'prac-688f957d',
    verify: 'https://mohirdev.uz/certificate/verify?id=prac-688f957d',
  },
  {
    slug: 'python',
    title: { en: 'Programming Fundamentals. Python', uz: 'Dasturlash asoslari. Python' },
    issuer: 'Mohirdev',
    kind: { en: 'Short course', uz: 'Qisqa kurs' },
    date: { en: '21 Nov 2026', uz: '2026-yil 21-noyabr' },
    id: 'prac-b0312394',
    verify: 'https://mohirdev.uz/certificate/verify?id=prac-b0312394',
  },
];

export const issuerName = (i: string | L, lang: 'en' | 'uz') => (typeof i === 'string' ? i : i[lang]);
