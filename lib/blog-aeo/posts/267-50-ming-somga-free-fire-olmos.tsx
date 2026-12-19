import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "50-ming-somga-free-fire-olmos";

/**
 * 50 mingga Free Fire olmosi: qancha chiqadi, 30–100 ming so‘m hisobi
 *
 * Avtoblogyoz yasagan maqola (2026-12-10): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Free Fire o‘yinchisi yoki ota-onasi qo‘lidagi summaga (50, 75 yoki 100 ming so‘m) eng ko‘pi bilan qancha olmos olishini bilmoqchi va «50 mingga ff almaz» yoki «100 ming somga qancha olmos» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-10):
 *   https://shop.garena.sg/?app=100067
 *   https://pagostore.garena.com/app/100067/idlogin?next=%2Fapp%2F100067%2Fbuy%2F0&region=CO&language=en
 *   https://store.garena.com/
 *   https://ffsupport.garena.com/hc/en-us/articles/4412921002522-Free-Fire-Events
 *   https://support-freefirepk.garena.com/pk/articles/pk_weekly_monthly_membership
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>50 mingga Free Fire olmosi olmoqchi bo‘lsangiz (yoki kartangizda 75 ming bo‘lsa), avval GemPay botida shu summaga sig‘adigan paketlarni oching. Eng ko‘p olmosni sig‘adigan eng katta paket beradi, qoldiq yetsa unga 100+10 qo‘shiladi. «310+31» yozuvi jami 341 olmos degani, ya’ni bonusni ham qo‘shing. Shunda kartadan qancha yechilishini va o‘yinda qancha olmos ishlatishingizni oldindan bilasiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#50-mingga-free-fire-olmosi", label: "50 mingga Free Fire olmosi: hisobni nimadan boshlash kerak?" },
          { href: "#gempaydagi-free-fire-paketlarida-jami", label: "GemPay’dagi Free Fire paketlarida jami nechta olmos bor?" },
          { href: "#30-50-75-va-100", label: "30, 50, 75 va 100 ming so‘mga qaysi paketlar sig‘adi?" },
          { href: "#qoldagi-summa-uchun-hisobni-qanday", label: "Qo‘ldagi summa uchun hisobni qanday qilasiz?" },
          { href: "#ikki-kichik-paketmi-yoki-bitta", label: "Ikki kichik paketmi yoki bitta katta paket — qaysi foydaliroq?" },
          { href: "#weekly-monthly-va-elite-pass", label: "Weekly, Monthly va Elite Pass byudjetga qanday ta’sir qiladi?" },
          { href: "#qanday-tolaysiz-va-olmos-qachon", label: "Qanday to‘laysiz va olmos qachon tushadi?" },
          { href: "#hisobda-qanday-xatolar-kop-uchraydi", label: "Hisobda qanday xatolar ko‘p uchraydi?" },
          { href: "#ota-onalar-uchun-farzand-olmos", label: "Ota-onalar uchun: farzand olmos so‘rasa, byudjetni qanday chegaralash mumkin?" },
        ]}
      />
      <p>Hisob qanday ishlashini shartli misolda ko‘raylik. Deylik, sizga yoqqan kostyum 499 olmos turadi, balansingizda esa 210 olmos bor. Yetmaydigani: 499 − 210 = 289 olmos. 310+31 paketi jami 341 olmos beradi. U farqni yopadi va yana 52 olmos ortib qoladi: 210 + 341 − 499 = 52. Raqamlar faqat hisoblash uchun olingan, o‘yindagi kostyum narxi boshqacha bo‘lishi mumkin.</p>
      <h2 id="50-mingga-free-fire-olmosi">50 mingga Free Fire olmosi: hisobni nimadan boshlash kerak?</h2>
      <p>Ko‘pchilik buni «50 mingga ff almaz» deb qidiradi. Lekin tayyor raqam izlagandan ko‘ra ikkita sonni bilish foydaliroq:</p>
      <ul>
        <li><b>Byudjet</b> — kartangizdagi yoki shu xarid uchun ajratilgan summa, so‘mda.</li>
        <li><b>Paket narxi</b> — botda har bir paket qarshisida turgan so‘mdagi summa.</li>
      </ul>
      <p>Free Fire paketlarining so‘mdagi narxi botda ko‘rsatiladi va vaqt o‘tib o‘zgarishi mumkin. Shuning uchun bu yerda tayyor narx emas, istalgan kuni ishlatsa bo‘ladigan hisoblash usuli berilgan.</p>
      <Notice label={"Muhim"}>Qoldiq = byudjet − tanlangan paketlar narxining yig‘indisi. Natija manfiy chiqsa, bu kombinatsiya byudjetga sig‘maydi.</Notice>
      <p>Uchinchi son — balansga tushadigan jami olmos. Uni paket yozuvidan hisoblaysiz: ikki sonni qo‘shasiz.</p>
      <h2 id="gempaydagi-free-fire-paketlarida-jami">GemPay’dagi Free Fire paketlarida jami nechta olmos bor?</h2>
      <p>Saytdagi «Free Fire Olmos» menyusi GemPay’ning Free Fire sahifasini ochadi. Quyidagi ro‘yxat o‘sha sahifadagi paketlar zinapoyasi bo‘yicha tuzilgan:</p>
      <CompareTable
        headers={["Paket yozuvi", "Asosiy olmos", "Bonus", "Balansga jami", "So‘mdagi narx"]}
        rows={[
          ["100+10", "100", "10", "110", "botda"],
          ["310+31", "310", "31", "341", "botda"],
          ["520+52", "520", "52", "572", "botda"],
          ["1060+106", "1 060", "106", "1 166", "botda"],
          ["2180+218", "2 180", "218", "2 398", "botda"],
          ["5600+560", "5 600", "560", "6 160", "botda"],
        ]}
      />
      <p>Birinchi son asosiy olmos, ikkinchisi bonus. Balansga ikkalasi birga tushadi. Bu zinapoyada bonus har doim asosiy olmosning o‘ndan biri. Demak, paketlarni solishtirganda bonus ulushi hal qilmaydi — narxga qaraysiz.</p>
      <p>Jadval hisob uchun mo‘ljal. Amaldagi ro‘yxatni bot ko‘rsatadi, yakuniy hisobni o‘sha ro‘yxat bilan qiling.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="30-50-75-va-100">30, 50, 75 va 100 ming so‘mga qaysi paketlar sig‘adi?</h2>
      <p>Aniq javob botdagi narxga bog‘liq. Quyidagi jadvalda kombinatsiyalarning jami olmosi tayyor hisoblangan, siz faqat narxni qo‘yasiz.</p>
      <CompareTable
        headers={["Kombinatsiya", "Jami olmos", "Byudjetga sig‘ish sharti"]}
        rows={[
          ["100+10", "110", "narxi ≤ byudjet"],
          ["100+10 × 2", "220", "2 × narx ≤ byudjet"],
          ["310+31", "341", "narxi ≤ byudjet"],
          ["310+31 va 100+10", "451", "ikki narx yig‘indisi ≤ byudjet"],
          ["520+52", "572", "narxi ≤ byudjet"],
          ["520+52 va 100+10", "682", "ikki narx yig‘indisi ≤ byudjet"],
          ["310+31 × 2", "682", "2 × narx ≤ byudjet"],
          ["520+52 va 310+31", "913", "ikki narx yig‘indisi ≤ byudjet"],
          ["520+52 × 2", "1 144", "2 × narx ≤ byudjet"],
          ["1060+106", "1 166", "narxi ≤ byudjet"],
          ["1060+106 va 100+10", "1 276", "ikki narx yig‘indisi ≤ byudjet"],
        ]}
      />
      <p>Endi har bir byudjetni shu jadval bilan tekshirasiz:</p>
      <ul>
        <li><b>30 ming so‘m.</b> Pastki pog‘onalardan boshlang: 100+10, ikkita 100+10 (220) va 310+31 (341). Sig‘adiganlar ichidan eng ko‘p olmos beradiganini oling.</li>
        <li><b>50 ming so‘m.</b> 341, 451 va 572 olmoslik variantlarni solishtiring. Bittasi sig‘masa, bir pog‘ona pastga tushing.</li>
        <li><b>75 ming so‘m.</b> Deylik, botdagi narx bo‘yicha 520+52 sig‘di, 1060+106 esa sig‘madi. Qoldiq = 75 000 − (520+52 narxi). Qoldiq 100+10 narxiga yetsa, uni qo‘shasiz: 572 + 110 = 682 olmos. Yetmasa, 572 olmos bilan qolasiz, qoldiq kartada turadi. Ikkita 310+31 ham 682 olmos beradi, shuning uchun ikkala variantdan arzonini tanlang.</li>
        <li><b>100 ming so‘m.</b> «100 ming somga qancha olmos» degan savol ham shu tartibda yechiladi. 1060+106 sig‘sa — 1 166 olmos. Sig‘masa, 913 (520+52 va 310+31) hamda 1 144 (ikkita 520+52) variantlarini solishtiring.</li>
      </ul>
      <p>Natijani shunday varaqaga yozib qo‘ying:</p>
      <CompareTable
        headers={["Byudjet", "Sig‘adigan eng katta paket", "Qoldiq", "Qoldiqqa qo‘shiladigan paket", "Jami olmos", "Yakuniy qoldiq"]}
        rows={[
          ["30 ming so‘m", "…", "30 000 − …", "…", "…", "…"],
          ["50 ming so‘m", "…", "50 000 − …", "…", "…", "…"],
          ["75 ming so‘m", "…", "75 000 − …", "…", "…", "…"],
          ["100 ming so‘m", "…", "100 000 − …", "…", "…", "…"],
        ]}
      />
      <Notice label={"Muhim"}>Jadvallarda so‘mdagi narx yo‘q: narx botda ko‘rsatiladi. To‘lashdan oldin uni botda tekshiring.</Notice>
      <h2 id="qoldagi-summa-uchun-hisobni-qanday">Qo‘ldagi summa uchun hisobni qanday qilasiz?</h2>
      <Steps>
        <Step title={"Byudjetni aniqlang"}>kartadagi yoki ajratilgan summani yozing, masalan 75 ming so‘m.</Step>
        <Step title={"Botni oching"}>GemPay’ning Free Fire sahifasi yoki @Gempayuz_bot kerak bo‘ladi.</Step>
        <Step title={"Player ID kiriting"}>UID 9–11 raqamdan iborat, server maydoni yo‘q. Bot nikni bepul ko‘rsatadi, uni o‘yindagi nik bilan solishtiring.</Step>
        <Step title={"Narxlarni yozib oling"}>har bir paketning so‘mdagi narxini telefon zametkasiga ko‘chiring.</Step>
        <Step title={"Eng katta paketni toping"}>byudjetga sig‘adigan eng katta paketni belgilang va qoldiqni hisoblang.</Step>
        <Step title={"Qoldiqni tekshiring"}>qolgan summaga 100+10 sig‘adimi, ko‘ring. Sig‘sa, bu juftlikni bir pog‘ona pastdagi ikkita paket bilan jami olmos va narx bo‘yicha solishtiring.</Step>
        <Step title={"Natijani yozing"}>jami olmos, kartadan yechiladigan summa va qoldiq. Shundan keyingina to‘lovga o‘tasiz.</Step>
      </Steps>
      <p>Hisob uchun kerakli narxlar shu yerda: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Free Fire olmos paketlari va narxlarini ko‘rish</a>. Botni to‘g‘ridan-to‘g‘ri ochish ham mumkin: <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Xaridning to‘liq tartibi alohida maqolada: <Link href="/blog/free-fire-olmos-sotib-olish">Free Fire olmos sotib olish</Link>.</p>
      <h2 id="ikki-kichik-paketmi-yoki-bitta">Ikki kichik paketmi yoki bitta katta paket — qaysi foydaliroq?</h2>
      <p>Bonus hamma paketda bir xil ulushda bo‘lgani uchun hal qiluvchi narsa bitta: bitta olmos necha so‘mga tushadi.</p>
      <Notice label={"Muhim"}>1 olmos narxi = paket narxi ÷ jami olmos</Notice>
      <p>Bo‘lishga vaqt bo‘lmasa, nisbatlar jadvalidan foydalaning:</p>
      <CompareTable
        headers={["Paket", "Jami olmos", "100+10 dan necha baravar ko‘p"]}
        rows={[
          ["100+10", "110", "1"],
          ["310+31", "341", "3,1"],
          ["520+52", "572", "5,2"],
          ["1060+106", "1 166", "10,6"],
          ["2180+218", "2 398", "21,8"],
          ["5600+560", "6 160", "56"],
        ]}
      />
      <p>Qoida oddiy. Masalan, 520+52 narxi 100+10 narxining 5,2 baravaridan kam bo‘lsa, katta paketda har bir olmos arzonroq tushadi. Teng bo‘lsa, farqi yo‘q.</p>
      <p>Yana ikkita juftlikka e’tibor bering:</p>
      <ul>
        <li><b>Ikkita 520+52 va bitta 1060+106.</b> Birinchisi 1 144, ikkinchisi 1 166 olmos beradi. Narxlari teng bo‘lsa, bitta katta paket 22 olmos ko‘proq beradi.</li>
        <li><b>Ikkita 310+31 va 520+52 bilan 100+10.</b> Ikkalasi ham 682 olmos, shuning uchun faqat jami narx hal qiladi.</li>
      </ul>
      <p>Kichik paket qachon to‘g‘ri tanlov? Aniq bir narsa uchun ozgina olmos yetmayotganda. Kostyum misolida 289 olmos yetishmayotgan edi: 310+31 shuni yopadi, 520+52 olish shart emas. Agar uchta 100+10 (330 olmos) 310+31 dan arzon chiqsa, u ham yechim bo‘ladi — buni botdagi narx bilan tekshiring.</p>
      <h2 id="weekly-monthly-va-elite-pass">Weekly, Monthly va Elite Pass byudjetga qanday ta’sir qiladi?</h2>
      <ul>
        <li><b>Weekly va Monthly Membership</b> olmosni bir martada emas, kunlar davomida beradi. Olmos o‘yinda har kuni qo‘lda olinadi. Ikkalasi bir vaqtda faol bo‘lishi mumkin.</li>
        <li>Bu obuna emas: muddati tugagach a’zolik avtomatik uzaytirilmaydi.</li>
        <li>Ularni «bugun nechta olmos tushadi» hisobiga qo‘shmang. A’zolik olmosini kunma-kun yig‘iladigan olmos sifatida alohida yozing.</li>
        <li>A’zolik jami qancha olmos berishi bu maqolada tasdiqlanmagan, shuning uchun raqam yozilmadi. Joriy tarkibni botda va o‘yinda tekshiring.</li>
        <li><b>Elite Pass</b> (o‘yinda Booyah Pass) ham botda bor. U olmos paketi emas, alohida mahsulot.</li>
        <li>O‘yinda to‘ldirish tadbirlari bo‘lishi mumkin, lekin ularning sharti va mukofoti bu maqolada tasdiqlanmagan. Ularni o‘yindagi tadbirlar bo‘limida yoki <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">Free Fire rasmiy sayti</a> orqali tekshiring. Bunday bonuslarni o‘yin belgilaydi, GemPay emas.</li>
      </ul>
      <h2 id="qanday-tolaysiz-va-olmos-qachon">Qanday to‘laysiz va olmos qachon tushadi?</h2>
      <CompareTable
        headers={["Savol", "Javob"]}
        rows={[
          ["To‘lov usullari", "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi"],
          ["Ro‘yxatda yo‘q", "Payme, Paynet, Visa va Mastercard"],
          ["Nima kerak", "Faqat Player ID (UID, 9–11 raqam). Parol, SMS kod yoki akkauntga kirish so‘ralmaydi"],
          ["Yetkazish", "Olmos odatda taxminan 2 daqiqada tushadi"],
          ["Versiya", "Faqat global versiya. Vetnam, Tailand va Indoneziya hisoblari qo‘llab-quvvatlanmaydi"],
          ["Free Fire MAX", "UID va balans o‘sha-o‘sha"],
          ["Buyurtma bajarilmasa", "Pul 3 ish kuni ichida to‘liq qaytariladi"],
          ["Olmos tushgandan keyin", "Hisobga tushgan olmos qaytarilmaydi"],
        ]}
      />
      <p>Oxirgi qator hisobni nega to‘lovdan oldin qilish kerakligini tushuntiradi: tushgan olmosni boshqa paketga almashtirib bo‘lmaydi. Kartani onlayn to‘lovda himoyalash haqida: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link>.</p>
      <p>Hisob tayyor bo‘lsa, paketni shu yerda tanlaysiz: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Free Fire olmos paketlari va narxlarini ko‘rish</a>.</p>
      <h2 id="hisobda-qanday-xatolar-kop-uchraydi">Hisobda qanday xatolar ko‘p uchraydi?</h2>
      <ul>
        <li><b>Bonusni unutish.</b> «310» deb hisoblaysiz, balansga esa 341 tushadi. Ortiqcha paket olib qo‘ymaslik uchun doim jami sonni ishlating.</li>
        <li><b>A’zolik olmosini bir kunlik balansga qo‘shish.</b> Weekly yoki Monthly olgan kuningiz hamma olmos tushmaydi, u kunlar bo‘yicha olinadi.</li>
        <li><b>Eski narxga ishonish.</b> Do‘stingiz yuborgan eski skrinshotdagi narx bugungisi bilan mos kelmasligi mumkin. Narxni faqat botda tekshiring.</li>
        <li><b>Noto‘g‘ri UID yoki global bo‘lmagan versiya.</b> Bot ko‘rsatgan nik o‘zingizniki ekanini tekshiring. ID bilan bog‘liq muammolar bo‘yicha GemPay qo‘llanmasi: <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">olmos kelmadi va «ID topilmadi»</a>.</li>
        <li><b>Narxni olmos soniga bo‘lmaslik.</b> Ikkita kichik paket bitta katta paketdan qimmatroq chiqishi mumkin. Nisbatlar jadvalini bir marta tekshirsangiz yetadi.</li>
        <li><b>«Bepul olmos» va’dalariga ishonish.</b> Bunday va’da ko‘pincha firibgarlik belgisi. Batafsil: <a href={"https://www.gempay.uz/blog/free-fire-bepul-olmos-haqiqatmi"} target="_blank" rel="noopener noreferrer">bepul olmos haqiqatmi</a>.</li>
      </ul>
      <h2 id="ota-onalar-uchun-farzand-olmos">Ota-onalar uchun: farzand olmos so‘rasa, byudjetni qanday chegaralash mumkin?</h2>
      <p>Summani oldindan kelishib oling, masalan oyiga 50 ming so‘m. Keyin yuqoridagi 7 qadamli hisobni farzandingiz bilan birga qiling. Bola paketlarni o‘zi solishtirsa, bitta katta paket bilan ikkita kichik paket farqini tezroq tushunadi.</p>
      <p>Kartani bolaga bermang. Buyurtmani o‘zingiz tasdiqlaysiz, bola esa faqat o‘z UID’sini aytadi. Parol yoki SMS kod hech qachon kerak bo‘lmaydi. Kimdir «olmos tashlab beraman» deb shunday ma’lumot so‘rasa, suhbatni to‘xtating.</p>
      <p>Farzand Telegram Stars so‘raganda qanday yo‘l tutish haqida: <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">farzandingiz Stars so‘rasa</Link>. Boshqa o‘yinlar hisobini to‘ldirish: <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link>.</p>
      <p>Byudjet va paket aniq bo‘lgach, narxni <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>’da tekshirib, buyurtma berasiz. Olmos tushmasa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://shop.garena.sg/?app=100067", label: "Free Fire (Garena Shop SG)" },
          { href: "https://pagostore.garena.com/app/100067/idlogin?next=%2Fapp%2F100067%2Fbuy%2F0&region=CO&language=en", label: "Free Fire (Pagostore)" },
          { href: "https://store.garena.com/", label: "Garena USA Topup Center" },
          { href: "https://ffsupport.garena.com/hc/en-us/articles/4412921002522-Free-Fire-Events", label: "Free Fire Events" },
          { href: "https://support-freefirepk.garena.com/pk/articles/pk_weekly_monthly_membership", label: "Weekly/Monthly Membership (PK)" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Kartamda 75 ming bor. Shu pulga eng ko‘pi bilan nechta olmos olaman?", answer: "Botda 75 mingdan oshmaydigan eng katta paketni toping va uning narxini ayiring. Qoldiq 100+10 ga yetsa, uni ham qo‘shing: masalan, 520+52 va 100+10 birga sig‘sa, 682 olmos bo‘ladi. Aniq son bugungi narxga bog‘liq." },
  { question: "100 ming so‘mga qancha Free Fire olmosi chiqadi?", answer: "Avval 1060+106 sig‘adimi, tekshiring — u 1 166 olmos beradi. Sig‘masa, 520+52 bilan 310+31 (913) yoki ikkita 520+52 (1 144) — qaysi biri byudjetga to‘g‘ri kelishini qarang." },
  { question: "30 ming so‘mga olmos olsa bo‘ladimi?", answer: "Botdagi eng kichik paket narxi 30 mingdan oshmasa, bo‘ladi. 110, 220 va 341 olmoslik variantlardan pulingizga sig‘adigan eng kattasini tanlang." },
  { question: "«310+31» yozuvi nimani bildiradi, balansga qancha tushadi?", answer: "310 — asosiy olmos, 31 — bonus. Balansga ikkalasi birga, ya’ni 341 olmos tushadi." },
  { question: "Qolgan pulni keyingi xaridga qoldirsam bo‘ladimi?", answer: "Ha. Kartadan faqat buyurtma summasi yechiladi, qolgani o‘zingizda qoladi. Keyingi safar unga yangi summani qo‘shib, hisobni qaytadan qilasiz." },
  { question: "Ikkita kichik paket olgan ma’qulmi yoki bitta katta paketmi?", answer: "Har bir olmos necha so‘mga tushishini hisoblang: paket narxini jami olmosga bo‘lasiz. Narx teng bo‘lsa ham, bitta 1060+106 ikkita 520+52 dan 22 olmos ko‘proq beradi." },
  { question: "Weekly Membership oddiy paketdan arzonroqmi?", answer: "To‘g‘ridan-to‘g‘ri solishtirib bo‘lmaydi: a’zolik olmosni kunlar davomida beradi va uni har kuni o‘yinda qo‘lda olasiz. Joriy tarkib va narxni botda hamda o‘yinda ko‘ring." },
  { question: "Payme yoki Visa karta bilan to‘lasam bo‘ladimi?", answer: "Yo‘q, ular Free Fire to‘lov usullari ro‘yxatida yo‘q. UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning." },
  { question: "Olmos tushmasa, pulim qaytadimi?", answer: "Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi — buyurtma raqamini @StarsPaymeeSupport’ga yuboring. Akkauntga tushib bo‘lgan olmos esa qaytarilmaydi." },
  { question: "Free Fire MAX uchun alohida olmos olish kerakmi?", answer: "Kerak emas. MAX’da ham o‘sha UID va o‘sha balans ishlaydi, bir marta to‘ldirish yetarli." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Хотите купить алмазы Free Fire на 50 тысяч сумов или на карте лежит 75 тысяч? Сначала откройте в боте GemPay пакеты, которые укладываются в эту сумму. Больше всего алмазов даёт самый крупный из них. Если остатка хватает, к нему добавляется 100+10. Запись «310+31» означает 341 алмаз, поэтому бонус тоже считайте. Так вы заранее знаете, сколько спишется с карты и сколько алмазов будет в игре.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#50-mingga-free-fire-olmosi", label: "Алмазы Free Fire на 50 тысяч сумов: с чего начать расчёт?" },
          { href: "#gempaydagi-free-fire-paketlarida-jami", label: "Сколько всего алмазов в пакетах Free Fire на GemPay?" },
          { href: "#30-50-75-va-100", label: "Какие пакеты укладываются в 30, 50, 75 и 100 тысяч сумов?" },
          { href: "#qoldagi-summa-uchun-hisobni-qanday", label: "Как посчитать под сумму, которая у вас есть?" },
          { href: "#ikki-kichik-paketmi-yoki-bitta", label: "Два маленьких пакета или один большой — что выгоднее?" },
          { href: "#weekly-monthly-va-elite-pass", label: "Как Weekly, Monthly и Elite Pass влияют на бюджет?" },
          { href: "#qanday-tolaysiz-va-olmos-qachon", label: "Как оплатить и когда придут алмазы?" },
          { href: "#hisobda-qanday-xatolar-kop-uchraydi", label: "Какие ошибки в расчёте встречаются чаще всего?" },
          { href: "#ota-onalar-uchun-farzand-olmos", label: "Родителям: как ограничить бюджет, если ребёнок просит алмазы?" },
        ]}
      />
      <p>Разберём расчёт на условном примере. Допустим, костюм стоит 499 алмазов, а у вас на балансе 210. Не хватает 499 − 210 = 289 алмазов. Пакет 310+31 даёт 341 алмаз. Он закрывает разницу, и ещё 52 алмаза остаются: 210 + 341 − 499 = 52. Цифры взяты только для расчёта. В игре костюм может стоить по-другому.</p>
      <h2 id="50-mingga-free-fire-olmosi">Алмазы Free Fire на 50 тысяч сумов: с чего начать расчёт?</h2>
      <p>Многие так и ищут: «алмазы фф на 50 тысяч». Но вместо готовой цифры полезнее знать два числа:</p>
      <ul>
        <li><b>Бюджет</b> — сколько сумов на карте или сколько вы готовы потратить на эту покупку.</li>
        <li><b>Цена пакета</b> — сумма в сумах, которую бот показывает рядом с каждым пакетом.</li>
      </ul>
      <p>Цены пакетов Free Fire в сумах показываются в боте и со временем могут меняться. Поэтому здесь нет готовых цен. Вместо них — способ расчёта, который работает в любой день.</p>
      <Notice label={"Важно"}>Остаток = бюджет − сумма цен выбранных пакетов. Если результат меньше нуля, такая комбинация в бюджет не укладывается.</Notice>
      <p>Третье число — сколько всего алмазов придёт на баланс. Его вы берёте из записи пакета: просто складываете два числа.</p>
      <h2 id="gempaydagi-free-fire-paketlarida-jami">Сколько всего алмазов в пакетах Free Fire на GemPay?</h2>
      <p>Пункт меню «Free Fire Olmos» на сайте открывает страницу Free Fire на GemPay. Список ниже составлен по ступеням пакетов с этой страницы:</p>
      <CompareTable
        headers={["Запись пакета", "Основные алмазы", "Бонус", "Всего на баланс", "Цена в сумах"]}
        rows={[
          ["100+10", "100", "10", "110", "в боте"],
          ["310+31", "310", "31", "341", "в боте"],
          ["520+52", "520", "52", "572", "в боте"],
          ["1060+106", "1 060", "106", "1 166", "в боте"],
          ["2180+218", "2 180", "218", "2 398", "в боте"],
          ["5600+560", "5 600", "560", "6 160", "в боте"],
        ]}
      />
      <p>Первое число — основные алмазы, второе — бонус. На баланс приходят оба. На этих ступенях бонус всегда равен десятой части основных алмазов. Значит, по бонусу пакеты не различаются, и сравнивать их нужно по цене.</p>
      <p>Таблица нужна для ориентира. Актуальный список показывает бот, и окончательно считать нужно по нему.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="30-50-75-va-100">Какие пакеты укладываются в 30, 50, 75 и 100 тысяч сумов?</h2>
      <p>Точный ответ зависит от цены в боте. В таблице ниже алмазы по каждой комбинации уже посчитаны, вам остаётся подставить цены.</p>
      <CompareTable
        headers={["Комбинация", "Всего алмазов", "Условие для бюджета"]}
        rows={[
          ["100+10", "110", "цена ≤ бюджет"],
          ["100+10 × 2", "220", "2 × цена ≤ бюджет"],
          ["310+31", "341", "цена ≤ бюджет"],
          ["310+31 и 100+10", "451", "сумма двух цен ≤ бюджет"],
          ["520+52", "572", "цена ≤ бюджет"],
          ["520+52 и 100+10", "682", "сумма двух цен ≤ бюджет"],
          ["310+31 × 2", "682", "2 × цена ≤ бюджет"],
          ["520+52 и 310+31", "913", "сумма двух цен ≤ бюджет"],
          ["520+52 × 2", "1 144", "2 × цена ≤ бюджет"],
          ["1060+106", "1 166", "цена ≤ бюджет"],
          ["1060+106 и 100+10", "1 276", "сумма двух цен ≤ бюджет"],
        ]}
      />
      <p>Теперь проверьте по этой таблице свой бюджет:</p>
      <ul>
        <li><b>30 тысяч сумов.</b> Начните с нижних ступеней: 100+10, два 100+10 (220) и 310+31 (341). Из тех, что укладываются в бюджет, берите вариант с наибольшим числом алмазов.</li>
        <li><b>50 тысяч сумов.</b> Сравните варианты на 341, 451 и 572 алмаза. Если какой-то не помещается, спуститесь на ступень ниже.</li>
        <li><b>75 тысяч сумов.</b> Допустим, по цене в боте 520+52 укладывается в бюджет, а 1060+106 уже нет. Остаток = 75 000 − (цена 520+52). Если остатка хватает на 100+10, добавьте его и получите 572 + 110 = 682 алмаза. Если не хватает, у вас будет 572 алмаза, а остаток останется на карте. Два пакета 310+31 тоже дают 682 алмаза, так что выберите из этих двух вариантов тот, что дешевле.</li>
        <li><b>100 тысяч сумов.</b> Вопрос «сколько алмазов на 100 тысяч сумов» решается так же. Если 1060+106 укладывается в бюджет, получите 1 166 алмазов. Если нет, сравните 913 (520+52 и 310+31) и 1 144 (два 520+52).</li>
      </ul>
      <p>Результат удобно записать в такую таблицу:</p>
      <CompareTable
        headers={["Бюджет", "Самый крупный пакет в бюджете", "Остаток", "Пакет на остаток", "Всего алмазов", "Итоговый остаток"]}
        rows={[
          ["30 тысяч сумов", "…", "30 000 − …", "…", "…", "…"],
          ["50 тысяч сумов", "…", "50 000 − …", "…", "…", "…"],
          ["75 тысяч сумов", "…", "75 000 − …", "…", "…", "…"],
          ["100 тысяч сумов", "…", "100 000 − …", "…", "…", "…"],
        ]}
      />
      <Notice label={"Важно"}>В таблицах нет цен в сумах, потому что их показывает бот. Перед оплатой проверьте цену в боте.</Notice>
      <h2 id="qoldagi-summa-uchun-hisobni-qanday">Как посчитать под сумму, которая у вас есть?</h2>
      <Steps>
        <Step title={"Определите бюджет"}>запишите сумму на карте или ту, что готовы потратить. Например, 75 тысяч сумов.</Step>
        <Step title={"Откройте бота"}>подойдёт страница Free Fire на GemPay или @Gempayuz_bot.</Step>
        <Step title={"Введите Player ID"}>в UID 9–11 цифр, поля для сервера нет. Бот бесплатно покажет ник, сверьте его с ником в игре.</Step>
        <Step title={"Выпишите цены"}>перенесите цену каждого пакета в сумах в заметки телефона.</Step>
        <Step title={"Найдите самый крупный пакет"}>отметьте самый крупный пакет, который укладывается в бюджет, и посчитайте остаток.</Step>
        <Step title={"Проверьте остаток"}>посмотрите, хватает ли его на 100+10. Если хватает, сравните эту пару с двумя пакетами ступенью ниже по числу алмазов и общей цене.</Step>
        <Step title={"Запишите итог"}>сколько всего алмазов, сколько спишется с карты и какой будет остаток. Только после этого переходите к оплате.</Step>
      </Steps>
      <p>Цены для расчёта смотрите здесь: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены алмазов Free Fire</a>. Можно сразу открыть бота: <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Как проходит покупка от начала до конца, описано в отдельной статье: <Link href="/blog/free-fire-olmos-sotib-olish">Как купить алмазы Free Fire</Link>.</p>
      <h2 id="ikki-kichik-paketmi-yoki-bitta">Два маленьких пакета или один большой — что выгоднее?</h2>
      <p>Доля бонуса во всех пакетах одинаковая. Поэтому решает только одно: во сколько сумов обходится один алмаз.</p>
      <Notice label={"Важно"}>Цена 1 алмаза = цена пакета ÷ всего алмазов</Notice>
      <p>Если делить некогда, воспользуйтесь таблицей соотношений:</p>
      <CompareTable
        headers={["Пакет", "Всего алмазов", "Во сколько раз больше, чем 100+10"]}
        rows={[
          ["100+10", "110", "1"],
          ["310+31", "341", "3,1"],
          ["520+52", "572", "5,2"],
          ["1060+106", "1 166", "10,6"],
          ["2180+218", "2 398", "21,8"],
          ["5600+560", "6 160", "56"],
        ]}
      />
      <p>Правило простое. Возьмём 520+52. Если он стоит меньше, чем 5,2 цены пакета 100+10, то в большом пакете каждый алмаз дешевле. Если ровно 5,2 цены, разницы нет.</p>
      <p>Обратите внимание ещё на две пары:</p>
      <ul>
        <li><b>Два 520+52 или один 1060+106.</b> Первый вариант даёт 1 144 алмаза, второй — 1 166. При одинаковой цене один большой пакет приносит на 22 алмаза больше.</li>
        <li><b>Два 310+31 или 520+52 вместе со 100+10.</b> Оба варианта дают по 682 алмаза, поэтому выбирайте по общей цене.</li>
      </ul>
      <p>Когда стоит взять маленький пакет? Когда на конкретную вещь не хватает немного алмазов. В примере с костюмом не хватало 289 алмазов. Их закрывает 310+31, и брать 520+52 не нужно. Если три пакета 100+10 (330 алмазов) окажутся дешевле одного 310+31, это тоже вариант. Проверьте по ценам в боте.</p>
      <h2 id="weekly-monthly-va-elite-pass">Как Weekly, Monthly и Elite Pass влияют на бюджет?</h2>
      <ul>
        <li><b>Weekly и Monthly Membership</b> дают алмазы не сразу, а по частям в течение нескольких дней. Каждый день алмазы нужно забирать в игре вручную. Оба членства могут быть активны одновременно.</li>
        <li>Это не подписка: когда срок заканчивается, членство само не продлевается.</li>
        <li>Не прибавляйте их к тому, что «придёт сегодня». Записывайте алмазы членства отдельно, как запас, который набирается день за днём.</li>
        <li>Сколько всего алмазов даёт членство, в этой статье не подтверждено, поэтому цифры здесь нет. Что сейчас входит в членство, смотрите в боте и в игре.</li>
        <li><b>Elite Pass</b> (в игре — Booyah Pass) тоже есть в боте. Это не пакет алмазов, а отдельный товар.</li>
        <li>В игре бывают события за пополнение, но их условия и награды в этой статье не подтверждены. Проверяйте их в разделе событий в игре или на <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">официальном сайте Free Fire</a>. Такие бонусы устанавливает игра, а не GemPay.</li>
      </ul>
      <h2 id="qanday-tolaysiz-va-olmos-qachon">Как оплатить и когда придут алмазы?</h2>
      <CompareTable
        headers={["Вопрос", "Ответ"]}
        rows={[
          ["Способы оплаты", "UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay"],
          ["Нет в списке", "Payme, Paynet, Visa и Mastercard"],
          ["Что нужно", "Только Player ID (UID, 9–11 цифр). Пароль, SMS-код и вход в аккаунт не запрашиваются"],
          ["Доставка", "Алмазы обычно приходят примерно за 2 минуты"],
          ["Версия", "Только глобальная. Аккаунты из Вьетнама, Таиланда и Индонезии не поддерживаются"],
          ["Free Fire MAX", "Тот же UID и тот же баланс"],
          ["Если заказ не выполнен", "Деньги полностью возвращаются в течение 3 рабочих дней"],
          ["После зачисления", "Зачисленные алмазы не возвращаются"],
        ]}
      />
      <p>Последняя строка показывает, почему считать нужно до оплаты. Зачисленные алмазы на другой пакет уже не поменять. О том, как защитить карту при онлайн-оплате: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">безопасность карты при онлайн-платежах</Link>.</p>
      <p>Если расчёт готов, выберите пакет здесь: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены алмазов Free Fire</a>.</p>
      <h2 id="hisobda-qanday-xatolar-kop-uchraydi">Какие ошибки в расчёте встречаются чаще всего?</h2>
      <ul>
        <li><b>Забыть про бонус.</b> Вы считаете по «310», а на баланс приходит 341. Чтобы не купить лишний пакет, всегда считайте по итоговому числу.</li>
        <li><b>Прибавлять алмазы членства к балансу за один день.</b> В день покупки Weekly или Monthly приходят не все алмазы, их забирают по дням.</li>
        <li><b>Ориентироваться на старые цены.</b> Цена со старого скриншота, который прислал друг, может отличаться от сегодняшней. Проверяйте цену только в боте.</li>
        <li><b>Ошибиться в UID или выбрать не глобальную версию.</b> Убедитесь, что бот показывает ваш ник. О проблемах с ID есть руководство GemPay: <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">алмазы не пришли и «ID не найден»</a>.</li>
        <li><b>Не делить цену на число алмазов.</b> Два маленьких пакета могут стоить дороже одного большого. Достаточно один раз свериться с таблицей соотношений.</li>
        <li><b>Верить обещаниям «бесплатных алмазов».</b> Обычно это признак мошенничества. Подробнее: <a href={"https://www.gempay.uz/blog/free-fire-bepul-olmos-haqiqatmi"} target="_blank" rel="noopener noreferrer">правда ли бесплатные алмазы</a>.</li>
      </ul>
      <h2 id="ota-onalar-uchun-farzand-olmos">Родителям: как ограничить бюджет, если ребёнок просит алмазы?</h2>
      <p>Заранее договоритесь о сумме, например 50 тысяч сумов в месяц. Потом пройдите расчёт из 7 шагов вместе с ребёнком. Когда он сам сравнивает пакеты, ему проще понять, чем один большой пакет отличается от двух маленьких.</p>
      <p>Не отдавайте ребёнку карту. Заказ подтверждаете вы, а ребёнок только называет свой UID. Пароль или SMS-код не нужны никогда. Если кто-то обещает «закинуть алмазы» и просит такие данные, сразу заканчивайте разговор.</p>
      <p>Что делать, если ребёнок просит Telegram Stars: <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">если ребёнок просит Stars</Link>. Как пополнить счёт в других играх: <Link href="/blog/oyin-hisobini-toldirish">пополнение игрового счёта</Link>.</p>
      <p>Когда бюджет и пакет определены, проверьте цену в <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> и оформите заказ. Если алмазы не пришли, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://shop.garena.sg/?app=100067", label: "Free Fire (Garena Shop SG)" },
          { href: "https://pagostore.garena.com/app/100067/idlogin?next=%2Fapp%2F100067%2Fbuy%2F0&region=CO&language=en", label: "Free Fire (Pagostore)" },
          { href: "https://store.garena.com/", label: "Garena USA Topup Center" },
          { href: "https://ffsupport.garena.com/hc/en-us/articles/4412921002522-Free-Fire-Events", label: "Free Fire Events" },
          { href: "https://support-freefirepk.garena.com/pk/articles/pk_weekly_monthly_membership", label: "Weekly/Monthly Membership (PK)" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "На карте 75 тысяч. Сколько максимум алмазов можно на них купить?", answer: "Найдите в боте самый крупный пакет дешевле 75 тысяч и вычтите его цену. Если остатка хватает на 100+10, возьмите и его: например, 520+52 вместе со 100+10 дают 682 алмаза. Точное число зависит от сегодняшней цены." },
  { question: "Сколько алмазов Free Fire выйдет на 100 тысяч сумов?", answer: "Сначала проверьте, хватает ли на 1060+106: это 1 166 алмазов. Если нет, посмотрите, что укладывается в бюджет: 520+52 вместе с 310+31 (913) или два 520+52 (1 144)." },
  { question: "Можно ли купить алмазы на 30 тысяч сумов?", answer: "Можно, если самый маленький пакет в боте стоит не больше 30 тысяч. Из вариантов на 110, 220 и 341 алмаз выберите самый крупный из тех, на которые хватает денег." },
  { question: "Что значит «310+31» и сколько придёт на баланс?", answer: "310 — основные алмазы, 31 — бонус. На баланс приходят оба числа вместе, то есть 341 алмаз." },
  { question: "Можно оставить остаток денег на следующую покупку?", answer: "Да. С карты списывается только сумма заказа, остальное остаётся у вас. В следующий раз прибавите к остатку новые деньги и посчитаете заново." },
  { question: "Что лучше: два маленьких пакета или один большой?", answer: "Посчитайте, сколько сумов стоит один алмаз: разделите цену пакета на общее число алмазов. Даже если цена одинаковая, один 1060+106 даёт на 22 алмаза больше, чем два 520+52." },
  { question: "Weekly Membership дешевле обычного пакета?", answer: "Сравнить их напрямую не получится: членство выдаёт алмазы по частям несколько дней, и каждый день их нужно забирать в игре вручную. Что сейчас в него входит и сколько оно стоит, смотрите в боте и в игре." },
  { question: "Можно оплатить через Payme или картой Visa?", answer: "Нет, для Free Fire этих способов нет. Платите через UzCard, HUMO, Click, Uzum Bank или с баланса бота GemPay." },
  { question: "Если алмазы не пришли, деньги вернут?", answer: "Если заказ не выполнен, деньги полностью вернут в течение 3 рабочих дней. Отправьте номер заказа в @StarsPaymeeSupport. Алмазы, которые уже пришли на аккаунт, не возвращаются." },
  { question: "Нужно ли отдельно покупать алмазы для Free Fire MAX?", answer: "Нет. В MAX тот же UID и тот же баланс, так что одного пополнения достаточно." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If you want Free Fire diamonds for 50 000 UZS (or you have 75 000 on your card), open the GemPay bot first and see which packs fit that amount. You get the most diamonds from the biggest pack that fits. If enough money is left over, add a 100+10. A label like “310+31” means 341 diamonds in total, so always count the bonus. That way you know before paying how much leaves your card and how many diamonds you’ll have to spend in the game.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#50-mingga-free-fire-olmosi", label: "Free Fire diamonds for 50 000 UZS: where do you start?" },
          { href: "#gempaydagi-free-fire-paketlarida-jami", label: "How many diamonds are in each Free Fire pack on GemPay?" },
          { href: "#30-50-75-va-100", label: "Which packs fit 30 000, 50 000, 75 000 and 100 000 UZS?" },
          { href: "#qoldagi-summa-uchun-hisobni-qanday", label: "How do you work it out for the money you have?" },
          { href: "#ikki-kichik-paketmi-yoki-bitta", label: "Two small packs or one big one: which is better value?" },
          { href: "#weekly-monthly-va-elite-pass", label: "How do Weekly, Monthly and Elite Pass fit into your budget?" },
          { href: "#qanday-tolaysiz-va-olmos-qachon", label: "How do you pay, and when do the diamonds arrive?" },
          { href: "#hisobda-qanday-xatolar-kop-uchraydi", label: "What mistakes do people make with the math?" },
          { href: "#ota-onalar-uchun-farzand-olmos", label: "For parents: how do you set a limit when your child asks for diamonds?" },
        ]}
      />
      <p>Here’s a hypothetical example of how the math works. Say an outfit you like costs 499 diamonds and you have 210 on your balance. You’re short by 499 − 210 = 289 diamonds. The 310+31 pack gives 341 in total. That covers the gap and leaves 52 diamonds spare: 210 + 341 − 499 = 52. These numbers are only for the calculation. The real outfit price in the game may be different.</p>
      <h2 id="50-mingga-free-fire-olmosi">Free Fire diamonds for 50 000 UZS: where do you start?</h2>
      <p>Plenty of people just search for “ff diamonds 50k”. A ready-made number is less useful than knowing two figures:</p>
      <ul>
        <li><b>Budget</b>: the amount on your card, or what you’ve set aside for this purchase, in UZS.</li>
        <li><b>Pack price</b>: the UZS amount the bot shows next to each pack.</li>
      </ul>
      <p>The bot shows UZS prices for Free Fire packs, and they can change over time. So this article doesn’t give fixed prices. It gives you a method that works on any day.</p>
      <Notice label={"Important"}>Remainder = budget − sum of the prices of the packs you picked. If the result is negative, that combination doesn’t fit your budget.</Notice>
      <p>The third figure is the total number of diamonds that land on your balance. You get it from the pack label by adding the two numbers together.</p>
      <h2 id="gempaydagi-free-fire-paketlarida-jami">How many diamonds are in each Free Fire pack on GemPay?</h2>
      <p>The “Free Fire Olmos” menu item on the site opens GemPay’s Free Fire page. The list below follows the pack ladder on that page:</p>
      <CompareTable
        headers={["Pack label", "Base diamonds", "Bonus", "Total on balance", "Price in UZS"]}
        rows={[
          ["100+10", "100", "10", "110", "in the bot"],
          ["310+31", "310", "31", "341", "in the bot"],
          ["520+52", "520", "52", "572", "in the bot"],
          ["1060+106", "1 060", "106", "1 166", "in the bot"],
          ["2180+218", "2 180", "218", "2 398", "in the bot"],
          ["5600+560", "5 600", "560", "6 160", "in the bot"],
        ]}
      />
      <p>The first number is the base amount and the second is the bonus. You receive both. On this ladder the bonus is always one tenth of the base amount. So the bonus share doesn’t decide which pack is better value. The price does.</p>
      <p>Use this table as a guide for your math. The bot shows the current list, so do your final calculation with that.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="30-50-75-va-100">Which packs fit 30 000, 50 000, 75 000 and 100 000 UZS?</h2>
      <p>The exact answer depends on the bot’s prices. The table below already has the total diamonds for each combination worked out. You just plug in the prices.</p>
      <CompareTable
        headers={["Combination", "Total diamonds", "Fits the budget if"]}
        rows={[
          ["100+10", "110", "price ≤ budget"],
          ["100+10 × 2", "220", "2 × price ≤ budget"],
          ["310+31", "341", "price ≤ budget"],
          ["310+31 and 100+10", "451", "sum of both prices ≤ budget"],
          ["520+52", "572", "price ≤ budget"],
          ["520+52 and 100+10", "682", "sum of both prices ≤ budget"],
          ["310+31 × 2", "682", "2 × price ≤ budget"],
          ["520+52 and 310+31", "913", "sum of both prices ≤ budget"],
          ["520+52 × 2", "1 144", "2 × price ≤ budget"],
          ["1060+106", "1 166", "price ≤ budget"],
          ["1060+106 and 100+10", "1 276", "sum of both prices ≤ budget"],
        ]}
      />
      <p>Now check each budget against this table:</p>
      <ul>
        <li><b>30 000 UZS.</b> Start at the bottom: 100+10, two 100+10 packs (220) and 310+31 (341). Out of the ones that fit, take the one with the most diamonds.</li>
        <li><b>50 000 UZS.</b> Compare the 341, 451 and 572 diamond options. If one doesn’t fit, drop down a step.</li>
        <li><b>75 000 UZS.</b> Say that at today’s bot prices 520+52 fits but 1060+106 doesn’t. Remainder = 75 000 − (price of 520+52). If the remainder covers a 100+10, add it: 572 + 110 = 682 diamonds. If it doesn’t, you stay at 572 and the rest stays on your card. Two 310+31 packs also give 682 diamonds, so go with whichever of the two is cheaper.</li>
        <li><b>100 000 UZS.</b> You answer “how many diamonds for 100k” the same way. If 1060+106 fits, that’s 1 166 diamonds. If not, compare 913 (520+52 plus 310+31) with 1 144 (two 520+52 packs).</li>
      </ul>
      <p>Write your result down in a sheet like this:</p>
      <CompareTable
        headers={["Budget", "Largest pack that fits", "Remainder", "Pack added from remainder", "Total diamonds", "Final remainder"]}
        rows={[
          ["30 000 UZS", "…", "30 000 − …", "…", "…", "…"],
          ["50 000 UZS", "…", "50 000 − …", "…", "…", "…"],
          ["75 000 UZS", "…", "75 000 − …", "…", "…", "…"],
          ["100 000 UZS", "…", "100 000 − …", "…", "…", "…"],
        ]}
      />
      <Notice label={"Important"}>There are no UZS prices in these tables because the bot shows them. Check the price in the bot before you pay.</Notice>
      <h2 id="qoldagi-summa-uchun-hisobni-qanday">How do you work it out for the money you have?</h2>
      <Steps>
        <Step title={"Set your budget"}>write down the amount on your card or the sum you’ve set aside, for example 75 000 UZS.</Step>
        <Step title={"Open the bot"}>you’ll need GemPay’s Free Fire page or @Gempayuz_bot.</Step>
        <Step title={"Enter your Player ID"}>the UID is 9–11 digits and there’s no server field. The bot shows your nickname for free, so check it matches the one in the game.</Step>
        <Step title={"Write down the prices"}>copy each pack’s UZS price into a note on your phone.</Step>
        <Step title={"Find the biggest pack"}>mark the largest pack that fits your budget and work out the remainder.</Step>
        <Step title={"Check the remainder"}>see whether a 100+10 fits in what’s left. If it does, compare that pair with two packs from one step lower, on both total diamonds and price.</Step>
        <Step title={"Write down the result"}>total diamonds, the amount charged to your card and what’s left over. Only then go to payment.</Step>
      </Steps>
      <p>You’ll find the prices you need here: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">See Free Fire diamond packs and prices</a>. You can also open the bot directly: <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. For the Player ID and order steps, see <Link href="/blog/oyin-hisobini-toldirish#freefire_global">the Free Fire top-up guide</Link>.</p>
      <h2 id="ikki-kichik-paketmi-yoki-bitta">Two small packs or one big one: which is better value?</h2>
      <p>The bonus is the same share in every pack, so only one thing matters: how much a single diamond costs you.</p>
      <Notice label={"Important"}>Price per diamond = pack price ÷ total diamonds</Notice>
      <p>If you don’t want to do the division, use this ratio table:</p>
      <CompareTable
        headers={["Pack", "Total diamonds", "Times more than 100+10"]}
        rows={[
          ["100+10", "110", "1"],
          ["310+31", "341", "3.1"],
          ["520+52", "572", "5.2"],
          ["1060+106", "1 166", "10.6"],
          ["2180+218", "2 398", "21.8"],
          ["5600+560", "6 160", "56"],
        ]}
      />
      <p>The rule is simple. For example, if 520+52 costs less than 5.2 times the price of 100+10, each diamond in the bigger pack is cheaper. If it’s exactly 5.2 times, there’s no difference.</p>
      <p>Watch out for two more pairs:</p>
      <ul>
        <li><b>Two 520+52 packs vs one 1060+106.</b> The first gives 1 144 diamonds, the second 1 166. At the same price, the single big pack gives you 22 extra diamonds.</li>
        <li><b>Two 310+31 packs vs 520+52 plus 100+10.</b> Both give 682 diamonds, so only the total price matters.</li>
      </ul>
      <p>When is a small pack the right choice? When you’re just a little short for one specific item. In the outfit example you were 289 diamonds short. A 310+31 covers that, so you don’t need a 520+52. If three 100+10 packs (330 diamonds) come out cheaper than one 310+31, that works too. Check it against the bot’s prices.</p>
      <h2 id="weekly-monthly-va-elite-pass">How do Weekly, Monthly and Elite Pass fit into your budget?</h2>
      <ul>
        <li><b>Weekly and Monthly Membership</b> give diamonds over several days, not all at once. You claim them by hand in the game each day. You can have both active at the same time.</li>
        <li>They aren’t subscriptions: when a membership ends, it doesn’t renew automatically.</li>
        <li>Don’t count them in “how many diamonds land today”. Write membership diamonds down separately, as diamonds you collect day by day.</li>
        <li>This article hasn’t confirmed how many diamonds a membership gives in total, so no number is given here. Check the current contents in the bot and in the game.</li>
        <li><b>Elite Pass</b> (Booyah Pass in the game) is also in the bot. It isn’t a diamond pack. It’s a separate product.</li>
        <li>The game may run top-up events, but their conditions and rewards aren’t confirmed in this article. Check them in the game’s events section or on the <a href={"https://ff.garena.com"} target="_blank" rel="noopener noreferrer">official Free Fire website</a>. The game sets these bonuses, not GemPay.</li>
      </ul>
      <h2 id="qanday-tolaysiz-va-olmos-qachon">How do you pay, and when do the diamonds arrive?</h2>
      <CompareTable
        headers={["Question", "Answer"]}
        rows={[
          ["Payment methods", "UzCard, HUMO, Click, Uzum Bank or GemPay bot balance"],
          ["Not accepted", "Payme, Paynet, Visa and Mastercard"],
          ["What you need", "Only your Player ID (UID, 9–11 digits). Nobody asks for your password, SMS code or account login"],
          ["Delivery", "Diamonds usually arrive in about 2 minutes"],
          ["Version", "Global version only. Vietnam, Thailand and Indonesia accounts aren’t supported"],
          ["Free Fire MAX", "Same UID, same balance"],
          ["If the order fails", "Your money is refunded in full within 3 business days"],
          ["After the diamonds arrive", "Diamonds credited to your account can’t be refunded"],
        ]}
      />
      <p>The last row is why you do the math before paying: you can’t swap diamonds that have arrived for a different pack. For tips on protecting your card when paying online, see <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety for online payments</Link>.</p>
      <p>Once your math is done, pick your pack here: <a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">See Free Fire diamond packs and prices</a>.</p>
      <h2 id="hisobda-qanday-xatolar-kop-uchraydi">What mistakes do people make with the math?</h2>
      <ul>
        <li><b>Forgetting the bonus.</b> You count “310”, but 341 lands on your balance. Always use the total so you don’t buy a pack you don’t need.</li>
        <li><b>Counting membership diamonds as one day’s balance.</b> On the day you buy Weekly or Monthly you don’t get all the diamonds at once. You claim them day by day.</li>
        <li><b>Trusting an old price.</b> A price in an old screenshot from a friend may not match today’s. Only trust the price in the bot.</li>
        <li><b>Wrong UID or a non-global version.</b> Check that the nickname the bot shows is yours. GemPay has a guide for ID problems: <a href={"https://www.gempay.uz/blog/free-fire-olmos-kelmadi-id-topilmadi"} target="_blank" rel="noopener noreferrer">diamonds didn’t arrive and “ID not found”</a>.</li>
        <li><b>Not dividing the price by the number of diamonds.</b> Two small packs can cost more than one big one. One look at the ratio table is enough.</li>
        <li><b>Falling for “free diamonds” offers.</b> Promises like that are usually a sign of a scam. More here: <a href={"https://www.gempay.uz/blog/free-fire-bepul-olmos-haqiqatmi"} target="_blank" rel="noopener noreferrer">are free diamonds real?</a></li>
      </ul>
      <h2 id="ota-onalar-uchun-farzand-olmos">For parents: how do you set a limit when your child asks for diamonds?</h2>
      <p>Agree on an amount in advance, for example 50 000 UZS a month. Then go through the 7-step calculation above together with your child. When kids compare the packs themselves, they quickly see the difference between one big pack and two small ones.</p>
      <p>Don’t give your card to your child. You confirm the order yourself, and your child only tells you their UID. A password or SMS code is never needed. If someone offers to “top up diamonds” and asks for that kind of information, end the conversation.</p>
      <p>For how to handle it when your child asks for Telegram Stars, see <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">if your child asks for Stars</Link>. For topping up other games, see <Link href="/blog/oyin-hisobini-toldirish">topping up game accounts</Link>.</p>
      <p>Once the budget and pack are settled, check the price in <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> and place your order. If the diamonds don’t arrive, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://shop.garena.sg/?app=100067", label: "Free Fire (Garena Shop SG)" },
          { href: "https://pagostore.garena.com/app/100067/idlogin?next=%2Fapp%2F100067%2Fbuy%2F0&region=CO&language=en", label: "Free Fire (Pagostore)" },
          { href: "https://store.garena.com/", label: "Garena USA Topup Center" },
          { href: "https://ffsupport.garena.com/hc/en-us/articles/4412921002522-Free-Fire-Events", label: "Free Fire Events" },
          { href: "https://support-freefirepk.garena.com/pk/articles/pk_weekly_monthly_membership", label: "Weekly/Monthly Membership (PK)" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I have 75 000 UZS on my card. What’s the most diamonds I can get with it?", answer: "Find the biggest pack in the bot that costs no more than 75 000 and subtract its price. If what’s left covers a 100+10, add that too. For example, if 520+52 and 100+10 fit together, you get 682 diamonds. The exact number depends on today’s price." },
  { question: "How many Free Fire diamonds do I get for 100 000 UZS?", answer: "First check whether 1060+106 fits, which gives 1 166 diamonds. If it doesn’t, see which fits your budget: 520+52 with 310+31 (913) or two 520+52 packs (1 144)." },
  { question: "Can I buy diamonds with 30 000 UZS?", answer: "Yes, as long as the smallest pack in the bot costs no more than 30 000. Of the 110, 220 and 341 diamond options, choose the biggest one your money covers." },
  { question: "What does “310+31” mean, and how many diamonds do I actually get?", answer: "310 is the base amount and 31 is the bonus. You get both together, so 341 diamonds land on your balance." },
  { question: "Can I keep the leftover money for my next purchase?", answer: "Yes. Only the order amount is charged to your card, and the rest stays with you. Next time, add it to your new amount and redo the math." },
  { question: "Is it better to buy two small packs or one big one?", answer: "Work out the price per diamond by dividing the pack price by its total diamonds. Even at the same price, one 1060+106 gives 22 more diamonds than two 520+52 packs." },
  { question: "Is Weekly Membership cheaper than a regular pack?", answer: "You can’t compare them directly: a membership gives diamonds over several days and you claim them by hand in the game each day. Check the current contents and price in the bot and in the game." },
  { question: "Can I pay with Payme or a Visa card?", answer: "No, they aren’t among the payment methods for Free Fire. Use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance." },
  { question: "Will I get my money back if the diamonds don’t arrive?", answer: "If the order fails, your money is refunded in full within 3 business days. Send your order number to @StarsPaymeeSupport. Diamonds that have already reached your account can’t be refunded." },
  { question: "Do I need to buy diamonds separately for Free Fire MAX?", answer: "No. MAX uses the same UID and the same balance, so one top-up covers both." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keywords: ["50 mingga ff almaz","100 ming somga qancha olmos","ff olmos kalkulyator","50 ming so‘mga free fire olmos","75 mingga nechta olmos","free fire olmos narxi so‘mda","free fire olmos paketlari","ff almaz narxi","алмазы фри фаер на 50 тысяч сум","сколько алмазов free fire за 100 000 сум","калькулятор алмазов free fire","free fire алмазы цена в сумах"],
  howToSteps: [
    { name: "Byudjetni aniqlang", text: "kartadagi yoki ajratilgan summani yozing, masalan 75 ming so‘m." },
    { name: "Botni oching", text: "GemPay’ning Free Fire sahifasi yoki @Gempayuz_bot kerak bo‘ladi." },
    { name: "Player ID kiriting", text: "UID 9–11 raqamdan iborat, server maydoni yo‘q. Bot nikni bepul ko‘rsatadi, uni o‘yindagi nik bilan solishtiring." },
    { name: "Narxlarni yozib oling", text: "har bir paketning so‘mdagi narxini telefon zametkasiga ko‘chiring." },
    { name: "Eng katta paketni toping", text: "byudjetga sig‘adigan eng katta paketni belgilang va qoldiqni hisoblang." },
    { name: "Qoldiqni tekshiring", text: "qolgan summaga 100+10 sig‘adimi, ko‘ring. Sig‘sa, bu juftlikni bir pog‘ona pastdagi ikkita paket bilan jami olmos va narx bo‘yicha solishtiring." },
    { name: "Natijani yozing", text: "jami olmos, kartadan yechiladigan summa va qoldiq. Shundan keyingina to‘lovga o‘tasiz." },
  ],
  locales: {
    uz: {
      title: "50 mingga Free Fire olmosi: qancha chiqadi, 30–100 ming so‘m hisobi",
      excerpt: "50 ming so‘mga chiqadigan olmos soni botdagi narxga bog‘liq: sig‘adigan eng katta paketni olasiz, qoldiq yetsa 100+10 qo‘shasiz. Maqolada 30, 75 va 100 ming so‘m hisobi va jadvallar bor.",
      metaTitle: "50 mingga Free Fire olmosi",
      metaDescription: "50 ming so‘mga chiqadigan olmos soni botdagi narxga bog‘liq: sig‘adigan eng katta paketni olasiz, qoldiq yetsa 100+10 qo‘shasiz.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько алмазов Free Fire на 50 тысяч сумов: расчёт от 30 до 100 тысяч",
      excerpt: "Сколько алмазов выйдет на 50 тысяч сумов, зависит от цены в боте: берёте самый крупный пакет в пределах бюджета и добавляете 100+10, если хватает остатка. Внутри — расчёт для 30, 75 и 100 тысяч и таблицы.",
      metaTitle: "Сколько алмазов Free Fire на 50 тысяч сумов",
      metaDescription: "Сколько алмазов выйдет на 50 тысяч сумов, зависит от цены в боте: берёте самый крупный пакет в пределах бюджета и добавляете 100+10, если хватает остатка.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How Many Free Fire Diamonds for 50 000 UZS? Math for 30k–100k Budgets",
      excerpt: "How many Free Fire diamonds 50 000 UZS buys depends on today’s bot prices. Inside: how to pick packs for 30k, 75k and 100k budgets, when the bonus counts, and ready-made tables.",
      metaTitle: "How Many Free Fire Diamonds for 50 000 UZS? Math for",
      metaDescription: "How many Free Fire diamonds 50 000 UZS buys depends on today’s bot prices. Inside: how to pick packs for 30k, 75k and 100k budgets, when the bonus counts, and…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
