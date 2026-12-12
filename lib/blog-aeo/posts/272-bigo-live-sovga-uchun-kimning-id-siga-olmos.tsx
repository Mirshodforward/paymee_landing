import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "bigo-live-sovga-uchun-kimning-id-siga-olmos";

/**
 * BIGO LIVE’da sovg‘a uchun olmos kimning ID’siga olinadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-12): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: BIGO LIVE tomoshabini boshlovchi efiriga sovg‘a yubormoqchi. U «bigo kimni id siga almaz» deb qidirib, olmosni o‘z ID’siga yoki boshlovchining ID’siga olishni, ikki holatda nima bo‘lishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-12):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>O‘z nomingizdan sovg‘a yubormoqchi bo‘lsangiz, to‘lovda boshlovchining emas, o‘zingizning BIGO ID’ingizni kiriting. Diamond sizning hamyoningizga tushadi. Keyin sevimli boshlovchingizning efiriga kiring, sovg‘a belgisini bosing va buyumning olmosdagi narxini tekshiring. Xonada bir nechta mehmon bo‘lsa, yuborishdan oldin oluvchining ismiga qarang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#bigo-kimni-id-siga-almaz", label: "Bigo kimni ID siga almaz olinadi: olmos kimning hisobiga tushadi?" },
          { href: "#ikki-amalning-natijasi-qanday-farq", label: "Ikki amalning natijasi qanday farq qiladi?" },
          { href: "#birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi", label: "Birinchi ekran — hamyoningiz, ikkinchisi — efirdagi oluvchi: nimaga qaraysiz?" },
          { href: "#sovgaga-qancha-olmos-yetmayapti-farqni", label: "Sovg‘aga qancha olmos yetmayapti: farqni qanday hisoblaysiz?" },
          { href: "#oz-bigo-idingizga-diamondni-somda", label: "O‘z BIGO ID’ingizga Diamond’ni so‘mda qanday olasiz?" },
          { href: "#olmos-tushgach-efirga-sovgani-qanday", label: "Olmos tushgach, efirga sovg‘ani qanday yuborasiz?" },
          { href: "#xato-qilib-boshlovchining-idsiga-olmos", label: "Xato qilib boshlovchining ID’siga olmos oldim — endi nima bo‘ladi?" },
          { href: "#nega-rasmiy-sahifa-emas-va", label: "Nega rasmiy sahifa emas va xaridda nimalar so‘ralmaydi?" },
          { href: "#likee-telegram-stars-va-ota", label: "Likee, Telegram Stars va ota-onalar uchun nimani bilish kerak?" },
          { href: "#tolashdan-oldin-4-ta-tekshiruv", label: "To‘lashdan oldin 4 ta tekshiruv" },
        ]}
      />
      <p>Misol: tanlagan sovg‘angiz 100 Diamond turadi, hamyoningizda esa 35 ta bor. Demak, yana 65 Diamond kerak va botda shu farqni qoplaydigan paketni olasiz. Xaridda boshlovchining ID’sini kiritsangiz, Diamond uning hamyoniga tushadi va efirda sizdan hech qanday sovg‘a ko‘rinmaydi. Sovg‘a sizdan ekani ko‘rinishi uchun uni o‘z hisobingizdan yuborasiz.</p>
      <h2 id="bigo-kimni-id-siga-almaz">Bigo kimni ID siga almaz olinadi: olmos kimning hisobiga tushadi?</h2>
      <p>Olmos (Diamond) doim xaridda kiritilgan ID egasining akkauntiga tushadi. To‘ldirish buyurtmasi «bu kimga sovg‘a» ekanini bilmaydi. U faqat qaysi hamyonni to‘ldirishni biladi.</p>
      <p>Shuning uchun strimerga donat qilmoqchi bo‘lsangiz ham, ish o‘z hamyoningizni to‘ldirishdan boshlanadi. Donatning o‘zi efirda sovg‘a yuborish orqali bo‘ladi.</p>
      <Notice label={"Muhim"}>Boshlovchining ID’siga olingan olmos sovg‘a hisoblanmaydi. U Beans’ga aylanmaydi va yechib olinmaydi. Olmos shunchaki boshlovchining o‘z hamyonida qoladi, xuddi uni o‘zi to‘ldirgandek.</Notice>
      <p>Demak, bu ikki xil amal:</p>
      <ul>
        <li><b>To‘ldirish</b> — bot orqali hamyonga olmos tushirish. Bunda faqat ID kerak.</li>
        <li><b>Sovg‘a yuborish</b> — BIGO ilovasida, efir ichida, hamyondagi olmos hisobidan.</li>
      </ul>
      <p>Birinchisini o‘zingizga qilasiz, ikkinchisini boshlovchiga.</p>
      <h2 id="ikki-amalning-natijasi-qanday-farq">Ikki amalning natijasi qanday farq qiladi?</h2>
      <p>Quyidagi jadvalda xaridda kiritilgan ID’ga qarab nima bo‘lishi ko‘rsatilgan.</p>
      <CompareTable
        headers={["Xaridda kimning ID’si", "Diamond qayerga tushadi", "Efirda nima ko‘rinadi", "Boshlovchi nima oladi"]}
        rows={[
          ["O‘zingizniki", "Sizning hamyoningizga (Me → Wallet)", "Sovg‘ani o‘zingiz yuborasiz, u sizdan kelgani ko‘rinadi", "Sizdan yuborilgan sovg‘ani"],
          ["Boshlovchiniki", "Boshlovchining hamyoniga", "Sizdan sovg‘a ko‘rinmaydi", "Oddiy olmos: sovg‘a emas, Beans’ga aylanmaydi, yechib olinmaydi"],
        ]}
      />
      <p>Birinchi qatordagi sovg‘a boshlovchining hisobida qanday aks etishi va undan qanday daromad chiqishi BIGO qoidalariga bog‘liq. Bu maqolada u tasdiqlanmagan, shuning uchun kurs yoki foiz yozmaymiz.</p>
      <p>Ikkinchi qatorda ikki tomon ham yutqazadi. Siz pul to‘laysiz, lekin efirda sizdan sovg‘a chiqmaydi. Boshlovchi esa bu olmosni daromad sifatida ishlata olmaydi.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi">Birinchi ekran — hamyoningiz, ikkinchisi — efirdagi oluvchi: nimaga qaraysiz?</h2>
      <p>Sovg‘a yuborishni ikki ekran sifatida tasavvur qiling. Har birida boshqa narsani tekshirasiz.</p>
      <h3>1-ekran: xaridorning hamyoni</h3>
      <p>BIGO ilovasida <b>Me → Wallet</b> bo‘limini oching. Bu yerda olmos qoldig‘ingiz ko‘rinadi.</p>
      <ul>
        <li>To‘ldirishdan oldin qoldiqni yozib qo‘ying, masalan 35.</li>
        <li>To‘ldirishdan keyin shu raqam oshgan bo‘lishi kerak. Olmos odatda taxminan 3 daqiqada tushadi, shuning uchun bir-ikki daqiqada o‘zgarmasa, xavotirlanmang.</li>
        <li>Shu vaqtdan keyin ham raqam o‘zgarmasa, xaridda boshqa ID kiritilgan bo‘lishi mumkin. Bunday xato odatda shu ekranda bilinadi.</li>
      </ul>
      <h3>2-ekran: efirdagi sovg‘a oluvchi</h3>
      <p>Bu ekranda pul emas, oluvchi muhim:</p>
      <ul>
        <li>efir rostdan ham siz izlagan boshlovchiga tegishlimi;</li>
        <li>xonada bir nechta mehmon bormi;</li>
        <li>sovg‘a kimga ketayotgani, ya’ni ism yoki avatar.</li>
      </ul>
      <p>Ko‘p mehmonli xonada oluvchini tanlash tartibi bu maqolada tasdiqlanmagan. Shuning uchun aniq tugma nomini aytmaymiz. Qoida oddiy: yuborishdan oldin oluvchi kimligini ko‘zingiz bilan tekshiring.</p>
      <h2 id="sovgaga-qancha-olmos-yetmayapti-farqni">Sovg‘aga qancha olmos yetmayapti: farqni qanday hisoblaysiz?</h2>
      <p>Hisob bitta formula bilan qilinadi:</p>
      <p><b>sovg‘a narxi − hamyondagi qoldiq = yetishmayotgan olmos</b></p>
      <p>Sovg‘aning olmosdagi narxi efirdagi sovg‘alar ro‘yxatida yoziladi. Qoldiq esa Me → Wallet’da ko‘rinadi. Quyidagi raqamlar shartli, faqat hisobni ko‘rsatish uchun.</p>
      <CompareTable
        headers={["Vaziyat (shartli)", "Sovg‘a narxi", "Hamyonda", "Yetishmaydi"]}
        rows={[
          ["Bitta sovg‘a", "100", "35", "65"],
          ["Bitta qimmatroq sovg‘a", "300", "120", "180"],
          ["20 olmoslik sovg‘a, 5 marta", "5 × 20 = 100", "40", "60"],
          ["Qoldiq yetadi", "50", "60", "0 — to‘ldirish shart emas"],
        ]}
      />
      <p>Paket tanlash qoidasi:</p>
      <ul>
        <li>Botdagi ro‘yxatdan farqdan kam bo‘lmagan eng kichik nominalni oling.</li>
        <li>Aniq 65 talik paket bo‘lmasa, kattarog‘ini olasiz. Ortgan olmos hamyoningizda keyingi sovg‘a uchun qoladi.</li>
        <li>Bir necha sovg‘a yubormoqchi bo‘lsangiz, avval umumiy summani hisoblang, keyin bitta buyurtma qiling.</li>
      </ul>
      <p>Nominallar va so‘mdagi narx botda ko‘rsatiladi. Ular o‘zgarib turishi mumkin, shuning uchun bu yerda raqam keltirmaymiz.</p>
      <h2 id="oz-bigo-idingizga-diamondni-somda">O‘z BIGO ID’ingizga Diamond’ni so‘mda qanday olasiz?</h2>
      <p>BIGO olmosi so‘mda GemPay servisi orqali sotiladi. Starstg.uz menyusidagi «Ilova va gift card» → «Bigo Live Olmos» havolasi ham shu sahifani ochadi.</p>
      <Steps>
        <Step title={"ID’ni nusxalang"}>BIGO ilovasida <b>Me</b> bo‘limini oching, nikingiz ostidagi BIGO ID’ni ko‘chirib oling. U 7–10 raqamdan iborat va @ belgisisiz yoziladi.</Step>
        <Step title={"Botni oching"}><a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">GemPay’ning BIGO LIVE sahifasi</a> yoki <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"ID’ni kiriting va nikni tekshiring"}>bot nikni bepul ko‘rsatadi. Chiqqan nik boshlovchiniki emas, sizniki bo‘lishi kerak.</Step>
        <Step title={"Paketni tanlang"}>oldingi bo‘limda hisoblagan farqni qoplaydigan nominalni oling.</Step>
        <Step title={"So‘mda to‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Payme, Paynet va Visa/Mastercard bu xaridda ishlamaydi.</Step>
        <Step title={"Hamyonni tekshiring"}>olmos odatda taxminan 3 daqiqada tushadi. Uni <b>Me → Wallet</b>’da ko‘rasiz.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">BIGO Diamond paketlarini ko‘rish</a>. Narx botda ko‘rsatiladi, to‘lashdan oldin uni botda tekshiring.</p>
      <p>Xaridning batafsil tartibi alohida maqolada: <Link href="/blog/bigo-live-olmos-sotib-olish">Bigo Live olmos sotib olish</Link>. Boshlovchi ID’siga to‘ldirish bo‘yicha qisqa javoblar GemPay sahifasidagi savol-javoblarda ham bor.</p>
      <h2 id="olmos-tushgach-efirga-sovgani-qanday">Olmos tushgach, efirga sovg‘ani qanday yuborasiz?</h2>
      <p>Olmos hamyonda bo‘lsa, qolgani BIGO ilovasining ichida qilinadi. Umumiy tartib:</p>
      <Steps>
        <Step title={"Efirga kiring"}>boshlovchi hozir jonli efirda ekanini tekshiring.</Step>
        <Step title={"Sovg‘a belgisini bosing"}>sovg‘alar ro‘yxati ochiladi.</Step>
        <Step title={"Narxni solishtiring"}>buyumning olmosdagi narxini hamyondagi qoldiq bilan solishtiring.</Step>
        <Step title={"Oluvchini tekshiring"}>xonada bir nechta mehmon bo‘lsa, sovg‘a kimga ketayotganiga qarang.</Step>
        <Step title={"Yuboring va qoldiqni ko‘ring"}>Me → Wallet’dagi raqam sovg‘a narxicha kamayadi.</Step>
      </Steps>
      <p>Bo‘lim va tugmalarning aniq nomlari ilova versiyasiga qarab farq qilishi mumkin. Ular bu maqolada tasdiqlanmagan, shuning uchun ilovadagi amaldagi nomlarga qarang. Yangi sovg‘alar va o‘zgarishlar haqida <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">BIGO’ning rasmiy blogida</a> o‘qish mumkin.</p>
      <p>Asosiysi: sovg‘a o‘z hisobingizdan yuborilgani uchun efirda sizdan kelgani ko‘rinadi. Olmosni o‘z ID’ingizga olishning sababi ham shu.</p>
      <h2 id="xato-qilib-boshlovchining-idsiga-olmos">Xato qilib boshlovchining ID’siga olmos oldim — endi nima bo‘ladi?</h2>
      <p>Bunday buyurtma bajarilgan hisoblanadi: olmos boshqa hamyonga tushgan. Oqibatlari:</p>
      <ul>
        <li>Olmos boshlovchining hamyonida qoladi va efirda sizdan sovg‘a bo‘lib ko‘rinmaydi.</li>
        <li>U Beans’ga aylanmaydi va boshlovchi uni yechib ololmaydi.</li>
        <li>Hisobga tushgan olmos qaytarilmaydi.</li>
        <li>Olmosni bir akkauntdan boshqasiga o‘tkazish imkoni bu maqolada tasdiqlanmagan. Bunga umid qilmang.</li>
      </ul>
      <p>Buyurtma umuman bajarilmagan bo‘lsa, holat boshqacha: pul 3 ish kuni ichida to‘liq qaytariladi.</p>
      <p>Nima qilish kerak:</p>
      <Steps>
        <Step title={"Shoshilib qayta to‘lamang"}>avval birinchi buyurtma bilan nima bo‘lganini aniqlang.</Step>
        <Step title={"Buyurtma raqamini toping"}>uni botdagi buyurtma ma’lumotlaridan qidiring.</Step>
        <Step title={"Kiritilgan ID’ni solishtiring"}>o‘zingizning Me bo‘limidagi ID bilan.</Step>
        <Step title={"Yordamga yozing"}>buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga.</Step>
      </Steps>
      <p>Keyingi safar xatoning oldini olish oson: to‘lashdan oldin bot ko‘rsatgan nikni o‘z nikingiz bilan solishtiring.</p>
      <h2 id="nega-rasmiy-sahifa-emas-va">Nega rasmiy sahifa emas va xaridda nimalar so‘ralmaydi?</h2>
      <p>BIGO’ning rasmiy to‘ldirish sahifasi so‘m va UzCard’ni qabul qilmaydi. Shuning uchun so‘mda to‘lamoqchi bo‘lganlar GemPay yo‘lidan foydalanadi. GemPay ham, StarsPaymee ham mustaqil xizmat, BIGO bilan hamkorlik da’vo qilinmaydi.</p>
      <p>Xaridda faqat BIGO ID kerak. Quyidagilar so‘ralmaydi:</p>
      <ul>
        <li>BIGO paroli;</li>
        <li>SMS yoki tasdiqlash kodi;</li>
        <li>akkauntga kirish ma’lumoti, Google yoki Facebook login.</li>
      </ul>
      <p>Shulardan birini so‘ragan odam yoki «sayt» — firibgar. Karta ma’lumotini himoya qilish haqida alohida maqola bor: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link>.</p>
      <p>Yana bir holat: kimdir efirda yoki shaxsiy xabarda «ID’imga olmos tashla» desa, bu efirdagi sovg‘a emas. Yuqoridagi jadvalga ko‘ra, bunday olmos boshlovchiga Beans bo‘lib bormaydi. Qo‘llab-quvvatlamoqchi bo‘lsangiz, o‘z hamyoningizni to‘ldirib, sovg‘ani efirda yuboring.</p>
      <h2 id="likee-telegram-stars-va-ota">Likee, Telegram Stars va ota-onalar uchun nimani bilish kerak?</h2>
      <p>BIGO LIVE va Likee — alohida ilovalar, balanslari umumiy emas. Likee’ni to‘ldirish <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da. Telegram Stars bilan to‘lash yoki Stars’ni BIGO olmosiga almashtirish imkoni tasdiqlanmagan, shuning uchun buni va’da qilmaymiz.</p>
      <p>Farzandingiz «bigoda sovg‘a tashlash uchun almaz kerak» desa, birga ikkita narsani tekshiring: olmos qaysi ID’ga olinyapti va efirda kimga yuboriladi. Bolaning pul so‘rashiga qanday javob berish haqida: <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">farzandingiz Stars so‘rasa</Link>. Boshqa o‘yinlar hisobini to‘ldirishning umumiy tartibi: <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link>.</p>
      <h2 id="tolashdan-oldin-4-ta-tekshiruv">To‘lashdan oldin 4 ta tekshiruv</h2>
      <p>To‘lov tugmasini bosishdan oldin quyidagilarni yana bir bor ko‘zdan kechiring:</p>
      <ul>
        <li><b>ID</b> — botga kiritilgan raqam Me bo‘limidagi o‘z ID’ingiz bilan bir xil, @ belgisisiz.</li>
        <li><b>Nik</b> — bot ko‘rsatgan nik sizniki, boshlovchiniki emas.</li>
        <li><b>Miqdor</b> — paket sovg‘a narxidan hamyondagi qoldiqni ayirgandagi farqni qoplaydi.</li>
        <li><b>To‘lov usuli</b> — UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi.</li>
      </ul>
      <p>To‘rttasi to‘g‘ri bo‘lsa, olmos sizning hamyoningizga tushadi va sovg‘a efirda sizning nomingizdan ketadi. Efirda o‘z nomingizdan sovg‘a yubormoqchi bo‘lsangiz, avval o‘z ID’ingizga to‘ldiring: <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">BIGO Diamond paketlarini ko‘rish</a>.</p>
    </>
  );
}

const faqUz = [
  { question: "Xonanda efiriga sovg‘a tashlamoqchiman. O‘zimning ID’mni beramanmi yoki unikini?", answer: "O‘zingizning BIGO ID’ingizni bering. Olmos sizning hamyoningizga tushadi, keyin uni efirda xonandaga sovg‘a sifatida o‘zingiz yuborasiz." },
  { question: "Boshlovchining ID’siga olmos olsam, u buni pulga aylantira oladimi?", answer: "Yo‘q. Bunday olmos sovg‘a hisoblanmaydi: Beans’ga aylanmaydi va yechib olinmaydi. U boshlovchining hamyonida oddiy olmos bo‘lib qoladi." },
  { question: "Boshlovchiga olgan olmosim efirda mening nomimdan ko‘rinadimi?", answer: "Ko‘rinmaydi. Efirda faqat o‘z hisobingizdan yuborilgan sovg‘a sizdan kelgani bilinadi." },
  { question: "BIGO ID’imni qayerdan topaman va uni @ bilan yozamanmi?", answer: "ID ilovaning Me bo‘limida, nik ostida yozilgan bo‘ladi. Faqat raqamlarni ko‘chiring, @ qo‘ymang." },
  { question: "Olmos sotib olish uchun BIGO parolim yoki SMS kod kerakmi?", answer: "Kerak emas, faqat BIGO ID yetadi. Parol yoki kod so‘ragan har qanday odam yoki sahifaga ishonmang." },
  { question: "Sovg‘aga 65 olmos yetmayapti, qaysi paketni olaman?", answer: "Botdagi ro‘yxatdan 65 yoki undan sal ko‘prog‘ini beradigan paketni tanlang. Ortiqchasi yo‘qolmaydi, keyingi sovg‘aga ishlatasiz." },
  { question: "To‘lagandan keyin olmos qancha vaqtda tushadi va qayerda ko‘rinadi?", answer: "Odatda taxminan 3 daqiqada tushadi. Uni BIGO ilovasidagi Me → Wallet bo‘limida ko‘rasiz." },
  { question: "Noto‘g‘ri ID’ga olgan olmosni qaytarib olsa bo‘ladimi?", answer: "Hisobga tushgan olmos qaytarilmaydi. Buyurtma umuman bajarilmagan bo‘lsa, pul 3 ish kuni ichida to‘liq qaytadi. Savol bo‘lsa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "BIGO olmosini Payme yoki Paynet orqali to‘lasa bo‘ladimi?", answer: "Bu xaridda Payme, Paynet va Visa/Mastercard ishlamaydi. UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning." },
  { question: "Likee’dagi balansim bilan BIGO’da sovg‘a yuborsa bo‘ladimi?", answer: "Yo‘q, bular alohida ilovalar va balanslari umumiy emas. Likee’ni @StarsPaymee_bot’da, BIGO olmosini esa GemPay’da to‘ldirasiz." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если хотите отправить подарок от своего имени, при оплате указывайте свой BIGO ID, а не ID ведущего. Diamond поступят в ваш кошелёк. Затем зайдите в эфир любимого ведущего, нажмите значок подарка и проверьте цену подарка в алмазах. Если в комнате несколько гостей, перед отправкой посмотрите, кто получатель.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#bigo-kimni-id-siga-almaz", label: "На чей ID покупать алмазы в Bigo: кому зачисляются Diamond?" },
          { href: "#ikki-amalning-natijasi-qanday-farq", label: "Чем отличается результат двух действий?" },
          { href: "#birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi", label: "Первый экран — ваш кошелёк, второй — получатель в эфире: что проверять?" },
          { href: "#sovgaga-qancha-olmos-yetmayapti-farqni", label: "Сколько алмазов не хватает на подарок: как посчитать разницу?" },
          { href: "#oz-bigo-idingizga-diamondni-somda", label: "Как купить Diamond на свой BIGO ID в сумах?" },
          { href: "#olmos-tushgach-efirga-sovgani-qanday", label: "Алмазы пришли: как отправить подарок в эфир?" },
          { href: "#xato-qilib-boshlovchining-idsiga-olmos", label: "По ошибке купил алмазы на ID ведущего — что теперь?" },
          { href: "#nega-rasmiy-sahifa-emas-va", label: "Почему не официальная страница и что не спрашивают при покупке?" },
          { href: "#likee-telegram-stars-va-ota", label: "Что важно знать про Likee, Telegram Stars и родителям?" },
          { href: "#tolashdan-oldin-4-ta-tekshiruv", label: "4 проверки перед оплатой" },
        ]}
      />
      <p>Пример: выбранный подарок стоит 100 Diamond, а у вас в кошельке 35. Значит, не хватает 65 Diamond, и в боте вы берёте пакет, который закрывает эту разницу. Если при покупке указать ID ведущего, Diamond уйдут в его кошелёк, и в эфире подарка от вас никто не увидит. Чтобы подарок был виден как ваш, его отправляют со своего аккаунта.</p>
      <h2 id="bigo-kimni-id-siga-almaz">На чей ID покупать алмазы в Bigo: кому зачисляются Diamond?</h2>
      <p>Алмазы (Diamond) всегда зачисляются на аккаунт владельца ID, указанного при покупке. Заказ на пополнение не знает, что это «подарок кому-то». Он знает только, какой кошелёк пополнить.</p>
      <p>Поэтому, даже если вы хотите задонатить стримеру, всё начинается с пополнения своего кошелька. Сам донат — это отправка подарка в эфире.</p>
      <Notice label={"Важно"}>Алмазы, купленные на ID ведущего, не считаются подарком. Они не превращаются в Beans и не выводятся. Алмазы просто остаются в кошельке ведущего, как будто он пополнил его сам.</Notice>
      <p>Получается, это два разных действия:</p>
      <ul>
        <li><b>Пополнение</b> — зачисление алмазов в кошелёк через бота. Нужен только ID.</li>
        <li><b>Отправка подарка</b> — в приложении BIGO, внутри эфира, за счёт алмазов из кошелька.</li>
      </ul>
      <p>Первое вы делаете для себя, второе — для ведущего.</p>
      <h2 id="ikki-amalning-natijasi-qanday-farq">Чем отличается результат двух действий?</h2>
      <p>В таблице показано, что происходит в зависимости от ID, указанного при покупке.</p>
      <CompareTable
        headers={["Чей ID при покупке", "Куда поступают Diamond", "Что видно в эфире", "Что получает ведущий"]}
        rows={[
          ["Ваш", "В ваш кошелёк (Me → Wallet)", "Подарок отправляете вы, видно, что он от вас", "Подарок, отправленный от вас"],
          ["Ведущего", "В кошелёк ведущего", "Подарка от вас не видно", "Обычные алмазы: не подарок, не превращаются в Beans, не выводятся"],
        ]}
      />
      <p>Как подарок из первой строки отражается на счёте ведущего и какой доход он приносит, зависит от правил BIGO. В этой статье это не подтверждено, поэтому курс и проценты мы не приводим.</p>
      <p>Во второй строке проигрывают обе стороны. Вы платите, но подарка от вас в эфире нет. А ведущий не может использовать эти алмазы как доход.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi">Первый экран — ваш кошелёк, второй — получатель в эфире: что проверять?</h2>
      <p>Представьте отправку подарка как два экрана. На каждом проверяется своё.</p>
      <h3>Экран 1: кошелёк покупателя</h3>
      <p>В приложении BIGO откройте раздел <b>Me → Wallet</b>. Здесь виден остаток алмазов.</p>
      <ul>
        <li>Перед пополнением запишите остаток, например 35.</li>
        <li>После пополнения это число должно вырасти. Алмазы обычно поступают примерно за 3 минуты, так что если за минуту-две ничего не изменилось, не волнуйтесь.</li>
        <li>Если и после этого число не изменилось, возможно, при покупке указан другой ID. Такая ошибка обычно обнаруживается именно на этом экране.</li>
      </ul>
      <h3>Экран 2: получатель подарка в эфире</h3>
      <p>Здесь важны не деньги, а получатель:</p>
      <ul>
        <li>действительно ли эфир принадлежит нужному ведущему;</li>
        <li>есть ли в комнате несколько гостей;</li>
        <li>кому уходит подарок — имя или аватар.</li>
      </ul>
      <p>Порядок выбора получателя в комнате с несколькими гостями в этой статье не подтверждён. Поэтому точное название кнопки мы не называем. Правило простое: перед отправкой своими глазами проверьте, кто получатель.</p>
      <h2 id="sovgaga-qancha-olmos-yetmayapti-farqni">Сколько алмазов не хватает на подарок: как посчитать разницу?</h2>
      <p>Расчёт делается по одной формуле:</p>
      <p><b>цена подарка − остаток в кошельке = недостающие алмазы</b></p>
      <p>Цена подарка в алмазах указана в списке подарков в эфире. Остаток виден в Me → Wallet. Цифры ниже условные, только для иллюстрации расчёта.</p>
      <CompareTable
        headers={["Ситуация (условно)", "Цена подарка", "В кошельке", "Не хватает"]}
        rows={[
          ["Один подарок", "100", "35", "65"],
          ["Один подарок подороже", "300", "120", "180"],
          ["Подарок за 20 алмазов, 5 раз", "5 × 20 = 100", "40", "60"],
          ["Остатка хватает", "50", "60", "0 — пополнять не нужно"],
        ]}
      />
      <p>Как выбрать пакет:</p>
      <ul>
        <li>Берите из списка в боте самый маленький номинал, который не меньше разницы.</li>
        <li>Если пакета ровно на 65 нет, берите больший. Лишние алмазы останутся в кошельке для следующего подарка.</li>
        <li>Если хотите отправить несколько подарков, сначала посчитайте общую сумму, затем оформите один заказ.</li>
      </ul>
      <p>Номиналы и цена в сумах показываются в боте. Они могут меняться, поэтому здесь цифр не приводим.</p>
      <h2 id="oz-bigo-idingizga-diamondni-somda">Как купить Diamond на свой BIGO ID в сумах?</h2>
      <p>Алмазы BIGO в сумах продаются через сервис GemPay. Ссылка «Bigo Live Olmos» в меню Starstg.uz (раздел «Ilova va gift card») открывает ту же страницу.</p>
      <Steps>
        <Step title={"Скопируйте ID"}>в приложении BIGO откройте раздел <b>Me</b> и скопируйте BIGO ID под ником. Он состоит из 7–10 цифр и пишется без знака @.</Step>
        <Step title={"Откройте бота"}><a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">страница BIGO LIVE на GemPay</a> или <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Введите ID и проверьте ник"}>бот бесплатно покажет ник. Это должен быть ваш ник, а не ник ведущего.</Step>
        <Step title={"Выберите пакет"}>номинал, который закрывает разницу, посчитанную в предыдущем разделе.</Step>
        <Step title={"Оплатите в сумах"}>через UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay. Payme, Paynet и Visa/Mastercard для этой покупки не подходят.</Step>
        <Step title={"Проверьте кошелёк"}>алмазы обычно поступают примерно за 3 минуты. Их видно в <b>Me → Wallet</b>.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты BIGO Diamond</a>. Цена указана в боте — проверьте её там перед оплатой.</p>
      <p>Подробный порядок покупки — в отдельной статье: <Link href="/blog/bigo-live-olmos-sotib-olish">как купить алмазы Bigo Live</Link>. Короткие ответы про пополнение на ID ведущего есть и в вопросах-ответах на странице GemPay.</p>
      <h2 id="olmos-tushgach-efirga-sovgani-qanday">Алмазы пришли: как отправить подарок в эфир?</h2>
      <p>Когда алмазы в кошельке, остальное делается внутри приложения BIGO. Общий порядок:</p>
      <Steps>
        <Step title={"Зайдите в эфир"}>убедитесь, что ведущий сейчас в прямом эфире.</Step>
        <Step title={"Нажмите значок подарка"}>откроется список подарков.</Step>
        <Step title={"Сравните цену"}>цену подарка в алмазах сопоставьте с остатком в кошельке.</Step>
        <Step title={"Проверьте получателя"}>если в комнате несколько гостей, посмотрите, кому уходит подарок.</Step>
        <Step title={"Отправьте и проверьте остаток"}>число в Me → Wallet уменьшится на цену подарка.</Step>
      </Steps>
      <p>Точные названия разделов и кнопок могут отличаться в зависимости от версии приложения. В этой статье они не подтверждены, поэтому ориентируйтесь на актуальные названия в приложении. О новых подарках и изменениях можно читать в <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">официальном блоге BIGO</a>.</p>
      <p>Главное: подарок отправлен с вашего аккаунта, поэтому в эфире видно, что он от вас. Именно ради этого алмазы и покупают на свой ID.</p>
      <h2 id="xato-qilib-boshlovchining-idsiga-olmos">По ошибке купил алмазы на ID ведущего — что теперь?</h2>
      <p>Такой заказ считается выполненным: алмазы поступили в другой кошелёк. Последствия:</p>
      <ul>
        <li>Алмазы остаются в кошельке ведущего и не отображаются в эфире как подарок от вас.</li>
        <li>Они не превращаются в Beans, и ведущий не может их вывести.</li>
        <li>Зачисленные алмазы не возвращаются.</li>
        <li>Возможность перевести алмазы с одного аккаунта на другой в этой статье не подтверждена. Не рассчитывайте на это.</li>
      </ul>
      <p>Если заказ не был выполнен вообще, ситуация другая: деньги полностью возвращаются в течение 3 рабочих дней.</p>
      <p>Что делать:</p>
      <Steps>
        <Step title={"Не спешите платить повторно"}>сначала выясните, что произошло с первым заказом.</Step>
        <Step title={"Найдите номер заказа"}>ищите его в данных заказа в боте.</Step>
        <Step title={"Сверьте указанный ID"}>с ID в своём разделе Me.</Step>
        <Step title={"Напишите в поддержку"}>в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> с номером заказа.</Step>
      </Steps>
      <p>В следующий раз ошибку легко предотвратить: перед оплатой сверьте ник, который показал бот, со своим.</p>
      <h2 id="nega-rasmiy-sahifa-emas-va">Почему не официальная страница и что не спрашивают при покупке?</h2>
      <p>Официальная страница пополнения BIGO не принимает сумы и UzCard. Поэтому те, кто хочет платить в сумах, пользуются GemPay. GemPay и StarsPaymee — независимые сервисы, партнёрство с BIGO не заявляется.</p>
      <p>Для покупки нужен только BIGO ID. Не запрашиваются:</p>
      <ul>
        <li>пароль от BIGO;</li>
        <li>SMS или код подтверждения;</li>
        <li>данные для входа в аккаунт, логин Google или Facebook.</li>
      </ul>
      <p>Тот, кто просит что-то из этого, — человек или «сайт», — мошенник. О защите данных карты есть отдельная статья: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">безопасность карты при онлайн-оплате</Link>.</p>
      <p>Ещё один случай: если кто-то в эфире или в личных сообщениях пишет «закинь алмазы мне на ID», это не подарок в эфире. Как видно из таблицы выше, такие алмазы не дойдут до ведущего в виде Beans. Хотите поддержать — пополните свой кошелёк и отправьте подарок в эфире.</p>
      <h2 id="likee-telegram-stars-va-ota">Что важно знать про Likee, Telegram Stars и родителям?</h2>
      <p>BIGO LIVE и Likee — разные приложения, балансы у них не общие. Likee пополняется в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Оплата Telegram Stars или обмен Stars на алмазы BIGO не подтверждены, поэтому мы этого не обещаем.</p>
      <p>Если ребёнок просит «алмазы на бигo, чтобы закинуть подарок», проверьте вместе две вещи: на какой ID покупаются алмазы и кому они уйдут в эфире. Как реагировать, когда ребёнок просит деньги: <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">если ребёнок просит Stars</Link>. Общий порядок пополнения других игр: <Link href="/blog/oyin-hisobini-toldirish">как пополнить игровой счёт</Link>.</p>
      <h2 id="tolashdan-oldin-4-ta-tekshiruv">4 проверки перед оплатой</h2>
      <p>Перед тем как нажать кнопку оплаты, ещё раз проверьте:</p>
      <ul>
        <li><b>ID</b> — число в боте совпадает с вашим ID из раздела Me, без @.</li>
        <li><b>Ник</b> — бот показал ваш ник, а не ник ведущего.</li>
        <li><b>Количество</b> — пакет закрывает разницу между ценой подарка и остатком в кошельке.</li>
        <li><b>Способ оплаты</b> — UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay.</li>
      </ul>
      <p>Если всё четыре пункта в порядке, алмазы поступят в ваш кошелёк, а подарок уйдёт в эфир от вашего имени. Хотите дарить от своего имени — сначала пополните свой ID: <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">посмотреть пакеты BIGO Diamond</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "Хочу отправить подарок певцу в эфире. Давать свой ID или его?", answer: "Свой BIGO ID. Алмазы поступят в ваш кошелёк, а потом вы сами отправите их певцу в эфире как подарок." },
  { question: "Если купить алмазы на ID ведущего, он сможет превратить их в деньги?", answer: "Нет. Такие алмазы не считаются подарком: они не превращаются в Beans и не выводятся. В кошельке ведущего это просто обычные алмазы." },
  { question: "Будут ли алмазы, купленные ведущему, видны в эфире от моего имени?", answer: "Нет. В эфире как ваш виден только подарок, отправленный с вашего аккаунта." },
  { question: "Где найти свой BIGO ID и писать ли его с @?", answer: "ID указан в разделе Me приложения, под ником. Копируйте только цифры, без @." },
  { question: "Нужен ли пароль от BIGO или SMS-код, чтобы купить алмазы?", answer: "Не нужен — достаточно BIGO ID. Не доверяйте никому, кто просит пароль или код, будь то человек или страница." },
  { question: "На подарок не хватает 65 алмазов. Какой пакет взять?", answer: "Выберите в списке бота пакет, который даёт 65 алмазов или чуть больше. Излишек не пропадёт — пригодится для следующего подарка." },
  { question: "Через сколько после оплаты приходят алмазы и где их увидеть?", answer: "Обычно примерно через 3 минуты. Проверить можно в приложении BIGO в разделе Me → Wallet." },
  { question: "Можно ли вернуть алмазы, купленные на чужой ID?", answer: "Зачисленные алмазы не возвращаются. Если заказ вообще не выполнен, деньги полностью вернутся в течение 3 рабочих дней. С вопросами пишите в @StarsPaymeeSupport с номером заказа." },
  { question: "Можно ли оплатить алмазы BIGO через Payme или Paynet?", answer: "Для этой покупки Payme, Paynet и Visa/Mastercard не подходят. Используйте UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay." },
  { question: "Можно ли отправить подарок в BIGO с баланса Likee?", answer: "Нет, это разные приложения с отдельными балансами. Likee пополняется в @StarsPaymee_bot, а алмазы BIGO — через GemPay." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To send a gift in your own name, enter your own BIGO ID at checkout, not the host’s. The Diamonds go into your wallet. Then open your favourite host’s live stream, tap the gift icon and check the item’s price in diamonds. If several guests are in the room, check who will receive the gift before you send it.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#bigo-kimni-id-siga-almaz", label: "Whose ID do you top up for BIGO diamonds?" },
          { href: "#ikki-amalning-natijasi-qanday-farq", label: "How do the two outcomes differ?" },
          { href: "#birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi", label: "Your wallet first, then the recipient on stream: what do you check?" },
          { href: "#sovgaga-qancha-olmos-yetmayapti-farqni", label: "How many diamonds are you short for a gift?" },
          { href: "#oz-bigo-idingizga-diamondni-somda", label: "How do you buy Diamonds to your own BIGO ID in som?" },
          { href: "#olmos-tushgach-efirga-sovgani-qanday", label: "Your diamonds have arrived: how do you send the gift on stream?" },
          { href: "#xato-qilib-boshlovchining-idsiga-olmos", label: "I bought diamonds to the host’s ID by mistake. What now?" },
          { href: "#nega-rasmiy-sahifa-emas-va", label: "Why not the official page, and what will you never be asked for?" },
          { href: "#likee-telegram-stars-va-ota", label: "What should you know about Likee, Telegram Stars and parental checks?" },
          { href: "#tolashdan-oldin-4-ta-tekshiruv", label: "4 checks before you pay" },
        ]}
      />
      <p>For example, the gift you picked costs 100 Diamonds and your wallet has 35. You need 65 more, so you buy a package in the bot that covers that gap. If you enter the host’s ID at checkout, the Diamonds go into the host’s wallet and no gift from you appears on the stream. A gift shows as yours only when you send it from your own account.</p>
      <h2 id="bigo-kimni-id-siga-almaz">Whose ID do you top up for BIGO diamonds?</h2>
      <p>Diamonds always go to the account that owns the ID entered at checkout. A top-up order has no idea who the gift is for. It only knows which wallet to fill.</p>
      <p>So even if you want to tip a streamer, you start by topping up your own wallet. The tip itself happens when you send a gift on the live stream.</p>
      <Notice label={"Important"}>Diamonds bought to the host’s ID don’t count as a gift. They don’t turn into Beans and can’t be withdrawn. They just sit in the host’s wallet, the same as if the host had topped up themselves.</Notice>
      <p>So there are two separate actions:</p>
      <ul>
        <li><b>Topping up</b> puts diamonds into a wallet through the bot. All you need is an ID.</li>
        <li><b>Sending a gift</b> happens in the BIGO app, during a live stream, and uses the diamonds in your wallet.</li>
      </ul>
      <p>You do the first for yourself and the second for the host.</p>
      <h2 id="ikki-amalning-natijasi-qanday-farq">How do the two outcomes differ?</h2>
      <p>This table shows what happens depending on whose ID you enter at checkout.</p>
      <CompareTable
        headers={["Whose ID at checkout", "Where the Diamonds go", "What shows on the stream", "What the host gets"]}
        rows={[
          ["Yours", "Your wallet (Me → Wallet)", "You send the gift yourself, and it shows as coming from you", "The gift you sent"],
          ["The host’s", "The host’s wallet", "No gift from you appears", "Plain diamonds: not a gift, they don’t turn into Beans and can’t be withdrawn"],
        ]}
      />
      <p>In the first row, BIGO’s own rules decide how the gift shows up on the host’s account and how it turns into earnings. We couldn’t confirm those rules for this article, so we don’t quote any rate or percentage.</p>
      <p>In the second row, both sides lose. You pay, but no gift from you appears on the stream. The host can’t use those diamonds as earnings either.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="birinchi-ekran-hamyoningiz-ikkinchisi-efirdagi">Your wallet first, then the recipient on stream: what do you check?</h2>
      <p>Think of sending a gift as two screens. You check something different on each one.</p>
      <h3>Screen 1: the buyer’s wallet</h3>
      <p>In the BIGO app, open <b>Me → Wallet</b> to see your diamond balance.</p>
      <ul>
        <li>Note your balance before the top-up, for example 35.</li>
        <li>After the top-up, that number should go up. Diamonds usually arrive in about 3 minutes, so don’t worry if nothing changes after a minute or two.</li>
        <li>If the number still hasn’t changed after that, a different ID may have been entered at checkout. This screen is usually where that mistake shows up.</li>
      </ul>
      <h3>Screen 2: the gift recipient on stream</h3>
      <p>On this screen, the recipient matters more than the money:</p>
      <ul>
        <li>whether the stream really belongs to the host you were looking for;</li>
        <li>whether several guests are in the room;</li>
        <li>who the gift is going to, meaning their name or avatar.</li>
      </ul>
      <p>We couldn’t confirm how you choose a recipient in a room with several guests, so we don’t name a specific button. The rule is simple: before you send, check with your own eyes who will receive the gift.</p>
      <h2 id="sovgaga-qancha-olmos-yetmayapti-farqni">How many diamonds are you short for a gift?</h2>
      <p>One formula covers it:</p>
      <p><b>gift price − wallet balance = diamonds you still need</b></p>
      <p>The gift’s price in diamonds is shown in the gift list on the stream. Your balance is in Me → Wallet. The numbers below are made up and only show how the math works.</p>
      <CompareTable
        headers={["Situation (example)", "Gift price", "In wallet", "Still needed"]}
        rows={[
          ["One gift", "100", "35", "65"],
          ["One pricier gift", "300", "120", "180"],
          ["A 20-diamond gift, sent 5 times", "5 × 20 = 100", "40", "60"],
          ["Balance is enough", "50", "60", "0, no top-up needed"],
        ]}
      />
      <p>How to pick a package:</p>
      <ul>
        <li>From the bot’s list, choose the smallest amount that isn’t below your shortfall.</li>
        <li>If there’s no package for exactly 65, take the next one up. Leftover diamonds stay in your wallet for your next gift.</li>
        <li>If you plan to send several gifts, add up the total first and then place one order.</li>
      </ul>
      <p>The bot shows the available amounts and prices in som. These can change, so we don’t list any numbers here.</p>
      <h2 id="oz-bigo-idingizga-diamondni-somda">How do you buy Diamonds to your own BIGO ID in som?</h2>
      <p>BIGO diamonds are sold for som through the GemPay service. The BIGO LIVE diamonds link in the Starstg.uz menu, under apps and gift cards, opens the same page.</p>
      <Steps>
        <Step title={"Copy your ID"}>in the BIGO app, open <b>Me</b> and copy the BIGO ID under your nickname. It’s 7–10 digits long. Enter it without the @ sign.</Step>
        <Step title={"Open the bot"}>through <a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">GemPay’s BIGO LIVE page</a> or <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Enter the ID and check the nickname"}>the bot shows the nickname for free. It should be yours, not the host’s.</Step>
        <Step title={"Pick a package"}>choose an amount that covers the shortfall you worked out in the previous section.</Step>
        <Step title={"Pay in som"}>with UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Payme, Paynet and Visa/Mastercard don’t work for this purchase.</Step>
        <Step title={"Check your wallet"}>diamonds usually arrive in about 3 minutes. You’ll see them in <b>Me → Wallet</b>.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">See BIGO Diamond packages</a>. The bot shows the price, so check it there before you pay.</p>
      <p>The full step-by-step purchase is covered in a separate article: <Link href="/blog/bigo-live-olmos-sotib-olish">buying BIGO LIVE diamonds</Link>. The FAQ on the GemPay page also has short answers about topping up a host’s ID.</p>
      <h2 id="olmos-tushgach-efirga-sovgani-qanday">Your diamonds have arrived: how do you send the gift on stream?</h2>
      <p>Once the diamonds are in your wallet, everything else happens inside the BIGO app. In general:</p>
      <Steps>
        <Step title={"Join the stream"}>make sure the host is live right now.</Step>
        <Step title={"Tap the gift icon"}>to open the gift list.</Step>
        <Step title={"Compare prices"}>check the item’s price in diamonds against your wallet balance.</Step>
        <Step title={"Check the recipient"}>if several guests are in the room, look at who the gift is going to.</Step>
        <Step title={"Send it and check your balance"}>the number in Me → Wallet drops by the gift’s price.</Step>
      </Steps>
      <p>The exact names of sections and buttons may differ between app versions. We couldn’t confirm them for this article, so go by the names you see in your app. You can read about new gifts and changes on <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">BIGO’s official blog</a>.</p>
      <p>The key point: because the gift comes from your own account, the stream shows it as yours. That’s the reason to buy diamonds to your own ID.</p>
      <h2 id="xato-qilib-boshlovchining-idsiga-olmos">I bought diamonds to the host’s ID by mistake. What now?</h2>
      <p>That order counts as completed, because the diamonds landed in another wallet. Here’s what follows:</p>
      <ul>
        <li>The diamonds stay in the host’s wallet and don’t appear on the stream as a gift from you.</li>
        <li>They don’t turn into Beans, and the host can’t withdraw them.</li>
        <li>Diamonds credited to an account aren’t refunded.</li>
        <li>We couldn’t confirm whether diamonds can be moved from one account to another, so don’t count on it.</li>
      </ul>
      <p>If the order wasn’t completed at all, it’s a different situation: you get the full amount back within 3 business days.</p>
      <p>What to do:</p>
      <Steps>
        <Step title={"Don’t rush to pay again"}>first find out what happened with the first order.</Step>
        <Step title={"Find the order number"}>in the order details in the bot.</Step>
        <Step title={"Compare the ID you entered"}>with the ID in your own Me section.</Step>
        <Step title={"Contact support"}>message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</Step>
      </Steps>
      <p>Next time, this mistake is easy to avoid. Before you pay, compare the nickname the bot shows with your own.</p>
      <h2 id="nega-rasmiy-sahifa-emas-va">Why not the official page, and what will you never be asked for?</h2>
      <p>BIGO’s official top-up page doesn’t accept som or UzCard. That’s why people who want to pay in som use GemPay. GemPay and StarsPaymee are independent services and make no claim to be partners of BIGO.</p>
      <p>All the purchase needs is your BIGO ID. You will never be asked for:</p>
      <ul>
        <li>your BIGO password;</li>
        <li>an SMS or verification code;</li>
        <li>account login details, or your Google or Facebook login.</li>
      </ul>
      <p>Anyone, or any “site”, that asks for one of these is a scammer. Protecting your card details is covered in a separate article: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety when paying online</Link>.</p>
      <p>One more case: if someone on a stream or in a direct message says “send diamonds to my ID”, that isn’t a gift on the stream. As the table above shows, those diamonds won’t reach the host as Beans. If you want to support someone, top up your own wallet and send the gift on the stream.</p>
      <h2 id="likee-telegram-stars-va-ota">What should you know about Likee, Telegram Stars and parental checks?</h2>
      <p>BIGO LIVE and Likee are separate apps, and their balances aren’t shared. You top up Likee in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Paying with Telegram Stars, or swapping Stars for BIGO diamonds, hasn’t been confirmed, so we don’t promise either.</p>
      <p>If your child says “I need diamonds to send gifts on Bigo”, check two things together: which ID the diamonds are being bought for, and who will get the gift on the stream. For tips on what to say when a child asks for money, see <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">if your child asks for Stars</Link>. For the general way to top up other game accounts, see <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <h2 id="tolashdan-oldin-4-ta-tekshiruv">4 checks before you pay</h2>
      <p>Before you tap the pay button, go over these one more time:</p>
      <ul>
        <li><b>ID</b>: the number you typed into the bot matches your own ID in the Me section, with no @ sign.</li>
        <li><b>Nickname</b>: the nickname the bot shows is yours, not the host’s.</li>
        <li><b>Amount</b>: the package covers the gap between the gift price and your wallet balance.</li>
        <li><b>Payment method</b>: UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance.</li>
      </ul>
      <p>If all four are right, the diamonds land in your wallet and the gift goes out on the stream in your name. To send a gift in your own name, top up your own ID first: <a href={"https://t.me/Gempayuz_bot?start=g_bigo"} target="_blank" rel="noopener noreferrer">see BIGO Diamond packages</a>.</p>
    </>
  );
}

const faqEn = [
  { question: "I want to send a gift on a singer’s stream. Do I give my ID or theirs?", answer: "Give your own BIGO ID. The diamonds go into your wallet, and then you send the gift to the singer yourself on the stream." },
  { question: "If I buy diamonds to the host’s ID, can they turn them into money?", answer: "No. Those diamonds don’t count as a gift. They don’t turn into Beans and can’t be withdrawn, so they just stay in the host’s wallet as ordinary diamonds." },
  { question: "Will the diamonds I bought for the host show up under my name on the stream?", answer: "No. A stream only shows a gift as yours when you send it from your own account." },
  { question: "Where do I find my BIGO ID, and do I type it with @?", answer: "Your ID is under your nickname in the app’s Me section. Copy only the digits, without the @ sign." },
  { question: "Do I need my BIGO password or an SMS code to buy diamonds?", answer: "No, your BIGO ID is enough. Don’t trust any person or page that asks for a password or a code." },
  { question: "I’m 65 diamonds short for a gift. Which package should I buy?", answer: "Pick the package in the bot that gives 65 or a little more. Any extra stays in your wallet for your next gift." },
  { question: "How long do diamonds take to arrive after I pay, and where do I see them?", answer: "They usually arrive in about 3 minutes. You can see them in Me → Wallet in the BIGO app." },
  { question: "Can I get back diamonds I bought to the wrong ID?", answer: "Diamonds credited to an account aren’t refunded. If the order wasn’t completed at all, you get the full amount back within 3 business days. For questions, message @StarsPaymeeSupport with your order number." },
  { question: "Can I pay for BIGO diamonds with Payme or Paynet?", answer: "Payme, Paynet and Visa/Mastercard don’t work for this purchase. Use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance." },
  { question: "Can I use my Likee balance to send gifts on BIGO?", answer: "No. They’re separate apps, and their balances aren’t shared. You top up Likee in @StarsPaymee_bot and buy BIGO diamonds on GemPay." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  keywords: ["bigo kimni id siga almaz","bigo strimerga donat","bigo efirga sovga","bigo live olmos kimning id siga","bigo live diamond somda","bigo id qayerda","bigo live sovga yuborish","бигo алмазы на чей id","bigo live донат стримеру","bigo live пополнить алмазы","бигo подарок в эфире"],
  howToSteps: [
    { name: "ID’ni nusxalang", text: "BIGO ilovasida Me bo‘limini oching, nikingiz ostidagi BIGO ID’ni ko‘chirib oling. U 7–10 raqamdan iborat va @ belgisisiz yoziladi." },
    { name: "Botni oching", text: "GemPay’ning BIGO LIVE sahifasi yoki @Gempayuz_bot." },
    { name: "ID’ni kiriting va nikni tekshiring", text: "bot nikni bepul ko‘rsatadi. Chiqqan nik boshlovchiniki emas, sizniki bo‘lishi kerak." },
    { name: "Paketni tanlang", text: "oldingi bo‘limda hisoblagan farqni qoplaydigan nominalni oling." },
    { name: "So‘mda to‘lang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Payme, Paynet va Visa/Mastercard bu xaridda ishlamaydi." },
    { name: "Hamyonni tekshiring", text: "olmos odatda taxminan 3 daqiqada tushadi. Uni Me → Wallet’da ko‘rasiz." },
  ],
  locales: {
    uz: {
      title: "BIGO LIVE’da sovg‘a uchun olmos kimning ID’siga olinadi?",
      excerpt: "Sovg‘a uchun olmosni o‘z BIGO ID’ingizga oling: boshlovchining ID’siga tushgan olmos sovg‘a hisoblanmaydi va Beans’ga aylanmaydi. Maqolada ikki holat jadvali, yetishmagan olmos hisobi va so‘mda to‘ldirish qadamlari bor.",
      metaTitle: "BIGO LIVE’da sovg‘a uchun olmos kimning ID’siga olinadi?",
      metaDescription: "Sovg‘a uchun olmosni o‘z BIGO ID’ingizga oling: boshlovchining ID’siga tushgan olmos sovg‘a hisoblanmaydi va Beans’ga aylanmaydi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "BIGO LIVE: на чей ID покупать алмазы, чтобы отправить подарок?",
      excerpt: "Покупайте алмазы на свой BIGO ID: Diamond на ID ведущего не считаются подарком и не превращаются в Beans. В статье — таблица двух случаев, расчёт недостающих алмазов и пополнение в сумах.",
      metaTitle: "BIGO LIVE: на чей ID покупать алмазы",
      metaDescription: "Покупайте алмазы на свой BIGO ID: Diamond на ID ведущего не считаются подарком и не превращаются в Beans.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "BIGO LIVE gifts: whose ID should you buy diamonds for?",
      excerpt: "Buy diamonds to your own BIGO ID. Diamonds topped up to a host’s ID don’t count as a gift and don’t turn into Beans. This guide covers both cases, how to work out your shortfall and how to pay in som.",
      metaTitle: "BIGO LIVE gifts: whose ID should you buy diamonds for?",
      metaDescription: "Buy diamonds to your own BIGO ID. Diamonds topped up to a host’s ID don’t count as a gift and don’t turn into Beans.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
