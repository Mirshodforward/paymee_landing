import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "mlbb-weekly-pass-yoki-olmos-paketi";

/**
 * Mobile Legends Weekly Pass yoki olmos: bugungi skin uchun qaysi biri?
 *
 * Avtoblogyoz yasagan maqola (2026-12-12): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Chegirmadagi skinni bugun olmoqchi bo‘lgan Mobile Legends o‘yinchisi «mlbb weekly pass yoki almaz» deb qidiradi: Weekly Diamond Pass bugun qancha olmos beradi va bugungi kamomadni oddiy paket tezroq yopadimi, shuni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-12):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>«mlbb weekly pass yoki almaz» deb qidirayotgan bo‘lsangiz, javob shu: chegirma bugun tugasa, skinga faqat bugun balansga tushgan olmosni ishlata olasiz. Passning keyingi kunlarga tegishli ulushi bugungi xaridga yordam bermaydi. Avval skin narxidan balansingizni ayiring: masalan, skin 250 olmos, hamyonda 100 ta bo‘lsa, bugun yana 150 ta kerak.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#mobile-legends-weekly-pass-yoki", label: "Mobile Legends Weekly Pass yoki olmos paketi: chegirma bugun tugasa qaysi biri?" },
          { href: "#bugun-skinga-yana-qancha-olmos", label: "Bugun skinga yana qancha olmos yetishmayapti?" },
          { href: "#weekly-diamond-pass-olmosni-qachon", label: "Weekly Diamond Pass olmosni qachon beradi: darhol va yetti kunda" },
          { href: "#pass-va-paketning-bugungi-natijasi", label: "Pass va paketning bugungi natijasi bitta balansda qanday chiqadi?" },
          { href: "#aksiya-bir-necha-kun-davom", label: "Aksiya bir necha kun davom etsa, pass hisobi qanday o‘zgaradi?" },
          { href: "#kamomadni-yopish-uchun-qaysi-paketni", label: "Kamomadni yopish uchun qaysi paketni tanlash kerak?" },
          { href: "#olmosni-bugun-qanday-toldirasiz-gempay", label: "Olmosni bugun qanday to‘ldirasiz: GemPay botida qadamlar" },
          { href: "#bugungi-xariddan-oldin-nimalarga-etibor", label: "Bugungi xariddan oldin nimalarga e’tibor berish kerak?" },
        ]}
      />
      <h2 id="mobile-legends-weekly-pass-yoki">Mobile Legends Weekly Pass yoki olmos paketi: chegirma bugun tugasa qaysi biri?</h2>
      <p>Pass bilan oddiy paket olmos miqdori bilan emas, olmos tushadigan vaqt bilan farq qiladi. Oddiy paket hamma olmosni bir martada beradi. Weekly Diamond Pass esa olmosni bir necha kunga bo‘lib berishi mumkin: bir qismi xarid paytida, qolgani keyingi kunlarda.</p>
      <p>Shuning uchun bugungi asosiy savol bitta: xarid kuni hisobga qancha olmos tushadi? Passning haftalik jami hajmi bu savolga javob bermaydi. Chegirma bugun tugasa, skinga faqat bugun balansda bor olmos yaraydi.</p>
      <Notice label={"Muhim"}>Weekly Diamond Pass tarkibi, ya’ni darhol qancha va kuniga qancha olmos berishi, rasmiy manbada tasdiqlanmadi (tekshirilgan: 2026-12-12). Maqoladagi pass raqamlari shartli misol. Aniq tarkibni o‘yindagi pass tavsifidan yoki botdagi mahsulot tavsifidan o‘qing.</Notice>
      <p>Pass va Starlight’ning umumiy taqqoslovi GemPay’dagi <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">olmos va paketlar haqidagi qo‘llanmada</a> bor. Bu maqolada faqat bugungi hisob qilinadi.</p>
      <h2 id="bugun-skinga-yana-qancha-olmos">Bugun skinga yana qancha olmos yetishmayapti?</h2>
      <p>Hisob bitta formula bilan boshlanadi:</p>
      <p><b>kamomad = skinning sizga ko‘rsatilgan chegirmali narxi − hozirgi olmos balansi</b></p>
      <p>Ikkala raqamni ham o‘yindan oling. Narxni e’lon yoki postdan emas, do‘kondagi skin sahifasida sizga chiqqan qiymatdan yozing. Balansni o‘yindagi olmos hisoblagichidan ko‘ring. Taxminiy raqam bilan qilingan hisob xariddan keyin «yana 10 ta yetmadi» holatiga olib keladi.</p>
      <CompareTable
        headers={["Skin narxi (masalan)", "Hozirgi balans", "Bugun yetishmaydi"]}
        rows={[
          ["250", "100", "150"],
          ["250", "180", "70"],
          ["250", "230", "20"],
        ]}
      />
      <p>Jadvaldagi hamma raqam shartli. Muayyan skinning narxi va aksiya sanasi bu maqolada yozilmagan: ular rasmiy manbada topilmadi va tez o‘zgaradi. O‘yin yangiliklarini <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">Mobile Legends rasmiy saytida</a> kuzatish mumkin, lekin sizga ko‘rsatilgan narx va taymer baribir o‘yinning o‘zida tekshiriladi.</p>
      <p>Aksiya qachon tugashini o‘yindagi taymerdan ko‘ring va Toshkent vaqti (UTC+5) bilan solishtiring. Taymerda kun oxirigacha vaqt bo‘lsa ham, xaridni so‘nggi daqiqaga qoldirmang: to‘lov va yetkazish uchun vaqt qolsin.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="weekly-diamond-pass-olmosni-qachon">Weekly Diamond Pass olmosni qachon beradi: darhol va yetti kunda</h2>
      <p>Passdagi olmosni ikki ulushga ajrating:</p>
      <ul>
        <li><b>Darhol ulush</b> — xarid paytida tushadigan olmos. Uni bugun skinga sarflash mumkin.</li>
        <li><b>Kunlik ulush</b> — keyingi kunlarda beriladigan olmos. Uni faqat o‘sha kunlari ishlatasiz.</li>
      </ul>
      <p>Shartli misol: pass 80 olmosni darhol, keyin 7 kun davomida kuniga 20 tadan beradi. Jami 80 + 7 × 20 = 220 olmos chiqadi. Bu raqamlar tasdiqlanmagan, ular faqat hisob qanday qilinishini ko‘rsatish uchun keltirildi.</p>
      <p>Rasmiy manbada aniqlanmagan yana ikki savol bor (tekshirilgan: 2026-12-12):</p>
      <ul>
        <li>birinchi kunlik ulush xarid kuni tushadimi yoki ertasiga;</li>
        <li>kunlik olmos o‘zi keladimi yoki uni o‘yinda har kuni qo‘lda olish kerakmi.</li>
      </ul>
      <p>Bu ikki savolning javobi bugungi hisobni o‘zgartiradi, shuning uchun xariddan oldin pass tavsifini o‘qing. Bir nechta passni ketma-ket olish mumkinmi va muddatlar qanday qo‘shilishi ham tasdiqlanmagan. Bunga tayanib reja tuzmang.</p>
      <p>Yana bir farq: GemPay botida Weekly Diamond Pass va Starlight oddiy olmos paketidan alohida mahsulot sifatida turadi. Pass sotib olsangiz ham, skin uchun kerakli olmos bugun balansda bo‘lmasligi mumkin.</p>
      <h2 id="pass-va-paketning-bugungi-natijasi">Pass va paketning bugungi natijasi bitta balansda qanday chiqadi?</h2>
      <p>Shartli holat: skin 250 olmos, balans 100, kamomad 150. Har variantda bugun balans qancha bo‘lishini solishtiramiz. Pass raqamlari yuqoridagi shartli misoldan olingan, paketlar esa GemPay sahifasidagi zinapoyadan.</p>
      <CompareTable
        headers={["Variant", "Bugun qo‘shiladi", "Bugungi balans", "250 lik skinga", "Keyingi kunlarda qo‘shiladi"]}
        rows={[
          ["Pass, faqat darhol ulush", "80", "180", "70 ta kam", "140 (7 × 20)"],
          ["Pass, birinchi kunlik ulush ham bugun", "100 (80 + 20)", "200", "50 ta kam", "120 (6 × 20)"],
          ["86 olmosli paket (78+8)", "86", "186", "64 ta kam", "—"],
          ["172 olmosli paket (156+16)", "172", "272", "yetadi, 22 ta qoladi", "—"],
          ["Pass + 86 olmosli paket", "166 (80 + 86)", "266", "yetadi, 16 ta qoladi", "140"],
        ]}
      />
      <p>Bu shartli misoldan uchta xulosa chiqadi:</p>
      <ul>
        <li>Aksiya bugun tugasa, pass yolg‘iz o‘zi kamomadni yopmaydi. Eng qulay holatda ham (100 + 80 + 20 = 200) yana 50 ta olmos yetmaydi.</li>
        <li>150 ta kamomadni bir martada yopadigan paket masalani bitta xarid bilan hal qiladi.</li>
        <li>Pass + kichik paket ham yetadi, lekin bu ikki xarid. Bu yo‘l faqat passning keyingi kunlardagi olmosi sizga baribir kerak bo‘lsa ma’noli.</li>
      </ul>
      <p>172 olmosli paket rasmiy o‘yin manbasida tasdiqlanmadi. U GemPay sahifasidagi zinapoyadan olindi, amaldagi ro‘yxat esa botda. Paket va passning so‘mdagi narxi bu maqolada yozilmagan: narx botda ko‘rsatiladi. Qaysi variant arzonroq ekanini botda ikki narxni yonma-yon qo‘yib solishtiring.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
      <h2 id="aksiya-bir-necha-kun-davom">Aksiya bir necha kun davom etsa, pass hisobi qanday o‘zgaradi?</h2>
      <p>Chegirma tugashiga 3–5 kun qolgan bo‘lsa, passning kunlik ulushlari ham hisobga kiradi. Shartli misol: balans 100, pass 80 olmosni darhol va kuniga 20 tadan beradi. Birinchi kunlik ulush qachon tushishi tasdiqlanmagani uchun ikki holat bor.</p>
      <CompareTable
        headers={["Kun", "Kunlik ulush xarid kuni boshlansa", "Kunlik ulush ertasidan boshlansa"]}
        rows={[
          ["1 (xarid kuni)", "200", "180"],
          ["2", "220", "200"],
          ["3", "240", "220"],
          ["4", "260 — 250 lik skinga yetadi", "240"],
          ["5", "280", "260 — 250 lik skinga yetadi"],
        ]}
      />
      <p>Demak, bu misolda pass skinni 4- yoki 5-kunda «yopadi». Aksiya undan oldin tugasa, pass yetmaydi.</p>
      <p>Amaliy qoida:</p>
      <ul>
        <li>Chegirma tugaydigan kungacha yig‘iladigan pass olmosi kamomadni yopmasa, oddiy paket kerak.</li>
        <li>Yopsa, pass ham variant. Lekin skinni aksiyaning oxirgi kuniga qoldirish xavfli: biror kunlik ulush o‘z vaqtida olinmasa, hisob bir kunga suriladi.</li>
        <li>Kunlik olmosni qo‘lda olish kerakmi, pass tavsifidan tekshiring. Har kuni o‘yinga kirib olish shart bo‘lsa, unutilgan kun hisobni buzadi.</li>
      </ul>
      <p>Skin olingandan keyin ortgan olmos shu akkauntning olmos balansida turadi va boshqa xaridga ishlatilishi mumkin.</p>
      <h2 id="kamomadni-yopish-uchun-qaysi-paketni">Kamomadni yopish uchun qaysi paketni tanlash kerak?</h2>
      <p>Asosiy qoida: kamomaddan kam bo‘lmagan eng kichik paketni tanlang. 150 ta yetmasa, 172 olmosli paket kabi, 64 ta yetmasa, 86 olmosli paket kabi variant mos keladi. Ortiqcha olmos keyingi xaridga qoladi.</p>
      <p>GemPay sahifasidagi zinapoya (birinchi son asosiy olmos, ikkinchisi bonus):</p>
      <ul>
        <li>86 (78+8)</li>
        <li>172 (156+16)</li>
        <li>257 (234+23)</li>
        <li>344 (312+32)</li>
        <li>429 (390+39)</li>
        <li>514 (468+46)</li>
        <li>706 (625+81) va undan yuqori</li>
      </ul>
      <p>Bu zinapoya o‘yin ichidagi paketlar bilan bir xil deb da’vo qilinmaydi, amaldagi ro‘yxat esa botda. Tanlashda yana bir nechta narsani hisobga oling:</p>
      <ul>
        <li><b>Bitta katta yoki ikkita kichik paket.</b> 2 × 86 ham 172 olmos beradi. Qaysi biri arzonligini botdagi narxlar bo‘yicha solishtiring.</li>
        <li><b>Birinchi xarid bonusi.</b> Ikki barobar bonus shartlarini Moonton belgilaydi, GemPay ularga ta’sir qilmaydi. Bonusni oldindan hisobga qo‘shmang: oddiy paketning o‘zi kamomadni yopishi kerak.</li>
        <li><b>Skinni o‘zingiz olasiz.</b> Bot faqat olmos yuboradi. Skinni o‘yin do‘konida o‘zingiz tanlab sotib olasiz.</li>
      </ul>
      <p>Sotib olishning umumiy tartibi <Link href="/blog/mobile-legends-olmos-sotib-olish">Mobile Legends olmos sotib olish</Link> maqolasida bor. Bu yerda faqat bugungi skin uchun nechta olmos kerakligi hisoblandi.</p>
      <h2 id="olmosni-bugun-qanday-toldirasiz-gempay">Olmosni bugun qanday to‘ldirasiz: GemPay botida qadamlar</h2>
      <p>Mobile Legends olmosi, Weekly Diamond Pass va Starlight GemPay’da so‘mda sotiladi. Starstg.uz menyusidagi «Mobile Legends Olmos» havolasi ham shu sahifani ochadi.</p>
      <Steps>
        <Step title={"Kamomadni yozib oling"}>skin narxidan balansni ayiring va natijani yozib qo‘ying.</Step>
        <Step title={"User ID va Server (Zone) ID’ni ko‘chiring"}>ikkalasi ham kerak. User ID 8–9 raqamli, Server ID esa profilda qavs ichida turgan 4 raqam. Topa olmasangiz, <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">User ID va Server ID qo‘llanmasini</a> oching.</Step>
        <Step title={"@Gempayuz_bot’ni oching"}><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">bot havolasi</a> yoki GemPay’ning Mobile Legends sahifasi orqali.</Step>
        <Step title={"Paketni yoki passni tanlang"}>kamomadni yopadigan olmos paketini oling. Pass olayotgan bo‘lsangiz, avval mahsulot tavsifida darhol ulush va kunlik ulushni o‘qing.</Step>
        <Step title={"Nikni tekshiring"}>bot to‘lovdan oldin ID bo‘yicha nikni ko‘rsatadi. U o‘yindagi nikingizga mos kelmasa, to‘lamang va ID’larni qayta tekshiring.</Step>
        <Step title={"So‘mda to‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Bu mahsulot uchun Payme, Paynet va Visa/Mastercard qabul qilinmaydi.</Step>
        <Step title={"Balansni tekshirib, skinni oling"}>to‘lov tasdiqlangach, olmos odatda taxminan 1 daqiqada tushadi. Keyin o‘yin do‘koniga kirib, chegirmadagi skinni o‘zingiz sotib oling.</Step>
      </Steps>
      <p>Emulyator yoki kompyuterda o‘ynasangiz ham ID shu. O‘yin hisobini to‘ldirishning umumiy qoidalari <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida bor.</p>
      <p><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
      <h2 id="bugungi-xariddan-oldin-nimalarga-etibor">Bugungi xariddan oldin nimalarga e’tibor berish kerak?</h2>
      <p>Shoshilib qilingan xaridda xato ko‘p bo‘ladi. To‘lovdan oldin quyidagilarni tekshirib oling:</p>
      <ul>
        <li><b>Parol kerak emas.</b> Olmos uchun faqat User ID va Server ID so‘raladi. Parol, SMS kod yoki Google, Facebook va Moonton akkauntiga kirish ma’lumotini hech kimga bermang. Hech kim akkauntingizga kirmaydi. Shuni so‘ragan odam firibgar.</li>
        <li><b>Advance Server — alohida akkaunt.</b> Uning ID’si boshqa, olmos asosiy akkauntga o‘tmaydi. Bunday buyurtmani oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> bilan aniqlashtiring.</li>
        <li><b>Magic Chess: Go Go — boshqa o‘yin.</b> Uning olmosi alohida sotiladi: <Link href="/blog/magic-chess-gogo-olmos-sotib-olish">Magic Chess: Go Go olmosi</Link>.</li>
        <li><b>Olmos boshqa akkauntga o‘tkazilmaydi.</b> Do‘stga sovg‘a qilmoqchi bo‘lsangiz, paketni uning ID’siga oling.</li>
        <li><b>Qaytarish qoidasi.</b> Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan olmos qaytarilmaydi.</li>
        <li><b>Olmos kelmasa.</b> Avval <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">olmos kelmaganda nima qilish haqidagi qo‘llanmani</a> o‘qing, keyin buyurtma raqami bilan @StarsPaymeeSupport’ga yozing.</li>
      </ul>
      <Notice label={"Muhim"}>GemPay va StarsPaymee mustaqil xizmatlar, ular Moonton bilan hamkorlik da’vo qilmaydi. Pass tarkibi, aksiya muddati va skin narxini Moonton belgilaydi, ularni o‘yinda tekshiring.</Notice>
      <p>Kamomad aniq bo‘lsa va chegirma bugun tugasa, uni bir martada yopadigan paketni tanlang. Passni esa keyingi kunlardagi olmos sizga baribir kerak bo‘lsa oling. <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
    </>
  );
}

const faqUz = [
  { question: "Skin chegirmasi bugun tugaydi. Pass olsam, yetarli olmosni bugun ishlata olamanmi?", answer: "Bugun passning faqat xarid kuni balansga tushgan qismini ishlata olasiz, bu qism qancha ekani esa rasmiy manbada tasdiqlanmagan. Shartli misolda 100 ta balansga 80 ta qo‘shilsa, 250 lik skinga yana 70 ta yetmaydi. Shuning uchun bir martada tushadigan paket ishonchliroq." },
  { question: "Weekly Diamond Pass olmosning hammasini birdaniga beradimi?", answer: "Pass olmosni kunlarga bo‘lib berishi mumkin, lekin aniq taqsimot rasmiy manbada tasdiqlanmagan (tekshirilgan: 2026-12-12). Darhol va har kuni qancha olmos berilishini o‘yindagi yoki botdagi pass tavsifidan o‘qing." },
  { question: "Passning kunlik olmosi o‘zi tushadimi yoki har kuni olish kerakmi?", answer: "Bu rasmiy manbada tasdiqlanmagan (tekshirilgan: 2026-12-12). Xariddan oldin pass tavsifini o‘qing. Qo‘lda olish kerak bo‘lsa, o‘tkazib yuborilgan kun skin rejangizni bir kunga suradi." },
  { question: "Kamomad 150 olmos bo‘lsa, qaysi paket yetadi?", answer: "GemPay zinapoyasida 150 dan kam bo‘lmagan eng kichik paket — 172 olmosli (156+16): 100 ta balans bilan 272 bo‘ladi va 22 ta ortib qoladi. Ikki marta 86 olmos olish ham shuncha beradi, qaysi biri arzonligini botda solishtiring." },
  { question: "Pass va oddiy paketni bir vaqtda olsa bo‘ladimi?", answer: "Ha, botda ular alohida mahsulot. Shartli misolda pass + 86 olmosli paket 250 lik skinga bugun yetadi, lekin bu ikki to‘lov. Bu yo‘l faqat passning keyingi kunlardagi olmosi sizga kerak bo‘lsa ma’noli." },
  { question: "Mobile Legends olmosi necha daqiqada tushadi?", answer: "To‘lov tasdiqlangach, odatda taxminan bir daqiqada tushadi. Aksiya tugashiga oz qolgan bo‘lsa, to‘lov va tekshiruv uchun vaqt qoldiring." },
  { question: "Olmos olish uchun parol yoki kod so‘raladimi?", answer: "Yo‘q, faqat User ID va Server (Zone) ID kerak. Parol, SMS kod yoki Google/Facebook kirish ma’lumotini so‘ragan har qanday odam firibgar." },
  { question: "Pass yoki olmosni Payme bilan to‘lasa bo‘ladimi?", answer: "Yo‘q. Mobile Legends mahsulotlari GemPay usullari bilan to‘lanadi: UzCard, HUMO, Click, Uzum Bank yoki bot balansi. Payme, Paynet va Visa/Mastercard bu yerda ishlamaydi." },
  { question: "Skin olib bo‘lgach ortgan olmos nima bo‘ladi?", answer: "U shu akkauntning olmos balansida qoladi va keyingi xaridga ishlatiladi. Uni boshqa o‘yinchiga o‘tkazib bo‘lmaydi." },
  { question: "Advance Server akkauntiga olmos olsa bo‘ladimi?", answer: "Advance Server alohida akkaunt hisoblanadi: ID boshqa, olmos asosiy akkauntga o‘tmaydi. Bunday buyurtmani to‘lovdan oldin @StarsPaymeeSupport bilan aniqlashtiring." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если вы ищете «mlbb weekly pass или алмазы», коротко ответ такой: когда скидка заканчивается сегодня, на скин можно потратить только алмазы, которые уже сегодня поступили на баланс. Часть пропуска, которая придёт в следующие дни, сегодняшней покупке не поможет. Сначала вычтите баланс из цены скина. Например, скин стоит 250 алмазов, а у вас 100, значит, сегодня нужно ещё 150.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#mobile-legends-weekly-pass-yoki", label: "Weekly Pass или пакет алмазов в Mobile Legends: что выбрать, если скидка заканчивается сегодня?" },
          { href: "#bugun-skinga-yana-qancha-olmos", label: "Сколько алмазов не хватает на скин сегодня?" },
          { href: "#weekly-diamond-pass-olmosni-qachon", label: "Когда Weekly Diamond Pass выдаёт алмазы: сразу и в течение семи дней" },
          { href: "#pass-va-paketning-bugungi-natijasi", label: "Как пропуск и пакет выглядят на одном балансе сегодня?" },
          { href: "#aksiya-bir-necha-kun-davom", label: "Как меняется расчёт пропуска, если акция идёт несколько дней?" },
          { href: "#kamomadni-yopish-uchun-qaysi-paketni", label: "Какой пакет выбрать, чтобы закрыть нехватку?" },
          { href: "#olmosni-bugun-qanday-toldirasiz-gempay", label: "Как пополнить алмазы сегодня: шаги в боте GemPay" },
          { href: "#bugungi-xariddan-oldin-nimalarga-etibor", label: "На что обратить внимание перед сегодняшней покупкой?" },
        ]}
      />
      <h2 id="mobile-legends-weekly-pass-yoki">Weekly Pass или пакет алмазов в Mobile Legends: что выбрать, если скидка заканчивается сегодня?</h2>
      <p>Пропуск отличается от обычного пакета не количеством алмазов, а тем, когда они поступают. Обычный пакет даёт все алмазы за один раз. Weekly Diamond Pass может выдавать их частями: что-то при покупке, остальное в следующие дни.</p>
      <p>Поэтому сегодня важен один вопрос: сколько алмазов придёт на счёт в день покупки? Общий объём пропуска за неделю на него не отвечает. Если скидка заканчивается сегодня, на скин хватит только тех алмазов, которые уже сегодня лежат на балансе.</p>
      <Notice label={"Важно"}>Состав Weekly Diamond Pass, то есть сколько алмазов он даёт сразу и сколько в день, в официальном источнике не подтверждён (проверено: 2026-12-12). Цифры пропуска в этой статье — условный пример. Точный состав смотрите в описании пропуска в игре или в описании товара в боте.</Notice>
      <p>Общее сравнение пропуска и Starlight есть в <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">руководстве GemPay об алмазах и пакетах</a>. Здесь считаем только то, что нужно сегодня.</p>
      <h2 id="bugun-skinga-yana-qancha-olmos">Сколько алмазов не хватает на скин сегодня?</h2>
      <p>Расчёт начинается с одной формулы:</p>
      <p><b>нехватка = цена скина со скидкой, которую показывает вам игра − текущий баланс алмазов</b></p>
      <p>Обе цифры берите из игры. Цену записывайте не из объявления или поста, а со страницы скина в игровом магазине — ту, что показана именно вам. Баланс смотрите на счётчике алмазов в игре. Если считать по примерным цифрам, после покупки легко окажется, что «не хватило ещё 10».</p>
      <CompareTable
        headers={["Цена скина (пример)", "Текущий баланс", "Не хватает сегодня"]}
        rows={[
          ["250", "100", "150"],
          ["250", "180", "70"],
          ["250", "230", "20"],
        ]}
      />
      <p>Все цифры в таблице условные. Цену конкретного скина и даты акции мы здесь не приводим: в официальном источнике их не нашли, и они быстро меняются. Новости игры можно читать на <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">официальном сайте Mobile Legends</a>, но вашу цену и таймер всё равно нужно проверять в самой игре.</p>
      <p>Когда заканчивается акция, смотрите по таймеру в игре и сверяйте с ташкентским временем (UTC+5). Даже если до конца дня ещё есть время, не откладывайте покупку на последние минуты: нужно успеть оплатить и дождаться зачисления.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="weekly-diamond-pass-olmosni-qachon">Когда Weekly Diamond Pass выдаёт алмазы: сразу и в течение семи дней</h2>
      <p>Разделите алмазы из пропуска на две части:</p>
      <ul>
        <li><b>Сразу</b> — алмазы, которые приходят при покупке. Их можно сегодня потратить на скин.</li>
        <li><b>Ежедневно</b> — алмазы, которые выдаются в следующие дни. Тратить их можно только в эти дни.</li>
      </ul>
      <p>Условный пример: пропуск сразу даёт 80 алмазов, а потом 7 дней по 20 в день. Всего 80 + 7 × 20 = 220 алмазов. Эти цифры не подтверждены и нужны только для того, чтобы показать сам расчёт.</p>
      <p>Ещё два вопроса официальный источник не проясняет (проверено: 2026-12-12):</p>
      <ul>
        <li>придёт ли первая ежедневная часть в день покупки или на следующий день;</li>
        <li>начисляются ли ежедневные алмазы сами или их нужно каждый день забирать в игре вручную.</li>
      </ul>
      <p>От ответов зависит сегодняшний расчёт, поэтому перед покупкой прочитайте описание пропуска. Можно ли брать несколько пропусков подряд и как суммируются сроки, тоже не подтверждено. Не стройте на этом планы.</p>
      <p>И ещё одно: в боте GemPay Weekly Diamond Pass и Starlight продаются отдельно от обычных пакетов алмазов. Даже если вы купите пропуск, нужных на скин алмазов сегодня на балансе может не оказаться.</p>
      <h2 id="pass-va-paketning-bugungi-natijasi">Как пропуск и пакет выглядят на одном балансе сегодня?</h2>
      <p>Условная ситуация: скин стоит 250 алмазов, на балансе 100, не хватает 150. Сравним, каким будет баланс сегодня в каждом варианте. Цифры пропуска взяты из условного примера выше, пакеты — со «ступеней» на странице GemPay.</p>
      <CompareTable
        headers={["Вариант", "Добавится сегодня", "Баланс сегодня", "Для скина за 250", "Добавится в следующие дни"]}
        rows={[
          ["Пропуск, только часть «сразу»", "80", "180", "не хватает 70", "140 (7 × 20)"],
          ["Пропуск, первая ежедневная часть тоже сегодня", "100 (80 + 20)", "200", "не хватает 50", "120 (6 × 20)"],
          ["Пакет на 86 алмазов (78+8)", "86", "186", "не хватает 64", "—"],
          ["Пакет на 172 алмаза (156+16)", "172", "272", "хватает, останется 22", "—"],
          ["Пропуск + пакет на 86 алмазов", "166 (80 + 86)", "266", "хватает, останется 16", "140"],
        ]}
      />
      <p>Из этого условного примера следует три вывода:</p>
      <ul>
        <li>Если акция заканчивается сегодня, одного пропуска не хватит. Даже в лучшем случае (100 + 80 + 20 = 200) будет не хватать 50 алмазов.</li>
        <li>Пакет, который сразу закрывает нехватку в 150, решает задачу одной покупкой.</li>
        <li>Пропуск + маленький пакет тоже сработают, но это две покупки. Такой вариант оправдан, только если алмазы пропуска за следующие дни вам всё равно нужны.</li>
      </ul>
      <p>Пакет на 172 алмаза в официальных источниках игры не подтверждён. Он взят со «ступеней» на странице GemPay, а актуальный список — в боте. Цены пакета и пропуска в сумах мы здесь не приводим: они указаны в боте. Чтобы понять, какой вариант дешевле, сравните в боте обе цены.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends</a></p>
      <h2 id="aksiya-bir-necha-kun-davom">Как меняется расчёт пропуска, если акция идёт несколько дней?</h2>
      <p>Если до конца скидки осталось 3–5 дней, в расчёт входят и ежедневные части пропуска. Условный пример: баланс 100, пропуск даёт 80 алмазов сразу и по 20 в день. Когда придёт первая ежедневная часть, не подтверждено, поэтому вариантов два.</p>
      <CompareTable
        headers={["День", "Ежедневные начисления с дня покупки", "Ежедневные начисления со следующего дня"]}
        rows={[
          ["1 (день покупки)", "200", "180"],
          ["2", "220", "200"],
          ["3", "240", "220"],
          ["4", "260 — хватает на скин за 250", "240"],
          ["5", "280", "260 — хватает на скин за 250"],
        ]}
      />
      <p>В этом примере пропуск закрывает стоимость скина на 4-й или 5-й день. Если акция кончится раньше, его не хватит.</p>
      <p>Практическое правило:</p>
      <ul>
        <li>Если алмазов пропуска, накопленных к последнему дню скидки, не хватает, нужен обычный пакет.</li>
        <li>Если хватает, пропуск тоже подойдёт. Но оставлять скин на последний день акции рискованно: если какую-то ежедневную часть не забрать вовремя, всё сдвинется на день.</li>
        <li>Узнайте в описании пропуска, нужно ли забирать ежедневные алмазы вручную. Если нужно каждый день заходить в игру, один пропущенный день испортит расчёт.</li>
      </ul>
      <p>Алмазы, которые останутся после покупки скина, лежат на балансе этого аккаунта, их можно потратить на другие покупки.</p>
      <h2 id="kamomadni-yopish-uchun-qaysi-paketni">Какой пакет выбрать, чтобы закрыть нехватку?</h2>
      <p>Главное правило: берите самый маленький пакет, который не меньше нехватки. Если не хватает 150, подойдёт вариант вроде пакета на 172 алмаза, если 64 — вроде пакета на 86. Остаток пригодится для следующей покупки.</p>
      <p>«Ступени» на странице GemPay (первое число — основные алмазы, второе — бонус):</p>
      <ul>
        <li>86 (78+8)</li>
        <li>172 (156+16)</li>
        <li>257 (234+23)</li>
        <li>344 (312+32)</li>
        <li>429 (390+39)</li>
        <li>514 (468+46)</li>
        <li>706 (625+81) и выше</li>
      </ul>
      <p>Мы не утверждаем, что эти ступени совпадают с пакетами в игре. Актуальный список — в боте. При выборе учтите ещё несколько моментов:</p>
      <ul>
        <li><b>Один большой пакет или два маленьких.</b> 2 × 86 тоже дают 172 алмаза. Что дешевле, сравните по ценам в боте.</li>
        <li><b>Бонус за первую покупку.</b> Условия двойного бонуса задаёт Moonton, GemPay на них не влияет. Не закладывайте бонус в расчёт заранее: обычный пакет должен закрывать нехватку сам.</li>
        <li><b>Скин покупаете вы сами.</b> Бот отправляет только алмазы. Скин вы выбираете и покупаете в игровом магазине.</li>
      </ul>
      <p>Общий порядок покупки описан в статье <Link href="/blog/mobile-legends-olmos-sotib-olish">«Купить алмазы Mobile Legends»</Link>. Здесь мы только посчитали, сколько алмазов нужно на сегодняшний скин.</p>
      <h2 id="olmosni-bugun-qanday-toldirasiz-gempay">Как пополнить алмазы сегодня: шаги в боте GemPay</h2>
      <p>Алмазы Mobile Legends, Weekly Diamond Pass и Starlight продаются в GemPay за сумы. Пункт Mobile Legends в меню Starstg.uz тоже ведёт на эту страницу.</p>
      <Steps>
        <Step title={"Запишите нехватку"}>вычтите баланс из цены скина и запишите результат.</Step>
        <Step title={"Скопируйте User ID и Server (Zone) ID"}>нужны оба. User ID состоит из 8–9 цифр, Server ID — 4 цифры в скобках в профиле. Если не можете найти, откройте <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">инструкцию по User ID и Server ID</a>.</Step>
        <Step title={"Откройте @Gempayuz_bot"}>по <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">ссылке на бота</a> или со страницы Mobile Legends на GemPay.</Step>
        <Step title={"Выберите пакет или пропуск"}>возьмите пакет алмазов, который закрывает нехватку. Если берёте пропуск, сначала прочитайте в описании товара, сколько он даёт сразу и сколько в день.</Step>
        <Step title={"Проверьте ник"}>до оплаты бот показывает ник по ID. Если он не совпадает с вашим ником в игре, не платите и перепроверьте ID.</Step>
        <Step title={"Оплатите в сумах"}>через UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay. Payme, Paynet и Visa/Mastercard для этого товара не принимаются.</Step>
        <Step title={"Проверьте баланс и купите скин"}>после подтверждения оплаты алмазы обычно приходят примерно за минуту. Затем зайдите в игровой магазин и сами купите скин по скидке.</Step>
      </Steps>
      <p>Если играете на эмуляторе или компьютере, ID тот же. Общие правила пополнения игрового счёта — в статье <Link href="/blog/oyin-hisobini-toldirish">«Пополнение игрового счёта»</Link>.</p>
      <p><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends</a></p>
      <h2 id="bugungi-xariddan-oldin-nimalarga-etibor">На что обратить внимание перед сегодняшней покупкой?</h2>
      <p>В спешке ошибиться легко. Перед оплатой проверьте:</p>
      <ul>
        <li><b>Пароль не нужен.</b> Для алмазов просят только User ID и Server ID. Никому не сообщайте пароль, SMS-код или данные для входа в Google, Facebook и Moonton. В ваш аккаунт никто не заходит. Если кто-то просит такие данные, это мошенник.</li>
        <li><b>Advance Server — отдельный аккаунт.</b> У него другой ID, и алмазы на основной аккаунт не переходят. Такой заказ сначала уточните у <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
        <li><b>Magic Chess: Go Go — другая игра.</b> Алмазы для неё продаются отдельно: <Link href="/blog/magic-chess-gogo-olmos-sotib-olish">алмазы Magic Chess: Go Go</Link>.</li>
        <li><b>Алмазы нельзя перевести на другой аккаунт.</b> Если хотите подарить их другу, оформите пакет на его ID.</li>
        <li><b>Возврат.</b> Если заказ не выполнен, деньги полностью возвращаются в течение 3 рабочих дней. Алмазы, которые уже пришли на счёт, не возвращаются.</li>
        <li><b>Если алмазы не пришли.</b> Сначала прочитайте <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">руководство на случай, если алмазы не пришли</a>, затем напишите в @StarsPaymeeSupport и укажите номер заказа.</li>
      </ul>
      <Notice label={"Важно"}>GemPay и StarsPaymee — независимые сервисы и не заявляют о партнёрстве с Moonton. Состав пропуска, сроки акции и цену скина определяет Moonton, проверяйте их в игре.</Notice>
      <p>Если вы знаете, сколько не хватает, а скидка заканчивается сегодня, берите пакет, который закроет нехватку за один раз. Пропуск имеет смысл, только если алмазы за следующие дни вам всё равно нужны. <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends</a></p>
    </>
  );
}

const faqRu = [
  { question: "Скидка на скин заканчивается сегодня. Если я возьму пропуск, хватит ли мне алмазов сегодня?", answer: "Сегодня можно потратить только ту часть пропуска, которая пришла на баланс в день покупки, а её размер в официальном источнике не подтверждён. В условном примере к балансу 100 добавляется 80, и на скин за 250 не хватает ещё 70. Поэтому пакет, который приходит целиком, надёжнее." },
  { question: "Weekly Diamond Pass выдаёт все алмазы сразу?", answer: "Пропуск может выдавать алмазы по дням, но точное распределение официально не подтверждено (проверено: 2026-12-12). Сколько алмазов приходит сразу и сколько в день, смотрите в описании пропуска в игре или в боте." },
  { question: "Ежедневные алмазы пропуска начисляются сами или их нужно забирать каждый день?", answer: "Официально это не подтверждено (проверено: 2026-12-12). Прочитайте описание пропуска перед покупкой. Если забирать нужно вручную, пропущенный день сдвинет ваш план со скином на сутки." },
  { question: "Не хватает 150 алмазов. Какой пакет взять?", answer: "Самый маленький пакет в ступенях GemPay, который не меньше 150, — на 172 алмаза (156+16). С балансом 100 получится 272, и 22 останутся. Два пакета по 86 дают столько же. Какой вариант дешевле, сравните в боте." },
  { question: "Можно ли купить пропуск и обычный пакет одновременно?", answer: "Да, в боте это разные товары. В условном примере пропуск плюс пакет на 86 алмазов позволяют купить скин за 250 уже сегодня, но это две оплаты. Так делать стоит, только если вам нужны алмазы пропуска за следующие дни." },
  { question: "Через сколько приходят алмазы Mobile Legends?", answer: "Обычно примерно через минуту после подтверждения оплаты. Если акция вот-вот закончится, оставьте время на оплату и проверку." },
  { question: "Нужен ли пароль или код, чтобы получить алмазы?", answer: "Нет, нужны только User ID и Server (Zone) ID. Тот, кто просит пароль, SMS-код или данные для входа в Google/Facebook, — мошенник." },
  { question: "Можно ли оплатить пропуск или алмазы через Payme?", answer: "Нет. Товары Mobile Legends оплачиваются способами GemPay: UzCard, HUMO, Click, Uzum Bank или баланс бота. Payme, Paynet и Visa/Mastercard здесь не работают." },
  { question: "Что будет с алмазами, которые останутся после покупки скина?", answer: "Они останутся на балансе этого аккаунта, их можно потратить на следующую покупку. Передать их другому игроку нельзя." },
  { question: "Можно ли купить алмазы на аккаунт Advance Server?", answer: "Advance Server — отдельный аккаунт: у него другой ID, и алмазы на основной аккаунт не переходят. Такой заказ уточните у @StarsPaymeeSupport до оплаты." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Searching for “MLBB weekly pass or diamonds”? If the discount ends today, only diamonds that reach your balance today can go toward the skin. Diamonds the pass pays out on later days won’t help with today’s purchase. First, subtract your balance from the skin price. For example, if the skin costs 250 diamonds and you have 100, you need 150 more today.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#mobile-legends-weekly-pass-yoki", label: "Mobile Legends Weekly Pass or a diamond pack: which one if the discount ends today?" },
          { href: "#bugun-skinga-yana-qancha-olmos", label: "How many more diamonds do you need for the skin today?" },
          { href: "#weekly-diamond-pass-olmosni-qachon", label: "When does the Weekly Diamond Pass pay out: instantly and over seven days" },
          { href: "#pass-va-paketning-bugungi-natijasi", label: "How do the pass and a pack compare on the same balance today?" },
          { href: "#aksiya-bir-necha-kun-davom", label: "How does the pass math change if the sale runs for several days?" },
          { href: "#kamomadni-yopish-uchun-qaysi-paketni", label: "Which pack covers the shortfall?" },
          { href: "#olmosni-bugun-qanday-toldirasiz-gempay", label: "How to top up diamonds today: steps in the GemPay bot" },
          { href: "#bugungi-xariddan-oldin-nimalarga-etibor", label: "What should you check before buying today?" },
        ]}
      />
      <h2 id="mobile-legends-weekly-pass-yoki">Mobile Legends Weekly Pass or a diamond pack: which one if the discount ends today?</h2>
      <p>The difference between a pass and a regular pack is when the diamonds arrive, not how many you get. A regular pack gives you all its diamonds at once. The Weekly Diamond Pass may split them across several days, with part paid at purchase and the rest later.</p>
      <p>So today, only one question matters: how many diamonds reach your account on the day you buy? The pass’s weekly total doesn’t answer that. If the discount ends today, only diamonds already in your balance today count toward the skin.</p>
      <Notice label={"Important"}>We couldn’t confirm what the Weekly Diamond Pass contains in an official source (checked: 2026-12-12). That includes how many diamonds it gives right away and how many per day. The pass numbers in this article are examples only. Check the real breakdown in the in-game pass description or the product description in the bot.</Notice>
      <p>GemPay’s <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">guide to diamonds and packs</a> has a general comparison of the pass and Starlight. This article only covers today’s math.</p>
      <h2 id="bugun-skinga-yana-qancha-olmos">How many more diamonds do you need for the skin today?</h2>
      <p>It starts with one formula:</p>
      <p><b>shortfall = the discounted skin price shown to you − your current diamond balance</b></p>
      <p>Take both numbers from the game. For the price, use what the skin page in the in-game shop shows you, not an announcement or a post. For the balance, use the in-game diamond counter. If you work from estimates, you may end up 10 diamonds short after you’ve already paid.</p>
      <CompareTable
        headers={["Skin price (example)", "Current balance", "Short today"]}
        rows={[
          ["250", "100", "150"],
          ["250", "180", "70"],
          ["250", "230", "20"],
        ]}
      />
      <p>Every number in this table is an example. This article doesn’t list the price or sale dates for any specific skin. We couldn’t find them in an official source, and they change quickly. You can follow game news on the <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">official Mobile Legends website</a>, but always check the price and timer shown to you in the game itself.</p>
      <p>Check when the sale ends with the in-game timer and convert it to Tashkent time (UTC+5). Even if the timer shows hours left in the day, don’t wait until the last minute. Leave time for payment and delivery.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="weekly-diamond-pass-olmosni-qachon">When does the Weekly Diamond Pass pay out: instantly and over seven days</h2>
      <p>Split the pass diamonds into two parts:</p>
      <ul>
        <li><b>Instant share</b>: diamonds credited when you buy. You can spend them on the skin today.</li>
        <li><b>Daily share</b>: diamonds paid out on the following days. You can only use them on those days.</li>
      </ul>
      <p>Here’s an example. Say the pass gives 80 diamonds instantly, then 20 a day for 7 days. That’s 80 + 7 × 20 = 220 diamonds in total. These numbers aren’t confirmed. They’re only here to show how the math works.</p>
      <p>We couldn’t answer two more questions from official sources (checked: 2026-12-12):</p>
      <ul>
        <li>whether the first daily share arrives on the day you buy or the next day;</li>
        <li>whether daily diamonds arrive automatically or have to be claimed in the game each day.</li>
      </ul>
      <p>The answers change today’s math, so read the pass description before you buy. We also couldn’t confirm whether you can buy several passes in a row or how their durations would stack. Don’t build a plan around that.</p>
      <p>One more thing: in the GemPay bot, the Weekly Diamond Pass and Starlight are separate products from regular diamond packs. Buying the pass doesn’t mean the diamonds you need for the skin will be in your balance today.</p>
      <h2 id="pass-va-paketning-bugungi-natijasi">How do the pass and a pack compare on the same balance today?</h2>
      <p>Let’s use one example: the skin costs 250 diamonds, you have 100, so you’re 150 short. The table shows what your balance would be today with each option. The pass numbers come from the example above. The packs come from the tier list on the GemPay page.</p>
      <CompareTable
        headers={["Option", "Added today", "Balance today", "For a 250-diamond skin", "Added on later days"]}
        rows={[
          ["Pass, instant share only", "80", "180", "70 short", "140 (7 × 20)"],
          ["Pass, first daily share also today", "100 (80 + 20)", "200", "50 short", "120 (6 × 20)"],
          ["86-diamond pack (78+8)", "86", "186", "64 short", "—"],
          ["172-diamond pack (156+16)", "172", "272", "enough, 22 left", "—"],
          ["Pass + 86-diamond pack", "166 (80 + 86)", "266", "enough, 16 left", "140"],
        ]}
      />
      <p>The example leads to three conclusions:</p>
      <ul>
        <li>If the sale ends today, the pass alone won’t cover the shortfall. Even in the best case (100 + 80 + 20 = 200), you’re still 50 short.</li>
        <li>A pack that covers the full 150 solves it in one purchase.</li>
        <li>The pass plus a small pack also works, but that’s two purchases. It only makes sense if you’d want the pass’s later diamonds anyway.</li>
      </ul>
      <p>We couldn’t confirm the 172-diamond pack in an official game source. It comes from the tier list on the GemPay page, and the bot always has the current list. This article doesn’t give so‘m prices for the pack or the pass. You’ll see them in the bot. To find out which option is cheaper, compare the two prices there.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">See Mobile Legends diamond packs</a></p>
      <h2 id="aksiya-bir-necha-kun-davom">How does the pass math change if the sale runs for several days?</h2>
      <p>If the discount still has 3–5 days left, the pass’s daily shares count too. Example: your balance is 100, and the pass gives 80 diamonds instantly plus 20 a day. We don’t know when the first daily share arrives, so the table shows both cases.</p>
      <CompareTable
        headers={["Day", "Daily share starts on purchase day", "Daily share starts the next day"]}
        rows={[
          ["1 (purchase day)", "200", "180"],
          ["2", "220", "200"],
          ["3", "240", "220"],
          ["4", "260 — enough for a 250-diamond skin", "240"],
          ["5", "280", "260 — enough for a 250-diamond skin"],
        ]}
      />
      <p>So in this example, the pass covers the skin on day 4 or day 5. If the sale ends before then, the pass won’t be enough.</p>
      <p>A practical rule:</p>
      <ul>
        <li>If the pass diamonds you’ll have by the last day of the discount don’t cover the shortfall, you need a regular pack.</li>
        <li>If they do, the pass is an option. But waiting until the last day of the sale is risky. If one daily share isn’t collected on time, your plan slips by a day.</li>
        <li>Check the pass description to see whether daily diamonds have to be claimed by hand. If you have to log in every day, one missed day throws off the math.</li>
      </ul>
      <p>Any diamonds left over after you buy the skin stay in that account’s balance. You can spend them on something else.</p>
      <h2 id="kamomadni-yopish-uchun-qaysi-paketni">Which pack covers the shortfall?</h2>
      <p>The rule is simple: pick the smallest pack that’s at least as big as your shortfall. If you’re 150 short, something like the 172-diamond pack fits. If you’re 64 short, the 86-diamond pack works. Extra diamonds carry over to your next purchase.</p>
      <p>The tier list on the GemPay page (the first number is the base diamonds, the second is the bonus):</p>
      <ul>
        <li>86 (78+8)</li>
        <li>172 (156+16)</li>
        <li>257 (234+23)</li>
        <li>344 (312+32)</li>
        <li>429 (390+39)</li>
        <li>514 (468+46)</li>
        <li>706 (625+81) and higher</li>
      </ul>
      <p>This list may not match the in-game packs exactly, and the bot shows the current list. A few more things to keep in mind when choosing:</p>
      <ul>
        <li><b>One big pack or two small ones.</b> Two 86-diamond packs also add up to 172. Compare the bot prices to see which is cheaper.</li>
        <li><b>First-purchase bonus.</b> Moonton sets the terms for the double-diamond bonus, and GemPay has no control over them. Don’t count on the bonus. The pack itself should cover your shortfall.</li>
        <li><b>You buy the skin yourself.</b> The bot only sends diamonds. You pick and buy the skin in the in-game shop.</li>
      </ul>
      <p>For the general buying process, see <Link href="/blog/oyin-hisobini-toldirish#mlbb_global">the Mobile Legends ID and server guide</Link>. This article only works out how many diamonds you need for today’s skin.</p>
      <h2 id="olmosni-bugun-qanday-toldirasiz-gempay">How to top up diamonds today: steps in the GemPay bot</h2>
      <p>GemPay sells Mobile Legends diamonds, the Weekly Diamond Pass and Starlight in so‘m. The “Mobile Legends Olmos” link in the Starstg.uz menu opens the same page.</p>
      <Steps>
        <Step title={"Write down your shortfall"}>subtract your balance from the skin price and note the result.</Step>
        <Step title={"Copy your User ID and Server (Zone) ID"}>you need both. The User ID has 8–9 digits. The Server ID is the 4-digit number in brackets on your profile. If you can’t find them, open the <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">User ID and Server ID guide</a>.</Step>
        <Step title={"Open @Gempayuz_bot"}>use the <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">bot link</a> or GemPay’s Mobile Legends page.</Step>
        <Step title={"Choose a pack or the pass"}>pick a diamond pack that covers your shortfall. If you’re buying the pass, read the product description first to see the instant share and the daily share.</Step>
        <Step title={"Check the nickname"}>before you pay, the bot shows the nickname linked to your ID. If it doesn’t match your in-game name, don’t pay. Check your IDs again.</Step>
        <Step title={"Pay in so‘m"}>use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Payme, Paynet and Visa/Mastercard aren’t accepted for this product.</Step>
        <Step title={"Check your balance and buy the skin"}>once payment is confirmed, diamonds usually arrive in about 1 minute. Then open the in-game shop and buy the discounted skin yourself.</Step>
      </Steps>
      <p>Your ID is the same if you play on an emulator or a computer. General rules for topping up game accounts are in <Link href="/blog/oyin-hisobini-toldirish">Topping up your game account</Link>.</p>
      <p><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">See Mobile Legends diamond packs</a></p>
      <h2 id="bugungi-xariddan-oldin-nimalarga-etibor">What should you check before buying today?</h2>
      <p>Rushed purchases lead to mistakes. Check these before you pay:</p>
      <ul>
        <li><b>No password needed.</b> Diamonds only require your User ID and Server ID. Never give anyone your password, an SMS code, or login details for your Google, Facebook or Moonton account. Nobody logs into your account. Anyone who asks for this is a scammer.</li>
        <li><b>Advance Server is a separate account.</b> It has a different ID, and diamonds don’t carry over to your main account. Ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before ordering for it.</li>
        <li><b>Magic Chess: Go Go is a different game.</b> Its diamonds are sold separately: <Link href="/blog/oyin-hisobini-toldirish#magic_chess_gogo">Magic Chess ID and currency</Link>.</li>
        <li><b>Diamonds can’t be moved to another account.</b> To give diamonds to a friend, buy the pack on their ID.</li>
        <li><b>Refund rule.</b> If an order isn’t completed, you get a full refund within 3 business days. Diamonds that have reached your account can’t be refunded.</li>
        <li><b>If your diamonds don’t arrive.</b> First read the <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">guide on what to do when diamonds don’t arrive</a>. Then message @StarsPaymeeSupport with your order number.</li>
      </ul>
      <Notice label={"Important"}>GemPay and StarsPaymee are independent services and don’t claim any partnership with Moonton. Moonton sets what the pass contains, when sales end and what skins cost, so check these in the game.</Notice>
      <p>If you know your shortfall and the discount ends today, choose a pack that covers it in one go. Buy the pass only if you’d want its diamonds on later days anyway. <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">See Mobile Legends diamond packs</a></p>
    </>
  );
}

const faqEn = [
  { question: "The skin discount ends today. If I buy the pass, can I use enough diamonds today?", answer: "Today you can only use the part of the pass credited on the day you buy, and no official source confirms how big that part is. In our example, adding 80 to a balance of 100 leaves you 70 short of a 250-diamond skin. A pack that pays out all at once is the safer choice." },
  { question: "Does the Weekly Diamond Pass give all its diamonds at once?", answer: "The pass may spread diamonds over several days, but no official source confirms the exact split (checked: 2026-12-12). The pass description in the game or the bot shows how many you get right away and how many each day." },
  { question: "Do the pass’s daily diamonds arrive automatically, or do I have to claim them every day?", answer: "No official source confirms this (checked: 2026-12-12). Read the pass description before you buy. If you have to claim them by hand, a missed day pushes your skin back by a day." },
  { question: "If I’m 150 diamonds short, which pack is enough?", answer: "On the GemPay tier list, the smallest pack with at least 150 is the 172-diamond pack (156+16). With a balance of 100, that brings you to 272, with 22 left over. Two 86-diamond packs add up to the same amount, so compare their prices in the bot." },
  { question: "Can I buy the pass and a regular pack at the same time?", answer: "Yes, they’re separate products in the bot. In our example, the pass plus an 86-diamond pack is enough for a 250-diamond skin today, but you pay twice. That only makes sense if you want the pass diamonds that come on later days." },
  { question: "How long do Mobile Legends diamonds take to arrive?", answer: "Once payment is confirmed, they usually arrive in about a minute. If the sale is about to end, leave enough time to pay and check your balance." },
  { question: "Will I be asked for a password or code to get diamonds?", answer: "No, you only need your User ID and Server (Zone) ID. Anyone asking for your password, an SMS code or your Google or Facebook login details is a scammer." },
  { question: "Can I pay for the pass or diamonds with Payme?", answer: "No. You pay for Mobile Legends products through GemPay with UzCard, HUMO, Click, Uzum Bank or your bot balance. Payme, Paynet and Visa/Mastercard aren’t accepted." },
  { question: "What happens to leftover diamonds after I buy the skin?", answer: "They stay in that account’s diamond balance for your next purchase. You can’t send them to another player." },
  { question: "Can I buy diamonds for an Advance Server account?", answer: "Advance Server counts as a separate account. It has a different ID, and its diamonds don’t carry over to your main account. Check with @StarsPaymeeSupport before you pay for an order like this." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  keywords: ["mlbb weekly pass yoki almaz","haftalik olmos mlbb","mlbb wdp foydalimi","Mobile Legends Weekly Diamond Pass","Mobile Legends olmos paketi","skin uchun olmos yetishmayapti","Mobile Legends olmos so‘mda","weekly pass mlbb qancha olmos","недельный пропуск алмазов mlbb","mlbb weekly pass или алмазы","алмазы Mobile Legends купить Узбекистан"],
  howToSteps: [
    { name: "Kamomadni yozib oling", text: "skin narxidan balansni ayiring va natijani yozib qo‘ying." },
    { name: "User ID va Server (Zone) ID’ni ko‘chiring", text: "ikkalasi ham kerak. User ID 8–9 raqamli, Server ID esa profilda qavs ichida turgan 4 raqam. Topa olmasangiz, User ID va Server ID qo‘llanmasini oching." },
    { name: "@Gempayuz_bot’ni oching", text: "bot havolasi yoki GemPay’ning Mobile Legends sahifasi orqali." },
    { name: "Paketni yoki passni tanlang", text: "kamomadni yopadigan olmos paketini oling. Pass olayotgan bo‘lsangiz, avval mahsulot tavsifida darhol ulush va kunlik ulushni o‘qing." },
    { name: "Nikni tekshiring", text: "bot to‘lovdan oldin ID bo‘yicha nikni ko‘rsatadi. U o‘yindagi nikingizga mos kelmasa, to‘lamang va ID’larni qayta tekshiring." },
    { name: "So‘mda to‘lang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Bu mahsulot uchun Payme, Paynet va Visa/Mastercard qabul qilinmaydi." },
    { name: "Balansni tekshirib, skinni oling", text: "to‘lov tasdiqlangach, olmos odatda taxminan 1 daqiqada tushadi. Keyin o‘yin do‘koniga kirib, chegirmadagi skinni o‘zingiz sotib oling." },
  ],
  locales: {
    uz: {
      title: "Mobile Legends Weekly Pass yoki olmos: bugungi skin uchun qaysi biri?",
      excerpt: "Chegirma bugun tugasa, skinga faqat bugun balansga tushgan olmos yaraydi: pass bir qismini keyingi kunlarda beradi, paket esa birdaniga. Maqolada bitta balans jadvali va GemPay botida qadamlar.",
      metaTitle: "Mobile Legends Weekly Pass yoki olmos",
      metaDescription: "Chegirma bugun tugasa, skinga faqat bugun balansga tushgan olmos yaraydi: pass bir qismini keyingi kunlarda beradi, paket esa birdaniga.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Weekly Diamond Pass или алмазы Mobile Legends: что взять для скина сегодня?",
      excerpt: "Если скидка заканчивается сегодня, для скина годятся только алмазы, уже поступившие на баланс: пропуск часть выдаёт позже, пакет — сразу. В статье — таблица баланса и шаги в боте GemPay.",
      metaTitle: "Weekly Diamond Pass или алмазы Mobile Legends",
      metaDescription: "Если скидка заканчивается сегодня, для скина годятся только алмазы, уже поступившие на баланс: пропуск часть выдаёт позже, пакет — сразу.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Mobile Legends Weekly Pass or Diamonds: Which Gets You Today’s Skin?",
      excerpt: "If a skin discount ends today, only diamonds in your balance today count. The pass pays part of its diamonds later, and a pack pays all at once. Includes a balance table and GemPay bot steps.",
      metaTitle: "Mobile Legends Weekly Pass or Diamonds",
      metaDescription: "If a skin discount ends today, only diamonds in your balance today count. The pass pays part of its diamonds later, and a pack pays all at once.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
