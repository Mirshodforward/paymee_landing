import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "sovgani-gram-yoki-stars-evaziga-sotish";

/**
 * Telegram sovg‘asini Gram yoki Stars evaziga sotish: qaysi biri foydaliroq?
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Kolleksion sovg'asi bor Telegram foydalanuvchisi uni Gram'ga yoki Stars'ga sotish foydaliroqligini bilmoqchi va «telegram sovga gram yoki stars evaziga sotish» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://core.telegram.org/api/config
 *   https://core.telegram.org/api/gifts
 *   https://telegram.org/tos/content-creator-rewards
 *   https://telegram.org/tos/gram
 *   https://telegram.org/faq
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Hamma uchun foydaliroq bo‘lgan bitta variant yo‘q. Tushumni TON tarmog‘ida saqlamoqchi yoki o‘tkazmoqchi bo‘lsangiz va hamyoningiz bo‘lsa, Gram qulayroq. Pulni yana Telegram ichida sovg‘a, obuna yoki reaksiyaga sarflasangiz, Stars mos keladi. Ikkala holatda ham sizga qoladigan ulushni Telegram serveri belgilaydi. Komissiya kamaygani haqidagi xabar esa rasman tasdiqlanmagan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#telegram-kanallarida-tarqalgan-xabarda-nima", label: "Telegram kanallarida tarqalgan xabarda nima deyilgan va qaysi qismi tasdiqlangan?" },
          { href: "#stars-va-gram-evaziga-sotganda", label: "Stars va Gram evaziga sotganda sotuvchiga qancha qoladi?" },
          { href: "#pul-qachon-ishlatishga-tayyor-boladi", label: "Pul qachon ishlatishga tayyor bo‘ladi: kutish muddati qanday?" },
          { href: "#qaysi-holatda-gram-qaysi-holatda", label: "Qaysi holatda Gram, qaysi holatda Stars foydaliroq?" },
          { href: "#sovgani-telegram-bozorida-sotuvga-qanday", label: "Sovg‘ani Telegram bozorida sotuvga qanday qo‘yiladi?" },
          { href: "#nega-sell-tugmasi-yoq-yoki", label: "Nega «Sell» tugmasi yo‘q yoki sotuv ochilmayapti?" },
          { href: "#gram-tushumini-olishdan-oldin-hamyonda", label: "Gram tushumini olishdan oldin hamyonda nimani tekshirish kerak?" },
          { href: "#sotmasdan-kolleksion-sovgani-somda-sotib", label: "Sotmasdan kolleksion sovg‘ani so‘mda sotib olish mumkinmi?" },
        ]}
      />
      <h2 id="telegram-kanallarida-tarqalgan-xabarda-nima">Telegram kanallarida tarqalgan xabarda nima deyilgan va qaysi qismi tasdiqlangan?</h2>
      <p>Yaqinda bir kanal postida Telegram bozorida sovg‘ani Gram evaziga sotish «osonroq va foydaliroq» bo‘layotgani yozildi. Postdagi asosiy da’volar: Gram’dagi sotuvlar uchun komissiya keskin kamayadi, tushum darhol Gram Wallet’ga ushlab turilmasdan tushadi, e’lonlar esa on-chain smart-kontraktlarga o‘tkaziladi. Har bir da’voni Telegram’ning rasmiy hujjatlari bilan solishtirdik.</p>
      <CompareTable
        headers={["Da’vo", "Rasmiy manbada nima bor", "Holat"]}
        rows={[
          ["Sovg‘ani Gram evaziga sotsa bo‘ladi", <span key="r0c1"><a href={"https://core.telegram.org/api/config"} target="_blank" rel="noopener noreferrer">Texnik hujjatda</a> Gram evaziga qayta sotish tushumi nanogram’da hisoblanadi, Gram uchun alohida minimal narx belgilangan</span>, "Tasdiqlangan"],
          ["Gram Wallet degan hamyon bor", <span key="r1c1"><a href={"https://telegram.org/tos/gram"} target="_blank" rel="noopener noreferrer">Gram Wallet shartlarida</a> u Telegram ilovalariga ulangan, ixtiyoriy va non-custodial hamyon deb yozilgan</span>, "Tasdiqlangan"],
          ["Tushum to‘g‘ridan-to‘g‘ri Gram Wallet’ga tushadi", "Rasmiy e’lon topilmadi", "Tasdiqlanmagan"],
          ["Tushum ushlab turilmaydi", "Sovg‘a savdosi uchun rasmiy qoida topilmadi", "Tasdiqlanmagan"],
          ["Gram’dagi sotuvlar uchun komissiya kamaydi", "Hujjatda ulush server koeffitsiyenti bilan beriladi, postdagi yangi foiz yozilmagan", "Tasdiqlanmagan"],
          ["E’lonlar smart-kontraktlarga o‘tkaziladi", "Rasmiy e’lon topilmadi", "Tasdiqlanmagan"],
        ]}
      />
      <p>Demak, Gram evaziga sotish imkoniyati hujjatda bor, ammo foiz va muddatlarni postdan olmang. Sizga qancha qolishini sotuv vaqtida ilovada tekshirib, keyin qaror qiling.</p>
      <h2 id="stars-va-gram-evaziga-sotganda">Stars va Gram evaziga sotganda sotuvchiga qancha qoladi?</h2>
      <p>Telegram komissiyani tayyor foiz bilan emas, koeffitsiyent bilan hisoblaydi. Koeffitsiyent «permille» ko‘rinishida beriladi, ya’ni 1 000 ga nisbatan olinadi.</p>
      <ul>
        <li><b>Stars evaziga sotsangiz</b>: narx × Stars koeffitsiyenti ÷ 1 000 Stars olasiz.</li>
        <li><b>Gram evaziga sotsangiz</b>: hisob xuddi shunday, faqat nanogram’da: narx × Gram koeffitsiyenti ÷ 1 000.</li>
      </ul>
      <p>Hujjatdagi namunada Stars koeffitsiyenti 800, ya’ni sotuvchiga 80 %. Gram koeffitsiyenti 900, ya’ni sotuvchiga 90 %. Shu namuna bo‘yicha 1 000 Stars’ga qo‘yilgan sovg‘adan sizga 800 Stars qoladi. 10 Gram’ga qo‘yilgan sovg‘adan esa 9 Gram olasiz. Lekin bu raqamlar faqat hujjatni tushuntirish uchun berilgan misol. Haqiqiy qiymatni server yuboradi va u o‘zgarishi mumkin, shuning uchun namunani joriy komissiya deb hisoblamang.</p>
      <CompareTable
        headers={["Mezon", "Stars", "Gram"]}
        rows={[
          ["Tushum valyutasi", "Telegram Stars", "Gram (hisob nanogram’da)"],
          ["Sotuvchi ulushi", "narx × Stars koeffitsiyenti ÷ 1 000", "narx × Gram koeffitsiyenti ÷ 1 000"],
          ["Hujjat namunasidagi koeffitsiyent", "800", "900"],
          ["Minimal narx", "Alohida belgilanadi, namunada 125 Stars", "Alohida belgilanadi, nanogram’da"],
          ["Tushum qayerga tushadi", "Telegram’dagi Stars balansiga", "Postga ko‘ra Gram Wallet’ga, rasman tasdiqlanmagan"],
          ["Tushumni yechishdagi kutish", "Sovg‘a savdosi uchun tasdiqlanmagan", "Sovg‘a savdosi uchun tasdiqlanmagan"],
        ]}
      />
      <p>Bir nozik joy bor: Gram ulushi foizda katta chiqsa ham, bu sizga avtomatik ravishda ko‘proq pul qoladi degani emas. Stars va Gram har xil birliklar, ular orasidagi kurs esa bu maqolada tasdiqlanmagan. Shuning uchun bir sovg‘a uchun ikki narx qo‘yganda, ikkalasini o‘zingiz ishlatadigan valyutaga keltirib solishtiring.</p>
      <p>Amaliy maslahat: sotuv oynasida sizga qoladigan summa ko‘rsatilsa, ikkala valyuta uchun o‘sha raqamlarni yonma-yon yozib qo‘ying. Postdagi foiz emas, aynan ilovadagi raqam sizning tushumingiz.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="pul-qachon-ishlatishga-tayyor-boladi">Pul qachon ishlatishga tayyor bo‘ladi: kutish muddati qanday?</h2>
      <p>Ko‘p uchraydigan chalkashlik shu yerda. Ko‘pincha «Stars 21 kun, Gram 2 kun kutadi» deb o‘ylashadi. <a href={"https://telegram.org/tos/content-creator-rewards"} target="_blank" rel="noopener noreferrer">Kontent yaratuvchilar shartlarida</a> haqiqatan ham shunday yozilgan: Stars mukofotlari uchun 21 kun kerak, Gram mukofotlari esa hisoblangandan 2 kun o‘tib yechishga tayyor bo‘ladi. Ammo bu qoida <b>kanal mukofotlariga</b> tegishli, sovg‘a savdosiga emas.</p>
      <Notice label={"Muhim"}>«21 kun» yoki «2 kun» raqamini sovg‘a savdosiga bog‘lab hisoblamang. Sovg‘a sotuvidan tushgan Stars yoki Gram uchun aniq kutish muddati bu maqolada tasdiqlanmagan.</Notice>
      <p>Stars tomonida bilish kerak bo‘lgan narsalar:</p>
      <ul>
        <li>Stars’ni Telegram ichida sovg‘a, obuna yoki reaksiyaga sarflash uchun ularni yechish shart emas. Tushumni shu yerda ishlatsangiz, kutish masalasi deyarli sezilmaydi.</li>
        <li>Kanal yoki bot balansidan Stars yechish uchun minimal miqdor talab qilinadi. Kontent yaratuvchilar mukofotlarini Fragment qayta ishlaydi, yechib olingan mukofot esa qaytarilmaydi.</li>
        <li>Kanal mukofotlari qachon yechilishi batafsil yozilgan: <Link href="/blog/telegram-stars-21-kunlik-kutish-muddati">Telegram Stars 21 kunlik kutish muddati</Link>.</li>
      </ul>
      <p>Gram tushumi «ushlab turishsiz» kelishini esa faqat post aytmoqda, rasmiy tasdiq yo‘q. Gram hamyonga tushgandan keyin ham o‘tkazmalarning tarmoq to‘lovi, tasdiqlash vaqti va limitlarini Telegram emas, blokcheynning o‘zi belgilaydi.</p>
      <h2 id="qaysi-holatda-gram-qaysi-holatda">Qaysi holatda Gram, qaysi holatda Stars foydaliroq?</h2>
      <p>Faqat komissiyaga qarab tanlash yetarli emas: pul bilan keyin nima qilishingiz ham hisobga olinadi. Quyidagi jadvalda tipik vaziyatlar berilgan.</p>
      <CompareTable
        headers={["Vaziyat", "Mos valyuta", "Sabab"]}
        rows={[
          ["Tushumni TON’da saqlamoqchi yoki boshqa hamyonga o‘tkazmoqchisiz", "Gram", "Pul blokcheynda bo‘ladi, lekin hamyon va tiklash iborasi uchun o‘zingiz javob berasiz"],
          ["Tushumni yana sovg‘a, kanal obunasi yoki reaksiyaga sarflaysiz", "Stars", "Pul Telegram ichida qoladi, almashtirish bosqichi kerak emas"],
          ["Kripto bilan tajribangiz yo‘q, hamyon ochishni xohlamaysiz", "Stars", "Tiklash iborasi va tarmoq to‘lovlari bilan shug‘ullanmaysiz"],
          ["Qimmat nusxa sotyapsiz, bir necha foiz katta summa bo‘ladi", "Ikkalasini solishtiring", "Ulush server koeffitsiyentiga bog‘liq, ilovada ikki raqamni taqqoslang"],
          ["Narxingiz bir valyutada minimaldan past chiqyapti", "Minimaldan yuqori bo‘lgan valyuta", "Stars va Gram uchun minimal narxlar alohida belgilanadi"],
        ]}
      />
      <p>Birinchi misol: sizda o‘rtacha narxdagi kolleksion sovg‘a bor va tushumga do‘stingizga boshqa sovg‘a olmoqchisiz. Bunda odatda Stars qulayroq, chunki pul balansga tushadi va Telegram ichida darhol ishlatiladi. Ikkinchi misol: siz TON hamyonini allaqachon ishlatasiz va tushumni o‘sha yerda saqlamoqchisiz. Bunda Gram mantiqliroq, ayniqsa sotuv oynasida Gram ulushi ko‘proq chiqsa.</p>
      <p>Qisqa taqqos uch savolga tayanadi:</p>
      <ul>
        <li><b>Komissiya.</b> Hujjat namunasida Gram ulushi Stars’nikidan katta, lekin joriy qiymatni server beradi. Postdagi pasaytirilgan foiz rasmiy manbada topilmadi.</li>
        <li><b>Kutish.</b> Sovg‘a savdosi uchun na Stars, na Gram bo‘yicha aniq muddat tasdiqlanmagan. «Darhol tushadi» degan gap hozircha faqat postda.</li>
        <li><b>Ishlatish.</b> Stars Telegram ichida darhol sarflanadi, Gram esa hamyon bilan ishlashni talab qiladi.</li>
      </ul>
      <p>Gram’ni so‘mga yoki Stars’ga almashtirish kursi va Fragment’dagi yechish komissiyasi bu maqolada tasdiqlanmagan. Shu sabab so‘mdagi aniq foydani hisoblab bermaymiz. Qarorni so‘mda qilmoqchi bo‘lsangiz, almashtirish xarajatini alohida tekshiring.</p>
      <h2 id="sovgani-telegram-bozorida-sotuvga-qanday">Sovg‘ani Telegram bozorida sotuvga qanday qo‘yiladi?</h2>
      <p>Telegram FAQ’ida sotish tartibi qisqa yozilgan, Gram narxi esa texnik hujjatda bor. Quyidagi qadamlar ikkalasini birlashtiradi.</p>
      <Steps>
        <Step title={"Sovg‘ani oching"}>profilingizdagi kolleksion sovg‘aga bosing.</Step>
        <Step title={"«Sell» tugmasini bosing"}><a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ’ida</a> narx Stars’da qo‘yilishi aytilgan. Texnik hujjatda Gram narxi ham bor, shuning uchun ilovangizda valyuta tanlovi chiqsa, keraklisini tanlang.</Step>
        <Step title={"Sizga qancha qolishini tekshiring"}>ulush serverdan keladigan koeffitsiyent bo‘yicha hisoblanadi.</Step>
        <Step title={"Minimal narxni hisobga oling"}>Stars va Gram uchun minimal narxlar alohida belgilanadi.</Step>
        <Step title={"E’lonni tasdiqlang"}>sovg‘ada «Sale» belgisi paydo bo‘ladi.</Step>
        <Step title={"Kerak bo‘lsa, bekor qiling"}>«Unlist» tugmasini bosing. <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Texnik hujjatga</a> ko‘ra, narxni 0 qilish ham sovg‘ani bozordan olib tashlaydi.</Step>
      </Steps>
      <p>Qaysi sovg‘a sotiladi va narx qanday belgilanadi, batafsil qo‘llanma: <Link href="/blog/telegram-gift-sotish">Telegram Gifts sotish</Link>.</p>
      <h2 id="nega-sell-tugmasi-yoq-yoki">Nega «Sell» tugmasi yo‘q yoki sotuv ochilmayapti?</h2>
      <p>Sotuv ishlamasa, quyidagi sabablardan birini tekshiring:</p>
      <ul>
        <li><b>Sovg‘a kolleksion emas.</b> FAQ sotish tartibini kolleksion sovg‘a uchun tasvirlaydi. Oddiy sovg‘ada tugma ko‘rinmasa, sabab shu bo‘lishi mumkin.</li>
        <li><b>Sana cheklovi bor.</b> Ba’zi sovg‘alarni faqat belgilangan sanadan keyin sotuvga qo‘yish mumkin.</li>
        <li><b>Blokcheynga eksport ham kutadi.</b> Sovg‘ani TON’ga chiqarish uchun ham alohida sana cheklovi bo‘lishi mumkin.</li>
        <li><b>Narx minimaldan past.</b> Tanlangan valyuta uchun minimal narxni tekshiring.</li>
        <li><b>Ilova eski.</b> Yangi bozor funksiyalari eski versiyada ko‘rinmasligi mumkin, Telegram’ni yangilab ko‘ring.</li>
      </ul>
      <p>E’lon qo‘yildi-yu, xaridor chiqmayaptimi? Bu boshqa masala: <Link href="/blog/nft-gift-xarid-taklifi-kelmayapti">NFT gift’ga xarid taklifi kelmayapti</Link>.</p>
      <h2 id="gram-tushumini-olishdan-oldin-hamyonda">Gram tushumini olishdan oldin hamyonda nimani tekshirish kerak?</h2>
      <p>Gram’ni tanlasangiz, mas’uliyatning bir qismi sizga o‘tadi. Sotuvga qo‘yishdan oldin quyidagilarni tekshiring:</p>
      <ul>
        <li><b>Tiklash iborasi saqlanganmi.</b> Gram Wallet non-custodial: shaxsiy kalitlar va tiklash iborasi sizning qurilmangizda yaratiladi va saqlanadi. Ibora yo‘qolsa, pulni hech kim tiklab bera olmaydi.</li>
        <li><b>Iborani hech kimga bermaysiz.</b> O‘zini «support» deb tanishtirgan odamga ham bermang. Ibora so‘ragan odamga ishonmang.</li>
        <li><b>Tarmoq to‘lovini hisobga olasiz.</b> Gram’ni keyin o‘tkazganda to‘lov va tasdiqlash vaqtini blokcheyn belgilaydi.</li>
        <li><b>Sovg‘ani qayerda saqlashni bilasiz.</b> FAQ’ga ko‘ra, sovg‘ani TON blokcheyniga o‘tkazsangiz, Telegram akkaunti o‘chirilsa ham u sizda qoladi. Bunday NFT Fragment’da import qilinadi.</li>
      </ul>
      <p>Hamyonning Telegram ichida qanday ishlashi haqida: <Link href="/blog/telegram-money-bolimi-gram-wallet">Telegram’dagi Gram Wallet</Link>. Gram qoldig‘ini yechish yo‘llari: <Link href="/blog/gram-earnings-qoldigi-tonnel-cash-out">Gram earnings qoldig‘ini yechish</Link>.</p>
      <h2 id="sotmasdan-kolleksion-sovgani-somda-sotib">Sotmasdan kolleksion sovg‘ani so‘mda sotib olish mumkinmi?</h2>
      <p>Avval aniq aytib o‘tamiz: StarsPaymee foydalanuvchilardan Stars va sovg‘alarni sotib olmaydi. Sovg‘angizni sotmoqchi bo‘lsangiz, buni Telegram bozori orqali qilasiz.</p>
      <p>Agar siz xaridor bo‘lsangiz va kolleksion sovg‘ani hamyonsiz, kriptosiz olmoqchi bo‘lsangiz, tayyor NFT sovg‘alar <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’dagi NFT Market’da so‘mda sotiladi. Batafsil: <Link href="/blog/starspaymee-nft-market">StarsPaymee NFT Market</Link> va <Link href="/gifts">sovg‘alar sahifasi</Link>. Telegram sotuvdan olib tashlagan limited sovg‘alarni botlar yubora olmaydi.</p>
      <p>Bozorda o‘zingiz sovg‘a olish uchun Stars kerak bo‘lsa, ularni ham so‘mda olasiz. Bitta Stars UzCard/HUMO kartaga o‘tkazma yoki bot balansidan {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")} turadi. Eng kam buyurtma — 50 Stars. Faqat @username kerak: parol va SMS kod so‘ralmaydi. Buyurtma odatda bir necha soniyada avtomatik yetkaziladi. Narxlar: <Link href="/stars">Stars sahifasi</Link>. StarsPaymee — mustaqil xizmat, Telegram’ning o‘z xizmati emas.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/api/config", label: "Client configuration" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/tos/content-creator-rewards", label: "Terms of Service for Content Creators" },
          { href: "https://telegram.org/tos/gram", label: "Terms of Service for Gram Wallet" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Telegram’da sovg‘a sotish komissiyasi rostdan kamaydimi?", answer: "Buni hozircha kanal postlarigina aytmoqda. Rasmiy hujjatlarda joriy foiz yozilmagan, ulush esa serverdan keladigan koeffitsiyent bilan hisoblanadi. Aniq tushumni sotish vaqtida ilovada tekshiring." },
  { question: "Gram evaziga sotilgan sovg‘a puli darhol tushadimi?", answer: "Postda tushum ushlab turilmasdan hamyonga tushishi aytilgan, ammo rasmiy manba buni tasdiqlamagan. Pul hamyonga tushgach, o‘tkazmalar tezligi va to‘lovini blokcheyn belgilaydi." },
  { question: "Stars evaziga sotilgan sovg‘a tushumini 21 kun kutish kerakmi?", answer: "Rasmiy shartlardagi 21 kun kanal mukofotlariga tegishli, sovg‘a savdosi uchun aniq muddat tasdiqlanmagan. Stars’ni Telegram ichida sarflash uchun yechish umuman kerak emas." },
  { question: "Sovg‘ani Gram’ga sotish uchun Gram Wallet ochish shartmi?", answer: "Gram Wallet ixtiyoriy hamyon. Gram tushumi qayerga tushishi esa rasman tasdiqlanmagan, buni sotuv vaqtida ilovada ko‘ring. Hamyon bilan shug‘ullanishni xohlamasangiz, Stars’da sotish oddiyroq." },
  { question: "Sovg‘ani sotuvga qo‘yganimdan keyin bekor qilsam bo‘ladimi?", answer: "Ha, sovg‘ani ochib «Unlist» tugmasini bossangiz, u bozordan olinadi. Shundan keyin sovg‘adagi «Sale» belgisi ham ketishi kerak." },
  { question: "Nega sovg‘amni sotuvga qo‘yib bo‘lmayapti?", answer: "Sovg‘a kolleksion bo‘lmasligi, sotish uchun belgilangan sana hali kelmagan bo‘lishi yoki narx minimaldan past bo‘lishi mumkin. Ilovani yangilab, yana urinib ko‘ring." },
  { question: "Sovg‘ani Stars’ga sotgandan keyin Stars’ni so‘mga aylantirsa bo‘ladimi?", answer: "Telegram’da Stars yechish kontent yaratuvchilar mukofotlari uchun Fragment orqali ishlaydi. Sovg‘a sotuvi tushumiga bu yo‘l qanday qo‘llanishi va so‘mdagi kurs bu maqolada tasdiqlanmagan." },
  { question: "StarsPaymee mening sovg‘amni sotib oladimi?", answer: "Yo‘q, StarsPaymee foydalanuvchilardan sovg‘a ham, Stars ham sotib olmaydi. Botda faqat xarid qilinadi: Stars, Premium, sovg‘alar va NFT Market’dagi kolleksion sovg‘alar so‘mda sotiladi." },
  { question: "Minimal sotuv narxidan pastga sovg‘a qo‘ysa bo‘ladimi?", answer: "Yo‘q, qayta sotishda belgilanadigan minimal narx bor va Stars hamda Gram uchun u alohida. Hujjat namunasida Stars uchun 125 deb ko‘rsatilgan, haqiqiy qiymatni esa server beradi." },
  { question: "Gram Wallet tiklash iborasi yo‘qolsa, sovg‘a puli nima bo‘ladi?", answer: "Hamyon non-custodial, kalitlar faqat qurilmangizda turadi, shuning uchun iborasiz pulni hech kim tiklab bera olmaydi. Gram’da sotishdan oldin iborani ishonchli joyga yozib qo‘ying." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Одного варианта, который выгоднее для всех, нет. Если вы хотите хранить или переводить выручку в сети TON и у вас есть кошелёк, удобнее Gram. Если деньги снова пойдут на подарки, подписки или реакции внутри Telegram, подойдут Stars. В обоих случаях вашу долю определяет сервер Telegram, а точную сумму показывает окно продажи. Новость о снижении комиссии официально не подтверждена.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#telegram-kanallarida-tarqalgan-xabarda-nima", label: "Что говорится в новости из Telegram-каналов и что из этого подтверждено?" },
          { href: "#stars-va-gram-evaziga-sotganda", label: "Сколько остаётся продавцу при продаже за Stars и за Gram?" },
          { href: "#pul-qachon-ishlatishga-tayyor-boladi", label: "Когда деньги можно будет использовать: сколько ждать?" },
          { href: "#qaysi-holatda-gram-qaysi-holatda", label: "В каком случае выгоднее Gram, а в каком — Stars?" },
          { href: "#sovgani-telegram-bozorida-sotuvga-qanday", label: "Как выставить подарок на продажу на рынке Telegram?" },
          { href: "#nega-sell-tugmasi-yoq-yoki", label: "Почему нет кнопки «Sell» или продажа не открывается?" },
          { href: "#gram-tushumini-olishdan-oldin-hamyonda", label: "Что проверить в кошельке, прежде чем получать выручку в Gram?" },
          { href: "#sotmasdan-kolleksion-sovgani-somda-sotib", label: "Можно ли не продавать, а купить коллекционный подарок за сумы?" },
        ]}
      />
      <h2 id="telegram-kanallarida-tarqalgan-xabarda-nima">Что говорится в новости из Telegram-каналов и что из этого подтверждено?</h2>
      <p>Недавно в посте одного канала написали, что продавать подарки за Gram на рынке Telegram стало «проще и выгоднее». Основные утверждения поста: выручка поступает прямо в Gram Wallet без удержания, комиссия за продажи в Gram снижена, а объявления переводятся в ончейн-смарт-контракты. Мы сверили каждое утверждение с официальной документацией Telegram.</p>
      <CompareTable
        headers={["Утверждение", "Что есть в официальном источнике", "Статус"]}
        rows={[
          ["Подарок можно продать за Gram", <span key="r0c1">В <a href={"https://core.telegram.org/api/config"} target="_blank" rel="noopener noreferrer">технической документации</a> выручка от перепродажи за Gram считается в наннограммах, и для Gram задана отдельная минимальная цена</span>, "Подтверждено"],
          ["Есть кошелёк Gram Wallet", <span key="r1c1">В <a href={"https://telegram.org/tos/gram"} target="_blank" rel="noopener noreferrer">условиях Gram Wallet</a> он описан как необязательный некастодиальный кошелёк, подключённый к приложениям Telegram</span>, "Подтверждено"],
          ["Выручка поступает прямо в Gram Wallet", "Официального объявления не найдено", "Не подтверждено"],
          ["Выручка не удерживается", "Официального правила для продажи подарков не найдено", "Не подтверждено"],
          ["Комиссия за продажи в Gram снижена", "В документации доля задаётся серверным коэффициентом, текущий процент не указан", "Не подтверждено"],
          ["Объявления переводятся в смарт-контракты", "Официального объявления не найдено", "Не подтверждено"],
        ]}
      />
      <p>Итак, возможность продавать за Gram в документации есть, но проценты и сроки из поста брать не стоит. Сначала посмотрите в окне продажи, сколько останется вам, и только потом решайте.</p>
      <h2 id="stars-va-gram-evaziga-sotganda">Сколько остаётся продавцу при продаже за Stars и за Gram?</h2>
      <p>Telegram считает комиссию не готовым процентом, а коэффициентом. Коэффициент задаётся в «промилле», то есть относительно 1 000.</p>
      <ul>
        <li><b>При продаже за Stars</b> вы получаете: цена × коэффициент Stars ÷ 1 000 Stars.</li>
        <li><b>При продаже за Gram</b> расчёт такой же, только в наннограммах: цена × коэффициент Gram ÷ 1 000.</li>
      </ul>
      <p>В примере из документации коэффициент Stars равен 800, то есть продавцу достаётся 80 %. Коэффициент Gram — 900, продавцу 90 %. По этому примеру с подарка, выставленного за 1 000 Stars, у вас останется 800 Stars. С подарка за 10 Gram вы получите 9 Gram. Но эти цифры — лишь иллюстрация к документации. Реальное значение присылает сервер, и оно может меняться, поэтому не принимайте пример за действующую комиссию.</p>
      <CompareTable
        headers={["Критерий", "Stars", "Gram"]}
        rows={[
          ["Валюта выручки", "Telegram Stars", "Gram (расчёт в наннограммах)"],
          ["Доля продавца", "цена × коэффициент Stars ÷ 1 000", "цена × коэффициент Gram ÷ 1 000"],
          ["Коэффициент в примере из документации", "800", "900"],
          ["Минимальная цена", "Задаётся отдельно, в примере 125 Stars", "Задаётся отдельно, в наннограммах"],
          ["Куда поступает выручка", "На баланс Stars в Telegram", "По словам поста — в Gram Wallet, официально не подтверждено"],
          ["Ожидание перед выводом", "Для продажи подарков не подтверждено", "Для продажи подарков не подтверждено"],
        ]}
      />
      <p>Есть тонкий момент: даже если доля в Gram в процентах выше, это не значит, что вам автоматически останется больше денег. Stars и Gram — разные единицы, а курс между ними в этой статье не подтверждён. Поэтому, если сравниваете две цены за один подарок, переведите обе в ту валюту, которой пользуетесь сами.</p>
      <p>Практический совет: приложение показывает, сколько вы получите, ещё до продажи. Если доступны обе валюты, выпишите эти две суммы рядом. Ваша выручка — именно они, а не процент из поста.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="pul-qachon-ishlatishga-tayyor-boladi">Когда деньги можно будет использовать: сколько ждать?</h2>
      <p>Здесь чаще всего и возникает путаница. В интернете постоянно пишут: «Stars ждут 21 день, Gram — 2 дня». В <a href={"https://telegram.org/tos/content-creator-rewards"} target="_blank" rel="noopener noreferrer">условиях для авторов контента</a> действительно так и сказано: для вознаграждений в Stars нужен 21 день, а вознаграждения в Gram становятся доступны для вывода через 2 дня после начисления. Но это правило касается <b>вознаграждений каналов</b>, а не продажи подарков.</p>
      <Notice label={"Важно"}>Не привязывайте «21 день» или «2 дня» к продаже подарков. Точный срок ожидания для Stars или Gram, полученных от продажи подарка, в этой статье не подтверждён.</Notice>
      <p>Что нужно знать про Stars:</p>
      <ul>
        <li>Чтобы потратить Stars внутри Telegram на подарки, подписки или реакции, выводить их не нужно. Если тратите выручку здесь же, вопрос ожидания почти не ощущается.</li>
        <li>Для вывода Stars с баланса канала или бота требуется минимальная сумма. Вознаграждения авторов обрабатывает Fragment, а выведенное вознаграждение не возвращается.</li>
        <li>Когда выводятся вознаграждения каналов, подробно разобрано здесь: <Link href="/blog/telegram-stars-21-kunlik-kutish-muddati">21-дневный срок ожидания Telegram Stars</Link>.</li>
      </ul>
      <p>А то, что выручка в Gram приходит «без удержания», утверждает только пост, официального подтверждения нет. Даже когда Gram уже в кошельке, комиссию сети, время подтверждения и лимиты переводов определяет не Telegram, а сам блокчейн.</p>
      <h2 id="qaysi-holatda-gram-qaysi-holatda">В каком случае выгоднее Gram, а в каком — Stars?</h2>
      <p>Выбирать только по комиссии недостаточно: важно и то, что вы будете делать с деньгами дальше. В таблице — типичные ситуации.</p>
      <CompareTable
        headers={["Ситуация", "Подходящая валюта", "Почему"]}
        rows={[
          ["Хотите хранить выручку в TON или перевести в другой кошелёк", "Gram", "Деньги окажутся в блокчейне, но за кошелёк и фразу восстановления отвечаете вы сами"],
          ["Снова потратите выручку на подарки, подписку на канал или реакции", "Stars", "Деньги остаются внутри Telegram, обмен не нужен"],
          ["Опыта с криптовалютой нет, открывать кошелёк не хочется", "Stars", "Не придётся разбираться с фразой восстановления и комиссиями сети"],
          ["Продаёте дорогой экземпляр, и несколько процентов — это ощутимая сумма", "Сравните обе", "Доля зависит от серверного коэффициента, сравните две суммы в приложении"],
          ["В одной из валют цена получается ниже минимальной", "Та, где цена выше минимума", "Минимальные цены для Stars и Gram задаются отдельно"],
        ]}
      />
      <p>Первый пример: у вас коллекционный подарок средней цены, а на выручку вы хотите купить другой подарок другу. Тут обычно удобнее Stars: деньги приходят на баланс и сразу тратятся внутри Telegram. Второй пример: вы уже пользуетесь TON-кошельком и хотите хранить выручку там. Тогда логичнее Gram, особенно если в окне продажи доля в Gram выходит больше.</p>
      <p>Курс обмена Gram на сумы или Stars и комиссия за вывод на Fragment в этой статье не подтверждены. Поэтому точную выгоду в сумах мы не считаем. Если решаете в сумах, отдельно проверьте расходы на обмен.</p>
      <h2 id="sovgani-telegram-bozorida-sotuvga-qanday">Как выставить подарок на продажу на рынке Telegram?</h2>
      <p>В FAQ Telegram порядок продажи описан кратко, а цена в Gram есть в технической документации. Шаги ниже объединяют оба источника.</p>
      <Steps>
        <Step title={"Откройте подарок"}>нажмите на коллекционный подарок в своём профиле.</Step>
        <Step title={"Нажмите «Sell»"}>в <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ Telegram</a> сказано, что цена указывается в Stars. В технической документации есть и цена в Gram, поэтому, если приложение предлагает выбрать валюту, выберите нужную.</Step>
        <Step title={"Проверьте, сколько останется вам"}>доля считается по коэффициенту, который приходит с сервера.</Step>
        <Step title={"Учтите минимальную цену"}>для Stars и Gram минимальные цены задаются отдельно.</Step>
        <Step title={"Подтвердите объявление"}>на подарке появится метка «Sale».</Step>
        <Step title={"При необходимости отмените"}>нажмите «Unlist». Согласно <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">технической документации</a>, цена 0 тоже снимает подарок с рынка.</Step>
      </Steps>
      <p>Какие подарки можно продать и как назначить цену — в подробной инструкции: <Link href="/blog/telegram-gift-sotish">Как продать Telegram Gifts</Link>.</p>
      <h2 id="nega-sell-tugmasi-yoq-yoki">Почему нет кнопки «Sell» или продажа не открывается?</h2>
      <p>Если продажа не работает, проверьте возможные причины:</p>
      <ul>
        <li><b>Подарок не коллекционный.</b> FAQ описывает продажу именно коллекционных подарков. Если у обычного подарка кнопки нет, дело, скорее всего, в этом.</li>
        <li><b>Есть ограничение по дате.</b> Некоторые подарки можно выставить на продажу только начиная с определённой даты.</li>
        <li><b>Экспорт в блокчейн тоже может ждать.</b> Для вывода подарка в TON может действовать отдельное ограничение по дате.</li>
        <li><b>Цена ниже минимальной.</b> Проверьте минимальную цену для выбранной валюты.</li>
        <li><b>Устаревшее приложение.</b> Новые функции рынка могут не отображаться в старой версии — обновите Telegram.</li>
      </ul>
      <p>Объявление выставлено, но покупателя нет? Это отдельная тема: <Link href="/blog/nft-gift-xarid-taklifi-kelmayapti">На NFT-подарок не приходят предложения о покупке</Link>.</p>
      <h2 id="gram-tushumini-olishdan-oldin-hamyonda">Что проверить в кошельке, прежде чем получать выручку в Gram?</h2>
      <p>Выбирая Gram, вы берёте часть ответственности на себя. Перед тем как выставлять подарок, проверьте следующее:</p>
      <ul>
        <li><b>Сохранена ли фраза восстановления.</b> Gram Wallet некастодиальный: приватные ключи и фраза восстановления создаются и хранятся на вашем устройстве. Если фраза потеряна, восстановить деньги никто не сможет.</li>
        <li><b>Вы никому не сообщаете фразу.</b> Даже тому, кто представился «поддержкой». Тому, кто просит фразу, не доверяйте.</li>
        <li><b>Вы учитываете комиссию сети.</b> Когда будете переводить Gram дальше, комиссию и время подтверждения определит блокчейн.</li>
        <li><b>Вы знаете, где хранить подарок.</b> Согласно FAQ, если перенести подарок в блокчейн TON, он останется вашим даже после удаления аккаунта Telegram. Такой NFT импортируется на Fragment.</li>
      </ul>
      <p>Как кошелёк работает внутри Telegram: <Link href="/blog/telegram-money-bolimi-gram-wallet">Gram Wallet в Telegram</Link>. Способы вывести остаток в Gram: <Link href="/blog/gram-earnings-qoldigi-tonnel-cash-out">Как вывести остаток Gram earnings</Link>.</p>
      <h2 id="sotmasdan-kolleksion-sovgani-somda-sotib">Можно ли не продавать, а купить коллекционный подарок за сумы?</h2>
      <p>Сразу уточним: StarsPaymee не покупает у пользователей Stars и подарки. Если хотите продать свой подарок, делайте это через рынок Telegram.</p>
      <p>Если же вы покупатель и хотите получить коллекционный подарок без кошелька и криптовалюты, готовые NFT-подарки продаются за сумы в NFT Market бота <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Подробнее: <Link href="/blog/starspaymee-nft-market">NFT Market от StarsPaymee</Link> и <Link href="/gifts">страница подарков</Link>. Лимитированные подарки, снятые Telegram с продажи, боты отправить не могут.</p>
      <p>Если для покупки подарка на рынке вам нужны Stars, их тоже можно взять за сумы. Одна звезда стоит {som(STARS_PER_UNIT_UZS, "ru")} при переводе на карту UzCard/HUMO или оплате с баланса бота и {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")} через Click, Payme, Uzum или Paynet. Минимальный заказ — 50 Stars. Нужен только @username: пароль и SMS-код не запрашиваются. Заказ обычно доставляется автоматически за несколько секунд. Цены: <Link href="/stars">страница Stars</Link>. StarsPaymee — независимый сервис и не заявляет об официальном партнёрстве с Telegram.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/api/config", label: "Client configuration" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/tos/content-creator-rewards", label: "Terms of Service for Content Creators" },
          { href: "https://telegram.org/tos/gram", label: "Terms of Service for Gram Wallet" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Комиссия за продажу подарков в Telegram правда снизилась?", answer: "Пока об этом пишут только посты в каналах. В официальной документации текущий процент не указан, а доля считается по коэффициенту, который приходит с сервера. Сколько останется вам, покажет сумма в окне продажи." },
  { question: "Деньги за подарок, проданный за Gram, приходят сразу?", answer: "В посте сказано, что выручка поступает в кошелёк без удержания, но официальный источник этого не подтверждает. Когда деньги уже в кошельке, скорость и стоимость переводов определяет блокчейн." },
  { question: "Нужно ли ждать 21 день выручку от продажи подарка за Stars?", answer: "21 день из официальных условий относится к вознаграждениям каналов, точный срок для продажи подарков не подтверждён. А чтобы тратить Stars внутри Telegram, выводить их вообще не нужно." },
  { question: "Обязательно ли открывать Gram Wallet, чтобы продать подарок за Gram?", answer: "Gram Wallet — необязательный кошелёк. Куда именно поступает выручка в Gram, официально не подтверждено, это видно в окне продажи. Если разбираться с кошельком не хочется, проще продавать за Stars." },
  { question: "Можно ли отменить продажу после того, как подарок выставлен?", answer: "Да: откройте подарок и нажмите «Unlist», и он будет снят с рынка. Если метка «Sale» исчезла, объявление отменено." },
  { question: "Почему мой подарок не получается выставить на продажу?", answer: "Возможно, подарок не коллекционный, ещё не наступила дата, с которой его разрешено продавать, или цена ниже минимальной. Обновите приложение и попробуйте ещё раз." },
  { question: "Можно ли после продажи подарка за Stars обменять их на сумы?", answer: "Вывод Stars в Telegram работает через Fragment для вознаграждений авторов контента. Применяется ли этот путь к выручке от продажи подарков и какой будет курс в сумах, в этой статье не подтверждено." },
  { question: "StarsPaymee купит мой подарок?", answer: "Нет, StarsPaymee не покупает у пользователей ни подарки, ни Stars. В боте можно только покупать: Stars, Premium, подарки и коллекционные подарки из NFT Market за сумы." },
  { question: "Можно ли выставить подарок дешевле минимальной цены?", answer: "Нет, при перепродаже действует минимальная цена, и для Stars и Gram она своя. В примере из документации для Stars указано 125, а реальное значение задаёт сервер." },
  { question: "Что будет с деньгами за подарок, если потерять фразу восстановления Gram Wallet?", answer: "Кошелёк некастодиальный, ключи хранятся только на вашем устройстве, поэтому без фразы деньги никто не восстановит. Прежде чем продавать за Gram, запишите фразу и храните её в надёжном месте." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Neither option is better for everyone. Gram is the easier choice if you have a wallet and want to keep or move your earnings on the TON network. Stars is the better choice if you’ll spend the money inside Telegram on gifts, subscriptions or reactions. Either way, Telegram’s server sets your share, and the sale screen shows the exact figure. The claim that commissions went down hasn’t been officially confirmed.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#telegram-kanallarida-tarqalgan-xabarda-nima", label: "What did the viral post claim, and which parts are confirmed?" },
          { href: "#stars-va-gram-evaziga-sotganda", label: "How much does the seller keep when selling for Stars or Gram?" },
          { href: "#pul-qachon-ishlatishga-tayyor-boladi", label: "When is the money ready to use? How long is the wait?" },
          { href: "#qaysi-holatda-gram-qaysi-holatda", label: "When does Gram make more sense, and when does Stars?" },
          { href: "#sovgani-telegram-bozorida-sotuvga-qanday", label: "How do you list a gift for sale on Telegram’s marketplace?" },
          { href: "#nega-sell-tugmasi-yoq-yoki", label: "Why is there no “Sell” button, or why won’t the sale go through?" },
          { href: "#gram-tushumini-olishdan-oldin-hamyonda", label: "What should you check in your wallet before receiving Gram?" },
          { href: "#sotmasdan-kolleksion-sovgani-somda-sotib", label: "Can you buy a collectible gift in som without selling anything?" },
        ]}
      />
      <h2 id="telegram-kanallarida-tarqalgan-xabarda-nima">What did the viral post claim, and which parts are confirmed?</h2>
      <p>A post going around Telegram channels said that selling gifts for Gram on Telegram’s marketplace is becoming “easier and more profitable.” It made three main claims. First, earnings go straight to Gram Wallet with no holding period. Second, sales in Gram carry a lower commission. Third, listings are moving to on-chain smart contracts. We checked each claim against Telegram’s official documentation.</p>
      <CompareTable
        headers={["Claim", "What official sources say", "Status"]}
        rows={[
          ["Gifts can be sold for Gram", <span key="r0c1">The <a href={"https://core.telegram.org/api/config"} target="_blank" rel="noopener noreferrer">technical documentation</a> calculates Gram resale earnings in nanograms and sets a separate minimum price for Gram</span>, "Confirmed"],
          ["A wallet called Gram Wallet exists", <span key="r1c1">The <a href={"https://telegram.org/tos/gram"} target="_blank" rel="noopener noreferrer">Gram Wallet terms</a> describe it as an optional, non-custodial wallet connected with Telegram apps</span>, "Confirmed"],
          ["Earnings land directly in Gram Wallet", "No official announcement found", "Not confirmed"],
          ["Earnings aren’t held", "No official rule found for gift sales", "Not confirmed"],
          ["The commission on Gram sales went down", "The docs set the share with a server coefficient and don’t state a current percentage", "Not confirmed"],
          ["Listings are moving to smart contracts", "No official announcement found", "Not confirmed"],
        ]}
      />
      <p>So the documentation does allow selling for Gram, but don’t rely on the post for percentages or timelines. Check how much you’ll actually receive on the sale screen before you decide.</p>
      <h2 id="stars-va-gram-evaziga-sotganda">How much does the seller keep when selling for Stars or Gram?</h2>
      <p>Telegram doesn’t use a fixed percentage for the commission. It uses a coefficient expressed in “permille,” which means parts per 1 000.</p>
      <ul>
        <li><b>Selling for Stars</b>: you get price × Stars coefficient ÷ 1 000 Stars.</li>
        <li><b>Selling for Gram</b>: the formula is the same but in nanograms: price × Gram coefficient ÷ 1 000.</li>
      </ul>
      <p>In the documentation’s example, the Stars coefficient is 800, so the seller keeps 80%. The Gram coefficient is 900, so the seller keeps 90%. With those example values, a gift listed for 1 000 Stars leaves you 800 Stars, and a gift listed for 10 Gram leaves you 9 Gram. But these numbers are only there to explain the formula. The server sends the real value, and it can change, so don’t treat the example as the current commission.</p>
      <CompareTable
        headers={["Criterion", "Stars", "Gram"]}
        rows={[
          ["Currency you receive", "Telegram Stars", "Gram (calculated in nanograms)"],
          ["Seller’s share", "price × Stars coefficient ÷ 1 000", "price × Gram coefficient ÷ 1 000"],
          ["Coefficient in the docs example", "800", "900"],
          ["Minimum price", "Set separately, 125 Stars in the example", "Set separately, in nanograms"],
          ["Where earnings go", "Your Stars balance in Telegram", "Gram Wallet, according to the post (not officially confirmed)"],
          ["Waiting period before withdrawal", "Not confirmed for gift sales", "Not confirmed for gift sales"],
        ]}
      />
      <p>One catch: a bigger percentage on Gram doesn’t automatically put more money in your pocket. Stars and Gram are different units, and this article doesn’t confirm an exchange rate between them. If you’re comparing two prices for the same gift, convert both into the currency you actually use.</p>
      <p>Practical tip: the app shows what you’ll receive before you confirm the sale. If you see both currencies, write the two figures down side by side. Those numbers are your real earnings, not the percentage from the post.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="pul-qachon-ishlatishga-tayyor-boladi">When is the money ready to use? How long is the wait?</h2>
      <p>This is where people get confused most often. You’ll often read online that “Stars take 21 days, Gram takes 2 days.” The <a href={"https://telegram.org/tos/content-creator-rewards"} target="_blank" rel="noopener noreferrer">Terms of Service for Content Creators</a> do say this: Star rewards require 21 days, and Gram rewards become available for withdrawal 2 days after they’re accrued. But that rule covers <b>channel rewards</b>, not gift sales.</p>
      <Notice label={"Important"}>Don’t apply the “21 days” or “2 days” figures to gift sales. This article hasn’t confirmed an exact waiting period for Stars or Gram earned from selling a gift.</Notice>
      <p>What to know about Stars:</p>
      <ul>
        <li>You don’t need to withdraw Stars to spend them inside Telegram on gifts, subscriptions or reactions. If you use your earnings there, you’ll barely notice any wait.</li>
        <li>Withdrawing Stars from a channel or bot balance requires a minimum amount. Fragment processes content creator rewards, and withdrawn rewards can’t be reversed or refunded.</li>
        <li>For a full breakdown of when channel rewards can be withdrawn, see <Link href="/blog/telegram-stars-21-kunlik-kutish-muddati">the Telegram Stars 21-day waiting period</Link>.</li>
      </ul>
      <p>Only the post says Gram earnings arrive “with no holding period.” There’s no official confirmation. And once Gram is in your wallet, the blockchain, not Telegram, sets network fees, confirmation times and transfer limits.</p>
      <h2 id="qaysi-holatda-gram-qaysi-holatda">When does Gram make more sense, and when does Stars?</h2>
      <p>Looking only at the commission isn’t enough. You also need to think about what you’ll do with the money afterwards. Here are some typical situations.</p>
      <CompareTable
        headers={["Situation", "Better currency", "Why"]}
        rows={[
          ["You want to hold earnings in TON or send them to another wallet", "Gram", "The money sits on the blockchain, but you’re responsible for the wallet and recovery phrase"],
          ["You’ll spend earnings on more gifts, channel subscriptions or reactions", "Stars", "The money stays inside Telegram with no conversion step"],
          ["You have no crypto experience and don’t want to set up a wallet", "Stars", "No recovery phrase or network fees to deal with"],
          ["You’re selling an expensive item where a few percent is a lot of money", "Compare both", "The share depends on the server coefficient, so compare the two figures in the app"],
          ["Your price falls below the minimum in one currency", "Whichever currency it clears", "Stars and Gram have separate minimum prices"],
        ]}
      />
      <p>Example one: you own a mid-priced collectible gift and want to use the proceeds to buy a friend a different gift. Stars is usually easier here, because the money goes to your balance and you can spend it in Telegram right away. Example two: you already use a TON wallet and want to keep the proceeds there. Gram makes more sense, especially if the sale screen shows a bigger Gram share.</p>
      <p>This article doesn’t confirm the rate for converting Gram into som or Stars, or Fragment’s withdrawal fee. That’s why we can’t work out your exact profit in som. If that’s how you plan to decide, check the conversion costs separately.</p>
      <h2 id="sovgani-telegram-bozorida-sotuvga-qanday">How do you list a gift for sale on Telegram’s marketplace?</h2>
      <p>The Telegram FAQ explains the selling steps briefly, and Gram pricing is covered in the technical docs. The steps below combine both.</p>
      <Steps>
        <Step title={"Open the gift"}>tap the collectible gift on your profile.</Step>
        <Step title={"Tap “Sell”"}>the <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> says the price is set in Stars. The technical docs also mention Gram pricing, so if your app offers a choice of currency, pick the one you need.</Step>
        <Step title={"Check what you’ll receive"}>your share is calculated with the coefficient sent by the server.</Step>
        <Step title={"Mind the minimum price"}>Stars and Gram have separate minimum prices.</Step>
        <Step title={"Confirm the listing"}>the gift gets a “Sale” label.</Step>
        <Step title={"Cancel if needed"}>tap “Unlist.” According to the <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">technical docs</a>, setting the price to 0 also removes the gift from the marketplace.</Step>
      </Steps>
      <p>For a detailed guide on which gifts can be sold and how to price them, see <Link href="/blog/telegram-gift-sotish">selling Telegram Gifts</Link>.</p>
      <h2 id="nega-sell-tugmasi-yoq-yoki">Why is there no “Sell” button, or why won’t the sale go through?</h2>
      <p>If selling doesn’t work, check these possible causes:</p>
      <ul>
        <li><b>The gift isn’t a collectible.</b> The FAQ describes selling for collectible gifts. If you don’t see the button on a regular gift, that may be why.</li>
        <li><b>There’s a date restriction.</b> Some gifts can only be listed for sale from a specific date.</li>
        <li><b>Blockchain export has its own wait.</b> Moving a gift to TON may also have a separate date restriction.</li>
        <li><b>The price is below the minimum.</b> Check the minimum price for the currency you chose.</li>
        <li><b>Your app is outdated.</b> New marketplace features may not show up in older versions, so try updating Telegram.</li>
      </ul>
      <p>Listed the gift but no buyers? That’s a different problem: <Link href="/blog/nft-gift-xarid-taklifi-kelmayapti">no purchase offers for your NFT gift</Link>.</p>
      <h2 id="gram-tushumini-olishdan-oldin-hamyonda">What should you check in your wallet before receiving Gram?</h2>
      <p>If you choose Gram, part of the responsibility moves to you. Check these before you list:</p>
      <ul>
        <li><b>Your recovery phrase is saved.</b> Gram Wallet is non-custodial: your private keys and recovery phrase are generated and stored on your device. If you lose the phrase, nobody can recover the funds for you.</li>
        <li><b>You won’t share the phrase with anyone.</b> That includes someone claiming to be “support.” Don’t trust anyone who asks for it.</li>
        <li><b>You’ve accounted for network fees.</b> When you move Gram later, the blockchain sets the fee and confirmation time.</li>
        <li><b>You know where to keep the gift.</b> According to the FAQ, if you move a gift to the TON blockchain, it stays yours even if your Telegram account is deleted. That NFT can then be imported on Fragment.</li>
      </ul>
      <p>For how the wallet works inside Telegram, see <Link href="/blog/telegram-money-bolimi-gram-wallet">Gram Wallet in Telegram</Link>. For ways to withdraw a Gram balance, see <Link href="/blog/gram-earnings-qoldigi-tonnel-cash-out">cashing out Gram earnings</Link>.</p>
      <h2 id="sotmasdan-kolleksion-sovgani-somda-sotib">Can you buy a collectible gift in som without selling anything?</h2>
      <p>First, to be clear: StarsPaymee doesn’t buy Stars or gifts from users. If you want to sell your gift, you do that on Telegram’s marketplace.</p>
      <p>If you’re a buyer and want a collectible gift without a wallet or crypto, ready-made NFT gifts are sold for som in the NFT Market inside <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Details: <Link href="/blog/starspaymee-nft-market">StarsPaymee NFT Market</Link> and the <Link href="/gifts">gifts page</Link>. Bots can’t send limited gifts that Telegram has taken off sale.</p>
      <p>If you need Stars to buy a gift on the marketplace yourself, you can get them in som too. One Star costs {som(STARS_PER_UNIT_UZS, "en")} by UzCard/HUMO card transfer or from your bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. The minimum order is 50 Stars. You only need an @username, and nobody asks for your password or SMS code. Orders usually arrive automatically within a few seconds. Prices: <Link href="/stars">Stars page</Link>. StarsPaymee is an independent service and doesn’t claim any official partnership with Telegram.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/api/config", label: "Client configuration" },
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/tos/content-creator-rewards", label: "Terms of Service for Content Creators" },
          { href: "https://telegram.org/tos/gram", label: "Terms of Service for Gram Wallet" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Did Telegram really lower the commission on gift sales?", answer: "So far, only channel posts say so. Official documentation doesn’t give a current percentage, and the share is calculated using a coefficient sent by the server. The figure on the sale screen shows what you’ll actually receive." },
  { question: "Do I get paid right away when I sell a gift for Gram?", answer: "The post says earnings reach your wallet with no holding period, but no official source confirms it. Once the money is in your wallet, the blockchain sets transfer speed and fees." },
  { question: "Do I have to wait 21 days for Stars from a gift sale?", answer: "The 21 days in the official terms covers channel rewards, and no exact period is confirmed for gift sales. You don’t need to withdraw Stars at all to spend them inside Telegram." },
  { question: "Do I need to open a Gram Wallet to sell a gift for Gram?", answer: "Gram Wallet is optional. Where Gram earnings go isn’t officially confirmed, so check the sale screen. If you’d rather not deal with a wallet, selling for Stars is simpler." },
  { question: "Can I cancel a listing after putting my gift up for sale?", answer: "Yes. Open the gift and tap “Unlist” to take it off the marketplace. When the “Sale” label disappears, the listing is cancelled." },
  { question: "Why can’t I list my gift for sale?", answer: "Maybe the gift isn’t a collectible, its sale date hasn’t arrived yet, or your price is below the minimum. Update the app and try again." },
  { question: "Can I turn Stars from a gift sale into som?", answer: "In Telegram, Stars withdrawals for content creator rewards go through Fragment. This article doesn’t confirm whether that route applies to gift sale earnings, or what the som rate would be." },
  { question: "Will StarsPaymee buy my gift?", answer: "No. StarsPaymee doesn’t buy gifts or Stars from users. The bot only sells: Stars, Premium, gifts and collectible gifts from the NFT Market, all for som." },
  { question: "Can I list a gift below the minimum sale price?", answer: "No. Resales have a minimum price, and Stars and Gram each have their own. The docs example gives 125 for Stars, but the server sets the real value." },
  { question: "What happens to my gift money if I lose my Gram Wallet recovery phrase?", answer: "The wallet is non-custodial and the keys live only on your device, so nobody can recover the funds without the phrase. Write it down somewhere safe before you sell for Gram." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["telegram sovga gram evaziga sotish","telegram sovga stars evaziga sotish","telegram gift sotish komissiya","nft sovga gram yoki stars","telegram market sovga sotish","gram wallet sovga tushumi","продать подарок telegram за граммы","продать подарок телеграм за звезды","комиссия продажи подарков telegram","telegram gift resale gram","подарки telegram маркетплейс ton"],
  howToSteps: [
    { name: "Sovg‘ani oching", text: "profilingizdagi kolleksion sovg‘aga bosing." },
    { name: "«Sell» tugmasini bosing", text: "Telegram FAQ’ida narx Stars’da qo‘yilishi aytilgan. Texnik hujjatda Gram narxi ham bor, shuning uchun ilovangizda valyuta tanlovi chiqsa, keraklisini tanlang." },
    { name: "Sizga qancha qolishini tekshiring", text: "ulush serverdan keladigan koeffitsiyent bo‘yicha hisoblanadi." },
    { name: "Minimal narxni hisobga oling", text: "Stars va Gram uchun minimal narxlar alohida belgilanadi." },
    { name: "E’lonni tasdiqlang", text: "sovg‘ada «Sale» belgisi paydo bo‘ladi." },
    { name: "Kerak bo‘lsa, bekor qiling", text: "«Unlist» tugmasini bosing. Texnik hujjatga ko‘ra, narxni 0 qilish ham sovg‘ani bozordan olib tashlaydi." },
  ],
  locales: {
    uz: {
      title: "Telegram sovg‘asini Gram yoki Stars evaziga sotish: qaysi biri foydaliroq?",
      excerpt: "Tushumni TON hamyonida saqlasangiz, Gram qulayroq. Telegram ichida sarflasangiz, Stars qulayroq. Maqolada sotuvchi ulushining hisobi, kutish muddatlari va komissiya haqidagi xabarning tekshiruvi bor.",
      metaTitle: "Telegram sovg‘asini Gram yoki Stars evaziga sotish",
      metaDescription: "Tushumni TON hamyonida saqlasangiz, Gram qulayroq. Telegram ichida sarflasangiz, Stars qulayroq.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Продать подарок Telegram за Gram или Stars: что выгоднее?",
      excerpt: "Gram удобнее, если выручку нужно держать в TON-кошельке, Stars — если тратить её внутри Telegram. В статье есть расчёт доли продавца, сроки ожидания и проверка новости о снижении комиссии.",
      metaTitle: "Продать подарок Telegram за Gram или Stars: что выгоднее?",
      metaDescription: "Gram удобнее, если выручку нужно держать в TON-кошельке, Stars — если тратить её внутри Telegram.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Selling a Telegram Gift for Gram or Stars: Which Pays Off Better?",
      excerpt: "Gram suits you if you keep earnings in a TON wallet, and Stars suits you if you spend them inside Telegram. This guide covers the seller’s share, waiting periods and a fact-check of the lower-fee claim.",
      metaTitle: "Selling a Telegram Gift for Gram or Stars",
      metaDescription: "Gram suits you if you keep earnings in a TON wallet, and Stars suits you if you spend them inside Telegram.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
