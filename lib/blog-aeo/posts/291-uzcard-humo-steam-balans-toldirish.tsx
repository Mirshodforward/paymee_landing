import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "uzcard-humo-steam-balans-toldirish";

/**
 * UzCard bilan Steam balansini $5 ga qanday to‘ldiraman?
 *
 * Avtoblogyoz yasagan maqola (2026-12-23): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Steam foydalanuvchisi Visa kartasiz dollarli hamyonini mahalliy karta orqali to‘ldirish uchun «uzcard steam balans» yoki «humo bilan steam toldirish» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-23):
 *   https://store.steampowered.com/steamaccount/addfunds/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Visa kartangiz bo‘lmasa, oddiy HUMO yoki UzCard bilan Steam balansini GemPay orqali to‘ldirishingiz mumkin. Botga Steam loginingizni kiritasiz, kerakli dollar miqdorini tanlaysiz va mahalliy kartangizdan so‘mda to‘laysiz. Masalan, hamyonga $5 qo‘shmoqchi bo‘lsangiz, bot to‘lovdan oldin kursni va qancha so‘m kerakligini ko‘rsatadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#uzcard-bilan-steam-balansini-visa", label: "UzCard bilan Steam balansini Visa kartasiz to‘ldirsa bo‘ladimi?" },
          { href: "#steam-hamyonim-dollarda-ekanini-qanday", label: "Steam hamyonim dollarda ekanini qanday bilaman?" },
          { href: "#5-uchun-humo-kartamdan-qancha", label: "$5 uchun HUMO kartamdan qancha so‘m yechiladi?" },
          { href: "#humo-yoki-uzcard-orqali-steam", label: "HUMO yoki UzCard orqali Steam hamyonini to‘ldirish tartibi" },
          { href: "#karta-otkazmasida-summani-nega-yaxlitlash", label: "Karta o‘tkazmasida summani nega yaxlitlash mumkin emas?" },
          { href: "#steam-loginini-xato-kiritsam-pul", label: "Steam loginini xato kiritsam, pul qaytadimi?" },
          { href: "#kartadan-pul-yechildi-steam-balansi", label: "Kartadan pul yechildi, Steam balansi qachon yangilanadi?" },
          { href: "#hamyonga-5-qoshsam-kerakli-oyinga", label: "Hamyonga $5 qo‘shsam, kerakli o‘yinga yetadimi?" },
        ]}
      />
      <h2 id="uzcard-bilan-steam-balansini-visa">UzCard bilan Steam balansini Visa kartasiz to‘ldirsa bo‘ladimi?</h2>
      <p>Ha. GemPay orqali to‘lash uchun UzCard yoki HUMO kartangizda buyurtmaga yetadigan so‘m bo‘lsa kifoya. Oldindan dollar sotib olishingiz yoki xalqaro karta ochishingiz shart emas.</p>
      <p>Steam do‘konining o‘zida ham hamyonni to‘ldirish imkoniyati bor. <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Steam Wallet sahifasida</a> «Add funds» tugmasi mavjud. Buyurtmani rasmiylashtirishdan oldin uning tafsilotlarini tekshirishingiz mumkin (tekshirilgan: 2026-12-23).</p>
      <p>GemPay ma’lumotiga ko‘ra, Steam kassasi UzCard va HUMO kartalarini odatda qabul qilmaydi. Steam do‘konida aynan sizning akkauntingiz uchun qanday to‘lov usullari mavjudligini kassadan tekshiring.</p>
      <p>Agar mahalliy kartangizga mos usul chiqmasa, Starstg.uz menyusidagi «Steam Hamyon» bo‘limini oching. U orqali GemPay sahifasiga o‘tasiz. Bu yerda Steam loginingiz bo‘yicha dollarli hamyonni so‘mda to‘ldirish mumkin.</p>
      <p>GemPay mustaqil xizmat. Uning to‘lov usullari, kursi va buyurtma muddatlari Steam do‘konidagi shartlardan alohida belgilanadi.</p>
      <h2 id="steam-hamyonim-dollarda-ekanini-qanday">Steam hamyonim dollarda ekanini qanday bilaman?</h2>
      <p>Avval pul tushishi kerak bo‘lgan Steam akkauntini oching. Hamyon valyutasi akkaunt hududiga bog‘liq. Shu sababli hisobni boshlashdan oldin o‘z hamyoningizdagi valyutani tekshirgan ma’qul.</p>
      <Steps>
        <Step title={"Steam hisobingizga kiring"}><a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">Steam do‘konini</a> ochib, kerakli akkauntni tanlang.</Step>
        <Step title={"Hamyon sahifasiga o‘ting"}>«Add funds» bo‘limini oching. Joriy qoldiqni ko‘rish uchun hisobga kirgan bo‘lishingiz kerak.</Step>
        <Step title={"Valyutani aniqlang"}>hamyon qoldig‘i AQSH dollarida, ya’ni USD’da ko‘rsatilganini tekshiring.</Step>
        <Step title={"Boshlang‘ich qoldiqni yozib oling"}>masalan, hisobda $2.40 bo‘lsa, buyurtma bajarilgach yangi balansni shu summa bilan solishtirasiz.</Step>
      </Steps>
      <p>Agar hamyoningiz boshqa valyutada yuritilsa, to‘lovdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">yordam xizmatidan</a> buyurtma qanday hisoblanishini aniqlang. Quyidagi $5 misoli dollarli hamyon uchun berilgan.</p>
      <p>Steam’dan endi foydalanayotgan bo‘lsangiz, <Link href="/blog/steam-wallet-nima">Steam Wallet qanday ishlashi</Link> haqidagi qo‘llanmada hamyonning vazifalari bilan tanishishingiz mumkin.</p>
      <InlineCta text={"Steam hamyonini to‘ldirish"} />
      <h2 id="5-uchun-humo-kartamdan-qancha">$5 uchun HUMO kartamdan qancha so‘m yechiladi?</h2>
      <p><b>So‘mdagi summa va kurs botda ko‘rsatiladi.</b> GemPay dollar miqdorini tanlaganingizda joriy kurs bo‘yicha qancha so‘m to‘lashingizni hisoblaydi. Buyurtma yaratilgan paytda kurs shu buyurtma uchun belgilanadi.</p>
      <p>$5 ni shartli misol sifatida olaylik. Avval botdagi eng kichik va eng katta buyurtma miqdorini tekshiring. Agar $5 amaldagi chegaralarga mos kelsa, shu miqdorni tanlashingiz mumkin.</p>
      <h3>Kartadagi so‘m va Steam’dagi dollar hisobi</h3>
      <p>Faraz qilaylik, Steam hamyoningizda $2.40 bor. HUMO kartangizdagi boshlang‘ich mablag‘ni <b>S</b>, bot $5 uchun ko‘rsatgan so‘mdagi summani esa <b>T</b> deb belgilaymiz.</p>
      <CompareTable
        headers={["Hisob", "To‘lovdan oldin", "O‘zgarish", "Buyurtma bajarilgach"]}
        rows={[
          ["HUMO yoki UzCard", "S so‘m", "− T so‘m", "(S − T) so‘m"],
          ["Steam Wallet", "$2.40", "+ $5", "$7.40"],
        ]}
      />
      <p>Jadvalda boshqa xarajatlar bo‘lmagan holat hisoblangan. Kartada qancha so‘m qolishini bilish uchun bank ilovangizdagi mablag‘dan bot ko‘rsatgan jami to‘lovni ayiring.</p>
      <p>GemPay shartiga ko‘ra, dollarli Steam hamyoniga tanlangan USD miqdori to‘liq tushadi. Demak, boshlang‘ich qoldiq X dollar bo‘lsa, $5 lik buyurtma bajarilgach hisobda X + $5 bo‘ladi.</p>
      <p>Misolimizda <b>$2.40 + $5 = $7.40</b>.</p>
      <h3>Kartadagi pul yetishini qanday tekshiraman?</h3>
      <p>Bank ilovasini ochib, mavjud mablag‘ni buyurtma oynasidagi jami summa bilan solishtiring.</p>
      <ul>
        <li>Kartada bot ko‘rsatgan summadan ko‘proq pul bo‘lsa, farqi kartangizda qoladi.</li>
        <li>Ikkala summa teng bo‘lsa, hisob bo‘yicha mavjud mablag‘ buyurtmaga aynan yetadi.</li>
        <li>Kartadagi pul kamroq bo‘lsa, kerakli summadan mavjud qoldiqni ayirib, qancha yetishmayotganini bilasiz.</li>
      </ul>
      <p>Oldingi buyurtmangiz ham $5 bo‘lgan taqdirda, uning chekidagi so‘m summasi bugungi xarajatga mos kelmasligi mumkin. Yangi buyurtma oynasidagi kursga qarang.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam hamyonini so‘mda to‘ldirish</a></p>
      <h2 id="humo-yoki-uzcard-orqali-steam">HUMO yoki UzCard orqali Steam hamyonini to‘ldirish tartibi</h2>
      <p>HUMO bilan Steam balansini to‘ldirish uchun Steam loginingizni tayyorlang. Bank ilovasida kartangizdagi qoldiqni ham oldindan tekshirib qo‘ysangiz, buyurtma ochilgach summalarni solishtirish oson bo‘ladi.</p>
      <Steps>
        <Step title={"Kerakli akkauntni oching"}>Steam hamyonining valyutasi va joriy qoldig‘ini tekshiring.</Step>
        <Step title={"Loginni ko‘chiring"}>Steam’dagi «Account details» sahifasidan «Account name» yozuvini toping. Kerak bo‘lsa, <Link href="/blog/steam-login-nima">Steam loginini topish qo‘llanmasidan</Link> foydalaning.</Step>
        <Step title={"Steam bo‘limiga kiring"}><a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali buyurtmani oching va ko‘chirgan loginni kiriting.</Step>
        <Step title={"Dollar miqdorini tanlang"}>$5 tayyor variantlar orasida bo‘lsa, uni tanlang. Botdagi chegaralar ruxsat bersa, summani qo‘lda ham kiritishingiz mumkin.</Step>
        <Step title={"Buyurtmani tekshiring"}>loginni Steam’dagi asl yozuv bilan solishtiring. Dollar miqdori, kurs va so‘mdagi jami to‘lovni ko‘rib chiqing.</Step>
        <Step title={"Mahalliy kartadan to‘lang"}>UzCard yoki HUMO uchun buyurtma oynasidagi ko‘rsatmaga amal qiling. Karta o‘tkazmasida summani oxirgi raqamigacha aniq kiriting.</Step>
        <Step title={"Natijani tekshiring"}>chek va buyurtma raqamini saqlang. Botdagi «Tarix» bo‘limida «Bajarildi» holati chiqqach, Steam hamyonidagi yangi qoldiqni ko‘ring.</Step>
      </Steps>
      <p>Bir nechta Steam akkauntingiz bo‘lsa, brauzerda qaysi biri ochilganiga e’tibor bering. Masalan, kompyuterdagi Steam dasturida asosiy akkauntingiz, brauzerda esa ikkinchi hisobingiz ochilgan bo‘lishi mumkin. Login va boshlang‘ich balansni bitta akkauntdan oling.</p>
      <h2 id="karta-otkazmasida-summani-nega-yaxlitlash">Karta o‘tkazmasida summani nega yaxlitlash mumkin emas?</h2>
      <p>Karta o‘tkazmasini tanlaganingizda GemPay pul yuboriladigan kartani va aniq summani ko‘rsatadi. Bank ilovasida aynan shu karta raqamini va summani kiriting.</p>
      <p><b>Summani yuqoriga ham, pastga ham yaxlitlamang.</b> Buyurtmadagidan farqli miqdor yuborilsa, tizim to‘lovni avtomatik aniqlamaydi. Ortiqcha pul yuborsangiz ham shu muammo yuzaga keladi.</p>
      <p>O‘tkazmani tasdiqlashdan oldin quyidagilarni tekshiring.</p>
      <ul>
        <li>Qabul qiluvchi karta raqami joriy buyurtmada ko‘rsatilgan raqamga mos keladi.</li>
        <li>Bank ilovasiga kiritilgan summa botdagi summa bilan aynan bir xil.</li>
        <li>Buyurtmani to‘lash muddati hali tugamagan.</li>
        <li>Steam logini va tanlangan dollar miqdori to‘g‘ri.</li>
      </ul>
      <p>Agar boshqa summa yuborib qo‘ygan bo‘lsangiz, farqini alohida o‘tkazishga shoshilmang. Chekni saqlang va buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga murojaat qiling.</p>
      <h3>Nega ayrim buyurtmalarda faqat karta o‘tkazmasi chiqadi?</h3>
      <p>GemPay’da Steam uchun UzCard, HUMO, Click, Uzum Bank va GemPay bot balansidan to‘lash mumkin. Visa va Mastercard qabul qilinmaydi. Payme va Paynet ham bu mahsulotning to‘lov usullari qatoriga kirmaydi.</p>
      <p>Katta summali buyurtmalarda bot faqat karta o‘tkazmasini qoldiradi. Bu hisobga tushgan balansni qaytarib bo‘lmaydigan holatlarda karta to‘loviga keyinchalik e’tiroz bildirilishi bilan bog‘liq xavfni kamaytirish uchun qo‘llanadi.</p>
      <p>Qaysi usullar sizga ochiqligini joriy buyurtma oynasidan tekshiring. Turli o‘yinlar uchun to‘lov jarayoni <a href={"https://www.gempay.uz/blog/oyinlarga-donat-qilish-gempay"} target="_blank" rel="noopener noreferrer">GemPay’ning umumiy qo‘llanmasida</a> tushuntirilgan.</p>
      <h2 id="steam-loginini-xato-kiritsam-pul">Steam loginini xato kiritsam, pul qaytadimi?</h2>
      <p>Bu siz kiritgan login mavjudligiga bog‘liq. Karta kimga tegishli bo‘lishidan qat’i nazar, mablag‘ buyurtmada ko‘rsatilgan Steam akkauntiga yuboriladi.</p>
      <p>GemPay loginning yozilish shaklini tekshiradi. Login harf bilan boshlanishi, 3–32 belgidan iborat bo‘lishi kerak. Harflar, raqamlar va pastki chiziq ishlatilishi mumkin. Bot profil nomini ko‘rsatmaydi.</p>
      <CompareTable
        headers={["Kiritilgan login", "Buyurtma natijasi", "Mablag‘ taqdiri"]}
        rows={[
          ["O‘zingizning to‘g‘ri loginingiz", "Buyurtma muvaffaqiyatli bajariladi", "Pul o‘z hamyoningizga tushadi"],
          ["Mavjud bo‘lmagan login", "«Xato» holati chiqadi", "Pul qaytariladi"],
          ["Boshqa odamning mavjud logini", "Buyurtma o‘sha hisob uchun bajariladi", "Tushgan balans qaytarilmaydi"],
        ]}
      />
      <p>Masalan, loginingiz oxiridagi raqamni tushirib qoldirsangiz, hosil bo‘lgan yozuv boshqa foydalanuvchining mavjud loginiga mos kelishi mumkin. Bot yozuvni qabul qilgani akkaunt egasini tekshirganini anglatmaydi.</p>
      <p>Do‘stingizga balans olib berayotgan bo‘lsangiz, undan «Account details» sahifasidagi «Account name» yozuvini yuborishini so‘rang. To‘lovdan oldin ko‘chirgan loginingizni unga qayta ko‘rsatib, tasdiqlatib oling.</p>
      <Notice label={"Muhim"}>Steam hamyonini to‘ldirish uchun parol, Steam Guard kodi yoki elektron pochtaga kirish ma’lumotlari kerak bo‘lmaydi. Steam Guard himoyasini o‘chirmang.</Notice>
      <h2 id="kartadan-pul-yechildi-steam-balansi">Kartadan pul yechildi, Steam balansi qachon yangilanadi?</h2>
      <p>GemPay ma’lumotiga ko‘ra, to‘lov tasdiqlangach, balans odatda taxminan 1 daqiqada yangilanadi. Provayderda navbat bo‘lsa, buyurtma 15 daqiqagacha jarayonda qolishi mumkin (xizmat shartlari tekshirilgan: 2026-12-10).</p>
      <p>Buyurtma davomida ikkita alohida muddatga e’tibor bering.</p>
      <ul>
        <li><b>To‘lov muddati</b> — buyurtma yaratilgach, uni 15 daqiqa ichida to‘lashingiz kerak.</li>
        <li><b>Yetkazish muddati</b> — to‘lov tasdiqlanganidan keyin buyurtma provayder navbatida 15 daqiqagacha turishi mumkin.</li>
      </ul>
      <p>Masalan, buyurtmani ochib, keyin kartangizdagi mablag‘ni tekshirishga vaqt sarflagan bo‘lsangiz, bu vaqtni yetkazish muddatiga qo‘shmang. Bot to‘lovni qachon tasdiqlaganiga qarang.</p>
      <h3>«Tarix» bo‘limidagi holatlar</h3>
      <CompareTable
        headers={["Buyurtma holati", "Nima qilish kerak?"]}
        rows={[
          ["«To‘lov kutilmoqda»", "Pul yechilgan bo‘lsa, chekdagi karta raqami va summani buyurtma bilan solishtiring."],
          ["«To‘landi, jarayonda»", "To‘lov tasdiqlangan. Provayder javobini kuting, yana pul yubormang."],
          ["«Bajarildi»", "Steam hamyonidagi yangi qoldiqni tekshiring."],
          ["«Xato»", "Loginni tekshiring va pul qaytarilishini kuzating."],
        ]}
      />
      <p>GemPay shartiga ko‘ra, bajarilmagan buyurtma uchun pul 3 ish kuni ichida to‘liq qaytariladi. Akkauntga tushgan balans qaytarilmaydi.</p>
      <p>«Bajarildi» yozuvi chiqqan bo‘lsa-yu, hamyonda eski summa tursa, avval ochiq turgan Steam akkauntini tekshiring. Buyurtmadagi loginni «Account name» bilan yana bir bor solishtiring.</p>
      <p>Muammo saqlansa, <Link href="/blog/steam-balansi-tushmadi">Steam balansi tushmaganda bajariladigan tekshiruvlar</Link> bilan tanishing. Buyurtma raqami, to‘lov cheki va botdagi holatni tayyorlab, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing. Birinchi buyurtma natijasi aniqlanmaguncha takroran to‘lamang.</p>
      <h2 id="hamyonga-5-qoshsam-kerakli-oyinga">Hamyonga $5 qo‘shsam, kerakli o‘yinga yetadimi?</h2>
      <p>Buni bilish uchun o‘yinning Steam do‘konidagi joriy narxini buyurtmadan keyingi kutilayotgan qoldiq bilan solishtiring.</p>
      <p>Misolimizda hamyoningizdagi $2.40 ustiga $5 tushsa, jami $7.40 bo‘ladi. Xarid summasi $7.40 dan oshmasa, hamyondagi mablag‘ yetadi. Narx yuqoriroq bo‘lsa, yetishmayotgan miqdorni hisoblash uchun o‘yin narxidan $7.40 ni ayiring.</p>
      <p><a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Steam Wallet sahifasiga</a> ko‘ra, hamyondagi mablag‘ni Steam’dagi istalgan o‘yinni sotib olishga va Steam tranzaksiyalarini qo‘llab-quvvatlaydigan o‘yinlar ichidagi xaridlarga sarflash mumkin (tekshirilgan: 2026-12-23).</p>
      <p>Steam hamyoniga tushgan pulni boshqa akkauntga o‘tkazish, naqdlashtirish yoki UzCard yoxud HUMO kartasiga qaytarish mumkin emas. Shu sababli buyurtmadan oldin o‘yinga qancha dollar yetishmayotganini hisoblab oling.</p>
      <p>Visa kartangiz bo‘lmasa, xarid oldidan hamyon valyutasi, Steam logini va kartadan to‘lanadigan aniq so‘m summasini tekshiring. Dollar miqdorini tanlash uchun <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam hamyonini so‘mda to‘ldirish</a> sahifasida joriy shartlarni ko‘rishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet - Add Funds" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Visa kartam yo‘q. Oddiy Humo bilan dollarli hamyonimni qanday to‘ldiraman?", answer: "GemPay botida Steam bo‘limini ochib, akkaunt loginingizni kiriting. Kerakli dollar miqdorini tanlang va bot hisoblagan summani HUMO kartangizdan so‘mda to‘lang." },
  { question: "UzCard kartasini bevosita Steam do‘konida ishlatsam bo‘ladimi?", answer: "GemPay ma’lumotiga ko‘ra, Steam kassasi odatda UzCard’ni qabul qilmaydi. Hisobingiz uchun mavjud to‘lov usullarini Steam do‘konidagi buyurtma oynasidan tekshiring." },
  { question: "HUMO kartam so‘mda bo‘lsa, oldindan dollar sotib olishim kerakmi?", answer: "Yo‘q. GemPay tanlagan dollar miqdoringizga mos to‘lovni so‘mda hisoblaydi. Kartangizda shu summaga yetadigan mablag‘ bo‘lishi kerak." },
  { question: "Botda $5 tayyor variant sifatida chiqmasa nima qilaman?", answer: "Summani qo‘lda kiritish imkoniyatini tekshiring. Agar $5 amaldagi chegaralarga mos kelmasa, botda mavjud miqdorlarni ko‘rib chiqing." },
  { question: "Buyurtma ochilgandan keyin dollar kursi o‘zgarsa, qancha to‘layman?", answer: "GemPay kursni buyurtma yaratilgan paytda belgilaydi. Buyurtma muddati tugamagan bo‘lsa, uning to‘lov oynasidagi summaga amal qiling." },
  { question: "Karta o‘tkazmasida bot ko‘rsatgan summadan ko‘proq yuborsam nima qilaman?", answer: "Farqli summa avtomatik aniqlanmaydi. Chekni saqlab, buyurtma raqami bilan @StarsPaymeeSupport xizmatiga yozing. Muammo aniqlashguncha yana pul yubormang." },
  { question: "Nega katta summada Click yoki Uzum Bank ko‘rinmayapti?", answer: "GemPay katta summali Steam buyurtmalarida karta o‘tkazmasini yagona to‘lov usuli sifatida qoldiradi. Sizga ochiq usullar joriy buyurtmada ko‘rinadi." },
  { question: "Do‘stimning Steam hamyonini o‘z UzCard kartamdan to‘ldirsam bo‘ladimi?", answer: "Ha. Do‘stingizning Steam loginini buyurtmaga kiriting va to‘lashdan oldin uni do‘stingiz bilan tekshiring. Uning paroli yoki Steam Guard kodi kerak bo‘lmaydi." },
  { question: "Steam loginini kiritganimda nega profil nomim chiqmaydi?", answer: "GemPay Steam loginining faqat yozilish formatini tekshiradi. Akkauntni adashtirmaslik uchun kiritilgan loginni «Account details» sahifasidagi «Account name» bilan solishtiring." },
  { question: "Botda «Bajarildi» deb turibdi, lekin Steam’da eski balans ko‘rinsa nima qilaman?", answer: "Steam’da kerakli akkaunt ochilganini va buyurtmada to‘g‘ri login yozilganini aniqlang. Ikkalasi ham mos bo‘lsa, buyurtma raqami va chek bilan @StarsPaymeeSupport xizmatiga murojaat qiling." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Пополнить кошелёк Steam без Visa можно через GemPay с обычной карты HUMO или UzCard. Введите в боте логин Steam, выберите сумму в долларах и оплатите заказ в сумах. Если хотите добавить на баланс, например, $5, бот покажет курс и сумму к оплате до подтверждения заказа.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#uzcard-bilan-steam-balansini-visa", label: "Можно ли пополнить Steam с UzCard без карты Visa?" },
          { href: "#steam-hamyonim-dollarda-ekanini-qanday", label: "Как узнать, в какой валюте мой кошелёк Steam?" },
          { href: "#5-uchun-humo-kartamdan-qancha", label: "Сколько сумов спишут с карты HUMO за $5?" },
          { href: "#humo-yoki-uzcard-orqali-steam", label: "Как пополнить кошелёк Steam с карты HUMO или UzCard?" },
          { href: "#karta-otkazmasida-summani-nega-yaxlitlash", label: "Почему нельзя округлять сумму перевода на карту?" },
          { href: "#steam-loginini-xato-kiritsam-pul", label: "Вернут ли деньги, если ошибиться в логине Steam?" },
          { href: "#kartadan-pul-yechildi-steam-balansi", label: "Деньги списали с карты. Когда обновится баланс Steam?" },
          { href: "#hamyonga-5-qoshsam-kerakli-oyinga", label: "Хватит ли пополнения на $5 для покупки игры?" },
        ]}
      />
      <h2 id="uzcard-bilan-steam-balansini-visa">Можно ли пополнить Steam с UzCard без карты Visa?</h2>
      <p>Да. Для оплаты через GemPay достаточно, чтобы на карте UzCard или HUMO хватало денег на заказ. Покупать доллары заранее или оформлять международную карту не придётся.</p>
      <p>В самом магазине Steam тоже можно пополнить кошелёк. На <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">странице Steam Wallet</a> есть кнопка «Add funds». Перед оформлением заказа можно проверить его детали. Информация проверена 23 декабря 2026 года.</p>
      <p>По данным GemPay, при оплате непосредственно в Steam карты UzCard и HUMO обычно не принимаются. Какие способы оплаты доступны именно для вашего аккаунта, проверьте при оформлении заказа в магазине Steam.</p>
      <p>Если подходящего способа оплаты нет, откройте раздел «Steam Hamyon» в меню Starstg.uz. Он ведёт на страницу GemPay, где можно пополнить долларовый кошелёк Steam по логину и заплатить в сумах.</p>
      <p>GemPay — независимый сервис. У него свои способы оплаты, курс обмена и сроки выполнения заказов. Они могут отличаться от условий магазина Steam.</p>
      <h2 id="steam-hamyonim-dollarda-ekanini-qanday">Как узнать, в какой валюте мой кошелёк Steam?</h2>
      <p>Откройте аккаунт Steam, на который собираетесь зачислить деньги. Валюта кошелька зависит от региона аккаунта. Прежде чем рассчитывать сумму пополнения, посмотрите, в какой валюте отображается ваш баланс.</p>
      <Steps>
        <Step title={"Войдите в аккаунт Steam"}>откройте <a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">магазин Steam</a> и выберите нужный аккаунт.</Step>
        <Step title={"Перейдите на страницу кошелька"}>откройте раздел «Add funds». Чтобы увидеть текущий баланс, нужно войти в аккаунт.</Step>
        <Step title={"Проверьте валюту"}>убедитесь, что остаток в кошельке указан в долларах США (USD).</Step>
        <Step title={"Запишите текущий баланс"}>допустим, на счету $2.40. После выполнения заказа вы сможете сравнить эту сумму с новым остатком.</Step>
      </Steps>
      <p>Если у вас кошелёк в другой валюте, до оплаты уточните в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">службе поддержки</a>, как будет рассчитана сумма зачисления. Пример с пополнением на $5 ниже относится к долларовому кошельку.</p>
      <p>Если вы недавно зарегистрировались в Steam, в руководстве о том, <Link href="/blog/steam-wallet-nima">как работает Steam Wallet</Link>, можно подробнее прочитать о возможностях кошелька.</p>
      <InlineCta text={"Пополнение кошелька Steam"} />
      <h2 id="5-uchun-humo-kartamdan-qancha">Сколько сумов спишут с карты HUMO за $5?</h2>
      <p><b>Курс и сумму к оплате в сумах показывает бот.</b> Когда вы выбираете сумму пополнения в долларах, GemPay рассчитывает стоимость по текущему курсу. В момент создания заказа курс для него фиксируется.</p>
      <p>Возьмём $5 в качестве примера. Сначала проверьте в боте минимальную и максимальную сумму пополнения. Если $5 укладываются в действующие лимиты, можно выбрать эту сумму.</p>
      <h3>Как изменятся остатки на карте и в Steam</h3>
      <p>Допустим, у вас в кошельке Steam уже есть $2.40. Обозначим буквой <b>S</b> сумму на карте HUMO до оплаты, а буквой <b>T</b> — сумму в сумах, которую бот показывает за пополнение на $5.</p>
      <CompareTable
        headers={["Где лежат деньги", "До оплаты", "Изменение", "После выполнения заказа"]}
        rows={[
          ["HUMO или UzCard", "S сумов", "− T сумов", "(S − T) сумов"],
          ["Steam Wallet", "$2.40", "+ $5", "$7.40"],
        ]}
      />
      <p>В примере предполагается, что других расходов не было. Чтобы узнать, сколько денег останется на карте, откройте банковское приложение и вычтите из доступного остатка итоговую сумму заказа.</p>
      <p>По условиям GemPay, на долларовый кошелёк Steam зачисляется вся выбранная сумма в USD. Если первоначальный баланс составлял X долларов, после успешного пополнения на $5 в кошельке будет X + $5.</p>
      <p>В нашем примере <b>$2.40 + $5 = $7.40</b>.</p>
      <h3>Как проверить, хватит ли денег на карте?</h3>
      <p>Сравните доступный остаток в банковском приложении с итоговой суммой в окне заказа.</p>
      <ul>
        <li>Если денег на карте больше, чем указано в боте, разница останется на карте.</li>
        <li>Если суммы совпадают, доступных средств хватит ровно на этот заказ.</li>
        <li>Если денег меньше, вычтите остаток на карте из стоимости заказа. Так вы узнаете, сколько сумов не хватает.</li>
      </ul>
      <p>Даже если в прошлый раз вы тоже пополняли Steam на $5, сумма в старом чеке может отличаться от сегодняшней. Ориентируйтесь на курс в новом заказе.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Пополнить кошелёк Steam в сумах</a></p>
      <h2 id="humo-yoki-uzcard-orqali-steam">Как пополнить кошелёк Steam с карты HUMO или UzCard?</h2>
      <p>Заранее подготовьте логин Steam и проверьте остаток на карте в банковском приложении. Тогда при оформлении заказа вы сразу сможете понять, хватает ли денег на выбранную сумму пополнения.</p>
      <Steps>
        <Step title={"Откройте нужный аккаунт"}>проверьте валюту кошелька Steam и текущий баланс.</Step>
        <Step title={"Скопируйте логин"}>на странице «Account details» найдите поле «Account name». Если не получается его найти, воспользуйтесь <Link href="/blog/steam-login-nima">инструкцией по поиску логина Steam</Link>.</Step>
        <Step title={"Откройте раздел Steam"}>перейдите в <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> и вставьте скопированный логин в поле заказа.</Step>
        <Step title={"Выберите сумму в долларах"}>если среди готовых вариантов есть $5, выберите этот вариант. Сумму также можно ввести вручную в пределах лимитов бота.</Step>
        <Step title={"Проверьте заказ"}>сверьте введённый логин с оригиналом в Steam. Посмотрите сумму в долларах, курс и итоговую стоимость в сумах.</Step>
        <Step title={"Оплатите с местной карты"}>следуйте инструкциям для UzCard или HUMO в окне заказа. При переводе на карту укажите сумму точно до последней цифры.</Step>
        <Step title={"Проверьте зачисление"}>сохраните чек и номер заказа. Когда в разделе «Tarix» появится статус «Bajarildi», посмотрите новый баланс кошелька Steam.</Step>
      </Steps>
      <p>Если у вас несколько аккаунтов Steam, обратите внимание на то, какой из них открыт в браузере. Например, в приложении Steam на компьютере вы могли войти в основной аккаунт, а в браузере — во второй. Скопируйте логин и запишите начальный баланс одного и того же аккаунта.</p>
      <h2 id="karta-otkazmasida-summani-nega-yaxlitlash">Почему нельзя округлять сумму перевода на карту?</h2>
      <p>Когда вы выбираете перевод на карту, GemPay показывает номер карты получателя и точную сумму. Перенесите оба значения в банковское приложение.</p>
      <p><b>Не округляйте сумму ни в большую, ни в меньшую сторону.</b> Если отправить другую сумму, система не сможет автоматически распознать платёж. Даже если вы переведёте больше, чем указано в заказе, возникнет та же проблема.</p>
      <p>Перед подтверждением перевода проверьте несколько деталей.</p>
      <ul>
        <li>Номер карты получателя совпадает с номером в текущем заказе.</li>
        <li>Сумма в банковском приложении в точности совпадает с суммой в боте.</li>
        <li>Срок оплаты заказа ещё не истёк.</li>
        <li>Логин Steam и сумма пополнения в долларах указаны верно.</li>
      </ul>
      <p>Если вы уже отправили другую сумму, не спешите переводить разницу отдельным платежом. Сохраните чек и напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, указав номер заказа.</p>
      <h3>Почему иногда доступен только перевод на карту?</h3>
      <p>В GemPay пополнение Steam можно оплатить с карт UzCard и HUMO, через Click, Uzum Bank или с баланса бота GemPay. Карты Visa и Mastercard не принимаются. Оплата через Payme и Paynet для этого продукта также недоступна.</p>
      <p>При оформлении заказа на крупную сумму бот оставляет только перевод на карту. Конкретный порог для такого ограничения уточняйте в боте.</p>
      <p>Доступные вам способы оплаты отображаются в окне текущего заказа. О том, как проходит оплата для разных игр, можно прочитать в <a href={"https://www.gempay.uz/blog/oyinlarga-donat-qilish-gempay"} target="_blank" rel="noopener noreferrer">общем руководстве GemPay</a>.</p>
      <h2 id="steam-loginini-xato-kiritsam-pul">Вернут ли деньги, если ошибиться в логине Steam?</h2>
      <p>Это зависит от того, существует ли аккаунт с указанным логином. Деньги зачисляются на аккаунт Steam из заказа независимо от того, кому принадлежит банковская карта.</p>
      <p>GemPay проверяет формат логина. Он должен начинаться с буквы и содержать от 3 до 32 символов. Допускаются буквы, цифры и нижнее подчёркивание. Имя профиля бот не показывает.</p>
      <CompareTable
        headers={["Какой логин вы ввели", "Результат заказа", "Что будет с деньгами"]}
        rows={[
          ["Ваш правильный логин", "Заказ успешно выполнен", "Деньги поступят в ваш кошелёк"],
          ["Несуществующий логин", "Появится статус «Xato»", "Деньги вернут"],
          ["Существующий логин другого человека", "Заказ выполнят для чужого аккаунта", "Зачисленные средства вернуть не получится"],
        ]}
      />
      <p>Например, если пропустить последнюю цифру своего логина, получившееся сочетание символов может совпасть с логином другого пользователя. Даже если бот принял введённый логин, принадлежность аккаунта он не проверял.</p>
      <p>Если пополняете баланс другу, попросите его прислать значение поля «Account name» со страницы «Account details». Перед оплатой покажите другу скопированный логин и попросите подтвердить, что всё верно.</p>
      <Notice label={"Важно"}>Для пополнения кошелька Steam не нужны пароль, код Steam Guard или доступ к электронной почте. Не отключайте защиту Steam Guard.</Notice>
      <h2 id="kartadan-pul-yechildi-steam-balansi">Деньги списали с карты. Когда обновится баланс Steam?</h2>
      <p>По данным GemPay, после подтверждения платежа баланс обычно обновляется примерно за 1 минуту. Если у провайдера образовалась очередь, обработка заказа может занять до 15 минут. Условия сервиса проверены 10 декабря 2026 года.</p>
      <p>При оформлении заказа учитывайте два отдельных срока.</p>
      <ul>
        <li><b>Срок оплаты</b> — у вас есть 15 минут с момента создания заказа, чтобы его оплатить.</li>
        <li><b>Срок зачисления</b> — после подтверждения платежа заказ может находиться в очереди провайдера до 15 минут.</li>
      </ul>
      <p>Допустим, вы открыли заказ, а затем потратили несколько минут на проверку остатка на карте. Это время не входит в срок зачисления. Отсчитывайте его с момента, когда бот подтвердил оплату.</p>
      <h3>Что означают статусы в разделе «Tarix»?</h3>
      <CompareTable
        headers={["Статус заказа", "Что делать"]}
        rows={[
          ["«To‘lov kutilmoqda» — ожидается оплата", "Если деньги уже списали, сверьте номер карты получателя и сумму в чеке с данными заказа."],
          ["«To‘landi, jarayonda» — оплачено, в обработке", "Платёж подтверждён. Дождитесь ответа провайдера и не отправляйте деньги повторно."],
          ["«Bajarildi» — выполнено", "Проверьте новый баланс кошелька Steam."],
          ["«Xato» — ошибка", "Проверьте логин и проследите за возвратом денег."],
        ]}
      />
      <p>По условиям GemPay, если заказ не выполнен, деньги возвращаются в полном объёме в течение 3 рабочих дней. Средства, уже зачисленные на аккаунт, возврату не подлежат.</p>
      <p>Если появился статус «Bajarildi», а в кошельке осталась прежняя сумма, сначала проверьте, какой аккаунт Steam у вас открыт. Ещё раз сравните логин в заказе со значением поля «Account name».</p>
      <p>Если проблема сохраняется, пройдите <Link href="/blog/steam-balansi-tushmadi">проверки на случай задержки пополнения Steam</Link>. Подготовьте номер заказа, чек об оплате и текущий статус в боте, затем напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Не оплачивайте заказ повторно, пока не выяснится результат первого платежа.</p>
      <h2 id="hamyonga-5-qoshsam-kerakli-oyinga">Хватит ли пополнения на $5 для покупки игры?</h2>
      <p>Сравните текущую цену игры в магазине Steam с суммой, которая будет в кошельке после пополнения.</p>
      <p>В нашем примере к имеющимся $2.40 добавятся $5, и на балансе окажется $7.40. Если покупка стоит не больше $7.40, денег хватит. Если игра дороже, вычтите $7.40 из её цены, чтобы узнать, сколько ещё не хватает.</p>
      <p>Согласно информации на <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">странице Steam Wallet</a>, средствами кошелька можно оплатить любую игру в Steam, а также покупки внутри игр, поддерживающих транзакции Steam. Информация проверена 23 декабря 2026 года.</p>
      <p>Деньги, зачисленные в кошелёк Steam, нельзя перевести на другой аккаунт, обналичить или вернуть на карту UzCard либо HUMO. Поэтому ещё до оформления заказа стоит рассчитать, сколько долларов вам не хватает на покупку игры.</p>
      <p>Если вы пополняете Steam без Visa, перед оплатой проверьте валюту кошелька, логин и точную сумму списания в сумах. Актуальные условия и доступные суммы пополнения можно посмотреть на странице <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">пополнения кошелька Steam в сумах</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet - Add Funds" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "У меня нет Visa. Как пополнить долларовый кошелёк Steam с обычной карты HUMO?", answer: "Откройте раздел Steam в боте GemPay и укажите логин аккаунта. Выберите сумму пополнения в долларах и оплатите с карты HUMO рассчитанную ботом стоимость в сумах." },
  { question: "Можно ли расплатиться картой UzCard прямо в магазине Steam?", answer: "По информации GemPay, Steam обычно не принимает UzCard при прямой оплате. Проверьте список доступных способов оплаты при оформлении заказа в своём аккаунте Steam." },
  { question: "Нужно ли заранее покупать доллары, если карта HUMO в сумах?", answer: "Нет. GemPay рассчитает стоимость выбранной суммы пополнения в сумах. Вам достаточно иметь на карте деньги для оплаты заказа." },
  { question: "Что делать, если в боте нет готового варианта на $5?", answer: "Проверьте, можно ли указать сумму вручную. Если $5 выходят за пределы действующих лимитов, посмотрите, какие суммы пополнения сейчас доступны в боте." },
  { question: "Сколько я заплачу, если курс доллара изменится после создания заказа?", answer: "GemPay фиксирует курс при создании заказа. Пока срок оплаты не истёк, ориентируйтесь на сумму, указанную в платёжном окне этого заказа." },
  { question: "Что делать, если я перевёл на карту больше денег, чем указал бот?", answer: "Система не распознает автоматически перевод на другую сумму. Сохраните чек и сообщите номер заказа в @StarsPaymeeSupport. До выяснения обстоятельств не отправляйте деньги повторно." },
  { question: "Почему при пополнении на крупную сумму нет Click или Uzum Bank?", answer: "Для крупных заказов на пополнение Steam GemPay оставляет только перевод на карту. Список доступных способов оплаты можно посмотреть при оформлении конкретного заказа." },
  { question: "Можно ли пополнить Steam другу со своей карты UzCard?", answer: "Да. Укажите логин Steam друга и попросите его проверить введённые данные перед оплатой. Пароль друга и код Steam Guard вам не понадобятся." },
  { question: "Почему после ввода логина Steam бот не показывает моё имя профиля?", answer: "GemPay проверяет только формат логина Steam. Чтобы деньги поступили на нужный аккаунт, сверьте введённые данные с полем «Account name» на странице «Account details»." },
  { question: "В боте написано «Bajarildi», а баланс Steam прежний. Что делать?", answer: "Убедитесь, что открыли нужный аккаунт Steam и правильно указали логин при оформлении заказа. Если данные совпадают, отправьте номер заказа и чек в @StarsPaymeeSupport." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>You can add funds to your Steam Wallet through GemPay using an UzCard or HUMO card, even if you don’t have a Visa card. Enter your Steam login, choose an amount in US dollars and pay in Uzbek soums. The bot shows the exchange rate and total before you pay.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#uzcard-bilan-steam-balansini-visa", label: "Can I top up Steam with UzCard without a Visa card?" },
          { href: "#steam-hamyonim-dollarda-ekanini-qanday", label: "How do I check whether my Steam Wallet uses US dollars?" },
          { href: "#5-uchun-humo-kartamdan-qancha", label: "How much will a $5 Steam top-up cost on my HUMO card?" },
          { href: "#humo-yoki-uzcard-orqali-steam", label: "How to top up your Steam Wallet with HUMO or UzCard" },
          { href: "#karta-otkazmasida-summani-nega-yaxlitlash", label: "Why can’t I round the amount when making a card transfer?" },
          { href: "#steam-loginini-xato-kiritsam-pul", label: "Will I get a refund if I enter the wrong Steam login?" },
          { href: "#kartadan-pul-yechildi-steam-balansi", label: "My card was charged. When will my Steam balance update?" },
          { href: "#hamyonga-5-qoshsam-kerakli-oyinga", label: "Will adding $5 be enough to buy the game I want?" },
        ]}
      />
      <h2 id="uzcard-bilan-steam-balansini-visa">Can I top up Steam with UzCard without a Visa card?</h2>
      <p>Yes. To pay through GemPay, you need enough money on your UzCard or HUMO card to cover the order. You don’t need to buy dollars in advance or get an international payment card.</p>
      <p>Steam also lets you add funds directly through its store. The <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Steam Wallet page</a> has an “Add funds” button, and you can review your order before placing it. These details were verified on December 23, 2026.</p>
      <p>According to GemPay, Steam checkout generally doesn’t accept UzCard or HUMO cards. Check the payment options at Steam checkout to see which methods are available for your account.</p>
      <p>If you can’t find a suitable option for your local card, open “Steam Hamyon” in the Starstg.uz menu. This takes you to GemPay, where you can add dollars to your Steam Wallet and pay in soums using your Steam login.</p>
      <p>GemPay is an independent service. It sets its own payment options, exchange rates and order processing times separately from the Steam store.</p>
      <h2 id="steam-hamyonim-dollarda-ekanini-qanday">How do I check whether my Steam Wallet uses US dollars?</h2>
      <p>Sign in to the Steam account you want to top up. Your wallet currency depends on your account region, so check the currency displayed in your wallet before working out how much to add.</p>
      <Steps>
        <Step title={"Sign in to Steam"}>open the <a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">Steam store</a> and select the account you want to fund.</Step>
        <Step title={"Open your wallet"}>go to “Add funds”. Steam requires you to sign in to see your current balance.</Step>
        <Step title={"Check the currency"}>confirm that your wallet balance is in US dollars (USD).</Step>
        <Step title={"Write down your starting balance"}>if you have $2.40, for example, you’ll use that figure to check your balance once the order is complete.</Step>
      </Steps>
      <p>If your wallet uses another currency, ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">customer support</a> how the top-up will be calculated before paying. The $5 example below assumes you have a USD wallet.</p>
      <p>If you’re new to Steam, our guide to <Link href="/blog/steam-wallet-nima">how Steam Wallet works</Link> explains what you can use your balance for.</p>
      <InlineCta text={"Top up your Steam Wallet"} />
      <h2 id="5-uchun-humo-kartamdan-qancha">How much will a $5 Steam top-up cost on my HUMO card?</h2>
      <p><b>The bot displays the exchange rate and the total in soums.</b> When you select a dollar amount, GemPay calculates the payment using its current rate. That rate is locked in when you create the order.</p>
      <p>We’ll use $5 as an example. Check the minimum and maximum top-up amounts in the bot first. You can choose $5 if it falls within the current limits.</p>
      <h3>Calculating your card and Steam Wallet balances</h3>
      <p>Suppose you already have $2.40 in your Steam Wallet. Let <b>S</b> represent the available balance on your HUMO card in soums and <b>T</b> represent the total in soums that GemPay quotes for a $5 top-up.</p>
      <CompareTable
        headers={["Account", "Before payment", "Change", "After completion"]}
        rows={[
          ["HUMO or UzCard", "S UZS", "− T UZS", "(S − T) UZS"],
          ["Steam Wallet", "$2.40", "+ $5", "$7.40"],
        ]}
      />
      <p>This calculation assumes you make no other purchases or payments in the meantime. To find out how much will remain on your card, subtract the total shown in the bot from the available balance in your banking app.</p>
      <p>Under GemPay’s terms, a USD Steam Wallet receives the full dollar amount you select. If your starting balance is X dollars, a completed $5 top-up brings it to X + $5.</p>
      <p>In our example, <b>$2.40 + $5 = $7.40</b>.</p>
      <h3>How to check whether you have enough money on your card</h3>
      <p>Open your banking app and compare your available balance with the total on the order screen.</p>
      <ul>
        <li>If your card balance exceeds the quoted total, the difference is what you’ll have left on your card.</li>
        <li>If the two amounts are equal, you have exactly enough to cover the order.</li>
        <li>If your balance is lower, subtract it from the quoted total to find out how much more you need.</li>
      </ul>
      <p>Even if your previous Steam top-up was also for $5, the amount in soums on that receipt may differ from today’s price. Use the exchange rate displayed on your new order.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Top up your Steam Wallet in Uzbek soums</a></p>
      <h2 id="humo-yoki-uzcard-orqali-steam">How to top up your Steam Wallet with HUMO or UzCard</h2>
      <p>Have your Steam login ready before you start. It’s also worth checking your card balance in your banking app so you can compare it with the total as soon as you create the order.</p>
      <Steps>
        <Step title={"Open the correct Steam account"}>check your wallet currency and current balance.</Step>
        <Step title={"Copy your Steam login"}>open “Account details” and find “Account name”. If you’re unsure which name to use, see our <Link href="/blog/steam-login-nima">guide to finding your Steam login</Link>.</Step>
        <Step title={"Open the Steam section"}>start an order in <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> and paste the login you copied.</Step>
        <Step title={"Choose the dollar amount"}>select $5 if it appears among the preset amounts. You can also enter it manually if the current limits allow it.</Step>
        <Step title={"Review your order"}>compare the login with the original account name in Steam. Check the dollar amount, exchange rate and total in soums.</Step>
        <Step title={"Pay with your local card"}>follow the instructions for UzCard or HUMO on the payment screen. For a card transfer, enter the exact amount displayed, down to the last digit.</Step>
        <Step title={"Check the result"}>save your receipt and order number. Once the order shows “Bajarildi” (Completed) in the bot’s “Tarix” (History) section, check your new Steam Wallet balance.</Step>
      </Steps>
      <p>If you have several Steam accounts, pay attention to which one is open in your browser. You might be signed in to your main account in the Steam desktop app and a different account in your browser. Copy the login and record the starting balance from the same account.</p>
      <h2 id="karta-otkazmasida-summani-nega-yaxlitlash">Why can’t I round the amount when making a card transfer?</h2>
      <p>When you choose a card transfer, GemPay displays the recipient’s card number and the exact amount to send. Enter both details in your banking app as they appear on the order screen.</p>
      <p><b>Don’t round the amount up or down.</b> GemPay’s system won’t automatically match a transfer to your order if the amounts differ. Sending extra money can cause the same problem as sending too little.</p>
      <p>Before confirming the transfer, check each of the following details.</p>
      <ul>
        <li>The recipient’s card number matches the one displayed on your current order.</li>
        <li>The amount in your banking app matches the bot’s total exactly.</li>
        <li>The payment deadline hasn’t passed.</li>
        <li>Your Steam login and chosen dollar amount are correct.</li>
      </ul>
      <p>If you’ve already sent the wrong amount, hold off on making a separate transfer to cover the difference. Save your receipt and contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</p>
      <h3>Why is a card transfer sometimes the only payment option?</h3>
      <p>GemPay supports UzCard, HUMO, Click, Uzum Bank and your GemPay bot balance for Steam orders. Visa and Mastercard aren’t accepted. Payme and Paynet are also unavailable for Steam top-ups through GemPay.</p>
      <p>For larger Steam orders, GemPay makes card transfers the only available payment method. Check your current order screen to see which options you can use for the amount you’ve selected.</p>
      <p>For more information on payment methods across different games, see <a href={"https://www.gempay.uz/blog/oyinlarga-donat-qilish-gempay"} target="_blank" rel="noopener noreferrer">GemPay’s guide to game top-ups</a>.</p>
      <h2 id="steam-loginini-xato-kiritsam-pul">Will I get a refund if I enter the wrong Steam login?</h2>
      <p>That depends on whether the login you entered belongs to an existing account. The funds go to the Steam account specified in the order, regardless of who owns the payment card.</p>
      <p>GemPay checks the format of your login. It must start with a letter and contain 3–32 characters. Letters, numbers and underscores are allowed. The bot doesn’t display the Steam profile name.</p>
      <CompareTable
        headers={["Login entered", "Order result", "What happens to the money?"]}
        rows={[
          ["Your correct login", "The order goes through successfully", "Your Steam Wallet receives the funds"],
          ["A login that doesn’t exist", "The order shows “Xato” (Error)", "You receive a refund"],
          ["Another person’s valid login", "The order goes through for that account", "The credited balance is nonrefundable"],
        ]}
      />
      <p>For example, leaving out the last digit of your login could produce a valid account name belonging to someone else. The bot may accept the format without verifying who owns that account.</p>
      <p>If you’re topping up a friend’s wallet, ask them to send you the “Account name” from their “Account details” page. Show them the login you’ve entered and have them confirm it before you pay.</p>
      <Notice label={"Important"}>You don’t need to share a password, Steam Guard code or email account credentials to top up a Steam Wallet. Keep Steam Guard enabled.</Notice>
      <h2 id="kartadan-pul-yechildi-steam-balansi">My card was charged. When will my Steam balance update?</h2>
      <p>According to GemPay, your wallet balance usually updates about 1 minute after payment confirmation. If the provider has a queue, processing can take up to 15 minutes. These service terms were checked on December 10, 2026.</p>
      <p>There are two separate time limits to keep in mind.</p>
      <ul>
        <li><b>Payment deadline</b> — you have 15 minutes to pay after creating the order.</li>
        <li><b>Processing time</b> — once payment is confirmed, the order may remain in the provider’s queue for up to 15 minutes.</li>
      </ul>
      <p>For example, if you spent several minutes checking your card balance after opening the order, that time doesn’t count toward delivery. Check when the bot confirmed your payment to work out how long you’ve been waiting.</p>
      <h3>Understanding the order statuses in “Tarix”</h3>
      <CompareTable
        headers={["Order status", "What to do"]}
        rows={[
          ["“To‘lov kutilmoqda” (Awaiting payment)", "If your card has been charged, compare the recipient’s card number and amount on your receipt with the order details."],
          ["“To‘landi, jarayonda” (Paid, processing)", "Payment is confirmed. Wait for the provider to respond and don’t send another payment."],
          ["“Bajarildi” (Completed)", "Check your updated Steam Wallet balance."],
          ["“Xato” (Error)", "Check the login you entered and monitor your refund."],
        ]}
      />
      <p>Under GemPay’s terms, orders that can’t be fulfilled receive a full refund within 3 business days. Funds already credited to a Steam account are nonrefundable.</p>
      <p>If the bot shows “Bajarildi” but your wallet still displays the old balance, first check which Steam account you’re signed in to. Compare the login on your order with the “Account name” in Steam again.</p>
      <p>If the issue persists, follow our <Link href="/blog/steam-balansi-tushmadi">troubleshooting guide for missing Steam funds</Link>. Contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number, payment receipt and current order status. Wait until the first order is resolved before making another payment.</p>
      <h2 id="hamyonga-5-qoshsam-kerakli-oyinga">Will adding $5 be enough to buy the game I want?</h2>
      <p>Compare the game’s current price in the Steam store with the balance you expect to have after the top-up.</p>
      <p>In our example, adding $5 to an existing balance of $2.40 brings your total to $7.40. If the purchase total is $7.40 or less, your wallet has enough funds. If the game costs more, subtract $7.40 from the purchase total to work out how much you’re still short.</p>
      <p>According to the <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Steam Wallet page</a>, you can use your wallet balance to buy any game on Steam and make in-game purchases in games that support Steam transactions. This information was verified on December 23, 2026.</p>
      <p>You can’t transfer credited Steam Wallet funds to another account, withdraw them as cash or send them back to your UzCard or HUMO card. Work out how many dollars you need for the game before placing your order.</p>
      <p>If you’re paying without a Visa card, check your wallet currency, Steam login and the exact amount due in soums. You can review the current options on the <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam Wallet top-up page</a> before choosing your dollar amount.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet - Add Funds" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I don’t have a Visa card. How can I add dollars to Steam with a regular HUMO card?", answer: "Open the Steam section in the GemPay bot and enter your Steam account name. Choose how many dollars to add, then pay the quoted amount in soums with your HUMO card." },
  { question: "Can I use UzCard directly at Steam checkout?", answer: "GemPay says Steam checkout generally doesn’t accept UzCard. You can check the payment methods offered for your particular account when you review an order in the Steam store." },
  { question: "Do I need to buy dollars first if my HUMO card holds Uzbek soums?", answer: "No. GemPay calculates the cost of your chosen dollar amount in soums. You only need enough money on your card to cover the displayed total." },
  { question: "What if $5 isn’t listed as a preset amount in the bot?", answer: "Check whether you can enter a custom amount. If $5 falls outside the current limits, review the other amounts available in the bot." },
  { question: "What happens if the exchange rate changes after I create my order?", answer: "GemPay locks in the exchange rate when the order is created. As long as the payment deadline hasn’t passed, use the amount shown on that order’s payment screen." },
  { question: "What should I do if I transferred more money than the bot requested?", answer: "A transfer for a different amount won’t be matched automatically. Keep your receipt and contact @StarsPaymeeSupport with your order number. Don’t send any more money until the issue is resolved." },
  { question: "Why can’t I see Click or Uzum Bank for a larger Steam top-up?", answer: "GemPay limits larger Steam orders to card transfers. The payment screen shows the methods available for your particular order." },
  { question: "Can I top up a friend’s Steam Wallet with my own UzCard?", answer: "Yes. Enter your friend’s Steam account name and ask them to confirm it before you pay. You won’t need their password or Steam Guard code." },
  { question: "Why doesn’t my Steam profile name appear when I enter my login?", answer: "GemPay only checks whether the login follows the accepted format. To make sure you’ve selected the right account, compare your entry with “Account name” on Steam’s “Account details” page." },
  { question: "The bot says “Bajarildi”, but my Steam balance hasn’t changed. What should I do?", answer: "Make sure you’re signed in to the intended Steam account and check that its login matches your order. If both details are correct, send your order number and payment receipt to @StarsPaymeeSupport." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 291,
  slug: SLUG,
  category: "Steam",
  type: "howto",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  keywords: ["uzcard steam balans","humo bilan steam toldirish","steam visa kartasiz","steam balansini uzcard bilan to‘ldirish","steam hamyoniga 5 dollar tashlash","steam balans so‘mda","humo kartadan steamga pul tashlash","пополнить Steam через UzCard","пополнение Steam через HUMO","как пополнить Steam без Visa в Узбекистане","5 долларов на баланс Steam в сумах","пополнение долларового кошелька Steam"],
  howToSteps: [
    { name: "Steam hisobingizga kiring", text: "Steam do‘konini ochib, kerakli akkauntni tanlang." },
    { name: "Hamyon sahifasiga o‘ting", text: "«Add funds» bo‘limini oching. Joriy qoldiqni ko‘rish uchun hisobga kirgan bo‘lishingiz kerak." },
    { name: "Valyutani aniqlang", text: "hamyon qoldig‘i AQSH dollarida, ya’ni USD’da ko‘rsatilganini tekshiring." },
    { name: "Boshlang‘ich qoldiqni yozib oling", text: "masalan, hisobda $2.40 bo‘lsa, buyurtma bajarilgach yangi balansni shu summa bilan solishtirasiz." },
  ],
  locales: {
    uz: {
      title: "UzCard bilan Steam balansini $5 ga qanday to‘ldiraman?",
      excerpt: "UzCard yoki HUMO bilan Steam balansini GemPay orqali Visa kartasiz to‘ldirish mumkin. $5 misolida so‘mdagi to‘lovni tekshirish va hamyondagi yangi dollar qoldig‘ini hisoblash tartibi.",
      metaTitle: "UzCard bilan Steam balansini $5 ga qanday to‘ldiraman?",
      metaDescription: "UzCard yoki HUMO bilan Steam balansini GemPay orqali Visa kartasiz to‘ldirish mumkin. $5 misolida so‘mdagi to‘lovni tekshirish va hamyondagi yangi dollar…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Steam hamyonini to‘ldirish",
      ctaBody: "Steam loginingizni va hisob hududini tekshiring. Joriy kursni buyurtma berishdan oldin aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Как пополнить кошелёк Steam на $5 с карты UzCard?",
      excerpt: "Пополнить баланс Steam с карты UzCard или HUMO можно через GemPay без Visa. На примере $5 разберём, как проверить сумму к оплате в сумах и рассчитать новый баланс кошелька.",
      metaTitle: "Как пополнить кошелёк Steam на $5 с карты UzCard?",
      metaDescription: "Пополнить баланс Steam с карты UzCard или HUMO можно через GemPay без Visa. На примере $5 разберём, как проверить сумму к оплате в сумах и рассчитать новый…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Пополнение кошелька Steam",
      ctaBody: "Проверьте логин Steam и регион аккаунта. Уточните курс до оформления заказа.",
      faq: faqRu,
    },
    en: {
      title: "How do I top up Steam with UzCard or HUMO in 7 steps?",
      excerpt: "You can top up your Steam Wallet through GemPay with UzCard or HUMO without a Visa card. A $5 example shows how to check the cost in Uzbek soums and calculate your new Steam balance.",
      metaTitle: "How do I top up Steam with UzCard or HUMO in 7 steps?",
      metaDescription: "You can top up your Steam Wallet through GemPay with UzCard or HUMO without a Visa card. A $5 example shows how to check the cost in Uzbek soums and calculate…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Top up your Steam Wallet",
      ctaBody: "Check your Steam login and account region. Confirm the exchange rate before ordering.",
      faq: faqEn,
    },
  },
};
