import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "oyiga-qancha-telegram-stars-kerak-byudjet";

/**
 * Oyiga qancha Telegram Stars kerak: obuna, reaksiya va sovg‘a uchun byudjet
 *
 * Avtoblogyoz yasagan maqola (2026-12-07): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Stars’dan muntazam foydalanadigan O‘zbekistondagi Telegram foydalanuvchisi obuna, reaksiya, sovg‘a va o‘yinlarga oyiga qancha Stars hamda so‘m kerakligini «oyiga qancha telegram stars kerak» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-07):
 *   https://core.telegram.org/api/stars
 *   https://core.telegram.org/api/subscriptions
 *   https://telegram.org/blog/superchannels-star-reactions-subscriptions
 *   https://core.telegram.org/api/gifts
 *   https://core.telegram.org/bots/payments-stars
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Hamma uchun to‘g‘ri keladigan bitta raqam yo‘q. Oylik ehtiyojingiz uch qismdan iborat: pullik obunalar yig‘indisi, reaksiya, sovg‘a va bot xaridlari uchun o‘zingiz qo‘ygan limit hamda kichik zaxira. Stars sonini topgach, uni tanlagan to‘lov usulingizdagi bir dona narxiga ko‘paytirasiz. Shunda so‘mdagi byudjet chiqadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#oyiga-qancha-stars-kerakligini-qanday", label: "Oyiga qancha Stars kerakligini qanday hisoblaysiz?" },
          { href: "#stars-qaysi-xarajatlarga-ketadi-va", label: "Stars qaysi xarajatlarga ketadi va qaysi biri har oy takrorlanadi?" },
          { href: "#obunalar-oylik-byudjetni-qanday-belgilaydi", label: "Obunalar oylik byudjetni qanday belgilaydi?" },
          { href: "#reaksiya-va-sovgalarga-qancha-ajratish", label: "Reaksiya va sovg‘alarga qancha ajratish kerak?" },
          { href: "#bot-mini-ilova-va-oyinlarga", label: "Bot, mini ilova va o‘yinlarga Stars qanday sarflanadi?" },
          { href: "#uch-xil-foydalanuvchi-uchun-oylik", label: "Uch xil foydalanuvchi uchun oylik reja qanday ko‘rinadi?" },
          { href: "#kerakli-stars-somda-qancha-turadi", label: "Kerakli Stars so‘mda qancha turadi?" },
          { href: "#oylik-starsni-somda-qanday-toldirasiz", label: "Oylik Stars’ni so‘mda qanday to‘ldirasiz?" },
          { href: "#stars-xarajatini-nazoratda-qanday-ushlaysiz", label: "Stars xarajatini nazoratda qanday ushlaysiz?" },
        ]}
      />
      <h2 id="oyiga-qancha-stars-kerakligini-qanday">Oyiga qancha Stars kerakligini qanday hisoblaysiz?</h2>
      <p>Oylik ehtiyoj uch qismdan yig‘iladi:</p>
      <ul>
        <li><b>Doimiy qism</b> — har 30 kunda yechiladigan kanal va bot obunalari.</li>
        <li><b>O‘zgaruvchan qism</b> — Star reaksiyalar, sovg‘alar, bot va mini ilova ichidagi xaridlar.</li>
        <li><b>Zaxira</b> — kutilmagan xarid uchun ozgina qo‘shimcha.</li>
      </ul>
      <p>Telegram obuna, reaksiya yoki sovg‘a uchun hamma joyda bir xil narx e’lon qilmaydi. Obuna narxini kanal yoki bot egasi qo‘yadi, reaksiyaga qancha yuborishni o‘zingiz tanlaysiz, sovg‘a narxi esa turiga qarab farq qiladi. Shuning uchun «o‘rtacha foydalanuvchiga shuncha yetadi» degan tayyor raqamlarga tayanmang: ular sizning obunalaringizni bilmaydi.</p>
      <p>Narxni taxmin qilmang, to‘lov oynasiga qarang. Har bir obuna, sovg‘a yoki xariddan oldin ilova summani Stars’da ko‘rsatadi. O‘sha raqamni eslatmaga yozib boring.</p>
      <p>Hisob ikki bosqichda qilinadi: avval oyiga kerak bo‘ladigan Stars soni topiladi, keyin u so‘mga o‘giriladi.</p>
      <h2 id="stars-qaysi-xarajatlarga-ketadi-va">Stars qaysi xarajatlarga ketadi va qaysi biri har oy takrorlanadi?</h2>
      <p>Avval xarajatlarni turlarga ajrating. Doimiy va bir martalik xarajatlar alohida yozilsa, hisob oson bo‘ladi.</p>
      <CompareTable
        headers={["Xarajat turi", "Qayerda ishlatiladi", "Har oy takrorlanadimi", "Narxni qayerdan bilasiz"]}
        rows={[
          ["Kanal obunasi", "Pullik taklif havolasi bilan kanalga kirish", "Ha, avtomatik yangilanadi", "Havolani ochganda chiqadigan to‘lov oynasi"],
          ["Bot obunasi", "Bot ichidagi pullik tarif", "Ha, har davr oxirida", "Botdagi to‘lov oynasi"],
          ["Star reaksiya", "Kanal postini qo‘llab-quvvatlash", "Yo‘q, har safar o‘zingiz yuborasiz", "Yuborishda miqdorni o‘zingiz tanlaysiz"],
          ["Sovg‘a", "Do‘st profili yoki kanal", "Yo‘q, bir martalik", "Sovg‘alar oynasi"],
          ["Bot va mini ilova xaridi", "O‘yin, kontent, raqamli xizmat", "Odatingizga bog‘liq", "Har xariddagi to‘lov oynasi"],
        ]}
      />
      <p><a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars hujjatiga</a> ko‘ra, kanal va botlar obuna ochib, foydalanuvchidan muntazam Stars yechib olishi mumkin. Kanalga pullik havola orqali kirishda oylik to‘lov Stars’da olinadi — bu <a href={"https://telegram.org/blog/superchannels-star-reactions-subscriptions"} target="_blank" rel="noopener noreferrer">Telegram blogida</a> e’lon qilingan.</p>
      <p>Star reaksiya ixtiyoriy. Kanal yoki muallifni qo‘llab-quvvatlamoqchi bo‘lsangiz, unga to‘g‘ridan-to‘g‘ri Stars yuborasiz. Telegram hujjatida yozilishicha, kanal egasi bu Stars’ning 100 foizini oladi. Stars yana nimalarga ishlatilishi <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">Stars qayerlarda ishlatiladi</Link> maqolasida, reaksiyalar esa <Link href="/blog/telegram-star-reaksiyalari">Star reaksiyalari</Link> maqolasida batafsil yozilgan.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="obunalar-oylik-byudjetni-qanday-belgilaydi">Obunalar oylik byudjetni qanday belgilaydi?</h2>
      <p>Obunalar byudjetning eng oldindan bilinadigan qismi, lekin u kalendar oyiga mos kelmaydi. <a href={"https://core.telegram.org/api/subscriptions"} target="_blank" rel="noopener noreferrer">Obunalar hujjatiga</a> ko‘ra, hozircha faqat bitta obuna davri bor: 30 kun.</p>
      <p>Buning ikkita amaliy oqibati bor:</p>
      <ul>
        <li><b>Ba’zi oylarda ikki marta yechiladi.</b> Masalan, 1-yanvarda obuna bo‘lsangiz, keyingi to‘lov 31-yanvarga to‘g‘ri keladi. Demak, yanvarda shu obuna uchun ikki marta to‘laysiz.</li>
        <li><b>Yiliga 12 tadan ko‘p to‘lov bo‘ladi.</b> 365 kunga 30 kunlik davr 12 marta to‘liq sig‘adi va yana 5 kun qoladi. Birinchi to‘lov bilan birga hisoblasangiz, 365 kun ichida 13 ta to‘lov chiqadi.</li>
      </ul>
      <p>Kanal obunasi ham, bot obunasi ham avtomatik yangilanadi. Har bir obunaning keyingi to‘lov sanasini ilovaning o‘zida tekshiring va kalendarga yozib qo‘ying.</p>
      <p>Bitta botda bir vaqtning o‘zida bir nechta obuna faol bo‘lishi mumkin. Masalan, bitta botda ikki xil tarifga obuna bo‘lgan bo‘lsangiz, ikkalasini alohida qator qilib yozing.</p>
      <p>Balansda Stars yetmasa obuna bilan nima bo‘lishi bu maqolada tasdiqlanmagan. Shuning uchun balansni yangilanish sanasidan oldin to‘ldirib qo‘ygan ma’qul. Pullik kanallar qanday ishlashi <Link href="/blog/telegram-pullik-kanal-stars-obuna">Stars bilan pullik kanal obunasi</Link> maqolasida tushuntirilgan.</p>
      <h2 id="reaksiya-va-sovgalarga-qancha-ajratish">Reaksiya va sovg‘alarga qancha ajratish kerak?</h2>
      <p>Bu xarajatni obuna kabi oldindan aniq bilib bo‘lmaydi, shuning uchun chegarani o‘zingiz qo‘yasiz. Masalan, «reaksiyalarga oyiga ko‘pi bilan shuncha Stars» deb belgilang. Bitta reaksiyaga ko‘pi bilan qancha Stars yuborish mumkinligi bu maqolada tasdiqlanmagan. Lekin har safar qancha yuborishni o‘zingiz tanlaysiz, oylik limit ham o‘zingizga bog‘liq.</p>
      <p>Sovg‘alarni rejalash uchun oy boshida shu oyda keladigan tug‘ilgan kunlar va bayramlarni yozib chiqing. Keyin sovg‘alar oynasidan tanlagan sovg‘angiz narxini oling. Ro‘yxatdagi odamlar soni bilan sovg‘a narxining ko‘paytmasi shu oyning sovg‘a byudjeti bo‘ladi.</p>
      <p>Sovg‘ani o‘zingiz olganingizda nima bo‘lishini ham bilib qo‘ying. <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Sovg‘alar hujjatiga</a> ko‘ra:</p>
      <ul>
        <li>olingan sovg‘ani profilda ko‘rsatish yoki Stars’ga aylantirish mumkin;</li>
        <li>Stars’ga aylantirilgan sovg‘a butunlay yo‘q bo‘ladi;</li>
        <li>aylantirishni faqat sovg‘a olinganidan keyin ma’lum muddat ichida qilish mumkin, aniq muddatni ilovada tekshiring;</li>
        <li>sovg‘ani kolleksion sovg‘aga yangilash (upgrade) mumkin. Uning narxi ilovada ko‘rsatiladi, byudjetda bu alohida qator bo‘ladi.</li>
      </ul>
      <p>Sovg‘ani Stars’ga aylantirishni byudjetning doimiy manbai deb hisoblamang: sizga sovg‘a qachon va qanday kelishini oldindan bilmaysiz.</p>
      <p>Agar sovg‘a balansdagi Stars bilan emas, to‘g‘ridan-to‘g‘ri so‘mda olinsa, u Stars byudjetiga kirmaydi. Buning uchun <Link href="/gifts">sovg‘alar sahifasi</Link> bor.</p>
      <h2 id="bot-mini-ilova-va-oyinlarga">Bot, mini ilova va o‘yinlarga Stars qanday sarflanadi?</h2>
      <p>Telegram qoidasiga ko‘ra, bot yoki mini ilova Telegram ichida raqamli tovar va xizmatlarni faqat Stars’ga sotishi kerak. Bu <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">raqamli tovarlar uchun to‘lov hujjatida</a> yozilgan. Shuning uchun bot ichidagi o‘yin, kontent yoki boshqa raqamli xaridlar Stars balansingizdan yechiladi.</p>
      <p>O‘yinlar uchun alohida rasmiy narx yoki qoida topilmadi. Har bir o‘yin narxni o‘zi belgilaydi, shuning uchun har xariddan oldin to‘lov oynasidagi summani o‘qing.</p>
      <p>Mini o‘yinlarda sarf sezilmay ko‘payib ketadi: xaridlar kichik, lekin tez-tez takrorlanadi. Ularga alohida oylik limit qo‘ying va har xaridni yozib boring. Oy oxirida yozuvlarni limit bilan solishtiring.</p>
      <Notice label={"Muhim"}>Telegram’dan tashqaridagi mobil o‘yinlar (masalan, PUBG Mobile UC) Stars bilan emas, alohida to‘ldiriladi. Ularni Stars byudjetiga qo‘shmang.</Notice>
      <h2 id="uch-xil-foydalanuvchi-uchun-oylik">Uch xil foydalanuvchi uchun oylik reja qanday ko‘rinadi?</h2>
      <p>Quyidagi jadvalda tayyor raqam yo‘q, chunki har bir qatorga o‘z ilovangizdagi narxni qo‘yasiz. O‘zingizga eng yaqin profilni tanlang.</p>
      <CompareTable
        headers={["Profil", "Doimiy qism", "O‘zgaruvchan qism", "Nimani yozib olish kerak"]}
        rows={[
          ["Faqat obunachi", "1–3 ta pullik kanal yoki bot", "Deyarli yo‘q", "Har obuna narxi va yangilanish sanasi"],
          ["Faol muxlis", "Obunalar", "Star reaksiyalar uchun o‘zingiz qo‘ygan limit", "Obunalar yig‘indisi va reaksiya limiti"],
          ["Sovg‘a beruvchi", "Bo‘lmasligi mumkin", "Bayramlar soni × sovg‘a narxi", "Oy kalendari va tanlangan sovg‘alar narxi"],
        ]}
      />
      <p>Hisob qanday ko‘rinishini tushunish uchun faraziy misol. Bu raqamlar Telegram narxi emas, faqat hisob namunasi. Aytaylik, ikki kanal obunasi 150 va 250 Stars turadi, reaksiyalarga oyiga 100 Stars limit qo‘yilgan va 50 Stars zaxira qoldirilgan. Jami 550 Stars bo‘ladi. Agar shu oyda obunalardan biri ikki marta yechilsa, uning narxini yana bir marta qo‘shing.</p>
      <h2 id="kerakli-stars-somda-qancha-turadi">Kerakli Stars so‘mda qancha turadi?</h2>
      <p>Formula oddiy: <b>oylik Stars soni × 1 dona narxi = so‘mdagi byudjet</b>.</p>
      <p>StarsPaymee’da bir dona narxi to‘lov usuliga bog‘liq:</p>
      <CompareTable
        headers={["To‘lov usuli", "1 ta Stars narxi"]}
        rows={[
          ["UzCard/HUMO kartaga o‘tkazma yoki bot balansi", `${som(STARS_PER_UNIT_UZS, "uz")}`],
          ["Click, Payme, Uzum yoki Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}`],
        ]}
      />
      <p>Yuqoridagi faraziy misolda karta orqali to‘lansa summa 550 × {som(STARS_PER_UNIT_UZS, "uz")}, Click yoki Payme orqali to‘lansa 550 × {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")} bo‘ladi. Yakuniy summa botda to‘lovdan oldin ko‘rsatiladi.</p>
      <p>Eng kam buyurtma — 50 Stars. Oylik ehtiyojingiz bundan kam bo‘lsa ham, xarid shu miqdordan boshlanadi, ortgani esa balansda qoladi. Bu haqda <Link href="/blog/telegram-stars-eng-kam-nechta">eng kam nechta Stars olish mumkin</Link> maqolasida yozilgan.</p>
      <p>Telegram ichida Stars Apple va Google ilova xaridlari yoki @PremiumBot orqali ham olinadi. Bu yo‘llarning so‘mdagi narxi bu maqolada tasdiqlanmagan. Narx nimalarga bog‘liqligi <Link href="/blog/telegram-stars-narxi">Telegram Stars narxi</Link> maqolasida tushuntirilgan, joriy narxlar esa <Link href="/stars">Stars sahifasida</Link>.</p>
      <h2 id="oylik-starsni-somda-qanday-toldirasiz">Oylik Stars’ni so‘mda qanday to‘ldirasiz?</h2>
      <Steps>
        <Step title={"Ro‘yxatni yakunlang"}>obunalar, reaksiya limiti, sovg‘alar va zaxirani qo‘shib, oyiga kerak bo‘ladigan Stars sonini toping.</Step>
        <Step title={"Botni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>ni oching va Stars bo‘limini tanlang.</Step>
        <Step title={"@username kiriting"}>faqat username’ingiz kerak, parol yoki SMS kod so‘ralmaydi.</Step>
        <Step title={"Miqdorni yozing"}>kamida 50 Stars.</Step>
        <Step title={"To‘lov usulini tanlang"}>karta o‘tkazmasi yoki bot balansi, yoki Click, Payme, Uzum, Paynet. Paynet ilovasi yoki terminalida naqd pul bilan ham to‘lash mumkin. Summa tanlangan usulga qarab farq qiladi.</Step>
        <Step title={"Balansni tekshiring"}>buyurtma odatda bir necha soniyada (taxminan 5 soniyada) avtomatik yetkaziladi. Muammo chiqsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>ga yozing.</Step>
      </Steps>
      <p>Stars tushganini qanday ko‘rish <Link href="/blog/telegram-stars-balansini-tekshirish">Stars balansini tekshirish</Link> maqolasida ko‘rsatilgan. StarsPaymee — Telegram’dan mustaqil xizmat.</p>
      <h2 id="stars-xarajatini-nazoratda-qanday-ushlaysiz">Stars xarajatini nazoratda qanday ushlaysiz?</h2>
      <ul>
        <li><b>Obunalarni har oy ko‘zdan kechiring.</b> Ochmay qo‘ygan kanal yoki botga obunani o‘chiring, aks holda u har 30 kunda yechilaveradi.</li>
        <li><b>Balansni yangilanish sanalaridan oldin to‘ldiring.</b> Bir necha oyga yetadigan katta zaxira saqlamang: akkauntingizga begona odam kirib qolsa, balansdagi Stars ham xavf ostida qoladi.</li>
        <li><b>O‘zgaruvchan xarajatlarga alohida limit qo‘ying.</b> Reaksiyalar va mini o‘yinlar uchun limit alohida bo‘lsin.</li>
        <li><b>Notanish botlarga ma’lumot bermang.</b> «Stars hisoblab beraman» yoki «arzon Stars» deb kod yoki parol so‘ragan bot va odamlardan ehtiyot bo‘ling. Stars olish uchun faqat @username kifoya.</li>
        <li><b>Farzandingiz bilan oldindan kelishing.</b> Stars bolaga olinayotgan bo‘lsa, oylik summani oldindan kelishib oling va xaridlarni birga ko‘rib chiqing.</li>
      </ul>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars" },
          { href: "https://core.telegram.org/api/subscriptions", label: "Star subscriptions" },
          { href: "https://telegram.org/blog/superchannels-star-reactions-subscriptions", label: "Super Channels, Star Reactions and Subscriptions" },
          { href: "https://core.telegram.org/api/gifts", label: "Star Gifts" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Oddiy foydalanuvchiga oyiga o‘rtacha qancha Stars yetadi?", answer: "Ishonsa bo‘ladigan o‘rtacha raqam yo‘q, chunki obuna narxini har bir kanal va bot o‘zi qo‘yadi. Obunalaringiz narxini qo‘shing, reaksiya va sovg‘alarga limit qo‘ying, ozgina zaxira qoldiring — shaxsiy raqamingiz shu bo‘ladi." },
  { question: "Kanal obunasi har kalendar oyining boshida yechiladimi?", answer: "Yo‘q, obuna davri 30 kun va u siz obuna bo‘lgan kundan boshlab sanaladi. Shuning uchun ba’zi 31 kunlik oylarda bitta obuna uchun ikki marta to‘lov chiqishi mumkin." },
  { question: "Bitta kanalning obuna narxini qayerdan bilaman?", answer: "Pullik taklif havolasini ochganingizda ilova to‘lov oynasida narxni Stars’da ko‘rsatadi. Narxni kanal egasi belgilaydi, shuning uchun uni o‘sha oynadan yozib oling." },
  { question: "Balansda Stars yetmasa obunam bekor bo‘ladimi?", answer: "Bu holatda nima bo‘lishi bu maqolada tasdiqlanmagan. Keyingi to‘lov sanasini ilovada ko‘rib, balansni shu kundan oldin to‘ldirib qo‘yish xavfsizroq." },
  { question: "Oyiga ozgina kerak bo‘lsa, 50 Stars’dan kam olsa bo‘ladimi?", answer: "StarsPaymee botida eng kichik buyurtma — 50 Stars. Shu oy sarflanmagan qismi balansda qoladi va keyingi oyda ishlatiladi." },
  { question: "Olgan sovg‘amni Stars’ga aylantirib, byudjetni to‘ldirsam bo‘ladimi?", answer: "Buni faqat sovg‘a olinganidan keyin ma’lum muddat ichida qilish mumkin, aylantirilgan sovg‘a esa butunlay yo‘q bo‘ladi. Sovg‘a qachon kelishini oldindan bilmaysiz, shuning uchun byudjetni bunga qarab rejalamang." },
  { question: "Karta orqali to‘lash Click yoki Payme’dan arzonroqmi?", answer: `Botda bir dona narxi usulga qarab ikki xil: karta o‘tkazmasi yoki balansdan ${som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali ${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Ikkalasini solishtiring: buyurtma qanchalik katta bo‘lsa, farq shunchalik ko‘p seziladi.` },
  { question: "Stars’ni bir yo‘la ko‘p olib qo‘ygan ma’qulmi yoki har oy to‘ldirganmi?", answer: "Har oy, obunalar yangilanishidan oldin to‘ldirgan yaxshi. Shunda balansda ortiqcha Stars turmaydi va xarajatni kuzatish ham osonlashadi." },
  { question: "Boshqa odamning oylik obunasi uchun unga Stars olib bersa bo‘ladimi?", answer: "Ha, botda buyurtma berishda o‘sha odamning @username’ini kiritasiz, Stars uning balansiga tushadi. Undan parol yoki kod so‘ralmaydi." },
  { question: "Mini ilovadagi o‘yin xaridlari ham Stars balansidan ketadimi?", answer: "Ha, Telegram ichidagi raqamli tovar va xizmatlar Stars’ga sotiladi, shuning uchun bot va mini ilovadagi o‘yin xaridlari balansdan yechiladi. Telegram’dan tashqaridagi mobil o‘yinlar valyutasi bunga kirmaydi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Одной цифры, которая подошла бы всем, нет. Расход за месяц складывается из трёх частей: суммы платных подписок, лимита, который вы сами ставите на реакции, подарки и покупки в ботах, и небольшого запаса. Когда известно число Stars, умножьте его на цену одной звезды при выбранном способе оплаты. Так получится бюджет в сумах.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#oyiga-qancha-stars-kerakligini-qanday", label: "Как посчитать, сколько Stars нужно в месяц?" },
          { href: "#stars-qaysi-xarajatlarga-ketadi-va", label: "На что уходят Stars и какие расходы повторяются каждый месяц?" },
          { href: "#obunalar-oylik-byudjetni-qanday-belgilaydi", label: "Как подписки определяют месячный бюджет?" },
          { href: "#reaksiya-va-sovgalarga-qancha-ajratish", label: "Сколько выделить на реакции и подарки?" },
          { href: "#bot-mini-ilova-va-oyinlarga", label: "Как Stars тратятся в ботах, мини-приложениях и играх?" },
          { href: "#uch-xil-foydalanuvchi-uchun-oylik", label: "Как выглядит месячный план для трёх типов пользователей?" },
          { href: "#kerakli-stars-somda-qancha-turadi", label: "Сколько нужные Stars стоят в сумах?" },
          { href: "#oylik-starsni-somda-qanday-toldirasiz", label: "Как пополнять Stars на месяц в сумах?" },
          { href: "#stars-xarajatini-nazoratda-qanday-ushlaysiz", label: "Как держать расходы на Stars под контролем?" },
        ]}
      />
      <h2 id="oyiga-qancha-stars-kerakligini-qanday">Как посчитать, сколько Stars нужно в месяц?</h2>
      <p>Расход за месяц состоит из трёх частей:</p>
      <ul>
        <li><b>Постоянная часть</b> — подписки на каналы и ботов, которые списываются каждые 30 дней.</li>
        <li><b>Переменная часть</b> — Star-реакции, подарки, покупки в ботах и мини-приложениях.</li>
        <li><b>Запас</b> — немного сверху на случай незапланированной покупки.</li>
      </ul>
      <p>У Telegram нет единой цены на подписку, реакцию или подарок. Цену подписки назначает владелец канала или бота. Сколько отправить в реакции, решаете вы сами. Цена подарка зависит от его вида. Поэтому не стоит опираться на готовые цифры вроде «среднему пользователю хватит столько»: про ваши подписки в них ничего не известно.</p>
      <p>Не угадывайте цену, а смотрите в окно оплаты. Перед каждой подпиской, подарком или покупкой приложение показывает сумму в Stars. Записывайте эту цифру в заметки.</p>
      <p>Считать удобно в два шага: сначала найти, сколько Stars нужно в месяц, потом перевести это число в сумы.</p>
      <h2 id="stars-qaysi-xarajatlarga-ketadi-va">На что уходят Stars и какие расходы повторяются каждый месяц?</h2>
      <p>Сначала разделите расходы по видам. Если записывать постоянные и разовые траты отдельно, считать будет проще.</p>
      <CompareTable
        headers={["Вид расхода", "Где используется", "Повторяется каждый месяц", "Где узнать цену"]}
        rows={[
          ["Подписка на канал", "Вход в канал по платной ссылке-приглашению", "Да, продлевается автоматически", "Окно оплаты, которое открывается по ссылке"],
          ["Подписка на бота", "Платный тариф внутри бота", "Да, в конце каждого периода", "Окно оплаты в боте"],
          ["Star-реакция", "Поддержка поста в канале", "Нет, каждый раз отправляете сами", "Количество выбираете при отправке"],
          ["Подарок", "Профиль друга или канал", "Нет, разово", "Окно подарков"],
          ["Покупка в боте или мини-приложении", "Игра, контент, цифровая услуга", "Зависит от ваших привычек", "Окно оплаты при каждой покупке"],
        ]}
      />
      <p>По <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">документации Telegram Stars</a> каналы и боты могут оформлять подписки и регулярно списывать Stars с пользователя. О том, что ежемесячная плата за вход в канал по платной ссылке берётся в Stars, Telegram сообщал <a href={"https://telegram.org/blog/superchannels-star-reactions-subscriptions"} target="_blank" rel="noopener noreferrer">в своём блоге</a>.</p>
      <p>Star-реакции добровольные. Если хотите поддержать канал или автора, вы отправляете ему Stars напрямую. В документации Telegram сказано, что владелец канала получает 100% этих Stars. Где ещё пригодятся Stars, написано в статье <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">на что тратить Stars</Link>, а реакциям посвящён отдельный материал — <Link href="/blog/telegram-star-reaksiyalari">Star-реакции</Link>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="obunalar-oylik-byudjetni-qanday-belgilaydi">Как подписки определяют месячный бюджет?</h2>
      <p>Подписки — самая предсказуемая часть бюджета, но с календарным месяцем они не совпадают. Согласно <a href={"https://core.telegram.org/api/subscriptions"} target="_blank" rel="noopener noreferrer">документации о подписках</a>, сейчас доступен только один период: 30 дней.</p>
      <p>На практике из этого следуют две вещи:</p>
      <ul>
        <li><b>В некоторые месяцы списание будет дважды.</b> Например, если вы подписались 1 января, следующий платёж придётся на 31 января. Получится, что в январе вы заплатите за эту подписку два раза.</li>
        <li><b>За год платежей больше 12.</b> В 365 днях 30-дневный период помещается 12 раз целиком, и ещё остаётся 5 дней. Если посчитать вместе с первым платежом, за 365 дней выйдет 13 платежей.</li>
      </ul>
      <p>И подписка на канал, и подписка на бота продлеваются автоматически. Дату следующего списания по каждой подписке смотрите в самом приложении и заносите в календарь.</p>
      <p>У одного бота может быть одновременно несколько активных подписок. Если вы подписаны на два разных тарифа в одном боте, запишите их отдельными строками.</p>
      <p>Что будет с подпиской, если Stars на балансе не хватит, в этой статье не подтверждено. Поэтому баланс лучше пополнить заранее, до даты продления. Как устроены платные каналы, мы разбирали в статье <Link href="/blog/telegram-pullik-kanal-stars-obuna">платная подписка на канал за Stars</Link>.</p>
      <h2 id="reaksiya-va-sovgalarga-qancha-ajratish">Сколько выделить на реакции и подарки?</h2>
      <p>Этот расход заранее, как подписку, точно не узнать, поэтому границу ставите вы сами. Например: «на реакции — не больше стольких-то Stars в месяц». Сколько максимум Stars можно отправить в одной реакции, в этой статье не подтверждено. Но сумму каждой реакции выбираете вы, и месячный лимит тоже.</p>
      <p>Чтобы спланировать подарки, в начале месяца выпишите дни рождения и праздники, которые на него выпадают. Затем посмотрите цену выбранного подарка в окне подарков. Число людей в списке, умноженное на цену подарка, — это бюджет на подарки в этом месяце.</p>
      <p>Заранее разберитесь и с тем, что происходит с подарком, который получили вы. Согласно <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">документации о подарках</a>:</p>
      <ul>
        <li>полученный подарок можно показать в профиле или обменять на Stars;</li>
        <li>подарок, обменянный на Stars, исчезает навсегда;</li>
        <li>обменять его можно только в течение определённого срока после получения, точный срок смотрите в приложении;</li>
        <li>подарок можно улучшить до коллекционного (upgrade). Цена улучшения указана в приложении, в бюджете это отдельная строка.</li>
      </ul>
      <p>Не считайте обмен подарков на Stars постоянным источником пополнения: вы не знаете заранее, когда и какой подарок вам придёт.</p>
      <p>Если подарок покупается не со Stars на балансе, а сразу в сумах, он в бюджет Stars не входит. Для этого есть <Link href="/gifts">страница подарков</Link>.</p>
      <h2 id="bot-mini-ilova-va-oyinlarga">Как Stars тратятся в ботах, мини-приложениях и играх?</h2>
      <p>По правилам Telegram бот или мини-приложение может продавать цифровые товары и услуги внутри Telegram только за Stars. Это закреплено в <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">документации о платежах за цифровые товары</a>. Поэтому покупки в играх, контенте и прочих цифровых сервисах внутри бота списываются с вашего баланса Stars.</p>
      <p>Отдельных официальных цен или правил для игр найти не удалось. Каждая игра назначает цену сама, так что перед каждой покупкой читайте сумму в окне оплаты.</p>
      <p>В мини-играх расходы растут незаметно: покупки мелкие, но частые. Поставьте на них отдельный месячный лимит и записывайте каждую покупку. В конце месяца сверьте записи с лимитом.</p>
      <Notice label={"Важно"}>Мобильные игры вне Telegram (например, UC в PUBG Mobile) пополняются отдельно, а не через Stars. Не включайте их в бюджет Stars.</Notice>
      <h2 id="uch-xil-foydalanuvchi-uchun-oylik">Как выглядит месячный план для трёх типов пользователей?</h2>
      <p>Готовых цифр в таблице нет: в каждую строку вы подставляете цену из своего приложения. Выберите профиль, который ближе всего к вам.</p>
      <CompareTable
        headers={["Профиль", "Постоянная часть", "Переменная часть", "Что записать"]}
        rows={[
          ["Только подписчик", "1–3 платных канала или бота", "Почти нет", "Цену каждой подписки и дату продления"],
          ["Активный фанат", "Подписки", "Ваш лимит на Star-реакции", "Сумму подписок и лимит на реакции"],
          ["Любитель дарить", "Может не быть", "Число праздников × цена подарка", "Календарь месяца и цены выбранных подарков"],
        ]}
      />
      <p>Условный пример, чтобы было видно, как выглядит расчёт. Цифры ниже — не цены Telegram, а просто образец. Допустим, две подписки на каналы стоят 150 и 250 Stars, на реакции поставлен лимит 100 Stars в месяц и оставлено 50 Stars запаса. Итого 550 Stars. Если в этом месяце одна из подписок спишется дважды, прибавьте её цену ещё раз.</p>
      <h2 id="kerakli-stars-somda-qancha-turadi">Сколько нужные Stars стоят в сумах?</h2>
      <p>Формула простая: <b>число Stars в месяц × цена одной звезды = бюджет в сумах</b>.</p>
      <p>В StarsPaymee цена одной звезды зависит от способа оплаты:</p>
      <CompareTable
        headers={["Способ оплаты", "Цена 1 Stars"]}
        rows={[
          ["Перевод на карту UzCard/HUMO или баланс бота", `${som(STARS_PER_UNIT_UZS, "ru")}`],
          ["Click, Payme, Uzum или Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}`],
        ]}
      />
      <p>В условном примере выше при оплате картой сумма составит 550 × {som(STARS_PER_UNIT_UZS, "ru")}, а через Click или Payme — 550 × {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Итоговую сумму бот показывает перед оплатой.</p>
      <p>Минимальный заказ — 50 Stars. Даже если в месяц вам нужно меньше, покупка начинается с этого количества, а остаток остаётся на балансе. Подробнее — в статье <Link href="/blog/telegram-stars-eng-kam-nechta">какое минимальное количество Stars можно купить</Link>.</p>
      <p>Внутри Telegram Stars можно купить также через встроенные покупки Apple и Google или через @PremiumBot. Сколько это стоит в сумах, в этой статье не подтверждено. От чего зависит цена, объясняет статья <Link href="/blog/telegram-stars-narxi">сколько стоят Telegram Stars</Link>, а актуальные цены — на <Link href="/stars">странице Stars</Link>.</p>
      <h2 id="oylik-starsni-somda-qanday-toldirasiz">Как пополнять Stars на месяц в сумах?</h2>
      <Steps>
        <Step title={"Закончите список"}>сложите подписки, лимит на реакции, подарки и запас и получите нужное число Stars на месяц.</Step>
        <Step title={"Откройте бота"}>запустите <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и выберите раздел Stars.</Step>
        <Step title={"Введите @username"}>нужен только ваш username, пароль и SMS-код не запрашиваются.</Step>
        <Step title={"Укажите количество"}>от 50 Stars.</Step>
        <Step title={"Выберите способ оплаты"}>перевод на карту или баланс бота либо Click, Payme, Uzum, Paynet. Через приложение или терминал Paynet можно заплатить и наличными. Сумма зависит от выбранного способа.</Step>
        <Step title={"Проверьте баланс"}>заказ обычно приходит автоматически за несколько секунд (около 5 секунд). Если что-то пошло не так, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
      </Steps>
      <p>Как убедиться, что Stars зачислены, показано в статье <Link href="/blog/telegram-stars-balansini-tekshirish">как проверить баланс Stars</Link>. StarsPaymee — независимый от Telegram сервис.</p>
      <h2 id="stars-xarajatini-nazoratda-qanday-ushlaysiz">Как держать расходы на Stars под контролем?</h2>
      <ul>
        <li><b>Раз в месяц пересматривайте подписки.</b> Отключите подписку на канал или бота, которыми вы больше не пользуетесь, иначе она будет списываться каждые 30 дней.</li>
        <li><b>Пополняйте баланс перед датами продления.</b> Не держите большой запас на несколько месяцев вперёд: если в аккаунт войдёт посторонний, под угрозой окажутся и Stars на балансе.</li>
        <li><b>Поставьте отдельный лимит на переменные траты.</b> Пусть у реакций и мини-игр будут свои лимиты.</li>
        <li><b>Не давайте данные незнакомым ботам.</b> Осторожнее с ботами и людьми, которые обещают «посчитать Stars» или «дешёвые Stars» и просят код или пароль. Чтобы получить Stars, достаточно @username.</li>
        <li><b>Договоритесь с ребёнком заранее.</b> Если Stars покупаются для ребёнка, заранее обсудите сумму на месяц и просматривайте покупки вместе.</li>
      </ul>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars" },
          { href: "https://core.telegram.org/api/subscriptions", label: "Star subscriptions" },
          { href: "https://telegram.org/blog/superchannels-star-reactions-subscriptions", label: "Super Channels, Star Reactions and Subscriptions" },
          { href: "https://core.telegram.org/api/gifts", label: "Star Gifts" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Сколько Stars в среднем хватает обычному пользователю на месяц?", answer: "Надёжной средней цифры нет: цену подписки каждый канал и бот назначает сам. Сложите стоимость своих подписок, поставьте лимит на реакции и подарки, добавьте немного запаса — это и будет ваше личное число." },
  { question: "Подписка на канал списывается в начале каждого календарного месяца?", answer: "Нет. Период подписки — 30 дней, и он отсчитывается с того дня, когда вы подписались. Поэтому в месяцы из 31 дня за одну подписку может прийтись два платежа." },
  { question: "Где узнать цену подписки на конкретный канал?", answer: "Когда вы открываете платную ссылку-приглашение, приложение показывает цену в Stars в окне оплаты. Её назначает владелец канала, так что запишите цифру прямо оттуда." },
  { question: "Если на балансе не хватит Stars, подписка отменится?", answer: "Что происходит в такой ситуации, в этой статье не подтверждено. Надёжнее посмотреть дату следующего платежа в приложении и пополнить баланс до неё." },
  { question: "Мне нужно совсем немного в месяц — можно купить меньше 50 Stars?", answer: "В боте StarsPaymee минимальный заказ — 50 Stars. То, что вы не потратите в этом месяце, останется на балансе и пригодится в следующем." },
  { question: "Можно ли пополнять бюджет, обменивая полученные подарки на Stars?", answer: "Обменять подарок можно только в течение определённого срока после получения, и после обмена он исчезает навсегда. Когда придёт подарок, заранее неизвестно, поэтому строить на этом бюджет не стоит." },
  { question: "Оплата картой дешевле, чем через Click или Payme?", answer: `В боте цена одной звезды зависит от способа: при переводе на карту или с баланса — ${som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — ${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Сравните оба варианта: чем крупнее заказ, тем заметнее разница.` },
  { question: "Лучше купить много Stars сразу или пополнять каждый месяц?", answer: "Лучше пополнять каждый месяц перед продлением подписок. Так на балансе не лежат лишние Stars, а расходы проще отслеживать." },
  { question: "Можно ли купить Stars другому человеку на его ежемесячную подписку?", answer: "Да: при заказе в боте укажите @username этого человека, и Stars придут на его баланс. Пароль или код у него не попросят." },
  { question: "Покупки в играх внутри мини-приложений тоже списываются с баланса Stars?", answer: "Да. Цифровые товары и услуги внутри Telegram продаются за Stars, поэтому игровые покупки в ботах и мини-приложениях оплачиваются с баланса. Валюта мобильных игр вне Telegram сюда не относится." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>No single number works for everyone. Your monthly need has three parts: the total of your paid subscriptions, a limit you set yourself for reactions, gifts and bot purchases, and a small reserve. Once you know how many Stars that comes to, multiply it by the price per Star for your payment method. That gives you your budget in so’m.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#oyiga-qancha-stars-kerakligini-qanday", label: "How do you work out how many Stars you need each month?" },
          { href: "#stars-qaysi-xarajatlarga-ketadi-va", label: "What do Stars pay for, and which costs come back every month?" },
          { href: "#obunalar-oylik-byudjetni-qanday-belgilaydi", label: "How do subscriptions shape your monthly budget?" },
          { href: "#reaksiya-va-sovgalarga-qancha-ajratish", label: "How much should you set aside for reactions and gifts?" },
          { href: "#bot-mini-ilova-va-oyinlarga", label: "How are Stars spent in bots, mini apps and games?" },
          { href: "#uch-xil-foydalanuvchi-uchun-oylik", label: "What does a monthly plan look like for three types of user?" },
          { href: "#kerakli-stars-somda-qancha-turadi", label: "How much do the Stars you need cost in so’m?" },
          { href: "#oylik-starsni-somda-qanday-toldirasiz", label: "How do you top up your monthly Stars in so’m?" },
          { href: "#stars-xarajatini-nazoratda-qanday-ushlaysiz", label: "How do you keep Stars spending under control?" },
        ]}
      />
      <h2 id="oyiga-qancha-stars-kerakligini-qanday">How do you work out how many Stars you need each month?</h2>
      <p>Your monthly total has three parts:</p>
      <ul>
        <li><b>Fixed costs</b> are channel and bot subscriptions that charge you every 30 days.</li>
        <li><b>Variable costs</b> are Star reactions, gifts and purchases inside bots and mini apps.</li>
        <li><b>Reserve</b> is a little extra for unplanned purchases.</li>
      </ul>
      <p>Telegram doesn’t set one standard price for subscriptions, reactions or gifts. The channel or bot owner sets the subscription price. You choose how many Stars to send with a reaction. Gift prices depend on the gift. So don’t trust ready-made figures like “the average user needs this much”, because they don’t know what you subscribe to.</p>
      <p>Don’t guess prices. Check the payment screen. Before every subscription, gift or purchase, the app shows the amount in Stars. Write that number down in a note.</p>
      <p>You do the maths in two steps. First, find how many Stars you need per month. Then convert that number into so’m.</p>
      <h2 id="stars-qaysi-xarajatlarga-ketadi-va">What do Stars pay for, and which costs come back every month?</h2>
      <p>Start by sorting your costs by type. Keeping recurring and one-off costs on separate lines makes the maths easier.</p>
      <CompareTable
        headers={["Cost type", "Where it’s used", "Repeats monthly?", "Where to find the price"]}
        rows={[
          ["Channel subscription", "Joining a channel through a paid invite link", "Yes, renews automatically", "The payment screen that opens with the link"],
          ["Bot subscription", "A paid plan inside a bot", "Yes, at the end of each period", "The bot’s payment screen"],
          ["Star reaction", "Supporting a channel post", "No, you send each one yourself", "You choose the amount when sending"],
          ["Gift", "A friend’s profile or a channel", "No, one-off", "The gifts screen"],
          ["Bot and mini app purchase", "Games, content, digital services", "Depends on your habits", "The payment screen for each purchase"],
        ]}
      />
      <p>According to the <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars documentation</a>, channels and bots can set up subscriptions that charge users Stars on a regular schedule. When you join a channel through a paid link, the monthly payment is taken in Stars. Telegram announced this on the <a href={"https://telegram.org/blog/superchannels-star-reactions-subscriptions"} target="_blank" rel="noopener noreferrer">Telegram blog</a>.</p>
      <p>Star reactions are optional. If you want to support a channel or creator, you send them Stars directly. Telegram’s documentation says channel owners receive 100% of these Stars. You can read about other uses in <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">what Telegram Stars are used for</Link>. Reactions get their own guide in <Link href="/blog/telegram-star-reaksiyalari">Telegram Star reactions</Link>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="obunalar-oylik-byudjetni-qanday-belgilaydi">How do subscriptions shape your monthly budget?</h2>
      <p>Subscriptions are the easiest part of the budget to predict, but they don’t follow the calendar month. According to the <a href={"https://core.telegram.org/api/subscriptions"} target="_blank" rel="noopener noreferrer">subscriptions documentation</a>, there is currently only one subscription period: 30 days.</p>
      <p>That has two practical effects:</p>
      <ul>
        <li><b>Some months you’re charged twice.</b> For example, if you subscribe on January 1, the next payment falls on January 31. That means you pay for the same subscription twice in January.</li>
        <li><b>You pay more than 12 times a year.</b> A 30-day period fits into 365 days 12 full times with 5 days left over. Add the first payment and you get 13 payments within 365 days.</li>
      </ul>
      <p>Both channel and bot subscriptions renew automatically. Check each subscription’s next payment date in the app and put it in your calendar.</p>
      <p>One bot can have several subscriptions active at once. If you’re on two different plans in the same bot, list them as two separate lines.</p>
      <p>This article can’t confirm what happens to a subscription if your Stars balance runs short. It’s safest to top up before the renewal date. To learn how paid channels work, see <Link href="/blog/telegram-pullik-kanal-stars-obuna">paid channel subscriptions with Stars</Link>.</p>
      <h2 id="reaksiya-va-sovgalarga-qancha-ajratish">How much should you set aside for reactions and gifts?</h2>
      <p>Unlike subscriptions, you can’t know this cost in advance, so you set the limit yourself. For example, decide “no more than this many Stars on reactions each month”. This article can’t confirm the maximum number of Stars allowed per reaction. But you choose the amount each time, and the monthly limit is up to you.</p>
      <p>To plan gifts, list the birthdays and holidays coming up this month at the start of the month. Then check the price of your chosen gift on the gifts screen. Multiply the number of people on your list by the gift price, and that’s this month’s gift budget.</p>
      <p>It also helps to know what happens when you receive a gift. According to the <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">gifts documentation</a>:</p>
      <ul>
        <li>you can display a received gift on your profile or convert it into Stars;</li>
        <li>converting a gift into Stars destroys it permanently;</li>
        <li>you can only convert within a set time after receiving the gift, so check the exact window in the app;</li>
        <li>a gift can be upgraded to a collectible gift. The app shows the upgrade price, which belongs on its own line in your budget.</li>
      </ul>
      <p>Don’t count on converting gifts to Stars as a steady source for your budget, because you can’t know when or which gifts will arrive.</p>
      <p>If you buy a gift directly in so’m rather than with Stars from your balance, it isn’t part of your Stars budget. The <Link href="/gifts">gifts page</Link> covers that option.</p>
      <h2 id="bot-mini-ilova-va-oyinlarga">How are Stars spent in bots, mini apps and games?</h2>
      <p>Under Telegram’s rules, bots and mini apps must sell digital goods and services inside Telegram only for Stars. This is in the <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">payment documentation for digital goods</a>. That’s why in-bot games, content and other digital purchases come out of your Stars balance.</p>
      <p>We couldn’t find official prices or separate rules for games. Each game sets its own prices, so read the amount on the payment screen before every purchase.</p>
      <p>Spending in mini games adds up without you noticing: purchases are small but frequent. Give them their own monthly limit and note every purchase. At the end of the month, compare your notes with the limit.</p>
      <Notice label={"Important"}>Mobile games outside Telegram (such as PUBG Mobile UC) are topped up separately, not with Stars. Leave them out of your Stars budget.</Notice>
      <h2 id="uch-xil-foydalanuvchi-uchun-oylik">What does a monthly plan look like for three types of user?</h2>
      <p>The table below has no fixed numbers, because you fill in each line with prices from your own app. Pick the profile closest to you.</p>
      <CompareTable
        headers={["Profile", "Fixed costs", "Variable costs", "What to write down"]}
        rows={[
          ["Subscriber only", "1–3 paid channels or bots", "Almost none", "Price and renewal date of each subscription"],
          ["Active fan", "Subscriptions", "Your own limit for Star reactions", "Subscription total and reaction limit"],
          ["Gift giver", "May have none", "Number of occasions × gift price", "This month’s calendar and chosen gift prices"],
        ]}
      />
      <p>Here’s a hypothetical example to show how the maths works. These are not Telegram prices, just a sample. Say two channel subscriptions cost 150 and 250 Stars, you set a 100-Star monthly limit on reactions and keep a 50-Star reserve. That’s 550 Stars in total. If one subscription is charged twice this month, add its price once more.</p>
      <h2 id="kerakli-stars-somda-qancha-turadi">How much do the Stars you need cost in so’m?</h2>
      <p>The formula is simple: <b>monthly Stars × price per Star = budget in so’m</b>.</p>
      <p>At StarsPaymee, the price per Star depends on how you pay:</p>
      <CompareTable
        headers={["Payment method", "Price per Star"]}
        rows={[
          ["UzCard/HUMO card transfer or bot balance", `${som(STARS_PER_UNIT_UZS, "en")}`],
          ["Click, Payme, Uzum or Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "en")}`],
        ]}
      />
      <p>In the hypothetical example above, paying by card comes to 550 × {som(STARS_PER_UNIT_UZS, "en")}. Paying through Click or Payme comes to 550 × {som(STARS_PER_UNIT_GATEWAY_UZS, "en")}. The bot shows the final amount before you pay.</p>
      <p>The minimum order is 50 Stars. Even if you need fewer than that in a month, a purchase starts at 50, and whatever you don’t use stays on your balance. See <Link href="/blog/telegram-stars-eng-kam-nechta">the minimum number of Stars you can buy</Link> for details.</p>
      <p>Inside Telegram, you can also get Stars through Apple and Google in-app purchases or via @PremiumBot. This article can’t confirm what those routes cost in so’m. <Link href="/blog/telegram-stars-narxi">Telegram Stars price</Link> explains what affects the price, and current prices are on the <Link href="/stars">Stars page</Link>.</p>
      <h2 id="oylik-starsni-somda-qanday-toldirasiz">How do you top up your monthly Stars in so’m?</h2>
      <Steps>
        <Step title={"Finish your list"}>add up subscriptions, your reaction limit, gifts and reserve to get your monthly Stars total.</Step>
        <Step title={"Open the bot"}>open <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> and choose the Stars section.</Step>
        <Step title={"Enter your @username"}>that’s all the bot needs. It never asks for a password or SMS code.</Step>
        <Step title={"Enter the amount"}>at least 50 Stars.</Step>
        <Step title={"Choose how to pay"}>a card transfer, your bot balance, or Click, Payme, Uzum or Paynet. You can also pay in cash through the Paynet app or a Paynet terminal. The total depends on the method you pick.</Step>
        <Step title={"Check your balance"}>orders usually arrive automatically within a few seconds (about 5). If something goes wrong, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
      </Steps>
      <p><Link href="/blog/telegram-stars-balansini-tekshirish">Checking your Stars balance</Link> shows how to confirm the Stars arrived. StarsPaymee is an independent service, not part of Telegram.</p>
      <h2 id="stars-xarajatini-nazoratda-qanday-ushlaysiz">How do you keep Stars spending under control?</h2>
      <ul>
        <li><b>Review your subscriptions every month.</b> Cancel any channel or bot you no longer open. Otherwise it keeps charging you every 30 days.</li>
        <li><b>Top up before renewal dates.</b> Don’t keep a big balance that would last several months. If someone else gets into your account, the Stars on it are at risk too.</li>
        <li><b>Set separate limits for variable costs.</b> Give reactions and mini games their own limits.</li>
        <li><b>Don’t share details with unknown bots.</b> Watch out for bots or people who ask for codes or passwords while promising to “calculate your Stars” or sell “cheap Stars”. Your @username is all anyone needs to send you Stars.</li>
        <li><b>Agree on an amount with your child in advance.</b> If you’re buying Stars for a child, agree on the monthly amount first and go through purchases together.</li>
      </ul>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars" },
          { href: "https://core.telegram.org/api/subscriptions", label: "Star subscriptions" },
          { href: "https://telegram.org/blog/superchannels-star-reactions-subscriptions", label: "Super Channels, Star Reactions and Subscriptions" },
          { href: "https://core.telegram.org/api/gifts", label: "Star Gifts" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "How many Stars does a typical user need per month?", answer: "There’s no average you can trust, because each channel and bot sets its own subscription price. Add up what your subscriptions cost, set limits for reactions and gifts, and add a small reserve. That’s your number." },
  { question: "Is a channel subscription charged at the start of each calendar month?", answer: "No. The period is 30 days, counted from the day you subscribed. That means a 31-day month can sometimes include two payments for the same subscription." },
  { question: "Where can I see how much a channel subscription costs?", answer: "When you open the paid invite link, the app shows the price in Stars on the payment screen. The channel owner sets the price, so note it down from there." },
  { question: "Will my subscription be cancelled if I don’t have enough Stars?", answer: "This article can’t confirm what happens in that case. To be safe, check the next payment date in the app and top up before then." },
  { question: "I only need a few Stars a month. Can I buy fewer than 50?", answer: "The smallest order in the StarsPaymee bot is 50 Stars. Whatever you don’t spend this month stays on your balance for next month." },
  { question: "Can I convert gifts I receive into Stars to fund my budget?", answer: "You can only convert a gift within a set time after receiving it, and the gift is permanently destroyed when you do. You can’t predict when gifts will arrive, so don’t build your budget around them." },
  { question: "Is paying by card cheaper than Click or Payme?", answer: `The bot has two prices per Star depending on the method: ${som(STARS_PER_UNIT_UZS, "en")} for a card transfer or bot balance, and ${som(STARS_PER_UNIT_GATEWAY_UZS, "en")} for Click, Payme, Uzum or Paynet. Compare both, since the gap grows with the size of your order.` },
  { question: "Should I buy a lot of Stars at once or top up every month?", answer: "Topping up monthly, before your subscriptions renew, works better. You don’t keep extra Stars on your balance, and your spending is easier to track." },
  { question: "Can I buy Stars for someone else’s monthly subscription?", answer: "Yes. When you order in the bot, enter that person’s @username and the Stars go to their balance. They won’t be asked for a password or code." },
  { question: "Do in-game purchases in mini apps come out of my Stars balance?", answer: "Yes. Digital goods and services inside Telegram are sold for Stars, so game purchases in bots and mini apps come out of your balance. In-game currency for mobile games outside Telegram isn’t included." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  keywords: ["oyiga qancha telegram stars kerak","telegram stars byudjet","telegram stars obuna narxi oylik","stars qancha kerak","telegram stars hisoblash","telegram stars so‘mda narxi","telegram stars sovg‘a va reaksiya xarajati","сколько нужно telegram stars в месяц","бюджет telegram stars","сколько стоит подписка за звезды telegram","расчет telegram stars"],
  howToSteps: [
    { name: "Ro‘yxatni yakunlang", text: "obunalar, reaksiya limiti, sovg‘alar va zaxirani qo‘shib, oyiga kerak bo‘ladigan Stars sonini toping." },
    { name: "Botni oching", text: "@StarsPaymee_botni oching va Stars bo‘limini tanlang." },
    { name: "@username kiriting", text: "faqat username’ingiz kerak, parol yoki SMS kod so‘ralmaydi." },
    { name: "Miqdorni yozing", text: "kamida 50 Stars." },
    { name: "To‘lov usulini tanlang", text: "karta o‘tkazmasi yoki bot balansi, yoki Click, Payme, Uzum, Paynet. Paynet ilovasi yoki terminalida naqd pul bilan ham to‘lash mumkin. Summa tanlangan usulga qarab farq qiladi." },
    { name: "Balansni tekshiring", text: "buyurtma odatda bir necha soniyada (taxminan 5 soniyada) avtomatik yetkaziladi. Muammo chiqsa, @StarsPaymeeSupportga yozing." },
  ],
  locales: {
    uz: {
      title: "Oyiga qancha Telegram Stars kerak: obuna, reaksiya va sovg‘a uchun byudjet",
      excerpt: "Oylik Stars ehtiyoji obunalar yig‘indisi, reaksiya va sovg‘a limiti hamda zaxiradan iborat. Maqolada uni ilovadagi narxlar bilan hisoblash, so‘mga o‘girish va uch xil reja namunasi bor.",
      metaTitle: "Oyiga qancha Telegram Stars kerak",
      metaDescription: "Oylik Stars ehtiyoji obunalar yig‘indisi, reaksiya va sovg‘a limiti hamda zaxiradan iborat. Maqolada uni ilovadagi narxlar bilan hisoblash, so‘mga o‘girish va…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько Telegram Stars нужно в месяц: бюджет на подписки, реакции и подарки",
      excerpt: "Месячная потребность в Stars — это сумма подписок, лимит на реакции и подарки и небольшой запас. Разбираем расчёт по ценам из приложения, перевод в сумы и три примера плана.",
      metaTitle: "Сколько Telegram Stars нужно в месяц",
      metaDescription: "Месячная потребность в Stars — это сумма подписок, лимит на реакции и подарки и небольшой запас.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How Many Telegram Stars Do You Need a Month? Subscriptions, Reactions, Gifts",
      excerpt: "Work out your monthly Telegram Stars budget from subscriptions, reaction and gift limits and a small reserve. Includes using in-app prices, converting to so’m and three sample plans.",
      metaTitle: "How Many Telegram Stars Do You Need a Month? Subscriptions",
      metaDescription: "Work out your monthly Telegram Stars budget from subscriptions, reaction and gift limits and a small reserve.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
