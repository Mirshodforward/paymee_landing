import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "botga-stars-bilan-tolashdan-oldin-tekshiruv";

/**
 * Botga Stars bilan to‘lash xavfsizmi: to‘lovdan oldin nimani tekshirasiz
 *
 * Avtoblogyoz yasagan maqola (2026-11-30): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Stars balansini begona bot yoki mini ilovada kontent, xizmat yoki obunaga sarflamoqchi bo'lgan Telegram foydalanuvchisi «botga stars bilan to'lash xavfsizmi», «stars to'lov oynasi» deb qidiradi va yulduzlarini yo'qotmaslik uchun nimani tekshirishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-11-30):
 *   https://telegram.org/faq
 *   https://core.telegram.org/bots/payments-stars
 *   https://telegram.org/tos/bot-developers
 *   https://telegram.org/tos/stars
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Botga Stars bilan to‘lashda xavf ancha kamayadi, agar bot yuborgan invoys oynasi orqali to‘lasangiz va sotuvchi botni oldindan tekshirsangiz. Xavf Stars tizimida emas, sotuvchida bo‘ladi: nomi o‘xshash soxta bot, «sovg‘a qilib yuboring» degan so‘rov yoki tashqi karta. To‘lashdan oldin tavsif va summani o‘qing, /paysupport ishlashini tekshiring, to‘lovdan keyin xabarni saqlab qo‘ying.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#botga-stars-bilan-tolash-qanday", label: "Botga Stars bilan to‘lash qanday ishlaydi va xavf qayerda?" },
          { href: "#tolov-oynasida-nimani-oqish-kerak", label: "To‘lov oynasida nimani o‘qish kerak?" },
          { href: "#sotuvchi-botni-qanday-tekshiraman", label: "Sotuvchi botni qanday tekshiraman?" },
          { href: "#qaysi-sorovlar-korilsa-tolovni-toxtatish", label: "Qaysi so‘rovlar ko‘rilsa to‘lovni to‘xtatish kerak?" },
          { href: "#birinchi-marta-tolayotgan-bolsam-qanday", label: "Birinchi marta to‘layotgan bo‘lsam, qanday qadam tashlayman?" },
          { href: "#tolovdan-keyin-pul-ketganini-qayerdan", label: "To‘lovdan keyin pul ketganini qayerdan ko‘raman?" },
          { href: "#buyurtma-kelmasa-yoki-notogri-kelsa", label: "Buyurtma kelmasa yoki noto‘g‘ri kelsa nima qilaman?" },
          { href: "#stars-qaytariladimi", label: "Stars qaytariladimi?" },
          { href: "#ikki-daqiqalik-nazorat-royxati-tolashdan", label: "Ikki daqiqalik nazorat ro‘yxati: to‘lashdan oldin 7 ta savol" },
        ]}
      />
      <h2 id="botga-stars-bilan-tolash-qanday">Botga Stars bilan to‘lash qanday ishlaydi va xavf qayerda?</h2>
      <p>Telegram Stars Telegram ichidagi raqamli tovar va xizmatlarga to‘lash uchun ishlatiladi. Bu <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> sahifasida yozilgan. Bot yoki mini ilova shu yulduzlar evaziga kontent, xizmat, o‘yin ichidagi narsa yoki obuna sotadi.</p>
      <p>To‘g‘ri yo‘l bitta: bot invoys xabarini tuzadi. Unda tovar yoki xizmat tavsifi va to‘lanadigan summa bo‘ladi, yonida mahsulot rasmi va ko‘zga tashlanadigan Pay tugmasi turadi (<a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Bot Payments API</a>). To‘lash uchun shu tugmani bosasiz.</p>
      <p>Telegram o‘sha sahifada siz uchun to‘lovni amalga oshiradigan botlardan foydalanishda o‘ta ehtiyot bo‘lishni maslahat beradi. Amalda xavf ikki joyda bo‘ladi:</p>
      <ul>
        <li><b>kim sotyapti</b> — to‘g‘ri botdamisiz yoki nomi o‘xshash nusxadami;</li>
        <li><b>to‘lov qanday so‘ralyapti</b> — invoys orqalimi yoki «sovg‘a qilib yuboring», «kartaga tashlang» kabi aylanma yo‘l bilanmi.</li>
      </ul>
      <p>Stars tizimi umuman qanchalik xavfsiz ekani alohida maqolada yozilgan: <Link href="/blog/telegram-stars-xavfsizmi">Telegram Stars xavfsizmi</Link>. Yulduzlarni qayerdan sotib olishni tanlayotgan bo‘lsangiz, <Link href="/blog/ishonchli-stars-xizmatini-tanlash">ishonchli Stars xizmatini tanlash</Link> maqolasini o‘qing. Bu maqola faqat balansdagi Stars’ni begona botda sarflash haqida.</p>
      <h2 id="tolov-oynasida-nimani-oqish-kerak">To‘lov oynasida nimani o‘qish kerak?</h2>
      <p>Invoys ochilganda shoshmang. Rasmiy hujjatga ko‘ra unda mahsulot tavsifi va summa bo‘ladi. Har bir qismni quyidagicha o‘qing:</p>
      <CompareTable
        headers={["Oynadagi qism", "Nimaga qarash", "Shubhali holat"]}
        rows={[
          ["Mahsulot nomi va tavsifi", "Bot chatida va’da qilingan narsa bilan bir xilmi", "Tavsif bo‘sh, umumiy yoki boshqa mahsulot haqida"],
          ["Summa (Stars’da)", "E’lon qilingan narxga mosmi", "Summa e’londagidan katta yoki kutilmagan nol qo‘shilgan"],
          ["Rasm", "Mahsulotga mos keladimi", "Rasm boshqa tovarni ko‘rsatadi"],
          ["Pay tugmasi", "Invoys xabarining ichida turibdimi", "Tugma o‘rniga tashqi havola yoki «qo‘lda yuboring» degan matn"],
          ["Invoys kelgan chat", "Siz o‘zingiz ochgan botning chatimi", "Invoys begona akkauntdan yoki forward qilib kelgan"],
        ]}
      />
      <p>Sotuvchi bot nomi va balansingiz oynada aynan qanday ko‘rinishi rasmiy manbada aniq ko‘rsatilmagan. Ilova versiyasiga qarab farq qilishi ham mumkin. Shuning uchun ekrandagi har bir yozuvni o‘zingiz o‘qing.</p>
      <p>Ikki oddiy qoida bor. Tavsifdagi va’da chatda aytilgan narsa bilan bir xil bo‘lishi kerak. Summa kutganingizdan katta bo‘lsa, to‘lamang va avval botdan sababini so‘rang.</p>
      <h3>Obuna bo‘lsa</h3>
      <p>Obuna davri, keyingi yechilish sanasi va avtomatik yangilanish shartlari bu maqolada rasmiy manbadan tasdiqlanmagan. To‘lashdan oldin uch narsani aniqlang:</p>
      <ul>
        <li>oynada muddat yozilganmi;</li>
        <li>bot tavsifida yangilanish haqida nima deyilgan;</li>
        <li>obunani qanday bekor qilish mumkin.</li>
      </ul>
      <p>Bekor qilish tartibini botdan oldindan so‘rang. Bot javob bermasa, buni ogohlantiruvchi belgi deb biling.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sotuvchi-botni-qanday-tekshiraman">Sotuvchi botni qanday tekshiraman?</h2>
      <p><a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">Dasturchilar shartlariga</a> ko‘ra raqamli mahsulot va xizmat e’lon qilinganidek yetkazilishi dasturchining burchi. Demak, muammo chiqsa, sotuvchi bot bilan gaplashasiz. To‘lovdan oldin u qaysi bot ekanini aniqlab oling:</p>
      <ul>
        <li><b>@username’ni harfma-harf solishtiring.</b> Kichik l va katta I, 0 raqami va o harfi, ortiqcha pastki chiziq — soxta nusxalar ko‘pincha shunday farqlanadi. Bu rasmiy qoida emas, muharrirning maslahati.</li>
        <li><b>Profil va tavsifni o‘qing.</b> Bot nima sotishini, aloqa manzilini va to‘lov masalasida kimga yozish kerakligini qarang. Tavsif bo‘sh yoki chalkash bo‘lsa, ehtiyot bo‘ling.</li>
        <li><b>Mini ilovani botning o‘zidan oching.</b> Reklama, forward qilingan xabar yoki begona chatdagi tugma sizni boshqa bot ichidagi ilovaga olib borishi mumkin. Ilovani o‘zingiz tekshirgan bot chatidagi tugmadan ishga tushiring.</li>
        <li><b>Haddan tashqari arzon narxga ishonmang.</b> Rasmiy hujjatlarda bu haqda alohida yozilmagan, bu muharrir kuzatuvi: bozordagidan ancha past narx, «ikki baravar qaytaramiz» yoki «Stars’ingizni ko‘paytiramiz» degan va’dalar aldovda tez-tez uchraydi.</li>
        <li><b>/paysupport’ni oldindan sinab ko‘ring.</b> Dasturchi shartlariga ko‘ra bot bu buyruqqa javob bera olishi shart. Javob kelmasa, to‘lovdan keyin ham yordam olish qiyin bo‘lishi mumkin.</li>
      </ul>
      <h2 id="qaysi-sorovlar-korilsa-tolovni-toxtatish">Qaysi so‘rovlar ko‘rilsa to‘lovni to‘xtatish kerak?</h2>
      <h3>Stars’ni sovg‘a yoki boshqa yo‘l bilan «yuborib qo‘ying»</h3>
      <p><a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars shartlariga</a> ko‘ra shaxsiy balansdagi Stars’ni sotib, yechib olib, o‘tkazib yoki boshqa maqsadda ishlatib bo‘lmaydi. Sovg‘a esa boshqa foydalanuvchiga yuboriladigan animatsiyali narsa, xarid uchun to‘lov emas. Bot invoys o‘rniga «avval sovg‘a jo‘nating, keyin mahsulotni beraman» desa, bu oddiy xarid yo‘li emas.</p>
      <h3>Raqamli tovar uchun Telegram’dan tashqarida to‘lov</h3>
      <p>Raqamli tovar va xizmatlar faqat Telegram Stars bilan to‘lanishi shart. Bu talab texnik hujjatda ham, dasturchi shartlarida ham yozilgan. Kontent, obuna yoki o‘yin ichidagi narsa uchun karta raqami, kripto hamyon yoki tashqi sayt so‘ralsa, bu qoidaga zid. Batafsil: <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">«faqat Stars» qoidasi</Link>.</p>
      <h3>Login kodi, SMS yoki 2FA paroli</h3>
      <p>Botdagi xarid uchun login kodi, SMS yoki 2FA parolini birovga aytishingiz kerak emas. Bot yoki «yordamchi» shularni so‘rasa, akkauntingizni egallashga urinish deb qabul qiling. Bu muharrirning ogohlantirishi: rasmiy to‘lov hujjatida alohida yozilmagan.</p>
      <Notice label={"Muhim"}>Shu uch holatdan biri ko‘rinsa, to‘lamang, chatni yoping va botni bloklang. Bitta xariddan voz kechish balansni yoki akkauntni yo‘qotishdan yaxshiroq.</Notice>
      <h2 id="birinchi-marta-tolayotgan-bolsam-qanday">Birinchi marta to‘layotgan bo‘lsam, qanday qadam tashlayman?</h2>
      <Steps>
        <Step title={"Balansni ko‘ring"}>balans Sozlamalar ichidagi Stars bo‘limida turadi. Shu botga qancha sarflashni oldindan belgilab oling.</Step>
        <Step title={"Botni aniqlang"}>@username, profil va tavsifni yuqoridagi ro‘yxat bo‘yicha tekshiring.</Step>
        <Step title={"/paysupport yozib ko‘ring"}>to‘lovdan oldin bot bu buyruqqa javob beradimi, bilib oling.</Step>
        <Step title={"Invoysni o‘qing"}>tavsif, summa va rasm chatda aytilgan narsaga mosmi.</Step>
        <Step title={"Kichik summa bilan sinang"}>eng arzon mahsulot yoki eng qisqa tarifdan boshlang. Bu rasmiy qoida emas, ehtiyot chorasi.</Step>
        <Step title={"Pay tugmasini faqat invoysda bosing"}>boshqa tugma, havola yoki sovg‘a orqali to‘lamang.</Step>
        <Step title={"Natijani tekshiring"}>mahsulot keldimi, balans aynan invoysdagi summaga kamaydimi.</Step>
      </Steps>
      <p>Hammasi joyida bo‘lsa, kattaroq xaridga o‘tsangiz bo‘ladi.</p>
      <h2 id="tolovdan-keyin-pul-ketganini-qayerdan">To‘lovdan keyin pul ketganini qayerdan ko‘raman?</h2>
      <p>To‘lov muvaffaqiyatli o‘tsa, bot successful_payment turidagi kvitansiya xabarini oladi. Dasturchi tovarni faqat shu xabar kelganini tekshirgandan keyin berishi kerak. Oddiy tilda aytganda, to‘lov o‘tgan bo‘lsa, bot buni biladi. «To‘lovingiz ko‘rinmayapti» degan javob kelsa, dalil bilan yozing.</p>
      <p>Balans Sozlamalar ichidagi Stars bo‘limida ko‘rinadi. Tranzaksiyalar tarixi aynan qayerda chiqishi rasmiy manbada aniq ko‘rsatilmagan — shu bo‘limni ochib, o‘zingiz tekshiring. Batafsil: <Link href="/blog/telegram-stars-balansini-tekshirish">Stars balansini tekshirish</Link>.</p>
      <p>Dalillarni saqlab qo‘ying:</p>
      <ul>
        <li>bot chatidagi invoys va to‘lovdan keyingi xabar;</li>
        <li>to‘lovdan oldingi va keyingi balans skrinshoti;</li>
        <li>sana, vaqt, mahsulot nomi va summa;</li>
        <li>botning aniq @username’i.</li>
      </ul>
      <p>Nizoda shular asosiy dalil bo‘ladi. Masala hal bo‘lmaguncha chatni o‘chirmang.</p>
      <h2 id="buyurtma-kelmasa-yoki-notogri-kelsa">Buyurtma kelmasa yoki noto‘g‘ri kelsa nima qilaman?</h2>
      <Steps>
        <Step title={"Botga /paysupport yozing"}>dasturchi shartlari va texnik hujjatga ko‘ra botlar va mini ilovalar bu buyruqqa javob bera olishi shart.</Step>
        <Step title={"Dalillarni ilova qiling"}>skrinshot, vaqt, mahsulot nomi va summa. Nima to‘laganingizni va nima kelmaganini qisqa yozing.</Step>
        <Step title={"Javobni kuting"}>qonuniy nizolarni ko‘rib chiqish va hal qilish uchun faqat dasturchi javobgar. Javob berish muddati rasmiy manbada aniq ko‘rsatilmagan. Kutayotganda o‘sha botda yangi xarid qilmang.</Step>
        <Step title={"Keyingi yo‘lni shartlardan o‘qing"}>dasturchi rad etsa yoki javob bermasa, Telegram’ga qanday murojaat qilish bu maqolada tasdiqlanmagan. Amaldagi tartibni <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars shartlari</a> sahifasida tekshiring.</Step>
      </Steps>
      <p>Dasturchi shartlarida yozilishicha, uchinchi tomonlar orqali boshlangan qaytarish talablari uchun Telegram javobgar emas. Shuning uchun o‘zini «Telegram yordami» deb tanishtirgan begona akkauntga ham, «Stars’ingizni qaytarib beramiz» degan botga ham ishonmang. Faqat to‘lov qilgan botning o‘ziga murojaat qiling.</p>
      <h2 id="stars-qaytariladimi">Stars qaytariladimi?</h2>
      <p>Texnik imkoniyat bor. Dasturchi shartlariga ko‘ra bot Stars’ni xaridorga to‘liq qaytara oladi, buning uchun Bot API’da refundStarPayment usuli mavjud. Stars shartlarida esa dasturchi yulduzlarni jarimasiz qaytara olishi aytilgan. Lekin qaytarish o‘z-o‘zidan bo‘lmaydi — qarorni dasturchi qabul qiladi. Telegram Stars’ning o‘zini sotib olish esa yakuniy hisoblanadi, ya’ni yulduz xaridini bekor qilish alohida masala. Shartlarda ogohlantirilishicha, Stars yechib olinsa, ilgari sotib olingan raqamli tovar, xizmat va obunalar yo‘qolishi mumkin. Bosqichlar va istisnolar alohida maqolada: <Link href="/blog/telegram-stars-qaytarib-olish">Stars’ni qaytarib olish</Link>.</p>
      <h2 id="ikki-daqiqalik-nazorat-royxati-tolashdan">Ikki daqiqalik nazorat ro‘yxati: to‘lashdan oldin 7 ta savol</h2>
      <Steps>
        <Step title={"Bot nomi"}>@username harfma-harf to‘g‘rimi?</Step>
        <Step title={"Mini ilova"}>u aynan shu botning ichida ochildimi?</Step>
        <Step title={"To‘lov yo‘li"}>to‘lov invoys orqali so‘ralyaptimi, sovg‘a yoki tashqi karta orqali emasmi?</Step>
        <Step title={"Tavsif va summa"}>invoysdagi yozuv kutganingiz bilan mosmi?</Step>
        <Step title={"Obuna"}>muddatini va bekor qilish tartibini bildingizmi?</Step>
        <Step title={"Yordam"}>bot /paysupport’ga javob beradimi?</Step>
        <Step title={"Ma’lumotlar"}>hech kim kod, parol yoki 2FA so‘ramadimi?</Step>
      </Steps>
      <p>Yettita javob ham «ha» bo‘lsa (oxirgisida — «so‘ramadi»), to‘lashingiz mumkin. Balansda Stars yetmasa, ularni so‘mda <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali to‘ldirasiz: faqat @username kerak, parol yoki kod so‘ralmaydi, buyurtma odatda bir necha soniyada yetkaziladi. Narx to‘lov usuliga bog‘liq: UzCard/HUMO kartaga o‘tkazma yoki bot balansidan 1 Stars — {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali — {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Eng kam buyurtma — 50 Stars. Batafsil: <Link href="/stars">Stars sahifasi</Link>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Platform Developer Terms of Service" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Bot to‘lov oynasini ochmay, Stars’ni sovg‘a qilib yuborishni so‘rasa nima qilay?", answer: "Rad eting va boshqa sotuvchini qidiring. Raqamli tovar uchun pul bot invoysi orqali olinadi, sovg‘a esa do‘stga yuboriladigan animatsiyali narsa. To‘lovni invoysdan boshqa yo‘lga burish — jiddiy ogohlantiruvchi belgi." },
  { question: "Mini ilovada Stars bilan to‘lash oddiy botdagidan farq qiladimi?", answer: "Qoidalar bir xil: dasturchi shartlari botlarga ham, mini ilovalarga ham tegishli, ikkalasi ham /paysupport’ga javob bera olishi kerak. Farqi shuki, mini ilova qaysi botga tegishli ekanini ko‘rish qiyinroq, shuning uchun uni reklamadan emas, tekshirilgan bot chatidan oching." },
  { question: "Stars to‘ladim, bot javob bermayapti — /paysupport ham ishlamasa-chi?", answer: "Dalillarni saqlang va murojaatni qayta yozing, shu vaqtda o‘sha botda yangi xarid qilmang. Keyingi bosqich tartibi bu maqolada tasdiqlanmagan, uni Telegram Stars shartlari sahifasidan o‘qing." },
  { question: "Bot raqamli tovar uchun karta raqamiga pul tashlashni so‘rasa bu qoidaga to‘g‘ri keladimi?", answer: "Yo‘q. Kontent, obuna yoki o‘yin ichidagi narsa uchun Telegram faqat Stars bilan to‘lovni talab qiladi. Karta yoki kripto so‘ralsa, bot qoidani buzayotgan bo‘ladi va to‘lov Telegram invoysidan tashqarida qoladi." },
  { question: "Obunaga Stars to‘lasam, keyingi oy o‘zi yechiladimi?", answer: "Obuna davri va avtomatik yangilanish shartlari bu maqolada rasmiy manbadan tasdiqlanmagan. Oynadagi yozuvni va bot shartlarini o‘qing, bekor qilish yo‘lini botdan oldindan so‘rang, keyin balansni kuzatib boring." },
  { question: "To‘lagan Stars’imni bot o‘zi qaytara oladimi?", answer: "Ha, texnik jihatdan bot yulduzlarni xaridorga to‘liq qaytara oladi. Lekin qaytarishni dasturchi hal qiladi, shuning uchun murojaatni dalil bilan /paysupport orqali yozing." },
  { question: "Begona akkaunt «Stars’ingizni qaytarib beramiz» deb yozdi — ishonsa bo‘ladimi?", answer: "Yo‘q. Uchinchi tomonlar orqali boshlangan qaytarish talablari uchun Telegram javobgar emas, shuning uchun murojaatni to‘lov qilgan botning o‘ziga yozing. Bunday «yordamchi» kod yoki parol so‘rasa, darhol bloklang." },
  { question: "Birinchi xarid uchun qancha Stars sarflagan ma’qul?", answer: "Bu bo‘yicha rasmiy tavsiya yo‘q, bu shaxsiy ehtiyot chorasi. Botdagi eng arzon mahsulot yoki eng qisqa tarifni tanlang — yo‘qotsangiz ham achinmaydigan summa bilan boshlang." },
  { question: "Balansimda Stars yetmasa, so‘mda qanday to‘ldiraman?", answer: `@StarsPaymee_bot’da @username’ingizni kiritasiz va so‘mda to‘laysiz: karta o‘tkazmasi yoki bot balansidan dona narxi ${som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali — ${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Eng kam buyurtma 50 Stars, parol so‘ralmaydi.` },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Платить ботам в Stars безопаснее всего через окно инвойса, которое прислал сам бот. Продавца стоит проверить заранее. Опасна не система Stars, а сам продавец: поддельный бот с похожим именем, просьба «отправьте подарком» или сторонняя карта. Перед оплатой прочитайте описание и сумму и проверьте, отвечает ли бот на /paysupport. После оплаты сохраните сообщение.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#botga-stars-bilan-tolash-qanday", label: "Как устроена оплата ботам в Stars и где риск?" },
          { href: "#tolov-oynasida-nimani-oqish-kerak", label: "Что читать в окне оплаты?" },
          { href: "#sotuvchi-botni-qanday-tekshiraman", label: "Как проверить бота-продавца?" },
          { href: "#qaysi-sorovlar-korilsa-tolovni-toxtatish", label: "При каких просьбах оплату нужно остановить?" },
          { href: "#birinchi-marta-tolayotgan-bolsam-qanday", label: "Плачу впервые: какие шаги сделать?" },
          { href: "#tolovdan-keyin-pul-ketganini-qayerdan", label: "Где увидеть, что звёзды списались?" },
          { href: "#buyurtma-kelmasa-yoki-notogri-kelsa", label: "Что делать, если заказ не пришёл или пришёл не тот?" },
          { href: "#stars-qaytariladimi", label: "Вернут ли Stars?" },
          { href: "#ikki-daqiqalik-nazorat-royxati-tolashdan", label: "Чек-лист на две минуты: 7 вопросов перед оплатой" },
        ]}
      />
      <h2 id="botga-stars-bilan-tolash-qanday">Как устроена оплата ботам в Stars и где риск?</h2>
      <p>Telegram Stars нужны, чтобы платить за цифровые товары и услуги внутри Telegram. Так сказано в <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>. Бот или мини-приложение продаёт за звёзды контент, услугу, внутриигровой предмет или подписку.</p>
      <p>Правильный путь только один: бот присылает сообщение-инвойс. В нём есть описание товара или услуги, сумма к оплате, фото товара и заметная кнопка Pay (<a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Bot Payments API</a>). Платить нужно этой кнопкой.</p>
      <p>На той же странице Telegram советует проявлять крайнюю осторожность с ботами, которые проводят платежи за вас. На практике риск возникает в двух местах:</p>
      <ul>
        <li><b>кто продаёт</b> — нужный это бот или копия с похожим именем;</li>
        <li><b>как просят заплатить</b> — через инвойс или обходным путём: «отправьте подарком», «скиньте на карту».</li>
      </ul>
      <p>Насколько безопасна система Stars в целом, мы разбирали отдельно: <Link href="/blog/telegram-stars-xavfsizmi">безопасны ли Telegram Stars</Link>. Если вы выбираете, где купить звёзды, прочитайте статью <Link href="/blog/ishonchli-stars-xizmatini-tanlash">как выбрать надёжный сервис Stars</Link>. Здесь речь только о том, как тратить Stars с баланса в чужом боте.</p>
      <h2 id="tolov-oynasida-nimani-oqish-kerak">Что читать в окне оплаты?</h2>
      <p>Когда откроется инвойс, не торопитесь. По официальной документации в нём есть описание товара и сумма. Проверьте каждую часть:</p>
      <CompareTable
        headers={["Элемент окна", "На что смотреть", "Что должно насторожить"]}
        rows={[
          ["Название и описание товара", "Совпадает ли с тем, что обещали в чате бота", "Описание пустое, слишком общее или про другой товар"],
          ["Сумма (в Stars)", "Соответствует ли объявленной цене", "Сумма больше объявленной или в ней лишний ноль"],
          ["Фото", "Подходит ли к товару", "На фото другой товар"],
          ["Кнопка Pay", "Находится ли внутри сообщения-инвойса", "Вместо кнопки внешняя ссылка или текст «отправьте вручную»"],
          ["Чат, откуда пришёл инвойс", "Это чат бота, который вы открыли сами", "Инвойс прислал чужой аккаунт или он переслан"],
        ]}
      />
      <p>Официальные источники не описывают, как именно в окне отображаются имя бота-продавца и ваш баланс. Вид может зависеть от версии приложения. Поэтому читайте каждую надпись на экране сами.</p>
      <p>Есть два простых правила. Обещание в описании должно совпадать с тем, что сказали в чате. Если сумма больше ожидаемой, не платите и сначала спросите у бота, в чём дело.</p>
      <h3>Если это подписка</h3>
      <p>Период подписки, дата следующего списания и условия автопродления в этой статье по официальным источникам не подтверждены. Перед оплатой выясните три вещи:</p>
      <ul>
        <li>указан ли срок в окне оплаты;</li>
        <li>что сказано о продлении в описании бота;</li>
        <li>как отменить подписку.</li>
      </ul>
      <p>Порядок отмены уточните у бота заранее. Если бот молчит, это тревожный признак.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sotuvchi-botni-qanday-tekshiraman">Как проверить бота-продавца?</h2>
      <p>По <a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">условиям для разработчиков</a> разработчик обязан доставить цифровой товар или услугу так, как обещал. Значит, при проблеме вы будете общаться с ботом-продавцом. Поэтому до оплаты убедитесь, что это нужный бот:</p>
      <ul>
        <li><b>Сверьте @username по буквам.</b> Строчная l и заглавная I, цифра 0 и буква o, лишнее подчёркивание — так обычно отличаются подделки. Это не официальное правило, а совет редакции.</li>
        <li><b>Прочитайте профиль и описание.</b> Посмотрите, что бот продаёт, какие у него контакты и куда писать по оплате. Если описание пустое или путаное, будьте осторожны.</li>
        <li><b>Открывайте мини-приложение из самого бота.</b> Кнопка в рекламе, пересланном сообщении или чужом чате может открыть приложение внутри другого бота. Запускайте его кнопкой из чата бота, который вы проверили.</li>
        <li><b>Не верьте слишком низкой цене.</b> В документации об этом отдельно не сказано, это наблюдение редакции. Цена намного ниже рыночной и обещания «вернём вдвое» или «умножим ваши Stars» часто встречаются в схемах обмана.</li>
        <li><b>Заранее проверьте /paysupport.</b> По условиям для разработчиков бот обязан отвечать на эту команду. Если ответа нет, после оплаты помощь тоже может быть недоступна.</li>
      </ul>
      <h2 id="qaysi-sorovlar-korilsa-tolovni-toxtatish">При каких просьбах оплату нужно остановить?</h2>
      <h3>«Отправьте» Stars подарком или другим способом</h3>
      <p>По <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условиям Telegram Stars</a> Stars с личного баланса нельзя продавать, выводить, передавать или использовать для других целей. Подарок — это анимированный предмет, который отправляют другому пользователю, а не оплата покупки. Бот пишет «сначала пришлите подарок, потом выдам товар» вместо инвойса? Значит, это не обычная покупка.</p>
      <h3>Оплата цифрового товара вне Telegram</h3>
      <p>Цифровые товары и услуги нужно оплачивать только в Telegram Stars. Это требование есть и в технической документации, и в условиях для разработчиков. Если за контент, подписку или внутриигровой предмет просят номер карты, криптокошелёк или внешний сайт, бот нарушает правило. Подробнее: <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">правило «только Stars»</Link>.</p>
      <h3>Код входа, SMS или пароль 2FA</h3>
      <p>Для покупки в боте не нужно никому сообщать код входа, SMS или пароль 2FA. Если их просит бот или «помощник», считайте это попыткой угнать аккаунт. Это предупреждение редакции: в официальной документации о платежах отдельно об этом не сказано.</p>
      <Notice label={"Важно"}>Если вы заметили хотя бы одну из этих трёх ситуаций, не платите. Закройте чат и заблокируйте бота. Лучше отказаться от одной покупки, чем потерять баланс или аккаунт.</Notice>
      <h2 id="birinchi-marta-tolayotgan-bolsam-qanday">Плачу впервые: какие шаги сделать?</h2>
      <Steps>
        <Step title={"Посмотрите баланс"}>он находится в разделе Stars в настройках. Сразу решите, сколько готовы потратить в этом боте.</Step>
        <Step title={"Убедитесь, что это нужный бот"}>проверьте @username, профиль и описание по списку выше.</Step>
        <Step title={"Отправьте /paysupport"}>до оплаты узнайте, отвечает ли бот на эту команду.</Step>
        <Step title={"Прочитайте инвойс"}>совпадают ли описание, сумма и фото с тем, что обещали в чате.</Step>
        <Step title={"Начните с малой суммы"}>выберите самый дешёвый товар или самый короткий тариф. Это не официальное правило, а мера предосторожности.</Step>
        <Step title={"Нажимайте Pay только в инвойсе"}>не платите через другие кнопки, ссылки или подарки.</Step>
        <Step title={"Проверьте результат"}>пришёл ли товар и уменьшился ли баланс ровно на сумму из инвойса.</Step>
      </Steps>
      <p>Если всё в порядке, можно переходить к покупкам покрупнее.</p>
      <h2 id="tolovdan-keyin-pul-ketganini-qayerdan">Где увидеть, что звёзды списались?</h2>
      <p>После успешной оплаты бот получает квитанцию — сообщение типа successful_payment. Разработчик должен выдавать товар только после того, как проверил, что это сообщение пришло. Проще говоря, если оплата прошла, бот об этом знает. Если вам отвечают «ваш платёж не виден», пишите с доказательствами.</p>
      <p>Баланс виден в разделе Stars в настройках. Где именно отображается история транзакций, официальные источники точно не указывают. Откройте этот раздел и проверьте сами. Подробнее: <Link href="/blog/telegram-stars-balansini-tekshirish">как проверить баланс Stars</Link>.</p>
      <p>Сохраните доказательства:</p>
      <ul>
        <li>инвойс в чате бота и сообщение после оплаты;</li>
        <li>скриншоты баланса до и после оплаты;</li>
        <li>дату, время, название товара и сумму;</li>
        <li>точный @username бота.</li>
      </ul>
      <p>В споре это главные доказательства. Не удаляйте чат, пока вопрос не решён.</p>
      <h2 id="buyurtma-kelmasa-yoki-notogri-kelsa">Что делать, если заказ не пришёл или пришёл не тот?</h2>
      <Steps>
        <Step title={"Напишите боту /paysupport"}>по условиям для разработчиков и технической документации боты и мини-приложения обязаны отвечать на эту команду.</Step>
        <Step title={"Приложите доказательства"}>скриншоты, время, название товара и сумму. Коротко опишите, за что заплатили и что не получили.</Step>
        <Step title={"Дождитесь ответа"}>рассматривать и решать законные споры должен только разработчик. Срок ответа в официальных источниках не указан. Пока ждёте, не покупайте ничего в этом боте.</Step>
        <Step title={"Следующий шаг найдите в условиях"}>как обратиться в Telegram, если разработчик отказал или молчит, в этой статье не подтверждено. Актуальный порядок проверьте на странице <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условий Telegram Stars</a>.</Step>
      </Steps>
      <p>По условиям для разработчиков Telegram не отвечает за требования о возврате, начатые через третьих лиц. Не доверяйте чужому аккаунту, который называет себя «поддержкой Telegram», и ботам, которые обещают «вернуть ваши Stars». Обращайтесь только к боту, которому платили.</p>
      <h2 id="stars-qaytariladimi">Вернут ли Stars?</h2>
      <p>Техническая возможность есть. По условиям для разработчиков бот может вернуть Stars покупателю полностью: для этого в Bot API есть метод refundStarPayment. В условиях Stars сказано, что разработчик может вернуть звёзды без штрафа. Но возврат не происходит сам собой — решение принимает разработчик.</p>
      <p>Покупка самих Telegram Stars считается окончательной, так что отмена покупки звёзд — отдельный вопрос. Условия также предупреждают: если Stars списали обратно, можно потерять ранее купленные цифровые товары, услуги и подписки. Шаги и исключения разобраны отдельно: <Link href="/blog/telegram-stars-qaytarib-olish">как вернуть Stars</Link>.</p>
      <h2 id="ikki-daqiqalik-nazorat-royxati-tolashdan">Чек-лист на две минуты: 7 вопросов перед оплатой</h2>
      <Steps>
        <Step title={"Имя бота"}>@username совпадает по буквам?</Step>
        <Step title={"Мини-приложение"}>оно открылось именно внутри этого бота?</Step>
        <Step title={"Способ оплаты"}>платёж запрошен через инвойс, а не подарком или на внешнюю карту?</Step>
        <Step title={"Описание и сумма"}>текст инвойса совпадает с тем, что вы ожидали?</Step>
        <Step title={"Подписка"}>вы знаете её срок и как её отменить?</Step>
        <Step title={"Поддержка"}>бот отвечает на /paysupport?</Step>
        <Step title={"Данные"}>никто не просил код, пароль или 2FA?</Step>
      </Steps>
      <p>Если на все семь вопросов ответ «да» (а на последний — «не просили»), можно платить.</p>
      <p>Если на балансе не хватает Stars, пополните его в сумах через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Нужен только @username, пароль и коды не запрашиваются, заказ обычно приходит за несколько секунд. Цена зависит от способа оплаты:</p>
      <ul>
        <li>перевод на карту UzCard/HUMO или оплата с баланса бота — {som(STARS_PER_UNIT_UZS, "ru")} за 1 Stars;</li>
        <li>Click, Payme, Uzum или Paynet — {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}.</li>
      </ul>
      <p>Минимальный заказ — 50 Stars. Подробнее — на <Link href="/stars">странице Stars</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Platform Developer Terms of Service" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Бот не открывает окно оплаты, а просит отправить Stars подарком. Что делать?", answer: "Откажитесь и найдите другого продавца. За цифровой товар платят через инвойс бота, а подарок — это анимированный предмет, который дарят другу. Если вас уводят от инвойса на другой путь, это серьёзный тревожный признак." },
  { question: "Оплата Stars в мини-приложении отличается от оплаты в обычном боте?", answer: "Правила одни и те же: условия для разработчиков действуют и для ботов, и для мини-приложений, и оба обязаны отвечать на /paysupport. Разница в том, что у мини-приложения сложнее понять, какому боту оно принадлежит. Поэтому открывайте его не из рекламы, а из чата проверенного бота." },
  { question: "Заплатил Stars, бот молчит и /paysupport тоже не работает — что тогда?", answer: "Сохраните доказательства и напишите обращение повторно, а пока не покупайте ничего в этом боте. Следующий шаг в этой статье не подтверждён, ищите его на странице условий Telegram Stars." },
  { question: "Бот просит перевести деньги на карту за цифровой товар — так можно?", answer: "Нет. За контент, подписку или внутриигровой предмет Telegram требует платить только в Stars. Если просят карту или криптовалюту, бот нарушает правило, и платёж проходит мимо инвойса Telegram." },
  { question: "Если оплачу подписку в Stars, в следующем месяце спишется автоматически?", answer: "Период подписки и условия автопродления в этой статье по официальным источникам не подтверждены. Прочитайте текст в окне оплаты и условия бота, заранее спросите, как отменить подписку, и следите за балансом." },
  { question: "Может ли бот сам вернуть мне потраченные Stars?", answer: "Да, технически бот может вернуть звёзды покупателю полностью. Но решение о возврате принимает разработчик, поэтому пишите через /paysupport и прикладывайте доказательства." },
  { question: "Незнакомый аккаунт пишет «вернём ваши Stars» — стоит верить?", answer: "Нет. Telegram не отвечает за требования о возврате, начатые через третьих лиц, поэтому обращайтесь только в бот, которому платили. Если такой «помощник» просит код или пароль, сразу заблокируйте его." },
  { question: "Сколько Stars лучше потратить на первую покупку?", answer: "Официальных рекомендаций на этот счёт нет, это личная мера предосторожности. Выберите самый дешёвый товар или самый короткий тариф в боте: начните с суммы, которую не жалко потерять." },
  { question: "Не хватает Stars на балансе — как пополнить в сумах?", answer: `В @StarsPaymee_bot укажите свой @username и оплатите в сумах. При переводе на карту или оплате с баланса бота 1 Stars стоит ${som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — ${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Минимум 50 Stars, пароль не нужен.` },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Paying a bot with Stars carries much less risk if you use the invoice the bot sends and check the seller first. The danger comes from the seller, not from Stars: a look-alike bot, a request to “just send it as a gift”, or an outside card number. Read the description and amount, test /paysupport, and keep the receipt message.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#botga-stars-bilan-tolash-qanday", label: "How does paying a bot with Stars work, and where is the risk?" },
          { href: "#tolov-oynasida-nimani-oqish-kerak", label: "What should you read in the payment window?" },
          { href: "#sotuvchi-botni-qanday-tekshiraman", label: "How do you check the seller bot?" },
          { href: "#qaysi-sorovlar-korilsa-tolovni-toxtatish", label: "Which requests mean you should stop?" },
          { href: "#birinchi-marta-tolayotgan-bolsam-qanday", label: "Paying for the first time: what steps should you take?" },
          { href: "#tolovdan-keyin-pul-ketganini-qayerdan", label: "Where can you see that the payment went through?" },
          { href: "#buyurtma-kelmasa-yoki-notogri-kelsa", label: "What if the order doesn’t arrive or arrives wrong?" },
          { href: "#stars-qaytariladimi", label: "Can you get your Stars back?" },
          { href: "#ikki-daqiqalik-nazorat-royxati-tolashdan", label: "Two-minute checklist: 7 questions before you pay" },
        ]}
      />
      <h2 id="botga-stars-bilan-tolash-qanday">How does paying a bot with Stars work, and where is the risk?</h2>
      <p>According to the <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>, Telegram Stars are used to pay for digital goods and services inside Telegram. Bots and mini apps sell content, services, in-game items or subscriptions for Stars.</p>
      <p>There is only one proper way to pay. The bot creates an invoice message that describes the goods or service and shows the amount due. The message also has a product photo and a large Pay button (<a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Bot Payments API</a>). You pay by tapping that button.</p>
      <p>On the same page, Telegram warns users to be extremely careful with bots that process payments for them. The risk usually comes down to two questions:</p>
      <ul>
        <li><b>who is selling</b>: the real bot, or a copy with a similar name;</li>
        <li><b>how payment is requested</b>: through an invoice, or by a roundabout route like “send it as a gift” or “transfer to this card”.</li>
      </ul>
      <p>Whether the Stars system itself is safe is covered in a separate article: <Link href="/blog/telegram-stars-xavfsizmi">Is Telegram Stars safe</Link>. If you’re still deciding where to buy Stars, read <Link href="/blog/ishonchli-stars-xizmatini-tanlash">how to choose a reliable Stars service</Link>. This article only covers spending the Stars already on your balance in someone else’s bot.</p>
      <h2 id="tolov-oynasida-nimani-oqish-kerak">What should you read in the payment window?</h2>
      <p>Take your time when the invoice opens. Telegram’s documentation says it will show a product description and an amount. Check each part like this:</p>
      <CompareTable
        headers={["Part of the window", "What to check", "Red flag"]}
        rows={[
          ["Product name and description", "Does it match what the bot promised in chat?", "Empty, vague, or about a different product"],
          ["Amount (in Stars)", "Does it match the advertised price?", "Higher than advertised, or an extra zero"],
          ["Photo", "Does it fit the product?", "It shows a different item"],
          ["Pay button", "Is it inside the invoice message?", "An external link or “send it manually” text instead"],
          ["Chat the invoice came from", "Is it the bot you opened yourself?", "Sent from an unknown account or forwarded"],
        ]}
      />
      <p>Official sources don’t say exactly how the seller’s bot name and your balance appear in this window, and the layout may change between app versions. So read every line on the screen yourself.</p>
      <p>Two simple rules apply. The description has to match what you were told in chat. If the amount is higher than you expected, don’t pay. Ask the bot why first.</p>
      <h3>If it’s a subscription</h3>
      <p>This article couldn’t confirm the billing period, next charge date or auto-renewal terms from an official source. Before you pay, find out three things:</p>
      <ul>
        <li>whether the window shows a duration;</li>
        <li>what the bot’s description says about renewal;</li>
        <li>how to cancel the subscription.</li>
      </ul>
      <p>Ask the bot how to cancel before you pay. If it doesn’t answer, take that as a warning sign.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="sotuvchi-botni-qanday-tekshiraman">How do you check the seller bot?</h2>
      <p>Under the <a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">developer terms</a>, the developer has to make sure digital products and services are delivered as advertised. So if something goes wrong, you deal with the seller bot. Before paying, make sure you know exactly which bot it is:</p>
      <ul>
        <li><b>Compare the @username letter by letter.</b> Fakes often differ by a lowercase l instead of a capital I, a 0 instead of an o, or an extra underscore. This is the editor’s advice, not an official rule.</li>
        <li><b>Read the profile and description.</b> Look at what the bot sells, how to contact it, and who to message about payments. If the description is empty or confusing, be careful.</li>
        <li><b>Open the mini app from the bot itself.</b> A button in an ad, a forwarded message or someone else’s chat can open an app inside a different bot. Launch it from the chat of a bot you’ve already checked.</li>
        <li><b>Be suspicious of prices that are too low.</b> The official documents don’t mention this. It’s the editor’s observation: prices far below market, promises to “pay you back double” or “multiply your Stars” are common in scams.</li>
        <li><b>Try /paysupport before you pay.</b> The developer terms require bots to respond to this command. If you get no reply, getting help after payment may be hard too.</li>
      </ul>
      <h2 id="qaysi-sorovlar-korilsa-tolovni-toxtatish">Which requests mean you should stop?</h2>
      <h3>“Just send the Stars as a gift” or some other way</h3>
      <p>Under the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars terms</a>, Stars in your personal balance may not be sold, withdrawn, transferred or used for any other purpose. A gift is an animated item you send to another user, not a payment for a purchase. If a bot says “send a gift first, then I’ll deliver” instead of sending an invoice, that is not a normal purchase.</p>
      <h3>Payment outside Telegram for digital goods</h3>
      <p>Digital goods and services must be paid for only in Telegram Stars. Both the technical documentation and the developer terms say this. If you’re asked for a card number, a crypto wallet or an outside website to pay for content, a subscription or an in-game item, that breaks the rule. More on this: <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">the “Stars only” rule</Link>.</p>
      <h3>Login code, SMS or 2FA password</h3>
      <p>Buying something from a bot never requires giving anyone your login code, SMS code or 2FA password. If a bot or a “helper” asks for them, treat it as an attempt to take over your account. This is the editor’s warning. The official payment documentation doesn’t mention it specifically.</p>
      <Notice label={"Important"}>If you see any of these three, don’t pay. Close the chat and block the bot. Skipping one purchase is better than losing your balance or your account.</Notice>
      <h2 id="birinchi-marta-tolayotgan-bolsam-qanday">Paying for the first time: what steps should you take?</h2>
      <Steps>
        <Step title={"Check your balance"}>it’s in the Stars section in Settings. Decide in advance how much you’ll spend in this bot.</Step>
        <Step title={"Identify the bot"}>check the @username, profile and description using the list above.</Step>
        <Step title={"Send /paysupport"}>before paying, see whether the bot responds to it.</Step>
        <Step title={"Read the invoice"}>do the description, amount and photo match what you were told in chat?</Step>
        <Step title={"Start small"}>pick the cheapest item or the shortest plan. This isn’t an official rule, just a precaution.</Step>
        <Step title={"Tap Pay only inside the invoice"}>don’t pay through any other button, link or gift.</Step>
        <Step title={"Check the result"}>did the product arrive, and did your balance drop by exactly the invoice amount?</Step>
      </Steps>
      <p>If everything works, you can move on to larger purchases.</p>
      <h2 id="tolovdan-keyin-pul-ketganini-qayerdan">Where can you see that the payment went through?</h2>
      <p>When a payment succeeds, the bot receives a receipt message of the successful_payment type. The developer should deliver the goods only after checking that this message arrived. Put simply, if the payment went through, the bot knows about it. If you’re told “we can’t see your payment”, reply with evidence.</p>
      <p>Your balance shows in the Stars section in Settings. Official sources don’t say exactly where your transaction history appears, so open that section and look for yourself. More detail: <Link href="/blog/telegram-stars-balansini-tekshirish">how to check your Stars balance</Link>.</p>
      <p>Keep the evidence:</p>
      <ul>
        <li>the invoice and the post-payment message in the bot chat;</li>
        <li>screenshots of your balance before and after payment;</li>
        <li>the date, time, product name and amount;</li>
        <li>the bot’s exact @username.</li>
      </ul>
      <p>These are your main evidence in a dispute. Don’t delete the chat until the issue is resolved.</p>
      <h2 id="buyurtma-kelmasa-yoki-notogri-kelsa">What if the order doesn’t arrive or arrives wrong?</h2>
      <Steps>
        <Step title={"Send /paysupport to the bot"}>under the developer terms and the technical documentation, bots and mini apps must be able to respond to this command.</Step>
        <Step title={"Attach evidence"}>screenshots, time, product name and amount. Briefly say what you paid for and what didn’t arrive.</Step>
        <Step title={"Wait for a reply"}>the developer alone is responsible for handling and resolving legitimate disputes. Official sources give no response deadline. Don’t make new purchases in that bot while you wait.</Step>
        <Step title={"Check the terms for the next step"}>this article couldn’t confirm how to contact Telegram if the developer refuses or doesn’t reply. Check the current procedure on the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars terms</a> page.</Step>
      </Steps>
      <p>The developer terms say Telegram is not responsible for refund claims started through third parties. So don’t trust an unknown account calling itself “Telegram support”, or a bot offering to “get your Stars back”. Contact only the bot you paid.</p>
      <h2 id="stars-qaytariladimi">Can you get your Stars back?</h2>
      <p>It’s technically possible. Under the developer terms, a bot can refund the full amount of Stars to the buyer, and the Bot API has a refundStarPayment method for this. The Stars terms also say the developer can refund Stars at no penalty. Refunds aren’t automatic, though. The developer makes the decision. Buying Stars themselves is a separate matter: all Stars sales are final. The terms also warn that withdrawing Stars may cause you to lose digital goods, services and subscriptions you bought earlier. Steps and exceptions are covered here: <Link href="/blog/telegram-stars-qaytarib-olish">getting Stars refunded</Link>.</p>
      <h2 id="ikki-daqiqalik-nazorat-royxati-tolashdan">Two-minute checklist: 7 questions before you pay</h2>
      <Steps>
        <Step title={"Bot name"}>is the @username correct letter by letter?</Step>
        <Step title={"Mini app"}>did it open inside this exact bot?</Step>
        <Step title={"Payment route"}>is payment requested through an invoice, not a gift or an outside card?</Step>
        <Step title={"Description and amount"}>does the invoice match what you expected?</Step>
        <Step title={"Subscription"}>do you know the duration and how to cancel?</Step>
        <Step title={"Support"}>does the bot respond to /paysupport?</Step>
        <Step title={"Your data"}>has no one asked for a code, password or 2FA?</Step>
      </Steps>
      <p>If all seven answers are “yes” (for the last one, “no one asked”), you can pay. If you’re short on Stars, top up in UZS through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. You only need your @username, with no password or code. Orders usually arrive within a few seconds. The price depends on how you pay: 1 Star costs {som(STARS_PER_UNIT_UZS, "en")} by UzCard/HUMO card transfer or from your bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. The minimum order is 50 Stars. More on the <Link href="/stars">Stars page</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/bots/payments-stars", label: "Bot Payments API for Digital Goods and Services" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Platform Developer Terms of Service" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "The bot won’t open a payment window and asks me to send Stars as a gift instead. What should I do?", answer: "Say no and find another seller. Bots take payment for digital goods through an invoice. A gift is an animated item for friends. If a bot steers payment away from the invoice, treat it as a serious warning sign." },
  { question: "Is paying with Stars in a mini app different from paying in a regular bot?", answer: "The rules are the same. The developer terms cover bots and mini apps, and both must respond to /paysupport. It’s harder to tell which bot a mini app belongs to, though, so open it from a bot chat you’ve checked, not from an ad." },
  { question: "I paid in Stars and the bot isn’t responding, not even to /paysupport. Now what?", answer: "Keep your evidence, send your request again, and don’t buy anything else from that bot for now. This article couldn’t confirm what to do next, so check the Telegram Stars terms page." },
  { question: "A bot wants me to send money to a card number for a digital product. Is that allowed?", answer: "No. Telegram requires content, subscriptions and in-game items to be paid for in Stars only. A bot asking for a card or crypto is breaking the rules, and your payment wouldn’t go through a Telegram invoice." },
  { question: "If I pay Stars for a subscription, will next month’s payment come out automatically?", answer: "This article couldn’t confirm the billing period or auto-renewal terms from an official source. Read the text in the payment window and the bot’s terms. Ask the bot how to cancel before you pay, then keep an eye on your balance." },
  { question: "Can the bot give me back the Stars I paid?", answer: "Yes. A bot can technically refund the full amount to the buyer. The developer decides whether to do it, so send your request with evidence through /paysupport." },
  { question: "A stranger messaged me saying “we’ll get your Stars back”. Can I trust them?", answer: "No. Telegram isn’t responsible for refund claims made through third parties, so contact the bot you paid directly. If a “helper” like this asks for a code or password, block them right away." },
  { question: "How many Stars should I spend on my first purchase?", answer: "There’s no official advice on this. It’s just a precaution. Choose the bot’s cheapest item or shortest plan, and start with an amount you wouldn’t mind losing." },
  { question: "I don’t have enough Stars. How do I top up in UZS?", answer: `Enter your @username in @StarsPaymee_bot and pay in UZS. One Star costs ${som(STARS_PER_UNIT_UZS, "en")} by card transfer or from your bot balance, and ${som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. The minimum order is 50 Stars, and you won’t be asked for a password.` },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  keywords: ["botga stars bilan to'lash","stars to'lov oynasi","telegram stars bilan to'lash xavfsizmi","mini ilovada stars to'lash","botga stars to'ladim buyurtma kelmadi","paysupport telegram","stars invoys nima","оплата звездами в боте телеграм","безопасно ли платить telegram stars боту","paysupport бот не отвечает","оплата stars в mini app","звезды списались а товар не пришел"],
  howToSteps: [
    { name: "Balansni ko‘ring", text: "balans Sozlamalar ichidagi Stars bo‘limida turadi. Shu botga qancha sarflashni oldindan belgilab oling." },
    { name: "Botni aniqlang", text: "@username, profil va tavsifni yuqoridagi ro‘yxat bo‘yicha tekshiring." },
    { name: "/paysupport yozib ko‘ring", text: "to‘lovdan oldin bot bu buyruqqa javob beradimi, bilib oling." },
    { name: "Invoysni o‘qing", text: "tavsif, summa va rasm chatda aytilgan narsaga mosmi." },
    { name: "Kichik summa bilan sinang", text: "eng arzon mahsulot yoki eng qisqa tarifdan boshlang. Bu rasmiy qoida emas, ehtiyot chorasi." },
    { name: "Pay tugmasini faqat invoysda bosing", text: "boshqa tugma, havola yoki sovg‘a orqali to‘lamang." },
    { name: "Natijani tekshiring", text: "mahsulot keldimi, balans aynan invoysdagi summaga kamaydimi." },
  ],
  locales: {
    uz: {
      title: "Botga Stars bilan to‘lash xavfsizmi: to‘lovdan oldin nimani tekshirasiz",
      excerpt: "Bot invoysi orqali to‘lasangiz va sotuvchini oldindan tekshirsangiz, xavf ancha kamayadi. Maqolada to‘lov oynasini o‘qish, to‘xtash belgilari, /paysupport tartibi va 7 bandlik ro‘yxat bor.",
      metaTitle: "Botga Stars bilan to‘lash xavfsizmi",
      metaDescription: "Bot invoysi orqali to‘lasangiz va sotuvchini oldindan tekshirsangiz, xavf ancha kamayadi. Maqolada to‘lov oynasini o‘qish, to‘xtash belgilari, /paysupport…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Безопасно ли платить ботам в Stars: что проверить перед оплатой",
      excerpt: "Риск заметно ниже, если платить через инвойс бота и заранее проверить продавца. В статье: как читать окно оплаты, тревожные признаки, порядок /paysupport и чек-лист из 7 пунктов.",
      metaTitle: "Безопасно ли платить ботам в Stars",
      metaDescription: "Риск заметно ниже, если платить через инвойс бота и заранее проверить продавца. В статье: как читать окно оплаты, тревожные признаки, порядок /paysupport и…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Is It Safe to Pay a Bot With Telegram Stars? What to Check Before You Pay",
      excerpt: "Paying through the bot’s own invoice and checking the seller first removes most of the risk. This guide covers the payment window, red flags, how /paysupport works and a 7-point checklist.",
      metaTitle: "Is It Safe to Pay a Bot With Telegram Stars? What to Check",
      metaDescription: "Paying through the bot’s own invoice and checking the seller first removes most of the risk. This guide covers the payment window, red flags, how /paysupport…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
