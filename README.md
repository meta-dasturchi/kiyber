# KIYBER.UZ — Kompyuterlar internet-do'koni

HTML5 + CSS3 + JavaScript (ES6+) + Vercel Serverless Functions + Telegram Bot API.

- 240 ta mahsulot, 20 kategoriya
- Qidiruv (nom, brend, model, kategoriya), saralash, narx/brend/kategoriya filtri
- Savatcha: +/−, o'chirish, jami summa (LocalStorage'da saqlanadi)
- Batafsil mahsulot oynasi, buyurtma formasi
- Buyurtma → `/api/order` → Telegram bot (token faqat serverda)
- 3 til (O'zbek / English / Русский), tun/kun rejimi
- Ro'yxatdan o'tish / kirish (demo rejim, quyida izoh bor)
- 320px dan 1920px gacha moslashuvchan

---

## 1. Loyiha tuzilmasi

```
Kiyber/
├── index.html          # Sahifa tuzilmasi
├── style.css           # Asosiy dizayn (tun/kun ranglari)
├── responsive.css      # Mobil/planshet/monitor moslashuvi
├── app.js              # Asosiy logika: katalog, qidiruv, modallar, buyurtma, rasmlar
├── products.js         # 240 ta mahsulot (frontend va backend uchun bitta fayl)
├── translations.js     # Barcha tarjimalar (uz / en / ru)
├── cart.js             # Savatcha moduli
├── auth.js             # Ro'yxatdan o'tish / kirish (demo)
├── api/
│   └── order.js        # Vercel backend: buyurtmani tekshiradi va Telegramga yuboradi
├── assets/
│   ├── images/products # O'zingizning mahsulot rasmlaringiz uchun papka
│   ├── icons/          # favicon
│   └── logo/           # KIYBER logotipi
├── .env.example        # Namuna (haqiqiy token YO'Q)
├── .gitignore          # .env GitHub'ga chiqmaydi
├── package.json
└── README.md
```

Sozlamalar (telefon, email, Telegram/Instagram/Facebook havolalari) `app.js` faylining boshidagi `CONFIG` obyektida:

```js
const CONFIG = {
  phone: "+998 90 000 00 00",
  email: "info@kiyber.uz",
  telegram: "https://t.me/kiyber_uz",
  instagram: "https://instagram.com/kiyber.uz",
  facebook: "https://facebook.com/kiyber.uz",
  ...
};
```

Ularni o'zingizning haqiqiy manzillaringizga almashtiring.

---

## 2. Mahsulot rasmlari qanday ishlaydi

Har bir mahsulot rasmi **3 bosqichda** aniqlanadi:

1. **O'zingiz qo'ygan rasm** (eng ustun). Rasmni `assets/images/products/` ga qo'ying va `products.js` oxiridagi `LOCAL_IMAGES` ga yozing:
   ```js
   const LOCAL_IMAGES = {
     "k001": "assets/images/products/k001.jpg",
     "k131": "assets/images/products/rtx4090.webp"
   };
   ```
   Mahsulot ID raqamlari: `k001` … `k240` (tartib `products.js` dagi kabi; ID'ni brauzerda kartochka elementining `data-id` atributidan ham ko'rish mumkin).
2. **Haqiqiy surat — Wikimedia Commons.** Sayt ochilganda har bir mahsulot uchun uning nomi bo'yicha (masalan `"ROG Strix RTX 4090"`, `"ThinkPad X1 Carbon"`) Wikimedia Commons'dan surat qidiriladi. Surat faqat fayl nomida mahsulot modeli (raqamlari bilan) mos kelsa olinadi — noto'g'ri rasm qo'yilmasligi uchun. Topilgan surat brauzerda 30 kun keshlanadi. Mahsulot oynasida surat manbasiga havola ko'rsatiladi (litsenziya talabi).
3. **Chizilgan rasm (SVG).** Agar Commons'da mos surat bo'lmasa yoki internet bo'lmasa, shu mahsulot turi, brendi rangi va modeli bilan chizilgan rasm chiqadi. Shuning uchun saytda hech qachon "buzilgan rasm" ko'rinmaydi.

> Eslatma: Commons'da har bir model uchun surat bo'lavermaydi (ayniqsa sovutgichlar, korpuslar, RAM). 100% mahsulotda haqiqiy rasm bo'lishi uchun 1-usuldan foydalaning: rasmlarni ishlab chiqaruvchi yoki distribyutoringizdan olib (foydalanish huquqi bilan) `assets/images/products/` ga joylang.

Mahsulot qidiruv so'zini `products.js` dagi qatorning 6-elementi (`imageQuery`) orqali o'zgartirish mumkin.

---

## 3. Telegram bot yaratish

1. Telegram'da **@BotFather** ni oching → `/start` → `/newbot`.
2. Bot nomini kiriting (masalan `Kiyber Buyurtmalar`).
3. Username kiriting, oxiri `bot` bilan tugashi shart (masalan `kiyber_orders_bot`).
4. BotFather sizga **token** beradi, masalan:
   `7012345678:AAH3xY...`
   Bu — **BOT_TOKEN**. Uni hech kimga bermang va kodga yozmang.

## 4. CHAT_ID olish

**Variant A — buyurtmalar shaxsiy chatga kelsin:**
1. O'zingiz yaratgan botni oching va `/start` yuboring.
2. Brauzerda oching (TOKEN o'rniga tokeningiz):
   `https://api.telegram.org/botTOKEN/getUpdates`
3. Javobdagi `"chat":{"id":123456789, ...}` — shu raqam **CHAT_ID**.

**Variant B — buyurtmalar guruhga kelsin (tavsiya etiladi):**
1. Telegram'da guruh yarating va botni guruhga a'zo qilib qo'shing.
2. Guruhda biror xabar yozing (masalan `/start@kiyber_orders_bot`).
3. `https://api.telegram.org/botTOKEN/getUpdates` ni oching.
4. `"chat":{"id":-1001234567890, "type":"supergroup" ...}` — minus belgisi bilan birga shu raqam **CHAT_ID**.
   (Agar `getUpdates` bo'sh chiqsa: guruhga yana xabar yozing yoki BotFather'da `/setprivacy` → Disable qiling.)

---

## 5. GitHub'ga yuklash

**GitHub Desktop orqali (eng oson):**
1. https://github.com da akkaunt oching (bo'lsa — kiring).
2. GitHub Desktop → **File → Add local repository** → `Kiyber` papkasini tanlang → "create a repository" ni bosing.
3. Chap pastda commit xabarini yozing (masalan `Kiyber.uz birinchi versiya`) → **Commit to main**.
4. **Publish repository** → nom: `kiyber-uz` → Publish.

**Yoki terminal orqali:**
```bash
cd Kiyber
git init
git add .
git commit -m "Kiyber.uz birinchi versiya"
git branch -M main
git remote add origin https://github.com/USERNAME/kiyber-uz.git
git push -u origin main
```

`.env` fayl `.gitignore` da bo'lgani uchun GitHub'ga chiqmaydi. Tokenni hech qachon kodga yozmang.

---

## 6. Vercel'ga deploy qilish

1. https://vercel.com ga kiring → **Continue with GitHub**.
2. **Add New… → Project** → `kiyber-uz` repository'ni **Import** qiling.
3. Framework Preset: **Other** (build buyrug'i kerak emas, hamma maydonlarni bo'sh qoldiring).
4. **Environment Variables** bo'limini oching va ikkita o'zgaruvchi qo'shing:

   | Name        | Value                          |
   |-------------|--------------------------------|
   | `BOT_TOKEN` | BotFather bergan token         |
   | `CHAT_ID`   | 4-bo'limda olingan raqam       |

5. **Deploy** tugmasini bosing. 1 daqiqadan keyin sayt manzili chiqadi (`https://kiyber-uz.vercel.app`).

> Agar Environment Variables'ni deploydan **keyin** qo'shsangiz yoki o'zgartirsangiz: Vercel → Deployments → oxirgi deploy → **⋯ → Redeploy**. Aks holda yangi qiymatlar ishlamaydi.

Keyingi safar GitHub'ga yangi commit yuborsangiz, Vercel saytni avtomatik yangilaydi.

---

## 7. Test buyurtma

1. Saytni oching → mahsulotni **Savatchaga** qo'shing.
2. Savatcha → **Buyurtma berish** → formani to'ldiring → **Buyurtmani tasdiqlash**.
3. Telegram guruhingizga quyidagicha xabar keladi:
   ```
   🛒 YANGI BUYURTMA — KIYBER.UZ
   👤 Mijoz: Ism Familiya
   📞 Telefon: +998 90 123 45 67
   📍 Manzil: Viloyat, tuman, manzil
   📦 BUYURTMA MA'LUMOTLARI:
   1. Mahsulot nomi
      Soni: 2 dona
      Narxi: 5 000 000 so'm
   💰 Umumiy summa: ...
   🌐 Sayt: Kiyber.uz
   ```
4. Saytda "Buyurtmangiz muvaffaqiyatli qabul qilindi!" chiqadi. Telegramga yuborilmasa — muvaffaqiyat xabari **chiqmaydi**, xato sababi ko'rsatiladi.

**Xatolarni tekshirish:** Vercel → Project → **Logs** (yoki Functions). Ko'p uchraydigan sabablar:
- `CONFIG` — BOT_TOKEN/CHAT_ID qo'shilmagan yoki Redeploy qilinmagan.
- `TELEGRAM` — token noto'g'ri, bot guruhga qo'shilmagan yoki CHAT_ID noto'g'ri (guruh ID minus bilan boshlanadi).
- `RATE_LIMIT` — bitta IP'dan 10 daqiqada 5 tadan ko'p buyurtma.

Sayt kompyuterda `index.html` ni ikki marta bosib ochilsa, katalog, savatcha, til, tema ishlaydi, lekin buyurtma yuborilmaydi (backend faqat Vercel'da ishlaydi). Mahalliy to'liq test uchun: `npm i -g vercel`, `.env.example` ni `.env` qilib nusxalang, to'ldiring va `vercel dev` ni ishga tushiring.

---

## 8. Xavfsizlik

- Token faqat `process.env.BOT_TOKEN` orqali serverda o'qiladi, frontendda yo'q.
- `api/order.js` faqat **POST** qabul qiladi, JSON hajmini cheklaydi, boshqa saytlardan kelgan so'rovlarni rad etadi.
- Narx va summa **serverda** `products.js` asosida qayta hisoblanadi — brauzerdan kelgan narx ishlatilmaydi. Miqdor ombordagi sondan oshsa, rad etiladi.
- Rate limiting (IP bo'yicha), honeypot (botlarga qarshi yashirin maydon), takroriy yuborishdan himoya (bir xil buyurtma ID va 2 daqiqa ichidagi bir xil buyurtma qayta yuborilmaydi).
- Foydalanuvchi matnlari Telegram HTML uchun xavfsizlanadi (`<`, `>`, `&`).
- Rate limiting xotirasi har bir serverless nusxada alohida — kichik do'kon uchun yetarli. Kuchliroq himoya kerak bo'lsa, Upstash Redis ulang.

### Ro'yxatdan o'tish haqida (muhim)
Hozir ro'yxatdan o'tish **DEMO rejimda** ishlaydi va saytda shunday deb yozilgan: hisob faqat foydalanuvchi brauzerida saqlanadi, parol ochiq holda emas, tasodifiy "salt" bilan SHA-256 xesh ko'rinishida saqlanadi. Bu haqiqiy server autentifikatsiyasi emas. Haqiqiy hisoblar (boshqa qurilmadan kirish, parolni tiklash) uchun Supabase Auth yoki Firebase Auth kabi xizmatni ulash kerak.

---

## 9. Yakuniy tekshiruv ro'yxati

- [x] 240 ta mahsulot (20 kategoriya × 12)
- [x] Har bir mahsulotga o'z rasmi (o'zingizniki → Commons surati → chizilgan rasm)
- [x] Navbar, hamburger menyu, sticky header
- [x] Qidiruv + takliflar, kategoriyalar, filtrlar, 5 xil saralash
- [x] Savatcha: +/−, 1 dan kam bo'lmaydi, 1 da "−" bosilsa o'chirishni so'raydi, jami summa
- [x] Ro'yxatdan o'tish/kirish validatsiyasi (demo rejim aniq ko'rsatilgan)
- [x] 3 til (LocalStorage'da saqlanadi), tun/kun rejimi (LocalStorage'da saqlanadi)
- [x] Buyurtma formasi → Vercel API → Telegram
- [x] 320 / 375 / 390 / 430 / 768 / 1024 / 1440 / 1920 px — gorizontal scroll yo'q
