# Vaqtida

Uyqu, dori va suv — bitta odat platformasi. Eslatma odamga moslashadi, aksincha emas.

Interfeys uch tilda: **o'zbekcha** (asosiy), ruscha, inglizcha.

## Asosiy g'oya

Odatiy trekerlar ikkinchi kuni tashlab yuboriladi: ular bir marta kiritilgan
vaqtda jiringlayveradi, hayot esa allaqachon boshqa ritmda. Vaqtida qachon
dori **aslida** ichilganini va qachon **aslida** uxlanganini ko'radi, so'ng
rejani surishni taklif qiladi.

Shuning uchun birinchi kun bilan yettinchi kun bir xil ko'rinmaydi: birinchi
kuni bu oddiy ro'yxat, yettinchi kuniga to'plangan manzara va aniq taklif.

## Ekranlar

| Ekran | Nima qiladi |
|---|---|
| **Bugun** | Suv (bir bosishda +250 ml), dorilar ro'yxati, «Qabul qildim» |
| **Uyqu** | Haftalik grafik, 7–9 soat me'yori, seriya, dorisiz odatlar |
| **Hafta** | Dori qabuli setkasi va eslatmani surish taklifi |
| **Do'kon** | Rejimga amal qilgani uchun tangalar va ularni sarflash |
| **Statistika** | Manbali ochiq raqamlar + modellashtirilgan prognoz |
| **G'amxo'rlik** | Oila nazorati; shifokor maslahati (ishlab chiqilmoqda) |
| **Plus** | 7 kun bepul, keyin $9/oy yoki $90/yil |
| **Nega biz** | Yirik ilovalardan farqi |
| **Ma'lumotlar** | Nima saqlanadi va nima saqlanmaydi |

## Chegaralar — ataylab qo'yilgan

Bu jiddiy qismi, chunki mahsulot sog'liq sohasida.

**Tashxis qo'yilmaydi, davolash taklif qilinmaydi.** Ilova faqat ikki faktga
tayanadi: reja qachon va foydalanuvchi qachon belgiladi. Qolgani shifokorning
ishi. «Dorisiz odatlar» bo'limi — turmush tarzi bo'yicha keng tarqalgan
tavsiyalar, davolash usuli emas, va u hech qachon buyurilgan dorini bekor
qilishni taklif qilmaydi.

**Statistika o'ylab topilmaydi.** «Dunyoda uyqu holati» bo'limidagi har bir
raqamda manba ko'rsatilgan (CDC, AASM). Platforma foydalanuvchilarining
natijasini ko'rsatuvchi grafik — **model**, o'lchov emas, va sahifada shunday
deb yozilgan. Bizda hali foydalanuvchilar guruhi yo'q, shuning uchun uni
o'lchangan natija sifatida ko'rsatish soxta dalil bo'lardi.

**Shifokor xizmati hali yo'q.** «Birinchi qabul bepul» — rejalashtirilgan
imkoniyat va shunday belgilangan. Bizda shifokorlar tarmog'i yo'q ekan, uni
ishlaydigan xizmat sifatida taqdim etmaymiz.

**To'lov tizimi ulanmagan.** Reja tanlash faqat qaysi reja kerakligini eslab
qoladi. Hech qayerda karta ma'lumotlari so'ralmaydi.

## Ishga tushirish

```bash
npm install
cp .env.example .env    # MongoDB kirish ma'lumotlarini to'ldiring
npm run db:ping         # ulanishni tekshirish
npm run db:seed         # bir haftalik demo ma'lumot
```

Ikkita terminalda:

```bash
npm run server          # API :3000
npm run dev             # interfeys :5173
```

Vite `/api` ni backendga uzatadi, shuning uchun ishlab chiqish uchun alohida
CORS sozlash kerak emas.

## Texnik tuzilishi

- **Frontend** — React 19 + Vite, UI kutubxonalarsiz
- **Backend** — Express 5, MongoDB Atlas
- **Kolleksiyalar** — `medications`, `doses`, `sleepLogs`, `waterLogs`,
  `wallet`, `coinLedger`, `settings`, `billing`

Mahsulot qoidalari (uyqu me'yori, tanga iqtisodi, do'kon, narxlar) bitta
joyda — `server/rules.js`. Eslatmani surish taklifi `server/index.js` da
hisoblanadi: haftalik haqiqiy qabul vaqtining **medianasi** reja bilan
solishtiriladi; farq 25 daqiqadan katta va kamida uchta kuzatuv bo'lsa,
taklif chiqadi. O'rtacha emas, mediana — tundagi bitta kechikish butun
haftani buzmasligi uchun.

Demodan oldin `DEPLOY.md` ga qarang.
