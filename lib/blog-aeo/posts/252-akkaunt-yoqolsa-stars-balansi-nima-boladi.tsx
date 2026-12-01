import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "akkaunt-yoqolsa-stars-balansi-nima-boladi";

/**
 * Telegram akkaunt yo‘qolsa Stars balansi nima bo‘ladi: telefon, SIM, o‘g‘irlik
 *
 * Avtoblogyoz yasagan maqola (2026-12-01): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telefoni, SIM-kartasi yoki akkauntini yo'qotgan yoki o'g'irlatgan O'zbekistondagi Telegram foydalanuvchisi «telegram akkaunt yo'qolsa stars balansi nima bo'ladi» deb qidiradi: u yulduzlari saqlanib qoladimi, qaytadimi va ularni qanday himoya qilishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-01):
 *   https://telegram.org/faq
 *   https://core.telegram.org/api/gifts
 *   https://telegram.org/blog/wear-gifts-blockchain-and-more
 *   https://core.telegram.org/api/srp
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Telegram Stars telefoningizda emas, Telegram akkauntingizda turadi. Telefon yo‘qolsa yoki almashsa, akkauntga qayta kirsangiz, balans joyida bo‘ladi. Haqiqiy xavf boshqa joyda: akkauntga begona odam kirsa, yulduzlarni sarflab yuborishi mumkin, akkaunt o‘chirilsa esa balans qaytishiga tayanib bo‘lmaydi. Shuning uchun raqamni, kirish kodini va 2FA parolini qo‘riqlang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#yulduzlar-qayerda-saqlanadi-telefondami-yoki", label: "Yulduzlar qayerda saqlanadi: telefondami yoki akkauntda?" },
          { href: "#qaysi-vaziyatda-balans-xavf-ostida", label: "Qaysi vaziyatda balans xavf ostida?" },
          { href: "#yangi-telefonda-balansga-qanday-qaytasiz", label: "Yangi telefonda balansga qanday qaytasiz?" },
          { href: "#sim-karta-yoki-raqam-ketdi", label: "SIM-karta yoki raqam ketdi: yulduzlarni qanday ushlab qolasiz?" },
          { href: "#begona-odam-kirsa-starsni-nimaga", label: "Begona odam kirsa, Stars’ni nimaga ishlatadi?" },
          { href: "#ogirlikni-sezganda-dastlabki-besh-qadam", label: "O‘g‘irlikni sezganda: dastlabki besh qadam" },
          { href: "#2fa-parolini-unutdim-balansim-ham", label: "2FA parolini unutdim: balansim ham ketadimi?" },
          { href: "#akkaunt-ochganda-stars-balansi-bilan", label: "Akkaunt o‘chganda Stars balansi bilan nima bo‘ladi?" },
          { href: "#balansni-boshqa-akkauntga-yashirib-qoysa", label: "Balansni boshqa akkauntga «yashirib» qo‘ysa bo‘ladimi?" },
          { href: "#xavfni-oldindan-qanday-kamaytirasiz", label: "Xavfni oldindan qanday kamaytirasiz?" },
        ]}
      />
      <h2 id="yulduzlar-qayerda-saqlanadi-telefondami-yoki">Yulduzlar qayerda saqlanadi: telefondami yoki akkauntda?</h2>
      <p>Yulduzlar qurilma xotirasiga yozilmaydi, ular akkauntga tegishli. Akkaunt esa telefon raqamiga bog‘langan. Telegram <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ sahifasida</a> qoida qisqa yozilgan: raqam kimda bo‘lsa, akkaunt ham o‘shanda. O‘sha sahifada yana bir ogohlantirish bor: bog‘langan raqamga kirish yo‘qolsa, akkauntga kirishni ham yo‘qotish xavfi tug‘iladi.</p>
      <p>Demak balansni ekran qulfi yoki telefonning o‘zi emas, quyidagi uch narsa qo‘riqlaydi:</p>
      <ul>
        <li>telefon raqami (SIM-karta);</li>
        <li>kirish kodi;</li>
        <li>2FA paroli.</li>
      </ul>
      <p>Telefon shu uchtasiga yetib boradigan yo‘llardan biri, xolos. Telefonni yo‘qotish akkauntni yo‘qotish degani emas.</p>
      <p>Bu maqola faqat Stars balansi haqida. Sovg‘alar va NFT’larga boshqa qoidalar amal qiladi: masalan, <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram blogi</a> yozishicha, blokcheynga chiqarilgan sovg‘a akkaunt o‘chirilsa ham egasida qoladi.</p>
      <h2 id="qaysi-vaziyatda-balans-xavf-ostida">Qaysi vaziyatda balans xavf ostida?</h2>
      <p>Jadvaldan o‘z holatingizni toping.</p>
      <CompareTable
        headers={["Vaziyat", "Balans xavfdami", "Birinchi qadam"]}
        rows={[
          ["Telefon yo‘qoldi, raqam va 2FA parol sizda", "Yo‘q, balans akkauntda qoladi", "Boshqa qurilmadan kirib, eski telefondagi seansni yakunlang"],
          ["SIM yo‘qoldi yoki raqam almashdi", "Akkauntga kirish saqlansa, yo‘q", "Raqamni Telegram ichida yangisiga almashtiring"],
          ["Akkauntga begona odam kirdi", "Ha, u yulduzlarni sarflay oladi", "Faol seanslarni tekshirib, begonalarini yakunlang"],
          ["Akkaunt o‘chirildi yoki faolsizlikdan o‘chdi", "Ha, o‘chirish ortga qaytmaydi", "Stars bilan nima bo‘lishi rasmiy manbada aniq ko‘rsatilmagan, qaytishiga tayanmang"],
        ]}
      />
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="yangi-telefonda-balansga-qanday-qaytasiz">Yangi telefonda balansga qanday qaytasiz?</h2>
      <p>Yulduzlarni qaytadan sotib olish shart emas, akkauntga kirishning o‘zi yetadi. Tartibi:</p>
      <Steps>
        <Step title={"Kirish kodini oling"}>kod SMS orqali yoki boshqa qurilmangizdagi Telegram orqali keladi. Telegram ichida u chatlar ro‘yxatidagi tasdiqlangan «Telegram» xizmat chatida chiqadi.</Step>
        <Step title={"2FA parolini kiriting"}>parol o‘rnatilgan bo‘lsa, koddan keyin uni ham so‘raydi.</Step>
        <Step title={"Passkey bo‘lsa, undan foydalaning"}>FAQ’ga ko‘ra, Passkey bilan SMS kodsiz, qurilmaning PIN kodi, barmoq izi yoki yuzni skanerlash orqali kirasiz.</Step>
        <Step title={"Yo‘qolgan telefondagi seansni yakunlang"}>Settings &gt; Devices yoki Privacy &amp; Security &gt; Active Sessions bo‘limida eski qurilmani topib, seansni o‘chiring. Parol o‘rnatilgan bo‘lsa, telefonni topib olgan odam parolni bilmagani uchun qayta kira olmaydi.</Step>
        <Step title={"Balansni ko‘ring"}>yulduzlar ilovaning qaysi joyida ko‘rinishi <Link href="/blog/telegram-stars-balansini-tekshirish">Stars balansini tekshirish</Link> maqolasida yozilgan.</Step>
      </Steps>
      <p>Kod kelmayotgan bo‘lsa, <Link href="/blog/telegram-sms-kod-kelmayotganda">SMS kod kelmayotganda</Link> maqolasidagi qadamlarni bajaring.</p>
      <Notice label={"Muhim"}>iPhone’dan Android’ga yoki aksincha o‘tsangiz: App Store yoki Google Play orqali olingan Stars ham akkauntda qolishini bu maqola uchun tekshirilgan rasmiy sahifalar alohida tasdiqlamaydi. Yangi qurilmada kirgach, balansni eski qiymat bilan solishtiring.</Notice>
      <h2 id="sim-karta-yoki-raqam-ketdi">SIM-karta yoki raqam ketdi: yulduzlarni qanday ushlab qolasiz?</h2>
      <p>Bu yerda ikki xil holat bor.</p>
      <p><b>Eski raqam hali ishlayapti.</b> Raqamni Telegram ichida almashtiring. FAQ’da yozilishicha, raqam almashtirilganda hamma narsa saqlanib qoladi, shuning uchun Stars ham akkaunt bilan birga qolishi kutiladi. Almashtirgandan keyin balansni bir ko‘zdan kechiring. Tartib oddiy: avval Telegram’da yangi raqamni tasdiqlaysiz, eski kartadan esa keyin voz kechasiz.</p>
      <p><b>Raqam yo‘qolgan yoki bloklangan.</b> Bu xavfliroq holat. Raqam kimda bo‘lsa, akkaunt ham o‘shanda bo‘ladi: raqamingiz begona qo‘lga o‘tsa, akkaunt ham o‘tishi mumkin. SIM-kartani tiklash uchun aloqa operatoriga murojaat qiling. Telegram’ning rasmiy sahifalarida operatordagi tiklash tartibi, muddati yoki kerakli hujjatlar yozilmagan, shuning uchun aniq shartlarni operatordan so‘rang.</p>
      <p>Raqam qo‘lingizda bo‘lmasa ham, boshqa qurilmada ochiq seans qolgan bo‘lishi mumkin. Uni o‘chirishga shoshilmang: kirish kodi SMS o‘rniga Telegram orqali kelishi mumkin, demak shu seans akkauntga yagona yo‘lingiz bo‘lishi ehtimoli bor.</p>
      <p>Misol: Aziz SIM-kartasini yo‘qotdi, ishxonadagi noutbukda esa Telegram ochiq qolgan. U operatordan yangi raqam oladi va noutbukdagi seans orqali akkauntni yangi raqamga o‘tkazadi. Yulduzlar ham, chatlar ham joyida qoladi.</p>
      <h2 id="begona-odam-kirsa-starsni-nimaga">Begona odam kirsa, Stars’ni nimaga ishlatadi?</h2>
      <p>Akkauntga kirgan odam balansdan xuddi egasidek foydalana oladi. Odatda yulduzlar quyidagilarga ketadi:</p>
      <ul>
        <li>boshqa akkauntlarga sovg‘a yuborish;</li>
        <li>kanal postlariga star reaksiya qo‘yish (<Link href="/blog/telegram-star-reaksiyalari">star reaksiyalari qanday ishlaydi</Link>);</li>
        <li>botlardagi xaridlar va raqamli xizmatlar;</li>
        <li>pullik kanal obunasi va pullik xabarlar.</li>
      </ul>
      <p>Begona odam kirganini quyidagi belgilardan bilasiz:</p>
      <ul>
        <li>siz qilmagan xarid yoki yubormagan sovg‘a;</li>
        <li>faol seanslar ro‘yxatida notanish qurilma yoki shahar;</li>
        <li>balansning to‘satdan kamayishi;</li>
        <li>nomingizdan ketgan, lekin siz yozmagan xabarlar;</li>
        <li>«Telegram» xizmat chatida siz so‘ramagan kirish kodlari.</li>
      </ul>
      <p><b>Sarflangan yulduzlar qaytadimi?</b> Bu maqola uchun tekshirilgan rasmiy sahifalarda o‘g‘irlangan akkauntdan sarflangan Stars’ni qaytarish bo‘yicha aniq qoida topilmadi. Shuning uchun buni hech kim va’da qila olmaydi. Stars qoidalarini <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars shartlari</a> sahifasida o‘zingiz o‘qib chiqing. O‘g‘irlangan akkaunt bo‘yicha Telegram’ga murojaat qilish tartibi ham biz tekshirgan rasmiy manbalarda yozilmagan.</p>
      <Notice label={"Muhim"}>«Balansingizni tiklab beramiz, faqat kodni yuboring» degan xabar — aldovning odatiy boshlanishi. Telegram FAQ’ga ko‘ra, kirish kodini hech kimga, jumladan boshqa servis va ilovalarga ham bermaslik kerak.</Notice>
      <h2 id="ogirlikni-sezganda-dastlabki-besh-qadam">O‘g‘irlikni sezganda: dastlabki besh qadam</h2>
      <p>Akkauntga hali kira olsangiz, shu tartibda harakat qiling:</p>
      <Steps>
        <Step title={"Faol seanslarni oching"}>Settings &gt; Devices yoki Privacy &amp; Security &gt; Active Sessions. Tanimagan har bir seansni yakunlang.</Step>
        <Step title={"2FA parolini o‘rnating yoki almashtiring"}>Settings &gt; Privacy and Security &gt; 2-Step Verification. Sozlash tafsilotlari <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">akkauntni o‘g‘irlashdan himoya</Link> maqolasida bor.</Step>
        <Step title={"Tiklash emailini tekshiring"}>u sizniki ekanini va unga kira olishingizni aniqlang. Notanish manzil turgan bo‘lsa, o‘zingiznikiga almashtiring.</Step>
        <Step title={"«Telegram» xizmat chatini ko‘zdan kechiring"}>siz so‘ramagan kodlar bo‘lsa, ular qachon kelganini belgilab qo‘ying.</Step>
        <Step title={"Balans va xaridlarni yozib oling"}>qancha yulduz qolganini va qaysi xaridlar bo‘lganini skrinshot qiling.</Step>
      </Steps>
      <p>Begona seansni yakunlashning o‘zi yetmaydi. Parol bo‘lmasa, raqam yoki kod qo‘lida bo‘lgan odam yana kiraveradi. FAQ’ga ko‘ra, parol o‘rnatilgach, uni bilmagan odam qayta kira olmaydi.</p>
      <h2 id="2fa-parolini-unutdim-balansim-ham">2FA parolini unutdim: balansim ham ketadimi?</h2>
      <p>Parolni unutganingiz uchun balans o‘zidan-o‘zi yo‘qolmaydi, lekin akkauntga kirish qiyinlashadi. Keyingi yo‘l tiklash emaili bor-yo‘qligiga bog‘liq.</p>
      <ul>
        <li><b>Tiklash emaili bor.</b> FAQ’ga ko‘ra, parol unutilsa, kirishni shu email orqali qaytarasiz.</li>
        <li><b>Email yo‘q, lekin boshqa qurilmada seans ochiq.</b> <a href={"https://core.telegram.org/api/srp"} target="_blank" rel="noopener noreferrer">Telegram API hujjatiga</a> ko‘ra, parolni tiklashni faqat akkauntga kirilgan seansdan so‘rash mumkin. So‘rov serverda 7 kunlik taymerni ishga tushiradi, shu muddat ichida jarayonni bekor qilish ham mumkin.</li>
        <li><b>Email ham, ochiq seans ham yo‘q.</b> O‘sha hujjatga ko‘ra, bu holatda akkauntni o‘chirish mumkin. O‘chirish esa ortga qaytmaydi, bu haqda keyingi bo‘limda.</li>
      </ul>
      <p>Amaliy maslahat: tiklash emailiga haqiqatan xat kelishini oldindan tekshiring. Eski, parolini unutgan pochtangiz kerakli kunda yordam bermaydi.</p>
      <h2 id="akkaunt-ochganda-stars-balansi-bilan">Akkaunt o‘chganda Stars balansi bilan nima bo‘ladi?</h2>
      <p>Akkaunt ikki yo‘l bilan o‘chadi: o‘zingiz o‘chirasiz yoki uzoq vaqt kirmasangiz, o‘zi o‘chib ketadi.</p>
      <Notice label={"Muhim"}>FAQ’ga ko‘ra, Telegram’ga kamida 18 oy kirmagan foydalanuvchining akkaunti o‘chiriladi. 18 oy — standart sozlama, uni Settings’da o‘zgartirish mumkin. Boshqa qaysi muddatlarni tanlash mumkinligi FAQ’da yozilmagan, ularni ilovaning o‘zida ko‘ring.</Notice>
      <p>O‘chirilgan akkaunt haqida FAQ uch narsani aytadi:</p>
      <ul>
        <li>xabarlar, guruhlar va kontaktlar tizimdan o‘chiriladi;</li>
        <li>o‘chirishni ortga qaytarib bo‘lmaydi;</li>
        <li>shu raqam bilan qayta ro‘yxatdan o‘tsangiz, yangi foydalanuvchi sifatida ko‘rinasiz, tarix qaytmaydi.</li>
      </ul>
      <p>Stars balansi bilan nima bo‘lishi rasmiy manbada aniq ko‘rsatilmagan. Shuning uchun balans qaytishiga umid qilmang.</p>
      <p>Ikki ehtiyot chorasi:</p>
      <ul>
        <li>Kam ishlatadigan ikkinchi akkauntingiz bo‘lsa, undagi faolsizlik muddatini tekshirib qo‘ying.</li>
        <li>Akkauntni o‘zingiz o‘chirmoqchi bo‘lsangiz, avval yulduzlarni kerakli narsaga sarflang.</li>
      </ul>
      <h2 id="balansni-boshqa-akkauntga-yashirib-qoysa">Balansni boshqa akkauntga «yashirib» qo‘ysa bo‘ladimi?</h2>
      <p>Ko‘pchilik «yulduzlarni oilamdagi kishining akkauntiga o‘tkazib qo‘yaman» deb o‘ylaydi. Lekin Stars balansini bir akkauntdan boshqasiga to‘g‘ridan-to‘g‘ri o‘tkazish imkoniyati biz tekshirgan rasmiy manbalarda ko‘rsatilmagan. Shunday funksiya bor deb hisoblamang.</p>
      <p>Oila a’zosi yoki do‘stingizga yulduz kerak bo‘lsa, unga sizning balansingizdan emas, yangi buyurtma bilan olib bergan to‘g‘riroq. Buning uchun faqat uning @username’i kerak bo‘ladi, tafsilotlar <Link href="/blog/boshqa-odamga-telegram-stars-sotib-olish">boshqa odamga Stars olish</Link> maqolasida.</p>
      <p>StarsPaymee foydalanuvchidan Stars yoki sovg‘a sotib olmaydi. Demak xavf tug‘ilganda balansni «sotib qutqarib» bo‘lmaydi. Eng ishonchli himoya — katta balansni oldindan to‘plamaslik.</p>
      <h2 id="xavfni-oldindan-qanday-kamaytirasiz">Xavfni oldindan qanday kamaytirasiz?</h2>
      <p>Quyidagi choralar telefon, SIM va o‘g‘irlik bilan bog‘liq uchala xavfni ham kamaytiradi:</p>
      <ul>
        <li><b>2FA parol va tiklash emaili.</b> Parol o‘g‘rini to‘xtatadi, email parolni unutganingizda yordam beradi.</li>
        <li><b>Passkey.</b> SMS kodsiz kirish imkonini beradi, demak kodni aldab so‘rab olish xavfi kamayadi.</li>
        <li><b>Kodlar faqat sizda.</b> Kirish kodini faqat «Telegram» xizmat chatida o‘qing va hech kimga yubormang.</li>
        <li><b>Raqam nazorati.</b> SIM-kartani almashtirishdan oldin raqamni Telegram’da yangilang.</li>
        <li><b>Faol seanslarni vaqti-vaqti bilan ko‘rish.</b> Eski telefon, sotilgan noutbuk yoki ishxonadagi kompyuterdagi seanslarni yakunlab qo‘ying.</li>
        <li><b>Katta balans saqlamaslik.</b> Yulduzlarni oylar oldin yig‘ib qo‘ymang, xarid oldidan oling. Akkauntda yulduz qancha kam tursa, o‘g‘irlik yoki o‘chishda shuncha kam yo‘qotasiz.</li>
      </ul>
      <p>Oxirgi bandni bajarish oson: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali Stars’ni kerak bo‘lgan paytda so‘mda olasiz. Bot faqat @username’ingizni so‘raydi, parol, SMS kod yoki akkauntga kirish kerak emas. Buyurtma odatda bir necha soniyada avtomatik yetkaziladi. Eng kam buyurtma — 50 Stars.</p>
      <CompareTable
        headers={["To‘lov usuli", "1 ta Stars narxi"]}
        rows={[
          ["UzCard/HUMO kartaga o‘tkazma yoki bot balansi", `${som(STARS_PER_UNIT_UZS, "uz")}`],
          ["Click, Payme, Uzum yoki Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}`],
        ]}
      />
      <p>Batafsil ma’lumot <Link href="/stars">Stars sahifasida</Link>. Xariddan keyin yulduzlar ko‘rinmasa, <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars kelmadi</Link> maqolasidagi tekshiruvdan boshlang yoki <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>ga yozing.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://core.telegram.org/api/srp", label: "Two-factor authentication" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Telefonni almashtirdim — yulduzlarni qaytadan olishim kerakmi?", answer: "Yo‘q. Stars akkauntga tegishli, shuning uchun o‘sha raqam bilan kirsangiz, balans ham siz bilan keladi. Kirgach, sonini bir tekshirib qo‘ying." },
  { question: "iPhone’dan Android’ga o‘tsam, App Store orqali olingan Stars ko‘rinadimi?", answer: "Bu holat biz tekshirgan rasmiy sahifalarda alohida tasdiqlanmagan. Yangi qurilmada kirganingizdan keyin balansni avvalgi qiymat bilan solishtiring." },
  { question: "Raqamim bloklandi, lekin kompyuterda Telegram ochiq. Nima qilay?", answer: "O‘sha ochiq seansni yopmang, u akkauntga yagona yo‘lingiz bo‘lishi mumkin. Operatordan raqamni tiklang yoki yangi raqam olib, akkauntni Telegram ichida unga o‘tkazing." },
  { question: "Begona odam yulduzlarimni sarflab yubordi. Qaytarib berishadimi?", answer: "Biz tekshirgan rasmiy manbalarda bunday holatda Stars qaytarish qoidasi topilmadi, shuning uchun buni hech kim va’da qila olmaydi. Avval akkauntni o‘zingizga qaytaring va 2FA parol qo‘ying, shunda yo‘qotish ko‘paymaydi." },
  { question: "O‘chirilgan akkaunt o‘rniga shu raqamda yangisini ochsam, eski balans chiqadimi?", answer: "Bunga umid qilmang. FAQ’ga ko‘ra, qayta ro‘yxatdan o‘tgan odam yangi foydalanuvchi hisoblanadi, Stars haqida esa rasmiy manbada aniq gap yo‘q." },
  { question: "Uzoq kirmasam, akkauntim qachon o‘chib ketadi?", answer: "Standart sozlamada 18 oy faolsizlikdan keyin o‘chadi. Bu muddatni Telegram sozlamalarida (Settings) o‘zgartirish mumkin." },
  { question: "Stars’imni turmush o‘rtog‘im yoki do‘stimning akkauntiga o‘tkazsam bo‘ladimi?", answer: "Balansni to‘g‘ridan-to‘g‘ri o‘tkazish rasmiy manbalarda ko‘rsatilmagan. Unga yulduz kerak bo‘lsa, botda uning @username’iga alohida buyurtma qilgan ma’qul." },
  { question: "«Telegram yordami» nomidan yozib, kodni so‘rashyapti. Bersam bo‘ladimi?", answer: "Yo‘q, yozishmani to‘xtating. Telegram kirish kodini hech kimga, hatto boshqa servis va ilovalarga ham bermaslikni so‘raydi — kodni olgan odam akkauntingizga kirib oladi." },
  { question: "StarsPaymee’dan yulduz olish uchun parol yoki SMS kod kerakmi?", answer: "Kerak emas, @StarsPaymee_bot faqat @username so‘raydi. Bot nomidan kim parol yoki kod so‘rasa, u aldovchi." },
  { question: "Telegram ochilmayapti — balansimni qanday bilaman?", answer: "Balans faqat akkaunt ichida ko‘rinadi, shuning uchun avval istalgan qurilmadan kiring. Kod kelmasa, SMS kod muammosi bo‘yicha qo‘llanmadan foydalaning." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Telegram Stars хранятся не в телефоне, а в вашем аккаунте Telegram. Если телефон потерялся или вы сменили его, достаточно снова войти в аккаунт, и баланс будет на месте. Настоящий риск в другом: посторонний, попавший в аккаунт, может потратить звёзды, а после удаления аккаунта рассчитывать на возврат баланса нельзя. Поэтому берегите номер, код входа и пароль 2FA.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#yulduzlar-qayerda-saqlanadi-telefondami-yoki", label: "Где хранятся звёзды: в телефоне или в аккаунте?" },
          { href: "#qaysi-vaziyatda-balans-xavf-ostida", label: "В каких ситуациях баланс под угрозой?" },
          { href: "#yangi-telefonda-balansga-qanday-qaytasiz", label: "Как вернуть доступ к балансу на новом телефоне?" },
          { href: "#sim-karta-yoki-raqam-ketdi", label: "Пропала SIM-карта или номер: как сохранить звёзды?" },
          { href: "#begona-odam-kirsa-starsni-nimaga", label: "На что посторонний потратит Stars, если войдёт в аккаунт?" },
          { href: "#ogirlikni-sezganda-dastlabki-besh-qadam", label: "Заметили взлом: первые пять шагов" },
          { href: "#2fa-parolini-unutdim-balansim-ham", label: "Забыл пароль 2FA: пропадёт ли баланс?" },
          { href: "#akkaunt-ochganda-stars-balansi-bilan", label: "Что будет с балансом Stars, если аккаунт удалят?" },
          { href: "#balansni-boshqa-akkauntga-yashirib-qoysa", label: "Можно ли «спрятать» баланс на другом аккаунте?" },
          { href: "#xavfni-oldindan-qanday-kamaytirasiz", label: "Как снизить риск заранее?" },
        ]}
      />
      <h2 id="yulduzlar-qayerda-saqlanadi-telefondami-yoki">Где хранятся звёзды: в телефоне или в аккаунте?</h2>
      <p>Звёзды не записываются в память устройства, они принадлежат аккаунту. Аккаунт привязан к номеру телефона. В <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ Telegram</a> правило сформулировано коротко: у кого номер, у того и аккаунт. Там же есть предупреждение: если вы потеряете доступ к привязанному номеру, можно потерять и доступ к аккаунту.</p>
      <p>Поэтому баланс защищает не блокировка экрана и не сам телефон, а три вещи:</p>
      <ul>
        <li>номер телефона (SIM-карта);</li>
        <li>код входа;</li>
        <li>пароль 2FA.</li>
      </ul>
      <p>Телефон — лишь один из способов добраться до них. Потерять телефон ещё не значит потерять аккаунт.</p>
      <p>Эта статья только о балансе Stars. Для подарков и NFT действуют другие правила. Например, в <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">блоге Telegram</a> написано, что подарок, выведенный в блокчейн, остаётся у владельца даже после удаления аккаунта.</p>
      <h2 id="qaysi-vaziyatda-balans-xavf-ostida">В каких ситуациях баланс под угрозой?</h2>
      <p>Найдите свой случай в таблице.</p>
      <CompareTable
        headers={["Ситуация", "Есть ли риск для баланса", "Первый шаг"]}
        rows={[
          ["Пропал телефон, но номер и пароль 2FA у вас", "Нет, баланс остаётся в аккаунте", "Войдите с другого устройства и завершите сеанс на старом телефоне"],
          ["Потерялась SIM-карта или сменился номер", "Нет, если доступ к аккаунту сохранился", "Смените номер внутри Telegram на новый"],
          ["В аккаунт вошёл посторонний", "Да, он может потратить звёзды", "Проверьте активные сеансы и завершите чужие"],
          ["Аккаунт удалён вручную или из-за неактивности", "Да, удаление необратимо", "Что будет со Stars, официальные источники прямо не говорят, на возврат не рассчитывайте"],
        ]}
      />
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="yangi-telefonda-balansga-qanday-qaytasiz">Как вернуть доступ к балансу на новом телефоне?</h2>
      <p>Покупать звёзды заново не нужно, достаточно войти в аккаунт. Порядок такой:</p>
      <Steps>
        <Step title={"Получите код входа"}>он придёт по SMS или через Telegram на другом вашем устройстве. В Telegram код появляется в подтверждённом служебном чате «Telegram» в списке чатов.</Step>
        <Step title={"Введите пароль 2FA"}>если пароль установлен, его спросят после кода.</Step>
        <Step title={"Используйте Passkey, если он настроен"}>по FAQ, с Passkey можно войти вообще без SMS-кода, через PIN-код устройства, отпечаток пальца или сканирование лица.</Step>
        <Step title={"Завершите сеанс на потерянном телефоне"}>в Settings &gt; Devices или Privacy &amp; Security &gt; Active Sessions найдите старое устройство и завершите сеанс. Если пароль установлен, человек с вашим телефоном не сможет войти снова: пароля он не знает.</Step>
        <Step title={"Проверьте баланс"}>где в приложении отображаются звёзды, описано в статье <Link href="/blog/telegram-stars-balansini-tekshirish">как проверить баланс Stars</Link>.</Step>
      </Steps>
      <p>Если код не приходит, выполните шаги из статьи <Link href="/blog/telegram-sms-kod-kelmayotganda">не приходит SMS-код</Link>.</p>
      <Notice label={"Важно"}>Переходите с iPhone на Android или наоборот? Официальные страницы, которые мы проверили для этой статьи, отдельно не подтверждают, что Stars, купленные через App Store или Google Play, тоже остаются в аккаунте. После входа на новом устройстве сверьте баланс с прежним значением.</Notice>
      <h2 id="sim-karta-yoki-raqam-ketdi">Пропала SIM-карта или номер: как сохранить звёзды?</h2>
      <p>Здесь два разных случая.</p>
      <p><b>Старый номер ещё работает.</b> Смените номер внутри Telegram. По FAQ, при смене номера всё сохраняется, так что Stars тоже должны остаться в аккаунте. После смены загляните в баланс. Порядок простой: сначала подтверждаете новый номер в Telegram, и только потом отказываетесь от старой SIM-карты.</p>
      <p><b>Номер потерян или заблокирован.</b> Это опаснее. У кого номер, у того и аккаунт: если номер окажется в чужих руках, вместе с ним может уйти и аккаунт. Чтобы восстановить SIM-карту, обратитесь к оператору связи. На официальных страницах Telegram порядок восстановления у оператора, сроки и нужные документы не описаны, поэтому точные условия уточняйте у оператора.</p>
      <p>Даже без номера на другом устройстве может остаться открытый сеанс. Не спешите его закрывать: код входа может прийти через Telegram, а не по SMS, так что этот сеанс может оказаться вашим единственным путём в аккаунт.</p>
      <p>Пример: Азиз потерял SIM-карту, а на рабочем ноутбуке у него остался открытый Telegram. Он получает у оператора новый номер и через сеанс на ноутбуке переводит аккаунт на него. Звёзды и чаты остаются на месте.</p>
      <h2 id="begona-odam-kirsa-starsni-nimaga">На что посторонний потратит Stars, если войдёт в аккаунт?</h2>
      <p>Тот, кто вошёл в аккаунт, распоряжается балансом так же, как владелец. Обычно звёзды уходят на:</p>
      <ul>
        <li>подарки другим аккаунтам;</li>
        <li>звёздные реакции на постах в каналах (<Link href="/blog/telegram-star-reaksiyalari">как работают звёздные реакции</Link>);</li>
        <li>покупки в ботах и цифровые услуги;</li>
        <li>подписки на платные каналы и платные сообщения.</li>
      </ul>
      <p>Что чужой человек побывал в аккаунте, можно понять по таким признакам:</p>
      <ul>
        <li>покупки, которых вы не делали, или подарки, которых вы не отправляли;</li>
        <li>незнакомое устройство или город в списке активных сеансов;</li>
        <li>внезапное уменьшение баланса;</li>
        <li>сообщения от вашего имени, которых вы не писали;</li>
        <li>коды входа в служебном чате «Telegram», которых вы не запрашивали.</li>
      </ul>
      <p><b>Вернут ли потраченные звёзды?</b> На официальных страницах, проверенных для этой статьи, чёткого правила о возврате Stars, потраченных с угнанного аккаунта, нет. Поэтому обещать такое никто не может. Правила Stars можно прочитать самостоятельно на странице <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условий Telegram Stars</a>. Порядок обращения в Telegram по поводу угнанного аккаунта в проверенных нами официальных источниках тоже не описан.</p>
      <Notice label={"Важно"}>Сообщение вида «Восстановим ваш баланс, только пришлите код» — типичное начало мошенничества. По FAQ Telegram, код входа нельзя никому сообщать, в том числе другим сервисам и приложениям.</Notice>
      <h2 id="ogirlikni-sezganda-dastlabki-besh-qadam">Заметили взлом: первые пять шагов</h2>
      <p>Если вы ещё можете войти в аккаунт, действуйте в таком порядке:</p>
      <Steps>
        <Step title={"Откройте активные сеансы"}>Settings &gt; Devices или Privacy &amp; Security &gt; Active Sessions. Завершите каждый сеанс, который не узнаёте.</Step>
        <Step title={"Установите или смените пароль 2FA"}>Settings &gt; Privacy and Security &gt; 2-Step Verification. Подробности настройки — в статье <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">защита аккаунта от взлома</Link>.</Step>
        <Step title={"Проверьте почту для восстановления"}>убедитесь, что адрес ваш и у вас есть к нему доступ. Если указан чужой адрес, замените его на свой.</Step>
        <Step title={"Просмотрите служебный чат «Telegram»"}>если там есть коды, которые вы не запрашивали, отметьте, когда они пришли.</Step>
        <Step title={"Зафиксируйте баланс и покупки"}>сделайте скриншоты: сколько звёзд осталось и какие были покупки.</Step>
      </Steps>
      <p>Одного завершения чужого сеанса недостаточно. Без пароля человек, у которого есть номер или код, снова войдёт. По FAQ, после установки пароля тот, кто его не знает, войти уже не сможет.</p>
      <h2 id="2fa-parolini-unutdim-balansim-ham">Забыл пароль 2FA: пропадёт ли баланс?</h2>
      <p>Сам по себе забытый пароль баланс не обнуляет, но войти в аккаунт становится сложнее. Дальнейший путь зависит от того, есть ли почта для восстановления.</p>
      <ul>
        <li><b>Почта для восстановления есть.</b> По FAQ, если пароль забыт, доступ возвращается через эту почту.</li>
        <li><b>Почты нет, но на другом устройстве открыт сеанс.</b> Согласно <a href={"https://core.telegram.org/api/srp"} target="_blank" rel="noopener noreferrer">документации Telegram API</a>, сброс пароля можно запросить только из сеанса, в котором вы уже вошли в аккаунт. Запрос запускает на сервере 7-дневный таймер, и в течение этого срока процесс можно отменить.</li>
        <li><b>Нет ни почты, ни открытого сеанса.</b> По той же документации, в этом случае аккаунт можно удалить. А удаление необратимо — об этом в следующем разделе.</li>
      </ul>
      <p>Практический совет: заранее проверьте, что на почту для восстановления действительно приходят письма. Старый ящик, от которого вы забыли пароль, в нужный день не поможет.</p>
      <h2 id="akkaunt-ochganda-stars-balansi-bilan">Что будет с балансом Stars, если аккаунт удалят?</h2>
      <p>Аккаунт удаляется двумя способами: вы удаляете его сами, или он удаляется автоматически, если вы долго не заходите.</p>
      <Notice label={"Важно"}>По FAQ, аккаунт пользователя, который не заходил в Telegram минимум 18 месяцев, удаляется. 18 месяцев — стандартная настройка, её можно изменить в Settings. Какие ещё сроки можно выбрать, в FAQ не сказано — смотрите в самом приложении.</Notice>
      <p>Об удалённом аккаунте FAQ сообщает три вещи:</p>
      <ul>
        <li>сообщения, группы и контакты удаляются из системы;</li>
        <li>удаление нельзя отменить;</li>
        <li>если зарегистрироваться заново на тот же номер, вы будете новым пользователем, история не вернётся.</li>
      </ul>
      <p>Что происходит с балансом Stars, официальные источники прямо не говорят. Поэтому не надейтесь, что баланс вернётся.</p>
      <p>Две меры предосторожности:</p>
      <ul>
        <li>Если у вас есть второй аккаунт, которым вы редко пользуетесь, проверьте в нём срок удаления при неактивности.</li>
        <li>Если собираетесь удалить аккаунт сами, сначала потратьте звёзды на то, что вам нужно.</li>
      </ul>
      <h2 id="balansni-boshqa-akkauntga-yashirib-qoysa">Можно ли «спрятать» баланс на другом аккаунте?</h2>
      <p>Многие думают: «Переведу звёзды на аккаунт кого-то из семьи». Но возможность напрямую перевести баланс Stars с одного аккаунта на другой в проверенных нами официальных источниках не описана. Не стоит считать, что такая функция есть.</p>
      <p>Если звёзды нужны члену семьи или другу, правильнее купить их новым заказом, а не отдавать со своего баланса. Для этого нужен только его @username, подробности — в статье <Link href="/blog/boshqa-odamga-telegram-stars-sotib-olish">как купить Stars другому человеку</Link>.</p>
      <p>StarsPaymee не покупает у пользователей Stars и подарки. Значит, «спасти» баланс продажей в случае угрозы не получится. Самая надёжная защита — не копить большой баланс заранее.</p>
      <h2 id="xavfni-oldindan-qanday-kamaytirasiz">Как снизить риск заранее?</h2>
      <p>Эти меры уменьшают все три риска — потерю телефона, SIM-карты и взлом:</p>
      <ul>
        <li><b>Пароль 2FA и почта для восстановления.</b> Пароль остановит злоумышленника, почта поможет, если вы его забудете.</li>
        <li><b>Passkey.</b> Позволяет входить без SMS-кода, а значит, меньше шансов, что код у вас выманят.</li>
        <li><b>Коды только у вас.</b> Читайте код входа только в служебном чате «Telegram» и никому его не пересылайте.</li>
        <li><b>Контроль над номером.</b> Перед заменой SIM-карты обновите номер в Telegram.</li>
        <li><b>Регулярная проверка активных сеансов.</b> Завершайте сеансы на старом телефоне, проданном ноутбуке или рабочем компьютере.</li>
        <li><b>Не держать большой баланс.</b> Не копите звёзды месяцами, покупайте их перед тратой. Чем меньше звёзд лежит в аккаунте, тем меньше вы потеряете при взломе или удалении.</li>
      </ul>
      <p>Последний пункт выполнить проще всего: через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Stars можно купить за сумы тогда, когда они понадобятся. Боту нужен только ваш @username — пароль, SMS-код или вход в аккаунт не требуются. Заказ обычно доставляется автоматически за несколько секунд. Минимальный заказ — 50 Stars.</p>
      <CompareTable
        headers={["Способ оплаты", "Цена 1 Stars"]}
        rows={[
          ["Перевод на карту UzCard/HUMO или баланс бота", `${som(STARS_PER_UNIT_UZS, "ru")}`],
          ["Click, Payme, Uzum или Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}`],
        ]}
      />
      <p>Подробнее — на <Link href="/stars">странице Stars</Link>. Если после покупки звёзды не видны, начните с проверки из статьи <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars не пришли</Link> или напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://core.telegram.org/api/srp", label: "Two-factor authentication" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Я сменил телефон — нужно ли покупать звёзды заново?", answer: "Нет. Stars принадлежат аккаунту, поэтому при входе с тем же номером баланс переезжает вместе с вами. После входа просто сверьте количество." },
  { question: "Если перейти с iPhone на Android, будут ли видны Stars, купленные через App Store?", answer: "В проверенных нами официальных источниках этот случай отдельно не подтверждён. Войдите на новом устройстве и сравните баланс с прежним значением." },
  { question: "Номер заблокирован, но на компьютере открыт Telegram. Что делать?", answer: "Не закрывайте этот сеанс — возможно, это ваш единственный путь в аккаунт. Восстановите номер у оператора или возьмите новый и перенесите на него аккаунт в самом Telegram." },
  { question: "Посторонний потратил мои звёзды. Их вернут?", answer: "Правила о возврате Stars в такой ситуации в проверенных нами официальных источниках нет, поэтому обещать это никто не может. Сначала верните контроль над аккаунтом и поставьте пароль 2FA, чтобы потери не выросли." },
  { question: "Если на тот же номер создать новый аккаунт вместо удалённого, появится старый баланс?", answer: "На это лучше не рассчитывать. По FAQ, после повторной регистрации вы считаетесь новым пользователем, а про Stars официальные источники прямо ничего не говорят." },
  { question: "Через сколько удалится аккаунт, если долго не заходить?", answer: "По умолчанию — после 18 месяцев неактивности. Этот срок меняется в настройках Telegram (Settings)." },
  { question: "Можно ли перевести мои Stars на аккаунт супруга или друга?", answer: "Прямой перевод баланса в официальных источниках не описан. Если звёзды нужны ему, удобнее оформить в боте отдельный заказ на его @username." },
  { question: "Мне пишут от имени «поддержки Telegram» и просят код. Можно его отправить?", answer: "Нет, прекратите переписку. Telegram просит никому не сообщать код входа, даже другим сервисам и приложениям: получив код, человек зайдёт в ваш аккаунт." },
  { question: "Нужны ли пароль или SMS-код, чтобы купить звёзды в StarsPaymee?", answer: "Не нужны: @StarsPaymee_bot запрашивает только @username. Если кто-то от имени бота просит пароль или код — это мошенник." },
  { question: "Telegram не открывается — как узнать свой баланс?", answer: "Баланс виден только внутри аккаунта, поэтому сначала войдите с любого устройства. Если код не приходит, воспользуйтесь инструкцией о проблемах с SMS-кодом." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Telegram Stars are stored on your Telegram account, not on your phone. If you lose or replace the phone, the balance is still there once you log back in. The real risk lies elsewhere. Someone who gets into your account can spend your Stars, and if the account is deleted, you can’t count on getting the balance back. That’s why your number, login code and 2FA password need protecting.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#yulduzlar-qayerda-saqlanadi-telefondami-yoki", label: "Where are Stars kept: on the phone or on the account?" },
          { href: "#qaysi-vaziyatda-balans-xavf-ostida", label: "In which situations is your balance at risk?" },
          { href: "#yangi-telefonda-balansga-qanday-qaytasiz", label: "How do you get back to your balance on a new phone?" },
          { href: "#sim-karta-yoki-raqam-ketdi", label: "Your SIM card or number is gone: how do you keep your Stars?" },
          { href: "#begona-odam-kirsa-starsni-nimaga", label: "If someone gets into your account, what can they spend Stars on?" },
          { href: "#ogirlikni-sezganda-dastlabki-besh-qadam", label: "You’ve spotted a break-in: the first five steps" },
          { href: "#2fa-parolini-unutdim-balansim-ham", label: "Forgot your 2FA password: is your balance gone too?" },
          { href: "#akkaunt-ochganda-stars-balansi-bilan", label: "What happens to your Stars balance when the account is deleted?" },
          { href: "#balansni-boshqa-akkauntga-yashirib-qoysa", label: "Can you “park” your balance on another account?" },
          { href: "#xavfni-oldindan-qanday-kamaytirasiz", label: "How can you cut the risk in advance?" },
        ]}
      />
      <h2 id="yulduzlar-qayerda-saqlanadi-telefondami-yoki">Where are Stars kept: on the phone or on the account?</h2>
      <p>Stars aren’t saved in your device’s memory. They belong to the account, and the account is tied to a phone number. Telegram’s <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ page</a> puts it simply: whoever has the number has the account. The same page also warns that if you lose access to your linked number, you could lose access to the account too.</p>
      <p>So your balance isn’t protected by the phone or its screen lock. These three things protect it:</p>
      <ul>
        <li>your phone number (SIM card);</li>
        <li>your login code;</li>
        <li>your 2FA password.</li>
      </ul>
      <p>The phone is just one way to reach those three things. Losing your phone doesn’t mean losing your account.</p>
      <p>This article covers only your Stars balance. Gifts and NFTs work differently. For example, the <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram blog</a> says a gift moved to the blockchain stays with its owner even if the account is deleted.</p>
      <h2 id="qaysi-vaziyatda-balans-xavf-ostida">In which situations is your balance at risk?</h2>
      <p>Find your situation in the table.</p>
      <CompareTable
        headers={["Situation", "Is the balance at risk?", "First step"]}
        rows={[
          ["Phone lost, but you still have the number and 2FA password", "No, the balance stays on the account", "Log in from another device and end the session on the old phone"],
          ["SIM lost or number changed", "No, as long as you can still log in", "Change the number to the new one inside Telegram"],
          ["Someone else got into the account", "Yes, they can spend your Stars", "Check active sessions and end any you don’t recognize"],
          ["Account deleted, or removed for inactivity", "Yes, deletion can’t be undone", "Official sources don’t say what happens to Stars, so don’t count on getting them back"],
        ]}
      />
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="yangi-telefonda-balansga-qanday-qaytasiz">How do you get back to your balance on a new phone?</h2>
      <p>You don’t need to buy your Stars again. Logging in to your account is enough:</p>
      <Steps>
        <Step title={"Get the login code"}>it arrives by SMS or through Telegram on another device you’re logged in on. Inside Telegram, it appears in the verified “Telegram” service chat in your chat list.</Step>
        <Step title={"Enter your 2FA password"}>if you set one, Telegram asks for it after the code.</Step>
        <Step title={"Use a Passkey if you have one"}>the FAQ says a Passkey lets you log in without an SMS code, using your device’s PIN, fingerprint or face scan.</Step>
        <Step title={"End the session on the lost phone"}>go to Settings &gt; Devices or Privacy &amp; Security &gt; Active Sessions, find the old device and end its session. If you have a password, whoever finds the phone can’t log in again because they don’t know it.</Step>
        <Step title={"Check your balance"}><Link href="/blog/telegram-stars-balansini-tekshirish">How to check your Stars balance</Link> shows where Stars appear in the app.</Step>
      </Steps>
      <p>If the code doesn’t arrive, follow the steps in <Link href="/blog/telegram-sms-kod-kelmayotganda">When the SMS code doesn’t arrive</Link>.</p>
      <Notice label={"Important"}>Switching from iPhone to Android or the other way round? The official pages checked for this article don’t say whether Stars bought through the App Store or Google Play stay on the account. After you log in on the new device, check that the balance matches what you had before.</Notice>
      <h2 id="sim-karta-yoki-raqam-ketdi">Your SIM card or number is gone: how do you keep your Stars?</h2>
      <p>There are two different cases.</p>
      <p><b>Your old number still works.</b> Change the number inside Telegram. The FAQ says you keep everything when you change your number, so your Stars should stay with the account too. Check your balance afterwards. Confirm the new number in Telegram first, and only then give up the old SIM.</p>
      <p><b>Your number is lost or blocked.</b> This is the riskier case. Whoever has the number has the account, so if your number ends up with someone else, your account can go with it. Contact your mobile operator to restore the SIM. Telegram’s official pages don’t describe how operators restore a number, how long it takes or what documents you need, so ask your operator.</p>
      <p>Even without the number, you may still be logged in on another device. Don’t rush to log out there. Login codes can come through Telegram instead of SMS, so that session may be your only way into the account.</p>
      <p>Example: Aziz loses his SIM card, but Telegram is still open on his work laptop. He gets a new number from his operator and uses the laptop session to move the account to it. His Stars and chats stay where they were.</p>
      <h2 id="begona-odam-kirsa-starsni-nimaga">If someone gets into your account, what can they spend Stars on?</h2>
      <p>Anyone logged in to your account can use your balance just like you can. Stolen Stars usually go on:</p>
      <ul>
        <li>gifts sent to other accounts;</li>
        <li>star reactions on channel posts (<Link href="/blog/telegram-star-reaksiyalari">how star reactions work</Link>);</li>
        <li>purchases and digital services in bots;</li>
        <li>paid channel subscriptions and paid messages.</li>
      </ul>
      <p>These signs mean someone else has been in your account:</p>
      <ul>
        <li>purchases you didn’t make or gifts you didn’t send;</li>
        <li>an unfamiliar device or city in your active sessions;</li>
        <li>a sudden drop in your balance;</li>
        <li>messages sent in your name that you didn’t write;</li>
        <li>login codes you didn’t request in the “Telegram” service chat.</li>
      </ul>
      <p><b>Will you get the spent Stars back?</b> The official pages checked for this article have no clear rule on refunding Stars spent from a hijacked account, so nobody can promise you a refund. Read the rules yourself in the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars Terms of Service</a>. The official sources we checked also don’t explain how to report a hijacked account to Telegram.</p>
      <Notice label={"Important"}>A message saying “We’ll restore your balance, just send us the code” is how this scam usually starts. Telegram’s FAQ says you should never share your login code with anyone, including other services or apps.</Notice>
      <h2 id="ogirlikni-sezganda-dastlabki-besh-qadam">You’ve spotted a break-in: the first five steps</h2>
      <p>If you can still get into the account, do this in order:</p>
      <Steps>
        <Step title={"Open your active sessions"}>Settings &gt; Devices or Privacy &amp; Security &gt; Active Sessions. End every session you don’t recognize.</Step>
        <Step title={"Set or change your 2FA password"}>Settings &gt; Privacy and Security &gt; 2-Step Verification. Setup details are in <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">Protecting your account from theft</Link>.</Step>
        <Step title={"Check your recovery email"}>make sure it’s yours and you can still log in to it. If you see an address you don’t know, replace it with your own.</Step>
        <Step title={"Go through the “Telegram” service chat"}>if you see codes you didn’t request, note when they arrived.</Step>
        <Step title={"Record your balance and purchases"}>take screenshots of how many Stars are left and which purchases were made.</Step>
      </Steps>
      <p>Ending the intruder’s session isn’t enough on its own. Without a password, anyone with your number or a code can just log in again. The FAQ says that once a password is set, anyone who doesn’t know it can’t get back in.</p>
      <h2 id="2fa-parolini-unutdim-balansim-ham">Forgot your 2FA password: is your balance gone too?</h2>
      <p>Forgetting your password doesn’t wipe your balance, but it makes logging in harder. What you can do next depends on whether you have a recovery email:</p>
      <ul>
        <li><b>You have a recovery email.</b> The FAQ says you can use it to get back in if you forget your password.</li>
        <li><b>No email, but you’re logged in on another device.</b> According to the <a href={"https://core.telegram.org/api/srp"} target="_blank" rel="noopener noreferrer">Telegram API docs</a>, you can only request a password reset from a session that’s already logged in. The request starts a 7-day timer on the server, and you can cancel the reset during that time.</li>
        <li><b>No email and no logged-in session.</b> The same document says the account can be deleted in this case. Deletion can’t be undone, as the next section explains.</li>
      </ul>
      <p>Tip: test now that emails actually reach your recovery address. An old mailbox you can’t get into won’t help you when you need it.</p>
      <h2 id="akkaunt-ochganda-stars-balansi-bilan">What happens to your Stars balance when the account is deleted?</h2>
      <p>An account can disappear in two ways: you delete it yourself, or it deletes itself after a long time without use.</p>
      <Notice label={"Important"}>The FAQ says an account is deleted if the user doesn’t come online for at least 18 months. That’s the default, and you can change it in Settings. The FAQ doesn’t list the other options, so check them in the app.</Notice>
      <p>The FAQ says three things about deleted accounts:</p>
      <ul>
        <li>messages, groups and contacts are removed from the system;</li>
        <li>deletion can’t be undone;</li>
        <li>if you sign up again with the same number, you show up as a new user and your history doesn’t come back.</li>
      </ul>
      <p>Official sources don’t say what happens to the Stars balance, so don’t expect to get it back.</p>
      <p>Two precautions:</p>
      <ul>
        <li>If you have a second account you rarely use, check its inactivity period.</li>
        <li>If you plan to delete your account, spend your Stars on something you need first.</li>
      </ul>
      <h2 id="balansni-boshqa-akkauntga-yashirib-qoysa">Can you “park” your balance on another account?</h2>
      <p>A lot of people think they can just move their Stars to a family member’s account. But the official sources we checked don’t mention any way to transfer a Stars balance directly from one account to another. Don’t assume that feature exists.</p>
      <p>If a family member or friend needs Stars, buy them with a new order instead of giving them yours. All you need is their @username. See <Link href="/blog/boshqa-odamga-telegram-stars-sotib-olish">Buying Stars for someone else</Link> for details.</p>
      <p>StarsPaymee doesn’t buy Stars or gifts from users, so you can’t sell your balance to “rescue” it when trouble starts. The safest approach is not to build up a large balance in the first place.</p>
      <h2 id="xavfni-oldindan-qanday-kamaytirasiz">How can you cut the risk in advance?</h2>
      <p>These steps reduce all three risks: a lost phone, a lost SIM and theft:</p>
      <ul>
        <li><b>2FA password and recovery email.</b> The password stops a thief, and the email helps if you forget the password.</li>
        <li><b>Passkey.</b> It lets you log in without an SMS code, so there’s less risk of being tricked into giving one away.</li>
        <li><b>Keep codes to yourself.</b> Read login codes only in the “Telegram” service chat and never send them to anyone.</li>
        <li><b>Keep control of your number.</b> Update your number in Telegram before you replace your SIM card.</li>
        <li><b>Check active sessions now and then.</b> End sessions on an old phone, a laptop you’ve sold or a work computer.</li>
        <li><b>Don’t keep a large balance.</b> Don’t stock up on Stars months ahead. Buy them right before you need them. The fewer Stars on your account, the less you lose to theft or deletion.</li>
      </ul>
      <p>The last point is easy to follow. Use <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> to buy Stars in soums when you need them. The bot only asks for your @username. It never needs your password, SMS code or account access. Orders are usually delivered automatically within seconds. The minimum order is 50 Stars.</p>
      <CompareTable
        headers={["Payment method", "Price per Star"]}
        rows={[
          ["UzCard/HUMO card transfer or bot balance", `${som(STARS_PER_UNIT_UZS, "en")}`],
          ["Click, Payme, Uzum or Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "en")}`],
        ]}
      />
      <p>There’s more on the <Link href="/stars">Stars page</Link>. If your Stars don’t show up after a purchase, start with the checks in <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars didn’t arrive</Link> or message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain…" },
          { href: "https://core.telegram.org/api/srp", label: "Two-factor authentication" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I got a new phone. Do I have to buy my Stars again?", answer: "No. Stars belong to the account, so they come with you when you log in with the same number. Once you’re in, quickly check the amount." },
  { question: "If I switch from iPhone to Android, will Stars bought through the App Store still show up?", answer: "The official pages we checked don’t confirm this case either way. After you log in on the new device, compare your balance with what you had before." },
  { question: "My number is blocked, but Telegram is still open on my computer. What should I do?", answer: "Don’t log out of that session. It may be your only way into the account. Restore the number with your operator, or get a new number and move the account to it inside Telegram." },
  { question: "Someone spent my Stars. Will I get them back?", answer: "The official sources we checked have no rule for refunding Stars in this situation, so nobody can promise you a refund. Get your account back and set a 2FA password first so you don’t lose more." },
  { question: "If I sign up again with the same number after my account was deleted, will my old balance come back?", answer: "Don’t count on it. The FAQ says anyone who signs up again counts as a new user, and official sources don’t say anything about Stars." },
  { question: "How long can I stay away before my account is deleted?", answer: "By default, accounts are deleted after 18 months of inactivity. You can change this period in Telegram’s Settings." },
  { question: "Can I move my Stars to my partner’s or a friend’s account?", answer: "Official sources don’t mention any way to transfer a balance directly. If they need Stars, it’s better to place a separate order for their @username in the bot." },
  { question: "Someone claiming to be “Telegram Support” is asking for my code. Should I give it?", answer: "No. Stop the conversation. Telegram says never to share your login code with anyone, not even other services or apps, because whoever gets it can log in to your account." },
  { question: "Do I need a password or SMS code to buy Stars from StarsPaymee?", answer: "No. @StarsPaymee_bot only asks for your @username. Anyone who asks for a password or code in the bot’s name is a scammer." },
  { question: "Telegram won’t open. How do I check my balance?", answer: "Your balance is only visible inside the account, so log in from any device first. If the code doesn’t arrive, use our guide to SMS code problems." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  keywords: ["telegram akkaunt yo'qolsa stars balansi","telefon yo'qolsa telegram stars","telegram stars balansi yo'qoldi","akkaunt o'g'irlansa stars qaytadimi","telegram akkaunt o'chsa stars nima bo'ladi","telegram raqam almashsa stars saqlanadimi","telegram stars boshqa akkauntga o'tkazish","что будет со звездами telegram если потерять аккаунт","украли аккаунт telegram звезды","telegram stars при смене номера","потерял телефон telegram stars баланс","удаление аккаунта telegram звезды"],
  howToSteps: [
    { name: "Kirish kodini oling", text: "kod SMS orqali yoki boshqa qurilmangizdagi Telegram orqali keladi. Telegram ichida u chatlar ro‘yxatidagi tasdiqlangan «Telegram» xizmat chatida chiqadi." },
    { name: "2FA parolini kiriting", text: "parol o‘rnatilgan bo‘lsa, koddan keyin uni ham so‘raydi." },
    { name: "Passkey bo‘lsa, undan foydalaning", text: "FAQ’ga ko‘ra, Passkey bilan SMS kodsiz, qurilmaning PIN kodi, barmoq izi yoki yuzni skanerlash orqali kirasiz." },
    { name: "Yo‘qolgan telefondagi seansni yakunlang", text: "Settings > Devices yoki Privacy & Security > Active Sessions bo‘limida eski qurilmani topib, seansni o‘chiring. Parol o‘rnatilgan bo‘lsa, telefonni topib olgan odam parolni bilmagani uchun qayta kira olmaydi." },
    { name: "Balansni ko‘ring", text: "yulduzlar ilovaning qaysi joyida ko‘rinishi Stars balansini tekshirish maqolasida yozilgan." },
  ],
  locales: {
    uz: {
      title: "Telegram akkaunt yo‘qolsa Stars balansi nima bo‘ladi: telefon, SIM, o‘g‘irlik",
      excerpt: "Telefon yoki SIM almashsa, Stars akkauntda qoladi, xavf esa o‘g‘irlik va akkaunt o‘chishida. Ichida vaziyatlar jadvali, o‘g‘irlikdan keyingi qadamlar, 2FA tiklash tartibi va balansni kam saqlash usuli bor.",
      metaTitle: "Telegram akkaunt yo‘qolsa Stars balansi nima bo‘ladi",
      metaDescription: "Telefon yoki SIM almashsa, Stars akkauntda qoladi, xavf esa o‘g‘irlik va akkaunt o‘chishida. Ichida vaziyatlar jadvali, o‘g‘irlikdan keyingi qadamlar, 2FA…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Что будет с Telegram Stars, если потерять аккаунт: телефон, SIM, кража",
      excerpt: "При смене телефона или SIM-карты звёзды остаются в аккаунте, а риск связан с кражей и удалением аккаунта. В статье — таблица ситуаций, шаги после взлома, восстановление пароля 2FA и совет не копить большой баланс.",
      metaTitle: "Что будет с Telegram Stars, если потерять аккаунт",
      metaDescription: "При смене телефона или SIM-карты звёзды остаются в аккаунте, а риск связан с кражей и удалением аккаунта.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "What happens to Telegram Stars if you lose your phone, SIM or account?",
      excerpt: "A new phone or SIM doesn’t touch your Stars, which stay on the account. Theft and deletion are the real risks. This guide covers each case, what to do after a break-in, 2FA recovery and keeping a small balance.",
      metaTitle: "What happens to Telegram Stars if you lose your phone",
      metaDescription: "A new phone or SIM doesn’t touch your Stars, which stay on the account. Theft and deletion are the real risks.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
