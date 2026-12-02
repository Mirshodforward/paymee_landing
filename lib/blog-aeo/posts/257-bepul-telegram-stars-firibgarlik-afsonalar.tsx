import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "bepul-telegram-stars-firibgarlik-afsonalar";

/**
 * «Bepul Telegram Stars» firibgarlikmi? 6 afsona va balansni himoyalash
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: «Bepul Stars» generatori, Stars'ni ikki baravar qiluvchi bot yoki «siz yutdingiz» xabariga duch kelgan Telegram foydalanuvchisi «bepul telegram stars firibgarlik» deb qidirib, bu aldov ekanini tekshirmoqchi va balansini himoya qilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://telegram.org/faq
 *   https://telegram.org/tos/stars
 *   https://core.telegram.org/api/giveaways
 *   https://telegram.org/blog/star-giveaways-iv-in-browser
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Ha, «bepul Stars» generatori, Stars’ni ikki baravar qiladigan bot va «siz yutdingiz» degan shaxsiy xabar odatda aldov bo‘ladi. Ularning maqsadi — akkauntingiz, pulingiz yoki balansingizdagi Stars. Telegram shartlariga ko‘ra Stars ilova ichida xarid qilinadi, Telegram FAQ esa kirish kodini hech kimga bermaslikni aytadi. Haqiqiy giveaway yutug‘i g‘olibga avtomatik tushadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#bepul-stars-vadasini-qanday-tanib", label: "«Bepul Stars» va’dasini qanday tanib olish mumkin?" },
          { href: "#afsona-1-2-stars-generatori", label: "Afsona 1–2: «Stars generatori» va «kod bersangiz Stars tushadi»" },
          { href: "#afsona-3-4-starsni-ikki", label: "Afsona 3–4: Stars’ni ikki baravar qilish va «Stars’ingizni sotib olamiz»" },
          { href: "#afsona-5-siz-giveawayda-yutdingiz", label: "Afsona 5: «Siz giveaway’da yutdingiz» xabari haqiqiymi?" },
          { href: "#afsona-6-arzon-dokondan-olaman", label: "Afsona 6: «Arzon do‘kondan olaman, adashsam qaytarib olaman»" },
          { href: "#akkaunt-va-stars-balansini-qanday", label: "Akkaunt va Stars balansini qanday himoyalaysiz?" },
          { href: "#aldanib-qolgan-bolsangiz-birinchi-navbatda", label: "Aldanib qolgan bo‘lsangiz, birinchi navbatda nima qilasiz?" },
          { href: "#starsni-somda-xavfsiz-qanday-olish", label: "Stars’ni so‘mda xavfsiz qanday olish mumkin?" },
        ]}
      />
      <h2 id="bepul-stars-vadasini-qanday-tanib">«Bepul Stars» va’dasini qanday tanib olish mumkin?</h2>
      <p>Telegram kanallarida tarqalgan bunday xabarlar har xil ko‘rinishda keladi: sayt, bot, mini ilova yoki «do‘st» tashlagan havola. Shakli har xil bo‘lsa ham, belgilari deyarli bir xil:</p>
      <ul>
        <li><b>Kod yoki parol so‘raladi.</b> Telegram yuborgan kirish kodini yoki ikki bosqichli tekshiruv parolini botga, saytga yoki odamga yuborishni talab qilishadi.</li>
        <li><b>Avval siz to‘laysiz.</b> «Yutuqni olish uchun komissiya», «aktivatsiya to‘lovi» yoki «avval ozroq Stars yuboring» kabi shartlar qo‘yiladi.</li>
        <li><b>Shoshiltirishadi.</b> «Vaqt tugayapti», «oxirgi o‘rinlar» degan iboralar bilan o‘ylashga vaqt qoldirishmaydi.</li>
        <li><b>Telegram’dan tashqariga olib chiqishadi.</b> Havola noma’lum saytga olib boradi, u yerda raqam va kod so‘raladi.</li>
        <li><b>Notanish akkauntdan shaxsiy xabar keladi.</b> Hech qayerda qatnashmagan bo‘lsangiz ham, sizni «g‘olib» deb yozishadi.</li>
      </ul>
      <p>Notanish odam yozganda Telegram chatda u haqda ma’lumot ko‘rsatadi. <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> bu ma’lumot firibgarlikni javob berishdan oldin sezishga yordam berishini aytadi. Javob yozishdan oldin shu qismni o‘qib chiqing.</p>
      <Notice label={"Muhim"}>Telegram hujjatlarida «Stars generatori» yoki «ikki baravar qiluvchi bot» nomma-nom firibgarlik deb atalmagan. Quyidagi xulosalar shu va’dalarni Telegram’ning rasmiy qoidalari bilan solishtirishga asoslangan.</Notice>
      <h2 id="afsona-1-2-stars-generatori">Afsona 1–2: «Stars generatori» va «kod bersangiz Stars tushadi»</h2>
      <h3>Afsona 1: sayt akkauntingizga Stars «generatsiya» qiladi</h3>
      <p>Hech qanday sayt Stars’ni yo‘qdan yaratib bera olmaydi. <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars shartlariga</a> ko‘ra, Stars iOS va Android’dagi Telegram ilovalari ichida xarid orqali olinadi. Telegram FAQ’da ham ular App Store yoki Google Play’da odatiy to‘lov usuli bilan sotib olinishi aytilgan.</p>
      <p>«Username’ingizni yozing, akkauntingizga Stars generatsiya qilamiz» degan sahifa bu yo‘llarning birortasiga ham tayanmaydi. Bunday sahifa keyingi qadamda raqam va kodni so‘rashi, reklama ko‘rsatishi yoki «tekshiruv to‘lovi» olishi mumkin.</p>
      <h3>Afsona 2: kodni botga yuborsangiz, Stars tushadi</h3>
      <p>Bu eng xavfli sxema, chunki uning oxirida akkauntni yo‘qotasiz. Ssenariy odatda shunday bo‘ladi:</p>
      <Steps>
        <Step title={"Bot raqamingizni so‘raydi"}>go‘yo Stars’ni aynan sizning akkauntingizga ulash uchun.</Step>
        <Step title={"Telegram’dan kod keladi"}>chunki shu paytda kimdir sizning raqamingiz bilan akkauntga kirishga urinyapti.</Step>
        <Step title={"Bot kodni so‘raydi"}>«tasdiqlash uchun» deb.</Step>
        <Step title={"Kod yuborilgach"}>begona odam akkauntingizga kiradi, Stars esa tushmaydi.</Step>
      </Steps>
      <p>Telegram FAQ kirish kodini hech kimga, hatto boshqa xizmat va ilovalarga ham bermaslikni aytadi. Kodni yuborish — akkaunt kalitini begonaga berish bilan teng. Siz so‘ramagan kod kelsa, uni bosib «Report»ni tanlang — shu bilan Telegram’ning o‘zida shikoyat qilasiz.</p>
      <p>Stars’ni pulsiz olishning qonuniy yo‘llari bor-yo‘qligi haqida <Link href="/blog/telegram-stars-bepul-olish-mumkinmi">bepul Stars olish mumkinmi</Link> maqolasida yozganmiz.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="afsona-3-4-starsni-ikki">Afsona 3–4: Stars’ni ikki baravar qilish va «Stars’ingizni sotib olamiz»</h2>
      <h3>Afsona 3: «100 Stars yuboring — 200 qaytaramiz»</h3>
      <p>Biz ko‘rib chiqqan Telegram hujjatlarida Stars’ni ko‘paytiradigan hech qanday mexanizm tilga olinmagan. Bunday bot yoki akkaunt sizdan sovg‘a, pullik post yoki boshqa yo‘l bilan Stars yuborishni so‘raydi. Keyin yo javob bermaydi, yo «ko‘proq yuborsangiz, hammasi birga qaytadi» deydi. Birinchi kichik «qaytarim» ham sizni kattaroq summa yuborishga undash uchun berilishi mumkin.</p>
      <p>Stars shartlarida yozilishicha, Stars sotuvi yakuniy hisoblanadi: Telegram hatto keraksiz yoki adashib qilingan xarid uchun ham pul qaytarmaydi. Firibgarga ketgan Stars’ni bir tugma bilan qaytarib olishga umid qilmang.</p>
      <h3>Afsona 4: «Balansingizdagi Stars’ni naqdga almashtiramiz»</h3>
      <p>Stars shartlari shaxsiy balansdagi Stars’ni sotish, yechib olish yoki boshqaga o‘tkazishni taqiqlaydi. Shuning uchun «Stars’ingizni so‘mga sotib olamiz» degan taklif qoidaga zid. Bunday kelishuvda xaridor pul to‘lamay qolsa, sizni himoya qiladigan yo‘l deyarli bo‘lmaydi.</p>
      <Notice label={"Muhim"}>StarsPaymee Stars va sovg‘alarni foydalanuvchilardan sotib olmaydi. Kimdir shu nom bilan «Stars’ingizni sotib olamiz» desa, bu soxta taklif.</Notice>
      <p>Bot yoki mini ilova halol ishlamayapti deb o‘ylasangiz, avval uning o‘ziga yozing. Natija bo‘lmasa, Stars shartlarida ko‘rsatilgan Telegram boti orqali shikoyat yuborish mumkin.</p>
      <h2 id="afsona-5-siz-giveawayda-yutdingiz">Afsona 5: «Siz giveaway’da yutdingiz» xabari haqiqiymi?</h2>
      <p>Stars giveaway’lari haqiqatan ham bor. <a href={"https://telegram.org/blog/star-giveaways-iv-in-browser"} target="_blank" rel="noopener noreferrer">Telegram blogida</a> yozilishicha, kanal va guruh egalari ularni o‘z hamjamiyatini targ‘ib qilish uchun o‘tkazadi. <a href={"https://core.telegram.org/api/giveaways"} target="_blank" rel="noopener noreferrer">Telegram API hujjatiga</a> ko‘ra, g‘oliblarni Telegram belgilangan shartlar asosida tasodifiy tanlaydi, Stars esa g‘oliblarga avtomatik tarqatiladi.</p>
      <p>Soxta «g‘oliblik» xabari aynan shu jihatda ajralib qoladi:</p>
      <CompareTable
        headers={["Belgi", "Haqiqiy giveaway", "Soxta g‘oliblik"]}
        rows={[
          ["Kim o‘tkazadi", "Siz qatnashgan kanal yoki guruh egasi", "Notanish akkaunt, ko‘pincha «admin» yoki «support» nomida"],
          ["G‘olib qanday tanlanadi", "Telegram shartlar asosida tasodifiy tanlaydi", "«Siz tanlandingiz» degan shaxsiy xabar keladi"],
          ["Stars qanday tushadi", "G‘oliblarga avtomatik tarqatiladi", "«Havolaga kiring», «botni ishga tushiring» deyiladi"],
          ["Sizdan nima so‘raladi", "Rasmiy hujjatlarda g‘olibdan qo‘shimcha harakat talab qilinishi aytilmagan", "Kod, parol, «komissiya» yoki oldindan Stars"],
          ["Tashqi sayt kerakmi", "Stars avtomatik tushgani uchun bunga ehtiyoj yo‘q", "Tashqi sayt yoki noma’lum mini ilovaga yuboriladi"],
        ]}
      />
      <p>Yana bir belgi bor. Blogda g‘oliblar Stars’ni kanallardagi pullik kontent va eksklyuziv obunalarga sarflashi mumkinligi aytilgan, ya’ni Stars Telegram ichida ishlatiladi. Shuning uchun «yutuqni kartangizga naqd o‘tkazamiz, karta ma’lumotlarini yozing» degan va’da shubhali.</p>
      <p>Xabarda havola bo‘lsa, ochishdan oldin <Link href="/blog/telegram-gift-havolasini-tekshirish">gift havolasini tekshirish</Link> qo‘llanmasidagi usullarni qo‘llang.</p>
      <h2 id="afsona-6-arzon-dokondan-olaman">Afsona 6: «Arzon do‘kondan olaman, adashsam qaytarib olaman»</h2>
      <p>Bu afsona «bepul» emas, «juda arzon» va’dasiga bog‘liq. Odam «baribir pul qaytariladi, sinab ko‘raman» deb o‘ylaydi.</p>
      <p>Aslida rasmiy Stars xaridida ham qaytarish yo‘q: Telegram keraksiz yoki adashib qilingan xarid uchun pul qaytarmaydi. Uchinchi tomon sotuvchida esa hammasi sotuvchining halolligiga bog‘liq. Firibgarga o‘tkazilgan pul yoki Stars o‘zicha qaytmaydi.</p>
      <p>Quyidagi belgilardan birini ko‘rsangiz, to‘xtang:</p>
      <ul>
        <li>narx bozordagidan sezilarli past va «faqat bugun» deyilgan;</li>
        <li>to‘lovdan keyin na chek, na buyurtma raqami beriladi;</li>
        <li>ochiq support yo‘q, savolga javob berilmaydi;</li>
        <li>buyurtma uchun username’dan tashqari kod yoki parol so‘raladi.</li>
      </ul>
      <p>Sotuvchini tanlash mezonlari <Link href="/blog/telegram-stars-xavfsizmi">Telegram Stars xavfsizmi</Link> maqolasida, aldangandan keyin pulni qaytarish yo‘llari esa <Link href="/blog/telegram-reklama-dokoni-aldasa-pul-qaytarish">reklamadagi do‘kon aldasa</Link> maqolasida bor.</p>
      <h2 id="akkaunt-va-stars-balansini-qanday">Akkaunt va Stars balansini qanday himoyalaysiz?</h2>
      <p>Stars shartlariga ko‘ra, akkauntga kirish yo‘qolsa yoki u o‘chirilsa, qolgan Stars balansi kuyib ketadi. Firibgar akkauntni egallasa, balans ham xavf ostida qoladi.</p>
      <Steps>
        <Step title={"Ikki bosqichli tekshiruvni yoqing"}>Telegram bulutdagi chatlarni qo‘shimcha parol bilan himoyalashni tavsiya qiladi. U yoqilgach, kirish uchun SMS kod ham, parol ham kerak bo‘ladi.</Step>
        <Step title={"Kodni hech kimga bermang"}>botga ham, «support»ga ham, hatto do‘stingizga ham.</Step>
        <Step title={"So‘ramagan kodni shikoyat qiling"}>kod kelgan xabarni bosib «Report»ni tanlang.</Step>
        <Step title={"Faol seanslarni ko‘rib chiqing"}>sozlamalardagi qurilmalar ro‘yxatida tanimagan qurilmani chiqarib yuboring.</Step>
        <Step title={"Notanish chatda Telegram ko‘rsatgan ma’lumotni o‘qing"}>javob yozishdan oldin.</Step>
        <Step title={"Balansda katta zaxira saqlamang"}>Stars’ni kerak bo‘lganda, kerakli miqdorda oling.</Step>
      </Steps>
      <p>Parolni sozlash bo‘yicha batafsil: <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">akkauntni 2FA bilan himoyalash</Link>.</p>
      <h2 id="aldanib-qolgan-bolsangiz-birinchi-navbatda">Aldanib qolgan bo‘lsangiz, birinchi navbatda nima qilasiz?</h2>
      <p>Kechiktirmang: firibgar akkauntda qancha uzoq qolsa, shuncha ko‘p narsaga ulguradi.</p>
      <Steps>
        <Step title={"Kodni bergan bo‘lsangiz"}>darhol ikki bosqichli tekshiruv parolini qo‘ying yoki almashtiring, notanish seanslarni yoping.</Step>
        <Step title={"Kimdir sizning nomingizdan yozayotgan bo‘lsa"}>Telegram FAQ tavsiyasiga ko‘ra @NoToScam’ga murojaat qiling. Kontaktlaringizni ham ogohlantiring: sizning nomingizdan kelgan Stars yoki pul so‘rovlariga javob berishmasin.</Step>
        <Step title={"Bot yoki mini ilova aldagan bo‘lsa"}>avval botning o‘ziga yozing, natija bo‘lmasa Stars shartlarida ko‘rsatilgan bot orqali shikoyat yuboring.</Step>
        <Step title={"Karta bilan to‘lagan bo‘lsangiz"}>bankingiz yoki to‘lov ilovasining supportiga murojaat qiling.</Step>
        <Step title={"Dalillarni saqlang"}>chat, havola, username va to‘lov chekining skrinshotlari keyin kerak bo‘ladi.</Step>
      </Steps>
      <Notice label={"Muhim"}>Stars’ning qaytishiga hech kim kafolat bera olmaydi. «Pulingizni qaytarib beramiz» deb o‘zi yozgan «yordamchi» ham ikkinchi aldov bo‘lishi mumkin.</Notice>
      <h2 id="starsni-somda-xavfsiz-qanday-olish">Stars’ni so‘mda xavfsiz qanday olish mumkin?</h2>
      <p>Rasmiy yo‘l — Telegram ilovasi ichidagi xarid. O‘zbekistonda so‘mda to‘lamoqchi bo‘lsangiz, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali olish mumkin. StarsPaymee — mustaqil xizmat, u Telegram nomidan ish yuritmaydi.</p>
      <CompareTable
        headers={["To‘lov usuli", "1 ta Stars narxi"]}
        rows={[
          ["UzCard/HUMO kartaga o‘tkazma yoki bot balansi", `${som(STARS_PER_UNIT_UZS, "uz")}`],
          ["Click, Payme, Uzum yoki Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}`],
        ]}
      />
      <p>Eng kam buyurtma — 50 Stars. Botda sizdan faqat @username so‘raladi: parol, SMS kod yoki akkauntga kirish kerak emas. Buyurtma odatda bir necha soniyada avtomatik yetkaziladi. Xalqaro karta, kripto hamyon yoki VPN talab qilinmaydi.</p>
      <p>Qaysi xizmatdan olsangiz ham, bitta qoidani yodda tuting: sizdan kod yoki parol so‘ralsa, to‘xtang. Narx va tartib <Link href="/stars">Stars sahifasida</Link> hamda <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">O‘zbekistonda Stars sotib olish</Link> maqolasida bor. Savollar bo‘yicha <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>ga yozishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://core.telegram.org/api/giveaways", label: "Giveaways and gifts — Telegram API" },
          { href: "https://telegram.org/blog/star-giveaways-iv-in-browser", label: "Star Giveaways and More" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Bepul Telegram Stars beradigan bot haqiqatan bormi?", answer: "Stars’ni yo‘qdan yaratib beradigan bot yo‘q: Telegram shartlariga ko‘ra Stars ilova ichida xarid qilinadi. Pul to‘lamasdan Stars olishning ma’lum yo‘li — kanal yoki guruh egasi o‘tkazgan haqiqiy giveaway’da yutish." },
  { question: "Stars generator saytiga raqamimni yozib qo‘ydim, endi nima bo‘ladi?", answer: "Asosiy xavf raqamdan keyin keladigan kodda. Bundan keyin kelgan kodlarni hech kimga bermang, o‘zingiz so‘ramagan kodni «Report» qiling va ikki bosqichli parolni yoqing." },
  { question: "Botga kirish kodini yuborib qo‘ydim — akkauntimni qanday qutqaraman?", answer: "Darhol ikki bosqichli tekshiruv parolini qo‘ying yoki almashtiring va qurilmalar ro‘yxatidagi begona seanslarni yoping. Kimdir allaqachon nomingizdan yozayotgan bo‘lsa, @NoToScam’ga murojaat qiling." },
  { question: "Do‘stim «Stars’ni ikki baravar qiladigan bot» tashladi, sinab ko‘rsam bo‘ladimi?", answer: "Yo‘q: Telegram hujjatlarida Stars’ni ko‘paytiradigan mexanizm tilga olinmagan, yuborilgan Stars’ni qaytarishga esa hech kim kafil emas. Do‘stingizning akkaunti buzilgan bo‘lishi ham mumkin, shuning uchun u bilan qo‘ng‘iroq orqali bog‘lanib tekshiring." },
  { question: "Giveaway’da yutgan bo‘lsam, Stars qanday tushadi va biror narsa to‘lashim kerakmi?", answer: "Telegram API hujjatiga ko‘ra, Stars g‘oliblarga avtomatik tarqatiladi. Yutuq uchun «komissiya», kod yoki parol so‘rashsa, bu haqiqiy giveaway emas." },
  { question: "Firibgarga yuborgan Stars’ni qaytarib olsa bo‘ladimi?", answer: "Qaytishi kafolatlanmaydi, chunki Telegram Stars sotuvini yakuniy deb hisoblaydi. Aldov bot orqali bo‘lgan bo‘lsa, avval botning o‘ziga, keyin Stars shartlarida ko‘rsatilgan shikoyat botiga yozib ko‘ring." },
  { question: "Balansimdagi Stars’ni sotib, pulga aylantirsam bo‘ladimi?", answer: "Stars shartlari shaxsiy balansdagi Stars’ni sotish, yechib olish va boshqaga o‘tkazishni taqiqlaydi. Shu sabab «Stars’ingizni sotib olamiz» degan e’lonlar ham xavfli." },
  { question: "Akkaunt o‘g‘irlansa, Stars balansim nima bo‘ladi?", answer: "Shartlarga ko‘ra, akkauntga kirish yo‘qolsa yoki u o‘chirilsa, qolgan balans kuyib ketadi. Ikki bosqichli parol va balansda kam Stars saqlash bu xavfni kamaytiradi." },
  { question: "Kimdir mening nomimdan odamlardan Stars so‘rayapti — qayerga yozaman?", answer: "Telegram FAQ bunday holatda @NoToScam’ga murojaat qilishni tavsiya qiladi. Kontaktlaringizni ham darhol ogohlantiring, toki ular hech narsa yubormasin." },
  { question: "StarsPaymee bot ham kod yoki parol so‘raydimi?", answer: "Yo‘q, @StarsPaymee_bot buyurtma uchun faqat @username so‘raydi. Shu nom bilan kimdir kod yoki parol so‘rasa, bu soxta akkaunt — @StarsPaymeeSupport’ga xabar bering." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Да, «генератор бесплатных Stars», бот, который якобы удваивает звёзды, и личное сообщение «вы выиграли» почти всегда оказываются обманом. Мошенникам нужен ваш аккаунт, деньги или Stars на балансе. По условиям Telegram Stars покупаются внутри приложения, а FAQ Telegram требует никому не передавать код входа. Настоящий выигрыш в розыгрыше приходит победителю автоматически.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#bepul-stars-vadasini-qanday-tanib", label: "Как распознать обещание «бесплатных Stars»?" },
          { href: "#afsona-1-2-stars-generatori", label: "Мифы 1–2: «генератор Stars» и «отдайте код — получите Stars»" },
          { href: "#afsona-3-4-starsni-ikki", label: "Мифы 3–4: удвоение Stars и «купим ваши Stars»" },
          { href: "#afsona-5-siz-giveawayda-yutdingiz", label: "Миф 5: сообщение «вы выиграли в розыгрыше» — правда?" },
          { href: "#afsona-6-arzon-dokondan-olaman", label: "Миф 6: «Куплю в дешёвом магазине, а если что — верну деньги»" },
          { href: "#akkaunt-va-stars-balansini-qanday", label: "Как защитить аккаунт и баланс Stars?" },
          { href: "#aldanib-qolgan-bolsangiz-birinchi-navbatda", label: "Вас обманули: что делать в первую очередь?" },
          { href: "#starsni-somda-xavfsiz-qanday-olish", label: "Как безопасно купить Stars в сумах?" },
        ]}
      />
      <h2 id="bepul-stars-vadasini-qanday-tanib">Как распознать обещание «бесплатных Stars»?</h2>
      <p>Такие сообщения расходятся по Telegram-каналам в разном виде: сайт, бот, мини-приложение или ссылка от «друга». Форма меняется, а признаки почти всегда одни и те же:</p>
      <ul>
        <li><b>Просят код или пароль.</b> Требуют переслать боту, сайту или человеку код входа от Telegram или пароль двухэтапной проверки.</li>
        <li><b>Сначала платите вы.</b> Ставят условия вроде «комиссии за получение выигрыша», «платы за активацию» или «сначала пришлите немного Stars».</li>
        <li><b>Торопят.</b> Фразы «время истекает» и «осталось последние места» не дают подумать.</li>
        <li><b>Уводят за пределы Telegram.</b> Ссылка ведёт на незнакомый сайт, где спрашивают номер и код.</li>
        <li><b>Пишет незнакомый аккаунт в личные сообщения.</b> Вас называют «победителем», хотя вы нигде не участвовали.</li>
      </ul>
      <p>Когда пишет незнакомец, Telegram показывает в чате сведения о нём. В <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ Telegram</a> сказано, что эта информация помогает заметить мошенничество ещё до ответа. Прочитайте её, прежде чем что-то писать.</p>
      <Notice label={"Важно"}>В документах Telegram «генератор Stars» или «бот-удвоитель» поимённо мошенничеством не названы. Выводы ниже основаны на сравнении этих обещаний с официальными правилами Telegram.</Notice>
      <h2 id="afsona-1-2-stars-generatori">Мифы 1–2: «генератор Stars» и «отдайте код — получите Stars»</h2>
      <h3>Миф 1: сайт «сгенерирует» Stars на ваш аккаунт</h3>
      <p>Ни один сайт не может создать Stars из ничего. Согласно <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условиям Telegram Stars</a>, Stars приобретаются через встроенные покупки в приложениях Telegram для iOS и Android. В FAQ Telegram также сказано, что их покупают обычным способом оплаты через App Store или Google Play.</p>
      <p>Страница «впишите username, и мы сгенерируем Stars на ваш аккаунт» не опирается ни на один из этих способов. Следующим шагом она может запросить номер и код, показать рекламу или взять «плату за проверку».</p>
      <h3>Миф 2: отправьте код боту — и Stars придут</h3>
      <p>Это самая опасная схема: в конце вы теряете аккаунт. Сценарий обычно такой:</p>
      <Steps>
        <Step title={"Бот спрашивает номер"}>якобы чтобы зачислить Stars именно на ваш аккаунт.</Step>
        <Step title={"Приходит код от Telegram"}>потому что в этот момент кто-то пытается войти в аккаунт по вашему номеру.</Step>
        <Step title={"Бот просит код"}>«для подтверждения».</Step>
        <Step title={"Вы отправляете код"}>чужой человек входит в ваш аккаунт, а Stars так и не приходят.</Step>
      </Steps>
      <p>FAQ Telegram говорит: код входа нельзя передавать никому, в том числе другим сервисам и приложениям. Отправить код — всё равно что отдать постороннему ключ от аккаунта. Если пришёл код, который вы не запрашивали, нажмите на него и выберите «Report» — так вы пожалуетесь прямо в Telegram.</p>
      <p>Есть ли законные способы получить Stars без оплаты, мы разобрали в статье <Link href="/blog/telegram-stars-bepul-olish-mumkinmi">можно ли получить Stars бесплатно</Link>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="afsona-3-4-starsni-ikki">Мифы 3–4: удвоение Stars и «купим ваши Stars»</h2>
      <h3>Миф 3: «Пришлите 100 Stars — вернём 200»</h3>
      <p>В изученных нами документах Telegram нет механизма, который умножал бы Stars. Такой бот или аккаунт просит прислать Stars подарком, через платный пост или другим способом. Потом он либо молчит, либо говорит: «пришлите больше — вернём всё вместе». Даже первый небольшой «возврат» может оказаться приманкой, чтобы вы отправили сумму покрупнее.</p>
      <p>В условиях Stars сказано, что продажа Stars окончательна: Telegram не возвращает деньги даже за ненужные или случайные покупки. Не рассчитывайте вернуть отправленные мошеннику Stars одной кнопкой.</p>
      <h3>Миф 4: «Обменяем Stars с вашего баланса на наличные»</h3>
      <p>Условия Stars запрещают продавать, выводить и передавать другим Stars с личного баланса. Поэтому предложение «купим ваши Stars за сумы» противоречит правилам. Если покупатель в такой сделке не заплатит, защитить вас будет практически нечем.</p>
      <Notice label={"Важно"}>StarsPaymee не покупает Stars и подарки у пользователей. Если кто-то от этого имени предлагает «выкупить ваши Stars», это фальшивка.</Notice>
      <p>Если вам кажется, что бот или мини-приложение работает нечестно, сначала напишите ему самому. Если это не помогло, можно отправить жалобу через бот Telegram, указанный в условиях Stars.</p>
      <h2 id="afsona-5-siz-giveawayda-yutdingiz">Миф 5: сообщение «вы выиграли в розыгрыше» — правда?</h2>
      <p>Розыгрыши Stars действительно существуют. В <a href={"https://telegram.org/blog/star-giveaways-iv-in-browser"} target="_blank" rel="noopener noreferrer">блоге Telegram</a> написано, что владельцы каналов и групп проводят их, чтобы продвигать свои сообщества. Согласно <a href={"https://core.telegram.org/api/giveaways"} target="_blank" rel="noopener noreferrer">документации Telegram API</a>, победителей Telegram выбирает случайно по заданным условиям, а Stars распределяются между ними автоматически.</p>
      <p>Именно на этом фальшивое «уведомление о победе» себя и выдаёт:</p>
      <CompareTable
        headers={["Признак", "Настоящий розыгрыш", "Фальшивая «победа»"]}
        rows={[
          ["Кто проводит", "Владелец канала или группы, где вы участвовали", "Незнакомый аккаунт, часто с именем «admin» или «support»"],
          ["Как выбирают победителя", "Telegram выбирает случайно по условиям", "Приходит личное сообщение «вас выбрали»"],
          ["Как приходят Stars", "Автоматически распределяются между победителями", "«Перейдите по ссылке», «запустите бота»"],
          ["Что от вас требуют", "В официальных документах дополнительные действия от победителя не упоминаются", "Код, пароль, «комиссию» или Stars заранее"],
          ["Нужен ли внешний сайт", "Нет — Stars приходят автоматически", "Отправляют на внешний сайт или в незнакомое мини-приложение"],
        ]}
      />
      <p>Есть и ещё один признак. В блоге сказано, что победители могут тратить Stars на платный контент и эксклюзивные подписки в каналах — то есть Stars используются внутри Telegram. Поэтому обещание «переведём выигрыш наличными на карту, пришлите данные карты» выглядит подозрительно.</p>
      <p>Если в сообщении есть ссылка, перед открытием проверьте её способами из руководства <Link href="/blog/telegram-gift-havolasini-tekshirish">как проверить ссылку на подарок</Link>.</p>
      <h2 id="afsona-6-arzon-dokondan-olaman">Миф 6: «Куплю в дешёвом магазине, а если что — верну деньги»</h2>
      <p>Этот миф связан уже не с «бесплатно», а с «очень дёшево». Человек рассуждает так: «Деньги всё равно вернут, попробую».</p>
      <p>На деле возврата нет даже при официальной покупке Stars: Telegram не возвращает деньги за ненужные или случайные покупки. У стороннего продавца всё зависит только от его честности. Деньги или Stars, переведённые мошеннику, сами не вернутся.</p>
      <p>Остановитесь, если заметили хотя бы один из признаков:</p>
      <ul>
        <li>цена заметно ниже рыночной, и написано «только сегодня»;</li>
        <li>после оплаты нет ни чека, ни номера заказа;</li>
        <li>нет открытой поддержки, на вопросы не отвечают;</li>
        <li>для заказа, кроме username, просят код или пароль.</li>
      </ul>
      <p>Критерии выбора продавца — в статье <Link href="/blog/telegram-stars-xavfsizmi">безопасны ли Telegram Stars</Link>, а способы вернуть деньги после обмана — в материале <Link href="/blog/telegram-reklama-dokoni-aldasa-pul-qaytarish">если обманул магазин из рекламы</Link>.</p>
      <h2 id="akkaunt-va-stars-balansini-qanday">Как защитить аккаунт и баланс Stars?</h2>
      <p>По условиям Stars, если доступ к аккаунту потерян или аккаунт удалён, оставшийся баланс Stars сгорает. Если мошенник захватит аккаунт, под угрозой окажется и баланс.</p>
      <Steps>
        <Step title={"Включите двухэтапную проверку"}>Telegram рекомендует защищать облачные чаты дополнительным паролем. После включения для входа понадобятся и код из SMS, и пароль.</Step>
        <Step title={"Никому не отдавайте код"}>ни боту, ни «поддержке», ни даже другу.</Step>
        <Step title={"Жалуйтесь на код, который не запрашивали"}>нажмите на сообщение с кодом и выберите «Report».</Step>
        <Step title={"Проверьте активные сеансы"}>в списке устройств в настройках завершите сеансы, которые не узнаёте.</Step>
        <Step title={"Читайте сведения, которые Telegram показывает в чате с незнакомцем"}>до того, как ответить.</Step>
        <Step title={"Не держите на балансе большой запас"}>покупайте Stars тогда, когда они нужны, и в нужном количестве.</Step>
      </Steps>
      <p>Подробно о настройке пароля: <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">как защитить аккаунт с помощью 2FA</Link>.</p>
      <h2 id="aldanib-qolgan-bolsangiz-birinchi-navbatda">Вас обманули: что делать в первую очередь?</h2>
      <p>Не откладывайте: чем дольше мошенник остаётся в аккаунте, тем больше он успеет сделать.</p>
      <Steps>
        <Step title={"Если вы отдали код"}>сразу установите или смените пароль двухэтапной проверки и завершите незнакомые сеансы.</Step>
        <Step title={"Если кто-то пишет от вашего имени"}>по рекомендации FAQ Telegram обратитесь в @NoToScam. Предупредите и свои контакты: пусть не отвечают на просьбы прислать Stars или деньги от вашего имени.</Step>
        <Step title={"Если обманул бот или мини-приложение"}>сначала напишите самому боту, а если толку нет, отправьте жалобу через бот, указанный в условиях Stars.</Step>
        <Step title={"Если платили картой"}>обратитесь в поддержку банка или платёжного приложения.</Step>
        <Step title={"Сохраните доказательства"}>скриншоты переписки, ссылки, username и чека об оплате пригодятся позже.</Step>
      </Steps>
      <Notice label={"Важно"}>Вернуть Stars никто гарантировать не может. «Помощник», который сам пишет вам «вернём ваши деньги», может оказаться вторым обманом.</Notice>
      <h2 id="starsni-somda-xavfsiz-qanday-olish">Как безопасно купить Stars в сумах?</h2>
      <p>Официальный путь — покупка внутри приложения Telegram. Если хотите платить в сумах в Узбекистане, Stars можно купить через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee — независимый сервис, он не действует от имени Telegram.</p>
      <CompareTable
        headers={["Способ оплаты", "Цена 1 Stars"]}
        rows={[
          ["Перевод на карту UzCard/HUMO или баланс бота", `${som(STARS_PER_UNIT_UZS, "ru")}`],
          ["Click, Payme, Uzum или Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}`],
        ]}
      />
      <p>Минимальный заказ — 50 Stars. Бот спрашивает только @username: пароль, SMS-код или вход в аккаунт не нужны. Заказ обычно доставляется автоматически за несколько секунд. Международная карта, криптокошелёк или VPN не требуются.</p>
      <p>Где бы вы ни покупали, помните одно правило: если у вас просят код или пароль — остановитесь. Цены и порядок покупки — на <Link href="/stars">странице Stars</Link> и в статье <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">как купить Stars в Узбекистане</Link>. С вопросами можно написать в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://core.telegram.org/api/giveaways", label: "Giveaways and gifts — Telegram API" },
          { href: "https://telegram.org/blog/star-giveaways-iv-in-browser", label: "Star Giveaways and More" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Существует ли бот, который раздаёт Telegram Stars бесплатно?", answer: "Бота, который создаёт Stars из ничего, нет: по условиям Telegram Stars покупаются внутри приложения. Известный способ получить Stars без оплаты — выиграть в настоящем розыгрыше, который проводит владелец канала или группы." },
  { question: "Я ввёл номер на сайте «генератора Stars» — что теперь будет?", answer: "Главная опасность — код, который приходит после ввода номера. Никому не пересылайте коды, на незапрошенный код нажмите «Report» и включите пароль двухэтапной проверки." },
  { question: "Я отправил боту код входа — как спасти аккаунт?", answer: "Сразу установите или смените пароль двухэтапной проверки и завершите чужие сеансы в списке устройств. Если от вашего имени уже кто-то пишет, обратитесь в @NoToScam." },
  { question: "Друг прислал «бота, который удваивает Stars», — можно попробовать?", answer: "Нет: в документах Telegram механизм умножения Stars не упоминается, а вернуть отправленные Stars никто не обязан. Аккаунт друга мог быть взломан, поэтому проверьте это, позвонив ему." },
  { question: "Если я выиграл в розыгрыше, как придут Stars и нужно ли что-то платить?", answer: "По документации Telegram API Stars распределяются между победителями автоматически. Если за выигрыш просят «комиссию», код или пароль, это не настоящий розыгрыш." },
  { question: "Можно ли вернуть Stars, отправленные мошеннику?", answer: "Возврат не гарантирован, потому что Telegram считает продажу Stars окончательной. Если обман был через бота, напишите сначала ему, а затем в бот для жалоб, указанный в условиях Stars." },
  { question: "Можно ли продать Stars с баланса и получить деньги?", answer: "Условия Stars запрещают продавать, выводить и передавать Stars с личного баланса. Поэтому объявления «купим ваши Stars» тоже опасны." },
  { question: "Что будет с балансом Stars, если аккаунт украдут?", answer: "По условиям, при потере доступа к аккаунту или его удалении оставшийся баланс сгорает. Пароль двухэтапной проверки и небольшой запас Stars на балансе снижают этот риск." },
  { question: "Кто-то от моего имени просит у людей Stars — куда писать?", answer: "FAQ Telegram в таком случае советует обращаться в @NoToScam. Сразу предупредите и свои контакты, чтобы они ничего не отправляли." },
  { question: "Бот StarsPaymee тоже просит код или пароль?", answer: "Нет, для заказа @StarsPaymee_bot спрашивает только @username. Если кто-то от этого имени просит код или пароль, это поддельный аккаунт — сообщите в @StarsPaymeeSupport." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Yes. “Free Stars” generators, bots that promise to “double” your Stars and private “you’ve won” messages are usually scams. They’re after your account, your money or the Stars on your balance. Under Telegram’s terms, Stars are bought inside the app. The Telegram FAQ says never to share your login code with anyone. Real giveaway prizes reach the winners automatically.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#bepul-stars-vadasini-qanday-tanib", label: "How do you recognize a “free Stars” offer?" },
          { href: "#afsona-1-2-stars-generatori", label: "Myths 1–2: “Stars generators” and “send the code to get Stars”" },
          { href: "#afsona-3-4-starsni-ikki", label: "Myths 3–4: doubling your Stars and “we’ll buy your Stars”" },
          { href: "#afsona-5-siz-giveawayda-yutdingiz", label: "Myth 5: is a “you won the giveaway” message real?" },
          { href: "#afsona-6-arzon-dokondan-olaman", label: "Myth 6: “I’ll buy from a cheap shop and get a refund if something goes wrong”" },
          { href: "#akkaunt-va-stars-balansini-qanday", label: "How do you protect your account and Stars balance?" },
          { href: "#aldanib-qolgan-bolsangiz-birinchi-navbatda", label: "Got scammed? What to do first" },
          { href: "#starsni-somda-xavfsiz-qanday-olish", label: "How can you buy Stars safely in som?" },
        ]}
      />
      <h2 id="bepul-stars-vadasini-qanday-tanib">How do you recognize a “free Stars” offer?</h2>
      <p>Messages like these spread through Telegram channels in many forms: a website, a bot, a mini app or a link a “friend” sent you. They look different, but the warning signs are almost always the same:</p>
      <ul>
        <li><b>They ask for a code or password.</b> You’re told to send the login code Telegram sent you, or your two-step verification password, to a bot, a website or a person.</li>
        <li><b>You have to pay first.</b> You’re asked for a “fee to claim your prize” or an “activation payment,” or told to “send a few Stars first.”</li>
        <li><b>They rush you.</b> Phrases like “time is running out” or “last spots left” give you no time to think.</li>
        <li><b>They take you outside Telegram.</b> The link opens an unknown website that asks for your phone number and code.</li>
        <li><b>A stranger messages you privately.</b> You’re called a “winner” even though you never entered anything.</li>
      </ul>
      <p>When someone you don’t know writes to you, Telegram shows information about them in the chat. The <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> says this information helps you spot scams before you reply. Read that part before you answer.</p>
      <Notice label={"Important"}>Telegram’s documents don’t name “Stars generators” or “doubling bots” as scams. The conclusions below come from comparing these promises with Telegram’s official rules.</Notice>
      <h2 id="afsona-1-2-stars-generatori">Myths 1–2: “Stars generators” and “send the code to get Stars”</h2>
      <h3>Myth 1: a website can “generate” Stars for your account</h3>
      <p>No website can create Stars out of nothing. According to the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars Terms of Service</a>, Stars are acquired through in-app purchases in the Telegram apps for iOS and Android. The Telegram FAQ also says you buy them with your normal payment method through the App Store or Google Play.</p>
      <p>A page saying “enter your username and we’ll generate Stars for your account” doesn’t use either of these routes. Its next step may be to ask for your number and code, show you ads or charge a “verification fee.”</p>
      <h3>Myth 2: send the code to the bot and the Stars arrive</h3>
      <p>This is the most dangerous scheme, because it ends with you losing your account. It usually goes like this:</p>
      <Steps>
        <Step title={"The bot asks for your phone number"}>supposedly so it can send the Stars to your account.</Step>
        <Step title={"Telegram sends you a code"}>because at that moment someone is trying to log in to your account with your number.</Step>
        <Step title={"The bot asks for the code"}>“to confirm.”</Step>
        <Step title={"You send the code"}>a stranger logs in to your account, and no Stars ever arrive.</Step>
      </Steps>
      <p>The Telegram FAQ says login codes should never be shared with anyone, including other services or apps. Sending the code is the same as handing a stranger the key to your account. If a code arrives that you didn’t request, tap it and choose “Report” to flag it inside Telegram.</p>
      <p>We cover whether there are legitimate ways to get Stars without paying in <Link href="/blog/telegram-stars-bepul-olish-mumkinmi">can you get Stars for free</Link>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="afsona-3-4-starsni-ikki">Myths 3–4: doubling your Stars and “we’ll buy your Stars”</h2>
      <h3>Myth 3: “Send 100 Stars and we’ll return 200”</h3>
      <p>None of the Telegram documents we checked mention any way to multiply Stars. A bot or account like this asks you to send Stars as a gift, through a paid post or some other way. Then it either goes silent or says, “Send more and you’ll get it all back together.” It may even pay back a small amount the first time, just to get you to send a bigger sum.</p>
      <p>The Stars terms say all sales of Stars are final. Telegram doesn’t refund even unwanted or accidental purchases. Don’t expect to get Stars back from a scammer with one tap.</p>
      <h3>Myth 4: “We’ll turn the Stars on your balance into cash”</h3>
      <p>The Stars terms prohibit selling, withdrawing or transferring Stars in your personal balance. So an offer like “we’ll buy your Stars for som” goes against the rules. If the buyer doesn’t pay, you have almost no way to protect yourself.</p>
      <Notice label={"Important"}>StarsPaymee doesn’t buy Stars or gifts from users. If someone uses this name to offer to buy your Stars, the offer is fake.</Notice>
      <p>If you think a bot or mini app isn’t acting honestly, contact it first. If that doesn’t help, you can file a report through the Telegram bot named in the Stars terms.</p>
      <h2 id="afsona-5-siz-giveawayda-yutdingiz">Myth 5: is a “you won the giveaway” message real?</h2>
      <p>Stars giveaways do exist. The <a href={"https://telegram.org/blog/star-giveaways-iv-in-browser"} target="_blank" rel="noopener noreferrer">Telegram blog</a> says channel and group owners run them to promote their communities. According to the <a href={"https://core.telegram.org/api/giveaways"} target="_blank" rel="noopener noreferrer">Telegram API documentation</a>, Telegram picks the winners at random based on the giveaway’s conditions, and the Stars are sent to the winners automatically.</p>
      <p>That’s exactly what gives a fake “you’re a winner” message away:</p>
      <CompareTable
        headers={["Sign", "Real giveaway", "Fake win"]}
        rows={[
          ["Who runs it", "The owner of a channel or group you joined", "An unknown account, often named “admin” or “support”"],
          ["How the winner is chosen", "Telegram picks at random based on the conditions", "You get a private message saying “you’ve been selected”"],
          ["How the Stars arrive", "Sent to the winners automatically", "You’re told to “follow the link” or “start the bot”"],
          ["What you’re asked for", "Official documents don’t say winners have to do anything extra", "A code, a password, a “fee” or Stars up front"],
          ["Is an outside site needed?", "No, because the Stars arrive automatically", "You’re sent to an outside site or an unknown mini app"],
        ]}
      />
      <p>There’s one more sign. The blog says winners can spend their Stars on paid media and exclusive subscriptions in channels, which means Stars are used inside Telegram. So a promise like “we’ll send your prize to your bank card in cash, just enter your card details” is a red flag.</p>
      <p>If the message contains a link, check it with the methods in our guide to <Link href="/blog/telegram-gift-havolasini-tekshirish">checking gift links</Link> before you open it.</p>
      <h2 id="afsona-6-arzon-dokondan-olaman">Myth 6: “I’ll buy from a cheap shop and get a refund if something goes wrong”</h2>
      <p>This myth isn’t about “free.” It’s about “really cheap.” People think, “I’ll get my money back anyway, so why not try?”</p>
      <p>But even official Stars purchases can’t be refunded: Telegram doesn’t give refunds for unwanted or accidental purchases. With a third-party seller, everything depends on whether that seller is honest. Money or Stars sent to a scammer won’t come back by themselves.</p>
      <p>Stop if you see any of these signs:</p>
      <ul>
        <li>the price is far below the market and comes with “today only”;</li>
        <li>you get no receipt and no order number after paying;</li>
        <li>there’s no public support, or nobody answers your questions;</li>
        <li>besides your username, they ask for a code or password to place the order.</li>
      </ul>
      <p>How to choose a seller is covered in <Link href="/blog/telegram-stars-xavfsizmi">are Telegram Stars safe</Link>. Ways to get your money back after being cheated are in <Link href="/blog/telegram-reklama-dokoni-aldasa-pul-qaytarish">what to do if a shop from an ad scammed you</Link>.</p>
      <h2 id="akkaunt-va-stars-balansini-qanday">How do you protect your account and Stars balance?</h2>
      <p>Under the Stars terms, if you lose access to your account or it gets deleted, your remaining Stars balance is forfeited. If a scammer takes over your account, your balance is at risk as well.</p>
      <Steps>
        <Step title={"Turn on two-step verification"}>Telegram recommends protecting your cloud chats with an additional password. Once it’s on, you need both the SMS code and the password to log in.</Step>
        <Step title={"Never share your code"}>not with a bot, not with “support,” not even with a friend.</Step>
        <Step title={"Report codes you didn’t request"}>tap the message with the code and choose “Report.”</Step>
        <Step title={"Check your active sessions"}>in the list of devices in Settings, log out any device you don’t recognize.</Step>
        <Step title={"Read the info Telegram shows in chats with strangers"}>before you reply.</Step>
        <Step title={"Don’t keep a large balance"}>buy Stars when you need them, and only as many as you need.</Step>
      </Steps>
      <p>For detailed password setup, see <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">protecting your account with 2FA</Link>.</p>
      <h2 id="aldanib-qolgan-bolsangiz-birinchi-navbatda">Got scammed? What to do first</h2>
      <p>Act quickly. The longer a scammer stays in your account, the more damage they can do.</p>
      <Steps>
        <Step title={"If you gave away your code"}>set or change your two-step verification password right away and end any unknown sessions.</Step>
        <Step title={"If someone is writing to people as you"}>contact @NoToScam, as the Telegram FAQ advises. Warn your contacts too, so they ignore any requests for Stars or money “from you.”</Step>
        <Step title={"If a bot or mini app cheated you"}>contact the bot first. If that doesn’t work, file a report through the bot named in the Stars terms.</Step>
        <Step title={"If you paid by card"}>contact your bank or the support team of your payment app.</Step>
        <Step title={"Keep evidence"}>screenshots of the chat, the link, the username and the payment receipt will help later.</Step>
      </Steps>
      <Notice label={"Important"}>Nobody can guarantee you’ll get your Stars back. A “helper” who messages you first offering to recover your money may be running a second scam.</Notice>
      <h2 id="starsni-somda-xavfsiz-qanday-olish">How can you buy Stars safely in som?</h2>
      <p>The official way is an in-app purchase in Telegram. If you’re in Uzbekistan and want to pay in som, you can buy through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee is an independent service and doesn’t act on Telegram’s behalf.</p>
      <CompareTable
        headers={["Payment method", "Price per Star"]}
        rows={[
          ["UzCard/HUMO card transfer or bot balance", `${som(STARS_PER_UNIT_UZS, "en")}`],
          ["Click, Payme, Uzum or Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "en")}`],
        ]}
      />
      <p>The minimum order is 50 Stars. The bot only asks for your @username. You don’t give it your password or SMS code, and it never logs in to your account. Orders are usually delivered automatically within a few seconds. You don’t need an international card, a crypto wallet or a VPN.</p>
      <p>Wherever you buy, remember one rule: if anyone asks for your code or password, stop. Prices and steps are on the <Link href="/stars">Stars page</Link> and in <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">how to buy Telegram Stars in Uzbekistan</Link>. If you have questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://core.telegram.org/api/giveaways", label: "Giveaways and gifts — Telegram API" },
          { href: "https://telegram.org/blog/star-giveaways-iv-in-browser", label: "Star Giveaways and More" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Is there really a bot that gives out free Telegram Stars?", answer: "No bot can create Stars out of thin air. Under Telegram’s terms, Stars are bought through in-app purchases. The one known way to get Stars without paying is to win a real giveaway run by a channel or group owner." },
  { question: "I typed my phone number into a Stars generator site. What happens now?", answer: "The real danger is the code that may arrive next. Don’t share any code you receive, report codes you didn’t request with “Report,” and turn on a two-step verification password." },
  { question: "I sent my login code to a bot. How do I save my account?", answer: "Set or change your two-step verification password right away and end any unknown sessions in your device list. If someone is already messaging people as you, contact @NoToScam." },
  { question: "A friend sent me a “Stars doubling bot.” Is it worth a try?", answer: "No. Telegram’s documents don’t mention any way to multiply Stars, and nobody guarantees you’ll get back what you send. Your friend’s account may also have been hacked, so call them to check." },
  { question: "If I win a giveaway, how do the Stars arrive, and do I have to pay anything?", answer: "According to the Telegram API documentation, Stars are sent to winners automatically. If someone asks for a “fee,” a code or a password to release your prize, it isn’t a real giveaway." },
  { question: "Can I get back Stars I sent to a scammer?", answer: "There’s no guarantee, because Telegram treats Stars sales as final. If the scam happened through a bot, contact the bot first, then try the reporting bot named in the Stars terms." },
  { question: "Can I sell the Stars on my balance for cash?", answer: "The Stars terms prohibit selling, withdrawing or transferring Stars from your personal balance. That’s why “we’ll buy your Stars” ads are also risky." },
  { question: "What happens to my Stars balance if my account is stolen?", answer: "Under the terms, if you lose access to your account or it’s deleted, the remaining balance is forfeited. A two-step password and a small balance reduce that risk." },
  { question: "Someone is asking people for Stars in my name. Who do I contact?", answer: "The Telegram FAQ says to contact @NoToScam in this situation. Warn your contacts right away too, so they don’t send anything." },
  { question: "Does the StarsPaymee bot ask for a code or password too?", answer: "No. @StarsPaymee_bot only needs your @username to place an order. If someone using that name asks for a code or password, it’s a fake account, so report it to @StarsPaymeeSupport." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Xavfsizlik",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["bepul telegram stars firibgarlik","bepul stars generator","stars ikki baravar qilish bot","telegram stars aldov","siz yutdingiz telegram firibgarlik","telegram kod so'ragan bot","telegram stars balansini himoya qilish","бесплатные телеграм звезды развод","генератор telegram stars","мошенничество telegram stars","удвоить звезды телеграм бот","как защитить аккаунт telegram от взлома"],
  howToSteps: [
    { name: "Bot raqamingizni so‘raydi", text: "go‘yo Stars’ni aynan sizning akkauntingizga ulash uchun." },
    { name: "Telegram’dan kod keladi", text: "chunki shu paytda kimdir sizning raqamingiz bilan akkauntga kirishga urinyapti." },
    { name: "Bot kodni so‘raydi", text: "«tasdiqlash uchun» deb." },
    { name: "Kod yuborilgach", text: "begona odam akkauntingizga kiradi, Stars esa tushmaydi." },
  ],
  locales: {
    uz: {
      title: "«Bepul Telegram Stars» firibgarlikmi? 6 afsona va balansni himoyalash",
      excerpt: "Ha, Stars generatori, ikki baravar qiluvchi bot va «siz yutdingiz» xabari odatda aldov: ular kodingiz, pulingiz yoki balansingizni nishonga oladi. Ichida 6 afsona tahlili, himoya va aldangandan keyingi qadamlar.",
      metaTitle: "«Bepul Telegram Stars» firibgarlikmi? 6 afsona",
      metaDescription: "Ha, Stars generatori, ikki baravar qiluvchi bot va «siz yutdingiz» xabari odatda aldov: ular kodingiz, pulingiz yoki balansingizni nishonga oladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "«Бесплатные Telegram Stars» — мошенничество? 6 мифов и защита баланса",
      excerpt: "Да, генератор Stars, бот-«удвоитель» и сообщение «вы выиграли» обычно оказываются обманом: мошенникам нужен ваш код, деньги или баланс. Разбираем 6 мифов, защиту и шаги после обмана.",
      metaTitle: "«Бесплатные Telegram Stars»",
      metaDescription: "Да, генератор Stars, бот-«удвоитель» и сообщение «вы выиграли» обычно оказываются обманом: мошенникам нужен ваш код, деньги или баланс.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Are “Free Telegram Stars” a Scam? 6 Myths and How to Protect Your Balance",
      excerpt: "Yes. Stars generators, “doubling” bots and “you’ve won” messages are usually scams after your login code, money or balance. This article covers 6 myths, how to protect yourself and what to do if you were tricked.",
      metaTitle: "Are “Free Telegram Stars” a Scam? 6 Myths",
      metaDescription: "Yes. Stars generators, “doubling” bots and “you’ve won” messages are usually scams after your login code, money or balance.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
