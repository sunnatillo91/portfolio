---
title: "Jev: matn emas, qaror chiqaradigan model"
description: "TypeSafe AI'ning Jev modeli LLM emas. Tipizatsiyalangan qaror modeli agent pipeline'larida nimani o'zgartirishi mumkinligi haqida ML muhandis qaydlari."
date: 2026-09-18
tags: ['llm', 'machine-learning', 'ai-agents']
linkedin: 'https://www.linkedin.com/feed/update/urn:li:share:7506767716096176128/'
---

Bu hafta AI hamjamiyatida eng ko'p muhokama qilingan mavzu — Jev.

ChatGPT'ni yaratishda ishtirok etgan Diogo Almeida (TypeSafe AI) 2 yillik stealth'dan keyin butunlay boshqacha turdagi model chiqardi. Jev — LLM emas, u matn generatsiya qilmaydi. U **"decision model"**: klassifikatsiya, routing, scoring kabi vazifalarga kalibrlangan ehtimollik bilan tipizatsiyalangan javob qaytaradi.

## Muhandis sifatida menga qiziq bo'lgan jihatlar

- **Autoregressiv (token-by-token) emas, parallel generatsiya** — shuning uchun 70–500 ms latency
- **$0.042 / 1M input token**, output bepul
- **Chiqish tip sxemasi bilan cheklangan.** Model matn to'qiy olmaydi, lekin noto'g'ri klassni tanlashi mumkin. Ya'ni tip xatosi imkonsiz, mazmun xatosi hali ham mumkin
- **Yangi trening usuli** — RLCD (RLHF/RLVR o'rniga)

## Qayerga mos keladi

Bu GPT/Claude'ni almashtirmaydi. Bu kod va LLM chaqiruvi orasidagi yangi qatlam: routing, intent detection, safety tagging kabi yuqori hajmli qarorlarni tez va arzon bajarish uchun.

Hozircha paper yo'q, benchmark va kalibrlash da'volari TypeSafe'ning o'zidan — shuning uchun ehtiyotkorlik bilan qarayman. Lekin agar raqamlar tasdiqlansa, agent pipeline'larni qurish usuli o'zgaradi.
