import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "free-fire-olmos-narxi-110-341-572";

/**
 * Free Fire olmos narxi: 110, 341 va 572 olmos necha so‘m turadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-14): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Free Fire o‘yinchisi yoki ota-ona 110, 341 yoki 572 olmos paketi uchun kartadan qancha so‘m yechilishini bilmoqchi va «free fire olmos narxi», «110 almaz necha som», «572 olmos narxi» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-14):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Bugun 341 olmos uchun kartangizdan @Gempayuz_bot’da 310+31 paketini tanlaganda to‘lovdan oldin chiqqan yakuniy so‘m summasi yechilishi kerak. Free Fire olmos narxi o‘zgarishi mumkin, shuning uchun aniq raqamni to‘lash paytida botdan oling. 110 va 572 olmos ham shunday tekshiriladi. Quyida paketlar jadvali, narxni ko‘rish qadamlari va 100 olmos hisobi berilgan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#free-fire-olmos-narxi-110", label: "Free Fire olmos narxi: 110, 341 va 572 olmosli paketlar jadvali" },
          { href: "#bugun-341-olmosga-kartadan-qancha", label: "Bugun 341 olmosga kartadan qancha yechilishini qayerda ko‘rasiz?" },
          { href: "#nega-paket-310-deb-yozilgan", label: "Nega paket 310 deb yozilgan, balansga esa 341 olmos tushadi?" },
          { href: "#100-olmos-narxini-qanday-hisoblab", label: "100 olmos narxini qanday hisoblab, paketlarni solishtirasiz?" },
          { href: "#bitta-341-olmosmi-yoki-bir", label: "Bitta 341 olmosmi yoki bir nechta 110 olmosli paket?" },
          { href: "#kartadan-yechilgan-summa-kutilganidan-farq", label: "Kartadan yechilgan summa kutilganidan farq qilsa, nimani tekshirasiz?" },
          { href: "#nega-kechagi-narx-yoki-dost", label: "Nega kechagi narx yoki do‘st yuborgan skrinshot bugun to‘g‘ri kelmasligi mumkin?" },
          { href: "#weekly-va-monthly-membership-narxini", label: "Weekly va Monthly Membership narxini 341 olmos bilan solishtirsa bo‘ladimi?" },
          { href: "#tolashdan-oldin-nimani-tekshirish-kerak", label: "To‘lashdan oldin nimani tekshirish kerak va olmos tushmasa nima bo‘ladi?" },
        ]}
      />
      <h2 id="free-fire-olmos-narxi-110">Free Fire olmos narxi: 110, 341 va 572 olmosli paketlar jadvali</h2>
      <p>GemPay’da paket nomi ikki sondan iborat: asosiy olmos va bonus. Balansga ularning yig‘indisi tushadi.</p>
      <CompareTable
        headers={["Paket", "Asosiy olmos", "Bonus", "Jami olmos", "Yakuniy narx, so‘mda"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>, "botda ko‘rsatiladi"],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>, "botda ko‘rsatiladi"],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>, "botda ko‘rsatiladi"],
          ["1 060+106", "1 060", "106", <span key="r3c3"><b>1 166</b></span>, "botda ko‘rsatiladi"],
          ["2 180+218", "2 180", "218", <span key="r4c3"><b>2 398</b></span>, "botda ko‘rsatiladi"],
          ["5 600+560", "5 600", "560", <span key="r5c3"><b>6 160</b></span>, "botda ko‘rsatiladi"],
        ]}
      />
      <Notice label={"Muhim"}>2026-12-14 holatiga so‘mdagi narxlar bu maqola uchun tasdiqlanmagan, shu sabab jadvalga raqam qo‘yilmadi. Amaldagi paketlar ro‘yxati va narx botda: to‘lashdan oldin o‘sha yerda tekshiring.</Notice>
      <p>Jadvaldagi bonuslar faqat GemPay paketlariga tegishli. Boshqa do‘kon yoki mintaqada paketlar ham, bonus ham boshqacha bo‘lishi mumkin. Buni Garena’ning hamma uchun umumiy qoidasi deb tushunmang. O‘yinning rasmiy sayti — <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">ff.garena.com</a>.</p>
      <h2 id="bugun-341-olmosga-kartadan-qancha">Bugun 341 olmosga kartadan qancha yechilishini qayerda ko‘rasiz?</h2>
      <p>Summani bilish uchun to‘lash shart emas. Bot nikni va narxni oldindan ko‘rsatadi, pulni esa siz tasdiqlaganingizdan keyin to‘laysiz.</p>
      <Steps>
        <Step title={"Xarid sahifasini oching"}><a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">GemPay’ning Free Fire sahifasi</a> yoki <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Starstg.uz menyusidagi «Free Fire Olmos» havolasi ham shu sahifaga olib boradi.</Step>
        <Step title={"Player ID’ni kiriting"}>bu 9–11 raqamdan iborat UID. Uni qo‘lda termasdan, o‘yindagi profildan nusxalab olgan ma’qul. Server tanlash maydoni yo‘q.</Step>
        <Step title={"Nikni solishtiring"}>bot nikni bepul ko‘rsatadi. U o‘yindagi nik bilan bir xil bo‘lmasa, shu joyda to‘xtang va ID’ni qayta tekshiring.</Step>
        <Step title={"310+31 paketini tanlang"}>jami 341 olmos beradigan paket shu.</Step>
        <Step title={"Yakuniy so‘m summasini o‘qing"}>«bugun qancha yechiladi?» degan savolning javobi shu raqam. Uni yozib qo‘ying.</Step>
        <Step title={"To‘lov usulini tanlang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi.</Step>
        <Step title={"To‘lov oynasidagi summani solishtiring"}>u botdagi yakuniy summaga teng bo‘lsa, to‘lovni tasdiqlang.</Step>
      </Steps>
      <p>To‘lovdan keyin olmos odatda taxminan 2 daqiqada tushadi. O‘yin akkauntining paroli yoki kirish kodi bu jarayonda so‘ralmaydi.</p>
      <p>110 yoki 572 olmos uchun ham tartib o‘sha: faqat 4-qadamda 100+10 yoki 520+52 paketini tanlaysiz.</p>
      <p>Joriy summani hozir bilmoqchi bo‘lsangiz: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Free Fire olmos paketlari va narxlarini ko‘rish</a>.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="nega-paket-310-deb-yozilgan">Nega paket 310 deb yozilgan, balansga esa 341 olmos tushadi?</h2>
      <p>Birinchi son — asosiy olmos, ikkinchisi — ustiga qo‘shiladigan bonus. 310+31 yozuvi «310 ta olmos, yana 31 ta bonus» degani, natija 341 ta.</p>
      <p>Ko‘p o‘yinchi qidiruvga «110 almaz necha so‘m» yoki «100 olmos narxi» deb yozadi. GemPay ro‘yxatida ikkala savol ham bitta paketga olib boradi: 100+10. Alohida «100 talik» va «110 talik» paketlarni izlash shart emas.</p>
      <p>Chalkashlik ikki joydagi taklif solishtirilganda boshlanadi. Biri paketni «310 olmos», boshqasi «341 olmos» deb yozgan bo‘lishi mumkin. Bu bir xil miqdor bo‘lishi ham, bo‘lmasligi ham mumkin. Avval aniqlang: 310 soniga bonus kirganmi yoki u alohida qo‘shiladimi? Narxni shundan keyin taqqoslang.</p>
      <h2 id="100-olmos-narxini-qanday-hisoblab">100 olmos narxini qanday hisoblab, paketlarni solishtirasiz?</h2>
      <p>Paketlarning hajmi har xil, shuning uchun ularni umumiy summa bilan emas, 100 olmosga tushadigan narx bilan solishtirish qulay:</p>
      <p><b>yakuniy so‘m ÷ jami olmos × 100</b></p>
      <p>Quyidagi summalar shartli. Ular narx emas, faqat hisob yo‘lini ko‘rsatish uchun olingan.</p>
      <CompareTable
        headers={["Jami olmos", "Shartli summa (narx emas)", "Hisob", "100 olmosga"]}
        rows={[
          ["110", "12 100 so‘m", "12 100 ÷ 110 × 100", "11 000 so‘m"],
          ["341", "34 100 so‘m", "34 100 ÷ 341 × 100", "10 000 so‘m"],
          ["572", "60 060 so‘m", "60 060 ÷ 572 × 100", "10 500 so‘m"],
        ]}
      />
      <p>Shartli summalar o‘rniga botda ko‘ringan raqamlarni qo‘ying. Qaysi paketda natija kichik chiqsa, o‘shanda 100 ta olmos arzonroq tushadi.</p>
      <p>Misolda ataylab o‘rtadagi paket arzonroq qilib olindi: katta paket har doim foydaliroq deb oldindan aytib bo‘lmaydi. Birinchi jadvaldagi paketlarning hammasida bonus asosiy olmosning 10 foiziga teng. Demak, farqni bonus emas, so‘mdagi narx belgilaydi.</p>
      <p>Ko‘p uchraydigan xato — summani faqat asosiy olmosga bo‘lish. Shartli 34 100 so‘mni 341 ga emas, 310 ga bo‘lsangiz, 100 olmosga 11 000 so‘m chiqadi. Aslida esa bu 10 000 so‘m. Ikki taklifni solishtirganda ikkalasida ham jami olmosga bo‘ling.</p>
      <h2 id="bitta-341-olmosmi-yoki-bir">Bitta 341 olmosmi yoki bir nechta 110 olmosli paket?</h2>
      <p>Avval olmos sonini solishtiring:</p>
      <ul>
        <li>3 ta 110 olmosli paket — 330 olmos, bitta 341 dan 11 ta kam;</li>
        <li>5 ta 110 olmosli paket — 550 olmos, bitta 572 dan 22 ta kam;</li>
        <li>341 + 110 — 451 olmos;</li>
        <li>341 + 341 — 682 olmos.</li>
      </ul>
      <p>Keyin so‘mni qo‘shing. Botdagi 110 olmos narxini 3 ga ko‘paytiring va 341 olmos narxi yoniga yozing. Yuqoridagi shartli summalar bilan 3 × 12 100 = 36 300 so‘m, bitta 341 esa 34 100 so‘m bo‘ladi. Bunday holatda uchta kichik paket 2 200 so‘m qimmat tushadi va 11 ta kam olmos beradi. Haqiqiy farqni faqat botdagi narxlar ko‘rsatadi.</p>
      <p>Paketni kerakli miqdordan kelib chiqib tanlash ham mumkin:</p>
      <ul>
        <li>o‘yinda olmoqchi bo‘lgan buyumning olmosdagi narxini ko‘ring;</li>
        <li>undan balansingizdagi olmosni ayiring;</li>
        <li>qolgan songa yetadigan eng kichik paketni tanlang.</li>
      </ul>
      <p>Shartli misol: buyum 400 olmos turadi, hisobingizda 80 ta bor. Yana 320 ta kerak. 310+31 paketi yetadi, chunki balansga bonus bilan 341 ta tushadi. Hisobda 421 olmos bo‘ladi va xariddan keyin 21 tasi qoladi. Uchta 110 olmosli paket (330) ham yetadi, lekin undan keyin 10 ta olmos qoladi.</p>
      <p>Aksincha, qo‘lingizda aniq summa bo‘lsa va unga nima sig‘ishini bilmoqchi bo‘lsangiz, <Link href="/blog/50-ming-somga-free-fire-olmos">50 ming so‘mga qancha Free Fire olmosi chiqishi</Link> haqidagi hisobdan boshlang.</p>
      <h2 id="kartadan-yechilgan-summa-kutilganidan-farq">Kartadan yechilgan summa kutilganidan farq qilsa, nimani tekshirasiz?</h2>
      <p>Farqni to‘lovni tasdiqlashdan oldin payqash osonroq. Botdagi yakuniy summa va bank yoki to‘lov ilovasi oynasidagi summani yonma-yon qo‘ying. Ular teng bo‘lmasa, tasdiqlamang va sababini aniqlang. To‘lov ilovasi yoki bank qo‘shimcha haq olish-olmasligi bu maqolada tasdiqlanmagan, shuning uchun oxirgi oynadagi jami summaga qarang.</p>
      <p>Pul yechilib bo‘lgan bo‘lsa, quyidagilarni tartib bilan tekshiring:</p>
      <ul>
        <li><b>Paket.</b> 310+31 o‘rniga 520+52 tanlanmaganmi?</li>
        <li><b>Buyurtmalar soni.</b> Bir xil buyurtma ikki marta to‘lanmaganmi?</li>
        <li><b>Karta tarixi.</b> Bank ilovasi yoki SMS xabarida aynan qaysi summa va vaqt ko‘rsatilgan?</li>
        <li><b>Solishtirilgan narx.</b> Bugungi summani eski skrinshotdagi raqam bilan taqqoslamayapsizmi?</li>
      </ul>
      <p>Sabab topilmasa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami, botda ko‘ringan summa va kartadan yechilgan summani yozing. Kartaning to‘liq raqami yoki SMS kodini yubormang.</p>
      <p>Free Fire buyurtmasida Payme, Paynet, Visa va Mastercard qabul qilinmaydi. Kimdir shu usullar uchun alohida havola yuborsa, to‘lamang. Karta ma’lumotini himoya qilish qoidalari <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link> maqolasida.</p>
      <h2 id="nega-kechagi-narx-yoki-dost">Nega kechagi narx yoki do‘st yuborgan skrinshot bugun to‘g‘ri kelmasligi mumkin?</h2>
      <p>So‘mdagi narx ham, paketlar ro‘yxati ham o‘zgarishi mumkin. Skrinshot faqat olingan paytdagi holatni ko‘rsatadi, bugungi to‘lovga asos bo‘lmaydi.</p>
      <p>Ikki narxni solishtirganda uch shart bajarilsin:</p>
      <ul>
        <li><b>sana</b> — ikkala narx ham bugun ko‘rilgan;</li>
        <li><b>jami olmos</b> — bonus ikkalasida ham hisobga olingan;</li>
        <li><b>yakuniy so‘m</b> — to‘lov oynasidagi oxirgi summa olingan.</li>
      </ul>
      <p>O‘yin ichidagi do‘kon narxi alohida. U do‘kon oynasida ko‘rinadi va botdagi summa bilan bir xil bo‘lishi shart emas.</p>
      <Notice label={"Muhim"}>Juda past narx va’da qilib parol, SMS kod yoki Google, Facebook kirish ma’lumotini so‘ragan odamga pul ham, kod ham bermang. Olmos yuborish uchun Player ID yetarli. GemPay — mustaqil xizmat, Garena nomidan ish yuritmaydi.</Notice>
      <h2 id="weekly-va-monthly-membership-narxini">Weekly va Monthly Membership narxini 341 olmos bilan solishtirsa bo‘ladimi?</h2>
      <p>To‘g‘ridan-to‘g‘ri solishtirish noto‘g‘ri natija beradi, chunki olmos har xil tartibda keladi. 341 olmosli paket balansga birdaniga tushadi. Weekly va Monthly Membership esa olmosni kunlar davomida beradi va uni o‘yinda har kuni qo‘lda olish kerak.</p>
      <CompareTable
        headers={["Savol", "341 olmosli paket", "Weekly yoki Monthly Membership"]}
        rows={[
          ["Olmos qachon keladi?", "birdaniga", "kunlar davomida"],
          ["Har kuni o‘yinga kirish kerakmi?", "yo‘q", "ha, olmos qo‘lda olinadi"],
          ["O‘zi uzayadimi?", "yo‘q, bir martalik xarid", "yo‘q, avtomatik uzaytirilmaydi"],
          ["Narx qayerda?", "botda", "botda"],
        ]}
      />
      <p>Olmos bugungi xarid uchun kerak bo‘lsa, paket mos. Har kuni kirib olishga tayyor bo‘lsangiz, Membership’ni alohida hisoblang: beriladigan jami olmosni shartlaridan aniqlab, yuqoridagi formulaga qo‘ying. Ayrim kunlarni o‘tkazib yuborishingiz mumkinligini ham o‘ylang.</p>
      <p>Weekly va Monthly bir vaqtda faol bo‘lishi mumkin. Botdagi Elite Pass (o‘yinda Booyah Pass) ham alohida mahsulot, uning narxini olmos paketi narxi bilan aralashtirmang.</p>
      <h2 id="tolashdan-oldin-nimani-tekshirish-kerak">To‘lashdan oldin nimani tekshirish kerak va olmos tushmasa nima bo‘ladi?</h2>
      <p>Tasdiqlashdan oldin besh narsaga qarang:</p>
      <ul>
        <li>UID to‘liq va xatosiz kiritilgan;</li>
        <li>botdagi nik o‘yindagi nik bilan bir xil;</li>
        <li>paketning jami olmosi sizga kerakli miqdor;</li>
        <li>yakuniy so‘m summasi to‘lov oynasidagi bilan teng;</li>
        <li>akkaunt global versiyada. Vetnam, Tailand va Indoneziya hisoblari qo‘llab-quvvatlanmaydi.</li>
      </ul>
      <p>Ota-onalarga bir maslahat: farzandingizdan faqat UID’ni so‘rang, bot ko‘rsatgan nikni u bilan tasdiqlang va to‘lovni o‘zingiz qiling. Shunda karta ma’lumoti va bank kodi o‘zingizda qoladi.</p>
      <p>Olmos ko‘rinmasa, avval buyurtma holatini va kiritilgan UID’ni tekshiring. Keyin buyurtma raqami bilan yordamga yozing. Muammo hal bo‘lmaguncha ikkinchi marta to‘lamang. Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan olmos esa qaytarilmaydi. Batafsil tartib GemPay’ning <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">olmos kelmadi yoki ID topilmadi</a> qo‘llanmasida.</p>
      <p>Xarid jarayonining o‘zi haqida <Link href="/blog/free-fire-olmos-sotib-olish">Free Fire olmos sotib olish</Link> maqolasida o‘qing. Boshqa o‘yinlar uchun <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasi bor.</p>
      <p>110, 341 yoki 572 olmosning bugungi narxi <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>’da: UID’ni kiriting, paketni tanlang va summa mos kelsa, to‘lovni tasdiqlang.</p>
    </>
  );
}

const faqUz = [
  { question: "Bugun 341 olmosga kartamdan qancha yechiladi?", answer: "@Gempayuz_bot’da 310+31 paketi yonida chiqqan yakuniy summa yechilishi kerak. Narx o‘zgarishi mumkin, shuning uchun 2026-12-14 holatiga bu yerda aniq raqam yozilmagan: uni to‘lashdan oldin botda ko‘ring." },
  { question: "110 almaz necha so‘m turadi?", answer: "Bu 100+10 paketi, uning joriy narxi botdagi ro‘yxatda ko‘rinadi. Ko‘ringan summani 110 ga bo‘lib, 100 ga ko‘paytirsangiz, 100 olmos necha so‘mga tushishini bilasiz." },
  { question: "572 olmos narxi qancha va unga bonus kiradimi?", answer: "Ha, 572 soniga bonus kirgan: 520 asosiy va 52 bonus olmos. Bonus uchun alohida buyurtma ochilmaydi, so‘mdagi narx esa botda paket tanlanganda ko‘rinadi." },
  { question: "Faqat 100 ta olmos olsam bo‘ladimi yoki 110 ta tushadimi?", answer: "GemPay’dagi 100 talik paket 10 ta bonus bilan keladi, shuning uchun hisobga 110 ta tushadi. Boshqa do‘konda bonus boshqacha bo‘lishi mumkin." },
  { question: "Narxni ko‘rish uchun oldindan to‘lash kerakmi?", answer: "Yo‘q. Nikni tekshirish bepul, paket narxi ham to‘lovdan oldin ko‘rinadi. Summa ma’qul bo‘lmasa, to‘lamasdan chiqib ketaverasiz." },
  { question: "Free Fire olmosiga Payme yoki Paynet orqali to‘lasa bo‘ladimi?", answer: "Yo‘q, Free Fire uchun bu ikki usul ishlamaydi. UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning." },
  { question: "Free Fire MAX uchun olmosni alohida olish kerakmi?", answer: "Kerak emas. Free Fire va Free Fire MAX’da UID ham, olmos balansi ham umumiy, shu sabab bitta xarid ikkalasida ko‘rinadi." },
  { question: "1 166 yoki 2 398 olmosli paketlar ham bormi?", answer: "GemPay sahifasidagi ro‘yxatda 1 060+106, 2 180+218 va 5 600+560 paketlari ham bor. Ayni paytda qaysilari mavjudligini botdan tekshiring." },
  { question: "Do‘stim yoki farzandimning akkauntiga olmos olish uchun nima kerak?", answer: "Faqat uning Player ID’si, ya’ni UID kerak. Bot ko‘rsatgan nikni egasidan so‘rab tasdiqlang. Parol yoki SMS kodini so‘ramang." },
  { question: "Noto‘g‘ri paket olsam, tushgan olmosni qaytarib bo‘ladimi?", answer: "Yo‘q, o‘yin hisobiga tushgan olmos qaytarilmaydi. Shuning uchun paket, nik va summani tasdiqlashdan oldin yana bir bor o‘qib chiqing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Сегодня за 341 алмаз с карты должна списаться та итоговая сумма в сумах, которую @Gempayuz_bot показал перед оплатой пакета 310+31. Цена алмазов Free Fire может меняться, поэтому точную цифру смотрите в боте в момент покупки. С пакетами на 110 и 572 алмаза то же самое. Ниже — таблица пакетов, шаги для проверки цены и расчёт за 100 алмазов.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#free-fire-olmos-narxi-110", label: "Цена алмазов Free Fire: таблица пакетов на 110, 341 и 572 алмаза" },
          { href: "#bugun-341-olmosga-kartadan-qancha", label: "Где посмотреть, сколько сегодня спишут с карты за 341 алмаз?" },
          { href: "#nega-paket-310-deb-yozilgan", label: "Почему в названии пакета 310, а на баланс приходит 341 алмаз?" },
          { href: "#100-olmos-narxini-qanday-hisoblab", label: "Как посчитать цену 100 алмазов и сравнить пакеты?" },
          { href: "#bitta-341-olmosmi-yoki-bir", label: "Что взять: один пакет на 341 алмаз или несколько по 110?" },
          { href: "#kartadan-yechilgan-summa-kutilganidan-farq", label: "Что проверить, если с карты списали не ту сумму?" },
          { href: "#nega-kechagi-narx-yoki-dost", label: "Почему вчерашняя цена или скриншот от друга сегодня могут не подойти?" },
          { href: "#weekly-va-monthly-membership-narxini", label: "Можно ли сравнить цену Weekly и Monthly Membership с 341 алмазом?" },
          { href: "#tolashdan-oldin-nimani-tekshirish-kerak", label: "Что проверить перед оплатой и что делать, если алмазы не пришли?" },
        ]}
      />
      <h2 id="free-fire-olmos-narxi-110">Цена алмазов Free Fire: таблица пакетов на 110, 341 и 572 алмаза</h2>
      <p>В GemPay название пакета состоит из двух чисел: основные алмазы и бонус. На баланс приходит их сумма.</p>
      <CompareTable
        headers={["Пакет", "Основные алмазы", "Бонус", "Всего алмазов", "Итоговая цена в сумах"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>, "показана в боте"],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>, "показана в боте"],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>, "показана в боте"],
          ["1 060+106", "1 060", "106", <span key="r3c3"><b>1 166</b></span>, "показана в боте"],
          ["2 180+218", "2 180", "218", <span key="r4c3"><b>2 398</b></span>, "показана в боте"],
          ["5 600+560", "5 600", "560", <span key="r5c3"><b>6 160</b></span>, "показана в боте"],
        ]}
      />
      <Notice label={"Важно"}>По состоянию на 2026-12-14 цены в сумах для этой статьи не подтверждены, поэтому цифр в таблице нет. Действующий список пакетов и цены — в боте: проверьте их там перед оплатой.</Notice>
      <p>Бонусы из таблицы относятся только к пакетам GemPay. В другом магазине или регионе и пакеты, и бонусы могут отличаться. Не считайте это общим правилом Garena для всех. Официальный сайт игры — <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">ff.garena.com</a>.</p>
      <h2 id="bugun-341-olmosga-kartadan-qancha">Где посмотреть, сколько сегодня спишут с карты за 341 алмаз?</h2>
      <p>Чтобы узнать сумму, платить не нужно. Бот заранее показывает ник и цену, а деньги вы переводите только после подтверждения.</p>
      <Steps>
        <Step title={"Откройте страницу покупки"}><a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">страницу Free Fire в GemPay</a> или <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Ссылка «Free Fire Olmos» в меню Starstg.uz ведёт туда же.</Step>
        <Step title={"Введите Player ID"}>это UID из 9–11 цифр. Лучше скопировать его из профиля в игре, а не набирать вручную. Поля для выбора сервера нет.</Step>
        <Step title={"Сверьте ник"}>бот показывает его бесплатно. Если он не совпадает с ником в игре, остановитесь и перепроверьте ID.</Step>
        <Step title={"Выберите пакет 310+31"}>именно он даёт 341 алмаз.</Step>
        <Step title={"Посмотрите итоговую сумму в сумах"}>это и есть ответ на вопрос «сколько сегодня спишут?». Запишите её.</Step>
        <Step title={"Выберите способ оплаты"}>UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay.</Step>
        <Step title={"Сверьте сумму в окне оплаты"}>если она равна итоговой сумме в боте, подтверждайте платёж.</Step>
      </Steps>
      <p>После оплаты алмазы обычно приходят примерно за 2 минуты. Пароль или код для входа в игровой аккаунт при этом не запрашивают.</p>
      <p>Для 110 или 572 алмазов порядок тот же: только на шаге 4 выберите пакет 100+10 или 520+52.</p>
      <p>Хотите узнать текущую сумму прямо сейчас — <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">посмотрите пакеты алмазов Free Fire и цены</a>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="nega-paket-310-deb-yozilgan">Почему в названии пакета 310, а на баланс приходит 341 алмаз?</h2>
      <p>Первое число — основные алмазы, второе — бонус, который добавляется сверху. Запись 310+31 означает «310 алмазов и ещё 31 бонусный», всего 341.</p>
      <p>Многие игроки ищут «110 алмазов Фри Фаер сколько сумов» или «цена 100 алмазов». В списке GemPay оба запроса ведут к одному пакету — 100+10. Искать отдельно пакет «на 100» и пакет «на 110» не нужно.</p>
      <p>Путаница начинается, когда сравнивают предложения из двух мест. В одном пакет назван «310 алмазов», в другом — «341 алмаз». Количество может оказаться одинаковым, а может и нет. Сначала выясните, входит ли бонус в число 310 или добавляется отдельно. Только потом сравнивайте цены.</p>
      <h2 id="100-olmos-narxini-qanday-hisoblab">Как посчитать цену 100 алмазов и сравнить пакеты?</h2>
      <p>Пакеты разного размера удобнее сравнивать не по общей сумме, а по цене за 100 алмазов:</p>
      <p><b>итоговая сумма в сумах ÷ всего алмазов × 100</b></p>
      <p>Суммы ниже условные. Это не цены, они нужны только для того, чтобы показать ход расчёта.</p>
      <CompareTable
        headers={["Всего алмазов", "Условная сумма (не цена)", "Расчёт", "За 100 алмазов"]}
        rows={[
          ["110", "12 100 сумов", "12 100 ÷ 110 × 100", "11 000 сумов"],
          ["341", "34 100 сумов", "34 100 ÷ 341 × 100", "10 000 сумов"],
          ["572", "60 060 сумов", "60 060 ÷ 572 × 100", "10 500 сумов"],
        ]}
      />
      <p>Подставьте вместо условных сумм цифры из бота. Где результат меньше, там 100 алмазов обходятся дешевле.</p>
      <p>Средний пакет в примере намеренно сделан самым дешёвым: заранее сказать, что большой пакет всегда выгоднее, нельзя. Во всех пакетах из первой таблицы бонус равен 10% от основных алмазов. Значит, разницу создаёт не бонус, а цена в сумах.</p>
      <p>Частая ошибка — делить сумму только на основные алмазы. Если условные 34 100 сумов разделить на 310, а не на 341, получится 11 000 сумов за 100 алмазов. На самом деле — 10 000. Сравнивая два предложения, в обоих случаях делите на общее количество алмазов.</p>
      <h2 id="bitta-341-olmosmi-yoki-bir">Что взять: один пакет на 341 алмаз или несколько по 110?</h2>
      <p>Сначала сравните количество алмазов:</p>
      <ul>
        <li>3 пакета по 110 — 330 алмазов, на 11 меньше, чем в одном пакете на 341;</li>
        <li>5 пакетов по 110 — 550 алмазов, на 22 меньше, чем в одном пакете на 572;</li>
        <li>341 + 110 — 451 алмаз;</li>
        <li>341 + 341 — 682 алмаза.</li>
      </ul>
      <p>Теперь добавьте сумы. Умножьте цену 110 алмазов из бота на 3 и запишите рядом с ценой 341 алмаза. С условными суммами из таблицы выше выходит 3 × 12 100 = 36 300 сумов против 34 100 за один пакет на 341. В таком случае три маленьких пакета обойдутся на 2 200 сумов дороже и дадут на 11 алмазов меньше. Реальную разницу покажут только цены в боте.</p>
      <p>Можно выбирать пакет и от нужного количества:</p>
      <ul>
        <li>посмотрите в игре цену предмета в алмазах;</li>
        <li>вычтите алмазы, которые уже есть на балансе;</li>
        <li>возьмите самый маленький пакет, которого хватит на остаток.</li>
      </ul>
      <p>Условный пример: предмет стоит 400 алмазов, на счёте есть 80. Не хватает 320. Пакета 310+31 достаточно, потому что вместе с бонусом на баланс придёт 341. На счёте станет 421 алмаз, после покупки останется 21. Трёх пакетов по 110 (330 алмазов) тоже хватит, но останется 10.</p>
      <p>Если же у вас на руках конкретная сумма и вы хотите понять, что на неё можно взять, начните с расчёта, <Link href="/blog/50-ming-somga-free-fire-olmos">сколько алмазов Free Fire выйдет на 50 тысяч сумов</Link>.</p>
      <h2 id="kartadan-yechilgan-summa-kutilganidan-farq">Что проверить, если с карты списали не ту сумму?</h2>
      <p>Разницу легче заметить до подтверждения платежа. Сравните итоговую сумму в боте с суммой в окне банка или платёжного приложения. Если они не равны, не подтверждайте оплату и выясните причину. Берёт ли платёжное приложение или банк дополнительную комиссию, в этой статье не подтверждено, поэтому ориентируйтесь на общую сумму в последнем окне.</p>
      <p>Если деньги уже списаны, проверьте по порядку:</p>
      <ul>
        <li><b>Пакет.</b> Не выбран ли 520+52 вместо 310+31?</li>
        <li><b>Количество заказов.</b> Не оплачен ли один и тот же заказ дважды?</li>
        <li><b>История карты.</b> Какие именно сумма и время указаны в приложении банка или SMS?</li>
        <li><b>С чем сравниваете.</b> Не сверяете ли вы сегодняшнюю сумму с цифрой на старом скриншоте?</li>
      </ul>
      <p>Если причина не нашлась, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>: укажите номер заказа, сумму из бота и сумму, списанную с карты. Полный номер карты и код из SMS не отправляйте.</p>
      <p>Для заказов Free Fire не принимаются Payme, Paynet, Visa и Mastercard. Если кто-то присылает отдельную ссылку для оплаты этими способами, не платите. Как защитить данные карты, рассказано в статье <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">о безопасности карты при онлайн-оплате</Link>.</p>
      <h2 id="nega-kechagi-narx-yoki-dost">Почему вчерашняя цена или скриншот от друга сегодня могут не подойти?</h2>
      <p>Меняться может и цена в сумах, и список пакетов. Скриншот показывает только то, что было в момент съёмки, и для сегодняшней оплаты не годится.</p>
      <p>Сравнивая две цены, проверьте три условия:</p>
      <ul>
        <li><b>дата</b> — обе цены вы посмотрели сегодня;</li>
        <li><b>всего алмазов</b> — бонус учтён в обоих случаях;</li>
        <li><b>итог в сумах</b> — взята последняя сумма из окна оплаты.</li>
      </ul>
      <p>Цена в магазине внутри игры — отдельная. Она видна в окне магазина и не обязана совпадать с суммой в боте.</p>
      <Notice label={"Важно"}>Если кто-то обещает очень низкую цену и просит пароль, код из SMS или данные для входа в Google либо Facebook, не отдавайте ни деньги, ни код. Чтобы отправить алмазы, достаточно Player ID. GemPay — независимый сервис и не действует от имени Garena.</Notice>
      <h2 id="weekly-va-monthly-membership-narxini">Можно ли сравнить цену Weekly и Monthly Membership с 341 алмазом?</h2>
      <p>Прямое сравнение даст неверный результат, потому что алмазы приходят по-разному. Пакет на 341 алмаз зачисляется на баланс сразу. Weekly и Monthly Membership выдают алмазы по дням, и забирать их в игре нужно каждый день вручную.</p>
      <CompareTable
        headers={["Вопрос", "Пакет на 341 алмаз", "Weekly или Monthly Membership"]}
        rows={[
          ["Когда приходят алмазы?", "сразу все", "по частям, по дням"],
          ["Нужно ли заходить в игру каждый день?", "нет", "да, алмазы забирают вручную"],
          ["Продлевается ли само?", "нет, это разовая покупка", "нет, автопродления нет"],
          ["Где смотреть цену?", "в боте", "в боте"],
        ]}
      />
      <p>Если алмазы нужны для покупки сегодня, подойдёт пакет. Если готовы заходить каждый день, посчитайте Membership отдельно: узнайте из условий, сколько алмазов он даёт всего, и подставьте это число в формулу выше. Учтите и то, что какие-то дни вы можете пропустить.</p>
      <p>Weekly и Monthly могут действовать одновременно. Elite Pass в боте (в игре — Booyah Pass) — тоже отдельный товар, не путайте его цену с ценой пакета алмазов.</p>
      <h2 id="tolashdan-oldin-nimani-tekshirish-kerak">Что проверить перед оплатой и что делать, если алмазы не пришли?</h2>
      <p>Перед подтверждением проверьте пять пунктов:</p>
      <ul>
        <li>UID введён полностью и без ошибок;</li>
        <li>ник в боте совпадает с ником в игре;</li>
        <li>общее количество алмазов в пакете — то, что вам нужно;</li>
        <li>итоговая сумма в сумах равна сумме в окне оплаты;</li>
        <li>аккаунт — глобальной версии. Аккаунты Вьетнама, Таиланда и Индонезии не поддерживаются.</li>
      </ul>
      <p>Совет родителям: попросите у ребёнка только UID, уточните у него ник, который показал бот, и оплатите сами. Так данные карты и код банка останутся у вас.</p>
      <p>Если алмазов не видно, сначала проверьте статус заказа и введённый UID. Затем напишите в поддержку и укажите номер заказа. Пока вопрос не решён, второй раз не платите. Если заказ не выполнен, деньги возвращают полностью в течение 3 рабочих дней. Алмазы, которые уже зачислены на счёт, возврату не подлежат. Подробный порядок — в инструкции GemPay <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">«алмазы не пришли или ID не найден»</a>.</p>
      <p>О самом процессе покупки читайте в статье <Link href="/blog/free-fire-olmos-sotib-olish">как купить алмазы Free Fire</Link>. Для других игр есть материал <Link href="/blog/oyin-hisobini-toldirish">о пополнении игрового счёта</Link>.</p>
      <p>Сегодняшняя цена 110, 341 или 572 алмазов — в <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>: введите UID, выберите пакет и, если сумма устраивает, подтвердите оплату.</p>
    </>
  );
}

const faqRu = [
  { question: "Сколько сегодня спишут с моей карты за 341 алмаз?", answer: "Должна списаться итоговая сумма, которую @Gempayuz_bot показывает для пакета 310+31. Цена может меняться, поэтому точной цифры на 2026-12-14 здесь нет: посмотрите её в боте перед оплатой." },
  { question: "Сколько сумов стоят 110 алмазов Free Fire?", answer: "Это пакет 100+10, его текущая цена видна в списке бота. Разделите её на 110 и умножьте на 100 — узнаете, во сколько обходятся 100 алмазов." },
  { question: "Какая цена у 572 алмазов и входит ли туда бонус?", answer: "Да, бонус уже входит в число 572: это 520 основных и 52 бонусных алмаза. Отдельный заказ на бонус не нужен, а цена в сумах появится в боте при выборе пакета." },
  { question: "Можно купить ровно 100 алмазов или придёт 110?", answer: "Пакет на 100 алмазов в GemPay идёт с бонусом 10, поэтому на счёт придёт 110. В другом магазине бонус может быть другим." },
  { question: "Нужно ли платить заранее, чтобы увидеть цену?", answer: "Нет. Проверка ника бесплатная, и цена пакета тоже видна до оплаты. Если сумма не устроит, просто закройте бот, ничего не оплачивая." },
  { question: "Можно ли оплатить алмазы Free Fire через Payme или Paynet?", answer: "Нет, для Free Fire эти два способа не работают. Используйте UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay." },
  { question: "Нужно ли покупать алмазы для Free Fire MAX отдельно?", answer: "Не нужно. UID и баланс алмазов у Free Fire и Free Fire MAX общие, поэтому одна покупка видна в обеих играх." },
  { question: "Есть ли пакеты на 1 166 или 2 398 алмазов?", answer: "В списке на странице GemPay есть и пакеты 1 060+106, 2 180+218 и 5 600+560. Какие из них доступны сейчас, проверьте в боте." },
  { question: "Что нужно, чтобы купить алмазы на аккаунт друга или ребёнка?", answer: "Только его Player ID, то есть UID. Ник, который показал бот, уточните у владельца аккаунта. Пароль и код из SMS не спрашивайте." },
  { question: "Можно ли вернуть алмазы, если я выбрал не тот пакет?", answer: "Нет, зачисленные на игровой счёт алмазы не возвращаются. Поэтому перед подтверждением ещё раз прочитайте пакет, ник и сумму." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If you buy 341 diamonds today, your card should be charged the final so’m total that @Gempayuz_bot shows before payment when you pick the 310+31 pack. The Free Fire diamond price can change, so take the exact figure from the bot when you pay. The same goes for 110 and 572 diamonds. Below are the packs, the steps and the price-per-100 formula.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#free-fire-olmos-narxi-110", label: "Free Fire diamond prices: 110, 341 and 572 diamond packs in one table" },
          { href: "#bugun-341-olmosga-kartadan-qancha", label: "Where can you see how much your card will be charged for 341 diamonds today?" },
          { href: "#nega-paket-310-deb-yozilgan", label: "Why does the pack say 310 when you receive 341 diamonds?" },
          { href: "#100-olmos-narxini-qanday-hisoblab", label: "How do you work out the price per 100 diamonds and compare packs?" },
          { href: "#bitta-341-olmosmi-yoki-bir", label: "One 341-diamond pack or several 110-diamond packs?" },
          { href: "#kartadan-yechilgan-summa-kutilganidan-farq", label: "What should you check if your card was charged a different amount?" },
          { href: "#nega-kechagi-narx-yoki-dost", label: "Why might yesterday’s price or a friend’s screenshot be wrong today?" },
          { href: "#weekly-va-monthly-membership-narxini", label: "Can you compare Weekly and Monthly Membership prices with 341 diamonds?" },
          { href: "#tolashdan-oldin-nimani-tekshirish-kerak", label: "What should you check before paying, and what if the diamonds don’t arrive?" },
        ]}
      />
      <h2 id="free-fire-olmos-narxi-110">Free Fire diamond prices: 110, 341 and 572 diamond packs in one table</h2>
      <p>GemPay names each pack with two numbers: the base diamonds and the bonus. What lands in your balance is the sum of the two.</p>
      <CompareTable
        headers={["Pack", "Base diamonds", "Bonus", "Total diamonds", "Final price in so’m"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>, "shown in the bot"],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>, "shown in the bot"],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>, "shown in the bot"],
          ["1 060+106", "1 060", "106", <span key="r3c3"><b>1 166</b></span>, "shown in the bot"],
          ["2 180+218", "2 180", "218", <span key="r4c3"><b>2 398</b></span>, "shown in the bot"],
          ["5 600+560", "5 600", "560", <span key="r5c3"><b>6 160</b></span>, "shown in the bot"],
        ]}
      />
      <Notice label={"Important"}>As of 2026-12-14, the so’m prices have not been confirmed for this article, so the table leaves them out. The current pack list and prices are in the bot: check them there before you pay.</Notice>
      <p>The bonuses in this table apply to GemPay packs only. Another store or region may have different packs and different bonuses, so don’t read this as a universal Garena rule. The game’s official website is <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">ff.garena.com</a>.</p>
      <h2 id="bugun-341-olmosga-kartadan-qancha">Where can you see how much your card will be charged for 341 diamonds today?</h2>
      <p>You don’t have to pay to find out. The bot shows the nickname and the price first, and you pay only after you confirm.</p>
      <Steps>
        <Step title={"Open the purchase page"}>go to <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">GemPay’s Free Fire page</a> or <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. The “Free Fire Olmos” link in the Starstg.uz menu leads to the same page.</Step>
        <Step title={"Enter your Player ID"}>this is your UID, 9–11 digits long. Copying it from your in-game profile is safer than typing it. There is no server field.</Step>
        <Step title={"Compare the nickname"}>the bot shows it free of charge. If it doesn’t match the one in the game, stop there and check the ID again.</Step>
        <Step title={"Choose the 310+31 pack"}>this is the one that gives 341 diamonds in total.</Step>
        <Step title={"Read the final so’m total"}>this number is the answer to “how much will I be charged today?” Write it down.</Step>
        <Step title={"Pick a payment method"}>UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance.</Step>
        <Step title={"Compare the amount in the payment window"}>if it equals the final total in the bot, confirm the payment.</Step>
      </Steps>
      <p>After payment, the diamonds usually arrive in about 2 minutes. You are never asked for your game account password or a login code along the way.</p>
      <p>For 110 or 572 diamonds, the steps are the same: at step 4, choose 100+10 or 520+52 instead.</p>
      <p>To check the current total now, <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">see Free Fire diamond packs and prices</a>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="nega-paket-310-deb-yozilgan">Why does the pack say 310 when you receive 341 diamonds?</h2>
      <p>The first number is the base amount and the second is the bonus added on top. So 310+31 means “310 diamonds plus 31 bonus diamonds”, which makes 341.</p>
      <p>Some players search for the price of 110 diamonds, others for the price of 100. On GemPay’s list, both questions lead to the same pack: 100+10. There’s no need to look for a separate “100 pack” and “110 pack”.</p>
      <p>The confusion starts when you compare offers from two places. One seller may write “310 diamonds” and another “341 diamonds”. That could be the same amount, or it could not. First find out whether the bonus is already included in the 310 or added separately. Only then compare the prices.</p>
      <h2 id="100-olmos-narxini-qanday-hisoblab">How do you work out the price per 100 diamonds and compare packs?</h2>
      <p>Packs come in different sizes, so the cost per 100 diamonds is a more useful comparison than the total:</p>
      <p><b>final so’m total ÷ total diamonds × 100</b></p>
      <p>The amounts below are made up. They are not prices and only show how the calculation works.</p>
      <CompareTable
        headers={["Total diamonds", "Example amount (not a price)", "Calculation", "Per 100 diamonds"]}
        rows={[
          ["110", "12 100 so’m", "12 100 ÷ 110 × 100", "11 000 so’m"],
          ["341", "34 100 so’m", "34 100 ÷ 341 × 100", "10 000 so’m"],
          ["572", "60 060 so’m", "60 060 ÷ 572 × 100", "10 500 so’m"],
        ]}
      />
      <p>Replace the example amounts with the numbers you see in the bot. The pack with the lowest result gives you the cheapest 100 diamonds.</p>
      <p>The middle pack is the cheapest here on purpose: you can’t assume in advance that a bigger pack is always better value. In every pack in the first table, the bonus equals 10 percent of the base diamonds. So it’s the so’m price that makes the difference, not the bonus.</p>
      <p>A common mistake is dividing by the base diamonds only. Divide the example 34 100 so’m by 310 instead of 341 and you get 11 000 so’m per 100 diamonds, when the real figure is 10 000 so’m. When you compare two offers, divide by the total diamonds in both.</p>
      <h2 id="bitta-341-olmosmi-yoki-bir">One 341-diamond pack or several 110-diamond packs?</h2>
      <p>Compare the number of diamonds first:</p>
      <ul>
        <li>three 110 packs give 330 diamonds, 11 fewer than one 341 pack;</li>
        <li>five 110 packs give 550 diamonds, 22 fewer than one 572 pack;</li>
        <li>341 + 110 gives 451 diamonds;</li>
        <li>341 + 341 gives 682 diamonds.</li>
      </ul>
      <p>Then bring in the price. Multiply the bot’s price for 110 diamonds by 3 and put it next to the price for 341. With the example amounts above, 3 × 12 100 = 36 300 so’m, while a single 341 pack is 34 100 so’m. In that case, three small packs cost 2 200 so’m more and give you 11 fewer diamonds. Only the prices in the bot will show you the real difference.</p>
      <p>You can also start from the amount you need:</p>
      <ul>
        <li>check the diamond price of the item you want in the game;</li>
        <li>subtract the diamonds you already have;</li>
        <li>choose the smallest pack that covers the rest.</li>
      </ul>
      <p>Here’s a made-up example. An item costs 400 diamonds and you have 80, so you need 320 more. The 310+31 pack is enough, because 341 diamonds arrive with the bonus. Your balance becomes 421, and 21 are left after the purchase. Three 110 packs (330) would also be enough, but then only 10 diamonds would be left over.</p>
      <p>If you’re working the other way round, from a fixed budget, start with the calculation of <Link href="/blog/50-ming-somga-free-fire-olmos">how many Free Fire diamonds 50 000 so’m buys</Link>.</p>
      <h2 id="kartadan-yechilgan-summa-kutilganidan-farq">What should you check if your card was charged a different amount?</h2>
      <p>It’s easier to spot a difference before you confirm. Put the final total in the bot next to the amount in your bank or payment app. If they don’t match, don’t confirm until you know why. This article hasn’t confirmed whether your bank or payment app adds a fee of its own, so go by the total on the last screen.</p>
      <p>If the money has already been taken, check these in order:</p>
      <ul>
        <li><b>The pack.</b> Did you select 520+52 instead of 310+31?</li>
        <li><b>The number of orders.</b> Did you pay for the same order twice?</li>
        <li><b>Your card history.</b> What exact amount and time does your banking app or SMS alert show?</li>
        <li><b>The price you’re comparing with.</b> Are you checking today’s total against an old screenshot?</li>
      </ul>
      <p>If you can’t find the reason, write to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number, the total shown in the bot and the amount charged to your card. Don’t send your full card number or any SMS code.</p>
      <p>Payme, Paynet, Visa and Mastercard are not accepted for Free Fire orders. If someone sends you a separate link for one of those methods, don’t pay. For more on protecting your card details, read our guide to <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety in online payments</Link>.</p>
      <h2 id="nega-kechagi-narx-yoki-dost">Why might yesterday’s price or a friend’s screenshot be wrong today?</h2>
      <p>Both the so’m price and the list of packs can change. A screenshot only shows how things stood when it was taken, so you can’t rely on it for today’s payment.</p>
      <p>For a fair comparison of two prices, make sure of three things:</p>
      <ul>
        <li><b>Date</b> — you looked at both prices today;</li>
        <li><b>Total diamonds</b> — the bonus is counted in both;</li>
        <li><b>Final so’m total</b> — you’re using the last amount shown in the payment window.</li>
      </ul>
      <p>The price in the in-game store is separate. You’ll see it in the store window, and it doesn’t have to match the total in the bot.</p>
      <Notice label={"Important"}>If someone promises a very low price and asks for your password, an SMS code or your Google or Facebook login, don’t give them money or codes. A Player ID is enough to send diamonds. GemPay is an independent service and does not act on behalf of Garena.</Notice>
      <h2 id="weekly-va-monthly-membership-narxini">Can you compare Weekly and Monthly Membership prices with 341 diamonds?</h2>
      <p>A direct comparison is misleading, because the diamonds arrive in different ways. A 341-diamond pack lands in your balance all at once. Weekly and Monthly Membership give out diamonds over a number of days, and you have to claim them by hand in the game each day.</p>
      <CompareTable
        headers={["Question", "341-diamond pack", "Weekly or Monthly Membership"]}
        rows={[
          ["When do the diamonds arrive?", "all at once", "over a number of days"],
          ["Do you need to log in every day?", "no", "yes, you claim the diamonds manually"],
          ["Does it renew itself?", "no, it’s a one-time purchase", "no, there is no automatic renewal"],
          ["Where is the price?", "in the bot", "in the bot"],
        ]}
      />
      <p>If you need diamonds for something you’re buying today, the pack is the better fit. If you’re happy to log in every day, work out the Membership separately: find the total diamonds in its terms and put that number into the formula above. Allow for the days you might miss, too.</p>
      <p>Weekly and Monthly can be active at the same time. The Elite Pass in the bot (called Booyah Pass in the game) is also a separate product, so don’t mix up its price with the price of a diamond pack.</p>
      <h2 id="tolashdan-oldin-nimani-tekshirish-kerak">What should you check before paying, and what if the diamonds don’t arrive?</h2>
      <p>Look at five things before you confirm:</p>
      <ul>
        <li>the UID is complete and has no typos;</li>
        <li>the nickname in the bot matches the one in the game;</li>
        <li>the pack’s total is the number of diamonds you need;</li>
        <li>the final so’m total equals the amount in the payment window;</li>
        <li>the account is on the global version. Vietnam, Thailand and Indonesia accounts are not supported.</li>
      </ul>
      <p>A tip for parents: ask your child only for the UID, confirm with them the nickname the bot shows, and make the payment yourself. That way your card details and bank codes stay with you.</p>
      <p>If the diamonds don’t show up, check the order status and the UID you entered first. Then contact support with your order number. Don’t pay a second time until the issue is resolved. If the order isn’t fulfilled, the money is refunded in full within 3 business days. Diamonds that have already reached an account are non-refundable. GemPay’s guide to <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">missing diamonds and the “ID not found” error</a> has the full procedure.</p>
      <p>For the purchase process itself, read <Link href="/blog/oyin-hisobini-toldirish#freefire_global">the Free Fire top-up guide</Link>. For other titles, see our guide to <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <p>Today’s price for 110, 341 or 572 diamonds is in <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>: enter your UID, choose a pack and confirm the payment if the total suits you.</p>
    </>
  );
}

const faqEn = [
  { question: "How much will my card be charged for 341 diamonds today?", answer: "You should be charged the final total shown next to the 310+31 pack in @Gempayuz_bot. Prices can change, so no exact figure is given here as of 2026-12-14: check it in the bot before you pay." },
  { question: "How much do 110 Free Fire diamonds cost in so’m?", answer: "That’s the 100+10 pack, and its current price is on the list in the bot. Divide the total you see by 110 and multiply by 100 to find out what 100 diamonds cost you." },
  { question: "What is the price of 572 diamonds, and does that include the bonus?", answer: "Yes, the bonus is already in the 572: 520 base diamonds plus 52 extra. You don’t place a separate order for the bonus, and the so’m price appears when you select the pack in the bot." },
  { question: "Can I buy exactly 100 diamonds, or will I get 110?", answer: "GemPay’s 100 pack comes with 10 bonus diamonds, so 110 reach your account. Other stores may offer a different bonus." },
  { question: "Do I have to pay first to see the price?", answer: "No. Checking the nickname costs nothing, and the pack price is visible before payment. If the total doesn’t suit you, just leave without paying." },
  { question: "Can I pay for Free Fire diamonds with Payme or Paynet?", answer: "No, neither method works for Free Fire. Use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance instead." },
  { question: "Do I need to buy diamonds separately for Free Fire MAX?", answer: "No. Free Fire and Free Fire MAX share the same UID and diamond balance, so a single purchase shows up in both." },
  { question: "Are there bigger packs, such as 1 166 or 2 398 diamonds?", answer: "The list on GemPay’s page also includes 1 060+106, 2 180+218 and 5 600+560. Check the bot to see which ones are available right now." },
  { question: "What do I need to buy diamonds for a friend’s or my child’s account?", answer: "Only their Player ID, also called the UID. Ask the account owner to confirm the nickname the bot shows, and don’t ask for their password or an SMS code." },
  { question: "Can I return the diamonds if I bought the wrong pack?", answer: "No, diamonds can’t be returned once they’ve been credited to a game account. Read through the pack, nickname and total one more time before you confirm." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  keywords: ["free fire olmos narxi","110 almaz necha som","572 olmos narxi","341 olmos necha so‘m","free fire almaz narxi","100 olmos narxi free fire","free fire olmos paketlari","ff almaz narxi uzcard humo","цена алмазов free fire в сумах","сколько стоит 110 алмазов фри фаер","341 алмаз free fire цена","купить алмазы фри фаер узбекистан"],
  howToSteps: [
    { name: "Xarid sahifasini oching", text: "GemPay’ning Free Fire sahifasi yoki @Gempayuz_bot. Starstg.uz menyusidagi «Free Fire Olmos» havolasi ham shu sahifaga olib boradi." },
    { name: "Player ID’ni kiriting", text: "bu 9–11 raqamdan iborat UID. Uni qo‘lda termasdan, o‘yindagi profildan nusxalab olgan ma’qul. Server tanlash maydoni yo‘q." },
    { name: "Nikni solishtiring", text: "bot nikni bepul ko‘rsatadi. U o‘yindagi nik bilan bir xil bo‘lmasa, shu joyda to‘xtang va ID’ni qayta tekshiring." },
    { name: "310+31 paketini tanlang", text: "jami 341 olmos beradigan paket shu." },
    { name: "Yakuniy so‘m summasini o‘qing", text: "«bugun qancha yechiladi?» degan savolning javobi shu raqam. Uni yozib qo‘ying." },
    { name: "To‘lov usulini tanlang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi." },
    { name: "To‘lov oynasidagi summani solishtiring", text: "u botdagi yakuniy summaga teng bo‘lsa, to‘lovni tasdiqlang." },
  ],
  locales: {
    uz: {
      title: "Free Fire olmos narxi: 110, 341 va 572 olmos necha so‘m turadi?",
      excerpt: "110, 341 va 572 olmosning so‘mdagi joriy narxi @Gempayuz_bot’da to‘lovdan oldin chiqadi. Maqolada bonusli paketlar jadvali, 100 olmos narxi formulasi va yechilgan summani tekshirish tartibi bor.",
      metaTitle: "Free Fire olmos narxi: 110, 341",
      metaDescription: "110, 341 va 572 olmosning so‘mdagi joriy narxi @Gempayuz_bot’da to‘lovdan oldin chiqadi. Maqolada bonusli paketlar jadvali, 100 olmos narxi formulasi va…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Цена алмазов Free Fire: сколько сумов стоят 110, 341 и 572 алмаза?",
      excerpt: "Актуальную цену 110, 341 и 572 алмазов Free Fire в сумах @Gempayuz_bot показывает до оплаты. В статье — таблица пакетов с бонусами, формула цены за 100 алмазов и проверка списанной суммы.",
      metaTitle: "Цена алмазов Free Fire: сколько сумов стоят 110, 341",
      metaDescription: "Актуальную цену 110, 341 и 572 алмазов Free Fire в сумах @Gempayuz_bot показывает до оплаты. В статье — таблица пакетов с бонусами, формула цены за 100…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Free Fire diamond price: how much are 110, 341 and 572 diamonds in so’m?",
      excerpt: "See the current so’m price of 110, 341 and 572 Free Fire diamonds in @Gempayuz_bot before you pay. Includes a bonus pack table, a price-per-100 formula and steps for checking the amount charged.",
      metaTitle: "Free Fire diamond price: how much are 110, 341",
      metaDescription: "See the current so’m price of 110, 341 and 572 Free Fire diamonds in @Gempayuz_bot before you pay.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
