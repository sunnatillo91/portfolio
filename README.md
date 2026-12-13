# Sunnatillo Khayrullaev — shaxsiy sayt

Astro'da qurilgan statik portfolio sayt (EN + UZ). Hosting Cloudflare'da, narxi **$0**.

## Lokal ishga tushirish

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # tayyor sayt dist/ papkasiga chiqadi
npm run preview    # build qilingan saytni ko'rish
```

## Kontentni qayerdan o'zgartirasiz

| Nima | Fayl |
|---|---|
| Email, GitHub, LinkedIn, Telegram | `src/site.config.ts` |
| Loyihalar (EN + UZ) | `src/data/projects.ts` |
| Tajriba, ko'nikmalar, yutuqlar, CV matni | `src/data/profile.ts` |
| Menyu va tugmalardagi matnlar | `src/i18n/ui.ts` |
| Maqolalar | `src/content/blog/en/*.md` va `src/content/blog/uz/*.md` |
| Ijtimoiy tarmoq rasmi (OG) | `public/og.png` (1200×630) |

**Yangi maqola:** `src/content/blog/en/` va `src/content/blog/uz/` ichida **bir xil nomli** `.md` fayl yarating (yuqorisiga `title`, `description`, `date` yoziladi). Tayyor bo'lmagan maqolaga `draft: true` qo'ysangiz, saytga chiqmaydi.

**Yangi loyiha:** `src/data/projects.ts` dagi ro'yxatga bitta obyekt qo'shasiz. `featured: true` bo'lsa, bosh sahifada ham chiqadi.

## Cloudflare'ga joylash (bir marta, ~10 daqiqa)

1. **GitHub:** yangi repo oching (masalan `portfolio`) va kodni yuklang:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/sunnatillo91/portfolio.git
   git push -u origin main
   ```
2. **Cloudflare:** [dash.cloudflare.com](https://dash.cloudflare.com) da bepul akkaunt oching.
3. **Workers & Pages → Create → Import a repository** bo'limida GitHub'ni ulang va repo'ni tanlang.
4. Sozlamalar:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Environment variable: `SITE_URL` = Cloudflare bergan manzil (hozirgi: `https://sunnatillo.sunnatillo19912006.workers.dev`)
5. **Deploy** tugmasini bosing. 1–2 daqiqada sayt ishlaydi.

Shundan keyin `main` branch'ga har bir `git push` saytni avtomatik yangilaydi. GitHub Actions yozish shart emas.

## Keyin o'z domeningizga o'tish

1. Domen sotib oling (Cloudflare Registrar'da tannarxida, `.com`/`.dev` taxminan $10–15/yil).
2. Cloudflare → Worker → **Settings → Domains & Routes → Add → Custom domain**.
3. `SITE_URL` o'zgaruvchisini yangi domenga almashtiring va qayta deploy qiling.

Kodni o'zgartirish shart emas.

## Email (o'z domeningiz bo'lganda)

Cloudflare **Email Routing** bepul: `hello@domeningiz` ga kelgan xatlar Gmail'ingizga yo'naltiriladi.
