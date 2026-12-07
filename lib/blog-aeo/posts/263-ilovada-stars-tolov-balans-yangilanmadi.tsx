import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "ilovada-stars-tolov-balans-yangilanmadi";

/**
 * Telegram ilovasida Stars sotib oldim, balans yangilanmadi: nima qilaman?
 *
 * Avtoblogyoz yasagan maqola (2026-12-07): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram ilovasida App Store yoki Google Play orqali Stars uchun to‘lagan, lekin balansi o‘zgarmagan foydalanuvchi «Telegram ilovasida Stars sotib oldim, balans yangilanmadi» deb qidiradi va nimani tekshirish hamda qayerga yozish kerakligini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-07):
 *   https://telegram.org/tos/stars
 *   https://telegram.org/faq
 *   https://core.telegram.org/api/stars
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Stars ko‘rinmasa, qaytadan to‘lashga shoshilmang. Avval xarid qaysi Telegram akkauntidan qilinganini, ilovadagi balansni va Stars tarixini tekshiring. Keyin App Store yoki Google Play’dagi kvitansiyani oching. Pul yechilgan, lekin Stars tushmagan bo‘lsa, to‘lovni qayta ishlagan do‘konga yozing. Ilova ichidagi xaridni Telegram o‘zi qayta ishlamaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#ilovada-olingan-starsni-aslida-kim", label: "Ilovada olingan Stars’ni aslida kim qayta ishlaydi?" },
          { href: "#stars-balansini-qayerdan-togri-tekshirasiz", label: "Stars balansini qayerdan to‘g‘ri tekshirasiz?" },
          { href: "#tolov-boshqa-akkauntga-ketmaganmi", label: "To‘lov boshqa akkauntga ketmaganmi?" },
          { href: "#stars-tranzaksiyalari-tarixida-xarid-bormi", label: "Stars tranzaksiyalari tarixida xarid bormi?" },
          { href: "#app-store-yoki-google-play", label: "App Store yoki Google Play kvitansiyasini qanday tekshirasiz?" },
          { href: "#muammoni-qayerga-yozish-kerak-dokon", label: "Muammoni qayerga yozish kerak: do‘kon, bot yoki xizmat?" },
          { href: "#murojaatga-nimalarni-yozasiz", label: "Murojaatga nimalarni yozasiz?" },
          { href: "#balans-yangilanmasa-qaysi-tartibda-harakat", label: "Balans yangilanmasa, qaysi tartibda harakat qilasiz?" },
          { href: "#pulni-qaytarishni-sorasangiz-stars-nima", label: "Pulni qaytarishni so‘rasangiz, Stars nima bo‘ladi?" },
          { href: "#keyingi-safar-starsni-somda-qanday", label: "Keyingi safar Stars’ni so‘mda qanday olasiz?" },
        ]}
      />
      <h2 id="ilovada-olingan-starsni-aslida-kim">Ilovada olingan Stars’ni aslida kim qayta ishlaydi?</h2>
      <p>Telegram’ning iOS va Android ilovalarida Stars ilova ichidagi xarid sifatida sotiladi. To‘lov App Store yoki Google Play’dagi odatiy to‘lov usulingiz bilan o‘tadi. Bu <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> sahifasida ham yozilgan.</p>
      <p>Asosiy qoida <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars shartlari</a>da yozilgan: bunday tranzaksiyalarni Telegram qayta ishlamaydi. Stars Apple yoki Google kabi uchinchi tomon orqali olinsa, hisob-kitob ham to‘g‘ridan-to‘g‘ri o‘sha tomon bilan bo‘ladi. Xarid bo‘yicha muammo va savollar ham to‘lovni qayta ishlagan tomonga yuboriladi.</p>
      <p>Amalda bu quyidagini anglatadi:</p>
      <ul>
        <li>pul qayerdan yechilgani do‘kondagi xaridlar tarixida ko‘rinadi;</li>
        <li>Stars tushgan-tushmagani Telegram’dagi Stars bo‘limida ko‘rinadi;</li>
        <li>ikkalasi bir-biriga mos kelmasa, masalani do‘kon hal qiladi.</li>
      </ul>
      <p>Balans qancha vaqtda yangilanishi kerakligini Telegram rasman e’lon qilmagan. Shuning uchun «besh daqiqa kuting» yoki «bir kunda tushadi» kabi va’dalarga ishonmang. Quyidagi tekshiruvlarni birin-ketin o‘tkazing.</p>
      <h2 id="stars-balansini-qayerdan-togri-tekshirasiz">Stars balansini qayerdan to‘g‘ri tekshirasiz?</h2>
      <p>Sotib olingan Stars akkauntingizdagi shaxsiy balansda saqlanadi. Bu balans telefon yoki ilovaga emas, Telegram akkauntiga bog‘langan. Uni Sozlamalardagi Stars bo‘limida ko‘rasiz.</p>
      <p>Texnik tomoni <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">API hujjati</a>da tushuntirilgan. Balans to‘ldirilganda server ilovaga balans o‘zgargani haqida xabar yuboradi. Ilova esa joriy balansni serverdan qayta so‘rab olishi mumkin. Ya’ni ekranda ilova oxirgi marta olgan raqam turadi. Internet uzilib qolsa yoki ilova fonda qotib qolsa, eski raqam ko‘rinib turishi mumkin.</p>
      <p>Shuning uchun avval oddiy narsalarni sinab ko‘ring:</p>
      <ul>
        <li>ilovani to‘liq yopib, qayta oching;</li>
        <li>Wi‑Fi’dan mobil internetga yoki aksincha o‘ting;</li>
        <li>Telegram’ni do‘kondan oxirgi versiyaga yangilang;</li>
        <li>o‘sha akkauntni boshqa qurilmada, masalan, kompyuterdagi Telegram’da ochib, balansni solishtiring.</li>
      </ul>
      <p>Bu rasmiy yo‘riqnoma emas, oddiy sinov. Lekin ekrandagi raqam eskirgan-eskirmaganini ko‘pincha shu bilan bilib olasiz. Balansni turli qurilmalarda ko‘rish haqida batafsil: <Link href="/blog/telegram-stars-balansini-tekshirish">Stars balansini tekshirish</Link>.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="tolov-boshqa-akkauntga-ketmaganmi">To‘lov boshqa akkauntga ketmaganmi?</h2>
      <p>Stars to‘lov qilingan Telegram akkauntiga tushadi. Ko‘pincha quyidagi holatlarda chalkashlik bo‘ladi:</p>
      <ul>
        <li><b>Bir nechta akkaunt.</b> Ilovaga ikki-uchta akkaunt ulangan bo‘lsa, xarid paytida qaysi biri ochiq bo‘lganini eslang va har birida Stars bo‘limini oching.</li>
        <li><b>Do‘kon akkaunti boshqa.</b> Apple ID yoki Google akkaunti Telegram akkauntidan alohida narsa. Telefonga oila a’zosining do‘kon akkaunti ulangan bo‘lsa, chek o‘sha akkauntga borishi mumkin, Stars esa sizning Telegram’ingizga tushadi.</li>
        <li><b>Stars allaqachon sarflangan.</b> Kanal obunasi, star reaksiya yoki sovg‘a balansni kamaytirgan bo‘lishi mumkin. Balans o‘zgarmagandek ko‘rinsa ham, Stars tushib, keyin sarflangan bo‘lishi mumkin.</li>
        <li><b>Xarid oynasi chala yopilgan.</b> To‘lov oynasini tasdiqlamay yopgan bo‘lsangiz, xarid yakunlanmagan bo‘lishi mumkin. Pul yechilgan-yechilmaganini bank SMS’i yoki kvitansiyadan tekshiring.</li>
      </ul>
      <h2 id="stars-tranzaksiyalari-tarixida-xarid-bormi">Stars tranzaksiyalari tarixida xarid bormi?</h2>
      <p>Sozlamalardagi Stars bo‘limida tranzaksiyalar ro‘yxati bor: unda kirim ham, chiqim ham ko‘rinadi. <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars shartlari</a>ga ko‘ra, tranzaksiya ID’sini shu bo‘limdan olish mumkin. Ilova bu ro‘yxatni serverdan so‘rab oladi, shuning uchun u akkauntingizdagi tarixni ko‘rsatadi.</p>
      <p>Tarixni ochganingizda quyidagi uch holatdan biri chiqadi:</p>
      <ul>
        <li><b>Xarid bor, balans ham to‘g‘ri.</b> Muammo yo‘q. Ehtimol, keyin Stars sarflagansiz, chiqimlarni ko‘ring.</li>
        <li><b>Xarid bor, lekin balans boshqacha.</b> Xariddan keyingi chiqimlarni birma-bir tekshiring.</li>
        <li><b>Xarid umuman yo‘q.</b> Stars bu akkauntga tushmagan. Endi do‘kon kvitansiyasini tekshiring.</li>
      </ul>
      <p>Qaysi holat bo‘lmasin, tarix va balans ekranini skrinshot qilib saqlang. Murojaat yozganda ular kerak bo‘ladi.</p>
      <h2 id="app-store-yoki-google-play">App Store yoki Google Play kvitansiyasini qanday tekshirasiz?</h2>
      <p>Hisob-kitob do‘kon orqali o‘tgani uchun to‘lovning haqiqiy holati do‘kondagi xaridlar tarixida ko‘rinadi. Do‘kon akkauntingizga bog‘langan elektron pochtaga ham chek kelgan bo‘lishi mumkin.</p>
      <p>Kvitansiyada to‘rt narsaga qarang:</p>
      <CompareTable
        headers={["Nimani ko‘rasiz", "Nimani bildiradi"]}
        rows={[
          ["Sana va vaqt", "Bu siz eslagan xaridmi"],
          ["Summa", "Bank SMS’idagi yechilgan summaga mosmi"],
          ["Mahsulot nomi", "Telegram va Stars paketi ko‘rsatilganmi"],
          ["Holat", "Xarid yakunlanganmi yoki hali kutilyaptimi"],
        ]}
      />
      <p>Holat «kutilmoqda» bo‘lsa, demak do‘kon to‘lovni hali yakunlamagan. Bunday to‘lov qancha kutilishi haqida rasmiy ma’lumot topilmadi. Holat yakunlanguncha kuting, kvitansiyani saqlang va xaridni qaytadan qilmang.</p>
      <p>Holat yakunlangan, pul yechilgan, lekin Telegram tarixida xarid bo‘lmasa, do‘konga murojaat qilishga asos bor.</p>
      <p>Do‘kondagi Stars narxi nega so‘mdagi narxdan farq qilishi haqida: <Link href="/blog/telegram-stars-app-store-narx-farqi">App Store va so‘mdagi narx farqi</Link>.</p>
      <h2 id="muammoni-qayerga-yozish-kerak-dokon">Muammoni qayerga yozish kerak: do‘kon, bot yoki xizmat?</h2>
      <p>Qayerga murojaat qilish Stars’ni qanday olganingizga bog‘liq. Noto‘g‘ri joyga yozsangiz, faqat vaqt yo‘qotasiz.</p>
      <CompareTable
        headers={["Qanday sotib oldingiz", "Kimga yozasiz", "Nimani ilova qilasiz"]}
        rows={[
          ["Telegram ilovasida, App Store orqali", "Apple’ga, do‘kondagi xarid orqali", "Kvitansiya, Stars tarixi skrinshoti"],
          ["Telegram ilovasida, Google Play orqali", "Google Play’ga, do‘kondagi xarid orqali", "Kvitansiya, Stars tarixi skrinshoti"],
          ["Botda Stars bilan to‘ladingiz, lekin mahsulot kelmadi", "O‘sha botga /paysupport buyrug‘ini yuborasiz", "Tranzaksiya ID’si, xarid vaqti"],
          ["StarsPaymee botida so‘mda oldingiz", <span key="r3c1"><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a></span>, "Buyurtma ma’lumoti, to‘lov cheki"],
        ]}
      />
      <p>Botdagi xarid alohida holat. Stars shartlariga ko‘ra, bot /paysupport buyrug‘iga javob berib, to‘lov bo‘yicha yordam ko‘rsatishi kerak. Batafsil: <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Stars kelmasa nima qilish kerak</Link>.</p>
      <Notice label={"Muhim"}>Telegram’ning umumiy yordam xizmati yoki boshqa Telegram botlari do‘kon orqali qilingan xarid muammosini hal qilishi haqida rasmiy ko‘rsatma topilmadi. Shartlarda yo‘l aniq yozilgan: to‘lovni qayta ishlagan tomonga yozing.</Notice>
      <h2 id="murojaatga-nimalarni-yozasiz">Murojaatga nimalarni yozasiz?</h2>
      <p>Xat qisqa va aniq bo‘lsa, javob ham tezroq keladi. Do‘kon xodimi Telegram ichini ko‘rmaydi, shuning uchun dalillarni o‘zingiz bering.</p>
      <p>Murojaatga qo‘shing:</p>
      <ul>
        <li>xarid sanasi va taxminiy vaqti;</li>
        <li>kvitansiyadagi summa va mahsulot nomi;</li>
        <li>do‘kon chekidagi buyurtma raqami, agar u ko‘rsatilgan bo‘lsa;</li>
        <li>Telegram’dagi Stars tarixi skrinshoti — xarid yozuvi yo‘qligi ko‘rinib tursin;</li>
        <li>nimalarni tekshirganingiz: ilovani qayta ochganingiz, boshqa akkaunt va qurilmada ko‘rganingiz.</li>
      </ul>
      <p>Yubormang:</p>
      <ul>
        <li>Telegram’dan kelgan SMS yoki kirish kodini;</li>
        <li>Telegram yoki do‘kon akkaunti parolini;</li>
        <li>karta to‘liq raqami va CVV kodini.</li>
      </ul>
      <p>Namuna: «Telegram ilovasida Stars paketini sotib oldim, kartadan pul yechildi va xarid kvitansiyada yakunlangan. Telegram’dagi Stars tarixida bu xarid yo‘q, balans o‘zgarmagan. Kvitansiya va skrinshotlarni ilova qildim. Xaridni tekshirib berishingizni so‘rayman».</p>
      <h2 id="balans-yangilanmasa-qaysi-tartibda-harakat">Balans yangilanmasa, qaysi tartibda harakat qilasiz?</h2>
      <Steps>
        <Step title={"Akkauntni aniqlang"}>xarid paytida qaysi Telegram akkaunti ochiq bo‘lganini eslang va har birida Stars bo‘limini ko‘ring.</Step>
        <Step title={"Ilovani yangilang"}>ilovani to‘liq yopib oching, internetni almashtiring, balansni boshqa qurilmada ham tekshiring.</Step>
        <Step title={"Tarixni oching"}>Stars bo‘limidagi tranzaksiyalarni ko‘ring, kerakli ID va skrinshotni saqlang.</Step>
        <Step title={"Kvitansiyani toping"}>do‘kondagi xaridlar tarixi va pochtadagi chekdan sana, summa va holatni tekshiring.</Step>
        <Step title={"Holatni kuting"}>to‘lov hali kutilayotgan bo‘lsa, qaytadan to‘lamang, aks holda ikkita xarid bo‘lib qolishi mumkin.</Step>
        <Step title={"Do‘konga yozing"}>pul yechilgan, lekin Stars tushmagan bo‘lsa, kvitansiya va skrinshotlarni ilova qilib murojaat qiling.</Step>
        <Step title={"«Yordamchilar»ga ishonmang"}>izohlarda yoki shaxsiy xabarda «Stars’ni qaytarib beraman» deb SMS kod, parol yoki karta ma’lumotini so‘raganlarga javob bermang.</Step>
      </Steps>
      <p>Oxirgi qadamga alohida e’tibor bering. Stars muammosi haqida izoh qoldirgan odamga ko‘pincha soxta «support» yozadi. Bunday sxemalar haqida: <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">Stars va’da qiladigan aldovlar</Link>.</p>
      <h2 id="pulni-qaytarishni-sorasangiz-stars-nima">Pulni qaytarishni so‘rasangiz, Stars nima bo‘ladi?</h2>
      <p>Do‘konga murojaat qilishdan oldin ikki narsani bilib qo‘ying.</p>
      <p>Birinchidan, Telegram keraksiz yoki adashib qilingan Stars xaridi uchun pul qaytarmaydi. «Kerak emas ekan» degan sabab bilan Telegram’ga yozsangiz, natija bo‘lmaydi.</p>
      <p>Ikkinchidan, do‘kon ilova ichidagi xarid uchun pulni qaytarsa, Telegram Stars’ni balansingizdan vaqtincha ushlab qolishi yoki butunlay yechib olishi mumkin. Bu <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars shartlari</a>da yozilgan.</p>
      <Notice label={"Muhim"}>Stars aslida tushgan-u, siz uni ko‘rmagan bo‘lsangiz, pulni qaytarishni so‘ramang. Pul ham, Stars ham sizda qolmaydi: pul qaytsa, Stars balansdan yechib olinishi mumkin.</Notice>
      <p>Qaytarish qoidalari haqida batafsil: <Link href="/blog/telegram-stars-qaytarib-olish">Telegram Stars’ni qaytarib olish</Link>.</p>
      <h2 id="keyingi-safar-starsni-somda-qanday">Keyingi safar Stars’ni so‘mda qanday olasiz?</h2>
      <p>Do‘kon orqali qilingan xaridda muammo chiqsa, do‘kon, bank va Telegram o‘rtasida ancha ovora bo‘lasiz. Boshqa yo‘l ham bor: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali so‘mda olish. StarsPaymee — mustaqil xizmat, Telegram nomidan ish yuritmaydi.</p>
      <p>Bu yo‘lda:</p>
      <ul>
        <li>faqat @username kerak, parol, SMS kod yoki akkauntga kirish so‘ralmaydi;</li>
        <li>to‘lov so‘mda: Click, Payme, Uzum, Paynet, UzCard/HUMO kartaga o‘tkazma yoki bot balansi;</li>
        <li>xalqaro karta, kripto hamyon yoki VPN kerak emas;</li>
        <li>buyurtma odatda bir necha soniyada (taxminan 5 soniyada) avtomatik yetkaziladi.</li>
      </ul>
      <p>Narx to‘lov usuliga bog‘liq:</p>
      <CompareTable
        headers={["To‘lov usuli", "1 ta Stars narxi"]}
        rows={[
          ["UzCard/HUMO kartaga o‘tkazma yoki bot balansi", `${som(STARS_PER_UNIT_UZS, "uz")}`],
          ["Click, Payme, Uzum yoki Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}`],
        ]}
      />
      <p>Eng kam buyurtma — 50 Stars. Muammo chiqsa, buyurtma ma’lumotini <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>ga yuboring. Narxlar <Link href="/stars">Stars sahifasi</Link>da, to‘liq qo‘llanma esa <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">O‘zbekistonda Stars sotib olish</Link> maqolasida.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars (API docs)" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Google Play’da pul yechildi, lekin Stars yo‘q. Telegram support’ga yozsam bo‘ladimi?", answer: "Stars shartlariga ko‘ra, ilova ichidagi xarid bo‘yicha savollar to‘lovni qayta ishlagan tomonga, bu holatda Google Play’ga yuboriladi. Telegram’ning umumiy yordam xizmati bunday holatni hal qilishi rasman tasdiqlanmagan, shuning uchun murojaatni do‘kondan boshlang." },
  { question: "iPhone’da Stars sotib oldim, lekin balans 0 ko‘rsatyapti. Nima qilay?", answer: "Telegram’ni to‘liq yopib qayta oching va o‘sha akkauntdagi balansni kompyuterda tekshirib ko‘ring. Stars tarixida xarid bo‘lmasa, App Store xaridlar tarixidan chekni olib, Apple’ga yozing." },
  { question: "Stars boshqa akkauntimga tushib qolgan bo‘lishi mumkinmi?", answer: "Ilovaga bir nechta akkaunt ulangan bo‘lsa, bunday bo‘lishi mumkin. Har bir akkauntda Stars bo‘limini alohida ochib, tranzaksiyalar tarixini ko‘ring." },
  { question: "Kompyuterdagi Telegram’da balans eski ko‘rinyapti, telefonda esa yangi. Bu normalmi?", answer: "Balans akkauntga bog‘langan, ilovalar uni serverdan oladi, shuning uchun qurilmalardan biri hali yangilanmagan bo‘lishi mumkin. Eski raqamni ko‘rsatayotgan ilovani qayta ishga tushiring." },
  { question: "To‘lov «kutilmoqda» holatida turibdi. Yana bir marta to‘lasam bo‘ladimi?", answer: "Qaytadan to‘lamang: ikkinchi to‘lov alohida xarid hisoblanadi va pul ikki marta yechilishi mumkin. Holat yakunlanishini kuting va do‘kon chekini saqlab qo‘ying." },
  { question: "Stars tranzaksiya ID’sini qayerdan topaman?", answer: "ID Sozlamalardagi Stars bo‘limida, tranzaksiyalar ro‘yxatida turadi. Kerakli yozuvni oching va ID’ni nusxalang yoki skrinshot qiling." },
  { question: "Do‘kon pulimni qaytarsa, sotib olgan Stars’larim qoladimi?", answer: "Qoladi deb hisoblamang. Pul qaytarilsa, Telegram Stars’ni balansdan vaqtincha ushlab qolishi yoki butunlay yechib olishi mumkin." },
  { question: "Botda Stars bilan to‘ladim, lekin mahsulot kelmadi. Kimga yozaman?", answer: "O‘sha botga /paysupport buyrug‘ini yuboring va tranzaksiya ID’si bilan xarid vaqtini yozing. Bu yerda do‘konga yozish kerak emas, chunki Stars balansingizdan botga o‘tgan." },
  { question: "StarsPaymee orqali olgan Stars’im ko‘rinmasa nima qilaman?", answer: "Avval buyurtmada @username to‘g‘ri yozilganini tekshiring va ilovani qayta oching. Stars baribir ko‘rinmasa, buyurtma ma’lumoti va to‘lov chekini @StarsPaymeeSupport’ga yuboring." },
  { question: "Stars balansga qancha vaqtda tushadi?", answer: "Do‘kon orqali qilingan xarid uchun Telegram rasmiy muddat e’lon qilmagan. StarsPaymee buyurtmalari esa odatda bir necha soniyada avtomatik yetkaziladi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если Stars не появились, не платите второй раз. Сначала проверьте, с какого аккаунта Telegram вы покупали, а также баланс в приложении и историю Stars. Потом откройте чек в App Store или Google Play. Если деньги списаны, а Stars не пришли, пишите магазину, который провёл платёж: покупки внутри приложения Telegram сам не обрабатывает.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#ilovada-olingan-starsni-aslida-kim", label: "Кто на самом деле обрабатывает покупку Stars в приложении?" },
          { href: "#stars-balansini-qayerdan-togri-tekshirasiz", label: "Где правильно проверять баланс Stars?" },
          { href: "#tolov-boshqa-akkauntga-ketmaganmi", label: "Не ушёл ли платёж на другой аккаунт?" },
          { href: "#stars-tranzaksiyalari-tarixida-xarid-bormi", label: "Есть ли покупка в истории транзакций Stars?" },
          { href: "#app-store-yoki-google-play", label: "Как проверить чек App Store или Google Play?" },
          { href: "#muammoni-qayerga-yozish-kerak-dokon", label: "Куда писать о проблеме: в магазин, боту или сервису?" },
          { href: "#murojaatga-nimalarni-yozasiz", label: "Что написать в обращении?" },
          { href: "#balans-yangilanmasa-qaysi-tartibda-harakat", label: "Что делать по порядку, если баланс не обновился?" },
          { href: "#pulni-qaytarishni-sorasangiz-stars-nima", label: "Что будет со Stars, если попросить возврат денег?" },
          { href: "#keyingi-safar-starsni-somda-qanday", label: "Как в следующий раз купить Stars в сумах?" },
        ]}
      />
      <h2 id="ilovada-olingan-starsni-aslida-kim">Кто на самом деле обрабатывает покупку Stars в приложении?</h2>
      <p>В приложениях Telegram для iOS и Android Stars продаются как встроенная покупка. Вы платите обычным способом оплаты, который привязан к App Store или Google Play. Это написано и в <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">FAQ Telegram</a>.</p>
      <p>Главное правило есть в <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Условиях использования Telegram Stars</a>: Telegram такие транзакции не обрабатывает. Если Stars куплены через третью сторону, например Apple или Google, расчёты вы ведёте напрямую с ней. Вопросы и проблемы с покупкой тоже решает тот, кто обработал платёж.</p>
      <p>На практике это значит:</p>
      <ul>
        <li>откуда списаны деньги, видно в истории покупок магазина;</li>
        <li>пришли ли Stars, видно в разделе Stars в Telegram;</li>
        <li>если одно с другим не сходится, разбирается магазин.</li>
      </ul>
      <p>Telegram официально не сообщает, за какое время должен обновиться баланс. Поэтому не верьте обещаниям вроде «подождите пять минут» или «придёт за сутки». Лучше пройдите проверки ниже по порядку.</p>
      <h2 id="stars-balansini-qayerdan-togri-tekshirasiz">Где правильно проверять баланс Stars?</h2>
      <p>Купленные Stars лежат на личном балансе вашего аккаунта. Баланс привязан к аккаунту Telegram, а не к телефону или приложению. Его видно в разделе Stars в настройках.</p>
      <p>Как это устроено технически, описано в <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">документации API</a>. Когда баланс пополняется, сервер отправляет приложению уведомление об изменении. Ещё приложение может само запросить у сервера текущий баланс. На экране вы видите число, которое приложение получило последним. Если пропал интернет или приложение зависло в фоне, на экране может остаться старое значение.</p>
      <p>Поэтому сначала попробуйте простое:</p>
      <ul>
        <li>полностью закройте приложение и откройте снова;</li>
        <li>переключитесь с Wi‑Fi на мобильный интернет или обратно;</li>
        <li>обновите Telegram в магазине до последней версии;</li>
        <li>откройте тот же аккаунт на другом устройстве, например в Telegram на компьютере, и сравните баланс.</li>
      </ul>
      <p>Это не официальная инструкция, а обычная проверка. Но часто так можно понять, устарело ли число на экране. Как смотреть баланс на разных устройствах, читайте в статье <Link href="/blog/telegram-stars-balansini-tekshirish">Как проверить баланс Stars</Link>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="tolov-boshqa-akkauntga-ketmaganmi">Не ушёл ли платёж на другой аккаунт?</h2>
      <p>Stars приходят на тот аккаунт Telegram, с которого вы платили. Путаница обычно бывает в таких случаях:</p>
      <ul>
        <li><b>Несколько аккаунтов.</b> Если в приложении два-три аккаунта, вспомните, какой был открыт во время покупки, и откройте раздел Stars в каждом.</li>
        <li><b>Другой аккаунт магазина.</b> Apple ID или аккаунт Google — это не аккаунт Telegram. Если в телефоне аккаунт магазина члена семьи, чек может прийти ему, а Stars всё равно зачислятся в ваш Telegram.</li>
        <li><b>Stars уже потрачены.</b> Подписка на канал, звёздная реакция или подарок могли уменьшить баланс. Даже если кажется, что баланс не изменился, Stars могли прийти и сразу уйти.</li>
        <li><b>Окно оплаты закрыто раньше времени.</b> Если вы закрыли окно, не подтвердив оплату, покупка могла не завершиться. Списаны ли деньги, видно по SMS от банка или по чеку.</li>
      </ul>
      <h2 id="stars-tranzaksiyalari-tarixida-xarid-bormi">Есть ли покупка в истории транзакций Stars?</h2>
      <p>В разделе Stars в настройках есть список транзакций: там видны и пополнения, и списания. По <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Условиям использования Stars</a>, ID транзакции можно взять в этом разделе. Приложение загружает этот список с сервера, то есть показывает историю вашего аккаунта.</p>
      <p>В истории вы увидите один из трёх вариантов:</p>
      <ul>
        <li><b>Покупка есть, баланс верный.</b> Всё в порядке. Возможно, вы потом потратили Stars — посмотрите списания.</li>
        <li><b>Покупка есть, но баланс другой.</b> Проверьте по одному все списания после покупки.</li>
        <li><b>Покупки нет.</b> На этот аккаунт Stars не пришли. Теперь проверьте чек магазина.</li>
      </ul>
      <p>Что бы вы ни увидели, сделайте скриншоты истории и баланса. Они понадобятся для обращения.</p>
      <h2 id="app-store-yoki-google-play">Как проверить чек App Store или Google Play?</h2>
      <p>Оплата прошла через магазин, поэтому реальный статус платежа виден в истории покупок магазина. Чек мог прийти и на почту, привязанную к аккаунту магазина.</p>
      <p>В чеке посмотрите на четыре вещи:</p>
      <CompareTable
        headers={["Что смотреть", "О чём это говорит"]}
        rows={[
          ["Дата и время", "Та ли это покупка, которую вы помните"],
          ["Сумма", "Совпадает ли она с суммой в SMS от банка"],
          ["Название товара", "Указаны ли Telegram и пакет Stars"],
          ["Статус", "Завершена покупка или ещё ожидает обработки"],
        ]}
      />
      <p>Если статус «ожидает», магазин ещё не завершил платёж. Официальных данных о том, сколько может длиться такое ожидание, мы не нашли. Подождите, пока статус сменится, сохраните чек и не покупайте повторно.</p>
      <p>Если покупка завершена и деньги списаны, а в истории Telegram её нет, обращайтесь в магазин.</p>
      <p>Почему цена Stars в магазине отличается от цены в сумах, объясняем в статье <Link href="/blog/telegram-stars-app-store-narx-farqi">Разница цен: App Store и сумы</Link>.</p>
      <h2 id="muammoni-qayerga-yozish-kerak-dokon">Куда писать о проблеме: в магазин, боту или сервису?</h2>
      <p>Куда обращаться, зависит от того, где вы покупали Stars. Если написать не туда, вы просто потеряете время.</p>
      <CompareTable
        headers={["Как вы покупали", "Куда писать", "Что приложить"]}
        rows={[
          ["В приложении Telegram через App Store", "В Apple, через покупку в магазине", "Чек, скриншот истории Stars"],
          ["В приложении Telegram через Google Play", "В Google Play, через покупку в магазине", "Чек, скриншот истории Stars"],
          ["Оплатили Stars в боте, а товар не пришёл", "Отправьте этому боту команду /paysupport", "ID транзакции, время покупки"],
          ["Купили в сумах в боте StarsPaymee", <span key="r3c1"><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a></span>, "Данные заказа, чек об оплате"],
        ]}
      />
      <p>Покупка в боте — отдельный случай. По Условиям использования Stars бот должен отвечать на команду /paysupport и помогать с оплатой. Подробнее — в статье <Link href="/blog/telegram-stars-kelmadi-nima-qilish">Что делать, если Stars не пришли</Link>.</p>
      <Notice label={"Важно"}>Мы не нашли официальной инструкции, по которой общая поддержка Telegram или другие боты Telegram решают проблемы с покупками через магазин. В условиях путь указан прямо: пишите тому, кто обработал платёж.</Notice>
      <h2 id="murojaatga-nimalarni-yozasiz">Что написать в обращении?</h2>
      <p>Чем короче и конкретнее письмо, тем быстрее ответ. Сотрудник магазина не видит, что происходит у вас в Telegram, поэтому доказательства придётся дать самому.</p>
      <p>Добавьте в обращение:</p>
      <ul>
        <li>дату и примерное время покупки;</li>
        <li>сумму и название товара из чека;</li>
        <li>номер заказа из чека магазина, если он указан;</li>
        <li>скриншот истории Stars в Telegram, где видно, что покупки нет;</li>
        <li>что вы уже проверили: перезапускали приложение, смотрели другой аккаунт и другое устройство.</li>
      </ul>
      <p>Не отправляйте:</p>
      <ul>
        <li>SMS или код входа от Telegram;</li>
        <li>пароль от аккаунта Telegram или магазина;</li>
        <li>полный номер карты и CVV-код.</li>
      </ul>
      <p>Пример: «Купил пакет Stars в приложении Telegram. Деньги с карты списаны, в чеке покупка завершена. В истории Stars в Telegram этой покупки нет, баланс не изменился. Прикладываю чек и скриншоты. Прошу проверить покупку».</p>
      <h2 id="balans-yangilanmasa-qaysi-tartibda-harakat">Что делать по порядку, если баланс не обновился?</h2>
      <Steps>
        <Step title={"Найдите нужный аккаунт"}>вспомните, какой аккаунт Telegram был открыт во время покупки, и проверьте раздел Stars в каждом.</Step>
        <Step title={"Обновите приложение"}>полностью закройте и откройте его, смените интернет, проверьте баланс на другом устройстве.</Step>
        <Step title={"Откройте историю"}>посмотрите транзакции в разделе Stars, сохраните нужный ID и скриншот.</Step>
        <Step title={"Найдите чек"}>в истории покупок магазина и в письме на почте проверьте дату, сумму и статус.</Step>
        <Step title={"Дождитесь статуса"}>если платёж ещё ожидает обработки, не платите снова, иначе может получиться две покупки.</Step>
        <Step title={"Напишите в магазин"}>если деньги списаны, а Stars не пришли, обратитесь туда, приложив чек и скриншоты.</Step>
        <Step title={"Не верьте «помощникам»"}>не отвечайте тем, кто в комментариях или личных сообщениях обещает «вернуть Stars» и просит SMS-код, пароль или данные карты.</Step>
      </Steps>
      <p>Последний шаг особенно важен. Тем, кто оставил комментарий о проблеме со Stars, часто пишет фальшивая «поддержка». Об этих схемах читайте в статье <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">Обманы с обещанием Stars</Link>.</p>
      <h2 id="pulni-qaytarishni-sorasangiz-stars-nima">Что будет со Stars, если попросить возврат денег?</h2>
      <p>Прежде чем писать в магазин, учтите две вещи.</p>
      <p>Первое: Telegram не возвращает деньги за ненужные или случайные покупки Stars. Если написать в Telegram «оказалось, не нужно», ничего не изменится.</p>
      <p>Второе: если магазин вернёт деньги за встроенную покупку, Telegram может временно заморозить Stars на балансе или списать их полностью. Это прописано в <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Условиях использования Stars</a>.</p>
      <Notice label={"Важно"}>Если Stars на самом деле пришли, а вы их просто не заметили, не просите возврат. И деньги, и Stars у вас не останутся: после возврата Stars могут списать с баланса.</Notice>
      <p>Подробно о правилах возврата — в статье <Link href="/blog/telegram-stars-qaytarib-olish">Можно ли вернуть Telegram Stars</Link>.</p>
      <h2 id="keyingi-safar-starsni-somda-qanday">Как в следующий раз купить Stars в сумах?</h2>
      <p>Если с покупкой через магазин что-то пошло не так, придётся разбираться с магазином, банком и Telegram. Есть другой путь — покупать в сумах через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee — независимый сервис и не работает от имени Telegram.</p>
      <p>Как это работает:</p>
      <ul>
        <li>нужен только @username, пароль, SMS-код или вход в аккаунт не нужны;</li>
        <li>оплата в сумах: Click, Payme, Uzum, Paynet, перевод на карту UzCard/HUMO или баланс бота;</li>
        <li>не нужны ни международная карта, ни криптокошелёк, ни VPN;</li>
        <li>заказ обычно приходит автоматически за несколько секунд (примерно за 5 секунд).</li>
      </ul>
      <p>Цена зависит от способа оплаты:</p>
      <CompareTable
        headers={["Способ оплаты", "Цена 1 Stars"]}
        rows={[
          ["Перевод на карту UzCard/HUMO или баланс бота", `${som(STARS_PER_UNIT_UZS, "ru")}`],
          ["Click, Payme, Uzum или Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}`],
        ]}
      />
      <p>Минимальный заказ — 50 Stars. Если возникнет проблема, отправьте данные заказа в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Цены есть на <Link href="/stars">странице Stars</Link>, а подробная инструкция — в статье <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">Как купить Stars в Узбекистане</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars (API docs)" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "В Google Play деньги списали, а Stars нет. Можно написать в поддержку Telegram?", answer: "По Условиям использования Stars вопросы о встроенной покупке решает тот, кто обработал платёж, — в этом случае Google Play. Официально не подтверждено, что общая поддержка Telegram решает такие вопросы, поэтому начните с магазина." },
  { question: "Купил Stars на iPhone, а баланс показывает 0. Что делать?", answer: "Полностью закройте и снова откройте Telegram, проверьте баланс этого же аккаунта на компьютере. Если покупки нет в истории Stars, найдите чек в истории покупок App Store и напишите в Apple." },
  { question: "Могли Stars прийти на другой мой аккаунт?", answer: "Могли, если в приложении несколько аккаунтов. Откройте раздел Stars в каждом из них и проверьте историю транзакций." },
  { question: "На компьютере баланс старый, а на телефоне уже новый. Это нормально?", answer: "Баланс привязан к аккаунту, приложения берут его с сервера, так что одно из устройств могло ещё не обновиться. Перезапустите приложение, где видно старое число." },
  { question: "Платёж в статусе «ожидает». Можно оплатить ещё раз?", answer: "Лучше не надо: второй платёж — отдельная покупка, и деньги могут списать дважды. Дождитесь, пока статус сменится, и сохраните чек магазина." },
  { question: "Где найти ID транзакции Stars?", answer: "ID есть в списке транзакций в разделе Stars в настройках. Откройте нужную запись и скопируйте ID или сделайте скриншот." },
  { question: "Если магазин вернёт деньги, купленные Stars останутся у меня?", answer: "На это лучше не рассчитывать. После возврата денег Telegram может временно заморозить Stars на балансе или списать их полностью." },
  { question: "Оплатил Stars в боте, а товар не пришёл. Куда писать?", answer: "Отправьте этому боту команду /paysupport и укажите ID транзакции и время покупки. Магазин здесь ни при чём: Stars ушли с вашего баланса боту." },
  { question: "Что делать, если не вижу Stars, купленные через StarsPaymee?", answer: "Сначала проверьте, правильно ли указан @username в заказе, и перезапустите приложение. Если Stars так и не появились, отправьте данные заказа и чек об оплате в @StarsPaymeeSupport." },
  { question: "За какое время Stars приходят на баланс?", answer: "Для покупок через магазин Telegram официального срока не называет. Заказы в StarsPaymee обычно приходят автоматически за несколько секунд." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If your Stars don’t show up, don’t pay again yet. First, check which Telegram account made the purchase, then look at the in-app balance and your Stars history. Next, open the receipt in the App Store or Google Play. If you were charged but got no Stars, contact the store that handled the payment. Telegram doesn’t process in-app purchases itself.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#ilovada-olingan-starsni-aslida-kim", label: "Who actually handles Stars bought in the app?" },
          { href: "#stars-balansini-qayerdan-togri-tekshirasiz", label: "Where do you check your Stars balance properly?" },
          { href: "#tolov-boshqa-akkauntga-ketmaganmi", label: "Did the payment go to a different account?" },
          { href: "#stars-tranzaksiyalari-tarixida-xarid-bormi", label: "Does the purchase appear in your Stars transaction history?" },
          { href: "#app-store-yoki-google-play", label: "How do you check your App Store or Google Play receipt?" },
          { href: "#muammoni-qayerga-yozish-kerak-dokon", label: "Who should you contact: the store, the bot or the service?" },
          { href: "#murojaatga-nimalarni-yozasiz", label: "What should you put in your request?" },
          { href: "#balans-yangilanmasa-qaysi-tartibda-harakat", label: "What order should you do things in if your balance doesn’t update?" },
          { href: "#pulni-qaytarishni-sorasangiz-stars-nima", label: "What happens to your Stars if you ask for a refund?" },
          { href: "#keyingi-safar-starsni-somda-qanday", label: "How can you buy Stars in so’m next time?" },
        ]}
      />
      <h2 id="ilovada-olingan-starsni-aslida-kim">Who actually handles Stars bought in the app?</h2>
      <p>In Telegram’s iOS and Android apps, Stars are sold as in-app purchases. You pay with your usual App Store or Google Play payment method. The <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> says the same.</p>
      <p>The key rule is in the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars Terms of Service</a>: Telegram does not process these transactions. When you buy Stars through a third party such as Apple or Google, your billing relationship is directly with that company. Problems and questions about the purchase also go to whoever processed the payment.</p>
      <p>In practice, this means:</p>
      <ul>
        <li>the store’s purchase history shows where the money was taken from;</li>
        <li>the Stars section in Telegram shows whether the Stars arrived;</li>
        <li>if the two don’t match, it’s the store’s job to sort it out.</li>
      </ul>
      <p>Telegram hasn’t officially said how quickly the balance should update. So don’t trust promises like “wait five minutes” or “it’ll arrive within a day.” Work through the checks below one at a time.</p>
      <h2 id="stars-balansini-qayerdan-togri-tekshirasiz">Where do you check your Stars balance properly?</h2>
      <p>Stars you buy are kept in a personal balance on your account. That balance belongs to your Telegram account, not to your phone or the app. You’ll find it in the Stars section of Settings.</p>
      <p>The <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">API documentation</a> explains how this works. When your balance is topped up, the server tells the app that it changed, and the app can ask the server for the current balance again. So the number on your screen is whatever the app last received. If your connection dropped or the app froze in the background, you might still be seeing an old number.</p>
      <p>Start with the simple fixes:</p>
      <ul>
        <li>fully close the app and open it again;</li>
        <li>switch from Wi‑Fi to mobile data, or the other way round;</li>
        <li>update Telegram to the latest version from the store;</li>
        <li>open the same account on another device, such as Telegram on your computer, and compare balances.</li>
      </ul>
      <p>These aren’t official instructions, just basic tests. They’ll often tell you whether the number on screen is out of date. For more on checking your balance on different devices, see <Link href="/blog/telegram-stars-balansini-tekshirish">how to check your Stars balance</Link>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="tolov-boshqa-akkauntga-ketmaganmi">Did the payment go to a different account?</h2>
      <p>Stars go to the Telegram account that paid for them. Here’s where people most often get confused:</p>
      <ul>
        <li><b>More than one account.</b> If you have two or three accounts in the app, try to remember which one was open when you paid. Then open the Stars section in each of them.</li>
        <li><b>A different store account.</b> Your Apple ID or Google account is separate from your Telegram account. If a family member’s store account is signed in on the phone, the receipt may go to them while the Stars go to your Telegram.</li>
        <li><b>Stars already spent.</b> A channel subscription, a star reaction or a gift may have lowered the balance. It can look like nothing changed when the Stars actually arrived and were then spent.</li>
        <li><b>The payment sheet was closed too early.</b> If you closed the payment window before confirming, the purchase may not have gone through. Check your bank SMS or the receipt to see whether you were charged.</li>
      </ul>
      <h2 id="stars-tranzaksiyalari-tarixida-xarid-bormi">Does the purchase appear in your Stars transaction history?</h2>
      <p>The Stars section in Settings has a list of transactions showing money in and money out. According to the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars Terms of Service</a>, you can get a transaction ID from this section. The app loads this list from the server, so it reflects your account’s real history.</p>
      <p>When you open the history, you’ll see one of three things:</p>
      <ul>
        <li><b>The purchase is there and the balance is right.</b> All good. You may have spent some Stars afterwards, so check what went out.</li>
        <li><b>The purchase is there, but the balance looks off.</b> Go through each spend after the purchase.</li>
        <li><b>There’s no purchase at all.</b> The Stars never reached this account. Your next step is the store receipt.</li>
      </ul>
      <p>Whatever you find, take screenshots of the history and balance screens and keep them. You’ll need them if you have to contact anyone.</p>
      <h2 id="app-store-yoki-google-play">How do you check your App Store or Google Play receipt?</h2>
      <p>Because the store handled the payment, its purchase history shows the real status. You may also have a receipt in the email linked to your store account.</p>
      <p>Check four things on the receipt:</p>
      <CompareTable
        headers={["What you see", "What it tells you"]}
        rows={[
          ["Date and time", "Whether this is the purchase you remember"],
          ["Amount", "Whether it matches the charge in your bank SMS"],
          ["Product name", "Whether it shows Telegram and a Stars pack"],
          ["Status", "Whether the purchase is complete or still pending"],
        ]}
      />
      <p>If it says “pending,” the store hasn’t finished processing the payment. We couldn’t find any official word on how long a pending payment can take. Wait until it’s complete, keep the receipt and don’t buy again.</p>
      <p>If the status is complete and you were charged, but the purchase isn’t in your Telegram history, you have grounds to contact the store.</p>
      <p>To see why store prices for Stars can differ from prices in so’m, read <Link href="/blog/telegram-stars-app-store-narx-farqi">App Store prices vs prices in so’m</Link>.</p>
      <h2 id="muammoni-qayerga-yozish-kerak-dokon">Who should you contact: the store, the bot or the service?</h2>
      <p>Who to contact depends on how you got your Stars. Contacting the wrong place just wastes your time.</p>
      <CompareTable
        headers={["How you bought", "Who to contact", "What to include"]}
        rows={[
          ["In the Telegram app, via the App Store", "Apple, through the purchase in the store", "Receipt, screenshot of Stars history"],
          ["In the Telegram app, via Google Play", "Google Play, through the purchase in the store", "Receipt, screenshot of Stars history"],
          ["You paid a bot in Stars but didn’t get the product", "Send /paysupport to that bot", "Transaction ID, time of purchase"],
          ["You bought in so’m through the StarsPaymee bot", <span key="r3c1"><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a></span>, "Order details, payment receipt"],
        ]}
      />
      <p>Paying a bot is different. Under the Stars Terms of Service, a bot should provide payment support when you send it /paysupport. Find out more in <Link href="/blog/telegram-stars-kelmadi-nima-qilish">what to do if your Stars didn’t arrive</Link>.</p>
      <Notice label={"Important"}>We found no official guidance saying that Telegram’s general support or any other Telegram bot can fix a problem with a store purchase. The Terms are clear: contact whoever processed the payment.</Notice>
      <h2 id="murojaatga-nimalarni-yozasiz">What should you put in your request?</h2>
      <p>A short, clear message usually gets a faster reply. Store staff can’t see inside Telegram, so you need to give them the evidence.</p>
      <p>Include:</p>
      <ul>
        <li>the date and rough time of the purchase;</li>
        <li>the amount and product name from the receipt;</li>
        <li>the order number from the store receipt, if there is one;</li>
        <li>a screenshot of your Telegram Stars history showing that the purchase isn’t there;</li>
        <li>what you’ve already checked: reopening the app, looking at other accounts and devices.</li>
      </ul>
      <p>Never send:</p>
      <ul>
        <li>an SMS or login code from Telegram;</li>
        <li>your Telegram or store account password;</li>
        <li>your full card number or CVV.</li>
      </ul>
      <p>Example: “I bought a Stars pack in the Telegram app. My card was charged and the receipt shows the purchase as complete. The purchase isn’t in my Telegram Stars history and my balance hasn’t changed. I’ve attached the receipt and screenshots. Please look into this purchase.”</p>
      <h2 id="balans-yangilanmasa-qaysi-tartibda-harakat">What order should you do things in if your balance doesn’t update?</h2>
      <Steps>
        <Step title={"Identify the account"}>remember which Telegram account was open when you paid, and check the Stars section in each one.</Step>
        <Step title={"Refresh the app"}>fully close and reopen it, switch networks and check the balance on another device.</Step>
        <Step title={"Open the history"}>look through your Stars transactions and save the ID and a screenshot.</Step>
        <Step title={"Find the receipt"}>check the date, amount and status in your store purchase history and your email receipt.</Step>
        <Step title={"Wait out a pending status"}>if the payment is still pending, don’t pay again, or you could end up with two purchases.</Step>
        <Step title={"Contact the store"}>if you were charged but no Stars arrived, send a request with the receipt and screenshots attached.</Step>
        <Step title={"Ignore “helpers”"}>don’t reply to anyone in comments or DMs who offers to “get your Stars back” and asks for an SMS code, password or card details.</Step>
      </Steps>
      <p>Take the last step seriously. Post a comment about a Stars problem and fake “support” accounts will often message you. Find out more about these scams in <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">scams that promise Stars</Link>.</p>
      <h2 id="pulni-qaytarishni-sorasangiz-stars-nima">What happens to your Stars if you ask for a refund?</h2>
      <p>Know two things before you contact the store.</p>
      <p>First, Telegram doesn’t refund unwanted or accidental Stars purchases. Writing to Telegram because you “didn’t need them after all” won’t get you anywhere.</p>
      <p>Second, if the store refunds an in-app purchase, Telegram may temporarily withhold the Stars or permanently remove them from your balance. This is set out in the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Stars Terms of Service</a>.</p>
      <Notice label={"Important"}>If the Stars actually arrived and you just didn’t see them, don’t ask for a refund. You won’t get to keep both the money and the Stars: if the money comes back, the Stars may be removed from your balance.</Notice>
      <p>Read more about the refund rules in <Link href="/blog/telegram-stars-qaytarib-olish">getting a refund for Telegram Stars</Link>.</p>
      <h2 id="keyingi-safar-starsni-somda-qanday">How can you buy Stars in so’m next time?</h2>
      <p>When a store purchase goes wrong, you can end up going back and forth between the store, your bank and Telegram. There’s another option: buy in so’m through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. StarsPaymee is an independent service and doesn’t act on Telegram’s behalf.</p>
      <p>With this option:</p>
      <ul>
        <li>you only need an @username: no password, SMS code or account login;</li>
        <li>you pay in so’m with Click, Payme, Uzum, Paynet, a UzCard/HUMO card transfer or your bot balance;</li>
        <li>you don’t need an international card, a crypto wallet or a VPN;</li>
        <li>orders are usually delivered automatically within a few seconds (about 5).</li>
      </ul>
      <p>The price depends on how you pay:</p>
      <CompareTable
        headers={["Payment method", "Price per Star"]}
        rows={[
          ["UzCard/HUMO card transfer or bot balance", `${som(STARS_PER_UNIT_UZS, "en")}`],
          ["Click, Payme, Uzum or Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "en")}`],
        ]}
      />
      <p>The minimum order is 50 Stars. If something goes wrong, send your order details to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Prices are on the <Link href="/stars">Stars page</Link>, and there’s a full guide in <Link href="/blog/ozbekistonda-telegram-stars-sotib-olish">buying Stars in Uzbekistan</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/stars", label: "Telegram Stars (API docs)" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Google Play charged me but I have no Stars. Can I contact Telegram support?", answer: "Under the Stars Terms of Service, questions about in-app purchases go to whoever processed the payment, which here is Google Play. Telegram hasn’t officially confirmed that its general support can fix this, so start with the store." },
  { question: "I bought Stars on my iPhone, but my balance shows 0. What should I do?", answer: "Fully restart Telegram, then check the same account’s balance on your computer. If the purchase isn’t in your Stars history, get the receipt from your App Store purchase history and contact Apple." },
  { question: "Could my Stars have gone to my other account?", answer: "Yes, if you have more than one account in the app. Open the Stars section in each account and look through its transaction history." },
  { question: "Telegram on my computer shows an old balance, but my phone shows the new one. Is that normal?", answer: "The balance belongs to your account, and each app gets it from the server, so one device may just be behind. Restart the app that’s showing the old number." },
  { question: "My payment is stuck on “pending.” Can I pay again?", answer: "Don’t. A second payment counts as a separate purchase, so you could be charged twice. Wait for the status to change and keep the store receipt." },
  { question: "Where do I find my Stars transaction ID?", answer: "It’s in the transaction list in the Stars section of Settings. Open the transaction you need and copy the ID or take a screenshot." },
  { question: "If the store refunds me, do I keep the Stars I bought?", answer: "Don’t count on it. After a refund, Telegram may temporarily withhold the Stars or permanently remove them from your balance." },
  { question: "I paid a bot in Stars but never got the product. Who do I contact?", answer: "Send /paysupport to that bot, along with the transaction ID and the time you paid. There’s no need to contact the store, because the Stars went from your balance to the bot." },
  { question: "What if Stars I bought through StarsPaymee don’t show up?", answer: "First, make sure the @username in your order is correct and reopen the app. If you still can’t see them, send your order details and payment receipt to @StarsPaymeeSupport." },
  { question: "How long do Stars take to reach my balance?", answer: "Telegram hasn’t published an official time for store purchases. StarsPaymee orders are usually delivered automatically within a few seconds." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  keywords: ["stars sotib oldim balans yangilanmadi","telegram stars balansga tushmadi","stars to'lov qildim lekin kelmadi","google play stars pul yechildi","app store telegram stars muammo","telegram stars balans ko'rinmayapti","купил звезды телеграм не пришли","telegram stars не зачислились","звезды не пришли после оплаты google play","баланс звезд не обновился","stars kvitansiya tekshirish"],
  howToSteps: [
    { name: "Akkauntni aniqlang", text: "xarid paytida qaysi Telegram akkaunti ochiq bo‘lganini eslang va har birida Stars bo‘limini ko‘ring." },
    { name: "Ilovani yangilang", text: "ilovani to‘liq yopib oching, internetni almashtiring, balansni boshqa qurilmada ham tekshiring." },
    { name: "Tarixni oching", text: "Stars bo‘limidagi tranzaksiyalarni ko‘ring, kerakli ID va skrinshotni saqlang." },
    { name: "Kvitansiyani toping", text: "do‘kondagi xaridlar tarixi va pochtadagi chekdan sana, summa va holatni tekshiring." },
    { name: "Holatni kuting", text: "to‘lov hali kutilayotgan bo‘lsa, qaytadan to‘lamang, aks holda ikkita xarid bo‘lib qolishi mumkin." },
    { name: "Do‘konga yozing", text: "pul yechilgan, lekin Stars tushmagan bo‘lsa, kvitansiya va skrinshotlarni ilova qilib murojaat qiling." },
    { name: "«Yordamchilar»ga ishonmang", text: "izohlarda yoki shaxsiy xabarda «Stars’ni qaytarib beraman» deb SMS kod, parol yoki karta ma’lumotini so‘raganlarga javob bermang." },
  ],
  locales: {
    uz: {
      title: "Telegram ilovasida Stars sotib oldim, balans yangilanmadi: nima qilaman?",
      excerpt: "Balans yangilanmasa, avval akkaunt, Stars tarixi va do‘kon kvitansiyasini tekshiring; pul yechilib Stars tushmagan bo‘lsa, App Store yoki Google Play’ga yozasiz. Ichida 7 qadamli tartib va murojaat jadvali bor.",
      metaTitle: "Telegram ilovasida Stars sotib oldim, balans yangilanmadi",
      metaDescription: "Balans yangilanmasa, avval akkaunt, Stars tarixi va do‘kon kvitansiyasini tekshiring; pul yechilib Stars tushmagan bo‘lsa, App Store yoki Google Play’ga…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Купил Telegram Stars в приложении, а баланс не обновился: что делать?",
      excerpt: "Если баланс не обновился, проверьте аккаунт, историю Stars и чек магазина. Если деньги списаны, а Stars не пришли, пишите в App Store или Google Play. Внутри — порядок из 7 шагов и таблица обращений.",
      metaTitle: "Купил Telegram Stars в приложении, а баланс не обновился",
      metaDescription: "Если баланс не обновился, проверьте аккаунт, историю Stars и чек магазина. Если деньги списаны, а Stars не пришли, пишите в App Store или Google Play.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Bought Telegram Stars in the app but my balance didn’t update: what now?",
      excerpt: "If your Stars balance hasn’t updated, check the account, your Stars history and the store receipt. If you were charged but got no Stars, contact App Store or Google Play. Includes a 7-step plan and a contact table.",
      metaTitle: "Bought Telegram Stars in the app but my balance didn’t",
      metaDescription: "If your Stars balance hasn’t updated, check the account, your Stars history and the store receipt.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
