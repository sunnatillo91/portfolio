---
title: 'Kuniga 30–50 PR. Kod yozmasdan.'
description: "Kun Chen'ning agentik muhandislik tizimidan saboqlar va SuhbatScore.uz'da nimani o'zgartirganimiz."
date: 2026-10-30
tags: ['agentic-engineering', 'ai-agents', 'claude-code', 'suhbatscore']
linkedin: 'https://www.linkedin.com/feed/update/urn:li:share:7521804223349620736/'
---

Meta, Microsoft va Atlassian'da L8 Principal Engineer bo'lgan Kun Chen bugun kod yozmaydi va diff'larni qatorma-qator o'qimaydi. U bir vaqtda 20–30 ta AI agentni boshqaradi. Uning o'z aytishicha, natija kuniga 30–50 PR.

Uning videolari va maqolalarini o'rgandim. Eng muhim g'oya bitta:

> 🧭 **Inson vaqti vazifaning boshi va oxirida bo'lishi kerak.** Boshida aniq reja. Oxirida qaror. O'rtadagi implementatsiya, test, review va tuzatishni agentlar mustaqil bajaradi. O'rta qism qancha uzoq avtonom ketsa, siz shuncha ko'p vazifani parallel boshlaysiz.

**Diff o'qish esa tor joy.** AI kodni sizdan tezroq yozadi. Har o'zgarishni o'zingiz ko'rsangiz, butun jamoa tezligi sizning review tezligingizga qadalib qoladi. Shuning uchun Kun o'zini engineering menejer deb biladi: u har PR'ni o'qimaydi, jarayon va sifat darvozasini quradi.

## Uning tizimidan menga eng foydali bo'lgan 5 narsa

1. **Global memory fayl kichik bo'lsin.** Uning `CLAUDE.md` fayli atigi 27 qator, chunki u har so'rovda token yeydi. Kamdan-kam kerak bo'ladigan bilim alohida skill'larga ko'chiriladi.
2. **Agent xato qilsa, o'zingiz tuzatmang.** Unga xatoni tushuntiring va saboqni memory faylga yozdiring. Shunda u keyingi safar o'zi to'g'ri qiladi.
3. **Review yangi kontekstda.** Kodni uni yozmagan agent ko'rib chiqadi. Biznes ma'nosidagi qarorlar insonga qaytariladi.
4. **Bug fix bugni takrorlashdan boshlanadi.** Aks holda agent yo'q muammoni tuzatadi. Unit testlar yashil bo'lsa ham mahsulot buzuq bo'lishi mumkin. Isbot: screenshot, video yoki log.
5. **"Ish qimmat" degan baholashga ishonmang.** Model ishni insoniy "hafta" bilan o'lchaydi va arzon, mo'rt variantni tanlaydi. Aslida u bir necha daqiqada yozadi.

Kun'ning maqolasiga ko'ra, uning validatsiya pipeline'idan o'tgan o'zgarishlarning 68% ida bug topilgan. Bu uning o'z da'vosi, lekin xulosa aniq: agent "tayyor" degani hali tayyor degani emas.

## SuhbatScore.uz'da nimani o'zgartirdik

SuhbatScore'da biz call-center qo'ng'iroqlarini AI bilan baholaymiz. Bu ishda xato qimmatga tushadi: maosh, billing, mijozning CRM ma'lumotlari. Shuning uchun Kunning g'oyalarini o'z workflow'imizga moslab joriy qildik:

- UI qarorlari avval HTML maket bo'lib chiziladi, kod esa variant tanlangandan keyin yoziladi;
- bug tuzatishdan oldin e2e yoki test bilan takrorlanadi;
- implementatsiyadan oldin bir nechta ixtisoslashgan agent rejani tanqidiy ko'rib chiqadi.

Bitta muhim cheklov ham bor. Pul yoki tashqi tizimga yozadigan kodda "past xavf, diff o'qilmaydi" qoidasini qo'llamaymiz. Xavf darajasini agentning o'zi emas, kod qaysi qismga tegishiga qarab belgilaymiz.

Men SuhbatScore'da buni har kuni ko'raman: kodni agentlar yozadi, men esa yo'nalishni belgilayman va sifat uchun javob beraman. Dasturchi kapitanga aylanadi, agentlar esa uning ekipaji.

*Siz AI agentlar bilan qanday ishlayapsiz? Diff'larni hali ham o'zingiz o'qiysizmi?* Manbalar va batafsil qo'llanma asl postning izohlarida.
