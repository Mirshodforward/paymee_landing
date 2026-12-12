import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "steam-balans-1-ga-1-10-dollar";

/**
 * Steam balans 1 ga 1: $10 tanlasam hamyonga qancha tushadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-12): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Steam o‘yinchisi «steam balans 1 ga 1», «stim dollar birga bir» yoki «steam 10 dollar toldirish» deb qidiradi. U $10 tanlasa hamyoniga aynan $10 tushadimi, kartasidan esa qancha so‘m yechilishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-12):
 *   https://store.steampowered.com/steamaccount/addfunds/
 *   https://store.steampowered.com/agreement
 *   https://cbu.uz/en/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Steam balans 1 ga 1 shartida dollarli hamyoningiz uchun $10 tanlasangiz, balansga aynan $10 qo‘shiladi. Masalan, oldin $2.40 bo‘lgan bo‘lsa, to‘ldirishdan keyin $12.40 bo‘ladi. Kartangizdan qancha so‘m yechilishini buyurtmani tasdiqlashdan oldin botda ko‘rasiz: summa jonli kurs bilan hisoblanadi va buyurtma ochilgan paytda qotadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#steam-balans-1-ga-1", label: "Steam balans 1 ga 1 nimani anglatadi va nimani anglatmaydi?" },
          { href: "#10-toldirishda-balans-qanday-ozgaradi", label: "$10 to‘ldirishda balans qanday o‘zgaradi? Bitta ishlangan misol" },
          { href: "#kartadan-qancha-som-yechiladi-va", label: "Kartadan qancha so‘m yechiladi va kurs qachon qotadi?" },
          { href: "#9-99-lik-oyinga-qancha", label: "$9.99 lik o‘yinga qancha dollar qo‘shish kerak?" },
          { href: "#steamning-oz-kassasidagi-10-bilan", label: "Steam’ning o‘z kassasidagi $10 bilan farqi nimada?" },
          { href: "#steam-hamyonini-somda-1-1", label: "Steam hamyonini so‘mda 1:1 to‘ldirish: qadamlar" },
          { href: "#login-xato-bolsa-yoki-balans", label: "Login xato bo‘lsa yoki balans darhol tushmasa nima bo‘ladi?" },
          { href: "#katta-summa-toldirishda-qanday-cheklov", label: "Katta summa to‘ldirishda qanday cheklov bor?" },
        ]}
      />
      <p>Agar $9.99 lik o‘yin olmoqchi bo‘lsangiz, kamomad $9.99 − $2.40 = $7.59 bo‘ladi. Butun dollar tanlasangiz, $8 yetadi va xariddan keyin hamyonda $0.41 qoladi. Ikkala hisob ham shartli: o‘z balansingiz va o‘yin narxini qo‘yib, xuddi shunday hisoblaysiz.</p>
      <h2 id="steam-balans-1-ga-1">Steam balans 1 ga 1 nimani anglatadi va nimani anglatmaydi?</h2>
      <p>«1:1» — GemPay’ning sharti: botda tanlangan USD dollar hamyoniga to‘liq tushadi. $10 tanlasangiz — $10, $25 tanlasangiz — $25. Dollar summasidan hech narsa ushlab qolinmaydi. Xalq orasida buni «stim dollar birga bir» deb ham atashadi.</p>
      <p>Bu shart faqat dollar summasiga tegishli. Undan quyidagi xulosalar <b>chiqmaydi</b>:</p>
      <ul>
        <li>«Kurs Markaziy bank kursi bilan bir xil» — yo‘q, so‘mdagi summa botdagi kurs bo‘yicha hisoblanadi.</li>
        <li>«Hech qaysi kartada komissiya yo‘q» — bank yoki to‘lov ilovasi o‘z haqini olishi mumkin, buni to‘lov oynasida tekshirasiz.</li>
        <li>«Har qanday hamyon uchun ishlaydi» — hisob faqat dollar hamyoni uchun.</li>
      </ul>
      <p>Buyurtmadan oldin Steam’dagi balans yonida «$» yoki «USD» turganini tekshiring. Boshqa valyuta belgisi tursa, bu maqoladagi hisob sizga to‘g‘ri kelmaydi — buyurtma berishdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> bilan aniqlashtiring. Hamyon valyutasi va kurs qanday ishlashi <a href={"https://www.gempay.uz/blog/steam-hamyoni-nima-va-somda-toldirish"} target="_blank" rel="noopener noreferrer">GemPay’dagi Steam hamyoni haqidagi maqolada</a> tushuntirilgan. Steam Wallet umuman nima ekani esa <Link href="/blog/steam-wallet-nima">bu qo‘llanmada</Link>.</p>
      <h2 id="10-toldirishda-balans-qanday-ozgaradi">$10 to‘ldirishda balans qanday o‘zgaradi? Bitta ishlangan misol</h2>
      <p>Asosiy misol: hamyoningizda $2.40 bor, siz botda $10 tanlaysiz. Hisob oddiy qo‘shishdan iborat: $2.40 + $10 = $12.40. Dollar qismida kurs ishtirok etmaydi.</p>
      <p>So‘m — alohida ustun. U dollar hisobiga ta’sir qilmaydi, faqat kartangizdan qancha yechilishini ko‘rsatadi.</p>
      <CompareTable
        headers={["Holat", "Eski balans", "Qo‘shilgan USD", "Yakuniy balans", "Kassadagi so‘m"]}
        rows={[
          ["Asosiy misol", "$2.40", "$10", "$12.40", "botda, buyurtma ochilganda"],
          ["Hamyon bo‘sh", "$0", "$10", "$10", "botda, buyurtma ochilganda"],
          ["Kamomad yopiladi", "$2.40", "$8", "$10.40", "botda, buyurtma ochilganda"],
        ]}
      />
      <p>Jadvaldagi balanslar shartli: hamyoningizda boshqa summa bo‘lishi mumkin. So‘m ustunida raqam yo‘q, chunki u kurs bilan bog‘liq va faqat buyurtma ochilganda aniq bo‘ladi.</p>
      <p>Eski balansni Steam’ning <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Add Funds sahifasida</a> ko‘rasiz. Sahifada yozilganidek, joriy balans faqat akkauntga kirgandan keyin ko‘rinadi (tekshirilgan: 2026-12-12).</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="kartadan-qancha-som-yechiladi-va">Kartadan qancha so‘m yechiladi va kurs qachon qotadi?</h2>
      <p>Ko‘pchilik «steam 10 dollar toldirish» deb qidirganda aslida so‘mdagi summani bilmoqchi bo‘ladi. Bu raqamni maqolaga yozmadik: <b>so‘mdagi summa va kurs botda ko‘rsatiladi</b>.</p>
      <p>Jarayon quyidagicha:</p>
      <ul>
        <li>Summani dollarda tanlaysiz.</li>
        <li>Bot uni jonli kurs bilan so‘mga o‘girib ko‘rsatadi.</li>
        <li>Kurs buyurtma yaratilgan paytda qotadi va to‘lovda shu summa turadi.</li>
        <li>Buyurtma 15 daqiqa ichida to‘lanishi kerak.</li>
      </ul>
      <p>Markaziy bankning 2026-yil 12-dekabrdan amal qiladigan rasmiy kursi — 1 dollar uchun 12 172,12 so‘m (<a href={"https://cbu.uz/en/"} target="_blank" rel="noopener noreferrer">cbu.uz</a>, tekshirilgan: 2026-12-12). Bu raqam faqat mo‘ljal uchun. Kassadagi summa undan hisoblanmaydi, shuning uchun $10 ni shu kursga ko‘paytirib, to‘lov summasini taxmin qilmang.</p>
      <p>To‘lov usuliga qarab bank yoki ilova o‘z haqini olishi mumkin. Uni to‘lov ilovasining tasdiqlash oynasida ko‘rasiz.</p>
      <p>Karta o‘tkazmasida botda ko‘rsatilgan summani aynan o‘tkazing. Boshqa summa o‘tkazilsa, to‘lov avtomatik topilmaydi. Katta summali buyurtmalarda bot faqat karta o‘tkazmasi usulini qoldiradi.</p>
      <h2 id="9-99-lik-oyinga-qancha">$9.99 lik o‘yinga qancha dollar qo‘shish kerak?</h2>
      <p>Misol: hamyonda $2.40 bor, o‘yin $9.99 turadi. Avval kamomadni topasiz:</p>
      <p>$9.99 − $2.40 = $7.59</p>
      <p>Keyin ikki variantdan birini tanlaysiz. Ikkalasi ham shartli misol.</p>
      <p><b>1-variant — aniq kamomad.</b> Botda summani chegaralar ichida o‘zingiz yozish mumkin. Lekin $7.59 kabi kasr summa qabul qilinishi bu maqolada tasdiqlanmagan. Bot qabul qilsa, xariddan keyin hamyonda $0 qoladi.</p>
      <p><b>2-variant — butun dollar.</b> $8 tanlaysiz. Hisob:</p>
      <ul>
        <li>To‘ldirishdan keyin: $2.40 + $8 = $10.40</li>
        <li>Xariddan keyin: $10.40 − $9.99 = $0.41</li>
      </ul>
      <p>Qolgan $0.41 hamyonda turadi. Steam shartnomasiga ko‘ra, hamyon puli qaytarilmaydi, boshqa akkauntga o‘tkazilmaydi va naqdga almashtirilmaydi (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, tekshirilgan: 2026-12-12). Bu qoldiqni keyingi xaridda ishlatasiz.</p>
      <h3>Savatda bir nechta o‘yin bo‘lsa</h3>
      <p>Hisob xuddi shunday, faqat avval savat jamini olasiz. Masalan, $9.99 va $4.99 lik ikki o‘yin, hamyonda $2.40:</p>
      <ul>
        <li>Savat jami: $9.99 + $4.99 = $14.98</li>
        <li>Kamomad: $14.98 − $2.40 = $12.58</li>
        <li>Butun dollar bilan: $13 tanlaysiz, hamyonda $2.40 + $13 = $15.40 bo‘ladi</li>
        <li>Xariddan keyin: $15.40 − $14.98 = $0.42 qoladi</li>
      </ul>
      <p>O‘yin narxi chegirma boshlanishi yoki tugashi bilan o‘zgarishi mumkin. Shuning uchun summani tanlashdan oldin narxni Steam do‘konida yana bir bor tekshiring: kecha hisoblagan kamomad bugun yetmay qolishi mumkin.</p>
      <p>Eng kichik va eng katta summa botda ko‘rsatiladi. Kerakli summa eng kichik chegaradan past bo‘lsa, bot uni qabul qilmaydi — unda ruxsat etilgan eng kichik summani tanlaysiz, ortgani hamyonda qoladi.</p>
      <h2 id="steamning-oz-kassasidagi-10-bilan">Steam’ning o‘z kassasidagi $10 bilan farqi nimada?</h2>
      <p>Steam’ning Add Funds sahifasida tayyor summalar bor: $5.00, $10.00, $25.00, $50.00 va $100.00 USD, har birining yonida «Add funds» tugmasi turadi. Sahifa akkauntga kirmasdan ochilganda shunday ko‘rinadi. O‘zbekiston akkauntida u aynan shunday ko‘rinishi tasdiqlanmagan (tekshirilgan: 2026-12-12).</p>
      <CompareTable
        headers={["Mezon", "Steam’ning Add Funds sahifasi", "GemPay boti"]}
        rows={[
          ["Summa qanday tanlanadi", "Tayyor summalar", "Tayyor miqdor yoki chegaralar ichida o‘zingiz yozasiz"],
          ["$7.59 kamomad uchun", "Akkauntingizda shu summalar ko‘rinsa — $10 ($5 yetmaydi)", "$8 yoki botda ruxsat etilgan summa"],
          ["Nimada to‘lanadi", "Steam kassasi qabul qiladigan usullar", "So‘mda"],
          ["UzCard va HUMO", "Odatda qabul qilinmaydi", "Qabul qilinadi"],
          ["Boshqa usullar", "Steam kassasidagi ro‘yxat", "Click, Uzum Bank, GemPay bot balansi"],
          ["Nima kerak", "Akkauntga o‘zingiz kirasiz", "Faqat Steam login"],
        ]}
      />
      <p>Rasmiy kassada $10 qo‘shsangiz, $9.99 lik xariddan keyin $2.41 qoladi. Botda $8 tanlasangiz, $0.41 qoladi. Farq shunda: kerakmas pulni hamyonga qo‘ymaysiz, uni esa keyin kartaga qaytarib bo‘lmaydi.</p>
      <p>GemPay’da Payme, Paynet va Visa/Mastercard bilan to‘lanmaydi. GemPay — mustaqil servis, Valve bilan hamkorlik da’vo qilinmaydi. Starstg.uz menyusidagi «Steam Hamyon» havolasi ham GemPay’ning Steam sahifasini ochadi.</p>
      <h2 id="steam-hamyonini-somda-1-1">Steam hamyonini so‘mda 1:1 to‘ldirish: qadamlar</h2>
      <Steps>
        <Step title={"Balansni tekshiring"}><a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">Steam do‘konida</a> akkauntga kiring va joriy balansni yozib oling. Valyuta belgisi dollar ekaniga ishonch hosil qiling.</Step>
        <Step title={"Kamomadni hisoblang"}>o‘yin narxidan balansni ayiring va kerakli summani tanlang (yuqoridagi misol kabi).</Step>
        <Step title={"Loginni toping"}>Account details sahifasidagi account name kerak, profil nomi yoki email emas. Qayerdan topish — <Link href="/blog/steam-login-nima">Steam login qo‘llanmasida</Link>.</Step>
        <Step title={"Botni oching"}>GemPay’ning <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam sahifasi</a> yoki <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Summani tanlang"}>tayyor miqdorni bosing yoki chegaralar ichida o‘zingiz yozing, masalan $10.</Step>
        <Step title={"Loginni kiriting"}>bot uni faqat format bo‘yicha tekshiradi: harf bilan boshlanadi, harf, raqam va pastki chiziqdan iborat, 3–32 belgi. Nik ko‘rsatilmaydi, shuning uchun loginni ikki marta solishtiring.</Step>
        <Step title={"So‘mdagi summani ko‘ring"}>kurs shu paytda qotadi.</Step>
        <Step title={"15 daqiqa ichida to‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan. Karta o‘tkazmasida aynan ko‘rsatilgan summani o‘tkazing.</Step>
        <Step title={"Holatni kuzating"}>botdagi «Tarix» bo‘limida «To‘lov kutilmoqda», keyin «To‘landi, jarayonda» va «Bajarildi» chiqadi. Balans odatda taxminan 1 daqiqada tushadi.</Step>
        <Step title={"Steam’da tekshiring"}>balans eski summa va qo‘shilgan dollar yig‘indisiga teng bo‘lishi kerak: $2.40 + $10 = $12.40.</Step>
      </Steps>
      <p>Parol, Steam Guard kodi yoki akkauntga kirish ma’lumoti so‘ralmaydi, Steam Guard o‘chirilmaydi.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam hamyonini so‘mda to‘ldirish</a></p>
      <h2 id="login-xato-bolsa-yoki-balans">Login xato bo‘lsa yoki balans darhol tushmasa nima bo‘ladi?</h2>
      <ul>
        <li><b>Mavjud bo‘lmagan login.</b> Buyurtma «Xato» holatiga o‘tadi va pul qaytariladi.</li>
        <li><b>Boshqa odamning mavjud logini.</b> $10 o‘sha akkauntga tushadi va pul qaytmaydi. Hamyon puli boshqa akkauntga o‘tkazilmaydi, shuning uchun bu xatoni tuzatib bo‘lmaydi.</li>
        <li><b>Uzoq «jarayonda».</b> Provayder navbati bo‘lsa, buyurtma 15 daqiqagacha «To‘landi, jarayonda» holatida turishi mumkin. Bu vaqtda qayta to‘lamang — ikkinchi to‘lov ikkinchi buyurtma bo‘lib qoladi.</li>
        <li><b>Buyurtma bajarilmadi.</b> Pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan balans esa qaytarilmaydi.</li>
      </ul>
      <p>Muammo bo‘lsa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing. Tekshiruv tartibi <Link href="/blog/steam-balansi-tushmadi">Steam balansi tushmasa nima qilish kerak</Link> maqolasida batafsil berilgan.</p>
      <h2 id="katta-summa-toldirishda-qanday-cheklov">Katta summa to‘ldirishda qanday cheklov bor?</h2>
      <p>Steam shartnomasiga ko‘ra, har qanday 24 soat ichida hamyon balansi va xarajatlar yig‘indisi 2 000 AQSh dollaridan yoki uning mahalliy valyutadagi ekvivalentidan oshmasligi kerak (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, tekshirilgan: 2026-12-12). Oddiy $10 yoki $25 to‘ldirishda bu chegaraga yetib bo‘lmaydi, lekin katta xarid rejalashtirsangiz, buni hisobga oling.</p>
      <Notice label={"Muhim"}>Hamyondagi pulning naqd qiymati yo‘q: uni kartaga qaytarib yoki naqdga aylantirib bo‘lmaydi. Shuning uchun aniq xarid uchun kerakli summani to‘ldirgan ma’qul.</Notice>
      <p>Xavfsizlik qoidasi o‘zgarmaydi: login — ochiq ma’lumot, parol va Steam Guard kodi esa faqat sizda qoladi. Kod so‘ragan «to‘ldiruvchi» haqida batafsil — <Link href="/blog/steam-wallet-xavfsizmi">Steam Wallet xavfsizmi</Link> maqolasida.</p>
      <p>Kamomadni hisoblab bo‘lgach, GemPay’ning <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam sahifasi</a> yoki <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali dollar summasini tanlab, so‘mdagi narxni to‘lashdan oldin ko‘rishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet – Add Funds" },
          { href: "https://store.steampowered.com/agreement", label: "Steam Subscriber Agreement" },
          { href: "https://cbu.uz/en/", label: "The Central Bank of the Republic of Uzbekistan" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "10 dollar tanlasam aynan 10 dollar qo‘shiladimi, kartadan esa qancha so‘m ketadi?", answer: "Hamyon dollarda bo‘lsa, ha — GemPay’ning 1:1 shartida $10 to‘liq tushadi. Kartadan yechiladigan so‘m botda jonli kurs bilan hisoblanadi va siz uni to‘lovdan oldin ko‘rasiz." },
  { question: "Steam hamyonim dollarda emas, boshqa valyutada bo‘lsa 1:1 ishlaydimi?", answer: "1:1 hisobi faqat dollar hamyoni uchun. Balans yonida boshqa valyuta belgisi tursa, buyurtmadan oldin @StarsPaymeeSupport’ga yozing." },
  { question: "1:1 degani Markaziy bank kursi bo‘yicha degani emasmi?", answer: "Yo‘q. 1:1 tanlangan dollar hamyonga to‘liq tushishini bildiradi. So‘mga o‘girishda Markaziy bank kursi emas, botdagi kurs qo‘llanadi." },
  { question: "Botda $7.59 kabi kasr summani yozsa bo‘ladimi?", answer: "Bot summani chegaralar ichida yozishga imkon beradi, ammo kasr summa qabul qilinishi tasdiqlanmagan. Qabul qilinmasa, kamomaddan katta eng yaqin butun dollarni tanlang, masalan $8." },
  { question: "Buyurtma ochib, to‘lashni kechiktirsam kurs o‘zgaradimi?", answer: "Ochilgan buyurtmada kurs qotgan bo‘ladi, ammo uni 15 daqiqa ichida to‘lash kerak. Bu vaqt o‘tib ketsa, yangi buyurtma ochasiz va so‘mdagi summani botda qaytadan ko‘rasiz." },
  { question: "Payme yoki Visa karta bilan Steam’ni to‘ldirsa bo‘ladimi?", answer: "GemPay botida bo‘lmaydi: Payme, Paynet va Visa/Mastercard qabul qilinmaydi. UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan to‘lash mumkin." },
  { question: "Hamyonda qolgan 41 sentni kartaga qaytarib olsa bo‘ladimi?", answer: "Yo‘q, Steam qoidasiga ko‘ra hamyon puli naqdga almashtirilmaydi va qaytarilmaydi. U keyingi o‘yin yoki qo‘shimcha kontent xaridida ishlatiladi." },
  { question: "Do‘stimning hamyoniga $10 tashlasam bo‘ladimi?", answer: "Bo‘ladi, uning Steam loginini kiritasiz. Bot nikni ko‘rsatmaydi, shuning uchun loginni do‘stingiz bilan harfma-harf solishtiring: boshqa mavjud akkauntga tushgan pul qaytmaydi." },
  { question: "Steam’ga $10 tushishi qancha vaqt oladi?", answer: "Ko‘pincha taxminan bir daqiqa. Provayderda navbat bo‘lsa, buyurtma 15 daqiqagacha «jarayonda» turadi — shu vaqtda ikkinchi marta to‘lamang." },
  { question: "Steam’da bir kunda qancha dollar to‘ldirish mumkin?", answer: "Steam shartnomasida 24 soatlik balans va xarajatlar yig‘indisi uchun 2 000 AQSh dollari yoki mahalliy ekvivalenti chegarasi bor. Botdagi bitta buyurtmaning eng kichik va eng katta summasi botda ko‘rsatiladi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>По условию «1 к 1» при выборе $10 для долларового кошелька Steam на баланс зачисляется ровно $10. Например, если на кошельке было $2.40, после пополнения станет $12.40. Сколько сумов спишется с карты, бот покажет до подтверждения заказа. Сумма считается по текущему курсу и фиксируется в момент создания заказа.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#steam-balans-1-ga-1", label: "Что значит Steam баланс 1 к 1 и чего это не значит?" },
          { href: "#10-toldirishda-balans-qanday-ozgaradi", label: "Как меняется баланс при пополнении на $10? Пример с расчётом" },
          { href: "#kartadan-qancha-som-yechiladi-va", label: "Сколько сумов спишут с карты и когда фиксируется курс?" },
          { href: "#9-99-lik-oyinga-qancha", label: "Сколько долларов добавить для игры за $9.99?" },
          { href: "#steamning-oz-kassasidagi-10-bilan", label: "Чем это отличается от $10 в кассе самого Steam?" },
          { href: "#steam-hamyonini-somda-1-1", label: "Пополнение кошелька Steam в сумах 1:1: шаги" },
          { href: "#login-xato-bolsa-yoki-balans", label: "Что будет, если логин неверный или баланс не пришёл сразу?" },
          { href: "#katta-summa-toldirishda-qanday-cheklov", label: "Какие ограничения при пополнении на крупную сумму?" },
        ]}
      />
      <p>Допустим, вы хотите купить игру за $9.99. Тогда не хватает $9.99 − $2.40 = $7.59. Если выбирать целую сумму в долларах, хватит $8, и после покупки на кошельке останется $0.41. Оба расчёта условные: подставьте свой баланс и цену игры и посчитайте так же.</p>
      <h2 id="steam-balans-1-ga-1">Что значит Steam баланс 1 к 1 и чего это не значит?</h2>
      <p>«1:1» — условие GemPay: выбранная в боте сумма в USD полностью зачисляется на долларовый кошелёк. Выбрали $10 — получили $10, выбрали $25 — получили $25. Из суммы в долларах ничего не удерживается. В разговорах это ещё называют «стим доллар один к одному».</p>
      <p>Условие касается только суммы в долларах. Из него <b>не следует</b>, что:</p>
      <ul>
        <li>«Курс такой же, как у Центрального банка». Нет, сумма в сумах считается по курсу бота.</li>
        <li>«Ни с одной карты не берут комиссию». Банк или платёжное приложение может взять свою плату. Это видно в окне оплаты.</li>
        <li>«Работает для любого кошелька». Расчёт подходит только для долларового кошелька.</li>
      </ul>
      <p>Перед заказом проверьте, что рядом с балансом в Steam стоит «$» или «USD». Если там знак другой валюты, расчёт из этой статьи вам не подходит. До заказа уточните детали в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Как работают валюта кошелька и курс, объясняет <a href={"https://www.gempay.uz/blog/steam-hamyoni-nima-va-somda-toldirish"} target="_blank" rel="noopener noreferrer">статья GemPay о кошельке Steam</a>. Что такое Steam Wallet в целом — в <Link href="/blog/steam-wallet-nima">этом руководстве</Link>.</p>
      <h2 id="10-toldirishda-balans-qanday-ozgaradi">Как меняется баланс при пополнении на $10? Пример с расчётом</h2>
      <p>Основной пример: на кошельке $2.40, в боте вы выбираете $10. Нужно просто сложить: $2.40 + $10 = $12.40. В долларовой части курс не участвует.</p>
      <p>Сумы считаются отдельно. На расчёт в долларах они не влияют, а только показывают, сколько спишется с карты.</p>
      <CompareTable
        headers={["Ситуация", "Старый баланс", "Добавлено USD", "Итоговый баланс", "Сумма в сумах к оплате"]}
        rows={[
          ["Основной пример", "$2.40", "$10", "$12.40", "в боте, при создании заказа"],
          ["Кошелёк пуст", "$0", "$10", "$10", "в боте, при создании заказа"],
          ["Закрываем нехватку", "$2.40", "$8", "$10.40", "в боте, при создании заказа"],
        ]}
      />
      <p>Балансы в таблице условные, у вас на кошельке может быть другая сумма. В колонке с сумами нет цифр: сумма зависит от курса и становится точной только при создании заказа.</p>
      <p>Текущий баланс виден на странице Steam <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Add Funds</a>. На странице сказано, что баланс показывается только после входа в аккаунт (проверено: 2026-12-12).</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="kartadan-qancha-som-yechiladi-va">Сколько сумов спишут с карты и когда фиксируется курс?</h2>
      <p>Многие, кто ищет «пополнить стим на 10 долларов», на самом деле хотят узнать сумму в сумах. Мы не указываем её в статье: <b>сумма в сумах и курс показываются в боте</b>.</p>
      <p>Как это работает:</p>
      <ul>
        <li>Вы выбираете сумму в долларах.</li>
        <li>Бот пересчитывает её в сумы по текущему курсу.</li>
        <li>Курс фиксируется при создании заказа, и в оплате стоит именно эта сумма.</li>
        <li>Заказ нужно оплатить в течение 15 минут.</li>
      </ul>
      <p>Официальный курс Центрального банка с 12 декабря 2026 года — 12 172,12 сума за 1 доллар (<a href={"https://cbu.uz/en/"} target="_blank" rel="noopener noreferrer">cbu.uz</a>, проверено: 2026-12-12). Эта цифра дана только для ориентира. Сумма к оплате от неё не считается, поэтому не умножайте $10 на этот курс, чтобы угадать платёж.</p>
      <p>В зависимости от способа оплаты банк или приложение может взять свою плату. Её видно в окне подтверждения платёжного приложения.</p>
      <p>При переводе на карту отправляйте ровно ту сумму, которую показал бот. Если перевести другую сумму, платёж не найдётся автоматически. Для заказов на крупные суммы бот оставляет только перевод на карту.</p>
      <h2 id="9-99-lik-oyinga-qancha">Сколько долларов добавить для игры за $9.99?</h2>
      <p>Пример: на кошельке $2.40, игра стоит $9.99. Сначала находим, сколько не хватает:</p>
      <p>$9.99 − $2.40 = $7.59</p>
      <p>Дальше выбираете один из двух вариантов. Оба примера условные.</p>
      <p><b>Вариант 1 — ровно недостающая сумма.</b> В боте можно ввести свою сумму в пределах лимитов. Но примет ли бот дробную сумму вроде $7.59, в этой статье не подтверждено. Если примет, после покупки на кошельке останется $0.</p>
      <p><b>Вариант 2 — целые доллары.</b> Выбираете $8:</p>
      <ul>
        <li>После пополнения: $2.40 + $8 = $10.40</li>
        <li>После покупки: $10.40 − $9.99 = $0.41</li>
      </ul>
      <p>Оставшиеся $0.41 будут лежать на кошельке. По соглашению Steam деньги кошелька не возвращаются, не переводятся на другой аккаунт и не обмениваются на наличные (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, проверено: 2026-12-12). Остаток потратите при следующей покупке.</p>
      <h3>Если в корзине несколько игр</h3>
      <p>Расчёт тот же, только сначала нужен итог корзины. Например, две игры за $9.99 и $4.99, на кошельке $2.40:</p>
      <ul>
        <li>Итог корзины: $9.99 + $4.99 = $14.98</li>
        <li>Не хватает: $14.98 − $2.40 = $12.58</li>
        <li>Целыми долларами: выбираете $13, на кошельке станет $2.40 + $13 = $15.40</li>
        <li>После покупки останется: $15.40 − $14.98 = $0.42</li>
      </ul>
      <p>Цена игры меняется, когда начинается или заканчивается скидка. Поэтому перед выбором суммы ещё раз проверьте цену в магазине Steam: вчерашней суммы сегодня может уже не хватить.</p>
      <p>Минимальная и максимальная сумма указаны в боте. Если нужная сумма меньше минимума, бот её не примет. Тогда выберите минимально допустимую сумму, а излишек останется на кошельке.</p>
      <h2 id="steamning-oz-kassasidagi-10-bilan">Чем это отличается от $10 в кассе самого Steam?</h2>
      <p>На странице Steam Add Funds есть готовые суммы: $5.00, $10.00, $25.00, $50.00 и $100.00 USD, рядом с каждой — кнопка «Add funds». Так страница выглядит, если открыть её без входа в аккаунт. Выглядит ли она так же для аккаунта из Узбекистана, не подтверждено (проверено: 2026-12-12).</p>
      <CompareTable
        headers={["Критерий", "Страница Steam Add Funds", "Бот GemPay"]}
        rows={[
          ["Как выбирается сумма", "Готовые суммы", "Готовая сумма или своя в пределах лимитов"],
          ["Чтобы покрыть $7.59", "Если в вашем аккаунте видны эти суммы — $10 ($5 не хватит)", "$8 или другая сумма, которую допускает бот"],
          ["В какой валюте оплата", "Способы, которые принимает касса Steam", "В сумах"],
          ["UzCard и HUMO", "Обычно не принимаются", "Принимаются"],
          ["Другие способы", "Список в кассе Steam", "Click, Uzum Bank, баланс бота GemPay"],
          ["Что нужно", "Самому войти в аккаунт", "Только логин Steam"],
        ]}
      />
      <p>Если добавить $10 в официальной кассе, после покупки за $9.99 останется $2.41. Если выбрать в боте $8, останется $0.41. Разница в том, что вы не кладёте на кошелёк лишние деньги, которые потом нельзя вернуть на карту.</p>
      <p>В GemPay нельзя оплатить через Payme, Paynet и Visa/Mastercard. GemPay — независимый сервис и не заявляет о партнёрстве с Valve. Ссылка «Steam Hamyon» в меню Starstg.uz тоже ведёт на страницу Steam в GemPay.</p>
      <h2 id="steam-hamyonini-somda-1-1">Пополнение кошелька Steam в сумах 1:1: шаги</h2>
      <Steps>
        <Step title={"Проверьте баланс"}>войдите в аккаунт в <a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">магазине Steam</a> и запишите текущий баланс. Убедитесь, что кошелёк в долларах.</Step>
        <Step title={"Посчитайте нехватку"}>вычтите баланс из цены игры и выберите нужную сумму, как в примере выше.</Step>
        <Step title={"Найдите логин"}>нужен account name со страницы Account details, а не имя профиля и не email. Где его найти — в <Link href="/blog/steam-login-nima">руководстве по логину Steam</Link>.</Step>
        <Step title={"Откройте бот"}><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">страница Steam в GemPay</a> или <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Выберите сумму"}>нажмите готовую сумму или введите свою в пределах лимитов, например $10.</Step>
        <Step title={"Введите логин"}>бот проверяет только формат: начинается с буквы, состоит из букв, цифр и нижнего подчёркивания, длина 3–32 символа. Ник бот не показывает, поэтому сверьте логин дважды.</Step>
        <Step title={"Посмотрите сумму в сумах"}>в этот момент фиксируется курс.</Step>
        <Step title={"Оплатите в течение 15 минут"}>с UzCard, HUMO, через Click, Uzum Bank или с баланса бота GemPay. При переводе на карту отправьте ровно показанную сумму.</Step>
        <Step title={"Следите за статусом"}>в разделе истории заказов («Tarix») появится «To‘lov kutilmoqda» (ожидание оплаты), затем «To‘landi, jarayonda» (оплачено, в обработке) и «Bajarildi» (выполнено). Обычно баланс приходит примерно за 1 минуту.</Step>
        <Step title={"Проверьте в Steam"}>баланс должен равняться старой сумме плюс добавленные доллары: $2.40 + $10 = $12.40.</Step>
      </Steps>
      <p>Пароль, код Steam Guard и данные для входа в аккаунт не запрашиваются. Steam Guard отключать не нужно.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Пополнить кошелёк Steam в сумах</a></p>
      <h2 id="login-xato-bolsa-yoki-balans">Что будет, если логин неверный или баланс не пришёл сразу?</h2>
      <ul>
        <li><b>Несуществующий логин.</b> Заказ получит статус «Xato» (ошибка), деньги вернутся.</li>
        <li><b>Существующий логин другого человека.</b> $10 придут на тот аккаунт, и деньги не вернутся. Средства кошелька нельзя перевести на другой аккаунт, так что эту ошибку не исправить.</li>
        <li><b>Долго «в обработке».</b> Если у провайдера очередь, заказ может до 15 минут оставаться в статусе «To‘landi, jarayonda». Не платите в это время повторно: второй платёж станет вторым заказом.</li>
        <li><b>Заказ не выполнен.</b> Деньги полностью возвращаются в течение 3 рабочих дней. Баланс, который уже пришёл на аккаунт, не возвращается.</li>
      </ul>
      <p>Если что-то пошло не так, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа. Порядок проверки подробно описан в статье <Link href="/blog/steam-balansi-tushmadi">«Что делать, если баланс Steam не пришёл»</Link>.</p>
      <h2 id="katta-summa-toldirishda-qanday-cheklov">Какие ограничения при пополнении на крупную сумму?</h2>
      <p>По соглашению Steam за любые 24 часа сумма баланса кошелька и расходов не должна превышать 2 000 долларов США или эквивалент в местной валюте (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, проверено: 2026-12-12). При обычном пополнении на $10 или $25 до этого лимита не дойти, но для крупной покупки его стоит учитывать.</p>
      <Notice label={"Важно"}>У денег на кошельке нет денежной стоимости: их нельзя вернуть на карту или обналичить. Поэтому лучше пополнять ровно на сумму конкретной покупки.</Notice>
      <p>Правило безопасности не меняется: логин — открытая информация, а пароль и код Steam Guard знаете только вы. Подробнее о «пополняльщиках», которые просят код, — в статье <Link href="/blog/steam-wallet-xavfsizmi">«Безопасен ли Steam Wallet»</Link>.</p>
      <p>Когда посчитаете, сколько не хватает, выберите сумму в долларах на <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">странице Steam в GemPay</a> или в <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Сумма в сумах будет видна до оплаты.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet – Add Funds" },
          { href: "https://store.steampowered.com/agreement", label: "Steam Subscriber Agreement" },
          { href: "https://cbu.uz/en/", label: "The Central Bank of the Republic of Uzbekistan" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Если выбрать 10 долларов, придёт ровно 10? И сколько сумов спишут с карты?", answer: "Если кошелёк в долларах, да: по условию GemPay 1:1 зачисляется ровно $10. Сумму в сумах бот считает по текущему курсу и показывает её до оплаты." },
  { question: "Сработает ли 1:1, если кошелёк Steam не в долларах?", answer: "Расчёт 1:1 подходит только для долларового кошелька. Если рядом с балансом знак другой валюты, до заказа напишите в @StarsPaymeeSupport." },
  { question: "1:1 — это по курсу Центрального банка?", answer: "Нет. 1:1 значит, что выбранные доллары полностью приходят на кошелёк. Для пересчёта в сумы используется курс бота, а не курс ЦБ." },
  { question: "Можно ли ввести в боте дробную сумму вроде $7.59?", answer: "Бот позволяет ввести свою сумму в пределах лимитов, но примет ли он дробную, не подтверждено. Если не примет, выберите ближайшую целую сумму больше нехватки, например $8." },
  { question: "Изменится ли курс, если создать заказ и оплатить позже?", answer: "В созданном заказе курс уже зафиксирован, но оплатить его нужно в течение 15 минут. Если время вышло, создайте новый заказ и заново посмотрите сумму в сумах в боте." },
  { question: "Можно ли пополнить Steam через Payme или картой Visa?", answer: "В боте GemPay нельзя: Payme, Paynet и Visa/Mastercard не принимаются. Оплатить можно с UzCard, HUMO, через Click, Uzum Bank или с баланса бота GemPay." },
  { question: "Можно ли вернуть на карту 41 цент, оставшийся на кошельке?", answer: "Нет. По правилам Steam деньги кошелька не обналичиваются и не возвращаются. Их можно потратить на следующую игру или дополнительный контент." },
  { question: "Можно ли закинуть $10 на кошелёк друга?", answer: "Можно: просто введите его логин Steam. Бот не показывает ник, поэтому сверьте логин с другом буква в букву. Если деньги уйдут на чужой существующий аккаунт, они не вернутся." },
  { question: "Сколько времени идут $10 до Steam?", answer: "Обычно около минуты. Если у провайдера очередь, заказ может до 15 минут оставаться «в обработке». В это время не платите повторно." },
  { question: "Сколько долларов можно положить на Steam за сутки?", answer: "По соглашению Steam сумма баланса и расходов за 24 часа ограничена 2 000 долларов США или эквивалентом в местной валюте. Минимальная и максимальная сумма одного заказа указаны в боте." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>With a 1:1 Steam top-up, choosing $10 for your dollar wallet adds exactly $10 to your balance. For example, if you have $2.40 now, you’ll have $12.40 after the top-up. The bot shows how many soum will come off your card before you confirm. It uses a live rate that locks when the order is created.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#steam-balans-1-ga-1", label: "What does a 1:1 Steam top-up mean, and what doesn’t it mean?" },
          { href: "#10-toldirishda-balans-qanday-ozgaradi", label: "How does a $10 top-up change your balance? A worked example" },
          { href: "#kartadan-qancha-som-yechiladi-va", label: "How many soum come off your card, and when is the rate locked?" },
          { href: "#9-99-lik-oyinga-qancha", label: "How many dollars do you need for a $9.99 game?" },
          { href: "#steamning-oz-kassasidagi-10-bilan", label: "How is this different from adding $10 through Steam itself?" },
          { href: "#steam-hamyonini-somda-1-1", label: "How to top up your Steam wallet in soum at 1:1: steps" },
          { href: "#login-xato-bolsa-yoki-balans", label: "What happens if the login is wrong or the balance doesn’t arrive right away?" },
          { href: "#katta-summa-toldirishda-qanday-cheklov", label: "What limits apply to large top-ups?" },
        ]}
      />
      <p>Say you want a $9.99 game. The gap is $9.99 − $2.40 = $7.59. If you stick to whole dollars, $8 covers it, and $0.41 stays in your wallet after the purchase. Both calculations are only examples. Use your own balance and game price, and the method is the same.</p>
      <h2 id="steam-balans-1-ga-1">What does a 1:1 Steam top-up mean, and what doesn’t it mean?</h2>
      <p>“1:1” is GemPay’s rule: the USD amount you choose in the bot reaches your dollar wallet in full. Choose $10 and you get $10. Choose $25 and you get $25. Nothing is taken off the dollar amount. People often search for this as “Steam dollar one to one.”</p>
      <p>The rule only covers the dollar amount. It does <b>not</b> mean:</p>
      <ul>
        <li>“The rate matches the Central Bank rate.” It doesn’t. The soum amount uses the rate shown in the bot.</li>
        <li>“No card charges a fee.” Your bank or payment app may add its own fee. Check the payment screen.</li>
        <li>“It works for any wallet.” The math only works for a dollar wallet.</li>
      </ul>
      <p>Before ordering, check that Steam shows “$” or “USD” next to your balance. If you see a different currency sign, the math in this article doesn’t apply to you. Ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before you order. <a href={"https://www.gempay.uz/blog/steam-hamyoni-nima-va-somda-toldirish"} target="_blank" rel="noopener noreferrer">GemPay’s article on the Steam wallet</a> explains how the wallet currency and rate work. For the basics of Steam Wallet, see <Link href="/blog/steam-wallet-nima">this guide</Link>.</p>
      <h2 id="10-toldirishda-balans-qanday-ozgaradi">How does a $10 top-up change your balance? A worked example</h2>
      <p>Here’s the main example. Your wallet holds $2.40, and you choose $10 in the bot. The math is plain addition: $2.40 + $10 = $12.40. The exchange rate doesn’t touch the dollar side.</p>
      <p>Soum is a separate column. It doesn’t change the dollar math. It only shows how much will come off your card.</p>
      <CompareTable
        headers={["Situation", "Old balance", "USD added", "Final balance", "Soum at checkout"]}
        rows={[
          ["Main example", "$2.40", "$10", "$12.40", "in the bot, when the order is created"],
          ["Empty wallet", "$0", "$10", "$10", "in the bot, when the order is created"],
          ["Covering a gap", "$2.40", "$8", "$10.40", "in the bot, when the order is created"],
        ]}
      />
      <p>These balances are only examples. Your wallet may hold a different amount. The soum column has no figures because the amount depends on the rate and is only fixed when you create the order.</p>
      <p>You can see your current balance on Steam’s <a href={"https://store.steampowered.com/steamaccount/addfunds/"} target="_blank" rel="noopener noreferrer">Add Funds page</a>. The page says your current balance only shows after you sign in (checked: 2026-12-12).</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="kartadan-qancha-som-yechiladi-va">How many soum come off your card, and when is the rate locked?</h2>
      <p>When people search “how much is a $10 Steam top-up,” they usually want the soum amount. We don’t give that number here. <b>The soum amount and the rate are shown in the bot.</b></p>
      <p>Here’s how it works:</p>
      <ul>
        <li>You choose an amount in dollars.</li>
        <li>The bot converts it to soum at the live rate.</li>
        <li>The rate locks when the order is created, and that’s the amount you pay.</li>
        <li>You must pay the order within 15 minutes.</li>
      </ul>
      <p>The Central Bank’s official rate from 12 December 2026 is 12 172.12 soum per dollar (<a href={"https://cbu.uz/en/"} target="_blank" rel="noopener noreferrer">cbu.uz</a>, checked: 2026-12-12). Use it only as a reference. The checkout amount isn’t based on it, so don’t multiply $10 by this rate to guess what you’ll pay.</p>
      <p>Your bank or payment app may add its own fee, depending on how you pay. You’ll see it on the app’s confirmation screen.</p>
      <p>If you pay by card transfer, send exactly the amount the bot shows. If you send a different amount, the bot won’t match your payment automatically. For large orders, card transfer is the only payment method the bot offers.</p>
      <h2 id="9-99-lik-oyinga-qancha">How many dollars do you need for a $9.99 game?</h2>
      <p>Example: your wallet has $2.40 and the game costs $9.99. First, find the gap:</p>
      <p>$9.99 − $2.40 = $7.59</p>
      <p>Then pick one of two options. Both are examples.</p>
      <p><b>Option 1: the exact gap.</b> The bot lets you type your own amount within its limits. This article hasn’t confirmed that it accepts amounts with cents, like $7.59. If it does, your wallet will be at $0 after the purchase.</p>
      <p><b>Option 2: whole dollars.</b> You choose $8. The math:</p>
      <ul>
        <li>After the top-up: $2.40 + $8 = $10.40</li>
        <li>After the purchase: $10.40 − $9.99 = $0.41</li>
      </ul>
      <p>The $0.41 stays in your wallet. Under Steam’s agreement, wallet funds can’t be refunded, moved to another account or cashed out (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, checked: 2026-12-12). You’ll use that balance on your next purchase.</p>
      <h3>If your cart has several games</h3>
      <p>The method is the same, but start with the cart total. For example, two games at $9.99 and $4.99, with $2.40 in your wallet:</p>
      <ul>
        <li>Cart total: $9.99 + $4.99 = $14.98</li>
        <li>Gap: $14.98 − $2.40 = $12.58</li>
        <li>With whole dollars: choose $13, and your wallet holds $2.40 + $13 = $15.40</li>
        <li>After the purchase: $15.40 − $14.98 = $0.42 left</li>
      </ul>
      <p>A game’s price can change when a sale starts or ends. Check the price in the Steam store once more before you choose an amount. A gap you worked out yesterday might not cover it today.</p>
      <p>The bot shows the minimum and maximum amounts. If you need less than the minimum, the bot won’t accept it. Choose the smallest amount it allows, and the rest stays in your wallet.</p>
      <h2 id="steamning-oz-kassasidagi-10-bilan">How is this different from adding $10 through Steam itself?</h2>
      <p>Steam’s Add Funds page offers set amounts of $5.00, $10.00, $25.00, $50.00 and $100.00 USD, each with an “Add funds” button. That’s how the page looks when you open it without signing in. We haven’t confirmed that an account from Uzbekistan sees exactly the same options (checked: 2026-12-12).</p>
      <CompareTable
        headers={["Criterion", "Steam’s Add Funds page", "GemPay bot"]}
        rows={[
          ["How you choose the amount", "Set amounts", "A set amount, or your own amount within the limits"],
          ["For a $7.59 gap", "If your account shows these amounts: $10 ($5 isn’t enough)", "$8, or whatever amount the bot allows"],
          ["Payment currency", "Methods Steam’s checkout accepts", "Soum"],
          ["UzCard and HUMO", "Usually not accepted", "Accepted"],
          ["Other methods", "Steam’s own checkout list", "Click, Uzum Bank, GemPay bot balance"],
          ["What’s needed", "You sign in to your account", "Only your Steam login"],
        ]}
      />
      <p>If you add $10 through Steam, $2.41 is left after a $9.99 purchase. If you choose $8 in the bot, $0.41 is left. That’s the difference: you don’t put money you don’t need into the wallet, where you can’t move it back to your card later.</p>
      <p>GemPay doesn’t accept Payme, Paynet or Visa/Mastercard. GemPay is an independent service and doesn’t claim any partnership with Valve. The “Steam Hamyon” (Steam Wallet) link in the Starstg.uz menu also opens GemPay’s Steam page.</p>
      <h2 id="steam-hamyonini-somda-1-1">How to top up your Steam wallet in soum at 1:1: steps</h2>
      <Steps>
        <Step title={"Check your balance"}>sign in to the <a href={"https://store.steampowered.com"} target="_blank" rel="noopener noreferrer">Steam store</a> and note your current balance. Make sure the currency sign is the dollar.</Step>
        <Step title={"Work out the gap"}>subtract your balance from the game price and choose the amount you need (as in the example above).</Step>
        <Step title={"Find your login"}>you need the account name from the Account details page, not your profile name or email. Our <Link href="/blog/steam-login-nima">Steam login guide</Link> shows where to find it.</Step>
        <Step title={"Open the bot"}>use GemPay’s <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam page</a> or <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Choose an amount"}>tap a set amount or type your own within the limits, for example $10.</Step>
        <Step title={"Enter your login"}>the bot only checks the format. It must start with a letter, use only letters, numbers and underscores, and be 3–32 characters long. The bot doesn’t show a nickname, so check the login twice.</Step>
        <Step title={"Check the soum amount"}>the rate locks at this point.</Step>
        <Step title={"Pay within 15 minutes"}>use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. For a card transfer, send exactly the amount shown.</Step>
        <Step title={"Track the status"}>in the bot’s “Tarix” (History) section, you’ll see “To‘lov kutilmoqda” (awaiting payment), then “To‘landi, jarayonda” (paid, processing), then “Bajarildi” (done). The balance usually arrives in about 1 minute.</Step>
        <Step title={"Check Steam"}>your balance should be your old amount plus the dollars you added, for example $2.40 + $10 = $12.40.</Step>
      </Steps>
      <p>Nobody will ask for your password, Steam Guard code or sign-in details, and Steam Guard isn’t turned off.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Top up your Steam wallet in soum</a></p>
      <h2 id="login-xato-bolsa-yoki-balans">What happens if the login is wrong or the balance doesn’t arrive right away?</h2>
      <ul>
        <li><b>A login that doesn’t exist.</b> The order moves to “Xato” (error), and you get your money back.</li>
        <li><b>Someone else’s real login.</b> The $10 goes to that account, and you don’t get your money back. Wallet funds can’t be moved to another account, so this mistake can’t be fixed.</li>
        <li><b>Stuck in “processing.”</b> If the provider has a queue, the order can stay at “To‘landi, jarayonda” for up to 15 minutes. Don’t pay again during this time. A second payment becomes a second order.</li>
        <li><b>The order fails.</b> Your money is refunded in full within 3 business days. Balance that has already reached the account can’t be returned.</li>
      </ul>
      <p>If something goes wrong, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number. For a full checklist, see <Link href="/blog/steam-balansi-tushmadi">What to do if your Steam balance didn’t arrive</Link>.</p>
      <h2 id="katta-summa-toldirishda-qanday-cheklov">What limits apply to large top-ups?</h2>
      <p>Under Steam’s agreement, your wallet balance plus your spending in any 24-hour period can’t exceed US$2 000 or the equivalent in your local currency (<a href={"https://store.steampowered.com/agreement"} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, checked: 2026-12-12). A normal $10 or $25 top-up won’t come close, but keep this in mind if you’re planning a big purchase.</p>
      <Notice label={"Important"}>Wallet funds have no cash value. You can’t send them back to a card or turn them into cash. Top up only what you need for a specific purchase.</Notice>
      <p>The safety rule stays the same: your login isn’t secret, but your password and Steam Guard code stay with you. For more on “top-up sellers” who ask for codes, see <Link href="/blog/steam-wallet-xavfsizmi">Is Steam Wallet safe?</Link></p>
      <p>Once you know your gap, you can pick the dollar amount on GemPay’s <a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam page</a> or in <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. You’ll see the soum price before you pay.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds/", label: "Steam Wallet – Add Funds" },
          { href: "https://store.steampowered.com/agreement", label: "Steam Subscriber Agreement" },
          { href: "https://cbu.uz/en/", label: "The Central Bank of the Republic of Uzbekistan" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "If I choose $10, do I get exactly $10, and how many soum come off my card?", answer: "Yes, if your wallet is in dollars. Under GemPay’s 1:1 terms, the full $10 arrives. The bot works out the soum charge at the live rate and shows it before you pay." },
  { question: "My Steam wallet isn’t in dollars. Does 1:1 still work?", answer: "The 1:1 math only works for a dollar wallet. If you see a different currency sign next to your balance, message @StarsPaymeeSupport before you order." },
  { question: "Doesn’t 1:1 mean the Central Bank rate?", answer: "No. 1:1 means the dollars you choose reach your wallet in full. The soum conversion uses the bot’s rate, not the Central Bank rate." },
  { question: "Can I type an amount with cents, like $7.59, in the bot?", answer: "The bot lets you type your own amount within its limits, but we haven’t confirmed that it accepts cents. If it doesn’t, choose the next whole dollar above the gap, for example $8." },
  { question: "If I create an order and pay later, will the rate change?", answer: "The rate is locked on an open order, but you have 15 minutes to pay. If that time runs out, create a new order and check the soum amount in the bot again." },
  { question: "Can I top up Steam with Payme or a Visa card?", answer: "Not through the GemPay bot. It doesn’t accept Payme, Paynet or Visa/Mastercard. You can pay with UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance." },
  { question: "Can I get the 41 cents left in my wallet back to my card?", answer: "No. Under Steam’s rules, wallet funds can’t be cashed out or refunded. You can spend them on your next game or add-on." },
  { question: "Can I add $10 to a friend’s wallet?", answer: "Yes. Enter your friend’s Steam login. The bot doesn’t show a nickname, so check the login with your friend letter by letter. Money sent to the wrong account that exists can’t be returned." },
  { question: "How long does it take for $10 to reach Steam?", answer: "It usually takes about a minute. If the provider has a queue, the order can stay in “processing” for up to 15 minutes. Don’t pay a second time during that wait." },
  { question: "How much can I add to Steam in one day?", answer: "Steam’s agreement caps your wallet balance plus spending in any 24 hours at US$2 000 or the local equivalent. The bot shows the minimum and maximum for a single order." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Steam",
  type: "howto",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  keywords: ["steam balans 1 ga 1","stim dollar birga bir","steam 10 dollar toldirish","steam hamyonini somda toldirish","steam balansini toldirish uzcard humo","steam wallet 10 dollar necha som","steam 1 dollar necha som","пополнить steam 1 к 1","пополнение стим 10 долларов","стим баланс в сумах","пополнить кошелек steam узбекистан"],
  howToSteps: [
    { name: "Balansni tekshiring", text: "Steam do‘konida akkauntga kiring va joriy balansni yozib oling. Valyuta belgisi dollar ekaniga ishonch hosil qiling." },
    { name: "Kamomadni hisoblang", text: "o‘yin narxidan balansni ayiring va kerakli summani tanlang (yuqoridagi misol kabi)." },
    { name: "Loginni toping", text: "Account details sahifasidagi account name kerak, profil nomi yoki email emas. Qayerdan topish — Steam login qo‘llanmasida." },
    { name: "Botni oching", text: "GemPay’ning Steam sahifasi yoki @Gempayuz_bot." },
    { name: "Summani tanlang", text: "tayyor miqdorni bosing yoki chegaralar ichida o‘zingiz yozing, masalan $10." },
    { name: "Loginni kiriting", text: "bot uni faqat format bo‘yicha tekshiradi: harf bilan boshlanadi, harf, raqam va pastki chiziqdan iborat, 3–32 belgi. Nik ko‘rsatilmaydi, shuning uchun loginni ikki marta solishtiring." },
    { name: "So‘mdagi summani ko‘ring", text: "kurs shu paytda qotadi." },
    { name: "15 daqiqa ichida to‘lang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan. Karta o‘tkazmasida aynan ko‘rsatilgan summani o‘tkazing." },
    { name: "Holatni kuzating", text: "botdagi «Tarix» bo‘limida «To‘lov kutilmoqda», keyin «To‘landi, jarayonda» va «Bajarildi» chiqadi. Balans odatda taxminan 1 daqiqada tushadi." },
    { name: "Steam’da tekshiring", text: "balans eski summa va qo‘shilgan dollar yig‘indisiga teng bo‘lishi kerak: $2.40 + $10 = $12.40." },
  ],
  locales: {
    uz: {
      title: "Steam balans 1 ga 1: $10 tanlasam hamyonga qancha tushadi?",
      excerpt: "Dollarli Steam hamyoniga $10 tanlasangiz, 1:1 shartida aynan $10 qo‘shiladi, so‘mdagi summa esa botda kurs bilan chiqadi. Maqolada balans hisobi, $9.99 lik o‘yin misoli va to‘ldirish qadamlari bor.",
      metaTitle: "Steam balans 1 ga 1: $10 tanlasam hamyonga qancha tushadi?",
      metaDescription: "Dollarli Steam hamyoniga $10 tanlasangiz, 1:1 shartida aynan $10 qo‘shiladi, so‘mdagi summa esa botda kurs bilan chiqadi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Steam баланс 1 к 1: сколько придёт на кошелёк, если выбрать $10?",
      excerpt: "При пополнении долларового кошелька Steam на $10 по условию 1:1 зачисляется ровно $10, а сумму в сумах бот показывает по курсу. В статье — расчёт баланса, пример с игрой за $9.99 и шаги пополнения.",
      metaTitle: "Steam баланс 1 к 1: сколько придёт на кошелёк",
      metaDescription: "При пополнении долларового кошелька Steam на $10 по условию 1:1 зачисляется ровно $10, а сумму в сумах бот показывает по курсу.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Steam Wallet 1:1 top-up: if I choose $10, how much reaches my wallet?",
      excerpt: "With a dollar Steam wallet and 1:1 terms, choosing $10 adds exactly $10. The soum amount is shown in the bot at the live rate. Inside: balance math, a $9.99 game example and top-up steps.",
      metaTitle: "Steam Wallet 1:1 top-up: if I choose $10",
      metaDescription: "With a dollar Steam wallet and 1:1 terms, choosing $10 adds exactly $10. The soum amount is shown in the bot at the live rate.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
