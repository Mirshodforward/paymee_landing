import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "steam-balans-yetmayapti-qancha-dollar-kerak";

/**
 * Steam balans yetmayapti — $12 qo‘shsam yetadimi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-20): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Steam o‘yinchisi «steam balans yetmayapti» deb qidirib, tanlagan o‘yiniga mavjud balansini hisobga olgan holda qancha dollar qo‘shishi kerakligini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-20):
 *   https://store.steampowered.com/steamaccount/addfunds
 *   https://store.steampowered.com/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>O‘yin $14.99 tursa va Steam hamyoningizda $3.40 bo‘lsa, yana <b>$11.59 kerak</b>. «Steam balans yetmayapti» degan vaziyatda bot kasr summani qabul qilsa, shu miqdorni qo‘shish yetadi. Faqat butun dollar qabul qilinsa va $12 varianti mavjud bo‘lsa, xariddan keyin hamyoningizda $0.41 qoladi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#steam-balans-yetmayapti-qancha-dollar", label: "Steam balans yetmayapti — qancha dollar kam?" },
          { href: "#oyin-narxi-va-mavjud-balansni", label: "O‘yin narxi va mavjud balansni qayerdan ko‘rish mumkin?" },
          { href: "#11-59-yoki-12-qoshsam", label: "$11.59 yoki $12 qo‘shsam, qancha pul qoladi?" },
          { href: "#steam-hamyoniga-kasr-dollar-qoshish", label: "Steam hamyoniga kasr dollar qo‘shish mumkinmi?" },
          { href: "#chegirma-ozgarsa-hisobni-qanday-yangilash", label: "Chegirma o‘zgarsa, hisobni qanday yangilash kerak?" },
          { href: "#yetishmayotgan-dollarni-somda-qanday-toldirish", label: "Yetishmayotgan dollarni so‘mda qanday to‘ldirish mumkin?" },
          { href: "#toldirgandan-keyin-ham-balans-yetmasa", label: "To‘ldirgandan keyin ham balans yetmasa, nima qilish kerak?" },
          { href: "#tolashdan-oldin-qancha-pul-ortishini", label: "To‘lashdan oldin qancha pul ortishini qanday bilaman?" },
        ]}
      />
      <h2 id="steam-balans-yetmayapti-qancha-dollar">Steam balans yetmayapti — qancha dollar kam?</h2>
      <p>Steam’ga qancha dollar tashlash kerakligini bilish uchun o‘yinning amaldagi narxidan hamyondagi mablag‘ni ayiring.</p>
      <p><b>O‘yin narxi − mavjud balans = yetishmayotgan summa.</b></p>
      <p>Masalan, siz olmoqchi bo‘lgan o‘yin $14.99 turadi. Oldingi xariddan hamyoningizda $3.40 qolgan. Kalkulyatorda hisoblasangiz, quyidagi natija chiqadi.</p>
      <p><b>$14.99 − $3.40 = $11.59.</b></p>
      <p>Demak, o‘yinni olish uchun hamyoningizga yana $11.59 tushishi kerak. O‘yinning to‘liq narxicha pul qo‘shsangiz, hisobingizda $18.39 yig‘iladi. Xariddan keyin avvalgi $3.40 hamyonda qoladi.</p>
      <p>Faqat shu o‘yinni xarid qilishni rejalashtirgan bo‘lsangiz, mavjud balansni hisobga olish bugun kartangizdan kamroq pul sarflashga yordam beradi.</p>
      <p>Hisob natijasini quyidagicha tushunish mumkin.</p>
      <ul>
        <li><b>Ayirma musbat chiqsa</b>, shuncha mablag‘ yetishmayapti.</li>
        <li><b>Ayirma nol chiqsa</b>, hamyondagi pul o‘yin narxiga teng.</li>
        <li><b>Ayirma manfiy chiqsa</b>, xariddan keyin ham pulingiz qoladi.</li>
      </ul>
      <p>Oxirgi ikki holatda o‘yinning amaldagi narxini qoplash uchun qo‘shimcha mablag‘ kerak bo‘lmaydi.</p>
      <Notice label={"Muhim"}>Maqoladagi dollar summalari shartli hisob misollaridir. O‘yinning haqiqiy narxini Steam do‘konida, to‘ldirish mumkin bo‘lgan miqdorlarni GemPay botida tekshiring.</Notice>
      <h2 id="oyin-narxi-va-mavjud-balansni">O‘yin narxi va mavjud balansni qayerdan ko‘rish mumkin?</h2>
      <p>Hisobni o‘yin sotib olinadigan Steam akkauntida bajaring. Uyda bir nechta odam bitta kompyuterdan foydalansa, avval qaysi akkaunt ochilganini tekshirib oling.</p>
      <Steps>
        <Step title={"Akkauntga kiring"}>xarid qilmoqchi bo‘lgan Steam hisobingizni oching. Joriy balansni ko‘rish uchun tizimga kirish kerak.</Step>
        <Step title={"O‘yinni toping"}><a href={"https://store.steampowered.com/"} target="_blank" rel="noopener noreferrer">Steam do‘konida</a> kerakli o‘yin sahifasini oching. Akkauntingizda ko‘rsatilgan narxni yozib oling.</Step>
        <Step title={"Chegirmani tekshiring"}>odatiy va chegirmali narx yonma-yon tursa, hozir xarid qilish mumkin bo‘lgan narxni hisobga oling.</Step>
        <Step title={"Hamyoningizni oching"}><a href={"https://store.steampowered.com/steamaccount/addfunds"} target="_blank" rel="noopener noreferrer">Steam Wallet sahifasida</a> mavjud balansni ko‘ring. «Add funds» tugmasi mablag‘ qo‘shish uchun mo‘ljallangan. Hisoblash uchun hozircha balansni bilish kifoya.</Step>
        <Step title={"Valyutani solishtiring"}>o‘yin narxi va hamyondagi mablag‘ bir xil valyutada ko‘rsatilganini tekshiring.</Step>
      </Steps>
      <p>Steam Wallet sahifasida «Login to see your current account balance» yozuvi chiqsa, akkauntga kiring. Balans ko‘rinmayotgan paytda uni nol deb hisoblasangiz, keragidan ortiq pul qo‘shib yuborishingiz mumkin.</p>
      <p>O‘zbekiston akkauntlarida Steam hamyoni odatda dollarda bo‘ladi. Sizda boshqa valyuta ko‘rsatilsa, hisobni o‘sha valyutada bajaring. Dollarli buyurtma bunday hamyonga qanday tushishini to‘lovdan oldin aniqlashtiring.</p>
      <p>Steam do‘konidagi chegirmali narxlar ko‘rinishi, balansni ko‘rish talabi va «Add funds» tugmasi 2026-12-20 kuni tekshirilgan.</p>
      <InlineCta text={"Steam hamyonini to‘ldirish"} />
      <h2 id="11-59-yoki-12-qoshsam">$11.59 yoki $12 qo‘shsam, qancha pul qoladi?</h2>
      <p>GemPay orqali dollarli Steam hamyonini to‘ldirganda tanlangan dollar miqdori hisobga 1:1 tushadi. Yangi balansni bilish uchun avvalgi mablag‘ga buyurtma summasini qo‘shing.</p>
      <p>Quyidagi jadvalda o‘yin $14.99, boshlang‘ich balans $3.40 deb olingan. To‘ldirish summalari hisobni tushuntirish uchun keltirilgan. Ularning botda mavjudligini alohida tekshiring.</p>
      <CompareTable
        headers={["Qo‘shiladigan summa", "Yangi balans", "Xarid natijasi"]}
        rows={[
          ["$11", "$14.40", "Yana $0.59 yetmaydi"],
          ["$11.59", "$14.99", "Pul aniq yetadi"],
          ["$12", "$15.40", "$0.41 qoladi"],
          ["$14.99", "$18.39", "$3.40 qoladi"],
        ]}
      />
      <h3>Kasr summa qabul qilinsa</h3>
      <p>Botda $11.59 kiritish mumkin bo‘lsa, hamyoningizda $3.40 + $11.59 = $14.99 yig‘iladi.</p>
      <p>O‘yin narxi o‘zgarmasa va xaridni hamyondan to‘liq to‘lasangiz, qoldiq $0.00 bo‘ladi. Faqat bitta o‘yinga yetadigan mablag‘ qo‘shmoqchi bo‘lsangiz, bu hisob sizga mos keladi.</p>
      <h3>Faqat butun dollar qabul qilinsa</h3>
      <p>$11.59 ni yuqoriga yaxlitlaganda $12 chiqadi. Bot shu miqdorni qabul qilsa, yangi balansingiz $15.40 bo‘ladi.</p>
      <p>Xariddan keyingi qoldiqni aniqlash uchun yangi balansdan o‘yin narxini ayiring.</p>
      <p><b>$15.40 − $14.99 = $0.41.</b></p>
      <p>Bu 41 sent yuqoriga yaxlitlash hisobidan ortadi. Keyingi safar boshqa o‘yin uchun qancha pul kerakligini hisoblayotganda shu qoldiqni ham inobatga olasiz.</p>
      <h3>$11 qo‘shilsa</h3>
      <p>Sentlarni hisobga olmay, $11 qo‘shsangiz, hamyonda $14.40 yig‘iladi. O‘yin uchun yana 59 sent yetishmaydi.</p>
      <p>Botdagi eng kam buyurtma miqdori bundan yuqori bo‘lsa, aynan 59 sentni alohida qo‘shish imkoni bo‘lmasligi mumkin. Shu sababli butun dollar tanlashga to‘g‘ri kelsa, yetishmayotgan summani yuqoriga yaxlitlang.</p>
      <p>Dollarli hamyonga buyurtma summasi qanday tushishi <Link href="/blog/steam-balans-1-ga-1-10-dollar">Steam balansini 1:1 to‘ldirish misolida</Link> batafsil tushuntirilgan.</p>
      <h2 id="steam-hamyoniga-kasr-dollar-qoshish">Steam hamyoniga kasr dollar qo‘shish mumkinmi?</h2>
      <p>GemPay botida tayyor dollar miqdorini tanlash yoki ruxsat etilgan chegaralar ichida summani o‘zingiz yozish mumkin. Aynan $11.59 kiritish imkoniyati va butun dollar bo‘yicha cheklov tasdiqlanmagan.</p>
      <p>Summa kiritish maydonida hisoblagan qiymatingiz bilan buyurtma yaratish mumkinligini tekshiring. Keyingi qaror bot ko‘rsatgan variantlarga bog‘liq.</p>
      <CompareTable
        headers={["Botdagi imkoniyat", "$11.59 yetishmaganda nima qilish kerak?"]}
        rows={[
          ["Kasr summa qabul qilinadi", "$11.59 ni kiritib tekshiring"],
          ["Faqat butun dollar kiritiladi", "$12 miqdori mavjudligini tekshiring"],
          ["Tayyor miqdorlar ko‘rsatilgan", "$11.59 ni qoplaydigan eng kichik variantni toping"],
          ["Kamomad minimal buyurtmadan kichik", "Eng kam buyurtmadan qancha pul ortishini hisoblang"],
        ]}
      />
      <p>Tayyor miqdorlardan birini tanlayotganda har safar yangi balansni boshidan hisoblash shart emas. Tanlangan miqdordan yetishmayotgan summani ayirsangiz, xariddan keyingi qoldiqni bilasiz.</p>
      <p>Masalan, $12 − $11.59 = $0.41. Ayirma manfiy chiqsa, tanlangan miqdor o‘yinga yetmaydi.</p>
      <p>Steam’ning o‘z hamyonini to‘ldirish sahifasida ham tayyor miqdorlar ko‘rsatiladi. O‘zbekiston akkauntlari uchun amaldagi dollar variantlari va minimal summa bu maqolada tasdiqlanmagan.</p>
      <p>GemPay’dagi eng kichik va eng katta buyurtma miqdorini botning Steam bo‘limidan tekshiring.</p>
      <h2 id="chegirma-ozgarsa-hisobni-qanday-yangilash">Chegirma o‘zgarsa, hisobni qanday yangilash kerak?</h2>
      <p>Steam do‘konida o‘yinning odatiy va chegirmali narxi alohida ko‘rsatilishi mumkin. Chegirma davomida xarid qilmoqchi bo‘lsangiz, hisobni amaldagi chegirmali narx bilan bajaring.</p>
      <p>Masalan, avval $14.99 turgan o‘yin chegirma bilan $12.99 bo‘ldi, deylik. Hamyoningizda hali ham $3.40 bor.</p>
      <CompareTable
        headers={["O‘yinning shartli narxi", "Mavjud balans", "Yetishmayotgan summa", "Butun dollarga yuqoriga yaxlitlansa"]}
        rows={[
          ["$14.99", "$3.40", "$11.59", "$12"],
          ["$12.99", "$3.40", "$9.59", "$10"],
        ]}
      />
      <p>Chegirmali narxda $12.99 − $3.40 = $9.59 chiqadi. O‘yin $2 arzonlashgani uchun kerakli qo‘shimcha mablag‘ ham $2 ga kamayadi.</p>
      <p>Endi ertalab chegirmali narxga qarab $9.59 kerakligini hisoblab qo‘yganingizni tasavvur qiling. Kechqurun to‘lov qilmoqchi bo‘lganingizda o‘yin yana $14.99 turibdi. Ertalabki hisob bo‘yicha hamyonni to‘ldirsangiz, xaridga $2 yetmay qoladi.</p>
      <p>Buyurtma yaratishdan oldin o‘yin sahifasini qayta oching. Orada hamyondan boshqa xarid uchun pul sarflagan bo‘lsangiz, balansni ham yangidan tekshiring.</p>
      <p>Narx va balans bir vaqtda o‘zgargan bo‘lsa, avvalgi hisobga tuzatish kiritishdan ko‘ra yangi narxdan yangi balansni ayirish osonroq.</p>
      <h2 id="yetishmayotgan-dollarni-somda-qanday-toldirish">Yetishmayotgan dollarni so‘mda qanday to‘ldirish mumkin?</h2>
      <p>Kerakli dollar miqdorini aniqlagach, kartangizdan qancha so‘m ketishini tekshiring. GemPay’da <b>so‘mdagi summa va kurs botda ko‘rsatiladi</b>. Kurs buyurtma yaratilgan paytda belgilanadi.</p>
      <Steps>
        <Step title={"Steam loginingizni toping"}>«Account details» sahifasidan account name’ni oling. Profil nomi yoki emailni kiritmang. Kerak bo‘lsa, <Link href="/blog/steam-login-nima">Steam loginini topish qo‘llanmasidan</Link> foydalaning.</Step>
        <Step title={"Steam bo‘limini oching"}><a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">GemPay botiga</a> kirib, Steam loginingizni yozing. Bot login formatini tekshiradi, akkaunt egasining nikini ko‘rsatmaydi.</Step>
        <Step title={"Dollar miqdorini belgilang"}>hisoblangan $11.59 yoki yuqoriga yaxlitlangan $12 ni botdagi imkoniyatlar bilan solishtiring. Mos miqdorni tanlang yoki qo‘lda kiriting.</Step>
        <Step title={"So‘mdagi summani tekshiring"}>bot ko‘rsatgan kurs va jami to‘lovni ko‘ring. Kartangizdagi mablag‘ yetishini tekshiring.</Step>
        <Step title={"To‘lov usulini tanlang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalanishingiz mumkin. Katta summali buyurtmalarda faqat karta o‘tkazmasi qoladi.</Step>
        <Step title={"Buyurtmani yakunlang"}>login, dollardagi miqdor va so‘mdagi jami to‘lovni qayta solishtiring. Ma’lumotlar to‘g‘ri bo‘lsa, buyurtmani 15 daqiqa ichida to‘lang.</Step>
      </Steps>
      <p>Dollar miqdorini tanlashda yuqoriga yaxlitlash kerak bo‘lishi mumkin. Karta o‘tkazmasida esa bot ko‘rsatgan <b>so‘m summasini aynan yuboring</b>. Boshqa summa o‘tkazilsa, tizim to‘lovni avtomatik aniqlay olmaydi.</p>
      <p>Steam hamyonini to‘ldirish uchun parol yoki Steam Guard kodi talab qilinmaydi. Steam Guard himoyasini o‘chirmang.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Steam hamyonini so‘mda to‘ldirish</a></p>
      <h2 id="toldirgandan-keyin-ham-balans-yetmasa">To‘ldirgandan keyin ham balans yetmasa, nima qilish kerak?</h2>
      <p>Avval yangi balansni oldingi balans bilan solishtiring. Masalan, avval $3.40 bor edi, hozir $15.40 ko‘rinmoqda. Orada boshqa xarid qilmagan bo‘lsangiz, hamyonga $12 qo‘shilgan.</p>
      <p>O‘yinga pul baribir yetmayotgan bo‘lsa, uning joriy narxini qayta tekshiring. Balans umuman o‘zgarmagan bo‘lsa, GemPay botidagi «Tarix» bo‘limini oching.</p>
      <CompareTable
        headers={["Holat", "Keyingi harakat"]}
        rows={[
          ["Balans oshdi, lekin o‘yinga yetmayapti", "Yangi balansni amaldagi narxdan ayiring"],
          ["«To‘lov kutilmoqda»", "To‘lov amalga oshganini va o‘tkazilgan summani tekshiring"],
          ["«To‘landi, jarayonda»", "Buyurtma bajarilishini kuting, qayta to‘lamang"],
          ["«Bajarildi», ammo pul ko‘rinmayapti", "Buyurtmadagi loginni ochiq Steam akkaunti bilan solishtiring"],
          ["«Xato»", "Buyurtma raqamini saqlang va pul qaytarilishini tekshiring"],
        ]}
      />
      <p>GemPay orqali Steam balansi odatda taxminan 1 daqiqada to‘ldiriladi. Provayderda navbat bo‘lsa, jarayon 15 daqiqagacha davom etishi mumkin.</p>
      <p>Mavjud bo‘lmagan login kiritilsa, buyurtmada «Xato» holati chiqadi. Bajarilmagan buyurtma uchun mablag‘ 3 ish kuni ichida to‘liq qaytariladi.</p>
      <p>Boshqa odamning mavjud loginini kiritib yuborsangiz, pul o‘sha akkauntga tushadi va qaytarilmaydi. Bot akkaunt egasining nikini ko‘rsatmagani sababli loginni to‘lovdan oldin harfma-harf solishtirish kerak.</p>
      <p>Muammo davom etsa, <Link href="/blog/steam-balansi-tushmadi">Steam balansi tushmaganda bajariladigan tekshiruvlar</Link> bilan tanishing. Buyurtma raqamini ko‘rsatib, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> orqali yordam so‘rang.</p>
      <h2 id="tolashdan-oldin-qancha-pul-ortishini">To‘lashdan oldin qancha pul ortishini qanday bilaman?</h2>
      <p>Bir nechta mos to‘ldirish varianti chiqsa, xariddan keyingi qoldiqni solishtiring. Buning uchun o‘yin narxi, hozirgi balans va tanlagan dollar miqdori kerak.</p>
      <p><b>Mavjud balans + qo‘shiladigan summa − o‘yin narxi = xariddan keyingi qoldiq.</b></p>
      <p>Misolimizda $3.40 + $12 − $14.99 = $0.41. Bot $11.59 ni ham qabul qilsa, o‘yinni shu narxda xarid qilgandan keyin pul ortib qolmaydi.</p>
      <p>Steam hamyonidagi mablag‘ni boshqa akkauntga o‘tkazish, naqdga aylantirish yoki kartaga qaytarish mumkin emas. Kattaroq tayyor summani tanlashdan oldin ortgan pulni keyingi xaridga ishlatishni rejalashtirganmisiz, shuni hisobga oling.</p>
      <p>$14.99 lik o‘yin va $3.40 balans uchun $11.59 yetishmaydi. <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">Steam hamyonini so‘mda to‘ldirish</a> vaqtida shu farqni qoplaydigan eng kichik mos miqdorni tanlang. To‘lovdan oldin login va so‘mdagi jami summani tekshiring.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds", label: "Steam Wallet - Add Funds" },
          { href: "https://store.steampowered.com/", label: "Welcome to Steam" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "O‘yin $14.99, balansim $3.40. Qancha to‘ldirsam yetadi?", answer: "Yana $11.59 kerak. Bot sent bilan to‘ldirishga ruxsat bersa, shu miqdor yetadi. Faqat butun dollar qabul qilinsa va $12 varianti mavjud bo‘lsa, uni tanlaganda xariddan $0.41 ortadi." },
  { question: "Steam hamyoniga aynan $11.59 qo‘shsa bo‘ladimi?", answer: "GemPay’da summani qo‘lda kiritish mumkin, ammo aynan $11.59 qabul qilinishi tasdiqlanmagan. Shu miqdorni yozib, bot buyurtma yaratishga ruxsat berishini tekshiring." },
  { question: "$12 qo‘shsam, qolgan $0.41 qayerda qoladi?", answer: "Boshlang‘ich balansingiz $3.40 bo‘lsa va o‘yinni $14.99 ga olsangiz, 41 sent Steam hamyoningizda qoladi. Uni keyingi xarid uchun hisobga olishingiz mumkin." },
  { question: "Steam balansim o‘yin narxidan ko‘p bo‘lsa, yana pul tashlashim kerakmi?", answer: "Yo‘q. Hamyondagi mablag‘ o‘yinning amaldagi narxini to‘liq qoplasa, shu xarid uchun qo‘shimcha pul kerak bo‘lmaydi." },
  { question: "Steam’ga eng kam qancha dollar tashlash mumkin?", answer: "GemPay’dagi minimal buyurtma miqdorini botning Steam bo‘limidan ko‘ring. O‘zbekiston akkauntlari uchun Steam’ning o‘zidagi eng kam dollar summasi tasdiqlanmagan." },
  { question: "Chegirma tugasa, yetishmayotgan pulni qayta hisoblaymanmi?", answer: "Ha. Masalan, o‘yin narxi $12.99 dan $14.99 ga qaytsa va balansingiz o‘zgarmasa, avvalgi hisobga nisbatan yana $2 kerak bo‘ladi." },
  { question: "Steam balansim yevroda bo‘lsa, qanday hisoblayman?", answer: "O‘yinning yevrodagi narxidan hamyondagi yevro miqdorini ayiring. Dollarli buyurtma yevro hamyoniga qanday tushishini to‘lashdan oldin yordam xizmatidan aniqlang." },
  { question: "Steam’ga $12 tashlash uchun kartamda qancha so‘m bo‘lishi kerak?", answer: "Bot $12 miqdorini qabul qilsa, buyurtma oynasida uning amaldagi kurs bo‘yicha so‘mdagi qiymati chiqadi. Kartangizda ko‘rsatilgan jami to‘lovga yetadigan mablag‘ bo‘lishi kerak." },
  { question: "Steam balansini to‘ldirishda profil nomini yozsam bo‘ladimi?", answer: "«Account details» sahifasidagi account name’ni kiriting. Profil nomi va login farq qilishi mumkin, bot esa login egasining nikini ko‘rsatmaydi." },
  { question: "Pul yechildi, lekin Steam balansim o‘zgarmadi. Yana to‘laymi?", answer: "Qayta to‘lamang. «Tarix» bo‘limida «To‘landi, jarayonda» yozuvi bo‘lsa, provayder navbati sababli 15 daqiqagacha kuting. Shundan keyin ham pul tushmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если игра стоит 14,99 $, а на балансе Steam осталось 3,40 $, вам <b>не хватает 11,59 $</b>. Если бот принимает суммы с центами, достаточно пополнить кошелёк ровно на эту сумму. Если доступны только целые доллары и можно выбрать 12 $, после покупки игры останется 0,41 $.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#steam-balans-yetmayapti-qancha-dollar", label: "Как посчитать, сколько денег не хватает в Steam?" },
          { href: "#oyin-narxi-va-mavjud-balansni", label: "Где посмотреть цену игры и баланс кошелька Steam?" },
          { href: "#11-59-yoki-12-qoshsam", label: "Сколько останется, если пополнить Steam на 11,59 $ или 12 $?" },
          { href: "#steam-hamyoniga-kasr-dollar-qoshish", label: "Можно ли пополнить кошелёк Steam на сумму с центами?" },
          { href: "#chegirma-ozgarsa-hisobni-qanday-yangilash", label: "Как пересчитать сумму, если скидка на игру изменилась?" },
          { href: "#yetishmayotgan-dollarni-somda-qanday-toldirish", label: "Как пополнить Steam на недостающую сумму в сумах?" },
          { href: "#toldirgandan-keyin-ham-balans-yetmasa", label: "Что делать, если после пополнения денег всё равно не хватает?" },
          { href: "#tolashdan-oldin-qancha-pul-ortishini", label: "Как заранее узнать, сколько денег останется после покупки?" },
        ]}
      />
      <h2 id="steam-balans-yetmayapti-qancha-dollar">Как посчитать, сколько денег не хватает в Steam?</h2>
      <p>Чтобы узнать, на какую сумму пополнить кошелёк Steam, вычтите из текущей цены игры деньги, которые уже есть на вашем балансе.</p>
      <p><b>Цена игры − текущий баланс = недостающая сумма.</b></p>
      <p>Допустим, игра, которую вы давно хотели купить, сейчас стоит 14,99 $. После предыдущей покупки в кошельке осталось 3,40 $. Откройте калькулятор на телефоне и посчитайте разницу.</p>
      <p><b>14,99 $ − 3,40 $ = 11,59 $.</b></p>
      <p>Именно столько должно поступить на баланс, чтобы денег хватило на игру. Если пополнить кошелёк на полную стоимость игры, то есть на 14,99 $, на счету окажется 18,39 $. После покупки у вас останутся те же 3,40 $, которые были в кошельке изначально.</p>
      <p>Если сейчас вы планируете купить только одну игру, учёт старого остатка позволит потратить меньше денег с карты.</p>
      <p>Когда результат вычисления равен нулю, денег хватает ровно на покупку. Если получилось отрицательное число, на балансе уже больше денег, чем стоит игра. В обоих случаях пополнять кошелёк не нужно.</p>
      <Notice label={"Важно"}>Все суммы в долларах в этой статье приведены для примера. Актуальную цену игры проверяйте в магазине Steam, а доступные суммы пополнения — в боте GemPay.</Notice>
      <h2 id="oyin-narxi-va-mavjud-balansni">Где посмотреть цену игры и баланс кошелька Steam?</h2>
      <p>Проверяйте цену и баланс в том аккаунте, на котором собираетесь купить игру. Если дома за одним компьютером играют несколько человек, сначала убедитесь, что вошли в нужную учётную запись Steam.</p>
      <Steps>
        <Step title={"Войдите в аккаунт"}>откройте свою учётную запись Steam. Чтобы увидеть текущий баланс кошелька, нужно авторизоваться.</Step>
        <Step title={"Найдите игру"}>откройте её страницу в <a href={"https://store.steampowered.com/"} target="_blank" rel="noopener noreferrer">магазине Steam</a>. Запишите цену, которую видите в своём аккаунте.</Step>
        <Step title={"Проверьте скидку"}>если рядом указаны обычная цена и цена со скидкой, для расчёта возьмите ту, по которой игру можно купить сейчас.</Step>
        <Step title={"Посмотрите баланс"}>перейдите на <a href={"https://store.steampowered.com/steamaccount/addfunds"} target="_blank" rel="noopener noreferrer">страницу кошелька Steam</a>. Кнопка «Add funds» предназначена для пополнения. Пока достаточно узнать, сколько денег уже есть на счету.</Step>
        <Step title={"Сверьте валюту"}>убедитесь, что стоимость игры и остаток в кошельке указаны в одной валюте.</Step>
      </Steps>
      <p>Если на странице кошелька появилась надпись «Login to see your current account balance», войдите в аккаунт. Пока баланс не отображается, не спешите считать его нулевым. Иначе можно случайно перевести больше денег, чем требуется для покупки.</p>
      <p>У аккаунтов Steam из Узбекистана кошелёк обычно в долларах. Если у вас отображается другая валюта, рассчитывайте разницу в ней. Перед оплатой уточните, как пополнение в долларах будет зачислено на такой кошелёк.</p>
      <p>Отображение цен в магазине Steam и страницу пополнения кошелька проверили 20 декабря 2026 года.</p>
      <InlineCta text={"Пополнение кошелька Steam"} />
      <h2 id="11-59-yoki-12-qoshsam">Сколько останется, если пополнить Steam на 11,59 $ или 12 $?</h2>
      <p>При пополнении долларового кошелька Steam через GemPay выбранная сумма в долларах зачисляется в соотношении 1:1. Чтобы узнать будущий баланс, прибавьте сумму заказа к деньгам, которые уже лежат в кошельке.</p>
      <p>Во всех примерах ниже игра стоит 14,99 $, а начальный баланс составляет 3,40 $. Доступность каждой суммы пополнения из таблицы нужно проверить в боте.</p>
      <CompareTable
        headers={["Сумма пополнения", "Новый баланс", "Хватит ли на игру"]}
        rows={[
          ["11 $", "14,40 $", "Не хватит ещё 0,59 $"],
          ["11,59 $", "14,99 $", "Хватит ровно на покупку"],
          ["12 $", "15,40 $", "Останется 0,41 $"],
          ["14,99 $", "18,39 $", "Останется 3,40 $"],
        ]}
      />
      <h3>Если можно указать сумму с центами</h3>
      <p>Если бот позволяет ввести 11,59 $, после зачисления в кошельке будет 3,40 $ + 11,59 $ = 14,99 $. При условии, что цена игры не изменится и вы полностью оплатите её из кошелька, остаток составит 0,00 $.</p>
      <p>Такой вариант подойдёт, если вы хотите внести ровно столько, сколько нужно на одну игру.</p>
      <h3>Если доступны только целые доллары</h3>
      <p>При округлении 11,59 $ в большую сторону получается 12 $. Если бот принимает такую сумму, после пополнения на балансе будет 15,40 $.</p>
      <p>Теперь можно вычислить остаток после покупки.</p>
      <p><b>15,40 $ − 14,99 $ = 0,41 $.</b></p>
      <p>Эти 41 цент останутся в кошельке из-за округления. Когда соберётесь покупать следующую игру, учтите их при расчёте недостающей суммы.</p>
      <h3>Если отбросить центы</h3>
      <p>После пополнения на 11 $ в кошельке окажется 14,40 $. До стоимости игры всё ещё будет не хватать 59 центов. Если минимальная сумма заказа в боте выше, отдельно добавить недостающие 59 центов может не получиться.</p>
      <p>Поэтому при необходимости округляйте сумму до целого доллара в большую сторону. Подробнее о том, сколько денег поступает на долларовый кошелёк, рассказано в <Link href="/blog/steam-balans-1-ga-1-10-dollar">примере пополнения Steam в соотношении 1:1</Link>.</p>
      <h2 id="steam-hamyoniga-kasr-dollar-qoshish">Можно ли пополнить кошелёк Steam на сумму с центами?</h2>
      <p>В боте GemPay можно выбрать готовую сумму в долларах или ввести свою в пределах допустимых значений. Возможность указать ровно 11,59 $ и наличие ограничения на ввод только целых долларов пока не подтверждены.</p>
      <p>Введите рассчитанную сумму в соответствующее поле и проверьте, позволяет ли бот оформить заказ. Дальнейший выбор зависит от доступных вариантов пополнения.</p>
      <CompareTable
        headers={["Что доступно в боте", "Как поступить, если не хватает 11,59 $"]}
        rows={[
          ["Можно вводить сумму с центами", "Попробуйте указать 11,59 $"],
          ["Принимаются только целые доллары", "Проверьте, доступно ли пополнение на 12 $"],
          ["Есть выбор из готовых сумм", "Найдите наименьшую сумму, которая покроет 11,59 $"],
          ["Недостающая сумма меньше минимального заказа", "Посчитайте, сколько останется при минимальном пополнении"],
        ]}
      />
      <p>Если вы выбираете из нескольких готовых сумм, каждый раз пересчитывать весь баланс необязательно. Чтобы узнать остаток после покупки, достаточно вычесть недостающую сумму из выбранного пополнения.</p>
      <p>Например, 12 $ − 11,59 $ = 0,41 $. Если при таком расчёте получилось отрицательное число, выбранного пополнения для покупки игры не хватит.</p>
      <p>На странице пополнения самого Steam тоже есть готовые суммы. Актуальные варианты в долларах и минимальная сумма для аккаунта из Узбекистана в этой статье не подтверждены. Нижнюю и верхнюю границы заказа через GemPay проверяйте в боте.</p>
      <h2 id="chegirma-ozgarsa-hisobni-qanday-yangilash">Как пересчитать сумму, если скидка на игру изменилась?</h2>
      <p>В магазине Steam могут отдельно отображаться обычная цена игры и цена со скидкой. Если собираетесь купить игру во время распродажи, используйте для расчёта действующую цену со скидкой.</p>
      <p>Допустим, раньше игра стоила 14,99 $, а теперь продаётся за 12,99 $. В кошельке по-прежнему лежат 3,40 $.</p>
      <CompareTable
        headers={["Условная цена игры", "Текущий баланс", "Сколько не хватает", "С округлением вверх до целого доллара"]}
        rows={[
          ["14,99 $", "3,40 $", "11,59 $", "12 $"],
          ["12,99 $", "3,40 $", "9,59 $", "10 $"],
        ]}
      />
      <p>Во время скидки расчёт будет таким — 12,99 $ − 3,40 $ = 9,59 $. Игра подешевела на 2 $, поэтому и внести на баланс нужно на 2 $ меньше.</p>
      <p>Теперь представьте, что утром вы посмотрели цену со скидкой и решили пополнить кошелёк на 9,59 $. Вечером, когда собрались платить, игра снова стоит 14,99 $. Если воспользоваться утренним расчётом, на покупку не хватит 2 $.</p>
      <p>Перед оформлением заказа ещё раз откройте страницу игры. Если с момента первого расчёта вы успели что-то купить за деньги из кошелька Steam, проверьте и новый баланс.</p>
      <h2 id="yetishmayotgan-dollarni-somda-qanday-toldirish">Как пополнить Steam на недостающую сумму в сумах?</h2>
      <p>После расчёта суммы в долларах узнайте, сколько денег понадобится на карте. В GemPay <b>курс и итоговая сумма в сумах отображаются в боте</b>. Курс фиксируется в момент создания заказа.</p>
      <Steps>
        <Step title={"Найдите логин Steam"}>откройте страницу «Account details» и скопируйте имя учётной записи (account name). Не вводите имя профиля или адрес электронной почты. При необходимости воспользуйтесь <Link href="/blog/steam-login-nima">инструкцией по поиску логина Steam</Link>.</Step>
        <Step title={"Откройте раздел Steam"}>перейдите в <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">бот GemPay</a> и введите логин. Бот проверяет формат записи, но ник владельца аккаунта не показывает.</Step>
        <Step title={"Укажите сумму в долларах"}>проверьте, можно ли ввести рассчитанные 11,59 $ или округлённые 12 $. Выберите подходящую сумму из списка или впишите её вручную.</Step>
        <Step title={"Проверьте стоимость в сумах"}>посмотрите курс и итоговую сумму платежа в боте. Убедитесь, что на карте достаточно денег.</Step>
        <Step title={"Выберите способ оплаты"}>доступны UzCard, HUMO, Click, Uzum Bank и баланс бота GemPay. Для крупных заказов бот может оставить только перевод на карту.</Step>
        <Step title={"Завершите заказ"}>ещё раз сверьте логин, сумму пополнения в долларах и итоговую стоимость в сумах. Если всё указано правильно, оплатите заказ в течение 15 минут.</Step>
      </Steps>
      <p>При выборе суммы пополнения в долларах иногда приходится округлять её вверх. <b>При переводе на карту отправляйте точную сумму в сумах, указанную ботом.</b> Если перевести другую сумму, система не сможет автоматически распознать платёж.</p>
      <p>Для пополнения кошелька Steam не нужны пароль и код Steam Guard. Отключать защиту Steam Guard тоже не требуется.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Пополнение кошелька Steam в сумах</a></p>
      <h2 id="toldirgandan-keyin-ham-balans-yetmasa">Что делать, если после пополнения денег всё равно не хватает?</h2>
      <p>Сначала сравните новый баланс с предыдущим. Например, раньше в кошельке было 3,40 $, а теперь отображается 15,40 $. Значит, на счёт поступили 12 $. Если купить игру по-прежнему не получается из-за нехватки денег, проверьте её текущую стоимость.</p>
      <p>Если баланс совсем не изменился, откройте раздел «Tarix» («История») в боте GemPay.</p>
      <CompareTable
        headers={["Ситуация или статус заказа", "Что делать дальше"]}
        rows={[
          ["Баланс вырос, но денег на игру не хватает", "Вычтите новый баланс из текущей цены игры"],
          ["«To‘lov kutilmoqda» — ожидается оплата", "Проверьте, прошёл ли платёж и какую сумму вы перевели"],
          ["«To‘landi, jarayonda» — оплачено, в обработке", "Дождитесь выполнения заказа, повторно не платите"],
          ["«Bajarildi» — выполнено, но денег не видно", "Сверьте логин в заказе с аккаунтом, открытым в Steam"],
          ["«Xato» — ошибка", "Сохраните номер заказа и проверьте возврат денег"],
        ]}
      />
      <p>Через GemPay деньги обычно поступают на баланс Steam примерно за 1 минуту. Если у провайдера образовалась очередь, обработка может занять до 15 минут.</p>
      <p>Если вы указали несуществующий логин, заказ получит статус «Xato», а деньги вернутся. За невыполненный заказ предусмотрен полный возврат средств в течение 3 рабочих дней.</p>
      <p>При ошибке в логине возможна и другая ситуация. Если введённый логин принадлежит другому пользователю Steam, деньги поступят на его аккаунт. Уже зачисленные средства возврату не подлежат. Поэтому перед оплатой сверяйте логин символ за символом.</p>
      <p>Если проблема сохраняется, воспользуйтесь <Link href="/blog/steam-balansi-tushmadi">инструкцией на случай, когда деньги не поступили на баланс Steam</Link>. Для обращения в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> подготовьте номер заказа.</p>
      <h2 id="tolashdan-oldin-qancha-pul-ortishini">Как заранее узнать, сколько денег останется после покупки?</h2>
      <p>Если бот предлагает несколько подходящих сумм пополнения, сравните остаток после покупки для каждого варианта. Для расчёта понадобятся цена игры, текущий баланс и сумма, которую вы собираетесь внести.</p>
      <p><b>Текущий баланс + сумма пополнения − цена игры = остаток после покупки.</b></p>
      <p>В нашем примере получится 3,40 $ + 12 $ − 14,99 $ = 0,41 $. Если бот также принимает 11,59 $, при пополнении на эту сумму и покупке игры по той же цене остаток будет нулевым.</p>
      <p>Деньги из кошелька Steam нельзя перевести на другой аккаунт, обналичить или вернуть на карту. Если выбираете более крупную готовую сумму, подумайте, планируете ли вы потратить остаток на следующую покупку.</p>
      <p>Для игры за 14,99 $ при балансе 3,40 $ не хватает ровно 11,59 $. При <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">пополнении кошелька Steam в сумах</a> ориентируйтесь на эту разницу, а перед оплатой сверьте логин и итоговую сумму в сумах.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds", label: "Steam Wallet - Add Funds" },
          { href: "https://store.steampowered.com/", label: "Welcome to Steam" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Игра стоит 14,99 $, на балансе 3,40 $. Сколько нужно добавить?", answer: "До покупки не хватает 11,59 $. Если бот принимает суммы с центами, внесите ровно столько. Если доступны только целые доллары и есть вариант на 12 $, после покупки останется 0,41 $." },
  { question: "Можно ли пополнить Steam ровно на 11,59 $?", answer: "В GemPay предусмотрен ручной ввод суммы, но возможность внести именно 11,59 $ пока не подтверждена. Введите это значение и посмотрите, разрешит ли бот создать заказ." },
  { question: "Куда денутся оставшиеся 0,41 $, если я пополню баланс на 12 $?", answer: "После покупки игры за 14,99 $ эти 41 цент останутся в вашем кошельке Steam. Их можно учесть при расчёте суммы следующего пополнения." },
  { question: "Нужно ли пополнять Steam, если на балансе больше денег, чем стоит игра?", answer: "Нет. Если текущий баланс полностью покрывает стоимость игры, дополнительных средств для её покупки не требуется." },
  { question: "Какая минимальная сумма пополнения Steam в долларах?", answer: "Актуальный минимум GemPay можно посмотреть в разделе Steam в боте. Минимальная сумма пополнения через сам Steam в долларах для аккаунтов из Узбекистана пока не подтверждена." },
  { question: "Нужно ли пересчитывать сумму, если скидка закончилась?", answer: "Да. Если цена вернулась с 12,99 $ к 14,99 $, а баланс остался прежним, понадобится на 2 $ больше, чем вы рассчитали во время скидки." },
  { question: "Как посчитать недостающую сумму, если кошелёк Steam в евро?", answer: "Вычтите из цены игры в евро остаток в кошельке в той же валюте. До оплаты уточните у поддержки, как заказ в долларах будет зачислен на кошелёк в евро." },
  { question: "Сколько сумов должно быть на карте, чтобы пополнить Steam на 12 $?", answer: "Если бот принимает заказ на 12 $, в окне оформления появится стоимость в сумах по текущему курсу. На карте должно хватать денег на всю указанную сумму платежа." },
  { question: "Можно ли при пополнении Steam указать имя профиля?", answer: "Введите имя учётной записи (account name) со страницы «Account details». Оно может отличаться от имени профиля, а проверить получателя по нику в боте не получится." },
  { question: "Деньги с карты списались, а баланс Steam не изменился. Платить ещё раз?", answer: "Повторно не платите. Если в разделе «Tarix» указан статус «To‘landi, jarayonda», обработка из-за очереди у провайдера может занять до 15 минут. Если после этого деньги не поступят, напишите в @StarsPaymeeSupport и укажите номер заказа." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If a game costs $14.99 and you have $3.40 in your Steam Wallet, you need <b>another $11.59</b>. If the bot accepts amounts in cents, you can add exactly $11.59. If it only accepts whole dollars and offers a $12 top-up, you’ll have $0.41 left after buying the game.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#steam-balans-yetmayapti-qancha-dollar", label: "How much more money do I need in my Steam Wallet?" },
          { href: "#oyin-narxi-va-mavjud-balansni", label: "Where can I check the game price and my Steam balance?" },
          { href: "#11-59-yoki-12-qoshsam", label: "How much will I have left if I add $11.59 or $12?" },
          { href: "#steam-hamyoniga-kasr-dollar-qoshish", label: "Can I add an exact amount in cents to my Steam Wallet?" },
          { href: "#chegirma-ozgarsa-hisobni-qanday-yangilash", label: "How do I recalculate the amount if the discount changes?" },
          { href: "#yetishmayotgan-dollarni-somda-qanday-toldirish", label: "How can I top up my Steam Wallet in Uzbek soums?" },
          { href: "#toldirgandan-keyin-ham-balans-yetmasa", label: "What if my Steam balance is still too low after topping up?" },
          { href: "#tolashdan-oldin-qancha-pul-ortishini", label: "How can I calculate my remaining balance before paying?" },
        ]}
      />
      <h2 id="steam-balans-yetmayapti-qancha-dollar">How much more money do I need in my Steam Wallet?</h2>
      <p>To work out how much to add to Steam, subtract your current wallet balance from the game’s current price.</p>
      <p><b>Game price − current wallet balance = amount needed.</b></p>
      <p>Suppose a game you’ve been waiting to buy costs $14.99. You still have $3.40 in your wallet from a previous purchase. Enter those two amounts into your phone’s calculator.</p>
      <p><b>$14.99 − $3.40 = $11.59.</b></p>
      <p>You need another $11.59 in your wallet to afford the game. If you add the full $14.99 instead, your balance will reach $18.39. After buying the game, you’ll still have your original $3.40.</p>
      <p>If this is the only game you plan to buy, taking your existing balance into account reduces how much you need to spend today.</p>
      <p>If the calculation gives you zero, you already have exactly enough money. A negative result means your balance exceeds the game’s price. In either case, there’s no need to add funds.</p>
      <Notice label={"Important"}>The dollar amounts throughout this guide are illustrative examples. Check the Steam store for the game’s current price and the GemPay bot for available top-up amounts.</Notice>
      <h2 id="oyin-narxi-va-mavjud-balansni">Where can I check the game price and my Steam balance?</h2>
      <p>Check both amounts on the Steam account you’ll use to buy the game. If several people share a computer at home, make sure you’re signed in to the right account before doing the calculation.</p>
      <Steps>
        <Step title={"Sign in to Steam"}>open the account you’ll use for the purchase. You need to be signed in to see your current wallet balance.</Step>
        <Step title={"Open the game’s store page"}>find the game in the <a href={"https://store.steampowered.com/"} target="_blank" rel="noopener noreferrer">Steam store</a> and note the current price displayed on your account.</Step>
        <Step title={"Check for a discount"}>if Steam shows both the regular price and a discounted price, use the price you can buy the game for right now.</Step>
        <Step title={"Check your wallet balance"}>open the <a href={"https://store.steampowered.com/steamaccount/addfunds"} target="_blank" rel="noopener noreferrer">Steam Wallet page</a>. The “Add funds” button lets you top up your wallet. For now, you only need to check your existing balance.</Step>
        <Step title={"Compare the currencies"}>make sure the game price and wallet balance are displayed in the same currency.</Step>
      </Steps>
      <p>If the Steam Wallet page says “Login to see your current account balance”, sign in first. Assuming your balance is zero when it simply hasn’t appeared yet could lead you to add more money than you need.</p>
      <p>Steam accounts in Uzbekistan usually have wallets denominated in US dollars. If yours displays another currency, do the calculation in that currency. Before paying, confirm how a dollar-denominated top-up would be credited to your wallet.</p>
      <p>The Steam store’s price display and the Steam Wallet page were checked on December 20, 2026.</p>
      <InlineCta text={"Top up your Steam Wallet"} />
      <h2 id="11-59-yoki-12-qoshsam">How much will I have left if I add $11.59 or $12?</h2>
      <p>When you use GemPay to top up a USD Steam Wallet, the selected dollar amount is credited at a 1:1 ratio. Add the top-up amount to your existing balance to calculate your new total.</p>
      <p>In the examples below, the game costs $14.99 and your starting balance is $3.40. Check the bot to see which of these top-up amounts are currently available.</p>
      <CompareTable
        headers={["Top-up amount", "New wallet balance", "Purchase outcome"]}
        rows={[
          ["$11", "$14.40", "Still $0.59 short"],
          ["$11.59", "$14.99", "Exactly enough"],
          ["$12", "$15.40", "$0.41 left"],
          ["$14.99", "$18.39", "$3.40 left"],
        ]}
      />
      <h3>If the bot accepts dollars and cents</h3>
      <p>If you can enter $11.59, your wallet balance will reach $3.40 + $11.59 = $14.99. Assuming the game’s price stays the same and you pay for it entirely from your wallet, your remaining balance will be $0.00.</p>
      <p>This option makes sense if you want to add exactly enough money for one game.</p>
      <h3>If the bot only accepts whole dollars</h3>
      <p>Rounding $11.59 up to the next whole dollar gives you $12. If the bot accepts that amount, your new wallet balance will be $15.40.</p>
      <p>You can then calculate how much will remain after the purchase.</p>
      <p><b>$15.40 − $14.99 = $0.41.</b></p>
      <p>Those 41 cents are the extra amount you added by rounding up. Remember to include them in your existing balance when calculating how much you need for your next game.</p>
      <h3>If you leave out the cents</h3>
      <p>Adding $11 brings your balance to $14.40, leaving you 59 cents short. If the bot’s minimum order is higher than that, you might be unable to make a separate top-up for exactly $0.59.</p>
      <p>When you need to use whole dollars, round the amount up. You can find another worked example in our guide to <Link href="/blog/steam-balans-1-ga-1-10-dollar">1:1 Steam Wallet top-ups</Link>.</p>
      <h2 id="steam-hamyoniga-kasr-dollar-qoshish">Can I add an exact amount in cents to my Steam Wallet?</h2>
      <p>GemPay lets you choose a preset dollar amount or enter a custom amount within the permitted limits. Whether the bot accepts exactly $11.59 or requires whole-dollar amounts hasn’t been confirmed.</p>
      <p>Try entering the amount you calculated and check whether the bot lets you create an order. Choose your top-up based on the options it actually displays.</p>
      <CompareTable
        headers={["Available option in the bot", "What to do if you’re $11.59 short"]}
        rows={[
          ["Amounts in cents are accepted", "Enter $11.59 and check whether it’s accepted"],
          ["Only whole dollars are accepted", "Check whether you can add $12"],
          ["You can choose from preset amounts", "Find the smallest option that covers $11.59"],
          ["The amount you need is below the minimum order", "Calculate how much the minimum top-up would leave in your wallet"],
        ]}
      />
      <p>When comparing preset amounts, you don’t need to recalculate your entire wallet balance for each option. Subtract the amount you’re short from the proposed top-up to find out how much you’ll have left after buying the game.</p>
      <p>For example, $12 − $11.59 = $0.41. If the result is negative, the selected top-up won’t cover the purchase.</p>
      <p>Steam’s own wallet funding page also displays preset amounts. The current USD options and minimum top-up for accounts in Uzbekistan haven’t been confirmed here. Check the GemPay bot for its current minimum and maximum order amounts.</p>
      <h2 id="chegirma-ozgarsa-hisobni-qanday-yangilash">How do I recalculate the amount if the discount changes?</h2>
      <p>The Steam store may display a game’s regular price alongside its discounted price. If you’re planning to buy during a sale, use the current sale price in your calculation.</p>
      <p>Suppose a game that normally costs $14.99 goes on sale for $12.99. Your wallet still contains $3.40.</p>
      <CompareTable
        headers={["Example game price", "Current balance", "Amount needed", "Rounded up to whole dollars"]}
        rows={[
          ["$14.99", "$3.40", "$11.59", "$12"],
          ["$12.99", "$3.40", "$9.59", "$10"],
        ]}
      />
      <p>During the sale, the calculation is $12.99 − $3.40 = $9.59. Since the game’s price has fallen by $2, the amount you need to add has also fallen by $2.</p>
      <p>Now imagine you checked the sale price in the morning and worked out that you needed $9.59. By the time you’re ready to pay that evening, the game is back to $14.99. If you use your morning calculation, you’ll be $2 short.</p>
      <p>Reopen the game’s store page just before creating your top-up order. If you’ve used your wallet for another purchase in the meantime, check your balance again too.</p>
      <h2 id="yetishmayotgan-dollarni-somda-qanday-toldirish">How can I top up my Steam Wallet in Uzbek soums?</h2>
      <p>Once you know how many dollars you need, check how much you’ll pay in Uzbek soums (UZS). GemPay <b>displays the exchange rate and total payment in the bot</b>. The rate is locked in when you create the order.</p>
      <Steps>
        <Step title={"Find your Steam login"}>get your account name from the “Account details” page. Avoid entering your profile name or email address. Our <Link href="/blog/steam-login-nima">guide to finding your Steam login</Link> explains where to look.</Step>
        <Step title={"Open the Steam section"}>go to the <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">GemPay bot</a> and enter your Steam login. The bot checks the login format but doesn’t display the account owner’s nickname.</Step>
        <Step title={"Choose the dollar amount"}>compare your calculated $11.59 or rounded-up $12 with the available options. Select a suitable amount or enter it manually if permitted.</Step>
        <Step title={"Check the total in soums"}>review the exchange rate and total payment shown by the bot. Make sure you have enough money on your card to cover it.</Step>
        <Step title={"Choose a payment method"}>you can use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Larger orders may only offer payment by card transfer.</Step>
        <Step title={"Complete your order"}>double-check the Steam login, dollar amount and total in soums. If everything is correct, pay within 15 minutes of creating the order.</Step>
      </Steps>
      <p>You can round up the dollar amount when choosing a suitable top-up. For a card transfer, however, send the exact amount in soums displayed by the bot. The system won’t automatically match your payment if you transfer a different amount.</p>
      <p>You don’t need to provide your Steam password or Steam Guard code to top up your wallet. Keep Steam Guard enabled.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/steam"} target="_blank" rel="noopener noreferrer">Top up your Steam Wallet in Uzbek soums</a></p>
      <h2 id="toldirgandan-keyin-ham-balans-yetmasa">What if my Steam balance is still too low after topping up?</h2>
      <p>Start by comparing your new wallet balance with your previous one. If you had $3.40 and now see $15.40, your wallet has received $12. If you still can’t afford the game, check its current price again.</p>
      <p>If your balance hasn’t changed at all, open the “Tarix” (History) section in the GemPay bot.</p>
      <CompareTable
        headers={["Balance or order status", "What to do next"]}
        rows={[
          ["Your balance increased but still falls short", "Subtract the new balance from the current game price"],
          ["“To‘lov kutilmoqda” (Awaiting payment)", "Check whether the payment went through and verify the amount transferred"],
          ["“To‘landi, jarayonda” (Paid, processing)", "Wait for the order to finish and don’t pay again"],
          ["“Bajarildi” (Completed), but the funds are missing", "Compare the login on your order with the Steam account you’re signed in to"],
          ["“Xato” (Error)", "Save your order number and check for a refund"],
        ]}
      />
      <p>Steam Wallet top-ups through GemPay usually take about 1 minute. If the provider has a queue, processing can take up to 15 minutes.</p>
      <p>If you entered a login that doesn’t exist, the order will show “Xato” and your payment will be refunded. Unfulfilled orders receive a full refund within 3 business days.</p>
      <p>If you accidentally enter another person’s valid Steam login, the funds will go to their account. Funds that have already been credited are non-refundable. Check your login character by character before paying.</p>
      <p>If the problem continues, follow the <Link href="/blog/steam-balansi-tushmadi">troubleshooting steps for a missing Steam top-up</Link>. Contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number for assistance.</p>
      <h2 id="tolashdan-oldin-qancha-pul-ortishini">How can I calculate my remaining balance before paying?</h2>
      <p>If several top-up amounts would cover the game, compare how much each one would leave in your wallet. You’ll need the current game price, your existing balance and the dollar amount you’re considering adding.</p>
      <p><b>Current balance + top-up amount − game price = remaining balance.</b></p>
      <p>In our example, $3.40 + $12 − $14.99 = $0.41. If the bot also accepts $11.59, buying the game at the same price would leave you with a zero balance.</p>
      <p>Steam Wallet funds can’t be transferred to another account, withdrawn as cash or returned to your bank card. Before choosing a larger preset amount, consider whether you expect to use the extra money for a future purchase.</p>
      <p>For a $14.99 game and a $3.40 wallet balance, the exact shortfall is $11.59. When <a href={"https://t.me/Gempayuz_bot?start=g_steam"} target="_blank" rel="noopener noreferrer">topping up your Steam Wallet in Uzbek soums</a>, choose an available amount that covers the difference and check your login and total payment in soums before confirming.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://store.steampowered.com/steamaccount/addfunds", label: "Steam Wallet - Add Funds" },
          { href: "https://store.steampowered.com/", label: "Welcome to Steam" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "The game costs $14.99 and I have $3.40. How much should I add?", answer: "You’re $11.59 short. If the bot accepts cents, that amount will cover the game exactly. If it only accepts whole dollars and lets you add $12, you’ll have $0.41 left after the purchase." },
  { question: "Can I add exactly $11.59 to my Steam Wallet?", answer: "GemPay supports custom top-up amounts, but acceptance of $11.59 specifically hasn’t been confirmed. Enter the amount and see whether the bot allows you to create an order." },
  { question: "Where does the extra $0.41 go if I add $12?", answer: "After you buy the game for $14.99, the remaining 41 cents stay in your Steam Wallet. Include that money when calculating your next top-up." },
  { question: "Do I need to add funds if my Steam balance is higher than the game price?", answer: "No. If your wallet already covers the game’s current price, you have enough money for the purchase." },
  { question: "What’s the minimum amount I can add to Steam in dollars?", answer: "Check the Steam section of the GemPay bot for its current minimum order amount. Steam’s own minimum dollar top-up for accounts in Uzbekistan hasn’t been confirmed here." },
  { question: "Should I recalculate my top-up when a Steam sale ends?", answer: "Yes. If the game goes back from $12.99 to $14.99 and your balance stays the same, you’ll need $2 more than you originally calculated." },
  { question: "How do I calculate the amount if my Steam Wallet is in euros?", answer: "Subtract your wallet balance in euros from the game’s price in euros. Before paying for a dollar-denominated top-up, ask support how it would be credited to your euro wallet." },
  { question: "How many Uzbek soums do I need on my card to add $12 to Steam?", answer: "If the bot accepts a $12 top-up, the order screen will display its value in soums at the applicable exchange rate. Your card needs enough funds to cover the displayed total." },
  { question: "Can I use my Steam profile name for a wallet top-up?", answer: "Enter the account name shown on your “Account details” page. Your profile name may differ from your login, and the bot won’t show you the account owner’s nickname for verification." },
  { question: "I’ve been charged but my Steam balance hasn’t changed. Should I pay again?", answer: "Don’t make another payment. If your order shows “To‘landi, jarayonda” in the “Tarix” section, allow up to 15 minutes for processing. If the funds still haven’t arrived, contact @StarsPaymeeSupport with your order number." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 283,
  slug: SLUG,
  category: "Steam",
  type: "howto",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  keywords: ["steam balans yetmayapti","steamga qancha dollar tashlash","steam o‘yin kalkulyator","steam balansini hisoblash","steam hamyoniga kasr dollar tashlash","steam o‘yiniga qancha pul kerak","steam balansini so‘mda to‘ldirish","не хватает денег на балансе стим","на сколько пополнить стим для покупки игры","калькулятор пополнения баланса steam","можно ли пополнить стим на дробную сумму","сколько долларов закинуть на стим"],
  howToSteps: [
    { name: "Akkauntga kiring", text: "xarid qilmoqchi bo‘lgan Steam hisobingizni oching. Joriy balansni ko‘rish uchun tizimga kirish kerak." },
    { name: "O‘yinni toping", text: "Steam do‘konida kerakli o‘yin sahifasini oching. Akkauntingizda ko‘rsatilgan narxni yozib oling." },
    { name: "Chegirmani tekshiring", text: "odatiy va chegirmali narx yonma-yon tursa, hozir xarid qilish mumkin bo‘lgan narxni hisobga oling." },
    { name: "Hamyoningizni oching", text: "Steam Wallet sahifasida mavjud balansni ko‘ring. «Add funds» tugmasi mablag‘ qo‘shish uchun mo‘ljallangan. Hisoblash uchun hozircha balansni bilish kifoya." },
    { name: "Valyutani solishtiring", text: "o‘yin narxi va hamyondagi mablag‘ bir xil valyutada ko‘rsatilganini tekshiring." },
  ],
  locales: {
    uz: {
      title: "Steam balans yetmayapti — $12 qo‘shsam yetadimi?",
      excerpt: "O‘yin $14.99 tursa va balansingiz $3.40 bo‘lsa, yana $11.59 kerak. Butun dollarda $12 qo‘shsangiz, xariddan keyin $0.41 qoladi. So‘mdagi to‘lov miqdorini botda tekshirasiz.",
      metaTitle: "Steam balans yetmayapti — $12 qo‘shsam yetadimi?",
      metaDescription: "O‘yin $14.99 tursa va balansingiz $3.40 bo‘lsa, yana $11.59 kerak. Butun dollarda $12 qo‘shsangiz, xariddan keyin $0.41 qoladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Steam hamyonini to‘ldirish",
      ctaBody: "Steam loginingizni va hisob hududini tekshiring. Joriy kursni buyurtma berishdan oldin aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Не хватает денег в Steam — сколько добавить на 1 игру?",
      excerpt: "Если игра стоит 14,99 $, а в кошельке Steam есть 3,40 $, нужно добавить 11,59 $. Разберём, как округлить сумму, рассчитать остаток после покупки и узнать размер оплаты в сумах.",
      metaTitle: "Не хватает денег в Steam — сколько добавить на 1 игру?",
      metaDescription: "Если игра стоит 14,99 $, а в кошельке Steam есть 3,40 $, нужно добавить 11,59 $. Разберём, как округлить сумму, рассчитать остаток после покупки и узнать…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Пополнение кошелька Steam",
      ctaBody: "Проверьте логин Steam и регион аккаунта. Уточните курс до оформления заказа.",
      faq: faqRu,
    },
    en: {
      title: "How much should I add to my Steam Wallet for 1 game?",
      excerpt: "A $14.99 game costs you another $11.59 if your Steam Wallet holds $3.40. Learn how to round up your top-up, calculate the remaining balance and check the payment in Uzbek soums.",
      metaTitle: "How much should I add to my Steam Wallet for 1 game?",
      metaDescription: "A $14.99 game costs you another $11.59 if your Steam Wallet holds $3.40. Learn how to round up your top-up, calculate the remaining balance and check the…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Top up your Steam Wallet",
      ctaBody: "Check your Steam login and account region. Confirm the exchange rate before ordering.",
      faq: faqEn,
    },
  },
};
