import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-sovga-bozori-yangi-qidiruv-filtrlar";

/**
 * Telegram sovg‘a qidiruv filtri: model, fon va belgi bo‘yicha NFT topish
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram’ni yangilagan foydalanuvchi sovg‘a bozoridagi yangi qidiruvdan qanday foydalanishni bilmoqchi: bir nechta kolleksiyani birga tanlab, model, fon va belgi bo‘yicha NFT sovg‘a topish. U buni «Telegram yangilanishi sovg‘a qidiruv filtr» kabi so‘zlar bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://telegram.org/blog/gift-marketplace-and-more
 *   https://telegram.org/faq
 *   https://core.telegram.org/method/payments.getResaleStarGifts
 *   https://core.telegram.org/api/gifts
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Telegram sovg‘a bozorida kolleksion (NFT) sovg‘ani model, fon va belgi bo‘yicha filtrlab topish mumkin. Bu Telegram’ning o‘z sahifalarida tasdiqlangan. Bozor profildagi «Collectible» filtri orqali ochiladi, natijalar narx yoki raqam bo‘yicha saralanadi, sovg‘a esa Stars bilan sotib olinadi. Bir nechta kolleksiyani birga tanlash imkoni esa hozircha rasman tasdiqlanmagan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#telegram-sovga-bozori-qayerda-ochiladi", label: "Telegram sovg‘a bozori qayerda ochiladi va unda nima sotiladi?" },
          { href: "#qaysi-parametrlar-boyicha-qidirsa-boladi", label: "Qaysi parametrlar bo‘yicha qidirsa bo‘ladi: model, fon va belgi" },
          { href: "#bir-nechta-kolleksiyani-birga-tanlash", label: "Bir nechta kolleksiyani birga tanlash mumkinmi?" },
          { href: "#filtr-bilan-nft-sovgani-qanday", label: "Filtr bilan NFT sovg‘ani qanday topasiz: qadamma-qadam" },
          { href: "#natijalarni-narx-yoki-raqam-boyicha", label: "Natijalarni narx yoki raqam bo‘yicha saralash nimaga kerak?" },
          { href: "#filtr-hech-narsa-korsatmasa-nima", label: "Filtr hech narsa ko‘rsatmasa nima qilasiz?" },
          { href: "#topilgan-sovgani-sotib-olishdan-oldin", label: "Topilgan sovg‘ani sotib olishdan oldin nimani tekshirasiz?" },
          { href: "#stars-yoq-bolsa-sovgani-somda", label: "Stars yo‘q bo‘lsa, sovg‘ani so‘mda qanday olasiz?" },
          { href: "#oz-sovgangizni-bozorga-qoysangiz-xaridor", label: "O‘z sovg‘angizni bozorga qo‘ysangiz, xaridor uni filtrda qanday topadi?" },
          { href: "#yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi", label: "Yangilanishdagi boshqa yangiliklar haqiqatan chiqdimi?" },
        ]}
      />
      <h2 id="telegram-sovga-bozori-qayerda-ochiladi">Telegram sovg‘a bozori qayerda ochiladi va unda nima sotiladi?</h2>
      <p>Sovg‘a bozorida boshqa foydalanuvchilar sotuvga qo‘ygan noyob sovg‘alar turadi. Telegram e’loniga ko‘ra, bu yerda boshqa foydalanuvchilardan minglab noyob sovg‘ani Stars bilan sotib olish mumkin (<a href={"https://telegram.org/blog/gift-marketplace-and-more"} target="_blank" rel="noopener noreferrer">Telegram blogidagi e’lon</a>).</p>
      <p>Bozorni ochish uchun profilingizda «Collectible» filtrini tanlaysiz. <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> shuni yozadi: shu filtr bilan foydalanuvchilar Stars’ga sotayotgan sovg‘alar ro‘yxati ochiladi.</p>
      <p>Nomi haqida bir izoh. Rasmiy matnlarda bu joy «Gift Marketplace» deb ataladi. Telegram kanallarida tarqalgan xabarda u «Telegram Market» deyilgan, lekin bu nom rasmiy sahifalarda uchramadi. Shuning uchun maqolada «sovg‘a bozori» deb yozamiz.</p>
      <p>Bozor kolleksion (NFT) sovg‘alar uchun: unga «Collectible» filtri orqali kirasiz. Oddiy sovg‘a bilan kolleksion sovg‘aning farqi <Link href="/blog/telegram-nft-gift-nima">NFT sovg‘a haqidagi qo‘llanmada</Link> yozilgan.</p>
      <h2 id="qaysi-parametrlar-boyicha-qidirsa-boladi">Qaysi parametrlar bo‘yicha qidirsa bo‘ladi: model, fon va belgi</h2>
      <p>Telegram e’lonida aytilishicha, kengaytirilgan filtrlar aniq model, fon (backdrop) yoki belgi (symbol) bo‘yicha sovg‘a topishga yordam beradi. FAQ’da ham shu uch parametr ko‘rsatilgan.</p>
      <CompareTable
        headers={["Parametr", "Odatda nimani bildiradi", "Qachon foydali"]}
        rows={[
          ["Model", "Sovg‘aning tashqi ko‘rinishi", "Muayyan ko‘rinishdagi nusxa kerak bo‘lsa"],
          ["Fon", "Sovg‘a ortidagi rang", "Profilingizga mos rang izlaganda"],
          ["Belgi", "Fondagi naqsh", "Ma’lum naqshli nusxani qidirganda"],
          ["Saralash", "Narx yoki raqam tartibi", "Arzonroq yoki kichik raqamli nusxa kerak bo‘lsa"],
        ]}
      />
      <p>Filtrlarning hammasini to‘ldirish shart emas. Telegram’ning dasturchilar hujjatiga ko‘ra, biror atribut turi tanlanmasa, shu turning barcha variantlari ko‘rsatiladi (<a href={"https://core.telegram.org/method/payments.getResaleStarGifts"} target="_blank" rel="noopener noreferrer">payments.getResaleStarGifts</a>).</p>
      <p>Masalan, faqat fon tanlasangiz, model va belgi bo‘sh qoladi. Natijada shu fondagi barcha model va belgilar chiqadi. Qora fon bo‘yicha amaliy misol <Link href="/blog/qora-fonli-nft-sovga-topish-olish">qora fonli NFT sovg‘a haqidagi maqolada</Link>.</p>
      <p>Shu hujjatda faqat Stars bilan sotib olinadigan sovg‘alarni ajratish parametri ham bor. Ilovada u alohida tugma sifatida qanday ko‘rinishi bu maqolada tekshirilmagan.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="bir-nechta-kolleksiyani-birga-tanlash">Bir nechta kolleksiyani birga tanlash mumkinmi?</h2>
      <p>Bu yerda «kolleksiya» deganda sovg‘a turi, ya’ni bir seriyadagi sovg‘alar nazarda tutiladi. Profildagi sovg‘alarni guruhlash bilan aralashtirmang.</p>
      <Notice label={"Muhim"}>Bir nechta kolleksiyani bir vaqtda tanlash mumkinligi Telegram kanallarida tarqalgan xabarda aytilgan, lekin rasmiy manbada tasdiqlanmadi. Model, fon va belgi bo‘yicha filtr esa rasman tasdiqlangan.</Notice>
      <p>Buni o‘zingiz tekshirib ko‘rishingiz mumkin:</p>
      <ul>
        <li>Ilovani App Store yoki Google Play’dan oxirgi versiyagacha yangilang.</li>
        <li>Sovg‘a bozorini oching va kolleksiyalar ro‘yxatiga o‘ting.</li>
        <li>Bir nechta seriyaga belgi qo‘yib ko‘ring.</li>
      </ul>
      <p>Ro‘yxatda bittadan ortiq seriya tanlanmasa, filtrni har bir kolleksiya ichida navbatma-navbat qo‘llang. Masalan, avval bitta seriyada qora fonni tanlab, narxlarni yozib olasiz, keyin boshqa seriyada shu filtrni takrorlaysiz. Ikki-uch seriya bo‘lsa, bu qo‘lda ham tez bajariladi.</p>
      <h2 id="filtr-bilan-nft-sovgani-qanday">Filtr bilan NFT sovg‘ani qanday topasiz: qadamma-qadam</h2>
      <Steps>
        <Step title={"Ilovani yangilang"}>eski versiyada filtrlar bo‘lmasligi mumkin.</Step>
        <Step title={"Profilda «Collectible» filtrini tanlang"}>sovg‘a bozori ochiladi.</Step>
        <Step title={"Kolleksiyani tanlang"}>o‘zingizga kerakli sovg‘a seriyasini.</Step>
        <Step title={"Model, fon yoki belgini belgilang"}>keraksiz parametrni bo‘sh qoldiring, shunda uning barcha variantlari ko‘rinadi.</Step>
        <Step title={"Saralashni tanlang"}>narx yoki raqam bo‘yicha.</Step>
        <Step title={"Sovg‘a kartasini oching"}>narxi va atributlari filtringizga mosligini ko‘ring.</Step>
        <Step title={"Stars bilan sotib oling"}>bozordagi sovg‘alar Stars’da sotiladi.</Step>
      </Steps>
      <Notice label={"Muhim"}>Yangi qidiruv interfeysidagi tugmalarning aniq nomlari rasman e’lon qilinmagan. Ekraningizda ular biroz boshqacha yozilgan bo‘lishi mumkin.</Notice>
      <h2 id="natijalarni-narx-yoki-raqam-boyicha">Natijalarni narx yoki raqam bo‘yicha saralash nimaga kerak?</h2>
      <p>Dasturchilar hujjatiga ko‘ra, natijalarni narx yoki sovg‘a raqami bo‘yicha o‘sish tartibida saralash mumkin. Lekin ikkalasini birga ishlatib bo‘lmaydi: yoki narx, yoki raqam.</p>
      <p>Narx bo‘yicha saralash shu filtrdagi eng arzon nusxalarni ro‘yxat boshiga chiqaradi. Raqam bo‘yicha saralash esa kichik raqamli nusxalarni qidirayotganlar uchun qulay.</p>
      <p>Ikkalasi kerak bo‘lsa, navbat bilan ishlating. Avval narx bo‘yicha saralab, byudjetingizga sig‘adigan nusxalarni belgilab oling. Keyin saralashni raqamga almashtiring va o‘sha nusxalardan qaysi birining raqami kichikroq ekanini ko‘ring.</p>
      <p>Model va fon bir xil bo‘lgan ikki nusxa turli narxda turishi mumkin: narxni har bir sotuvchi o‘zi qo‘yadi. Narx qanday shakllanishi haqida batafsil: <Link href="/blog/telegram-gift-price">nega bir xil sovg‘a ikki xil narxda turadi</Link>.</p>
      <p>Yana bir nuqta: bozordagi narx — sotuvchi so‘ragan narx. Sovg‘a shu narxda sotilgani bundan kelib chiqmaydi. Narx yuqori bo‘lsa, u uzoq vaqt sotuvda turib qolishi mumkin.</p>
      <h2 id="filtr-hech-narsa-korsatmasa-nima">Filtr hech narsa ko‘rsatmasa nima qilasiz?</h2>
      <p>Bo‘sh ro‘yxat ko‘pincha filtr juda tor bo‘lganidan chiqadi. Model, fon va belgining uchalasi tanlansa, shu uch atributi bir vaqtda mos keladigan nusxa ayni paytda sotuvda bo‘lmasligi mumkin.</p>
      <ul>
        <li><b>Bitta parametrni bo‘shating</b> — masalan, avval belgini olib tashlang. Tanlanmagan atribut cheklov qo‘ymaydi, ro‘yxat kengayadi.</li>
        <li><b>Boshqa seriyani ochib ko‘ring</b> — siz izlagan fon yoki belgi aynan shu kolleksiyada bo‘lmasligi mumkin.</li>
        <li><b>Ro‘yxatni yangilang</b> — siz ko‘rgan nusxa boshqa xaridorga sotilgan yoki sotuvchi uni «Unlist» bilan olib qo‘ygan bo‘lishi mumkin.</li>
        <li><b>Ilova versiyasini qarang</b> — eski versiyada filtr menyusi umuman chiqmasligi mumkin.</li>
      </ul>
      <p>Kerakli nusxa hozir sotuvda bo‘lmasa, birozdan keyin qaytib ko‘ring. Bozordagi ro‘yxat sotuvchilar sovg‘a qo‘ygani va olib qo‘ygani sari o‘zgarib turadi.</p>
      <h2 id="topilgan-sovgani-sotib-olishdan-oldin">Topilgan sovg‘ani sotib olishdan oldin nimani tekshirasiz?</h2>
      <p>Filtr natijasi hali «shu sovg‘ani olaman» degani emas. To‘lashdan oldin quyidagilarni ko‘rib chiqing:</p>
      <ul>
        <li><b>Atributlar mosligi</b> — kartada model, fon va belgi siz tanlagan filtr bilan aynan bir xilmi.</li>
        <li><b>Tarix va egalar</b> — sovg‘a kimdan kimga o‘tganini ko‘ring. Tartibi <Link href="/blog/nft-sovga-tarixini-xariddan-oldin-tekshirish">NFT sovg‘a tarixini tekshirish</Link> maqolasida bor.</li>
        <li><b>Narx taqqosi</b> — shu filtrdagi boshqa nusxalar bilan solishtiring. Bitta nusxa qolganlaridan ancha qimmat bo‘lsa, sababini qidiring.</li>
        <li><b>Xarid joyi</b> — faqat Telegram ichidagi bozor oynasidan oling. Chatda «arzonroq beraman, kartaga o‘tkazing» degan taklif kelsa, to‘xtang.</li>
        <li><b>Stars balansi</b> — balans sovg‘a narxidan kam bo‘lsa, xarid yakunlanmaydi.</li>
      </ul>
      <h2 id="stars-yoq-bolsa-sovgani-somda">Stars yo‘q bo‘lsa, sovg‘ani so‘mda qanday olasiz?</h2>
      <p>Bozorda sovg‘a Stars bilan sotib olinadi, shuning uchun avval balansda Stars bo‘lishi kerak. O‘zbekistonda buning ikki yo‘li bor.</p>
      <CompareTable
        headers={["Yo‘l", "Nima qilasiz", "To‘lov"]}
        rows={[
          ["Stars olib, bozordan o‘zingiz tanlaysiz", <span key="r0c1"><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da @username’ingizni yozib Stars olasiz, keyin bozorda filtr bilan sovg‘a topasiz</span>, `1 ta Stars: UzCard/HUMO kartaga o‘tkazma yoki bot balansidan ${som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali ${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}; eng kami 50 Stars`],
          ["Tayyor NFT sovg‘ani botdan olasiz", "Botdagi NFT Market’dan kerakli sovg‘ani tanlaysiz", "So‘mda, narxi botda ko‘rsatiladi"],
        ]}
      />
      <p>Birinchi yo‘lda avval bozorda sovg‘ani topib, uning Stars’dagi narxini yozib olasiz. Keyin shu narxdan balansingizdagi Stars’ni ayiring va yetmaganini buyurtma qiling. Bozordagi filtrlarning hammasi sizda qoladi. Ikkinchi yo‘lda sovg‘ani Stars’siz, to‘g‘ridan-to‘g‘ri so‘mda olasiz. NFT Market qanday ishlashi <Link href="/blog/starspaymee-nft-market">alohida maqolada</Link> yozilgan.</p>
      <p>Ikkala holatda ham faqat @username kerak. Parol, SMS kod yoki akkauntga kirish so‘ralmaydi. Buyurtma odatda bir necha soniyada avtomatik yetkaziladi. Narxlar <Link href="/stars">/stars</Link> va <Link href="/gifts">/gifts</Link> sahifalarida ham bor.</p>
      <p>StarsPaymee — Telegram’dan mustaqil xizmat. U foydalanuvchilardan Stars va sovg‘a sotib olmaydi. Savol bo‘lsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</p>
      <h2 id="oz-sovgangizni-bozorga-qoysangiz-xaridor">O‘z sovg‘angizni bozorga qo‘ysangiz, xaridor uni filtrda qanday topadi?</h2>
      <p><a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Telegram API hujjatiga</a> ko‘ra, o‘zingizga tegishli kolleksion sovg‘ani bozorda sotuvga qo‘yish mumkin. FAQ’da tartibi shunday yozilgan:</p>
      <Steps>
        <Step title={"Sovg‘ani profilda oching"}>sotmoqchi bo‘lgan kolleksion sovg‘ani tanlang.</Step>
        <Step title={"«Sell» tugmasini bosing"}>sotuv oynasi ochiladi.</Step>
        <Step title={"Stars’da narx belgilang"}>keyin sovg‘ada «Sale» belgisi paydo bo‘ladi.</Step>
        <Step title={"Kerak bo‘lsa, sotuvni bekor qiling"}>buning uchun «Unlist» tugmasi bor.</Step>
      </Steps>
      <p>Xaridor sovg‘angizni model, fon yoki belgi orqali topadi. Demak, u sizning nusxangizni shu atributli boshqa nusxalar yonida ko‘radi. Narx qo‘yishdan oldin xuddi o‘sha filtrni o‘zingiz yoqing va narx bo‘yicha saralang. Shunda shu atributli boshqa nusxalar uchun qancha so‘ralayotganini ko‘rasiz.</p>
      <p>Narx qo‘yish va risklar haqida batafsil: <Link href="/blog/telegram-gift-sotish">Telegram Gifts sotish</Link>.</p>
      <h2 id="yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi">Yangilanishdagi boshqa yangiliklar haqiqatan chiqdimi?</h2>
      <p>Telegram kanallarida tarqalgan xabarda qidiruvdan tashqari yana uch yangilik aytilgan: shaxsiy tavsiyali yangiliklar lentasi, Gram Wallet’da staking va Apple Wallet fayllarini (.pkpass) ochish.</p>
      <Notice label={"Muhim"}>Tekshiruv kuni (2026-yil 2-dekabr) bu da’volarning birortasi bo‘yicha rasmiy e’lon topilmadi. Telegram blogida bunday post yo‘q, shuning uchun ularni tasdiqlangan yangilik deb hisoblamang.</Notice>
      <p>Yangilikni <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blogi</a> orqali tekshiring va ilovadagi o‘zgarishlarni o‘zingiz ko‘ring.</p>
      <p>Yangilanish nomi bilan kelgan havolalardan ehtiyot bo‘ling. «Yangi bozorga kiring», «sovg‘angizni tasdiqlang» yoki «hamyonni ulang» deb yozadigan botlar ko‘pincha firibgarlarniki bo‘ladi. Sovg‘a bozori Telegram ilovasining ichida, uni ochish uchun begona bot kerak emas.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace, Posting Several Stories at Once, Auto-Translate For Channels" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/payments.getResaleStarGifts", label: "payments.getResaleStarGifts" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Telegram’ni yangiladim, lekin sovg‘a bozorida filtr ko‘rinmayapti — nima qilay?", answer: "Do‘konda ilova haqiqatan oxirgi versiyaga yangilanganini tekshiring. So‘ng profildagi «Collectible» filtri orqali bozorga qayta kiring — tugma nomlari ekraningizda boshqacharoq yozilgan bo‘lishi mumkin." },
  { question: "Sovg‘ani faqat fon bo‘yicha qidirsa bo‘ladimi, model tanlamasdan?", answer: "Ha. Bo‘sh qolgan parametr natijani toraytirmaydi, shuning uchun siz tanlagan fondagi istalgan model va belgi chiqadi." },
  { question: "Bozorda narx va raqam bo‘yicha birga saralab bo‘ladimi?", answer: "Yo‘q, bir vaqtda faqat bittasi ishlaydi. Arzon nusxalarni belgilab olib, keyin raqam bo‘yicha saralashga o‘tish mumkin." },
  { question: "Bir nechta kolleksiyani bir vaqtda tanlash hamma telefonda ishlaydimi?", answer: "Bu imkoniyatning o‘zi rasman tasdiqlanmagan, qaysi qurilmada ishlashini aytib bo‘lmaydi. Ilovangizda bir nechta seriyaga belgi qo‘yib sinab ko‘ring." },
  { question: "Sovg‘a bozoridagi narx so‘mda ko‘rinadimi?", answer: "Yo‘q, bozorda narx Stars’da yoziladi. So‘mdagi xarajat Stars’ni qaysi to‘lov usuli bilan olganingizga bog‘liq; botdagi NFT Market’da esa tayyor sovg‘a narxi to‘g‘ridan-to‘g‘ri so‘mda turadi." },
  { question: "Kompyuterdagi Telegram’da ham sovg‘a bozorida qidirsa bo‘ladimi?", answer: "Kompyuter versiyasi bu maqolada tekshirilmagan. Telegram Desktop’da profilingizni ochib, «Collectible» filtri bor-yo‘qligini o‘zingiz ko‘ring." },
  { question: "Bozordan olingan NFT sovg‘ani keyin qayta sotsam bo‘ladimi?", answer: "Ha, kolleksion sovg‘a sizga tegishli bo‘lsa, uni bozorga qo‘yishingiz mumkin. Narxni Stars’da o‘zingiz tanlaysiz." },
  { question: "Sotuvdagi sovg‘amni qanday olib tashlayman?", answer: "Profilingizda sovg‘ani ochib, «Unlist» tugmasini bosing. Shundan so‘ng u bozordan chiqadi va «Sale» belgisi olinadi." },
  { question: "StarsPaymee mening NFT sovg‘amni sotib oladimi?", answer: "Yo‘q, StarsPaymee foydalanuvchilardan na sovg‘a, na Stars sotib oladi. Sotish uchun Telegram’ning o‘z sovg‘a bozoridan foydalaning." },
  { question: "Bozordan topgan sovg‘ani do‘stimga sovg‘a qilsam bo‘ladimi?", answer: "Kolleksion sovg‘ani boshqa odamga o‘tkazishning alohida tartibi bor. Uni boshlashdan oldin Telegram ko‘rsatadigan o‘tkazish shartlarini tasdiqlash oynasida diqqat bilan o‘qing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>На рынке подарков Telegram коллекционный (NFT) подарок можно найти через фильтры по модели, фону и символу. Это подтверждают собственные страницы Telegram. Рынок открывается через фильтр «Collectible» в профиле. Результаты сортируются по цене или по номеру, а подарок покупается за Stars. Возможность выбрать сразу несколько коллекций официально пока не подтверждена.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#telegram-sovga-bozori-qayerda-ochiladi", label: "Где открывается рынок подарков Telegram и что на нём продаётся?" },
          { href: "#qaysi-parametrlar-boyicha-qidirsa-boladi", label: "По каким параметрам можно искать: модель, фон и символ" },
          { href: "#bir-nechta-kolleksiyani-birga-tanlash", label: "Можно ли выбрать сразу несколько коллекций?" },
          { href: "#filtr-bilan-nft-sovgani-qanday", label: "Как найти NFT-подарок через фильтр: пошагово" },
          { href: "#natijalarni-narx-yoki-raqam-boyicha", label: "Зачем сортировать результаты по цене или номеру?" },
          { href: "#filtr-hech-narsa-korsatmasa-nima", label: "Что делать, если фильтр ничего не показывает?" },
          { href: "#topilgan-sovgani-sotib-olishdan-oldin", label: "Что проверить перед покупкой найденного подарка?" },
          { href: "#stars-yoq-bolsa-sovgani-somda", label: "Как купить подарок за сумы, если нет Stars?" },
          { href: "#oz-sovgangizni-bozorga-qoysangiz-xaridor", label: "Как покупатель найдёт ваш подарок, если вы выставите его на рынок?" },
          { href: "#yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi", label: "Действительно ли вышли остальные новинки обновления?" },
        ]}
      />
      <h2 id="telegram-sovga-bozori-qayerda-ochiladi">Где открывается рынок подарков Telegram и что на нём продаётся?</h2>
      <p>На рынке подарков лежат редкие подарки, которые выставили на продажу другие пользователи. В анонсе Telegram сказано, что здесь можно купить за Stars тысячи редких подарков у других пользователей (<a href={"https://telegram.org/blog/gift-marketplace-and-more"} target="_blank" rel="noopener noreferrer">анонс в блоге Telegram</a>).</p>
      <p>Чтобы открыть рынок, выберите в своём профиле фильтр «Collectible». Так написано в <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>: этот фильтр открывает список подарков, которые пользователи продают за Stars.</p>
      <p>Несколько слов о названии. В официальных текстах это место называется «Gift Marketplace». В сообщении, которое разошлось по Telegram-каналам, его назвали «Telegram Market», но на официальных страницах такое название не встречается. Поэтому в статье мы пишем просто «рынок подарков».</p>
      <p>Рынок предназначен для коллекционных (NFT) подарков: вы попадаете на него через фильтр «Collectible». Чем обычный подарок отличается от коллекционного, разобрано в <Link href="/blog/telegram-nft-gift-nima">руководстве по NFT-подаркам</Link>.</p>
      <h2 id="qaysi-parametrlar-boyicha-qidirsa-boladi">По каким параметрам можно искать: модель, фон и символ</h2>
      <p>В анонсе Telegram говорится, что расширенные фильтры помогают найти подарок с конкретной моделью, фоном (backdrop) или символом (symbol). В FAQ указаны те же три параметра.</p>
      <CompareTable
        headers={["Параметр", "Что обычно означает", "Когда пригодится"]}
        rows={[
          ["Модель", "Внешний вид подарка", "Нужен экземпляр определённого вида"],
          ["Фон", "Цвет за подарком", "Ищете цвет под оформление профиля"],
          ["Символ", "Узор на фоне", "Нужен экземпляр с конкретным узором"],
          ["Сортировка", "Порядок по цене или номеру", "Нужен экземпляр подешевле или с маленьким номером"],
        ]}
      />
      <p>Заполнять все фильтры не обязательно. Согласно документации Telegram для разработчиков, если какой-то тип атрибута не выбран, показываются все его варианты (<a href={"https://core.telegram.org/method/payments.getResaleStarGifts"} target="_blank" rel="noopener noreferrer">payments.getResaleStarGifts</a>).</p>
      <p>Например, если выбрать только фон, модель и символ останутся пустыми. В результатах появятся все модели и символы с этим фоном. Практический пример с чёрным фоном — в <Link href="/blog/qora-fonli-nft-sovga-topish-olish">статье о NFT-подарках с чёрным фоном</Link>.</p>
      <p>В той же документации есть параметр, который оставляет только подарки, доступные для покупки за Stars. Как он выглядит в приложении и есть ли для него отдельная кнопка, в этой статье не проверялось.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="bir-nechta-kolleksiyani-birga-tanlash">Можно ли выбрать сразу несколько коллекций?</h2>
      <p>Здесь под «коллекцией» понимается тип подарка, то есть подарки одной серии. Не путайте это с группировкой подарков в профиле.</p>
      <Notice label={"Важно"}>О том, что можно выбрать несколько коллекций одновременно, говорилось в сообщении, разошедшемся по Telegram-каналам, но официальный источник это не подтвердил. Фильтр по модели, фону и символу при этом подтверждён официально.</Notice>
      <p>Проверить это можно самостоятельно:</p>
      <ul>
        <li>Обновите приложение в App Store или Google Play до последней версии.</li>
        <li>Откройте рынок подарков и перейдите к списку коллекций.</li>
        <li>Попробуйте отметить несколько серий.</li>
      </ul>
      <p>Если в списке не получается выбрать больше одной серии, применяйте фильтр по очереди внутри каждой коллекции. Например, сначала выберите чёрный фон в одной серии и запишите цены, затем повторите тот же фильтр в другой. Если серий две-три, вручную это делается быстро.</p>
      <h2 id="filtr-bilan-nft-sovgani-qanday">Как найти NFT-подарок через фильтр: пошагово</h2>
      <Steps>
        <Step title={"Обновите приложение"}>в старой версии фильтров может не быть.</Step>
        <Step title={"Выберите в профиле фильтр «Collectible»"}>откроется рынок подарков.</Step>
        <Step title={"Выберите коллекцию"}>нужную вам серию подарков.</Step>
        <Step title={"Отметьте модель, фон или символ"}>лишний параметр оставьте пустым, тогда будут видны все его варианты.</Step>
        <Step title={"Выберите сортировку"}>по цене или по номеру.</Step>
        <Step title={"Откройте карточку подарка"}>проверьте, что цена и атрибуты совпадают с вашим фильтром.</Step>
        <Step title={"Купите за Stars"}>подарки на рынке продаются за Stars.</Step>
      </Steps>
      <Notice label={"Важно"}>Точные названия кнопок в новом интерфейсе поиска официально не объявлялись. На вашем экране они могут называться немного иначе.</Notice>
      <h2 id="natijalarni-narx-yoki-raqam-boyicha">Зачем сортировать результаты по цене или номеру?</h2>
      <p>Согласно документации для разработчиков, результаты можно сортировать по возрастанию цены или номера подарка. Но вместе эти два варианта не работают: либо цена, либо номер.</p>
      <p>Сортировка по цене выводит в начало списка самые дешёвые экземпляры с выбранными атрибутами. Сортировка по номеру удобна тем, кто ищет экземпляры с маленьким номером.</p>
      <p>Если важно и то и другое, используйте их по очереди. Сначала отсортируйте по цене и отметьте экземпляры, которые укладываются в бюджет. Затем переключите сортировку на номер и посмотрите, у какого из них номер меньше.</p>
      <p>Два экземпляра с одинаковыми моделью и фоном могут стоить по-разному: цену назначает каждый продавец сам. Подробнее о том, как складывается цена, — в статье <Link href="/blog/telegram-gift-price">почему один и тот же подарок стоит по-разному</Link>.</p>
      <p>И ещё момент: цена на рынке — это цена, которую просит продавец. Из неё не следует, что подарок по ней продался. Если цена завышена, подарок может долго висеть на продаже.</p>
      <h2 id="filtr-hech-narsa-korsatmasa-nima">Что делать, если фильтр ничего не показывает?</h2>
      <p>Пустой список чаще всего означает, что фильтр слишком узкий. Если выбраны все три атрибута — модель, фон и символ, — экземпляра, у которого совпадают все три сразу, в продаже сейчас может просто не быть.</p>
      <ul>
        <li><b>Снимите один параметр</b> — например, сначала уберите символ. Невыбранный атрибут не ограничивает поиск, и список станет шире.</li>
        <li><b>Откройте другую серию</b> — нужного фона или символа может не быть именно в этой коллекции.</li>
        <li><b>Обновите список</b> — экземпляр, который вы видели, мог купить другой покупатель или продавец снял его кнопкой «Unlist».</li>
        <li><b>Проверьте версию приложения</b> — в старой версии меню фильтров может вообще не появиться.</li>
      </ul>
      <p>Если нужного экземпляра сейчас нет, загляните позже. Список на рынке постоянно меняется: продавцы выставляют подарки и снимают их с продажи.</p>
      <h2 id="topilgan-sovgani-sotib-olishdan-oldin">Что проверить перед покупкой найденного подарка?</h2>
      <p>Результат фильтра — ещё не повод сразу покупать. Перед оплатой проверьте:</p>
      <ul>
        <li><b>Совпадение атрибутов</b> — точно ли модель, фон и символ в карточке совпадают с выбранным фильтром.</li>
        <li><b>История и владельцы</b> — посмотрите, от кого к кому переходил подарок. Порядок проверки описан в статье <Link href="/blog/nft-sovga-tarixini-xariddan-oldin-tekshirish">как проверить историю NFT-подарка</Link>.</li>
        <li><b>Сравнение цен</b> — сравните с другими экземплярами в том же фильтре. Если один заметно дороже остальных, выясните почему.</li>
        <li><b>Место покупки</b> — покупайте только в окне рынка внутри Telegram. Если в чате предлагают «отдам дешевле, переведите на карту», остановитесь.</li>
        <li><b>Баланс Stars</b> — если Stars на балансе меньше цены подарка, покупка не пройдёт.</li>
      </ul>
      <h2 id="stars-yoq-bolsa-sovgani-somda">Как купить подарок за сумы, если нет Stars?</h2>
      <p>На рынке подарок покупается за Stars, поэтому сначала они должны появиться на балансе. В Узбекистане для этого есть два пути.</p>
      <CompareTable
        headers={["Путь", "Что делаете", "Оплата"]}
        rows={[
          ["Купить Stars и выбрать подарок на рынке самому", <span key="r0c1">В <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> указываете свой @username и получаете Stars, затем находите подарок на рынке через фильтры</span>, `1 Stars: переводом на карту UzCard/HUMO или с баланса бота ${som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet ${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}; минимум 50 Stars`],
          ["Купить готовый NFT-подарок в боте", "Выбираете нужный подарок в NFT Market внутри бота", "В сумах, цена указана в боте"],
        ]}
      />
      <p>В первом случае сначала находите подарок на рынке и записываете его цену в Stars. Затем вычитаете из неё то, что уже есть на балансе, и заказываете недостающее. Все фильтры рынка остаются в вашем распоряжении. Во втором случае подарок покупается без Stars, сразу за сумы. Как устроен NFT Market, рассказано в <Link href="/blog/starspaymee-nft-market">отдельной статье</Link>.</p>
      <p>В обоих случаях нужен только @username. Пароль, SMS-код или доступ к аккаунту не запрашиваются. Заказ обычно доставляется автоматически за несколько секунд. Цены также есть на страницах <Link href="/stars">/stars</Link> и <Link href="/gifts">/gifts</Link>.</p>
      <p>StarsPaymee — независимый от Telegram сервис. Он не покупает у пользователей Stars и подарки. Если есть вопросы, пишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="oz-sovgangizni-bozorga-qoysangiz-xaridor">Как покупатель найдёт ваш подарок, если вы выставите его на рынок?</h2>
      <p>Согласно <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">документации Telegram API</a>, принадлежащий вам коллекционный подарок можно выставить на продажу на рынке. В FAQ порядок такой:</p>
      <Steps>
        <Step title={"Откройте подарок в профиле"}>выберите коллекционный подарок, который хотите продать.</Step>
        <Step title={"Нажмите «Sell»"}>откроется окно продажи.</Step>
        <Step title={"Укажите цену в Stars"}>после этого на подарке появится метка «Sale».</Step>
        <Step title={"При необходимости отмените продажу"}>для этого есть кнопка «Unlist».</Step>
      </Steps>
      <p>Покупатель находит ваш подарок по модели, фону или символу. Значит, он увидит ваш экземпляр рядом с другими экземплярами с теми же атрибутами. Перед тем как назначить цену, включите тот же фильтр сами и отсортируйте по цене. Так вы увидите, сколько просят за похожие экземпляры.</p>
      <p>Подробнее о ценах и рисках: <Link href="/blog/telegram-gift-sotish">как продать подарок Telegram</Link>.</p>
      <h2 id="yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi">Действительно ли вышли остальные новинки обновления?</h2>
      <p>В сообщении, которое разошлось по Telegram-каналам, кроме поиска упоминались ещё три новинки: лента новостей с персональными рекомендациями, стейкинг в Gram Wallet и открытие файлов Apple Wallet (.pkpass).</p>
      <Notice label={"Важно"}>На день проверки (2 декабря 2026 года) официального анонса ни по одному из этих пунктов не нашлось. В блоге Telegram такого поста нет, поэтому не считайте их подтверждёнными новостями.</Notice>
      <p>Проверяйте новости в <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">блоге Telegram</a> и смотрите изменения в приложении сами.</p>
      <p>Осторожнее со ссылками, которые приходят под видом обновления. Боты с текстами вроде «зайдите на новый рынок», «подтвердите подарок» или «подключите кошелёк» часто принадлежат мошенникам. Рынок подарков находится внутри приложения Telegram, и сторонний бот для него не нужен.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace, Posting Several Stories at Once, Auto-Translate For Channels" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/payments.getResaleStarGifts", label: "payments.getResaleStarGifts" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Обновил Telegram, но фильтра на рынке подарков не вижу — что делать?", answer: "Проверьте в магазине приложений, что установлена действительно последняя версия. Затем снова зайдите на рынок через фильтр «Collectible» в профиле — кнопки на вашем экране могут называться немного иначе." },
  { question: "Можно ли искать подарок только по фону, не выбирая модель?", answer: "Да. Пустой параметр не сужает выдачу, поэтому появятся любые модели и символы с выбранным фоном." },
  { question: "Можно ли на рынке сортировать сразу по цене и по номеру?", answer: "Нет, одновременно работает только один вариант. Можно сначала отметить дешёвые экземпляры, а потом переключиться на сортировку по номеру." },
  { question: "Выбор нескольких коллекций одновременно работает на всех телефонах?", answer: "Сама эта возможность официально не подтверждена, поэтому сказать, на каких устройствах она есть, нельзя. Попробуйте отметить несколько серий в своём приложении." },
  { question: "Цены на рынке подарков показываются в сумах?", answer: "Нет, на рынке цена указана в Stars. Сколько это в сумах, зависит от того, каким способом оплаты вы покупали Stars; а в NFT Market бота цена готового подарка сразу указана в сумах." },
  { question: "Можно ли искать на рынке подарков с компьютера?", answer: "Десктопная версия в этой статье не проверялась. Откройте свой профиль в Telegram Desktop и посмотрите, есть ли там фильтр «Collectible»." },
  { question: "Можно ли потом перепродать NFT-подарок, купленный на рынке?", answer: "Да, если коллекционный подарок принадлежит вам, его можно выставить на рынок. Цену в Stars вы назначаете сами." },
  { question: "Как снять свой подарок с продажи?", answer: "Откройте подарок в профиле и нажмите «Unlist». После этого он пропадёт с рынка, а метка «Sale» исчезнет." },
  { question: "StarsPaymee выкупит мой NFT-подарок?", answer: "Нет, StarsPaymee не покупает у пользователей ни подарки, ни Stars. Для продажи пользуйтесь собственным рынком подарков Telegram." },
  { question: "Можно ли подарить другу подарок, найденный на рынке?", answer: "Для передачи коллекционного подарка другому человеку есть отдельный порядок. Прежде чем начинать, внимательно прочитайте условия передачи в окне подтверждения, которое покажет Telegram." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>You can search the Telegram gift marketplace for collectible (NFT) gifts by model, backdrop and symbol. Telegram confirms this on its own pages. You open the marketplace with the “Collectible” filter in your profile, sort the results by price or number, and pay for the gift in Stars. Telegram hasn’t confirmed that you can select several collections at once.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#telegram-sovga-bozori-qayerda-ochiladi", label: "Where is the Telegram gift marketplace, and what is sold there?" },
          { href: "#qaysi-parametrlar-boyicha-qidirsa-boladi", label: "What can you filter by: model, backdrop and symbol" },
          { href: "#bir-nechta-kolleksiyani-birga-tanlash", label: "Can you select several collections at once?" },
          { href: "#filtr-bilan-nft-sovgani-qanday", label: "How to find an NFT gift with filters: step by step" },
          { href: "#natijalarni-narx-yoki-raqam-boyicha", label: "Why sort results by price or by number?" },
          { href: "#filtr-hech-narsa-korsatmasa-nima", label: "What if the filter shows nothing?" },
          { href: "#topilgan-sovgani-sotib-olishdan-oldin", label: "What to check before buying a gift you found" },
          { href: "#stars-yoq-bolsa-sovgani-somda", label: "No Stars? How to get a gift paying in UZS" },
          { href: "#oz-sovgangizni-bozorga-qoysangiz-xaridor", label: "If you list your own gift, how do buyers find it with filters?" },
          { href: "#yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi", label: "Did the other features in the update actually ship?" },
        ]}
      />
      <h2 id="telegram-sovga-bozori-qayerda-ochiladi">Where is the Telegram gift marketplace, and what is sold there?</h2>
      <p>The gift marketplace lists rare gifts that other users have put up for sale. According to Telegram’s announcement, you can use Stars to buy thousands of rare gifts from other users there (<a href={"https://telegram.org/blog/gift-marketplace-and-more"} target="_blank" rel="noopener noreferrer">announcement on the Telegram blog</a>).</p>
      <p>To open it, choose the “Collectible” filter in your profile. The <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> says this filter opens the list of gifts other users are selling for Stars.</p>
      <p>About the name: official texts call it the “Gift Marketplace”. A message shared in Telegram channels called it “Telegram Market”, but that name doesn’t appear on any official page. This article calls it the “gift marketplace”.</p>
      <p>The marketplace is only for collectible (NFT) gifts, and you get there through the “Collectible” filter. Our <Link href="/blog/telegram-nft-gift-nima">guide to NFT gifts</Link> explains how a regular gift differs from a collectible one.</p>
      <h2 id="qaysi-parametrlar-boyicha-qidirsa-boladi">What can you filter by: model, backdrop and symbol</h2>
      <p>Telegram’s announcement says the advanced filters let you find a gift with a specific model, backdrop or symbol. The FAQ lists the same three parameters.</p>
      <CompareTable
        headers={["Parameter", "What it usually means", "When it helps"]}
        rows={[
          ["Model", "The gift’s appearance", "You want a copy with a particular look"],
          ["Backdrop", "The colour behind the gift", "You’re looking for a colour that matches your profile"],
          ["Symbol", "The pattern on the backdrop", "You’re after a copy with a specific pattern"],
          ["Sorting", "Order by price or number", "You want a cheaper copy or a low-numbered one"],
        ]}
      />
      <p>You don’t have to fill in every filter. Telegram’s developer documentation says that if you don’t specify an attribute type, all variants of that type are shown (<a href={"https://core.telegram.org/method/payments.getResaleStarGifts"} target="_blank" rel="noopener noreferrer">payments.getResaleStarGifts</a>).</p>
      <p>For example, if you pick only a backdrop, model and symbol stay empty, so you see every model and symbol on that backdrop. For a worked example with black backdrops, see <Link href="/blog/qora-fonli-nft-sovga-topish-olish">our article on black-backdrop NFT gifts</Link>.</p>
      <p>The same document has a parameter that returns only gifts you can buy with Stars. We haven’t checked whether the app shows it as a separate toggle.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="bir-nechta-kolleksiyani-birga-tanlash">Can you select several collections at once?</h2>
      <p>Here, “collection” means a gift type: all the gifts in one series. Don’t confuse it with the feature that groups gifts on your profile.</p>
      <Notice label={"Important"}>A message shared in Telegram channels said you can select several collections at once. No official source confirms this. Filtering by model, backdrop and symbol is officially confirmed.</Notice>
      <p>You can test it yourself:</p>
      <ul>
        <li>Update the app to the latest version from the App Store or Google Play.</li>
        <li>Open the gift marketplace and go to the list of collections.</li>
        <li>Try ticking more than one series.</li>
      </ul>
      <p>If the list won’t let you pick more than one series, apply the filter in each collection separately. For example, pick a black backdrop in one series and write down the prices, then repeat the same filter in the next series. With two or three series, this doesn’t take long by hand.</p>
      <h2 id="filtr-bilan-nft-sovgani-qanday">How to find an NFT gift with filters: step by step</h2>
      <Steps>
        <Step title={"Update the app"}>older versions may not have the filters.</Step>
        <Step title={"Choose the “Collectible” filter in your profile"}>this opens the gift marketplace.</Step>
        <Step title={"Pick a collection"}>the gift series you want.</Step>
        <Step title={"Set a model, backdrop or symbol"}>leave any parameter you don’t care about empty so all its variants show up.</Step>
        <Step title={"Choose how to sort"}>by price or by number.</Step>
        <Step title={"Open the gift card"}>check that the price and attributes match your filter.</Step>
        <Step title={"Buy with Stars"}>gifts on the marketplace are sold for Stars.</Step>
      </Steps>
      <Notice label={"Important"}>Telegram hasn’t published the exact button names in the new search interface. On your screen they may be worded a little differently.</Notice>
      <h2 id="natijalarni-narx-yoki-raqam-boyicha">Why sort results by price or by number?</h2>
      <p>The developer documentation says results can be sorted in ascending order by price or by gift number. You can’t use both at once, though. It’s one or the other.</p>
      <p>Sorting by price puts the cheapest copies for your filter at the top. Sorting by number helps if you’re hunting for low-numbered copies.</p>
      <p>If you care about both, use them one after the other. First sort by price and note the copies that fit your budget. Then switch to sorting by number and see which of those copies has the lowest number.</p>
      <p>Two copies with the same model and backdrop can have different prices, because each seller sets their own. To learn more about how prices form, read <Link href="/blog/telegram-gift-price">why the same gift can have two different prices</Link>.</p>
      <p>Also, a marketplace price is only what the seller is asking. It doesn’t mean the gift has sold at that price. An overpriced gift can stay listed for a long time.</p>
      <h2 id="filtr-hech-narsa-korsatmasa-nima">What if the filter shows nothing?</h2>
      <p>An empty list usually means the filter is too narrow. If you set model, backdrop and symbol all at once, there may be no copy for sale right now that matches all three.</p>
      <ul>
        <li><b>Clear one parameter</b> — the symbol, for example. An attribute you leave empty doesn’t restrict anything, so the list gets longer.</li>
        <li><b>Try another series</b> — the backdrop or symbol you want may not exist in this collection.</li>
        <li><b>Refresh the list</b> — the copy you saw may have sold to another buyer, or the seller may have pulled it with “Unlist”.</li>
        <li><b>Check your app version</b> — an older version may not show the filter menu at all.</li>
      </ul>
      <p>If the copy you want isn’t on sale right now, check back later. The list keeps changing as sellers add and remove gifts.</p>
      <h2 id="topilgan-sovgani-sotib-olishdan-oldin">What to check before buying a gift you found</h2>
      <p>A filter result doesn’t mean you should buy that gift. Check these things before you pay:</p>
      <ul>
        <li><b>Matching attributes</b> — make sure the model, backdrop and symbol on the card are exactly what you filtered for.</li>
        <li><b>History and owners</b> — look at who the gift has passed between. Our guide to <Link href="/blog/nft-sovga-tarixini-xariddan-oldin-tekshirish">checking an NFT gift’s history</Link> shows how.</li>
        <li><b>Price comparison</b> — compare it with other copies under the same filter. If one copy costs far more than the rest, find out why.</li>
        <li><b>Where you buy</b> — buy only through the marketplace inside Telegram. If someone messages you offering a lower price for a card transfer, walk away.</li>
        <li><b>Stars balance</b> — if your balance is lower than the gift’s price, the purchase won’t go through.</li>
      </ul>
      <h2 id="stars-yoq-bolsa-sovgani-somda">No Stars? How to get a gift paying in UZS</h2>
      <p>Gifts on the marketplace are paid for in Stars, so you need Stars in your balance first. In Uzbekistan you have two options.</p>
      <CompareTable
        headers={["Option", "What you do", "Payment"]}
        rows={[
          ["Buy Stars and pick a gift on the marketplace yourself", <span key="r0c1">Enter your @username in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, buy Stars, then use the filters to find a gift on the marketplace</span>, `1 Star: ${som(STARS_PER_UNIT_UZS, "en")} by UzCard/HUMO card transfer or from your bot balance, ${som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet; minimum 50 Stars`],
          ["Buy a ready NFT gift in the bot", "Choose the gift you want in the bot’s NFT Market", "In UZS, price shown in the bot"],
        ]}
      />
      <p>With the first option, find the gift on the marketplace first and note its price in Stars. Subtract the Stars you already have, then order the difference. You still get every marketplace filter. With the second option, you skip Stars and pay for the gift directly in UZS. <Link href="/blog/starspaymee-nft-market">A separate article</Link> explains how the NFT Market works.</p>
      <p>Either way, all you need is your @username. You won’t be asked for a password, an SMS code or access to your account. Orders are usually delivered automatically within a few seconds. Prices are also listed on the <Link href="/stars">/stars</Link> and <Link href="/gifts">/gifts</Link> pages.</p>
      <p>StarsPaymee is an independent service, not part of Telegram. It doesn’t buy Stars or gifts from users. If you have questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="oz-sovgangizni-bozorga-qoysangiz-xaridor">If you list your own gift, how do buyers find it with filters?</h2>
      <p>According to <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Telegram’s API documentation</a>, you can list a collectible gift you own for sale on the marketplace. The FAQ describes the steps like this:</p>
      <Steps>
        <Step title={"Open the gift on your profile"}>pick the collectible you want to sell.</Step>
        <Step title={"Tap “Sell”"}>the sale screen opens.</Step>
        <Step title={"Set a price in Stars"}>the gift then gets a “Sale” label.</Step>
        <Step title={"Cancel the sale if needed"}>use the “Unlist” button.</Step>
      </Steps>
      <p>Buyers find your gift by model, backdrop or symbol, so they see your copy next to others with the same attributes. Before you set a price, turn on that same filter yourself and sort by price. That shows you what sellers are asking for other copies with those attributes.</p>
      <p>For more on pricing and the risks involved, see <Link href="/blog/telegram-gift-sotish">selling Telegram Gifts</Link>.</p>
      <h2 id="yangilanishdagi-boshqa-yangiliklar-haqiqatan-chiqdimi">Did the other features in the update actually ship?</h2>
      <p>Besides search, a message shared in Telegram channels named three more features: a personalised news feed, staking in Gram Wallet, and opening Apple Wallet files (.pkpass).</p>
      <Notice label={"Important"}>When we checked (2 December 2026), we found no official announcement for any of these. There’s no such post on the Telegram blog, so don’t treat them as confirmed features.</Notice>
      <p>Check news on the <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blog</a> and look for the changes in your own app.</p>
      <p>Be careful with links that use the update as bait. Bots that tell you to “enter the new marketplace”, “verify your gift” or “connect your wallet” often belong to scammers. The gift marketplace is inside the Telegram app, so you don’t need a third-party bot to open it.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace, Posting Several Stories at Once, Auto-Translate For Channels" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/payments.getResaleStarGifts", label: "payments.getResaleStarGifts" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I updated Telegram, but I can’t see the filters in the gift marketplace. What should I do?", answer: "Check in your app store that the app really is on the latest version. Then go back into the marketplace through the “Collectible” filter in your profile. The buttons on your screen may be worded a little differently." },
  { question: "Can I search for a gift by backdrop only, without choosing a model?", answer: "Yes. A parameter you leave empty doesn’t narrow the results, so you’ll see every model and symbol on the backdrop you chose." },
  { question: "Can I sort the marketplace by price and number at the same time?", answer: "No, only one works at a time. You can note the cheap copies first, then switch to sorting by number." },
  { question: "Does selecting several collections at once work on every phone?", answer: "The feature itself isn’t officially confirmed, so there’s no way to say which devices support it. Try ticking several series in your own app." },
  { question: "Are marketplace prices shown in UZS?", answer: "No, marketplace prices are in Stars. What you pay in UZS depends on how you bought your Stars. In the bot’s NFT Market, ready gifts are priced directly in UZS." },
  { question: "Can I search the gift marketplace in Telegram on my computer?", answer: "We didn’t test the desktop version for this article. Open your profile in Telegram Desktop and see whether the “Collectible” filter is there." },
  { question: "Can I resell an NFT gift I bought on the marketplace?", answer: "Yes. If you own the collectible, you can list it on the marketplace and set your own price in Stars." },
  { question: "How do I take my gift off sale?", answer: "Open the gift on your profile and tap “Unlist”. It’s removed from the marketplace and the “Sale” label disappears." },
  { question: "Will StarsPaymee buy my NFT gift?", answer: "No. StarsPaymee doesn’t buy gifts or Stars from users. To sell, use Telegram’s own gift marketplace." },
  { question: "Can I give a gift I found on the marketplace to a friend?", answer: "Collectible gifts have their own transfer process. Before you start, read the transfer terms Telegram shows in the confirmation window carefully." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["telegram sovga bozori qidiruv","telegram sovga filtr","nft sovga model fon belgi","telegram gift marketplace qidiruv","telegram yangilanishi sovga qidiruv","collectible sovga topish","telegram market sovgalar","поиск подарков telegram","фильтр подарков телеграм модель фон узор","маркет подарков telegram обновление","nft подарки телеграм поиск"],
  howToSteps: [
    { name: "Ilovani yangilang", text: "eski versiyada filtrlar bo‘lmasligi mumkin." },
    { name: "Profilda «Collectible» filtrini tanlang", text: "sovg‘a bozori ochiladi." },
    { name: "Kolleksiyani tanlang", text: "o‘zingizga kerakli sovg‘a seriyasini." },
    { name: "Model, fon yoki belgini belgilang", text: "keraksiz parametrni bo‘sh qoldiring, shunda uning barcha variantlari ko‘rinadi." },
    { name: "Saralashni tanlang", text: "narx yoki raqam bo‘yicha." },
    { name: "Sovg‘a kartasini oching", text: "narxi va atributlari filtringizga mosligini ko‘ring." },
    { name: "Stars bilan sotib oling", text: "bozordagi sovg‘alar Stars’da sotiladi." },
  ],
  locales: {
    uz: {
      title: "Telegram sovg‘a qidiruv filtri: model, fon va belgi bo‘yicha NFT topish",
      excerpt: "NFT sovg‘ani topish uchun profilda «Collectible» filtri bilan bozorni ochib, model, fon yoki belgini tanlaysiz. Maqolada saralash, xariddan oldingi tekshiruv va Stars’ni so‘mda olish yo‘li bor.",
      metaTitle: "Telegram sovg‘a qidiruv filtri",
      metaDescription: "NFT sovg‘ani topish uchun profilda «Collectible» filtri bilan bozorni ochib, model, fon yoki belgini tanlaysiz.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Фильтр подарков в Telegram: как найти NFT по модели, фону и символу",
      excerpt: "Чтобы найти NFT-подарок, откройте рынок через фильтр «Collectible» в профиле и выберите модель, фон или символ. В статье: сортировка, проверка перед покупкой и Stars за сумы.",
      metaTitle: "Фильтр подарков в Telegram",
      metaDescription: "Чтобы найти NFT-подарок, откройте рынок через фильтр «Collectible» в профиле и выберите модель, фон или символ.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Telegram Gift Search Filters: Find NFT Gifts by Model, Backdrop and Symbol",
      excerpt: "To find an NFT gift, open the marketplace with the “Collectible” filter in your profile and pick a model, backdrop or symbol. This guide covers sorting, checks before buying and getting Stars in UZS.",
      metaTitle: "Telegram Gift Search Filters",
      metaDescription: "To find an NFT gift, open the marketplace with the “Collectible” filter in your profile and pick a model, backdrop or symbol.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
