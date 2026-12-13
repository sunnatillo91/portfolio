---
title: "Bu sayt qanday qilib $0 ga ishlaydi"
description: "Statik HTML uchun Astro, kod uchun GitHub, hosting uchun Cloudflare. main'ga push qilasiz, sayt bir-ikki daqiqada yangilanadi."
date: 2026-12-13
tags: ['astro', 'cloudflare', 'devops']
---

Portfolio sayt oyiga bir necha marta o'zgaradi. Unga PHP, ma'lumotlar bazasi yoki yil bo'yi ishlab turadigan server kerak emas. Shuning uchun bu sayt oddiy statik HTML, hostingi esa bepul.

## Texnologiyalar

| Qism | Vosita | Narxi |
|---|---|---|
| Sayt generatori | [Astro](https://astro.build) | $0 |
| Kod | GitHub | $0 |
| Hosting va CDN | Cloudflare Workers (static assets) | $0 |
| Deploy | Cloudflare'ning GitHub integratsiyasi | $0 |

## O'zgarish saytga qanday chiqadi

```bash
# loyiha qo'shasiz yoki maqola yozasiz
git add .
git commit -m "Yangi loyiha qo'shildi"
git push origin main
# Cloudflare ~2 daqiqada build qilib, saytga chiqaradi
```

Cloudflare `main` branch'ni kuzatib turadi, `npm run build` ni ishga tushiradi va `dist/` papkasini o'z tarmog'iga joylaydi.

## Nega Astro

- U **standart holatda umuman JavaScript yubormaydi**. Yuklanadigan narsa deyarli yo'qligi uchun sahifalar tez ochiladi.
- Maqolalar repo ichidagi Markdown fayllar, kod bloklari avtomatik ranglanadi.
- Kontent tiplangan data fayllarda turadi: yangi loyiha qo'shish uchun shablon emas, bitta obyektni tahrirlaysiz.

## Keyingi qadam

Bu yerga jonli model demolari juda mos keladi: Hugging Face Spaces'dagi Gradio ilovasini hostingga tegmasdan loyiha sahifasiga joylash mumkin.
