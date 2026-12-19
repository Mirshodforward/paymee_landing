import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-stars-atamalari-lugati";

/**
 * XTR, /paysupport, Star reaksiya nima? Telegram Stars atamalari lug‘ati
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Stars ishlatayotgan yoki sotib olmoqchi bo'lgan Telegram foydalanuvchisi «XTR nima», «paysupport nima», «Stars yechib olish nima», «Star reaksiya nima» deb Stars atamalarining oddiy tildagi ma'nosini qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://telegram.org/faq
 *   https://core.telegram.org/api/gifts
 *   https://telegram.org/blog/profile-music-gift-themes
 *   https://telegram.org/blog/wear-gifts-blockchain-and-more
 *   https://telegram.org/blog/gift-marketplace-and-more
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Qisqasi: XTR — bot dasturlarida Stars’ni belgilovchi kod, xaridor uni ilovada ko‘rmaydi. /paysupport — Stars bilan to‘langan xarid bo‘yicha botning o‘ziga yoziladigan buyruq. Yechib olish faqat kanal yoki bot egasi ishlab topgan Stars’ga tegishli. Star reaksiya esa kanal postiga balansingizdan Stars sarflab qo‘yiladigan reaksiya. Boshqa atamalar quyida vaziyat bo‘yicha guruhlangan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#lugatni-qanday-oqish-kerak-tort", label: "Lug‘atni qanday o‘qish kerak: to‘rt guruh va bitta qoida" },
          { href: "#sotib-olishda-uchraydigan-sozlar-stars", label: "Sotib olishda uchraydigan so‘zlar: Stars, balans, paket va Fragment" },
          { href: "#sarflash-atamalari-star-reaksiya-pullik", label: "Sarflash atamalari: Star reaksiya, pullik xabar, obuna va sovg‘a" },
          { href: "#daromad-tomoni-ishlangan-stars-kutish", label: "Daromad tomoni: ishlangan Stars, kutish muddati, yechib olish va Gram" },
          { href: "#tolov-muammosi-refund-paysupport-va", label: "To‘lov muammosi: refund, /paysupport va tranzaksiya ID" },
          { href: "#bot-yozayotganlar-uchun-xtr-invoys", label: "Bot yozayotganlar uchun: XTR, invoys, pre-checkout va successful_payment" },
          { href: "#qaysi-vaziyatda-qaysi-atamani-bilish", label: "Qaysi vaziyatda qaysi atamani bilish yetarli?" },
          { href: "#somda-stars-olishda-qaysi-atamalar", label: "So‘mda Stars olishda qaysi atamalar kerak bo‘lmaydi?" },
        ]}
      />
      <h2 id="lugatni-qanday-oqish-kerak-tort">Lug‘atni qanday o‘qish kerak: to‘rt guruh va bitta qoida</h2>
      <p>Atamalar foydalanuvchining holatiga qarab to‘rt guruhga bo‘lingan: Stars olayotgan, sarflayotgan, Stars’dan daromad qilayotgan va bot yozayotgan odam uchun. Beshinchi guruh to‘lovda muammo chiqqanda kerak bo‘ladi.</p>
      <p>Har bir atamaga bir-ikki gap yozilgan. Batafsilroq kerak bo‘lsa, yonidagi havola orqali alohida maqolaga o‘ting. Tizimning umumiy ishlash tartibi <Link href="/blog/telegram-stars-qanday-ishlaydi">Telegram Stars qanday ishlaydi</Link> maqolasida yozilgan.</p>
      <p>Bu yerda faqat Stars’ga oid so‘zlar bor. Kolleksion sovg‘alarning model, fon, upgrade kabi atamalari alohida lug‘atda. Bu yerda «sovg‘a» bitta atama sifatida berilgan.</p>
      <Notice label={"Muhim"}>Rasmiy manbada tasdiqlanmagan raqam, muddat va narx lug‘atga kiritilmagan. Bunday joylarda rasmiy sahifaga havola berilgan yoki «aniq ko‘rsatilmagan» deb yozilgan.</Notice>
      <h2 id="sotib-olishda-uchraydigan-sozlar-stars">Sotib olishda uchraydigan so‘zlar: Stars, balans, paket va Fragment</h2>
      <p>Bu so‘zlarni Stars’ni birinchi marta olayotganda ko‘rasiz.</p>
      <CompareTable
        headers={["Atama", "Oddiy tilda", "Nima uchun bilish kerak"]}
        rows={[
          ["Telegram Stars", "Telegram ichidagi raqamli birlik. Bot, kanal, sovg‘a va boshqa xizmatlar uchun shu bilan to‘lanadi", <span key="r0c2">Qolgan atamalarning hammasi shunga bog‘liq. Qayerda ishlatilishi: <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">Stars nima uchun ishlatiladi</Link></span>],
          ["Stars balansi", "Akkauntingizdagi yulduzlar qoldig‘i", "Xarid tushgan-tushmaganini shu yerda ko‘rasiz"],
          ["Stars paketi", "Tayyor miqdorda sotiladigan Stars to‘plami", "Yakuniy summa miqdorga va to‘lov usuliga qarab o‘zgaradi"],
          ["Fragment orqali xarid", <span key="r3c1"><a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a> platformasida kripto hamyon bilan to‘lanadigan yo‘l</span>, "So‘mda olayotgan bo‘lsangiz, bu yo‘l shart emas"],
          ["@username", "Telegram’dagi ochiq nomingiz, masalan @aziz_uz", "So‘mda xarid qilganda oluvchini aniqlash uchun faqat shu so‘raladi"],
          ["Eng kam buyurtma", "Bir martada olish mumkin bo‘lgan eng kichik miqdor", <span key="r5c2">StarsPaymee botida bu 50 Stars. Narxlar <Link href="/stars">/stars</Link> sahifasida</span>],
        ]}
      />
      <p>Misol: singlingizga Stars olib bermoqchisiz. Uning paroli ham, telefon raqami ham kerak emas, faqat @username’ini bilsangiz yetadi. Agar u username ochmagan bo‘lsa, Telegram sozlamalarida o‘zi ochishi kerak, aks holda unga Stars yuborib bo‘lmaydi.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sarflash-atamalari-star-reaksiya-pullik">Sarflash atamalari: Star reaksiya, pullik xabar, obuna va sovg‘a</h2>
      <p>Bu so‘zlar balansdagi Stars nimaga sarflanishini tushuntiradi.</p>
      <ul>
        <li><b>Star reaksiya</b> — kanal postiga Stars bilan qo‘yiladigan pullik reaksiya. Muallifni qo‘llab-quvvatlash uchun ishlatiladi. Batafsil: <Link href="/blog/telegram-star-reaksiyalari">Star reaksiyalari</Link>.</li>
        <li><b>Pullik media</b> — ochish uchun Stars to‘lanadigan rasm yoki video. Narx oldindan ko‘rinadi, ochish-ochmaslikni o‘zingiz hal qilasiz.</li>
        <li><b>Pullik xabar</b> — ba’zi foydalanuvchi yoki kanalga yozish uchun to‘lanadigan Stars. Xabaringiz ketmayotgan bo‘lsa, sababi shu bo‘lishi mumkin. Batafsil: <Link href="/blog/telegram-pulli-xabarlar-paid-messages">pullik xabarlar</Link>.</li>
        <li><b>Stars obunasi</b> — yopiq kanal yoki bot xizmati uchun takroriy to‘lov. Obuna qachon yangilanishini kuzatib turish uchun bilish kerak. Batafsil: <Link href="/blog/telegram-pullik-kanal-stars-obuna">pullik kanal va Stars obunasi</Link>.</li>
        <li><b>Star give-away</b> — kanal o‘tkazadigan, sovrini Stars bo‘lgan tanlov. Qatnashish shartlarini kanalning o‘zi belgilaydi. Sizdan to‘lov yoki kod so‘ralsa, ehtiyot bo‘ling.</li>
        <li><b>Telegram Ads’da Stars</b> — reklama byudjetini Stars bilan to‘ldirish. Kanal yoki botini reklama qilmoqchi bo‘lganlarga kerak. Batafsil: <Link href="/blog/telegram-ads-stars-sarflash">Telegram Ads’da Stars sarflash</Link>.</li>
        <li><b>Mini ilova</b> — bot ichida ochiladigan ilova. O‘yin yoki do‘kondagi Stars to‘lov oynasi ko‘pincha shu yerda chiqadi.</li>
        <li><b>Sovg‘a</b> — Stars bilan to‘lanadigan animatsiyali narsa. U xabar bilan birga foydalanuvchiga yoki kanalga yuboriladi (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Ko‘p sovg‘ani Stars evaziga kolleksion sovg‘aga aylantirish (upgrade) mumkin. Buni oluvchi o‘zi qiladi yoki yuboruvchi oldindan to‘lab qo‘yadi. Kolleksion sovg‘aning o‘z atamalari bor: <Link href="/blog/telegram-nft-gift-nima">Telegram NFT Gift nima</Link> va <Link href="/gifts">/gifts</Link> sahifasi.</li>
      </ul>
      <Notice label={"Muhim"}>Olingan sovg‘ani Stars’ga aylantirish tugmasi ham bor. Bu amalni ortga qaytarib bo‘ladimi, tasdiqlashdan oldin ilovadagi oynada o‘qing. Sovg‘ani esdalik sifatida saqlamoqchi bo‘lsangiz, shoshilmang.</Notice>
      <h2 id="daromad-tomoni-ishlangan-stars-kutish">Daromad tomoni: ishlangan Stars, kutish muddati, yechib olish va Gram</h2>
      <p>Bu atamalar kanal egasi va bot egasiga kerak. Oddiy xaridor ularni kam uchratadi.</p>
      <CompareTable
        headers={["Atama", "Ta’rif", "Kimga kerak"]}
        rows={[
          ["Ishlangan Stars", "Kanal yoki botga obuna, reaksiya va sotuvdan tushgan yulduzlar", "Kanal va bot egalari"],
          ["Kutish muddati", <span key="r1c1">Tushgan Stars yechib olishga tayyor bo‘lguncha o‘tadigan vaqt. Shartlari <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars foydalanish shartlarida</a></span>, "Daromadini rejalayotgan kanal egasi"],
          ["Yechib olish", <span key="r2c1">Ishlangan Stars’ni Telegram belgilagan yo‘l bilan kriptovalyutaga almashtirish. Texnik tartibi <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a> sahifasida</span>, "Daromadini pulga aylantirmoqchi bo‘lganlar"],
          ["Gram", <span key="r3c1">TON tarmog‘idagi kriptovalyutaning nomi. Toncoin bilan aloqasi: <Link href="/blog/toncoin-endi-gram">Toncoin endi Gram</Link></span>, "Yechib olayotgan yoki Fragment’da xarid qilayotganlar"],
          ["Hamkorlik (affiliate) dasturi", "Botga xaridor olib kelgan hamkor Stars tushumidan ulush oladigan tartib. Ulushni bot egasi belgilaydi", "Bot egalari va ularni reklama qilayotganlar"],
          ["Telegram reytingi", <span key="r5c1">Profildagi ko‘rsatkich. Uning Stars sarfi bilan bog‘liqligi: <Link href="/blog/telegram-reyting-stars-sarfi-hisoblash">reyting va Stars sarfi</Link></span>, "Profili ishonchli ko‘rinishini xohlaganlar"],
        ]}
      />
      <p>Ikki tushunchani adashtirmang. Yechib olish ishlab topilgan daromadga tegishli. Do‘kondan sotib olingan Stars’ni pulga qaytarib sotish esa butunlay boshqa masala.</p>
      <p>StarsPaymee foydalanuvchidan Stars va sovg‘alarni sotib olmaydi. Ishlangan Stars’ni yechib olish faqat Telegram belgilagan yo‘l orqali bo‘ladi.</p>
      <h2 id="tolov-muammosi-refund-paysupport-va">To‘lov muammosi: refund, /paysupport va tranzaksiya ID</h2>
      <p>To‘lov o‘tdi, lekin mahsulot kelmadi. Shunday paytda uchta atama kerak bo‘ladi.</p>
      <ul>
        <li><b>Refund (qaytarish)</b> — Stars to‘lovini bekor qilib, yulduzlarni xaridorga qaytarish. Odatda buni to‘lovni olgan bot qiladi. Batafsil: <Link href="/blog/telegram-stars-qaytarib-olish">Telegram Stars’ni qaytarib olish</Link>.</li>
        <li><b>/paysupport</b> — Stars bilan to‘lov olgan botga yuboriladigan buyruq. Bot to‘lov bo‘yicha murojaatlarni shu orqali qabul qiladi. Buyruq <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">bot to‘lovlari hujjatida</a> tasvirlangan. Javob muddati rasmiy manbada aniq ko‘rsatilmagan.</li>
        <li><b>Tranzaksiya ID</b> — har bir Stars to‘lovining o‘z raqami. Shikoyat qilganda to‘lovingizni boshqalaridan aynan shu raqam ajratadi.</li>
      </ul>
      <p>Muammo chiqsa, shu tartibda harakat qiling:</p>
      <Steps>
        <Step title={"Tarixni oching"}>Stars operatsiyalari ro‘yxatida to‘lov bor-yo‘qligini tekshiring.</Step>
        <Step title={"ID’ni saqlang"}>operatsiyani ochib, tranzaksiya raqamini ko‘chiring yoki skrinshot oling.</Step>
        <Step title={"Botga yozing"}>pul o‘tgan botning chatiga /paysupport buyrug‘ini yoki botdagi yordam bo‘limi orqali yozing.</Step>
        <Step title={"Bir marta yozing"}>javob muddatini hech kim oldindan va’da qila olmaydi. Bir xil xabarni qayta-qayta yuborish ishni tezlashtirmaydi.</Step>
        <Step title={"So‘mdagi xarid bo‘lsa"}>StarsPaymee buyurtmasi bo‘yicha <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma ma’lumotlari bilan yozing.</Step>
      </Steps>
      <p>Botga murojaat qisqa bo‘lgani yaxshi. Masalan: «Kecha soat 21:40 da 100 Stars to‘ladim, tranzaksiya ID ilova qilindi. To‘lov o‘tgan, lekin o‘yindagi paket ochilmadi.» Vaqt, miqdor, ID va nima kelmagani — sotuvchiga shu to‘rttasi yetadi.</p>
      <p>Stars umuman kelmagan holat uchun alohida yo‘riqnoma bor: <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars kelmadi — nima qilish kerak</Link>.</p>
      <h2 id="bot-yozayotganlar-uchun-xtr-invoys">Bot yozayotganlar uchun: XTR, invoys, pre-checkout va successful_payment</h2>
      <p>Bu so‘zlar faqat bot yozayotgan yoki botga to‘lov ulayotgan odamga kerak. Xaridorning ilovasida «XTR» o‘rniga Stars belgisi va miqdori chiqadi.</p>
      <CompareTable
        headers={["Atama", "Ta’rif", "Qachon uchraydi"]}
        rows={[
          ["XTR", <span key="r0c1">Bot API’da Stars to‘lovlari uchun ishlatiladigan valyuta kodi. Qo‘llanishini <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">bot to‘lovlari hujjatida</a> tekshiring</span>, "Invoys yaratishda valyuta ko‘rsatilganda"],
          ["Invoys", "Bot yuboradigan to‘lov hisobi: mahsulot nomi, tavsifi va Stars miqdori", "Xaridor «To‘lash» tugmasini ko‘rishidan oldin"],
          ["Pre-checkout", "To‘lov yakunlanishidan oldin bot buyurtmani tasdiqlaydigan bosqich", "Mahsulot tugagan yoki narx o‘zgargan bo‘lsa, bot shu yerda rad etadi"],
          ["successful_payment", "To‘lov o‘tgani haqida botga keladigan xabar", "Mahsulot shundan keyin beriladi"],
          ["Refund API", "Bot Stars to‘lovini xaridorga qaytaradigan usul", "Xaridor /paysupport orqali murojaat qilganda"],
        ]}
      />
      <p>Metod nomlari va parametrlarni faqat rasmiy hujjatdan oling: <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a> va <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/bots/payments-stars</a>. Integratsiya bosqichlari <Link href="/blog/telegram-stars-api-nima-ulanish">Telegram Stars API</Link> maqolasida yozilgan.</p>
      <p>Ko‘p uchraydigan xato — mahsulotni pre-checkout bosqichida berib yuborish. Bu paytda to‘lov hali yakunlanmagan bo‘ladi. Xaridor to‘lovni bekor qilsa, mahsulot pulsiz ketadi.</p>
      <h2 id="qaysi-vaziyatda-qaysi-atamani-bilish">Qaysi vaziyatda qaysi atamani bilish yetarli?</h2>
      <p>Lug‘atni to‘liq yodlash shart emas. O‘z holatingizni toping:</p>
      <ul>
        <li><b>«Faqat Stars olmoqchiman»</b> — Stars, balans, @username. Do‘stga olayotganda username’ni ikki marta tekshiring: bitta harf xato bo‘lsa, Stars boshqa odamga ketadi.</li>
        <li><b>«Kanalda Star reaksiya bosaman»</b> — Star reaksiya. Bosishdan oldin miqdorga qarang, chunki Stars o‘z balansingizdan yechiladi.</li>
        <li><b>«Do‘stimga tabrik yubormoqchiman»</b> — sovg‘a. Upgrade’ni oldindan to‘lab qo‘yish mumkinligini ham hisobga oling.</li>
        <li><b>«Kanalimdan daromad qilaman»</b> — ishlangan Stars, kutish muddati, yechib olish, Gram.</li>
        <li><b>«To‘lov o‘tdi, mahsulot yo‘q»</b> — refund, /paysupport, tranzaksiya ID.</li>
        <li><b>«Bot yozyapman»</b> — XTR, invoys, pre-checkout, successful_payment.</li>
      </ul>
      <p>Hamma vaziyatda bitta qoida amal qiladi: Stars bilan ishlashda hech kim parol, SMS kod yoki ikki bosqichli tekshiruv parolini so‘ramasligi kerak. Kimdir «refund uchun kodni yuboring» desa, bu aldov. Shunday xabar kelsa, javob bermang va yozishmani to‘xtating.</p>
      <h2 id="somda-stars-olishda-qaysi-atamalar">So‘mda Stars olishda qaysi atamalar kerak bo‘lmaydi?</h2>
      <p>StarsPaymee orqali xarid qilganda Fragment, TON hamyon, XTR va kripto kerak emas. To‘lov so‘mda: Click, Payme, Uzum, Paynet (ilovada yoki terminalda naqd ham), UzCard/HUMO kartaga o‘tkazma yoki bot balansi. Xalqaro karta va VPN ham kerak bo‘lmaydi.</p>
      <Steps>
        <Step title={"Botni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</Step>
        <Step title={"@username kiriting"}>o‘zingizniki yoki do‘stingizniki. Parol va SMS kod so‘ralmaydi.</Step>
        <Step title={"Miqdorni tanlang"}>eng kami 50 Stars.</Step>
        <Step title={"To‘lov usulini tanlang"}>1 ta Stars narxi usulga bog‘liq: karta o‘tkazmasi yoki bot balansidan {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Yakuniy summa to‘lovdan oldin botda ko‘rinadi.</Step>
        <Step title={"Balansni tekshiring"}>buyurtma odatda bir necha soniyada avtomatik yetkaziladi.</Step>
      </Steps>
      <p>Xaridning to‘liq yo‘riqnomasi <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">O‘zbekistonda Telegram Stars sotib olish</Link> maqolasida. StarsPaymee mustaqil xizmat, Telegram’ning bir qismi emas.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts (API)" },
          { href: "https://telegram.org/blog/profile-music-gift-themes", label: "Music on Profiles, … Gift Themes" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace…" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "XTR alohida valyutami yoki Stars’ning boshqa nomimi?", answer: "XTR — Stars’ning bot to‘lovlaridagi texnik kodi, alohida pul emas. Uni bot dasturchisi kodda ko‘radi, xaridorga esa ilovada Stars ko‘rinadi." },
  { question: "Stars olish uchun Fragment yoki TON hamyon ochishim kerakmi?", answer: "Shart emas. Fragment kripto bilan to‘laydiganlar uchun bitta yo‘l xolos. @StarsPaymee_bot’da so‘mda to‘laysiz va faqat @username kiritasiz." },
  { question: "/paysupport’ni Telegram’ga yozamanmi yoki botga?", answer: "Pulni qabul qilgan botning chatiga yozasiz. Xabarga tranzaksiya raqami va nima kelmaganini qo‘shing." },
  { question: "Sotib olgan Stars’imni yechib olib, pulga aylantira olamanmi?", answer: "Yechib olish kanal yoki bot egasining ishlab topgan daromadiga tegishli. Sotib olingan Stars’ni pulga qaytarish yo‘li bu maqolada tasdiqlanmagan, StarsPaymee esa Stars’ni foydalanuvchidan sotib olmaydi." },
  { question: "Star reaksiyaga sarflagan Stars’im kanal egasiga boradimi?", answer: "Star reaksiya kanal muallifini qo‘llab-quvvatlash uchun mo‘ljallangan. Tushum qanday hisoblanishi Star reaksiyalari haqidagi alohida maqolada yozilgan." },
  { question: "Kutish muddati men sotib olgan Stars’ga ham tegishlimi?", answer: "Kutish muddati kanal yoki botga tushgan daromadni yechib olishga tegishli. Sotib olingan Stars balansga tushgach, uni reaksiya, sovg‘a yoki xaridga sarflash mumkin." },
  { question: "Sovg‘ani Stars’ga aylantirsam, uni qaytarib olsa bo‘ladimi?", answer: "Bu maqolada buni tasdiqlab bo‘lmaydi. Tugmani bosishdan oldin ilovadagi tasdiqlash oynasini diqqat bilan o‘qing. Sovg‘a sizga qadrli bo‘lsa, uni aylantirmagan ma’qul." },
  { question: "Tranzaksiya ID qayerda turadi va u nimaga kerak?", answer: "Stars operatsiyalari tarixidan kerakli to‘lovni ochsangiz, uning raqami chiqadi. Ilova versiyasiga qarab bu joy biroz farq qilishi mumkin. Sotuvchi shu raqam orqali qaysi to‘lov haqida gap ketayotganini topadi." },
  { question: "Do‘stimga Stars olib bermoqchiman, undan nima so‘rayman?", answer: "Faqat @username’ini so‘rang. Parol, telefon raqami yoki SMS kod kerak emas. Yuborishdan oldin username’ni harfma-harf solishtiring." },
  { question: "Gram nima va Stars olish uchun u kerakmi?", answer: "Gram TON tarmog‘idagi kriptovalyutaning nomi, Toncoin bilan aloqasi alohida maqolada tushuntirilgan. So‘mda Stars yoki Premium olayotgan bo‘lsangiz, u kerak bo‘lmaydi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>XTR — это код, которым в программах ботов обозначаются Stars. Покупатель его в приложении не видит. /paysupport — команда, которую пишут самому боту по покупке, оплаченной Stars. Вывести можно только Stars, которые заработал владелец канала или бота. Star-реакция — это реакция на пост канала, за которую Stars списываются с вашего баланса. Остальные термины ниже разложены по ситуациям.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#lugatni-qanday-oqish-kerak-tort", label: "Как читать словарь: четыре группы и одно правило" },
          { href: "#sotib-olishda-uchraydigan-sozlar-stars", label: "Слова при покупке: Stars, баланс, пакет и Fragment" },
          { href: "#sarflash-atamalari-star-reaksiya-pullik", label: "Термины трат: Star-реакция, платное сообщение, подписка и подарок" },
          { href: "#daromad-tomoni-ishlangan-stars-kutish", label: "Сторона дохода: заработанные Stars, срок ожидания, вывод и Gram" },
          { href: "#tolov-muammosi-refund-paysupport-va", label: "Проблема с оплатой: refund, /paysupport и ID транзакции" },
          { href: "#bot-yozayotganlar-uchun-xtr-invoys", label: "Для тех, кто пишет бота: XTR, инвойс, pre-checkout и successful_payment" },
          { href: "#qaysi-vaziyatda-qaysi-atamani-bilish", label: "Какой термин нужен в вашей ситуации?" },
          { href: "#somda-stars-olishda-qaysi-atamalar", label: "Какие термины не понадобятся при покупке Stars за сумы?" },
        ]}
      />
      <h2 id="lugatni-qanday-oqish-kerak-tort">Как читать словарь: четыре группы и одно правило</h2>
      <p>Термины разбиты на четыре группы по тому, что вы делаете: покупаете Stars, тратите их, зарабатываете на них или пишете бота. Пятая группа пригодится, если с оплатой возникла проблема.</p>
      <p>К каждому термину — одно-два предложения. Если нужно подробнее, переходите по ссылке рядом: там отдельная статья. Как устроена система в целом, рассказано в статье <Link href="/blog/telegram-stars-qanday-ishlaydi">как работают Telegram Stars</Link>.</p>
      <p>Здесь собраны только слова, которые касаются Stars. У коллекционных подарков свои термины: модель, фон, улучшение (upgrade). Они вынесены в отдельный словарь, а здесь «подарок» описан одним пунктом.</p>
      <Notice label={"Важно"}>Цифры, сроки и цены, которых нет в официальных источниках, в словарь не попали. В таких местах стоит ссылка на официальную страницу или пометка «точно не указано».</Notice>
      <h2 id="sotib-olishda-uchraydigan-sozlar-stars">Слова при покупке: Stars, баланс, пакет и Fragment</h2>
      <p>С этими словами вы столкнётесь, когда будете покупать Stars впервые.</p>
      <CompareTable
        headers={["Термин", "Простыми словами", "Зачем знать"]}
        rows={[
          ["Telegram Stars", "Цифровая единица внутри Telegram. Ею платят ботам, каналам, за подарки и другие сервисы", <span key="r0c2">От неё зависят все остальные термины. Где применяются: <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">на что тратить Stars</Link></span>],
          ["Баланс Stars", "Сколько звёзд сейчас на вашем аккаунте", "Здесь видно, пришла покупка или нет"],
          ["Пакет Stars", "Набор Stars фиксированного объёма", "Итоговая сумма зависит от количества и способа оплаты"],
          ["Покупка через Fragment", <span key="r3c1">Оплата криптокошельком на платформе <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a></span>, "Если покупаете за сумы, этот путь не нужен"],
          ["@username", "Ваше публичное имя в Telegram, например @aziz_uz", "При покупке за сумы только оно и нужно, чтобы указать получателя"],
          ["Минимальный заказ", "Наименьшее количество, которое можно купить за раз", <span key="r5c2">В боте StarsPaymee — 50 Stars. Цены — на странице <Link href="/stars">/stars</Link></span>],
        ]}
      />
      <p>Пример: вы хотите купить Stars младшей сестре. Её пароль и номер телефона не нужны, достаточно знать @username. Если у неё нет username, пусть создаст его в настройках Telegram. Без него Stars ей не отправить.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sarflash-atamalari-star-reaksiya-pullik">Термины трат: Star-реакция, платное сообщение, подписка и подарок</h2>
      <p>Эти слова объясняют, на что уходят Stars с баланса.</p>
      <ul>
        <li><b>Star-реакция</b> — платная реакция на пост канала, которую ставят за Stars. Так поддерживают автора. Подробнее: <Link href="/blog/telegram-star-reaksiyalari">Star-реакции</Link>.</li>
        <li><b>Платные медиа</b> — фото или видео, которые открываются за Stars. Цену видно заранее, открывать или нет — решаете вы.</li>
        <li><b>Платное сообщение</b> — Stars, которые нужно заплатить, чтобы написать некоторым пользователям или каналам. Если ваше сообщение не уходит, возможно, дело в этом. Подробнее: <Link href="/blog/telegram-pulli-xabarlar-paid-messages">платные сообщения</Link>.</li>
        <li><b>Подписка за Stars</b> — регулярная оплата закрытого канала или услуги бота. Полезно знать, чтобы следить, когда подписка продлится. Подробнее: <Link href="/blog/telegram-pullik-kanal-stars-obuna">платный канал и подписка за Stars</Link>.</li>
        <li><b>Star-розыгрыш (giveaway)</b> — конкурс в канале, где приз выдаётся в Stars. Условия участия задаёт сам канал. Если у вас просят оплату или код — будьте осторожны.</li>
        <li><b>Stars в Telegram Ads</b> — пополнение рекламного бюджета через Stars. Пригодится тем, кто хочет продвигать свой канал или бота. Подробнее: <Link href="/blog/telegram-ads-stars-sarflash">как тратить Stars в Telegram Ads</Link>.</li>
        <li><b>Мини-приложение</b> — приложение, которое открывается внутри бота. Окно оплаты Stars в игре или магазине чаще всего появляется именно там.</li>
        <li><b>Подарок</b> — анимированный предмет, который оплачивается Stars и отправляется с сообщением пользователю или каналу (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Многие подарки можно за Stars превратить в коллекционные (upgrade). Это делает сам получатель, или отправитель оплачивает улучшение заранее. У коллекционных подарков свои термины: <Link href="/blog/telegram-nft-gift-nima">что такое Telegram NFT Gift</Link> и страница <Link href="/gifts">/gifts</Link>.</li>
      </ul>
      <Notice label={"Важно"}>У полученного подарка есть и кнопка обмена на Stars. Можно ли потом отменить это действие — прочитайте в окне приложения перед подтверждением. Если хотите оставить подарок на память, не торопитесь.</Notice>
      <h2 id="daromad-tomoni-ishlangan-stars-kutish">Сторона дохода: заработанные Stars, срок ожидания, вывод и Gram</h2>
      <p>Эти термины нужны владельцам каналов и ботов. Обычный покупатель встречает их редко.</p>
      <CompareTable
        headers={["Термин", "Определение", "Кому нужно"]}
        rows={[
          ["Заработанные Stars", "Звёзды, которые пришли каналу или боту за подписки, реакции и продажи", "Владельцам каналов и ботов"],
          ["Срок ожидания", <span key="r1c1">Время, через которое поступившие Stars становятся доступны для вывода. Условия — в <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">правилах использования Stars</a></span>, "Владельцу канала, который планирует доход"],
          ["Вывод", <span key="r2c1">Обмен заработанных Stars на криптовалюту способом, который определил Telegram. Технический порядок — на странице <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a></span>, "Тем, кто хочет перевести доход в деньги"],
          ["Gram", <span key="r3c1">Название криптовалюты в сети TON. Как она связана с Toncoin: <Link href="/blog/toncoin-endi-gram">Toncoin теперь Gram</Link></span>, "Тем, кто выводит Stars или покупает на Fragment"],
          ["Партнёрская (affiliate) программа", "Схема, при которой партнёр, приведший покупателей в бота, получает долю от поступлений в Stars. Долю устанавливает владелец бота", "Владельцам ботов и тем, кто их рекламирует"],
          ["Рейтинг Telegram", <span key="r5c1">Показатель в профиле. Как он связан с тратами Stars: <Link href="/blog/telegram-reyting-stars-sarfi-hisoblash">рейтинг и расход Stars</Link></span>, "Тем, кто хочет, чтобы профиль выглядел надёжно"],
        ]}
      />
      <p>Не путайте два понятия. Вывод касается заработанного дохода. Перепродать за деньги Stars, купленные в магазине, — совсем другая история.</p>
      <p>StarsPaymee не выкупает у пользователей Stars и подарки. Заработанные Stars выводятся только способом, который определил Telegram.</p>
      <h2 id="tolov-muammosi-refund-paysupport-va">Проблема с оплатой: refund, /paysupport и ID транзакции</h2>
      <p>Оплата прошла, а товар не пришёл. В такой ситуации пригодятся три термина.</p>
      <ul>
        <li><b>Refund (возврат)</b> — отмена платежа в Stars с возвратом звёзд покупателю. Обычно его делает бот, который получил оплату. Подробнее: <Link href="/blog/telegram-stars-qaytarib-olish">как вернуть Telegram Stars</Link>.</li>
        <li><b>/paysupport</b> — команда, которую отправляют боту, принявшему оплату в Stars. Через неё бот принимает обращения по платежам. Команда описана в <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">документации по платежам ботов</a>. Срок ответа в официальных источниках точно не указан.</li>
        <li><b>ID транзакции</b> — номер, который есть у каждого платежа в Stars. Именно по нему ваш платёж отличают от остальных, когда вы жалуетесь.</li>
      </ul>
      <p>Если возникла проблема, действуйте по порядку:</p>
      <Steps>
        <Step title={"Откройте историю"}>проверьте, есть ли платёж в списке операций со Stars.</Step>
        <Step title={"Сохраните ID"}>откройте операцию и скопируйте номер транзакции или сделайте скриншот.</Step>
        <Step title={"Напишите боту"}>в чат бота, которому ушли деньги, отправьте команду /paysupport или обратитесь через раздел помощи в боте.</Step>
        <Step title={"Напишите один раз"}>заранее срок ответа никто не обещает. Повторная отправка одного и того же сообщения дело не ускорит.</Step>
        <Step title={"Если покупали за сумы"}>по заказу в StarsPaymee пишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и приложите данные заказа.</Step>
      </Steps>
      <p>Обращение к боту лучше делать коротким. Например: «Вчера в 21:40 оплатил 100 Stars, ID транзакции прилагаю. Платёж прошёл, но пакет в игре не открылся». Время, сумма, ID и что именно не пришло — продавцу этих четырёх пунктов достаточно.</p>
      <p>Если Stars вообще не поступили, есть отдельная инструкция: <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars не пришли — что делать</Link>.</p>
      <h2 id="bot-yozayotganlar-uchun-xtr-invoys">Для тех, кто пишет бота: XTR, инвойс, pre-checkout и successful_payment</h2>
      <p>Эти слова нужны только тем, кто пишет бота или подключает к нему оплату. В приложении покупателя вместо «XTR» показывается значок Stars и количество.</p>
      <CompareTable
        headers={["Термин", "Определение", "Где встречается"]}
        rows={[
          ["XTR", <span key="r0c1">Код валюты для платежей в Stars в Bot API. Как его применять — смотрите в <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">документации по платежам ботов</a></span>, "При указании валюты в инвойсе"],
          ["Инвойс", "Счёт, который отправляет бот: название товара, описание и количество Stars", "До того, как покупатель увидит кнопку «Оплатить»"],
          ["Pre-checkout", "Этап, на котором бот подтверждает заказ перед завершением оплаты", "Если товар закончился или цена изменилась, бот отклоняет заказ здесь"],
          ["successful_payment", "Сообщение боту о том, что оплата прошла", "Только после него выдаётся товар"],
          ["Refund API", "Метод, которым бот возвращает покупателю платёж в Stars", "Когда покупатель обращается через /paysupport"],
        ]}
      />
      <p>Названия методов и параметры берите только из официальной документации: <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a> и <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/bots/payments-stars</a>. Этапы интеграции описаны в статье <Link href="/blog/telegram-stars-api-nima-ulanish">Telegram Stars API</Link>.</p>
      <p>Частая ошибка — выдать товар на этапе pre-checkout. В этот момент оплата ещё не завершена. Если покупатель её отменит, товар уйдёт бесплатно.</p>
      <h2 id="qaysi-vaziyatda-qaysi-atamani-bilish">Какой термин нужен в вашей ситуации?</h2>
      <p>Учить весь словарь наизусть не нужно. Найдите свою ситуацию:</p>
      <ul>
        <li><b>«Хочу просто купить Stars»</b> — Stars, баланс, @username. Если покупаете другу, проверьте username дважды: ошибка в одной букве — и Stars уйдут другому человеку.</li>
        <li><b>«Ставлю Star-реакции в канале»</b> — Star-реакция. Перед нажатием смотрите на количество: Stars списываются с вашего баланса.</li>
        <li><b>«Хочу поздравить друга»</b> — подарок. Учтите, что улучшение можно оплатить заранее.</li>
        <li><b>«Зарабатываю на канале»</b> — заработанные Stars, срок ожидания, вывод, Gram.</li>
        <li><b>«Оплата прошла, товара нет»</b> — refund, /paysupport, ID транзакции.</li>
        <li><b>«Пишу бота»</b> — XTR, инвойс, pre-checkout, successful_payment.</li>
      </ul>
      <p>Во всех ситуациях работает одно правило: при работе со Stars никто не должен спрашивать у вас пароль, SMS-код или пароль двухэтапной проверки. Если кто-то пишет «пришлите код для возврата» — это обман. Получили такое сообщение — не отвечайте и прекратите переписку.</p>
      <h2 id="somda-stars-olishda-qaysi-atamalar">Какие термины не понадобятся при покупке Stars за сумы?</h2>
      <p>При покупке через StarsPaymee не нужны Fragment, TON-кошелёк, XTR и криптовалюта. Оплата в сумах: Click, Payme, Uzum, Paynet (в приложении или наличными через терминал), перевод на карту UzCard/HUMO или баланс бота. Иностранная карта и VPN тоже не нужны.</p>
      <Steps>
        <Step title={"Откройте бота"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</Step>
        <Step title={"Введите @username"}>свой или друга. Пароль и SMS-код не запрашиваются.</Step>
        <Step title={"Выберите количество"}>минимум 50 Stars.</Step>
        <Step title={"Выберите способ оплаты"}>цена 1 Stars зависит от способа: переводом на карту или с баланса бота — {som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Итоговая сумма видна в боте до оплаты.</Step>
        <Step title={"Проверьте баланс"}>заказ обычно доставляется автоматически за несколько секунд.</Step>
      </Steps>
      <p>Полная инструкция по покупке — в статье <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">как купить Telegram Stars в Узбекистане</Link>. StarsPaymee — независимый сервис и не входит в Telegram.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts (API)" },
          { href: "https://telegram.org/blog/profile-music-gift-themes", label: "Music on Profiles, … Gift Themes" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace…" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "XTR — это отдельная валюта или другое название Stars?", answer: "XTR — технический код Stars в платежах ботов, а не отдельные деньги. Его видит разработчик в коде, а покупатель в приложении видит Stars." },
  { question: "Нужно ли открывать Fragment или TON-кошелёк, чтобы купить Stars?", answer: "Нет. Fragment — лишь один из вариантов для тех, кто платит криптовалютой. В @StarsPaymee_bot вы платите в сумах и указываете только @username." },
  { question: "Куда писать /paysupport — в Telegram или боту?", answer: "В чат того бота, который принял деньги. Добавьте к сообщению номер транзакции и опишите, что не пришло." },
  { question: "Можно ли вывести купленные Stars и превратить их в деньги?", answer: "Вывод относится к доходу, который заработал владелец канала или бота. Способ вернуть деньги за купленные Stars в этой статье не подтверждён, а StarsPaymee не выкупает Stars у пользователей." },
  { question: "Stars, потраченные на Star-реакцию, получает владелец канала?", answer: "Star-реакция задумана как поддержка автора канала. Как учитываются эти поступления, разобрано в отдельной статье о Star-реакциях." },
  { question: "Срок ожидания касается и купленных мной Stars?", answer: "Срок ожидания относится к выводу дохода, поступившего каналу или боту. Купленные Stars после зачисления на баланс можно сразу тратить на реакции, подарки и покупки." },
  { question: "Если обменять подарок на Stars, можно ли получить его обратно?", answer: "В этой статье подтвердить это нельзя. Перед нажатием кнопки внимательно прочитайте окно подтверждения в приложении. Если подарок вам дорог, лучше его не обменивать." },
  { question: "Где найти ID транзакции и зачем он нужен?", answer: "Откройте нужный платёж в истории операций со Stars — там будет его номер. В зависимости от версии приложения это место может немного отличаться. По этому номеру продавец находит, о каком платеже идёт речь." },
  { question: "Хочу купить Stars другу — что у него спросить?", answer: "Только @username. Пароль, номер телефона и SMS-код не нужны. Перед отправкой сверьте username по буквам." },
  { question: "Что такое Gram и нужен ли он для покупки Stars?", answer: "Gram — название криптовалюты в сети TON, о её связи с Toncoin есть отдельная статья. Если вы покупаете Stars или Premium за сумы, Gram не понадобится." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>XTR is the code bot software uses for Stars. Buyers never see it in the app. /paysupport is a command you send to the bot itself about a purchase you paid for in Stars. Withdrawal only applies to Stars that a channel or bot owner has earned. A Star reaction is a reaction on a channel post that you pay for from your own Stars balance. The other terms are grouped by situation below.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#lugatni-qanday-oqish-kerak-tort", label: "How to use this glossary: four groups and one rule" },
          { href: "#sotib-olishda-uchraydigan-sozlar-stars", label: "Buying terms: Stars, balance, packages and Fragment" },
          { href: "#sarflash-atamalari-star-reaksiya-pullik", label: "Spending terms: Star reactions, paid messages, subscriptions and gifts" },
          { href: "#daromad-tomoni-ishlangan-stars-kutish", label: "The earning side: earned Stars, waiting period, withdrawal and Gram" },
          { href: "#tolov-muammosi-refund-paysupport-va", label: "Payment problems: refund, /paysupport and transaction ID" },
          { href: "#bot-yozayotganlar-uchun-xtr-invoys", label: "For bot developers: XTR, invoice, pre-checkout and successful_payment" },
          { href: "#qaysi-vaziyatda-qaysi-atamani-bilish", label: "Which terms do you actually need?" },
          { href: "#somda-stars-olishda-qaysi-atamalar", label: "Which terms you can skip when buying Stars in som" },
        ]}
      />
      <h2 id="lugatni-qanday-oqish-kerak-tort">How to use this glossary: four groups and one rule</h2>
      <p>The terms are split into four groups by situation: buying Stars, spending them, earning from them and building a bot. A fifth group covers what to do when a payment goes wrong.</p>
      <p>Each term gets a sentence or two. If you need more detail, the link next to it leads to a full article. For a general explanation of the system, see <Link href="/blog/telegram-yulduz-kerak">what Telegram Stars are for</Link>.</p>
      <p>This glossary only covers Stars. Collectible gift terms like model, backdrop and upgrade have their own glossary. Here, “gift” is treated as a single term.</p>
      <Notice label={"Important"}>Numbers, deadlines and prices that official sources don’t confirm were left out. Where that happens, you’ll find a link to the official page or a note saying the detail isn’t specified.</Notice>
      <h2 id="sotib-olishda-uchraydigan-sozlar-stars">Buying terms: Stars, balance, packages and Fragment</h2>
      <p>You’ll see these words the first time you buy Stars.</p>
      <CompareTable
        headers={["Term", "Plain meaning", "Why it matters"]}
        rows={[
          ["Telegram Stars", "A digital unit inside Telegram. You use it to pay for bots, channels, gifts and other services", <span key="r0c2">Every other term depends on it. See where they’re used: <Link href="/blog/telegram-stars-yoki-premium#stars-qachon">when to use Stars</Link></span>],
          ["Stars balance", "The number of Stars on your account", "This is where you check whether a purchase arrived"],
          ["Stars package", "A fixed amount of Stars sold as a bundle", "The final total depends on the amount and the payment method"],
          ["Buying via Fragment", <span key="r3c1">Paying with a crypto wallet on <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a></span>, "You don’t need this route if you’re paying in som"],
          ["@username", "Your public Telegram name, for example @aziz_uz", "When you buy in som, this is the only thing needed to identify the recipient"],
          ["Minimum order", "The smallest amount you can buy at once", <span key="r5c2">In the StarsPaymee bot it’s 50 Stars. Prices are on the <Link href="/stars">/stars</Link> page</span>],
        ]}
      />
      <p>For example, say you want to buy Stars for your younger sister. You don’t need her password or phone number, just her @username. If she hasn’t set one up, she has to create it in Telegram settings herself. Otherwise you can’t send her Stars.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sarflash-atamalari-star-reaksiya-pullik">Spending terms: Star reactions, paid messages, subscriptions and gifts</h2>
      <p>These terms describe what the Stars on your balance get spent on.</p>
      <ul>
        <li><b>Star reaction</b>: a paid reaction on a channel post, made with Stars. People use it to support the author. More: <Link href="/blog/telegram-star-reaksiyalari">Star reactions</Link>.</li>
        <li><b>Paid media</b>: a photo or video you pay Stars to unlock. You see the price first and decide whether to open it.</li>
        <li><b>Paid message</b>: Stars you pay to message certain users or channels. If your message won’t send, this could be why. More: <a href="https://telegram.org/blog/star-messages-gateway-2-0-and-more#how-to-enable-star-messages" target="_blank" rel="noopener noreferrer">Telegram’s guide to Star Messages</a>.</li>
        <li><b>Stars subscription</b>: a recurring payment for a private channel or a bot service. It helps to know this term so you can keep track of renewal dates. More: <Link href="/blog/telegram-pullik-kanal-stars-obuna">paid channels and Stars subscriptions</Link>.</li>
        <li><b>Star giveaway</b>: a contest run by a channel where the prize is Stars. The channel sets the rules for entering. If anyone asks you for a payment or a code to take part, be careful.</li>
        <li><b>Stars in Telegram Ads</b>: topping up an ad budget with Stars. This is for people who want to promote a channel or bot. More: <Link href="/blog/telegram-ads-stars-sarflash">spending Stars on Telegram Ads</Link>.</li>
        <li><b>Mini App</b>: an app that opens inside a bot. In games and shops, the Stars payment window usually appears here.</li>
        <li><b>Gift</b>: an animated item you pay for with Stars. It’s sent with a message to a user or a channel (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Many gifts can be upgraded into collectible gifts for Stars. The recipient can do this, or the sender can pay for it in advance. Collectible gifts have their own vocabulary: see <Link href="/blog/telegram-nft-gift-nima">what a Telegram NFT gift is</Link> and the <Link href="/gifts">/gifts</Link> page.</li>
      </ul>
      <Notice label={"Important"}>You’ll also see a button that converts a received gift into Stars. Before you confirm, read the in-app window to find out whether this can be undone. If you want to keep the gift as a memento, don’t rush.</Notice>
      <h2 id="daromad-tomoni-ishlangan-stars-kutish">The earning side: earned Stars, waiting period, withdrawal and Gram</h2>
      <p>Channel and bot owners need these terms. Regular buyers rarely come across them.</p>
      <CompareTable
        headers={["Term", "Definition", "Who needs it"]}
        rows={[
          ["Earned Stars", "Stars a channel or bot receives from subscriptions, reactions and sales", "Channel and bot owners"],
          ["Waiting period", <span key="r1c1">The time before incoming Stars can be withdrawn. The rules are in the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars Terms of Service</a></span>, "Channel owners planning their income"],
          ["Withdrawal", <span key="r2c1">Exchanging earned Stars for cryptocurrency the way Telegram allows. The technical process is on <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a></span>, "Anyone who wants to turn earnings into money"],
          ["Gram", <span key="r3c1">The name of the cryptocurrency on the TON network. How it relates to Toncoin: <Link href="/blog/toncoin-endi-gram">Toncoin is now Gram</Link></span>, "People withdrawing Stars or buying on Fragment"],
          ["Affiliate program", "A setup where a partner who brings buyers to a bot gets a share of its Stars revenue. The bot owner sets the share", "Bot owners and the people promoting them"],
          ["Telegram rating", <span key="r5c1">A score shown on a profile. How it relates to Stars spending: <Link href="/blog/telegram-reyting-stars-sarfi-hisoblash">rating and Stars spending</Link></span>, "People who want their profile to look trustworthy"],
        ]}
      />
      <p>Don’t mix up two separate ideas. Withdrawal applies to income you’ve earned. Selling Stars you bought from a store back for money is a completely different matter.</p>
      <p>StarsPaymee doesn’t buy Stars or gifts from users. Earned Stars can only be withdrawn the way Telegram allows.</p>
      <h2 id="tolov-muammosi-refund-paysupport-va">Payment problems: refund, /paysupport and transaction ID</h2>
      <p>The payment went through, but what you paid for never showed up. You’ll need three terms here.</p>
      <ul>
        <li><b>Refund</b>: cancelling a Stars payment and returning the Stars to the buyer. Usually the bot that received the payment does this. More: <Link href="/blog/telegram-stars-qaytarib-olish">getting Telegram Stars back</Link>.</li>
        <li><b>/paysupport</b>: a command you send to a bot that accepted Stars from you. The bot takes payment complaints through it. It’s described in the <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">bot payments documentation</a>. Official sources don’t say how quickly bots must reply.</li>
        <li><b>Transaction ID</b>: the unique number of each Stars payment. When you file a complaint, this number is what separates your payment from everyone else’s.</li>
      </ul>
      <p>If something goes wrong, take these steps in order:</p>
      <Steps>
        <Step title={"Open your history"}>check your list of Stars transactions to see if the payment is there.</Step>
        <Step title={"Save the ID"}>open the transaction and copy its number or take a screenshot.</Step>
        <Step title={"Message the bot"}>in the chat with the bot you paid, send /paysupport or use the bot’s help section.</Step>
        <Step title={"Write once"}>nobody can promise you a reply time in advance. Sending the same message over and over won’t make things faster.</Step>
        <Step title={"If you paid in som"}>for a StarsPaymee order, write to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> and include your order details.</Step>
      </Steps>
      <p>Keep your message to the bot short. For example: “Yesterday at 21:40 I paid 100 Stars, transaction ID attached. The payment went through, but the in-game pack didn’t unlock.” The time, the amount, the ID and what’s missing are all the seller needs.</p>
      <p>If your Stars never arrived at all, there’s a separate guide: <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars didn’t arrive: what to do</Link>.</p>
      <h2 id="bot-yozayotganlar-uchun-xtr-invoys">For bot developers: XTR, invoice, pre-checkout and successful_payment</h2>
      <p>These terms only matter if you’re building a bot or adding payments to one. In the buyer’s app, “XTR” shows up as the Stars icon and an amount.</p>
      <CompareTable
        headers={["Term", "Definition", "When it comes up"]}
        rows={[
          ["XTR", <span key="r0c1">The currency code the Bot API uses for Stars payments. Check how it’s used in the <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">bot payments documentation</a></span>, "When you set the currency while creating an invoice"],
          ["Invoice", "The bill a bot sends: product name, description and the amount in Stars", "Before the buyer sees the “Pay” button"],
          ["Pre-checkout", "The step where the bot confirms the order before the payment completes", "If an item is sold out or the price changed, the bot declines here"],
          ["successful_payment", "The message the bot gets once a payment goes through", "The product is delivered after this"],
          ["Refund API", "The method a bot uses to return a Stars payment to the buyer", "When a buyer asks for help through /paysupport"],
        ]}
      />
      <p>Take method names and parameters only from the official docs: <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/api/stars</a> and <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">core.telegram.org/bots/payments-stars</a>. The integration steps are covered in <Link href="/blog/telegram-stars-api-nima-ulanish">the Telegram Stars API</Link>.</p>
      <p>A common mistake is delivering the product at the pre-checkout step. At that point the payment isn’t finished yet. If the buyer cancels, the product is gone and you’ve received nothing.</p>
      <h2 id="qaysi-vaziyatda-qaysi-atamani-bilish">Which terms do you actually need?</h2>
      <p>You don’t need to memorize the whole glossary. Find your situation:</p>
      <ul>
        <li><b>“I just want to buy Stars”</b>: Stars, balance, @username. If you’re buying for a friend, double-check the username. One wrong letter sends the Stars to someone else.</li>
        <li><b>“I want to leave a Star reaction in a channel”</b>: Star reaction. Check the amount before you tap, because the Stars come out of your own balance.</li>
        <li><b>“I want to send a friend a congratulations”</b>: gift. Remember that you can pay for the upgrade in advance.</li>
        <li><b>“I want to earn from my channel”</b>: earned Stars, waiting period, withdrawal, Gram.</li>
        <li><b>“The payment went through, but nothing arrived”</b>: refund, /paysupport, transaction ID.</li>
        <li><b>“I’m building a bot”</b>: XTR, invoice, pre-checkout, successful_payment.</li>
      </ul>
      <p>One rule applies everywhere. Nobody dealing with Stars should ever ask for your password, SMS code or two-step verification password. If someone says “send me your code for the refund,” it’s a scam. If you get a message like that, don’t answer, and stop talking to them.</p>
      <h2 id="somda-stars-olishda-qaysi-atamalar">Which terms you can skip when buying Stars in som</h2>
      <p>When you buy through StarsPaymee, you don’t need Fragment, a TON wallet, XTR or crypto. You pay in som with Click, Payme, Uzum, Paynet (including cash in the Paynet app or at a Paynet terminal), a transfer to an UzCard/HUMO card, or your bot balance. You also don’t need an international card or a VPN.</p>
      <Steps>
        <Step title={"Open the bot"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</Step>
        <Step title={"Enter the @username"}>yours or a friend’s. You won’t be asked for a password or SMS code.</Step>
        <Step title={"Choose the amount"}>the minimum is 50 Stars.</Step>
        <Step title={"Choose a payment method"}>the price of 1 Star depends on how you pay. It’s {som(STARS_PER_UNIT_UZS, "en")} by card transfer or from your bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. The bot shows the final total before you pay.</Step>
        <Step title={"Check your balance"}>orders are usually delivered automatically within a few seconds.</Step>
      </Steps>
      <p>The full buying guide is in <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">buying Telegram Stars in Uzbekistan</Link>. StarsPaymee is an independent service and isn’t part of Telegram.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts (API)" },
          { href: "https://telegram.org/blog/profile-music-gift-themes", label: "Music on Profiles, … Gift Themes" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace…" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Is XTR a separate currency or just another name for Stars?", answer: "XTR is the technical code for Stars in bot payments, not a separate currency. Bot developers see it in their code, while buyers see Stars in the app." },
  { question: "Do I need Fragment or a TON wallet to get Stars?", answer: "No. Fragment is only one option, for people paying in crypto. In @StarsPaymee_bot you pay in som and only enter a @username." },
  { question: "Do I send /paysupport to Telegram or to the bot?", answer: "Send it in the chat with the bot that took your money. Include the transaction number and say what didn’t arrive." },
  { question: "Can I withdraw the Stars I bought and turn them into money?", answer: "Withdrawal is for income that a channel or bot owner has earned. This article can’t confirm any way to cash out Stars you bought, and StarsPaymee doesn’t buy Stars from users." },
  { question: "Do the Stars I spend on a Star reaction go to the channel owner?", answer: "Star reactions are meant to support the channel’s author. How the revenue is counted is explained in the separate article on Star reactions." },
  { question: "Does the waiting period apply to Stars I bought?", answer: "The waiting period only applies to withdrawing income a channel or bot has earned. Once Stars you bought reach your balance, you can spend them on reactions, gifts or purchases." },
  { question: "If I convert a gift into Stars, can I get the gift back?", answer: "This article can’t confirm that you can. Read the in-app confirmation window carefully before tapping the button. If the gift means something to you, it’s safer to keep it." },
  { question: "Where do I find the transaction ID, and what is it for?", answer: "Open the payment in your Stars transaction history and its number will be shown. The exact spot can vary a little between app versions. The seller uses this number to find your payment." },
  { question: "I want to buy Stars for a friend. What do I need from them?", answer: "Just ask for their @username. You don’t need a password, phone number or SMS code. Before sending, compare the username letter by letter." },
  { question: "What is Gram, and do I need it to buy Stars?", answer: "Gram is the name of the cryptocurrency on the TON network, and a separate article explains how it relates to Toncoin. You don’t need it if you’re buying Stars or Premium in som." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["telegram stars atamalari","telegram stars lug'ati","XTR nima","paysupport nima","stars yechib olish nima","star reaksiya nima","telegram stars kutish muddati","pre-checkout successful_payment","термины telegram stars","что такое XTR в telegram","telegram stars paysupport что это","вывод telegram stars что это"],
  howToSteps: [
    { name: "Tarixni oching", text: "Stars operatsiyalari ro‘yxatida to‘lov bor-yo‘qligini tekshiring." },
    { name: "ID’ni saqlang", text: "operatsiyani ochib, tranzaksiya raqamini ko‘chiring yoki skrinshot oling." },
    { name: "Botga yozing", text: "pul o‘tgan botning chatiga /paysupport buyrug‘ini yoki botdagi yordam bo‘limi orqali yozing." },
    { name: "Bir marta yozing", text: "javob muddatini hech kim oldindan va’da qila olmaydi. Bir xil xabarni qayta-qayta yuborish ishni tezlashtirmaydi." },
    { name: "So‘mdagi xarid bo‘lsa", text: "StarsPaymee buyurtmasi bo‘yicha @StarsPaymeeSupport’ga buyurtma ma’lumotlari bilan yozing." },
  ],
  locales: {
    uz: {
      title: "XTR, /paysupport, Star reaksiya nima? Telegram Stars atamalari lug‘ati",
      excerpt: "XTR — bot to‘lovlarida Stars’ni bildiruvchi kod, /paysupport — xarid bo‘yicha botga yoziladigan buyruq, yechib olish esa ishlangan Stars’ni kriptoga almashtirish. Qolgan atamalar vaziyat bo‘yicha jamlangan.",
      metaTitle: "XTR, /paysupport, Star reaksiya nima? Telegram Stars",
      metaDescription: "XTR — bot to‘lovlarida Stars’ni bildiruvchi kod, /paysupport — xarid bo‘yicha botga yoziladigan buyruq, yechib olish esa ishlangan Stars’ni kriptoga…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Что такое XTR, /paysupport и Star-реакция? Словарь терминов Telegram Stars",
      excerpt: "XTR — это код Stars в платежах ботов, /paysupport — команда боту, если с покупкой что-то не так, а вывод — обмен заработанных Stars на криптовалюту. Остальные термины собраны по ситуациям.",
      metaTitle: "Что такое XTR, /paysupport и Star-реакция? Словарь терминов",
      metaDescription: "XTR — это код Stars в платежах ботов, /paysupport — команда боту, если с покупкой что-то не так, а вывод — обмен заработанных Stars на криптовалюту.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "What Are XTR, /paysupport and Star Reactions? A Telegram Stars Glossary",
      excerpt: "XTR is the code bots use for Stars in payments. /paysupport is the command you send a bot about a purchase. Withdrawal turns earned Stars into crypto. The glossary groups the other terms by situation.",
      metaTitle: "What Are XTR, /paysupport and Star Reactions? A Telegram",
      metaDescription: "XTR is the code bots use for Stars in payments. /paysupport is the command you send a bot about a purchase. Withdrawal turns earned Stars into crypto.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
