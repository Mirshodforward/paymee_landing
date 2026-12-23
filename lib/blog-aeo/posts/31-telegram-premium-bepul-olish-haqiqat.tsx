import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-premium-bepul-olish-haqiqat";

/**
 * Telegram Premium bepul olish: 3 rasmiy yo‘l, 7 xavf belgisi
 *
 * Qo‘lda qayta yozilgan (2026-12-24): eski qisqa matn o‘rniga to‘liq shablon va surat. Faktlar rasmiy manbalardan.
 * Niyat: Telegram Premium’ni bepul olish mumkinmi: rasmiy yo‘llar, soxta takliflar va kodni berib qo‘ygandan keyingi qadamlar
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   https://telegram.org/faq_premium
 *   https://telegram.org/blog/giveaways
 *   https://telegram.org/tos/p2pl
 *   https://telegram.org/faq
 *   https://core.telegram.org/api/giveaways
 *   https://core.telegram.org/method/account.resetAuthorization
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;
const premium = (months: number) => PREMIUM_PLANS.find((p) => p.months === months)?.priceUzs ?? 0;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p><b>Ha, lekin obuna pulini siz emas, boshqa tomon to‘lasa.</b> Premium’ni do‘stingiz sovg‘a qilishi, kanalning rasmiy konkursida yutishingiz yoki Telegram’ning SMS dasturidan olishingiz mumkin. Bu yo‘llarning hech birida kirish kodi, parol yoki oldindan to‘lov so‘ralmaydi. Quyidagi tugmalar StarsPaymee’dagi pullik tariflarni ochadi. 1 oylik Premium hozircha sotuvda yo‘q.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#haqiqat", label: "Telegram Premium’ni bepul olishning 3 rasmiy yo‘li" },
          { href: "#giveaway", label: "Rasmiy konkurs qanday o‘tadi va yutganingizni qayerdan bilasiz?" },
          { href: "#havola", label: "Sovg‘a havolasi haqiqiymi? 5 qadamda tekshiring" },
          { href: "#xavfli", label: "Soxta «bepul Premium» taklifining 7 belgisi" },
          { href: "#mod", label: "«Premium ochilgan» ilova nega ishlamaydi?" },
          { href: "#kod", label: "Kodni berib qo‘ydim: hozir nima qilaman?" },
          { href: "#bepul", label: "Premium’siz ham nimalar bepul?" },
          { href: "#arzon", label: "Pulini to‘lab, xavfsiz olish yo‘li" },
        ]}
      />
      <h2 id="haqiqat">Telegram Premium’ni bepul olishning 3 rasmiy yo‘li</h2>
      <p>Premium — pullik va ixtiyoriy obuna. <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram’ning o‘zi</a> uni daromad manbalaridan biri deb ataydi, shuning uchun hammaga bepul tarqatmaydi. «Bepul» so‘zi faqat bitta holatda to‘g‘ri bo‘ladi: obuna pulini boshqa tomon to‘lagan bo‘lsa. Bunday yo‘l uchta.</p>
      <CompareTable
        headers={["Yo‘l", "Kim to‘laydi", "Sizdan nima kerak", "Nimaga tayyor turish kerak"]}
        rows={[
          ["Sovg‘a", "Do‘st, qarindosh, ish beruvchi yoki jamoa", "Hech narsa", "Muddat tugagach, o‘zi uzaymaydi"],
          ["Kanal konkursi", "Kanal yoki guruh egasi", "Obuna bo‘lish va shartlarga mos kelish", "G‘olib tasodifiy tanlanadi"],
          ["SMS dasturi (P2PL)", "Telegram", "Android, raqam va SMS xarajati", "Raqamingizni begonalar ko‘radi"],
        ]}
      />
      <h3>Sovg‘a: sizdan hech narsa talab qilinmaydi</h3>
      <p>Telegram ilovasida Premium 3, 6 yoki 12 oyga oldindan to‘langan sovg‘a qilib yuboriladi. U yuborgan odam bilan chatingizda sovg‘a xabari bo‘lib chiqadi. Karta ulash ham, kod aytish ham kerak emas. Korxona xodimiga yoki jamoa moderatoriga bermoqchi bo‘lsa, xuddi shu yo‘ldan foydalanadi. Yuborish tartibi <Link href="/blog/telegram-premium-sovga-username-orqali">username orqali Premium sovg‘a qilish</Link> maqolasida bor.</p>
      <h3>Konkurs: pulni kanal egasi oldindan to‘laydi</h3>
      <p>Kanal yoki guruh egasi Telegram’ning o‘zidagi konkurs vositasini ishlatadi. U obunalar pulini oldindan to‘laydi va shartlarni belgilaydi, g‘oliblarni esa Telegram tasodifiy tanlaydi. Yutish hech kimga va’da qilinmaydi, lekin qatnashish uchun ham pul so‘ralmaydi.</p>
      <h3>SMS dasturi: bepul, lekin raqamingiz evaziga</h3>
      <p>Bu yo‘lni ko‘pchilik bilmaydi. <a href={"https://telegram.org/tos/p2pl"} target="_blank" rel="noopener noreferrer">Peer-to-Peer Login dasturida</a> Android foydalanuvchisi o‘z raqamidan boshqa odamlarga Telegram kirish kodi SMS qilib yuborilishiga rozi bo‘ladi. Belgilangan miqdordagi SMS yetkazilsa, Telegram unga Premium kodini beradi. Kod oylik obunani ochadi, uni do‘stingizga berish ham mumkin. Rozi bo‘lishdan oldin uchta shartni o‘qing:</p>
      <ul>
        <li>Raqamingizdan oyiga 150 tagacha SMS ketishi mumkin. Haqini, jumladan xalqaro SMS haqini ham, o‘zingiz to‘laysiz.</li>
        <li>SMS olgan notanish odam raqamingizni ko‘radi. Telegram buning oqibati uchun javob bermasligini shartlarda yozgan.</li>
        <li>Dastur hamma mintaqada ham ochiq emas. Ilovangizda taklif ko‘rinmasa, siz uchun u hozir yo‘q.</li>
      </ul>
      <p>Dastur telegram.org saytidan yuklangan Android ilovasida ishlaydi. Unga ilovaning o‘zida qo‘shiladi, bot yoki vositachi orqali emas.</p>
      <h2 id="giveaway">Rasmiy konkurs qanday o‘tadi va yutganingizni qayerdan bilasiz?</h2>
      <p>Konkurs kanal yoki guruhda alohida post bo‘lib chiqadi. Unda sovrinlar soni, tugash vaqti va shartlar turadi. <a href={"https://telegram.org/blog/giveaways"} target="_blank" rel="noopener noreferrer">Telegram e’loniga</a> ko‘ra, tashkilotchi faqat yangi obunachilarni yoki ma’lum davlatlarni tanlashi, yana bir nechta kanalga obuna bo‘lishni so‘rashi ham mumkin.</p>
      <p>Muddat tugagach, ish shunday ketadi:</p>
      <ul>
        <li>g‘oliblarni kanal egasi emas, Telegram tasodifiy tanlaydi;</li>
        <li>kanalga natijalar haqida xabar chiqadi;</li>
        <li>g‘olibga «Telegram» nomli rasmiy xizmat chatidan sovg‘a kodi keladi;</li>
        <li>kod havolasini ochib, Premium’ni o‘zingizga yoqasiz yoki do‘stingizga berasiz.</li>
      </ul>
      <p>Demak, haqiqiy yutuq uchun notanish odamga yozish, botga kirish yoki karta kiritish shart emas. «Siz g‘olib bo‘ldingiz, tasdiqlash uchun kodni yuboring» degan shaxsiy xabar bu tartibga to‘g‘ri kelmaydi.</p>
      <p>Bitta istisno bor. Tashkilotchi Premium’dan tashqari boshqa sovrin ham qo‘shishi mumkin. Uni Telegram emas, tashkilotchining o‘zi beradi. Bunday va’dada kanalni alohida tekshiring: egasi kim, oldingi konkurs natijalari ochiq turibdimi, g‘oliblar haqiqiy akkauntlarmi.</p>
      <p>Kanalga bu nima beradi? Konkursda berilgan har bir obuna unga <Link href="/blog/telegram-kanal-boost-nima">4 ta boost</Link> olib keladi. Shu sababli konkurs kanal uchun ham foydali, unga sizning kodingiz yoki kartangiz kerak emas.</p>
      <InlineCta text={"Telegram Premium muddatini tanlang"} product={{ kind: "premium", months: 3 }} />
      <h2 id="havola">Sovg‘a havolasi haqiqiymi? 5 qadamda tekshiring</h2>
      <Steps>
        <Step title={"Kimdan kelganini ko‘ring"}>Konkurs yutug‘i «Telegram» rasmiy chatidan, shaxsiy sovg‘a esa uni yuborgan odam bilan chatda chiqadi. Notanish odam birinchi marta yozsa, Telegram uning davlatini, qachon ro‘yxatdan o‘tganini va umumiy guruhlaringizni ko‘rsatadi.</Step>
        <Step title={"Manzilni harfma-harf o‘qing"}>Rasmiy kod havolasi <code>t.me/giftcode/…</code> ko‘rinishida bo‘ladi. Boshqa domenni yoki «telegram» so‘zi xato yozilgan manzilni ochmang.</Step>
        <Step title={"Qayerda ochilganiga qarang"}>Haqiqiy havola Telegram ilovasining ichida ochiladi. Brauzerda raqam va kod so‘raydigan sahifa chiqsa, darhol yoping.</Step>
        <Step title={"Kod haqidagi ma’lumotni solishtiring"}>Telegram kodni kim bergani, kimga atalgani, muddati va ishlatilgan-ishlatilmaganini tekshira oladi. Kanal nomi siz qatnashgan konkursga mos kelishi kerak.</Step>
        <Step title={"Natijani sozlamalardan ko‘ring"}>Sozlamalar → Telegram Premium bo‘limida obuna ko‘rinmasa, sizga hali hech narsa berilmagan. «Bir soatda tushadi, avval kodni yuboring» degan gapga ishonmang.</Step>
      </Steps>
      <p>Oddiy sovg‘a va NFT havolalari boshqacha ko‘rinadi. Ular uchun <Link href="/blog/telegram-gift-havolasini-tekshirish">gift havolasini tekshirish</Link> qo‘llanmasi bor.</p>
      <h2 id="xavfli">Soxta «bepul Premium» taklifining 7 belgisi</h2>
      <p>Ssenariy ko‘pincha bir xil. Guruhga «bayram aksiyasi» degan post tushadi, tagida bot havolasi turadi. Bot avval telefon raqamingizni, keyin hozirgina Telegram’dan kelgan raqamlarni so‘raydi. O‘sha raqamlar esa akkauntingizga kirish kodi bo‘ladi.</p>
      <p>Firibgarga Premium emas, akkauntingiz kerak. U orqali tanishlaringizdan qarz so‘rash, kanalingizni egallash yoki balansingizdagi Stars’ni ishlatish mumkin. Quyidagi belgilardan bittasi ham to‘xtash uchun yetarli:</p>
      <ul>
        <li><b>Kirish kodi so‘raladi.</b> <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> bu kodni hech kimga, boshqa xizmat va ilovalarga ham bermaslikni aytadi.</li>
        <li><b>Parol yoki QR-kod so‘raladi.</b> Telegram ikki bosqichli tekshiruv parolini hech qachon so‘ramaydi. Begona QR-kodni skanerlasangiz, akkauntingizga boshqa qurilma ulanib qolishi mumkin.</li>
        <li><b>Avval siz to‘laysiz.</b> «Faollashtirish», «soliq» yoki «yetkazish» puli so‘raladi. Rasmiy sovg‘ada ham, konkursda ham pul allaqachon to‘langan bo‘ladi.</li>
        <li><b>Boshqa ilova o‘rnatish kerak.</b> «Premium ochilgan» APK yoki «Telegram’ning yangi versiyasi» fayl qilib yuboriladi.</li>
        <li><b>Telegram’dan tashqarida kirish so‘raladi.</b> Sayt Telegram’ga o‘xshaydi, lekin raqam va kodni brauzerda kutadi.</li>
        <li><b>Shart konkurs postida yo‘q.</b> Bot o‘nta kanalga qo‘shilish yoki do‘st taklif qilish evaziga Premium va’da qiladi, Telegram’ning konkurs posti esa ko‘rsatilmaydi.</li>
        <li><b>Shoshiltirishadi.</b> «10 daqiqa qoldi», «oxirgi uchta joy» deyishadi. Rasmiy konkursning tugash vaqti postning o‘zida turadi.</li>
      </ul>
      <Notice label={"Muhim"}>Telegram botlarga notanish odamdek qarashni maslahat beradi: qanchalik muloyim so‘ramasin, unga parol, Telegram kodi va bank hisobi raqamini bermang.</Notice>
      <p>Yulduzlar bilan bog‘liq xuddi shunday sxemalarni <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">«bepul Stars» afsonalari</Link> maqolasida ko‘rib chiqqanmiz.</p>
      <h2 id="mod">«Premium ochilgan» ilova nega ishlamaydi?</h2>
      <p>Chunki obuna telefoningizdagi ilovada emas, Telegram’dagi akkauntingizda turadi. <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Premium FAQ</a> buni aniq aytadi: obuna akkauntga bog‘langan, ilovani o‘chirsangiz ham yo‘qolmaydi va barcha qurilmalaringizda ishlaydi. Yuklab olish tezligi cheklovi ham ilovada emas, Telegram tomonida olib tashlanadi.</p>
      <p>O‘zgartirilgan ilova eng ko‘pi bilan sizning ekraningizda Premium belgisini chizib qo‘yadi. Suhbatdoshingiz uni ko‘rmaydi, 4 GB’li fayl ham ketmaydi, chunki bu ruxsatni ilova emas, Telegram beradi.</p>
      <p>Xavfi esa haqiqiy. Bunday ilovaga kirganingizda unga yozishmalaringizni ham ochib berasiz. Telegram’ni App Store, Google Play yoki <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a> orqali o‘rnating. Telefoningizda norasmiy APK turgan bo‘lsa, uni o‘chiring va keyingi bo‘limdagi dastlabki ikki qadamni bajaring.</p>
      <h2 id="kod">Kodni berib qo‘ydim: hozir nima qilaman?</h2>
      <p>Vaqt hali siz tomonda, lekin tez harakat qiling. <a href={"https://core.telegram.org/method/account.resetAuthorization"} target="_blank" rel="noopener noreferrer">Telegram’ning texnik hujjatiga</a> ko‘ra, yangi kirgan seans 24 soat o‘tmaguncha boshqa seanslarni tugata olmaydi. Firibgar hozirgina kirgan bo‘lsa, u sizni chiqarib yubora olmaydi, siz esa uni chiqara olasiz.</p>
      <Steps>
        <Step title={"Begona seansni tugating"}>Sozlamalar → Qurilmalar bo‘limini oching. Tanimagan qurilmani yoping yoki o‘zingiznikidan boshqa hamma seansni birdan tugating.</Step>
        <Step title={"Ikki bosqichli tekshiruvni yoqing"}>Sozlamalar → Maxfiylik va xavfsizlik. Parolni ham aytib qo‘ygan bo‘lsangiz, uni almashtiring. Tiklash uchun faqat o‘zingiz kira oladigan e-pochtani yozing.</Step>
        <Step title={"Yaqinlaringizni ogohlantiring"}>Nomingizdan kelgan pul yoki kod so‘roviga javob berishmasin. Kimdir o‘zini siz deb tanishtirayotgan bo‘lsa, @NoToScam’ga yozing.</Step>
        <Step title={"Xabar ustidan shikoyat qiling"}>Android’da xabarni bosing, iPhone’da bosib turing va «Report»ni tanlang.</Step>
        <Step title={"Pul to‘lagan bo‘lsangiz, bankka yozing"}>Bank yoki to‘lov ilovasining yordam xizmatiga chek va yozishma skrinshotini yuboring. Qancha erta murojaat qilsangiz, shuncha yaxshi.</Step>
      </Steps>
      <p>Akkauntga umuman kira olmayapsizmi? <Link href="/blog/telegram-restore-akkauntni-tiklash-sahifasi">Telegram akkauntni tiklash</Link> maqolasidan boshlang. Keyingi safar uchun himoyani <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA va passkey qo‘llanmasi</Link> bilan kuchaytiring.</p>
      <h2 id="bepul">Premium’siz ham nimalar bepul?</h2>
      <p>Avval shuni tekshiring: sizga kerakli narsa bepul akkauntda bormi? Telegram yozishicha, Premium paydo bo‘lishidan oldingi hamma imkoniyat bepul qolgan. Ba’zi Premium afzalliklaridan obunasiz odam ham foydalanadi.</p>
      <CompareTable
        headers={["Nima kerak", "Bepul akkaunt", "Premium"]}
        rows={[
          ["Fayl yuborish", "2 GB gacha", "4 GB gacha"],
          ["4 GB’li faylni yuklab olish", "Mumkin, uni obunachi yuborgan bo‘lsa", "Mumkin"],
          ["Bulutli xotira, qo‘ng‘iroqlar, katta guruhlar", "Bor", "Bor"],
          ["Bir nechta qurilma va akkaunt", "Bor", "Bor"],
          ["Premium reaksiya qo‘yish", "Obunachi birinchi qo‘ygan bo‘lsa", "O‘zingiz boshlaysiz"],
          ["Telegram’ning kanallardagi reklamasi", "Ko‘rinishi mumkin", "Yashiriladi"],
        ]}
      />
      <p>O‘rtadagi ustun sizga yetsa, obuna shart emas. Qolgan farqlar <Link href="/blog/telegram-premium-arziydimi-foydalari">Premium puliga arziydimi</Link> maqolasida.</p>
      <h2 id="arzon">Pulini to‘lab, xavfsiz olish yo‘li</h2>
      <p>Telegram’ning o‘zida obuna App Store, Google Play yoki @PremiumBot orqali rasmiylashtiriladi. So‘mda, mahalliy karta bilan to‘lash qulay bo‘lsa, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali 3, 6 yoki 12 oylik Premium olish mumkin. StarsPaymee — mustaqil xizmat, u Telegram nomidan ish yuritmaydi.</p>
      <ul>
        <li>3 oy — {som(premium(3), "uz")}</li>
        <li>6 oy — {som(premium(6), "uz")}</li>
        <li>12 oy — {som(premium(12), "uz")}</li>
      </ul>
      <p>Bular bazaviy narxlar. To‘lov usuliga qarab ustama qo‘shilishi mumkin, shuning uchun yakuniy summani tasdiqlashdan oldin botda ko‘ring. 1 oylik Premium hozircha sotuvda yo‘q.</p>
      <p>Buyurtmada oluvchining @username’i yoziladi. Akkauntga kirish kerak emas: parol ham, kirish kodi ham so‘ralmaydi. Nomi o‘xshash botga kirib qolmaslik uchun havolani <Link href="/premium">Premium sahifamizdan</Link> oching. To‘lov qadamlari <Link href="/blog/telegram-premium-eng-oson-usul">UzCard yoki HUMO bilan Premium olish</Link> maqolasida.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/giveaways", label: "Telegram: Giveaways" },
          { href: "https://telegram.org/tos/p2pl", label: "Telegram: P2PL Terms" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/giveaways", label: "Telegram API: Giveaways and gifts" },
          { href: "https://core.telegram.org/method/account.resetAuthorization", label: "Telegram API: account.resetAuthorization" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Telegram Premium’ni rasman bepul beradimi?", answer: "Doimiy bepul tarif yo‘q. Telegram’ning o‘zi Premium kodini Android’dagi SMS dasturida qatnashgani uchun beradi: SMS haqini o‘zingiz to‘laysiz, raqamingiz esa begonalarga ko‘rinadi." },
  { question: "Telegram Premium konkurslari haqiqiymi?", answer: "Ha, agar konkurs Telegram’ning o‘z vositasi bilan kanalning o‘zida e’lon qilingan bo‘lsa. G‘olib tasodifiy tanlanadi, shuning uchun yutishni hech kim oldindan va’da qila olmaydi." },
  { question: "Konkursda yutsam, xabar qayerdan keladi?", answer: "«Telegram» nomli rasmiy xizmat chatidan, sovg‘a kodi bilan. Kanalda natijalar haqidagi xabar ham chiqadi. Notanish odamning shaxsiy xabari hech narsani isbotlamaydi." },
  { question: "Bot faqat telefon raqamimni so‘rasa, bu xavflimi?", answer: "Raqamning o‘zi bilan akkauntga kirib bo‘lmaydi. Xavf keyingi qadamda boshlanadi: bot Telegram’dan kelgan kodni so‘rasa, to‘xtang va uni bloklang." },
  { question: "Premium APK yoki mod ilova bepul obuna beradimi?", answer: "Yo‘q. Obunani ilova emas, Telegram’dagi akkauntingiz holati belgilaydi. Bunday ilova sizga obuna bermaydi, yozishmalaringizni esa o‘qishi mumkin." },
  { question: "Topshiriq bajarib yoki do‘st taklif qilib Premium olsa bo‘ladimi?", answer: "Telegram’ning rasmiy sahifalarida bunday yo‘l ko‘rsatilmagan. Haqiqiy konkursda kanalga obuna bo‘lish so‘ralishi mumkin, lekin bu shart konkurs postining o‘zida yozilgan bo‘ladi." },
  { question: "Sovg‘a qilingan Premium uchun kartamdan pul yechiladimi?", answer: "Yo‘q. Sovg‘a oldindan to‘langan va muddati tugagach o‘zi uzaymaydi." },
  { question: "Yutgan Premium’imni do‘stimga bersam bo‘ladimi?", answer: "Ha, sovg‘a kodi hali yoqilmagan bo‘lsa. Yoqilgandan keyin obuna boshqa akkauntga o‘tkazilmaydi." },
  { question: "Kodni berib qo‘ydim, lekin hech narsa o‘zgarmadi. Tinchlansam bo‘ladimi?", answer: "Yo‘q. Begona seans uzoq vaqt jim turishi mumkin. Sozlamalar → Qurilmalar bo‘limini tekshiring, notanish qurilmani yoping va ikki bosqichli tekshiruvni yoqing." },
  { question: "SMS dasturi O‘zbekistonda ishlaydimi?", answer: "Telegram shartlarida davlatlar ro‘yxati yo‘q, faqat dastur hamma mintaqada ham ochiq emasligi yozilgan. Android ilovangizda taklif chiqmasa, u siz uchun mavjud emas." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p><b>Да, но только если за подписку заплатил кто-то другой.</b> Premium может подарить друг, его можно выиграть в официальном розыгрыше канала или получить за участие в SMS-программе Telegram. Ни в одном из этих случаев не просят код входа, пароль или предоплату. Если просят, перед вами мошенники.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#haqiqat", label: "3 официальных способа получить Telegram Premium бесплатно" },
          { href: "#giveaway", label: "Как проходит официальный розыгрыш и где узнать о выигрыше" },
          { href: "#havola", label: "Подарочная ссылка настоящая? Проверка за 5 шагов" },
          { href: "#xavfli", label: "7 признаков поддельного «бесплатного Premium»" },
          { href: "#mod", label: "Почему не работает приложение с «открытым Premium»" },
          { href: "#kod", label: "Код уже отправлен: что делать прямо сейчас" },
          { href: "#bepul", label: "Что доступно и без Premium" },
          { href: "#arzon", label: "Как безопасно купить Premium, если подарка нет" },
        ]}
      />
      <h2 id="haqiqat">3 официальных способа получить Telegram Premium бесплатно</h2>
      <p>Premium — платная и необязательная подписка. <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Сам Telegram</a> называет её частью своей модели дохода, поэтому не раздаёт её всем подряд. Слово «бесплатно» верно в одном случае: подписку оплатил кто-то другой. Таких способов три.</p>
      <CompareTable
        headers={["Способ", "Кто платит", "Что нужно", "Учтите"]}
        rows={[
          ["Подарок", "Друг, родные или компания", "Ничего", "Даётся на срок"],
          ["Розыгрыш канала", "Владелец канала или группы", "Подписка и условия", "Решает случай"],
          ["SMS-программа", "Telegram", "Android, номер, оплата SMS", "Номер увидят чужие"],
        ]}
      />
      <h3>Подарок: от вас ничего не требуется</h3>
      <p>В приложении Telegram Premium дарят на 3, 6 или 12 месяцев, срок оплачивается заранее. Подарок появляется сообщением в чате с тем, кто его отправил. Привязывать карту и называть код не нужно. Точно так же компания может поощрить сотрудника, а команда — модератора. Порядок отправки описан в статье <Link href="/blog/telegram-premium-sovga-username-orqali">«Как подарить Premium по username»</Link>.</p>
      <h3>Розыгрыш: владелец канала платит заранее</h3>
      <p>Владелец канала или группы запускает розыгрыш встроенным инструментом Telegram. Он заранее оплачивает подписки и задаёт условия, а победителей случайно выбирает Telegram. Выигрыш никому не обещают, зато и за участие денег не берут.</p>
      <h3>SMS-программа: бесплатно, но в обмен на ваш номер</h3>
      <p>Об этом способе знают немногие. В программе <a href={"https://telegram.org/tos/p2pl"} target="_blank" rel="noopener noreferrer">Peer-to-Peer Login</a> владелец Android-смартфона соглашается, чтобы с его номера другим людям уходили SMS с кодами входа в Telegram. Когда набирается нужное число доставленных SMS, Telegram выдаёт код на Premium. Срок у него короткий, зато код можно отдать другу. До согласия прочитайте три условия:</p>
      <ul>
        <li>С вашего номера может уходить до 150 SMS в месяц. Платите за них вы, в том числе за международные.</li>
        <li>Получатель SMS видит ваш номер. В условиях прямо сказано, что Telegram не отвечает за последствия.</li>
        <li>Программа открыта не во всех регионах. Если в приложении нет такого предложения, для вас её сейчас нет.</li>
      </ul>
      <p>Программа работает в версии для Android, скачанной с сайта telegram.org. Вступают в неё внутри приложения, а не через бота или посредника.</p>
      <h2 id="giveaway">Как проходит официальный розыгрыш и где узнать о выигрыше</h2>
      <p>Розыгрыш выходит в канале или группе отдельным постом. В нём указаны число призов, время окончания и условия. По <a href={"https://telegram.org/blog/giveaways"} target="_blank" rel="noopener noreferrer">описанию Telegram</a>, организатор может допустить только новых подписчиков или жителей выбранных стран, а ещё попросить подписаться на несколько каналов.</p>
      <p>Когда срок выходит, всё происходит так:</p>
      <ul>
        <li>победителей случайно выбирает Telegram, а не владелец канала;</li>
        <li>в канале появляется сообщение с итогами;</li>
        <li>победителю приходит подарочный код из официального служебного чата «Telegram»;</li>
        <li>вы открываете ссылку с кодом и включаете Premium себе или отдаёте другу.</li>
      </ul>
      <p>Значит, для настоящего выигрыша не нужно писать незнакомцу, запускать бота или вводить карту. Личное сообщение «Вы победили, пришлите код для подтверждения» в этот порядок не вписывается.</p>
      <p>Есть одно исключение. Организатор вправе добавить к Premium другие призы. Их выдаёт он сам, а не Telegram. В таком случае отдельно проверьте канал: кто им владеет, открыты ли итоги прошлых розыгрышей, настоящие ли аккаунты у победителей.</p>
      <p>Зачем это каналу? Каждая разыгранная подписка приносит ему <Link href="/blog/telegram-kanal-boost-nima">4 буста</Link>. Розыгрыш выгоден и самому каналу, поэтому ваш код или карта ему не нужны.</p>
      <InlineCta text={"Выберите срок Telegram Premium"} product={{ kind: "premium", months: 3 }} />
      <h2 id="havola">Подарочная ссылка настоящая? Проверка за 5 шагов</h2>
      <Steps>
        <Step title={"Посмотрите, от кого она пришла"}>Выигрыш приходит из официального чата «Telegram», личный подарок появляется в чате с тем, кто его отправил. Если незнакомец пишет впервые, Telegram покажет его страну, время регистрации и ваши общие группы.</Step>
        <Step title={"Прочитайте адрес по буквам"}>Официальная ссылка с кодом выглядит как <code>t.me/giftcode/…</code>. Не открывайте другой домен и адрес, где слово «telegram» написано с ошибкой.</Step>
        <Step title={"Обратите внимание, где она открылась"}>Настоящая ссылка открывается внутри Telegram. Если в браузере появилась страница с полями для номера и кода, сразу закройте её.</Step>
        <Step title={"Сверьте данные о коде"}>Telegram может показать, кто выдал код, кому он предназначен, на какой срок и использован ли он. Название канала должно совпасть с розыгрышем, в котором вы участвовали.</Step>
        <Step title={"Проверьте результат в настройках"}>Если в разделе «Настройки» → Telegram Premium подписки нет, вам пока ничего не выдали. Не верьте обещанию «придёт через час, сначала пришлите код».</Step>
      </Steps>
      <p>Ссылки на обычные и NFT-подарки выглядят иначе. Для них есть отдельная инструкция: <Link href="/blog/telegram-gift-havolasini-tekshirish">как проверить ссылку на подарок</Link>.</p>
      <h2 id="xavfli">7 признаков поддельного «бесплатного Premium»</h2>
      <p>Сценарий обычно один и тот же. В группе появляется пост о «праздничной акции» со ссылкой на бота. Бот просит сначала номер телефона, а затем цифры, которые только что прислал Telegram. Эти цифры и есть код входа в ваш аккаунт.</p>
      <p>Мошеннику нужен не Premium, а ваш аккаунт. Через него можно просить деньги у знакомых, захватить ваш канал или потратить Stars с баланса. Одного признака из списка достаточно, чтобы остановиться:</p>
      <ul>
        <li><b>Просят код входа.</b> <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ Telegram</a> советует не сообщать его никому, в том числе другим сервисам и приложениям.</li>
        <li><b>Просят пароль или сканирование QR-кода.</b> Telegram никогда не спрашивает пароль двухэтапной проверки. Отсканировав чужой QR-код, вы можете подключить к аккаунту постороннее устройство.</li>
        <li><b>Сначала платите вы.</b> За «активацию», «налог» или «доставку». И в подарке, и в розыгрыше всё уже оплачено.</li>
        <li><b>Нужно установить другое приложение.</b> Присылают APK с «открытым Premium» или файл «новой версии Telegram».</li>
        <li><b>Войти просят вне Telegram.</b> Сайт похож на Telegram, но ждёт номер и код в браузере.</li>
        <li><b>Условия нет в посте о розыгрыше.</b> Бот обещает Premium за подписку на десять каналов или приглашение друзей, а официальный пост показать не может.</li>
        <li><b>Вас торопят.</b> «Осталось 10 минут», «последние три места». У официального розыгрыша время окончания указано в самом посте.</li>
      </ul>
      <Notice label={"Важно"}>Telegram советует относиться к ботам как к незнакомцам: как бы вежливо они ни просили, не давайте им пароли, коды Telegram и номера банковских счетов.</Notice>
      <p>Такие же схемы со звёздами разобраны в статье <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">о мифах про «бесплатные Stars»</Link>.</p>
      <h2 id="mod">Почему не работает приложение с «открытым Premium»</h2>
      <p>Потому что подписка хранится не в приложении на телефоне, а в вашем аккаунте Telegram. <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">FAQ о Premium</a> говорит об этом прямо: подписка привязана к аккаунту, не исчезает после удаления приложения и действует на всех ваших устройствах. Ограничение скорости загрузки тоже снимается на стороне Telegram, а не в приложении.</p>
      <p>Изменённое приложение в лучшем случае нарисует значок Premium на вашем экране. Собеседник его не увидит, и файл на 4 ГБ не отправится: разрешение даёт Telegram, а не приложение.</p>
      <p>Зато риск настоящий. Войдя в такое приложение, вы открываете ему и свою переписку. Устанавливайте Telegram из App Store, Google Play или со страницы <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>. Если на телефоне уже стоит неофициальный APK, удалите его и выполните первые два шага из следующего раздела.</p>
      <h2 id="kod">Код уже отправлен: что делать прямо сейчас</h2>
      <p>Время пока на вашей стороне, но действуйте быстро. По <a href={"https://core.telegram.org/method/account.resetAuthorization"} target="_blank" rel="noopener noreferrer">технической документации Telegram</a>, новый сеанс не может завершать другие сеансы, пока не пройдёт 24 часа. Если мошенник вошёл только что, выгнать вас он не может, а вы его можете.</p>
      <Steps>
        <Step title={"Завершите чужой сеанс"}>Откройте «Настройки» → «Устройства». Закройте незнакомое устройство или сразу завершите все сеансы, кроме своего.</Step>
        <Step title={"Включите двухэтапную проверку"}>«Настройки» → «Конфиденциальность». Если вы сообщили и пароль, смените его. Для восстановления укажите почту, к которой есть доступ только у вас.</Step>
        <Step title={"Предупредите близких"}>Пусть не отвечают на просьбы о деньгах или кодах от вашего имени. Если кто-то выдаёт себя за вас, напишите @NoToScam.</Step>
        <Step title={"Пожалуйтесь на сообщение"}>На Android нажмите на сообщение, на iPhone удерживайте его и выберите «Пожаловаться».</Step>
        <Step title={"Если вы заплатили, напишите в банк"}>Отправьте в поддержку банка или платёжного приложения чек и скриншоты переписки. Чем раньше, тем лучше.</Step>
      </Steps>
      <p>Совсем не получается войти? Начните со статьи <Link href="/blog/telegram-restore-akkauntni-tiklash-sahifasi">о восстановлении аккаунта Telegram</Link>. А на будущее усильте защиту по <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">инструкции о 2FA и passkey</Link>.</p>
      <h2 id="bepul">Что доступно и без Premium</h2>
      <p>Сначала проверьте, нет ли нужной функции в бесплатном аккаунте. По словам Telegram, всё, что было до появления Premium, осталось бесплатным. А некоторыми преимуществами Premium пользуются и люди без подписки.</p>
      <CompareTable
        headers={["Что нужно", "Бесплатный аккаунт", "Premium"]}
        rows={[
          ["Отправка файла", "до 2 ГБ", "до 4 ГБ"],
          ["Скачать файл на 4 ГБ", "Можно, если его отправил подписчик", "Можно"],
          ["Облако, звонки, большие группы", "Есть", "Есть"],
          ["Несколько устройств и аккаунтов", "Есть", "Есть"],
          ["Премиум-реакция", "Если подписчик поставил её первым", "Ставите сами"],
          ["Реклама Telegram в каналах", "Может показываться", "Скрыта"],
        ]}
      />
      <p>Если среднего столбца вам хватает, подписка не нужна. Остальные отличия — в статье <Link href="/blog/telegram-premium-arziydimi-foydalari">«Стоит ли Telegram Premium своих денег»</Link>.</p>
      <h2 id="arzon">Как безопасно купить Premium, если подарка нет</h2>
      <p>В самом Telegram подписку оформляют через App Store, Google Play или @PremiumBot. Если удобнее платить в сумах местной картой, Premium на 3, 6 или 12 месяцев можно купить через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee — независимый сервис, он не действует от имени Telegram.</p>
      <ul>
        <li>3 месяца — {som(premium(3), "ru")}</li>
        <li>6 месяцев — {som(premium(6), "ru")}</li>
        <li>12 месяцев — {som(premium(12), "ru")}</li>
      </ul>
      <p>Это базовые цены. В зависимости от способа оплаты может добавляться наценка, поэтому до подтверждения проверьте итоговую сумму в боте. Подписки на 1 месяц сейчас нет в продаже.</p>
      <p>В заказе указывают @username получателя. Входить в аккаунт не нужно: ни пароль, ни код входа не спрашивают. Чтобы не попасть к боту с похожим именем, открывайте ссылку <Link href="/premium">на нашей странице Premium</Link>. Шаги оплаты — в статье <Link href="/blog/telegram-premium-eng-oson-usul">«Как купить Premium с UzCard или HUMO»</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/giveaways", label: "Telegram: Giveaways" },
          { href: "https://telegram.org/tos/p2pl", label: "Telegram: P2PL Terms" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/giveaways", label: "Telegram API: Giveaways and gifts" },
          { href: "https://core.telegram.org/method/account.resetAuthorization", label: "Telegram API: account.resetAuthorization" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Раздаёт ли Telegram Premium бесплатно официально?", answer: "Постоянного бесплатного тарифа нет. Сам Telegram выдаёт код на Premium за участие в SMS-программе для Android: за SMS платите вы, а ваш номер видят незнакомые люди." },
  { question: "Розыгрыши Telegram Premium настоящие?", answer: "Да, если розыгрыш запущен встроенным инструментом Telegram в самом канале. Победителей выбирают случайно, поэтому заранее выигрыш не может обещать никто." },
  { question: "Откуда придёт сообщение, если я выиграю?", answer: "Из официального служебного чата «Telegram», вместе с подарочным кодом. В канале тоже появится сообщение с итогами. Личное сообщение от незнакомца ничего не доказывает." },
  { question: "Опасно ли, если бот просит только номер телефона?", answer: "По одному номеру в аккаунт не войти. Опасность начинается на следующем шаге: если бот просит код, который прислал Telegram, остановитесь и заблокируйте его." },
  { question: "Даёт ли Premium APK или мод бесплатную подписку?", answer: "Нет. Подписку определяет статус аккаунта в Telegram, а не приложение. Premium такое приложение не даст, а прочитать вашу переписку может." },
  { question: "Можно ли получить Premium за задания или приглашение друзей?", answer: "На официальных страницах Telegram такого способа нет. В настоящем розыгрыше могут попросить подписаться на канал, но это условие указано в самом посте." },
  { question: "Спишут ли деньги с моей карты за подаренный Premium?", answer: "Нет. Подарок оплачен заранее и по окончании срока сам не продлевается." },
  { question: "Можно ли отдать выигранный Premium другу?", answer: "Да, пока подарочный код не активирован. После активации подписку нельзя перенести на другой аккаунт." },
  { question: "Код уже отправлен, но ничего не изменилось. Можно не волноваться?", answer: "Нет. Чужой сеанс может долго ничем себя не выдавать. Проверьте «Настройки» → «Устройства», закройте незнакомое устройство и включите двухэтапную проверку." },
  { question: "Работает ли SMS-программа в Узбекистане?", answer: "В условиях Telegram нет списка стран, сказано лишь, что программа открыта не во всех регионах. Если в приложении для Android нет такого предложения, вам она недоступна." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p><b>Yes, but only when someone else has paid for it.</b> A friend can gift you Premium, you can win it in a channel’s official giveaway, or you can earn it through Telegram’s own SMS program. None of these ask for a login code, a password or a payment up front. If someone does, it is a scam.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#haqiqat", label: "3 official ways to get Telegram Premium for free" },
          { href: "#giveaway", label: "How an official giveaway works and where a win shows up" },
          { href: "#havola", label: "Is the gift link real? Check it in 5 steps" },
          { href: "#xavfli", label: "7 signs of a fake “free Premium” offer" },
          { href: "#mod", label: "Why a “Premium unlocked” app cannot work" },
          { href: "#kod", label: "You already shared the code: what to do now" },
          { href: "#bepul", label: "What you get without Premium" },
          { href: "#arzon", label: "How to pay for Premium safely" },
        ]}
      />
      <h2 id="haqiqat">3 official ways to get Telegram Premium for free</h2>
      <p>Premium is an optional paid subscription. <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram itself</a> describes it as part of how the app earns money, so it is not handed out to everyone. “Free” is accurate in one case only: somebody else covered the cost. There are three ways that happens.</p>
      <CompareTable
        headers={["Way", "Who pays", "What you need", "What to expect"]}
        rows={[
          ["Gift", "A friend, relative, employer or team", "Nothing", "It does not renew by itself"],
          ["Channel giveaway", "The channel or group owner", "To join and meet the conditions", "Winners are picked at random"],
          ["SMS program (P2PL)", "Telegram", "Android, your number and SMS costs", "Strangers will see your number"],
        ]}
      />
      <h3>A gift: nothing is asked of you</h3>
      <p>Inside Telegram, Premium is gifted as a prepaid subscription for 3, 6 or 12 months. It shows up as a gift message in your chat with the person who sent it. You do not link a card or read out a code. A company can reward an employee the same way, and a team can thank a moderator. The sending steps are in <Link href="/blog/telegram-premium-sovga-username-orqali">how to gift Premium by username</Link>.</p>
      <h3>A giveaway: the owner pays in advance</h3>
      <p>The channel or group owner uses Telegram’s built-in giveaway tool. They pay for the subscriptions first and set the conditions, then Telegram picks the winners at random. Nobody can promise you a win, but nobody charges you to enter either.</p>
      <h3>The SMS program: free, in exchange for your number</h3>
      <p>Few people know about this one. In the <a href={"https://telegram.org/tos/p2pl"} target="_blank" rel="noopener noreferrer">Peer-to-Peer Login program</a>, an Android user agrees to let Telegram send login codes to other people by SMS from their number. Once enough messages have been delivered, Telegram rewards them with a Premium code. The subscription it opens is short, but you can pass the code to a friend. Read three conditions before you agree:</p>
      <ul>
        <li>Up to 150 SMS a month may go out from your number. You pay for them, international messages included.</li>
        <li>Whoever receives the SMS can see your number. The terms say Telegram is not liable for what follows.</li>
        <li>It is not open in every region. If your app shows no such offer, the program is not available to you now.</li>
      </ul>
      <p>It works in the Android app downloaded from telegram.org. You join inside the app, never through a bot or a middleman.</p>
      <h2 id="giveaway">How an official giveaway works and where a win shows up</h2>
      <p>A giveaway appears in the channel or group as its own post, with the number of prizes, the end time and the conditions. According to <a href={"https://telegram.org/blog/giveaways"} target="_blank" rel="noopener noreferrer">Telegram’s announcement</a>, the organizer can limit it to new subscribers or to certain countries, and can ask you to join several other channels.</p>
      <p>When the time is up, this is what happens:</p>
      <ul>
        <li>Telegram, not the channel owner, picks the winners at random;</li>
        <li>a message with the results appears in the channel;</li>
        <li>the winner gets a gift code from the official “Telegram” service chat;</li>
        <li>you open the code link and turn on Premium for yourself or pass it to a friend.</li>
      </ul>
      <p>So a real win never requires you to message a stranger, start a bot or enter a card. A private message saying “You won, send the code to confirm” does not fit this process.</p>
      <p>There is one exception. The organizer may add other prizes on top of Premium. Those come from the organizer, not from Telegram. In that case, look at the channel itself: who runs it, whether past results are public, and whether the winners are real accounts.</p>
      <p>What does the channel get out of it? Every subscription given away earns it 4 boosts. The giveaway already pays off for the channel, so it has no use for your code or your card.</p>
      <InlineCta text={"Choose a Telegram Premium plan"} product={{ kind: "premium", months: 3 }} />
      <h2 id="havola">Is the gift link real? Check it in 5 steps</h2>
      <Steps>
        <Step title={"See who sent it"}>A giveaway win comes from the official “Telegram” chat, and a personal gift appears in your chat with the sender. When a stranger writes for the first time, Telegram shows their country, when they joined and the groups you share.</Step>
        <Step title={"Read the address letter by letter"}>An official code link looks like <code>t.me/giftcode/…</code>. Do not open another domain or an address where “telegram” is misspelled.</Step>
        <Step title={"Notice where it opens"}>A real link opens inside Telegram. If a browser page asks for your number and a code, close it at once.</Step>
        <Step title={"Compare the details of the code"}>Telegram can tell who issued a code, who it was meant for, how long it lasts and whether it has been used. The channel name should match the giveaway you joined.</Step>
        <Step title={"Confirm it in Settings"}>If Settings → Telegram Premium shows no subscription, you have not received anything yet. Do not believe “it arrives in an hour, send the code first”.</Step>
      </Steps>
      <p>Links to regular and NFT gifts look different. For those, see <Link href="/blog/telegram-gift-havolasini-tekshirish">how to check a gift link</Link>.</p>
      <h2 id="xavfli">7 signs of a fake “free Premium” offer</h2>
      <p>The script is usually the same. A post about a “holiday promotion” lands in a group with a link to a bot. The bot asks for your phone number, then for the digits Telegram has just sent you. Those digits are the login code to your account.</p>
      <p>The scammer wants your account, not Premium. With it they can ask your contacts for money, take over your channel or spend the Stars on your balance. Any one of these signs is reason enough to stop:</p>
      <ul>
        <li><b>They ask for a login code.</b> The <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> says never to share it with anyone, including other services and apps.</li>
        <li><b>They ask for a password or a QR scan.</b> Telegram never asks for your 2-Step Verification password. Scanning someone else’s QR code can connect their device to your account.</li>
        <li><b>You pay first.</b> For “activation”, “tax” or “delivery”. In a real gift or giveaway, everything is already paid for.</li>
        <li><b>You have to install another app.</b> They send an APK with “Premium unlocked” or a file called “new Telegram version”.</li>
        <li><b>You are asked to log in outside Telegram.</b> The site looks like Telegram but wants your number and code in a browser.</li>
        <li><b>The condition is not in the giveaway post.</b> A bot promises Premium for joining ten channels or inviting friends, yet cannot show you an official giveaway post.</li>
        <li><b>They rush you.</b> “10 minutes left”, “the last three spots”. An official giveaway shows its end time in the post itself.</li>
      </ul>
      <Notice label={"Important"}>Telegram advises treating any bot as a stranger: do not give it passwords, Telegram codes or bank account numbers, however nicely it asks.</Notice>
      <p>The same tricks are used with Stars. We took them apart in <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">the “free Stars” myths</Link>.</p>
      <h2 id="mod">Why a “Premium unlocked” app cannot work</h2>
      <p>Because the subscription lives in your Telegram account, not in the app on your phone. The <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Premium FAQ</a> is clear about it: the subscription is linked to your account, survives uninstalling the app and works on all your devices. Even the download speed limit is lifted on Telegram’s side, not in the app.</p>
      <p>At best, a modified app draws a Premium badge on your own screen. The person you are chatting with will not see it, and a 4 GB file will not go through, because Telegram grants that permission, not the app.</p>
      <p>The risk, however, is real. When you log in to such an app, you also open your chats to it. Install Telegram from the App Store, Google Play or <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>. If an unofficial APK is already on your phone, delete it and do the first two steps in the next section.</p>
      <h2 id="kod">You already shared the code: what to do now</h2>
      <p>Time is still on your side, but move fast. According to <a href={"https://core.telegram.org/method/account.resetAuthorization"} target="_blank" rel="noopener noreferrer">Telegram’s technical documentation</a>, a new session cannot end other sessions until 24 hours have passed. If the scammer has only just logged in, they cannot throw you out, but you can throw them out.</p>
      <Steps>
        <Step title={"End the unknown session"}>Open Settings → Devices. Close the device you do not recognize, or end every session except your own at once.</Step>
        <Step title={"Turn on 2-Step Verification"}>Settings → Privacy and Security. If you gave away the password too, change it. For recovery, use an email only you can open.</Step>
        <Step title={"Warn the people close to you"}>They should ignore requests for money or codes sent in your name. If someone is pretending to be you, contact @NoToScam.</Step>
        <Step title={"Report the message"}>On Android tap the message, on iPhone press and hold it, then choose “Report”.</Step>
        <Step title={"If you paid, contact your bank"}>Send the bank or payment app support your receipt and screenshots of the chat. The sooner, the better.</Step>
      </Steps>
      <p>Cannot log in at all? Start with <Link href="/blog/telegram-restore-akkauntni-tiklash-sahifasi">how to restore a Telegram account</Link>. For next time, strengthen your account with the <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA and passkey guide</Link>.</p>
      <h2 id="bepul">What you get without Premium</h2>
      <p>First check whether the feature you need is already in a free account. Telegram says everything that existed before Premium is still free. Some Premium perks also reach people who do not subscribe.</p>
      <CompareTable
        headers={["What you need", "Free account", "Premium"]}
        rows={[
          ["Sending a file", "up to 2 GB", "up to 4 GB"],
          ["Downloading a 4 GB file", "Yes, if a subscriber sent it", "Yes"],
          ["Cloud storage, calls, large groups", "Yes", "Yes"],
          ["Several devices and accounts", "Yes", "Yes"],
          ["Premium reaction", "If a subscriber added it first", "You can start it"],
          ["Telegram’s ads in channels", "May appear", "Hidden"],
        ]}
      />
      <p>If the middle column covers your needs, you do not need a subscription. The other differences are in <Link href="/blog/telegram-premium-arziydimi-foydalari">is Telegram Premium worth the money</Link>.</p>
      <h2 id="arzon">How to pay for Premium safely</h2>
      <p>In Telegram itself, you subscribe through the App Store, Google Play or @PremiumBot. If paying in som with a local card suits you better, you can get Premium for 3, 6 or 12 months through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee is an independent service and does not act on behalf of Telegram.</p>
      <ul>
        <li>3 months — {som(premium(3), "en")}</li>
        <li>6 months — {som(premium(6), "en")}</li>
        <li>12 months — {som(premium(12), "en")}</li>
      </ul>
      <p>These are base prices. Some payment methods add a surcharge, so check the final amount in the bot before you confirm. The one-month plan is currently unavailable.</p>
      <p>An order needs the recipient’s @username. Nobody has to log in to the account, and neither a password nor a login code is requested. To avoid a bot with a similar name, open the link <Link href="/premium">from our Premium page</Link>. The payment steps are in <Link href="/blog/telegram-premium-eng-oson-usul">how to buy Premium with UzCard or HUMO</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/giveaways", label: "Telegram: Giveaways" },
          { href: "https://telegram.org/tos/p2pl", label: "Telegram: P2PL Terms" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/giveaways", label: "Telegram API: Giveaways and gifts" },
          { href: "https://core.telegram.org/method/account.resetAuthorization", label: "Telegram API: account.resetAuthorization" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Does Telegram officially give Premium away for free?", answer: "There is no permanent free plan. Telegram itself issues a Premium code for taking part in its SMS program on Android: you pay for the messages, and strangers can see your number." },
  { question: "Are Telegram Premium giveaways real?", answer: "Yes, when the giveaway runs in the channel itself through Telegram’s own tool. Winners are picked at random, so nobody can promise a win in advance." },
  { question: "Where does the message come from if I win?", answer: "From the official “Telegram” service chat, together with a gift code. A results message also appears in the channel. A private message from a stranger proves nothing." },
  { question: "Is it dangerous if a bot asks only for my phone number?", answer: "A number alone does not open your account. The danger is the next step: if the bot asks for the code Telegram sent you, stop and block it." },
  { question: "Does a Premium APK or mod give a free subscription?", answer: "No. Your account status on Telegram decides that, not the app. Such an app cannot give you Premium, but it may be able to read your chats." },
  { question: "Can I earn Premium by doing tasks or inviting friends?", answer: "Telegram’s official pages describe no such way. A real giveaway may ask you to join a channel, but that condition is written in the giveaway post itself." },
  { question: "Will my card be charged for gifted Premium?", answer: "No. The gift is prepaid and does not renew when it ends." },
  { question: "Can I give the Premium I won to a friend?", answer: "Yes, as long as the gift code has not been activated. After activation, the subscription cannot move to another account." },
  { question: "I shared the code but nothing has changed. Can I relax?", answer: "No. An unknown session can stay quiet for a long time. Check Settings → Devices, close the device you do not recognize and turn on 2-Step Verification." },
  { question: "Does the SMS program work in Uzbekistan?", answer: "Telegram’s terms contain no list of countries. They only say the program is not available in every region. If your Android app shows no such offer, it is not available to you." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 31,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Binafsharang bantli sovg‘a qutisi va atrofga sochilgan konfetti",
      ru: "Подарочная коробка с фиолетовым бантом и рассыпанное конфетти",
      en: "Gift box with a purple bow and scattered confetti",
    },
    credit: { label: "Sarah Pflug / Burst", href: "https://www.shopify.com/stock-photos/photos/wrapped-present" },
  },
  category: "Premium",
  type: "problem",
  datePublished: "2026-07-05",
  dateModified: "2026-12-24",
  keywords: ["telegram premium bepul olish","bepul telegram premium","telegram premium olish free","tekin telegram premium","telegram premium konkurs","telegram premium giveaway","telegram premium apk","telegram premium бесплатно","как получить телеграм премиум бесплатно","free telegram premium","telegram premium scam"],
  locales: {
    uz: {
      title: "Telegram Premium bepul olish: 3 rasmiy yo‘l, 7 xavf belgisi",
      excerpt: "Premium’ni o‘zingiz pul to‘lamay olishning uchta rasmiy yo‘li bor. Qolgan takliflar ko‘pincha akkauntingizni o‘g‘irlash uchun qilinadi. Ularni qanday ajratish va kodni berib qo‘yganda nima qilishni ko‘rib chiqamiz.",
      metaTitle: { absolute: "Telegram Premium bepul olish: 3 rasmiy yo‘l, 7 xavf belgisi" },
      metaDescription: "Telegram Premium’ni bepul olishning 3 rasmiy yo‘li, soxta taklifning 7 belgisi, sovg‘a havolasini tekshirish va kodni berib qo‘yganda qilinadigan ishlar.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      answerPlans: "premium",
      Body: UzBody,
      ctaHeading: "Telegram Premium muddatini tanlang",
      ctaBody: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. 3, 6 yoki 12 oylik obuna uchun oluvchining @username’ini kiriting.",
      faq: faqUz,
    },
    ru: {
      title: "Telegram Premium бесплатно: 3 способа и 7 признаков обмана",
      excerpt: "Не платить за Premium самому можно тремя официальными способами. Остальные предложения чаще всего нужны, чтобы украсть ваш аккаунт. Разбираем, как их отличить и что делать, если код уже отправлен.",
      metaTitle: { absolute: "Telegram Premium бесплатно: 3 способа и 7 признаков обмана" },
      metaDescription: "Как получить Telegram Premium бесплатно: подарок, официальный розыгрыш и SMS-программа. 7 признаков обмана и что делать, если вы уже отправили код.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выберите срок Telegram Premium",
      ctaBody: "В StarsPaymee подписка на 1 месяц пока недоступна. Для подписки на 3, 6 или 12 месяцев укажите @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "Free Telegram Premium: 3 Official Ways and 7 Scam Signs",
      excerpt: "There are three official ways to get Premium without paying yourself. Most other offers are after your account. Here is how to tell them apart and what to do if you have already shared the code.",
      metaTitle: { absolute: "Free Telegram Premium: 3 Official Ways and 7 Scam Signs" },
      metaDescription: "How to get Telegram Premium for free: gifts, official giveaways and the SMS program. Learn 7 scam signs and what to do if you have shared a code.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Choose a Telegram Premium plan",
      ctaBody: "The one-month plan is currently unavailable at StarsPaymee. Enter the recipient’s @username to buy Premium for 3, 6 or 12 months.",
      faq: faqEn,
    },
  },
};
