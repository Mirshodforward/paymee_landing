import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "codm-80-420-cp-narxi-somda";

/**
 * Call of Duty: Mobile’da 80 CP necha so‘m? 420 CP-chi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-21): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Call of Duty: Mobile o‘yinchisi «80 cp necha som» yoki «420 cp narxi» deb qidirib, eng yaqin mavjud paketni, so‘mdagi narxini va hisobiga qancha CP tushishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-21):
 *   https://www.callofduty.com/mobile/community-sweepstakes
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>80 CP necha so‘m turishini bilish uchun GemPay botida 114 CP paketining narxini tekshiring. 420 CP kerak bo‘lsa, 460 CP paketini qidiring. Garena SG/MY uchun 2026-yil 10-dekabrdagi ro‘yxatda eng yaqin yetarli paketlar shular edi. Bugungi narx va hisobga tushadigan jami CP botda ko‘rsatiladi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#80-cp-necha-som-va", label: "80 CP necha so‘m va 420 CP narxi qancha?" },
          { href: "#gempay-paketlari-qaysi-akkauntlarga-mos", label: "GemPay paketlari qaysi akkauntlarga mos?" },
          { href: "#80-va-420-cp-uchun", label: "80 va 420 CP uchun eng yaqin paketlar" },
          { href: "#balansda-cp-bolsa-qaysi-paket", label: "Balansda CP bo‘lsa, qaysi paket yetadi?" },
          { href: "#100-cp-tannarxini-qanday-solishtirish", label: "100 CP tannarxini qanday solishtirish mumkin?" },
          { href: "#bonus-cp-jami-miqdorga-kiradimi", label: "Bonus CP jami miqdorga kiradimi?" },
          { href: "#bugungi-cp-narxini-botda-qanday", label: "Bugungi CP narxini botda qanday tekshirish mumkin?" },
          { href: "#tolovdan-keyin-qancha-cp-tushganini", label: "To‘lovdan keyin qancha CP tushganini tekshirish" },
        ]}
      />
      <h2 id="80-cp-necha-som-va">80 CP necha so‘m va 420 CP narxi qancha?</h2>
      <p>Call of Duty: Mobile o‘yinidagi CP (COD Points) narxini qidirganda 80 va 420 CP kabi miqdorlar uchraydi. Ular boshqa versiya yoki do‘kondagi takliflarga tegishli bo‘lishi mumkin. GemPay’da aynan shu miqdordagi paketlar hozir mavjudligi tasdiqlanmagan.</p>
      <p>Agar o‘yinda 80 CP sarflamoqchi bo‘lsangiz va balansingiz bo‘sh bo‘lsa, avval botdagi eng kichik yetarli paketni toping. Masalan, u 114 CP bo‘lsa, kartangizdan shu paketning to‘liq narxi yechiladi. Hisobingizga 114 CP tushadi va 80 CP sarflagach, 34 CP qoladi.</p>
      <p>420 CP uchun ham xarajatni shu usulda aniqlaysiz. Agar eng yaqin yetarli paket 460 CP bo‘lsa, to‘lov oynasidagi 460 CP narxini hisobga oling. Paket narxini 420 CP’ga mutanosib ravishda kamaytirib hisoblasangiz, xarid uchun ajratgan pulingiz yetmay qolishi mumkin.</p>
      <p>2026-yil 21-dekabr holatiga <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">Garena’ning Call of Duty: Mobile sahifasida</a> amaldagi paketlar va ularning so‘mdagi narxlarini tasdiqlash imkoni bo‘lmadi. GemPay’dagi joriy narx botda ko‘rsatiladi.</p>
      <h2 id="gempay-paketlari-qaysi-akkauntlarga-mos">GemPay paketlari qaysi akkauntlarga mos?</h2>
      <p>GemPay faqat <b>Call of Duty: Mobile Garena SG/MY</b> akkauntlarini to‘ldiradi. Global (Activision) versiyasida o‘ynasangiz, CP narxini o‘yin ichidagi do‘kondan tekshiring.</p>
      <p>O‘zbekistonda yashashingiz yoki so‘mda to‘lamoqchi ekaningiz o‘yin versiyasini aniqlash uchun yetarli emas. Bir xil nomdagi o‘yinning turli versiyalarida paketlar, narxlar va taklif shartlari farq qilishi mumkin.</p>
      <CompareTable
        headers={["Akkaunt versiyasi", "Narxni qayerdan tekshirish kerak?", "Xariddan oldingi tekshiruv"]}
        rows={[
          ["Garena SG/MY", "GemPay botidan", "Player ID bo‘yicha chiqqan nikni solishtiring"],
          ["Global (Activision)", "O‘yin ichidagi do‘kondan", "O‘z akkauntingizdagi takliflarni ko‘ring"],
          ["Versiya noma’lum", "Avval o‘yin versiyasini aniqlang", "Moslikni aniqlamaguncha to‘lamang"],
        ]}
      />
      <p>GemPay ma’lumotiga ko‘ra, Garena SG/MY va Global alohida serverlarda ishlaydi. Bir versiyadagi CP ikkinchisiga o‘tmaydi. Shu sababli Garena uchun ko‘rsatilgan paketni olib, keyin Global akkauntga o‘tkazishni rejalashtirmang.</p>
      <p>Akkauntingiz qaysi versiyaga tegishli ekanini bilmasangiz, <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM Garena yoki Global ekanini aniqlash</Link> qo‘llanmasidagi tekshiruvlardan boshlang.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="80-va-420-cp-uchun">80 va 420 CP uchun eng yaqin paketlar</h2>
      <p>GemPay sahifasida 2026-yil 10-dekabr kuni Garena SG/MY uchun 114, 230, 460, 690, 1 150, 2 300 CP va undan yuqori paketlar ko‘rsatilgan. Provayder bu ro‘yxatni yangilab turadi.</p>
      <p>Quyidagi jadvalda boshlang‘ich balans 0 CP deb olingan. Eng yaqin paket deganda kerakli miqdorni to‘liq qoplaydigan eng kichik paket tushuniladi.</p>
      <CompareTable
        headers={["Kerakli miqdor", "Ro‘yxatdagi eng yaqin yetarli paket", "Hisobga tushadigan jami CP", "Sarflagach qoladi", "Yakuniy to‘lov", "Ro‘yxat tekshirilgan sana"]}
        rows={[
          ["80 CP", "114 CP", "114 CP", "34 CP", "Narx botda ko‘rsatiladi", "2026-yil 10-dekabr"],
          ["420 CP", "460 CP", "460 CP", "40 CP", "Narx botda ko‘rsatiladi", "2026-yil 10-dekabr"],
        ]}
      />
      <p>Jadvaldagi sana paketlar ro‘yxatiga tegishli. Shu kundagi so‘m narxlari tasdiqlanmagan. Bugun xarid qilayotganda botdagi paket miqdori va yakuniy summani qayta tekshiring.</p>
      <h3>80 CP uchun 114 CP paketi</h3>
      <p>Agar botda 114 CP eng kichik yetarli paket bo‘lib turgan bo‘lsa, hisob oddiy. 114 − 80 = <b>34 CP</b> qoladi. Ro‘yxatda kichikroq paket ham paydo bo‘lgan bo‘lsa, uning miqdori 80 CP’ga yetishini tekshiring.</p>
      <h3>420 CP uchun 460 CP paketi</h3>
      <p>Balans bo‘sh bo‘lsa, bitta 230 CP paketi bilan yana 190 CP yetishmaydi. 460 CP paketidan esa 420 CP sarflangach, <b>40 CP</b> qoladi. Ikkita 230 CP paketining jami narxini ham solishtirish mumkin.</p>
      <p>Garena SG/MY akkauntlari uchun <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a>.</p>
      <h2 id="balansda-cp-bolsa-qaysi-paket">Balansda CP bo‘lsa, qaysi paket yetadi?</h2>
      <p>O‘yindagi buyum 420 CP turishi hisobingizga yana 420 CP qo‘shishingiz kerakligini anglatmaydi. Oldingi xariddan qolgan CP’ni hisobga olsangiz, kichikroq paket ham yetishi mumkin.</p>
      <Steps>
        <Step title={"Buyum narxini aniqlang"}>o‘yinda olmoqchi bo‘lgan buyumingiz qancha CP turishini ko‘ring.</Step>
        <Step title={"Balansni tekshiring"}>xarid qilmoqchi bo‘lgan akkauntingizdagi CP miqdorini yozib oling.</Step>
        <Step title={"Yetishmayotgan miqdorni toping"}>buyum narxidan mavjud balansni ayiring. Balans yetarli bo‘lsa, qo‘shimcha xarid kerak emas.</Step>
        <Step title={"Paketni tanlang"}>botdagi takliflar orasidan yetishmayotgan CP’ni to‘liq qoplaydiganlarini ajrating.</Step>
        <Step title={"Qoldiqni hisoblang"}>mavjud balansga paketdagi jami CP’ni qo‘shing va rejalashtirilgan xarajatni ayiring.</Step>
      </Steps>
      <h3>Balansda 200 CP bor, buyum 420 CP turadi</h3>
      <p>Shartli misolda 420 − 200 = 220 CP yetishmaydi. Agar botda 230 CP paketi mavjud bo‘lsa, xaridga shu miqdor yetadi.</p>
      <ul>
        <li>Boshlang‘ich balans — 200 CP.</li>
        <li>Paketdan tushadigan miqdor — 230 CP.</li>
        <li>To‘ldirilgan balans — 430 CP.</li>
        <li>Buyum olingandan keyingi qoldiq — 10 CP.</li>
      </ul>
      <p>Bunday vaziyatda avval 230 CP paketining so‘mdagi narxini tekshiring. Buyum narxi 420 CP bo‘lgani uchun darhol 460 CP paketini tanlashga hojat yo‘q.</p>
      <h3>Balansda 30 CP bor, buyum 80 CP turadi</h3>
      <p>Bu shartli misolda yana 50 CP kerak. Botdagi eng kichik paket 114 CP bo‘lsa, to‘ldirishdan keyin 30 + 114 = 144 CP yig‘iladi. Buyumni olganingizdan so‘ng 144 − 80 = <b>64 CP</b> qoladi.</p>
      <p>Quyidagi jadval bir xil narxdagi buyum uchun boshlang‘ich balans paket tanlovini qanday o‘zgartirishini ko‘rsatadi. Hisobda 2026-yil 10-dekabrdagi paketlardan foydalanilgan.</p>
      <CompareTable
        headers={["Buyum narxi", "Mavjud balans", "Yetishmaydi", "Mos paket", "Xariddan keyingi qoldiq"]}
        rows={[
          ["420 CP", "0 CP", "420 CP", "460 CP", "40 CP"],
          ["420 CP", "200 CP", "220 CP", "230 CP", "10 CP"],
          ["420 CP", "310 CP", "110 CP", "114 CP", "4 CP"],
          ["420 CP", "420 CP", "0 CP", "Xarid kerak emas", "0 CP"],
        ]}
      />
      <h2 id="100-cp-tannarxini-qanday-solishtirish">100 CP tannarxini qanday solishtirish mumkin?</h2>
      <p>Paket tanlashda kartangizdan yechiladigan jami summa va har 100 CP uchun sarflaydigan pulingizni alohida hisoblang. Katta paketda har 100 CP arzonroq tushishi mumkin, ammo bugungi xaridingiz uchun ko‘proq pul sarflashingizga to‘g‘ri keladi.</p>
      <p><b>100 CP tannarxi = paketning yakuniy narxi ÷ paketdagi jami CP × 100.</b></p>
      <p>Masalan, botdagi 114 CP paketining so‘mdagi narxini 114 ga bo‘ling va natijani 100 ga ko‘paytiring. Keyin 460 CP paketining narxini 460 ga bo‘lib, 100 ga ko‘paytiring. Endi ikkala natijani bir xil miqdor bo‘yicha solishtira olasiz.</p>
      <h3>Ikkita 230 CP yoki bitta 460 CP</h3>
      <p>230 CP paketining narxini A, 460 CP paketining narxini B deb olaylik. Kichik paketni bir xil narxda ikki marta olish mumkin deb faraz qilamiz.</p>
      <CompareTable
        headers={["Variant", "Jami CP", "Jami xarajat", "420 CP sarflangach qoladi"]}
        rows={[
          ["2 × 230 CP", "460 CP", "2 × A", "40 CP"],
          ["1 × 460 CP", "460 CP", "B", "40 CP"],
        ]}
      />
      <ul>
        <li>2 × A qiymati B dan kichik bo‘lsa, ikkita 230 CP paketi kamroq pul talab qiladi.</li>
        <li>B qiymati 2 × A dan kichik bo‘lsa, bitta 460 CP paketi arzonroq tushadi.</li>
        <li>Summalar teng bo‘lsa, ikkala variantda ham bir xil pulga 460 CP olasiz.</li>
      </ul>
      <p>Agar taklif birinchi xaridga bog‘liq bo‘lsa, ikkinchi paketga ham o‘sha bonus berilishini oldindan hisobga kiritmang. Ikkinchi buyurtmadagi jami CP va narxni alohida tekshiring.</p>
      <h2 id="bonus-cp-jami-miqdorga-kiradimi">Bonus CP jami miqdorga kiradimi?</h2>
      <p>GemPay ma’lumotiga ko‘ra, katta paketlarga bonus CP qo‘shilgan bo‘lishi mumkin. Paketga biriktirilgan bonus asosiy miqdor bilan birga balansga tushadi. O‘yinda bonus alohida qatorda ko‘rinmaydi.</p>
      <p>Agar buyurtmada jami 460 CP deb yozilgan bo‘lsa, kutiladigan balansni shu raqam bilan hisoblang. Paket tarkibidagi bonusni yana bir marta qo‘shsangiz, hisobingizdagi kutilgan miqdor ortiqcha chiqadi.</p>
      <p>Masalan, boshlang‘ich balansingiz 60 CP bo‘lsin. Buyurtmada jami 460 CP ko‘rsatilgan bo‘lsa va shu orada boshqa xarid qilmasangiz, yangi balans 60 + 460 = <b>520 CP</b> bo‘lishi kerak.</p>
      <p>Ayrim bonuslar faqat aksiya davrida yoki birinchi xaridda beriladi. 114 va 460 CP paketlarining aynan qancha qismi bonus ekani tasdiqlanmagan. Shuning uchun paket tavsifidagi jami miqdorga qarang.</p>
      <Notice label={"Muhim"}>Qancha CP tushganini aniqlash uchun yangi balansdan eski balansni ayiring. Shu orada CP sarflagan bo‘lsangiz, sarflangan miqdorni natijaga qo‘shing.</Notice>
      <h2 id="bugungi-cp-narxini-botda-qanday">Bugungi CP narxini botda qanday tekshirish mumkin?</h2>
      <p>Garena SG/MY akkauntingizga mos paketlarni va ularning so‘mdagi narxini to‘lovni tasdiqlashdan oldin ko‘rishingiz mumkin.</p>
      <Steps>
        <Step title={"Player ID’ni toping"}>o‘yinning o‘ng yuqori burchagidagi tishli g‘ildirakni bosing. Settings → User Settings bo‘limiga o‘ting. Pastdagi «Legal and Privacy» yonidan Player ID’ni ko‘chirib oling.</Step>
        <Step title={"CODM bo‘limini oching"}><a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">GemPay botiga</a> o‘ting va Player ID’ni kiriting. Server yoki platforma uchun alohida maydon yo‘q.</Step>
        <Step title={"Nikni tekshiring"}>bot ko‘rsatgan nomni o‘yindagi profilingiz bilan solishtiring. Boshqa nom chiqsa, to‘lovni davom ettirmang.</Step>
        <Step title={"Yetarli paketni toping"}>balansingizni hisobga olib, kerakli miqdorni qoplaydigan takliflarni ko‘ring. Har birining jami CP miqdori va so‘mdagi narxini yozib oling.</Step>
        <Step title={"To‘lov usulini tanlang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalanish mumkin.</Step>
        <Step title={"Yakuniy summani solishtiring"}>tasdiqlashdan oldin nik, paket va yechiladigan summani yana bir marta tekshiring.</Step>
      </Steps>
      <p>GemPay’da CODM CP uchun Payme, Paynet va Visa/Mastercard orqali to‘lov qabul qilinmaydi. Telegram Stars’ni CP’ga almashtirish imkoniyati tasdiqlanmagan.</p>
      <p>Buyurtma uchun faqat Player ID kerak. Parol, SMS kodi yoki Google va Facebook hisobingizga kirish ma’lumotlarini hech kimga bermang.</p>
      <p>Birinchi xarid uchun <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">Call of Duty: Mobile CP sotib olish tartibi</Link> bilan tanishishingiz mumkin. Boshqa o‘yinlarda qanday ma’lumot so‘ralishi <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish qo‘llanmasida</Link> tushuntirilgan.</p>
      <h2 id="tolovdan-keyin-qancha-cp-tushganini">To‘lovdan keyin qancha CP tushganini tekshirish</h2>
      <p>Buyurtma berishdan oldingi balansni yozib qo‘ying. CP kelgach, o‘yindagi qoldiqni quyidagi hisob bilan solishtiring.</p>
      <p><b>Kutiladigan balans = avvalgi CP + paketdagi jami CP − shu orada sarflangan CP.</b></p>
      <p>Masalan, hisobda 30 CP bor edi. 114 CP tushgach, 80 CP sarfladingiz. Balansda 64 CP qolsa, paket to‘liq tushgan bo‘ladi. Faqat oxirgi qoldiqqa qarasangiz, qancha CP kelganini aniqlash qiyin.</p>
      <p>GemPay ma’lumotiga ko‘ra, CP odatda taxminan 3 daqiqada tushadi. Yetkazish muddati bo‘yicha ma’lumot 2026-yil 10-dekabrda tekshirilgan.</p>
      <p>Balans yangilanmasa, quyidagi tartibda tekshiring.</p>
      <ul>
        <li>O‘yindan chiqib, qayta kiring.</li>
        <li>Buyurtmadagi Player ID va nikni hozir ochiq turgan akkaunt bilan solishtiring.</li>
        <li>Paketdagi jami CP’ni tekshiring va bonusni ikki marta hisoblamaganingizga ishonch hosil qiling.</li>
        <li>Muammo qolsa, qayta to‘lov qilmang. Buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing.</li>
      </ul>
      <p>GemPay qoidalariga ko‘ra, buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan CP qaytarilmaydi.</p>
      <p>Ishlatilmagan CP keyingi mavsumga o‘tadi. Masalan, 460 CP olib, 420 CP sarflagan bo‘lsangiz, qolgan 40 CP’ni keyingi xaridingizda hisobga oling. Battle Pass olishni rejalashtirsangiz, uning o‘yin do‘konidagi narxini ham tekshiring. CP tushishi bilan Battle Pass avtomatik ochilmaydi.</p>
      <p>Garena SG/MY akkauntingiz uchun balansga yetishmayotgan miqdorni hisoblagach, <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a> orqali joriy takliflarni solishtirishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://www.callofduty.com/mobile/community-sweepstakes", label: "Call of Duty®: Mobile | Community Sweepstakes" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Bugungi narxda menga yaqin paket qaysi va undan qancha CP tushadi?", answer: "2026-yil 10-dekabrdagi GemPay ro‘yxatida 80 CP uchun 114 CP, 420 CP uchun 460 CP mos kelgan. Bugungi takliflarni botdan tekshiring. Hisobga tanlangan paket tavsifida ko‘rsatilgan jami CP tushadi." },
  { question: "GemPay’da aynan 80 CP yoki 420 CP olish mumkinmi?", answer: "Garena SG/MY uchun bu miqdordagi paketlarning hozir mavjudligi tasdiqlanmagan. Botdagi ro‘yxatdan balansingizga yetishmayotgan CP’ni qoplaydigan taklifni qidiring." },
  { question: "114 CP olsam, 80 CP sarflaganimdan keyin qancha qoladi?", answer: "Boshlang‘ich balansingiz bo‘sh bo‘lsa, 34 CP qoladi. Oldindan hisobingizda CP bo‘lsa, u ham shu qoldiqqa qo‘shiladi." },
  { question: "420 CP kerak bo‘lsa, ikkita 230 CP olgan arzonmi?", answer: "Buni botdagi joriy narxlar belgilaydi. Ikkala kichik paketning jami to‘lovini bitta 460 CP narxi bilan solishtiring va ikkinchi xaridda bonus shartlari o‘zgarmasligini tekshiring." },
  { question: "Nega boshqa do‘konda 80 CP bor, GemPay’da esa boshqa miqdor chiqadi?", answer: "O‘yin versiyasi va provayderga qarab paketlar farq qilishi mumkin. GemPay’dagi Call of Duty: Mobile takliflari Garena SG/MY akkauntlariga mo‘ljallangan." },
  { question: "460 CP paketiga bonus keyinroq tushadimi?", answer: "Paketga biriktirilgan bonus umumiy balans bilan birga tushadi. Aynan 460 CP tarkibidagi bonus miqdori tasdiqlanmagan, shuning uchun buyurtmada yozilgan jami CP’ni hisobga oling." },
  { question: "Global akkauntimga GemPay orqali CP olsam bo‘ladimi?", answer: "Yo‘q, GemPay Global (Activision) akkauntlarini qo‘llab-quvvatlamaydi. Shu versiyada o‘ynasangiz, o‘yin ichidagi do‘kondan CP takliflarini tekshiring." },
  { question: "CP narxini pul to‘lamasdan ko‘rsam bo‘ladimi?", answer: "Ha. Garena SG/MY akkauntingizning Player ID’sini kiritib, nikni tekshirgach, paketlar va so‘mdagi summalarni ko‘rishingiz mumkin." },
  { question: "Pul yechildi, lekin CP ko‘rinmayapti. Yana to‘laymi?", answer: "Qayta to‘lamang. O‘yinni qayta oching, Player ID va buyurtmadagi miqdorni tekshiring. CP kelmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga murojaat qiling." },
  { question: "Ortib qolgan CP mavsum tugaganda yo‘qoladimi?", answer: "CP muddatsiz. Qoldiq keyingi mavsumda ham hisobingizda saqlanadi va uni keyingi xaridingizga ishlatishingiz mumkin." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Чтобы узнать, сколько стоят 80 CP в сумах, проверьте цену пакета на 114 CP в боте GemPay. Если нужно 420 CP, посмотрите пакет на 460 CP. По списку от 10 декабря 2026 года это были минимальные подходящие пакеты для Garena SG/MY. Актуальные цены и количество CP к зачислению указаны в боте.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#80-cp-necha-som-va", label: "Сколько стоят 80 и 420 CP в Call of Duty: Mobile?" },
          { href: "#gempay-paketlari-qaysi-akkauntlarga-mos", label: "Для каких аккаунтов подходят пакеты GemPay?" },
          { href: "#80-va-420-cp-uchun", label: "Какие пакеты выбрать, если нужно 80 или 420 CP?" },
          { href: "#balansda-cp-bolsa-qaysi-paket", label: "Какого пакета хватит, если на балансе уже есть CP?" },
          { href: "#100-cp-tannarxini-qanday-solishtirish", label: "Как сравнить стоимость 100 CP в разных пакетах?" },
          { href: "#bonus-cp-jami-miqdorga-kiradimi", label: "Входят ли бонусные CP в общее количество?" },
          { href: "#bugungi-cp-narxini-botda-qanday", label: "Как узнать сегодняшнюю цену CP в боте?" },
          { href: "#tolovdan-keyin-qancha-cp-tushganini", label: "Как проверить, сколько CP зачислили после оплаты?" },
        ]}
      />
      <h2 id="80-cp-necha-som-va">Сколько стоят 80 и 420 CP в Call of Duty: Mobile?</h2>
      <p>При поиске цен на CP (COD Points) в Call of Duty: Mobile можно встретить предложения на 80 и 420 CP. Они могут относиться к другой версии игры или другому магазину. Наличие пакетов именно на 80 и 420 CP в GemPay сейчас не подтверждено.</p>
      <p>Допустим, вы хотите потратить в игре 80 CP, а на балансе ничего нет. Найдите в боте самый маленький пакет, которого хватит на покупку. Если это 114 CP, с карты спишется полная стоимость пакета. На игровой счёт поступит 114 CP, после покупки останется 34 CP.</p>
      <p>Расходы на покупку за 420 CP рассчитываются так же. Если минимальный подходящий пакет содержит 460 CP, ориентируйтесь на его цену в окне оплаты. Если пересчитать стоимость пакета пропорционально 420 CP, отложенных денег может не хватить.</p>
      <p>По состоянию на 21 декабря 2026 года подтвердить актуальный список пакетов и цены в сумах на <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">сайте Call of Duty: Mobile Garena</a> не удалось. Текущую стоимость пополнения через GemPay можно узнать в боте.</p>
      <h2 id="gempay-paketlari-qaysi-akkauntlarga-mos">Для каких аккаунтов подходят пакеты GemPay?</h2>
      <p>Через GemPay можно пополнить только аккаунты <b>Call of Duty: Mobile Garena SG/MY</b>. Если вы играете в Global (Activision), проверьте стоимость CP во внутриигровом магазине.</p>
      <p>По месту жительства и валюте оплаты определить версию игры нельзя. Даже если вы живёте в Узбекистане и планируете платить в сумах, сначала уточните, какая версия установлена у вас. Набор пакетов, цены и условия предложений могут различаться.</p>
      <CompareTable
        headers={["Версия аккаунта", "Где посмотреть цену", "Что проверить перед покупкой"]}
        rows={[
          ["Garena SG/MY", "В боте GemPay", "Сверьте ник, который появился после ввода Player ID"],
          ["Global (Activision)", "Во внутриигровом магазине", "Посмотрите предложения для своего аккаунта"],
          ["Версия неизвестна", "Сначала определите версию игры", "Отложите оплату, пока не убедитесь, что аккаунт подходит"],
        ]}
      />
      <p>По информации GemPay, Garena SG/MY и Global работают на разных серверах. Перенести CP из одной версии в другую нельзя. Поэтому покупать пакет для Garena в расчёте на последующий перевод CP на аккаунт Global не стоит.</p>
      <p>Если сомневаетесь, начните с <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">инструкции по определению версии CODM — Garena или Global</Link>.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="80-va-420-cp-uchun">Какие пакеты выбрать, если нужно 80 или 420 CP?</h2>
      <p>10 декабря 2026 года на странице GemPay для Garena SG/MY были указаны пакеты на 114, 230, 460, 690, 1 150, 2 300 CP и более. Поставщик периодически обновляет список.</p>
      <p>В таблице расчёты приведены для начального баланса 0 CP. Под минимальным подходящим пакетом подразумевается самый маленький пакет из списка, которого достаточно для запланированной покупки.</p>
      <CompareTable
        headers={["Нужно", "Минимальный подходящий пакет из списка", "Всего к зачислению", "Остаток после покупки", "Сумма к оплате", "Дата проверки списка"]}
        rows={[
          ["80 CP", "114 CP", "114 CP", "34 CP", "Цена указана в боте", "10 декабря 2026 года"],
          ["420 CP", "460 CP", "460 CP", "40 CP", "Цена указана в боте", "10 декабря 2026 года"],
        ]}
      />
      <p>Дата в таблице относится к списку пакетов. Цены в сумах на тот день не подтверждены. Перед покупкой проверьте, сколько CP доступно в каждом пакете сейчас и какую сумму бот предложит оплатить.</p>
      <h3>Пакет на 114 CP для покупки за 80 CP</h3>
      <p>Если 114 CP по-прежнему остаётся минимальным подходящим пакетом в боте, после покупки у вас останется 114 − 80 = <b>34 CP</b>. Если в списке появился пакет поменьше, посмотрите, хватит ли его на покупку за 80 CP.</p>
      <h3>Пакет на 460 CP для покупки за 420 CP</h3>
      <p>При нулевом балансе после пополнения на 230 CP вам будет не хватать ещё 190 CP. Если взять пакет на 460 CP и потратить 420 CP, останется <b>40 CP</b>. Для сравнения посчитайте, во сколько обойдутся два пакета по 230 CP.</p>
      <p>Для аккаунтов Garena SG/MY <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">пакеты CODM CP и цены можно посмотреть на странице GemPay</a>.</p>
      <h2 id="balansda-cp-bolsa-qaysi-paket">Какого пакета хватит, если на балансе уже есть CP?</h2>
      <p>Если предмет в игре стоит 420 CP, пополнять счёт на все 420 CP может быть необязательно. С учётом остатка от предыдущей покупки вам, возможно, хватит меньшего пакета.</p>
      <Steps>
        <Step title={"Узнайте цену предмета"}>посмотрите в игре, сколько CP стоит то, что вы хотите купить.</Step>
        <Step title={"Проверьте баланс"}>запишите количество CP на аккаунте, с которого собираетесь совершить покупку.</Step>
        <Step title={"Рассчитайте, сколько не хватает"}>вычтите текущий баланс из цены предмета. Если CP уже достаточно, пополнять счёт не нужно.</Step>
        <Step title={"Подберите пакет"}>найдите в боте предложения, которые полностью покрывают недостающую сумму в CP.</Step>
        <Step title={"Посчитайте остаток"}>прибавьте к текущему балансу все CP из пакета и вычтите стоимость предмета.</Step>
      </Steps>
      <h3>На балансе 200 CP, предмет стоит 420 CP</h3>
      <p>В этом условном примере вам не хватает 420 − 200 = 220 CP. Если в боте доступен пакет на 230 CP, его будет достаточно.</p>
      <ul>
        <li>Начальный баланс — 200 CP.</li>
        <li>Пополнение — 230 CP.</li>
        <li>Баланс после зачисления — 430 CP.</li>
        <li>Остаток после покупки предмета — 10 CP.</li>
      </ul>
      <p>В таком случае сначала узнайте цену пакета на 230 CP в сумах. Выбирать пакет на 460 CP только потому, что предмет стоит 420 CP, нет необходимости.</p>
      <h3>На балансе 30 CP, предмет стоит 80 CP</h3>
      <p>В этом условном примере вам нужно ещё 50 CP. Если самый маленький пакет в боте содержит 114 CP, после пополнения на счёте будет 30 + 114 = 144 CP. После покупки останется 144 − 80 = <b>64 CP</b>.</p>
      <p>В таблице видно, как меняется выбор пакета при разном начальном балансе, хотя цена предмета остаётся прежней. Для расчётов взяты пакеты из списка от 10 декабря 2026 года.</p>
      <CompareTable
        headers={["Цена предмета", "Текущий баланс", "Не хватает", "Подходящий пакет", "Остаток после покупки"]}
        rows={[
          ["420 CP", "0 CP", "420 CP", "460 CP", "40 CP"],
          ["420 CP", "200 CP", "220 CP", "230 CP", "10 CP"],
          ["420 CP", "310 CP", "110 CP", "114 CP", "4 CP"],
          ["420 CP", "420 CP", "0 CP", "Пополнение не требуется", "0 CP"],
        ]}
      />
      <h2 id="100-cp-tannarxini-qanday-solishtirish">Как сравнить стоимость 100 CP в разных пакетах?</h2>
      <p>При выборе пакета полезно отдельно посчитать, сколько денег спишут с карты и во сколько обойдутся каждые 100 CP. В большом пакете цена за 100 CP может оказаться ниже, но на сегодняшнюю покупку придётся потратить больше денег.</p>
      <p><b>Стоимость 100 CP = итоговая цена пакета ÷ общее количество CP в пакете × 100.</b></p>
      <p>Например, разделите цену пакета на 114 CP в сумах на 114 и умножьте результат на 100. Затем разделите цену пакета на 460 CP на 460 и тоже умножьте на 100. Теперь можно сравнить, сколько вы заплатите за одинаковое количество игровой валюты в каждом случае.</p>
      <h3>Два пакета по 230 CP или один на 460 CP</h3>
      <p>Обозначим цену пакета на 230 CP буквой A, а цену пакета на 460 CP — буквой B. Предположим, что маленький пакет можно купить дважды по одинаковой цене.</p>
      <CompareTable
        headers={["Вариант", "Всего CP", "Общие расходы", "Остаток после траты 420 CP"]}
        rows={[
          ["2 × 230 CP", "460 CP", "2 × A", "40 CP"],
          ["1 × 460 CP", "460 CP", "B", "40 CP"],
        ]}
      />
      <ul>
        <li>Если 2 × A меньше B, два пакета по 230 CP обойдутся дешевле.</li>
        <li>Если B меньше 2 × A, выгоднее купить один пакет на 460 CP.</li>
        <li>Если суммы равны, в обоих случаях вы получите 460 CP за одинаковую сумму.</li>
      </ul>
      <p>Если бонус действует только при первой покупке, не закладывайте его в расчёт второго пополнения. Отдельно проверьте цену и общее количество CP во втором заказе.</p>
      <h2 id="bonus-cp-jami-miqdorga-kiradimi">Входят ли бонусные CP в общее количество?</h2>
      <p>По данным GemPay, в крупные пакеты могут входить бонусные CP. Если бонус предусмотрен условиями пакета, он зачисляется на баланс вместе с основной суммой. Отдельной строкой в игре он не отображается.</p>
      <p>Если в заказе указано, что всего вы получите 460 CP, используйте для расчёта именно эту цифру. Если прибавить включённый в пакет бонус ещё раз, ожидаемый баланс окажется завышенным.</p>
      <p>Допустим, до пополнения у вас было 60 CP. В заказе указано 460 CP к зачислению. Если за это время вы ничего не потратили, после пополнения на счёте должно быть 60 + 460 = <b>520 CP</b>.</p>
      <p>Некоторые бонусы доступны только во время акции или при первой покупке. Какая именно часть пакетов на 114 и 460 CP приходится на бонус, не подтверждено. Ориентируйтесь на общее количество CP в описании выбранного предложения.</p>
      <Notice label={"Важно"}>Чтобы узнать, сколько CP поступило на счёт, вычтите прежний баланс из нового. Если за это время вы успели потратить часть CP, прибавьте потраченное количество к результату.</Notice>
      <h2 id="bugungi-cp-narxini-botda-qanday">Как узнать сегодняшнюю цену CP в боте?</h2>
      <p>Посмотреть доступные для аккаунта Garena SG/MY пакеты и их стоимость в сумах можно до подтверждения оплаты.</p>
      <Steps>
        <Step title={"Найдите Player ID"}>нажмите на значок шестерёнки в правом верхнем углу игры. Перейдите в Settings → User Settings. Внизу рядом с «Legal and Privacy» скопируйте Player ID.</Step>
        <Step title={"Откройте раздел CODM"}>перейдите в <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">бот GemPay</a> и введите Player ID. Отдельных полей для сервера и платформы нет.</Step>
        <Step title={"Сверьте ник"}>сравните имя, которое показал бот, с ником в игровом профиле. Если они отличаются, приостановите оформление заказа.</Step>
        <Step title={"Найдите подходящий пакет"}>с учётом текущего баланса выберите предложения, которых хватит на покупку. Запишите общее количество CP и цену в сумах для каждого варианта.</Step>
        <Step title={"Выберите способ оплаты"}>доступны UzCard, HUMO, Click, Uzum Bank и баланс бота GemPay.</Step>
        <Step title={"Проверьте итоговую сумму"}>перед подтверждением ещё раз сверьте ник, выбранный пакет и сумму к списанию.</Step>
      </Steps>
      <p>GemPay не принимает оплату за CODM CP через Payme, Paynet и карты Visa или Mastercard. Возможность обменять Telegram Stars на CP не подтверждена.</p>
      <p>Для оформления заказа достаточно Player ID. Никому не сообщайте пароль, код из SMS или данные для входа в аккаунты Google и Facebook.</p>
      <p>Если пополняете счёт впервые, пригодится <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">инструкция по покупке CP в Call of Duty: Mobile</Link>. Какие данные нужны для других игр, можно узнать из <Link href="/blog/oyin-hisobini-toldirish">руководства по пополнению игровых аккаунтов</Link>.</p>
      <h2 id="tolovdan-keyin-qancha-cp-tushganini">Как проверить, сколько CP зачислили после оплаты?</h2>
      <p>Запишите баланс до оформления заказа. Когда CP поступят на счёт, сравните остаток в игре с результатом расчёта.</p>
      <p><b>Ожидаемый баланс = прежний баланс + все CP из пакета − CP, потраченные за это время.</b></p>
      <p>Например, у вас было 30 CP. После пополнения на 114 CP вы потратили 80 CP. Если осталось 64 CP, пакет зачислен полностью. По одному только конечному остатку трудно определить, сколько игровой валюты вы получили.</p>
      <p>По информации GemPay, зачисление CP обычно занимает около 3 минут. Данные о сроке зачисления проверены 10 декабря 2026 года.</p>
      <p>Если баланс не обновился, проверьте заказ в следующем порядке.</p>
      <ul>
        <li>Выйдите из игры и зайдите снова.</li>
        <li>Сверьте Player ID и ник в заказе с данными открытого сейчас аккаунта.</li>
        <li>Уточните общее количество CP в пакете и убедитесь, что не посчитали бонус дважды.</li>
        <li>Если проблема сохраняется, не платите повторно. Напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</li>
      </ul>
      <p>По правилам GemPay, если заказ не выполнен, деньги возвращают в полном объёме в течение 3 рабочих дней. Уже зачисленные на игровой счёт CP возврату не подлежат.</p>
      <p>Неиспользованные CP переходят в следующий сезон. Например, если вы получили 460 CP и потратили 420 CP, учитывайте оставшиеся 40 CP при следующей покупке. Если планируете приобрести Battle Pass, проверьте его стоимость во внутриигровом магазине. После зачисления CP боевой пропуск автоматически не открывается.</p>
      <p>Когда рассчитаете, сколько CP не хватает на вашем аккаунте Garena SG/MY, сможете <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">сравнить актуальные пакеты CODM CP и цены в боте</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://www.callofduty.com/mobile/community-sweepstakes", label: "Call of Duty®: Mobile | Community Sweepstakes" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Какой пакет мне подойдёт по сегодняшним ценам и сколько CP я получу?", answer: "В списке GemPay от 10 декабря 2026 года для покупки за 80 CP подходил пакет на 114 CP, а для покупки за 420 CP — на 460 CP. Актуальные предложения проверьте в боте. На счёт поступит общее количество CP, указанное в описании выбранного пакета." },
  { question: "Можно ли купить ровно 80 или 420 CP в GemPay?", answer: "Наличие таких пакетов для Garena SG/MY сейчас не подтверждено. Посмотрите в боте, какой из доступных вариантов покроет недостающее количество CP." },
  { question: "Сколько останется, если купить 114 CP и потратить 80 CP?", answer: "Если до пополнения на счёте было 0 CP, останется 34 CP. Если у вас уже были CP, прибавьте их к этому остатку." },
  { question: "Если нужно 420 CP, дешевле купить два пакета по 230 CP?", answer: "Это зависит от актуальных цен в боте. Сравните общую стоимость двух маленьких пакетов с ценой одного на 460 CP и проверьте, сохраняются ли условия бонуса при второй покупке." },
  { question: "Почему в другом магазине есть 80 CP, а в GemPay указано другое количество?", answer: "Размеры пакетов могут различаться в зависимости от версии игры и поставщика. Предложения GemPay для Call of Duty: Mobile рассчитаны на аккаунты Garena SG/MY." },
  { question: "Бонус за покупку 460 CP придёт позже?", answer: "Если в пакет включён бонус, его зачисляют одновременно с основной суммой. Точный размер бонуса в пакете на 460 CP не подтверждён, поэтому ориентируйтесь на итоговое количество CP в заказе." },
  { question: "Можно ли через GemPay купить CP для аккаунта Global?", answer: "Нет, GemPay не поддерживает аккаунты Global (Activision). Предложения для этой версии можно посмотреть в магазине внутри игры." },
  { question: "Можно ли посмотреть цену CP без оплаты?", answer: "Да. Введите Player ID своего аккаунта Garena SG/MY и сверьте ник. После этого можно посмотреть доступные пакеты и их стоимость в сумах." },
  { question: "Деньги списали, но CP не появились. Нужно заплатить ещё раз?", answer: "Повторно платить не нужно. Перезапустите игру, сверьте Player ID и количество CP в заказе. Если пополнение так и не пришло, сообщите номер заказа службе поддержки @StarsPaymeeSupport." },
  { question: "Сгорят ли оставшиеся CP в конце сезона?", answer: "У CP нет срока действия. Остаток сохранится на счёте в следующем сезоне, и вы сможете потратить его на другую покупку." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>For today’s price in Uzbek soums (UZS), check the 114 CP pack in the GemPay bot if you need 80 CP, or the 460 CP pack if you need 420 CP. These were the smallest packs covering each amount on GemPay’s December 10, 2026 list for Garena SG/MY.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#80-cp-necha-som-va", label: "How much are 80 CP and 420 CP in Uzbek soums?" },
          { href: "#gempay-paketlari-qaysi-akkauntlarga-mos", label: "Which Call of Duty: Mobile accounts does GemPay support?" },
          { href: "#80-va-420-cp-uchun", label: "Which packs cover 80 CP and 420 CP?" },
          { href: "#balansda-cp-bolsa-qaysi-paket", label: "Which pack should you buy if you already have CP?" },
          { href: "#100-cp-tannarxini-qanday-solishtirish", label: "How do you compare the cost per 100 CP?" },
          { href: "#bonus-cp-jami-miqdorga-kiradimi", label: "Is bonus CP included in the pack total?" },
          { href: "#bugungi-cp-narxini-botda-qanday", label: "How to check today’s CP prices in the GemPay bot" },
          { href: "#tolovdan-keyin-qancha-cp-tushganini", label: "How to check how much CP you received after paying" },
        ]}
      />
      <h2 id="80-cp-necha-som-va">How much are 80 CP and 420 CP in Uzbek soums?</h2>
      <p>When looking up Call of Duty: Mobile CP (COD Points) prices, you may come across packs containing 80 or 420 CP. These offers may belong to a different version of the game or a different store. Availability of packs containing exactly 80 or 420 CP on GemPay hasn’t been confirmed.</p>
      <p>If you want to spend 80 CP in the game and your balance is empty, look for the smallest available pack that covers the purchase. If that’s the 114 CP pack, you’ll pay its full price. You’ll receive 114 CP and have 34 CP left after spending 80 CP.</p>
      <p>The same calculation applies to a 420 CP purchase. If the smallest suitable pack contains 460 CP, use the full price of that pack when planning your budget. Estimating the cost of 420 CP as a fraction of the pack price could leave you short at checkout.</p>
      <p>As of December 21, 2026, the current pack sizes and their prices in Uzbek soums couldn’t be verified on <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">Garena’s Call of Duty: Mobile website</a>. GemPay displays its current prices in the bot.</p>
      <h2 id="gempay-paketlari-qaysi-akkauntlarga-mos">Which Call of Duty: Mobile accounts does GemPay support?</h2>
      <p>GemPay supports <b>Call of Duty: Mobile Garena SG/MY</b> accounts only. If you play the Global version published by Activision, check CP prices in your in-game store.</p>
      <p>Living in Uzbekistan or paying in soums doesn’t tell you which version of the game you have. Pack sizes, prices and promotional terms can vary between versions of Call of Duty: Mobile.</p>
      <CompareTable
        headers={["Account version", "Where to check prices", "What to check before paying"]}
        rows={[
          ["Garena SG/MY", "GemPay bot", "Match the nickname returned for your Player ID with your in-game name"],
          ["Global (Activision)", "In-game store", "Review the offers available on your account"],
          ["Unknown", "Identify your game version first", "Wait until you’ve confirmed compatibility"],
        ]}
      />
      <p>According to GemPay, Garena SG/MY and Global run on separate servers, and CP doesn’t transfer between the two versions. Don’t buy a Garena pack expecting to move the CP to a Global account later.</p>
      <p>If you’re unsure which version you play, follow the checks in our guide to <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">identifying CODM Garena and Global accounts</Link>.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="80-va-420-cp-uchun">Which packs cover 80 CP and 420 CP?</h2>
      <p>On December 10, 2026, GemPay listed packs of 114, 230, 460, 690, 1 150 and 2 300 CP, along with larger options for Garena SG/MY. The provider updates the selection periodically.</p>
      <p>The table below assumes you’re starting with 0 CP. For each purchase, it shows the smallest pack on that list containing enough CP to cover the full amount.</p>
      <CompareTable
        headers={["CP needed", "Smallest suitable pack", "Total CP credited", "CP left after spending", "Total payment", "Pack list checked"]}
        rows={[
          ["80 CP", "114 CP", "114 CP", "34 CP", "See price in bot", "December 10, 2026"],
          ["420 CP", "460 CP", "460 CP", "40 CP", "See price in bot", "December 10, 2026"],
        ]}
      />
      <p>The date in the table applies to the pack selection. Prices in Uzbek soums for that day haven’t been verified. Before buying today, check both the amount of CP offered and the final payment shown in the bot.</p>
      <h3>A 114 CP pack for an 80 CP purchase</h3>
      <p>If 114 CP is still the smallest suitable pack in the bot, the calculation is straightforward. You’ll have 114 − 80 = <b>34 CP</b> left. If a smaller pack has become available, check whether it contains at least 80 CP.</p>
      <h3>A 460 CP pack for a 420 CP purchase</h3>
      <p>Starting with an empty balance, a single 230 CP pack would leave you 190 CP short. A 460 CP pack would leave you with <b>40 CP</b> after spending 420 CP. You can also compare the combined price of two 230 CP packs.</p>
      <p>GemPay lists <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP packs and prices</a> for Garena SG/MY accounts.</p>
      <h2 id="balansda-cp-bolsa-qaysi-paket">Which pack should you buy if you already have CP?</h2>
      <p>An item priced at 420 CP doesn’t necessarily require a 420 CP top-up. If you have CP left from an earlier purchase, a smaller pack may cover the difference.</p>
      <Steps>
        <Step title={"Check the item price"}>find the CP price of the item you want in the game.</Step>
        <Step title={"Check your balance"}>write down how much CP you have on the account you’ll use for the purchase.</Step>
        <Step title={"Calculate how much you need"}>subtract your existing balance from the item price. If you already have enough CP, you can skip the top-up.</Step>
        <Step title={"Find a suitable pack"}>look through the offers in the bot and identify the packs that cover the shortfall.</Step>
        <Step title={"Calculate your remaining balance"}>add the total CP in the pack to your existing balance, then subtract the amount you plan to spend.</Step>
      </Steps>
      <h3>You have 200 CP and want an item costing 420 CP</h3>
      <p>In this example, you need another 420 − 200 = 220 CP. A 230 CP pack would cover the purchase if it’s available in the bot.</p>
      <ul>
        <li>Starting balance — 200 CP.</li>
        <li>CP added from the pack — 230 CP.</li>
        <li>Balance after the top-up — 430 CP.</li>
        <li>Balance after buying the item — 10 CP.</li>
      </ul>
      <p>In this situation, check the price of the 230 CP pack first. You can cover the cost of the item without buying a 460 CP pack.</p>
      <h3>You have 30 CP and want an item costing 80 CP</h3>
      <p>In this example, you need another 50 CP. If the smallest available pack contains 114 CP, your balance after the top-up will be 30 + 114 = 144 CP. Once you buy the item, you’ll have 144 − 80 = <b>64 CP</b> left.</p>
      <p>The following table shows how your starting balance affects your choice of pack for the same item. The examples use the pack sizes listed on December 10, 2026.</p>
      <CompareTable
        headers={["Item price", "Current balance", "CP needed", "Suitable pack", "Balance after purchase"]}
        rows={[
          ["420 CP", "0 CP", "420 CP", "460 CP", "40 CP"],
          ["420 CP", "200 CP", "220 CP", "230 CP", "10 CP"],
          ["420 CP", "310 CP", "110 CP", "114 CP", "4 CP"],
          ["420 CP", "420 CP", "0 CP", "No top-up needed", "0 CP"],
        ]}
      />
      <h2 id="100-cp-tannarxini-qanday-solishtirish">How do you compare the cost per 100 CP?</h2>
      <p>When comparing packs, look at both the total amount you’ll pay and the cost per 100 CP. A larger pack may offer a lower price per 100 CP while requiring you to spend more money today.</p>
      <p><b>Cost per 100 CP = final pack price ÷ total CP in the pack × 100.</b></p>
      <p>For example, take the price of the 114 CP pack in soums, divide it by 114 and multiply the result by 100. Then divide the price of the 460 CP pack by 460 and multiply by 100. You can now compare the two prices for the same quantity of CP.</p>
      <h3>Two 230 CP packs or one 460 CP pack?</h3>
      <p>Let A be the price of a 230 CP pack and B be the price of a 460 CP pack. Assume you can buy the smaller pack twice at the same price.</p>
      <CompareTable
        headers={["Option", "Total CP", "Total cost", "CP left after spending 420 CP"]}
        rows={[
          ["2 × 230 CP", "460 CP", "2 × A", "40 CP"],
          ["1 × 460 CP", "460 CP", "B", "40 CP"],
        ]}
      />
      <ul>
        <li>If 2 × A is less than B, buying two 230 CP packs costs less.</li>
        <li>If B is less than 2 × A, a single 460 CP pack is cheaper.</li>
        <li>If the totals are equal, both options give you 460 CP for the same amount of money.</li>
      </ul>
      <p>If an offer includes a first-purchase bonus, don’t assume you’ll receive the same bonus on your second order. Check the total CP and the price of the second pack separately.</p>
      <h2 id="bonus-cp-jami-miqdorga-kiradimi">Is bonus CP included in the pack total?</h2>
      <p>According to GemPay, larger packs may include bonus CP. Any bonus attached to a pack is credited together with the base amount. It won’t appear as a separate entry in your in-game balance.</p>
      <p>If your order shows a total of 460 CP, use that figure when calculating your expected balance. Adding the included bonus a second time will make you expect more CP than the pack provides.</p>
      <p>For example, suppose you start with 60 CP. If your order shows a total of 460 CP and you haven’t spent anything in the meantime, your new balance should be 60 + 460 = <b>520 CP</b>.</p>
      <p>Some bonuses are available only during promotions or on your first purchase. The exact bonus amounts included in the 114 and 460 CP packs haven’t been confirmed. Use the total shown in the pack description for your calculations.</p>
      <Notice label={"Important"}>To work out how much CP you received, subtract your old balance from your new balance. If you spent any CP in the meantime, add that amount back to the result.</Notice>
      <h2 id="bugungi-cp-narxini-botda-qanday">How to check today’s CP prices in the GemPay bot</h2>
      <p>You can view the packs available for your Garena SG/MY account and their prices in Uzbek soums before confirming a payment.</p>
      <Steps>
        <Step title={"Find your Player ID"}>tap the gear icon in the upper-right corner of the game. Go to Settings → User Settings. Copy your Player ID from the bottom of the screen, next to “Legal and Privacy”.</Step>
        <Step title={"Open the CODM section"}>go to the <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">GemPay bot</a> and enter your Player ID. There’s no separate field for your server or platform.</Step>
        <Step title={"Verify your nickname"}>compare the name displayed by the bot with your in-game profile. Stop if a different name appears.</Step>
        <Step title={"Find a pack that covers your purchase"}>take your current balance into account and review the available options. Write down the total CP and price in soums for each suitable pack.</Step>
        <Step title={"Choose a payment method"}>you can use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance.</Step>
        <Step title={"Review the final amount"}>check the nickname, pack size and amount you’ll be charged before confirming the payment.</Step>
      </Steps>
      <p>GemPay doesn’t accept Payme, Paynet, Visa or Mastercard for CODM CP purchases. The option to exchange Telegram Stars for CP hasn’t been confirmed.</p>
      <p>Your Player ID is the only account information needed for the order. Never share your password, SMS verification codes or Google or Facebook login details.</p>
      <p>If this is your first Call of Duty: Mobile top-up, make sure you’re familiar with the purchase process before paying. Our <Link href="/blog/oyin-hisobini-toldirish">game account top-up guide</Link> explains what information other games require.</p>
      <h2 id="tolovdan-keyin-qancha-cp-tushganini">How to check how much CP you received after paying</h2>
      <p>Write down your balance before placing the order. Once the CP arrives, compare your in-game balance with the result of this calculation.</p>
      <p><b>Expected balance = previous CP balance + total CP in the pack − CP spent in the meantime.</b></p>
      <p>Suppose you started with 30 CP, received 114 CP and then spent 80 CP. A remaining balance of 64 CP means the full pack arrived. Looking at your final balance alone makes it harder to tell how much CP you received.</p>
      <p>According to GemPay, CP usually arrives in about 3 minutes. This delivery estimate was checked on December 10, 2026.</p>
      <p>If your balance hasn’t updated, try the following steps.</p>
      <ul>
        <li>Close the game and reopen it.</li>
        <li>Compare the Player ID and nickname on your order with the account currently open in the game.</li>
        <li>Check the total CP in the pack and make sure you haven’t counted the bonus twice.</li>
        <li>If the issue continues, don’t pay again. Contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</li>
      </ul>
      <p>Under GemPay’s terms, you’ll receive a full refund within 3 business days if the order cannot be fulfilled. CP that has already been credited to your account is non-refundable.</p>
      <p>Unused CP carries over to the next season. If you bought 460 CP and spent 420 CP, include the remaining 40 CP when planning your next purchase. If you’re saving for a Battle Pass, check its price in the in-game store. Topping up your CP balance doesn’t unlock the Battle Pass automatically.</p>
      <p>Once you’ve worked out how much additional CP your Garena SG/MY account needs, you can compare the <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">current CODM CP packs and prices</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://www.callofduty.com/mobile/community-sweepstakes", label: "Call of Duty®: Mobile | Community Sweepstakes" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Which pack is closest to the amount I need, and how much CP will I receive?", answer: "On GemPay’s December 10, 2026 list, the 114 CP pack covered an 80 CP purchase, while the 460 CP pack covered a 420 CP purchase. Check the bot for today’s selection. The total in the pack description tells you how much CP to expect." },
  { question: "Can I buy exactly 80 CP or 420 CP on GemPay?", answer: "The current availability of those exact pack sizes for Garena SG/MY hasn’t been confirmed. Look for an offer that covers the difference between your balance and the amount you want to spend." },
  { question: "If I buy 114 CP and spend 80 CP, how much will I have left?", answer: "You’ll have 34 CP left if you started with an empty balance. Any CP you already had will be added to that amount." },
  { question: "Is it cheaper to buy two 230 CP packs if I need 420 CP?", answer: "That depends on the current prices in the bot. Compare the combined cost of both smaller packs with the price of one 460 CP pack, and check whether the bonus terms change on your second purchase." },
  { question: "Why does another store offer 80 CP while GemPay shows different amounts?", answer: "Pack sizes can vary by game version and provider. GemPay’s Call of Duty: Mobile offers are intended for Garena SG/MY accounts." },
  { question: "Will I receive the bonus on a 460 CP pack later?", answer: "Any bonus included in the pack arrives together with the base CP. The exact bonus portion of the 460 CP pack hasn’t been verified, so use the total shown on your order." },
  { question: "Can I use GemPay to buy CP for a Global account?", answer: "No. GemPay doesn’t support Global (Activision) accounts. If you play that version, check the CP offers in your in-game store." },
  { question: "Can I check CP prices without paying?", answer: "Yes. Enter your Garena SG/MY Player ID and verify your nickname to see available packs and their prices in Uzbek soums before making a payment." },
  { question: "I’ve been charged, but my CP hasn’t arrived. Should I pay again?", answer: "Don’t make a second payment. Reopen the game and check your Player ID and the CP amount on your order. If the points are still missing, send your order number to @StarsPaymeeSupport." },
  { question: "Will my leftover CP disappear when the season ends?", answer: "CP doesn’t expire. Your remaining balance carries over to the next season, so you can use it toward a future purchase." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 286,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  keywords: ["80 cp necha som","420 cp narxi","codm cp narxlari","Call of Duty Mobile CP necha so‘m","114 CP narxi","460 CP qancha turadi","Garena SG MY CP paketlari","CODM CP bonus hisoblash","80 CP сколько стоит в сумах","420 CP цена в Узбекистане","цены на CP Call of Duty Mobile","сколько стоит 460 CP Garena"],
  howToSteps: [
    { name: "Buyum narxini aniqlang", text: "o‘yinda olmoqchi bo‘lgan buyumingiz qancha CP turishini ko‘ring." },
    { name: "Balansni tekshiring", text: "xarid qilmoqchi bo‘lgan akkauntingizdagi CP miqdorini yozib oling." },
    { name: "Yetishmayotgan miqdorni toping", text: "buyum narxidan mavjud balansni ayiring. Balans yetarli bo‘lsa, qo‘shimcha xarid kerak emas." },
    { name: "Paketni tanlang", text: "botdagi takliflar orasidan yetishmayotgan CP’ni to‘liq qoplaydiganlarini ajrating." },
    { name: "Qoldiqni hisoblang", text: "mavjud balansga paketdagi jami CP’ni qo‘shing va rejalashtirilgan xarajatni ayiring." },
  ],
  locales: {
    uz: {
      title: "Call of Duty: Mobile’da 80 CP necha so‘m? 420 CP-chi?",
      excerpt: "80 CP uchun 114 CP, 420 CP uchun 460 CP paketi GemPay’ning 2026-yil 10-dekabrdagi Garena SG/MY ro‘yxatida mos kelgan. Bugungi so‘mdagi narx botda ko‘rsatiladi.",
      metaTitle: "Call of Duty: Mobile’da 80 CP necha so‘m? 420 CP-chi?",
      metaDescription: "80 CP uchun 114 CP, 420 CP uchun 460 CP paketi GemPay’ning 2026-yil 10-dekabrdagi Garena SG/MY ro‘yxatida mos kelgan. Bugungi so‘mdagi narx botda ko‘rsatiladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Call of Duty: Mobile — сколько стоят 80 и 420 CP в сумах?",
      excerpt: "Цены в сумах для Garena SG/MY можно посмотреть в боте GemPay до оплаты. По списку от 10 декабря 2026 года для покупки за 80 CP подходил пакет на 114 CP, а за 420 CP — на 460 CP.",
      metaTitle: "Call of Duty: Mobile — сколько стоят 80 и 420 CP в сумах?",
      metaDescription: "Цены в сумах для Garena SG/MY можно посмотреть в боте GemPay до оплаты. По списку от 10 декабря 2026 года для покупки за 80 CP подходил пакет на 114 CP, а за…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "How much do 80 and 420 CP cost in Call of Duty: Mobile?",
      excerpt: "Check the GemPay bot for current prices in Uzbek soums. On December 10, 2026, the smallest Garena SG/MY packs covering 80 and 420 CP were 114 and 460 CP, respectively.",
      metaTitle: "How much do 80 and 420 CP cost in Call of Duty: Mobile?",
      metaDescription: "Check the GemPay bot for current prices in Uzbek soums. On December 10, 2026, the smallest Garena SG/MY packs covering 80 and 420 CP were 114 and 460 CP…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
