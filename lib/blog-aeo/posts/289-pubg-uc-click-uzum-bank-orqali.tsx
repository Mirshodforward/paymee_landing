import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "pubg-uc-click-uzum-bank-orqali";

/**
 * PUBG UC Click orqali qanday olinadi? 5 qadam
 *
 * Avtoblogyoz yasagan maqola (2026-12-22): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi HUMO kartasi egasi «pubg uc click orqali» deb qidirib, Click yoki Uzum Bank orqali UC uchun to‘lash, yakuniy summani tekshirish va chekni saqlash tartibini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-22):
 *   https://click.uz/uz/faq
 *   https://click.uz/uz/service-my-receipts
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>PUBG UC Click orqali xarid qilinganda HUMO kartangizdan qancha pul ketishini to‘lovni tasdiqlashdan oldin Click’da tekshiring. GemPay botidagi paket narxini ilovada ko‘rsatilgan summa bilan solishtiring. Komissiya haqida ogohlantirish chiqsa, uni ham hisobga oling. Jami qancha to‘lashingiz aniq bo‘lgach, xaridni tasdiqlang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#pubg-uc-click-orqali-olinayotganda", label: "PUBG UC Click orqali olinayotganda summani qayerda tekshirish kerak?" },
          { href: "#humo-bilan-uc-olish-uchun", label: "HUMO bilan UC olish uchun qaysi usullar mavjud?" },
          { href: "#gempay-botida-uc-uchun-tolashning", label: "GemPay botida UC uchun to‘lashning 5 qadami" },
          { href: "#click-komissiya-oladimi-va-kartada", label: "Click komissiya oladimi va kartada qancha pul kerak?" },
          { href: "#uzum-bank-orqali-tolashda-nimalarga", label: "Uzum Bank orqali to‘lashda nimalarga qarash kerak?" },
          { href: "#botdagi-narx-va-ilovadagi-summa", label: "Botdagi narx va ilovadagi summa farq qilsa" },
          { href: "#click-yoki-uzum-bankda-uc", label: "Click yoki Uzum Bank’da UC xaridi chekini qanday saqlash mumkin?" },
          { href: "#pul-yechildi-lekin-uc-tushmadi", label: "Pul yechildi, lekin UC tushmadi — yana to‘lash kerakmi?" },
        ]}
      />
      <h2 id="pubg-uc-click-orqali-olinayotganda">PUBG UC Click orqali olinayotganda summani qayerda tekshirish kerak?</h2>
      <p>Avval GemPay botida tanlagan UC paketingizning so‘mdagi narxiga qarang. Bot ko‘rsatgan summa shu buyurtma uchun to‘lov summasidir. Click’ga o‘tgach, tasdiqlashdan oldin ilovada ko‘rsatilgan summani botdagi narx bilan taqqoslang.</p>
      <p>Masalan, sizga 325 UC kerak. Botda shu paketni tanlab, narxini yozib oling. Bir nechta paketni ko‘rib chiqqan bo‘lsangiz, aynan 325 UC yonida ko‘rsatilgan summani saqlang. Keyin Click’da to‘lovga o‘ting.</p>
      <p>Tasdiqlashdan oldin quyidagilarni tekshiring.</p>
      <ul>
        <li>Pul yechiladigan HUMO kartasi to‘g‘ri tanlanganmi?</li>
        <li>To‘lov summasi botdagi 325 UC narxiga mos keladimi?</li>
        <li>Komissiya haqida ogohlantirish bormi?</li>
        <li>Kartadagi mablag‘ jami xarajatga yetadimi?</li>
      </ul>
      <p>Click’da aynan PUBG Mobile UC xaridi uchun yakuniy summa qaysi maydonda chiqishi tasdiqlanmagan. Agar kartadan qancha pul yechilishini tushunmasangiz, to‘lovni tasdiqlamay turing.</p>
      <p><b>UC paketining amaldagi narxi botda ko‘rsatiladi.</b> Oldingi xarid cheki yoki do‘stingiz shu paket uchun to‘lagan summa bugungi buyurtma narxidan farq qilishi mumkin.</p>
      <h2 id="humo-bilan-uc-olish-uchun">HUMO bilan UC olish uchun qaysi usullar mavjud?</h2>
      <p>Starstg.uz saytidagi «PUBG Mobile UC» menyusi GemPay sahifasini ochadi. Buyurtmani GemPay botida rasmiylashtirasiz va so‘mda to‘laysiz.</p>
      <p>HUMO kartangiz Click yoki Uzum Bank’ga ulangan bo‘lsa, xarid vaqtida tegishli ilovani tanlashingiz mumkin. To‘lovga o‘tgach, aynan shu kartadan foydalanish imkoni borligini tekshiring. GemPay’da HUMO orqali to‘lash usuli ham mavjud.</p>
      <CompareTable
        headers={["To‘lov usuli", "Tasdiqlashdan oldin tekshiriladigan ma’lumot"]}
        rows={[
          ["HUMO", "Tanlangan karta va buyurtma summasi"],
          ["UzCard", "Karta va paketning so‘mdagi narxi"],
          ["Click", "Karta, to‘lov summasi va komissiya haqidagi ogohlantirish"],
          ["Uzum Bank", "Mavjud kartalar, to‘lov summasi va ko‘rsatilgan qo‘shimcha xarajatlar"],
          ["GemPay bot balansi", "Balansdagi mablag‘ paket narxiga yetishi"],
        ]}
      />
      <p>GemPay’da PUBG Mobile UC uchun <b>Payme, Paynet va Visa/Mastercard orqali to‘lov qabul qilinmaydi</b>. Telegram Stars bilan UC uchun to‘lash imkoniyati ham tasdiqlanmagan.</p>
      <h3>HUMO kartasi Click’da ko‘rinmasa</h3>
      <p>Kartangizga SMS-xabarnoma xizmati ulanganini aniqlang. <a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">Click yordam sahifasiga</a> ko‘ra, HUMO kartalari uchun SMS-xabarnoma kartaga xizmat ko‘rsatuvchi bank orqali ulanadi.</p>
      <p>SMS-xabarnoma faol bo‘lsa ham karta tanlovda chiqmasa, buning sababini bankdan aniqlashtiring. SMS-xabarnoma ulanishi aynan UC xaridida karta tanlovda paydo bo‘lishini kafolatlamaydi.</p>
      <p>Agar ilovada boshqa kartangiz ko‘rinsa, to‘lovni tasdiqlashdan avval pulni o‘sha kartadan sarflashga tayyor ekaningizni tekshiring.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="gempay-botida-uc-uchun-tolashning">GemPay botida UC uchun to‘lashning 5 qadami</h2>
      <p>Xariddan oldin PUBG Mobile profilingizdagi Player ID’ni tayyorlang. GemPay orqali UC global versiyadagi akkauntlarga yuboriladi. PUBG Mobile KR va BGMI hisoblari qo‘llab-quvvatlanmaydi.</p>
      <Steps>
        <Step title={"Paketni tanlang"}><a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">GemPay botida</a> PUBG Mobile uchun 10–11 raqamli Player ID’ni kiriting. Server uchun alohida maydon yo‘q. Bot ko‘rsatgan nikni o‘yindagi profilingiz bilan solishtiring. Kerakli UC paketini tanlab, narxini yozib oling.</Step>
        <Step title={"To‘lov usulini tanlang"}>Click yoki Uzum Bank orqali to‘lashni tanlab, to‘lov oynasiga o‘ting. HUMO kartangiz ilovaga ulangan bo‘lsa, undan foydalanish mumkinligini tekshiring.</Step>
        <Step title={"Summalarni solishtiring"}>ilovadagi summani botda tanlangan paket narxi bilan taqqoslang. Qo‘shimcha xarajat ko‘rsatilsa, uning jami summaga qanday ta’sir qilishini aniqlang.</Step>
        <Step title={"To‘lovni tasdiqlang"}>oluvchi akkaunt, paket miqdori, tanlangan karta va jami summa to‘g‘ri bo‘lsa, to‘lovni yakunlang. Tushunarsiz farq bo‘lsa, avval sababini aniqlang.</Step>
        <Step title={"Chekni saqlang"}>operatsiya muvaffaqiyatli yakunlanganini tekshiring. Elektron kvitansiya mavjud bo‘lsa, uni yuklab oling. GemPay’dagi buyurtma raqamini ham yozib qo‘ying.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">PUBG Mobile UC paketlari va narxlarini ko‘rish</a></p>
      <h3>Do‘stingizga UC olib berayotgan bo‘lsangiz</h3>
      <p>Buyurtmada do‘stingizning Player ID’sini kiriting. Bot ko‘rsatgan nikni to‘lovdan oldin do‘stingiz bilan tasdiqlang. Pul sizning HUMO kartangizdan yechiladi, UC esa buyurtmada ko‘rsatilgan o‘yin akkauntiga tushadi.</p>
      <p>O‘z akkauntingizga UC olib, keyin uni do‘stingizning balansiga o‘tkaza olmaysiz. Shu sababli oluvchini paket tanlash vaqtidayoq aniqlab olgan ma’qul.</p>
      <h2 id="click-komissiya-oladimi-va-kartada">Click komissiya oladimi va kartada qancha pul kerak?</h2>
      <p><a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">Click’ning savol-javob sahifasida</a> xarid yoki xizmat uchun komissiya olinsa, mijoz to‘lov jarayonida ogohlantirilishi aytilgan. Bu ma’lumot 2026-yil 22-dekabrda tekshirilgan.</p>
      <p>Aynan PUBG Mobile UC xaridi uchun Click komissiyasining miqdori tasdiqlanmagan. Ushbu xarid komissiyasiz amalga oshirilishi haqida ham tasdiqlangan ma’lumot yo‘q.</p>
      <p>Kartangizda paket narxiga teng mablag‘ bo‘lsa, to‘lovni tasdiqlashdan oldin qo‘shimcha xarajat bor-yo‘qligiga qarang. Komissiya paket narxiga qo‘shiladigan bo‘lsa, kartadagi pul yetmasligi mumkin.</p>
      <h3>325 UC uchun jami xarajatni hisoblash</h3>
      <p>Shartli misolda 325 UC paketining botdagi narxini <b>A</b>, to‘lov vaqtida alohida ko‘rsatilgan komissiyani <b>B</b> deb olaylik. Bu harflar o‘rniga xarid paytida ko‘rgan summalaringizni qo‘yasiz.</p>
      <CompareTable
        headers={["To‘lov vaqtida ko‘rgan ma’lumotingiz", "Jami xarajatni aniqlash"]}
        rows={[
          ["Paket narxi A, ustiga komissiya B qo‘shiladi", "A + B"],
          ["Komissiya ko‘rsatilgan jami summaga kiritilgan", "Jami summani oling, B ni qayta qo‘shmang"],
          ["Bot va ilovadagi summa teng, qo‘shimcha xarajat ko‘rsatilmagan", "Tasdiqlash uchun chiqarilgan summaga qarang"],
          ["Ilovadagi summa kattaroq, farq izohlanmagan", "Sababini aniqlamaguncha to‘lamang"],
        ]}
      />
      <p>Hisoblashda eng ko‘p chalkashlik komissiyani ikki marta qo‘shib yuborganda yuzaga keladi. Masalan, ilovada jami summa va uning tarkibidagi komissiya alohida ko‘rsatilgan bo‘lsa, komissiyani jami summaga yana qo‘shish ortiqcha hisobga olib keladi.</p>
      <h2 id="uzum-bank-orqali-tolashda-nimalarga">Uzum Bank orqali to‘lashda nimalarga qarash kerak?</h2>
      <p>GemPay’da PUBG Mobile UC uchun Uzum Bank orqali ham to‘lash mumkin. Buyurtmani botda tayyorlab, to‘lov usullari orasidan Uzum Bank’ni tanlang.</p>
      <p>HUMO kartangiz Uzum Bank’ga ulangan bo‘lsa, aynan shu xarid uchun undan foydalanish mumkinligini to‘lov vaqtida tekshiring. Ushbu imkoniyat barcha HUMO kartalari uchun tasdiqlanmagan.</p>
      <ul>
        <li>Mavjud kartalar orasidan foydalanmoqchi bo‘lgan kartangizni toping.</li>
        <li>Bir nechta karta chiqsa, qaysi biridan pul yechilishini tekshiring.</li>
        <li>Ilovadagi summani GemPay botida tanlagan paketingiz narxi bilan solishtiring.</li>
        <li>Qo‘shimcha xarajat ko‘rsatilgan bo‘lsa, jami to‘lovni aniqlang.</li>
        <li>Xarid yakunlangach, mavjud to‘lov tasdig‘ini saqlang.</li>
      </ul>
      <p>Uzum Bank’da PUBG UC xaridi uchun komissiya miqdori va elektron chekni yuklab olishning aniq tartibi tasdiqlanmagan. Click’ning komissiya haqida ogohlantirish qoidasini Uzum Bank’ga ham tatbiq etib bo‘lmaydi.</p>
      <p>Kerakli HUMO kartasi tanlovda chiqmasa, avval to‘lov amalga oshmaganiga ishonch hosil qiling. Shundan keyin botdagi boshqa mavjud usulni tanlashingiz mumkin.</p>
      <h2 id="botdagi-narx-va-ilovadagi-summa">Botdagi narx va ilovadagi summa farq qilsa</h2>
      <p>Avval GemPay botiga qaytib, buyurtmadagi paketni tekshiring. Bir nechta variantni solishtirgan bo‘lsangiz, boshqa paketning narxini yozib olgan bo‘lishingiz mumkin.</p>
      <p>Masalan, 325 UC paketida 300 ta asosiy va 25 ta bonus UC bor. 660 UC paketida esa 600 ta asosiy va 60 ta bonus UC mavjud.</p>
      <ul>
        <li>300 + 25 = 325 UC.</li>
        <li>600 + 60 = 660 UC.</li>
      </ul>
      <p>Bu hisob o‘yin balansiga qancha UC qo‘shilishini ko‘rsatadi. Paketdagi bonus bilan to‘lov ilovasidagi komissiyani alohida hisoblang. Bonus UC hisobida, kartadan yechiladigan pul esa so‘mda ko‘rsatiladi.</p>
      <CompareTable
        headers={["Vaziyat", "Nima qilish kerak?"]}
        rows={[
          ["Bot va ilovadagi summa mos", "Karta va oluvchini tekshirib, davom eting"],
          ["Click komissiya haqida ogohlantirdi", "Komissiya jami summaga kiritilganini aniqlang"],
          ["325 UC tanlamoqchi edingiz, buyurtmada 660 UC turibdi", "To‘lovni tasdiqlamay, kerakli paketni tanlang"],
          ["Paket to‘g‘ri, summa farqiga izoh yo‘q", "Buyurtma ma’lumotlarini saqlab, yordamga murojaat qiling"],
          ["Botdagi nik o‘yin profilingizga mos kelmadi", "Player ID’ni qayta solishtiring"],
        ]}
      />
      <p>Jami xarajatni tushunmagan holatda kichikroq paket tanlash ham muammoni hal qilmasligi mumkin. Avval farq qayerdan kelayotganini aniqlang. GemPay shartlariga ko‘ra, akkauntga tushgan UC qaytarilmaydi.</p>
      <h2 id="click-yoki-uzum-bankda-uc">Click yoki Uzum Bank’da UC xaridi chekini qanday saqlash mumkin?</h2>
      <p>Click elektron kvitansiyani yuklab olish imkoniyatini taqdim etadi. Bu haqda <a href={"https://click.uz/uz/service-my-receipts"} target="_blank" rel="noopener noreferrer">Click’ning «Kvitantsiyalarim» xizmati sahifasida</a> ma’lumot berilgan. Ma’lumot 2026-yil 22-dekabrda tekshirilgan.</p>
      <p>Aynan UC xaridingiz uchun kvitansiyani yuklab olish imkoni bo‘lsa, faylni saqlang. Keyin uni ochib, sana va summa siz amalga oshirgan to‘lovga mos kelishini tekshiring.</p>
      <p>Uzum Bank orqali to‘lagan bo‘lsangiz, ilovada operatsiya tasdig‘ini saqlash imkoniyatini tekshiring. Chekni yuklab olish imkoni topilmasa, bajarilgan to‘lov haqidagi mavjud ma’lumotlarni yozib qo‘ying.</p>
      <h3>Chek bilan birga saqlash foydali bo‘lgan ma’lumotlar</h3>
      <ul>
        <li>GemPay botidagi buyurtma raqami.</li>
        <li>Oluvchining Player ID’si va o‘yindagi niki.</li>
        <li>Xarid qilingan UC miqdori.</li>
        <li>To‘lov sanasi va vaqti.</li>
        <li>So‘mda to‘langan jami summa.</li>
        <li>Foydalanilgan to‘lov usuli.</li>
      </ul>
      <p>Masalan, bir kunda o‘zingizga va do‘stingizga 325 UC dan olgan bo‘lsangiz, ikkala chekdagi summa bir xil chiqishi mumkin. Har bir chek yoniga tegishli buyurtma raqami va oluvchining nikini yozib qo‘ysangiz, keyinchalik qaysi to‘lov kimga tegishli ekanini topish osonlashadi.</p>
      <p>Chekni yordam xizmatiga yuborishdan oldin undagi ortiqcha shaxsiy ma’lumotlarni yashiring. Karta paroli yoki SMS orqali kelgan tasdiqlash kodini hech kimga yubormang.</p>
      <h2 id="pul-yechildi-lekin-uc-tushmadi">Pul yechildi, lekin UC tushmadi — yana to‘lash kerakmi?</h2>
      <p><b>Avval birinchi buyurtma holatini tekshiring.</b> Kartadan pul yechilgan bo‘lsa, takroriy to‘lov qo‘shimcha xarajatga olib kelishi mumkin.</p>
      <p>GemPay ma’lumotiga ko‘ra, PUBG Mobile UC odatda taxminan 2 daqiqada o‘yin balansiga tushadi. Bu taxminiy muddat. Balans darhol o‘zgarmasa, quyidagi tartibda tekshiring.</p>
      <Steps>
        <Step title={"Operatsiyani tekshiring"}>Click yoki Uzum Bank’da to‘lov muvaffaqiyatli yakunlanganini aniqlang.</Step>
        <Step title={"Buyurtmani toping"}>botdagi buyurtma raqami, paket miqdori va narxini saqlangan to‘lov ma’lumotlari bilan solishtiring.</Step>
        <Step title={"Oluvchini tekshiring"}>buyurtmadagi Player ID va nikni o‘yin profilingiz bilan taqqoslang.</Step>
        <Step title={"Balansni ko‘ring"}>PUBG Mobile’da UC yuborilgan akkaunt ochilganiga ishonch hosil qiling.</Step>
        <Step title={"Yordamga yozing"}>muammo saqlansa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> manziliga buyurtma raqamini yuboring. Mavjud chekni ham tayyorlang.</Step>
      </Steps>
      <p>Murojaatni quyidagi namuna asosida yozishingiz mumkin.</p>
      <Notice label={"Muhim"}>Assalomu alaykum. PUBG Mobile uchun 325 UC buyurtma qildim. Click orqali HUMO kartamdan pul yechildi, lekin UC balansim o‘zgarmadi. Buyurtma raqamim — … . To‘lov vaqti — … . To‘langan summa — … . Chekni ilova qildim. Buyurtma holatini tekshirib bera olasizmi?</Notice>
      <p>GemPay shartlariga ko‘ra, buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan UC qaytarilmaydi. Yetkazish va qaytarish muddatlari GemPay ma’lumotlari asosida berilgan (tekshirilgan: 2026-12-22).</p>
      <p>UC xaridi uchun o‘yin akkauntingiz paroli, SMS kodi, ikki bosqichli himoya kodi yoki Google, Apple va Facebook akkauntlariga kirish ma’lumotlarini hech kimga bermang.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://click.uz/uz/faq", label: "Click SuperApp | Официальный сайт" },
          { href: "https://click.uz/uz/service-my-receipts", label: "Click SuperApp | «Kvitantsiyalarim» xizmati" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Humo kartam bor. Click’da qancha pul ketishini qayerda tekshiraman?", answer: "Click’da to‘lovni tasdiqlashdan avval ko‘rsatilgan summaga qarang. Uni GemPay botidagi paket narxi bilan taqqoslang. Komissiya haqida ogohlantirish bo‘lsa, kartadan yechiladigan jami summani aniqlang." },
  { question: "PUBG UC uchun Click orqali to‘lasam, komissiya olinadimi?", answer: "Click komissiya olinadigan xarid haqida to‘lov jarayonida ogohlantiradi. Aynan PUBG Mobile UC uchun komissiya miqdori ham, komissiyasiz to‘lash imkoniyati ham tasdiqlanmagan." },
  { question: "HUMO kartam Click’da ko‘rinmasa, SMS-xabarnomani qayerdan ulayman?", answer: "HUMO kartangizga xizmat ko‘rsatuvchi bankka murojaat qiling. Click ma’lumotiga ko‘ra, bunday kartalar uchun SMS-xabarnoma bank orqali ulanadi." },
  { question: "Uzum Bank’ga ulangan HUMO kartam bilan UC olsam bo‘ladimi?", answer: "GemPay’da Uzum Bank orqali to‘lash mumkin. To‘lovga o‘tgach, ilova aynan shu xarid uchun HUMO kartangizni tanlashga imkon berishini tekshiring." },
  { question: "325 UC paketidagi 25 bonus uchun alohida pul yechiladimi?", answer: "25 bonus UC paket tarkibiga kiradi. Botda 300 ta asosiy va 25 ta bonus UCdan iborat paket uchun bitta narxni tekshirasiz. To‘lov ilovasidagi ehtimoliy komissiya alohida xarajat hisoblanadi." },
  { question: "GemPay’da PUBG UC uchun Payme yoki Paynet orqali to‘lash mumkinmi?", answer: "Yo‘q. PUBG Mobile UC uchun UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalanish mumkin. Visa va Mastercard ham qabul qilinmaydi." },
  { question: "Click’da UC xaridining elektron cheki chiqmasa nima saqlab qo‘yaman?", answer: "Bajarilgan operatsiya haqidagi mavjud ma’lumotlarni, to‘lov vaqti va summasini saqlang. GemPay buyurtma raqami hamda oluvchining Player ID’sini yozib qo‘ying." },
  { question: "To‘lovdan keyin bot oynasini yopib yubordim. Yordamga nima yuboraman?", answer: "GemPay botini qayta ochib, buyurtma raqamini topishga harakat qiling. Yordamga yozish uchun paket miqdori, Player ID, to‘lov vaqti, summa va mavjud chekni tayyorlang." },
  { question: "Pul kartadan yechildi, UC kelmadi. Ikkinchi marta to‘lasam bo‘ladimi?", answer: "Birinchi buyurtma holati aniqlanmaguncha qayta to‘lamang. To‘lov tasdig‘i va oluvchi akkauntni tekshiring. Muammo davom etsa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "Do‘stimning PUBG akkauntiga o‘z HUMO kartamdan UC olib bera olamanmi?", answer: "Ha, do‘stingizning global PUBG Mobile akkauntiga tegishli 10–11 raqamli Player ID’ni kiriting. Bot ko‘rsatgan nikni do‘stingiz bilan tasdiqlab, paketni bevosita uning akkauntiga buyurtma qiling." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>При покупке UC для PUBG Mobile через Click проверьте, сколько денег спишется с карты HUMO, прежде чем подтвердить платёж. Сравните цену пакета в боте GemPay с суммой в приложении. Если появится предупреждение о комиссии, учтите её при расчёте итоговой стоимости покупки.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#pubg-uc-click-orqali-olinayotganda", label: "Где проверить сумму при покупке PUBG UC через Click?" },
          { href: "#humo-bilan-uc-olish-uchun", label: "Как можно оплатить UC с карты HUMO?" },
          { href: "#gempay-botida-uc-uchun-tolashning", label: "Как оплатить UC в боте GemPay за 5 шагов" },
          { href: "#click-komissiya-oladimi-va-kartada", label: "Есть ли комиссия в Click и сколько денег нужно на карте?" },
          { href: "#uzum-bank-orqali-tolashda-nimalarga", label: "Что проверить при оплате через Uzum Bank?" },
          { href: "#botdagi-narx-va-ilovadagi-summa", label: "Что делать, если цена в боте и сумма в приложении отличаются?" },
          { href: "#click-yoki-uzum-bankda-uc", label: "Как сохранить чек за покупку UC в Click или Uzum Bank?" },
          { href: "#pul-yechildi-lekin-uc-tushmadi", label: "Деньги списались, а UC не пришли — платить ещё раз?" },
        ]}
      />
      <h2 id="pubg-uc-click-orqali-olinayotganda">Где проверить сумму при покупке PUBG UC через Click?</h2>
      <p>Сначала посмотрите, сколько стоит выбранный пакет UC в сумах в боте GemPay. Это сумма вашего заказа. Когда перейдёте в Click, сравните её с суммой, которую приложение предлагает подтвердить.</p>
      <p>Допустим, вам нужно 325 UC. Выберите этот пакет в боте и запишите его стоимость. Если вы рассматривали несколько вариантов пополнения, убедитесь, что сохранили цену именно за 325 UC. Затем переходите к оплате через Click.</p>
      <p>Перед подтверждением платежа проверьте несколько деталей.</p>
      <ul>
        <li>Выбрана ли нужная карта HUMO?</li>
        <li>Совпадает ли сумма платежа с ценой 325 UC в боте?</li>
        <li>Есть ли предупреждение о комиссии?</li>
        <li>Хватит ли денег на карте с учётом всех расходов?</li>
      </ul>
      <p>В каком именно поле Click показывает итоговую сумму списания при покупке PUBG Mobile UC, подтвердить не удалось. Если вам непонятно, сколько денег снимут с карты, отложите подтверждение платежа.</p>
      <p><b>Актуальная цена пакета UC указана в боте.</b> Сумма в чеке за прошлую покупку или стоимость такого же пакета, который недавно купил ваш друг, может отличаться от цены сегодняшнего заказа.</p>
      <h2 id="humo-bilan-uc-olish-uchun">Как можно оплатить UC с карты HUMO?</h2>
      <p>Пункт «PUBG Mobile UC» в меню Starstg.uz открывает страницу GemPay. Сам заказ оформляется в боте GemPay с оплатой в сумах.</p>
      <p>Если ваша карта HUMO привязана к Click или Uzum Bank, при оформлении заказа можно выбрать соответствующее приложение. Перейдя к оплате, проверьте, доступна ли нужная карта для этой операции. В GemPay также предусмотрена оплата напрямую через HUMO.</p>
      <CompareTable
        headers={["Способ оплаты", "Что проверить перед подтверждением"]}
        rows={[
          ["HUMO", "Выбранную карту и сумму заказа"],
          ["UzCard", "Карту и стоимость пакета в сумах"],
          ["Click", "Карту, сумму платежа и предупреждение о комиссии"],
          ["Uzum Bank", "Доступные карты, сумму платежа и указанные дополнительные расходы"],
          ["Баланс бота GemPay", "Достаточно ли средств для покупки выбранного пакета"],
        ]}
      />
      <p>В GemPay при покупке PUBG Mobile UC <b>не принимаются платежи через Payme, Paynet, Visa и Mastercard</b>. Возможность оплатить UC звёздами Telegram Stars также не подтверждена.</p>
      <h3>Если карта HUMO не отображается в Click</h3>
      <p>Уточните, подключены ли к карте SMS-уведомления. Согласно <a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">справочной странице Click</a>, для карт HUMO эту услугу подключает обслуживающий банк.</p>
      <p>Если SMS-уведомления уже работают, но карта по-прежнему недоступна для выбора, уточните причину в банке. Само подключение уведомлений не гарантирует, что карта появится среди доступных способов оплаты UC.</p>
      <p>Если приложение предлагает другую вашу карту, перед подтверждением убедитесь, что готовы оплатить покупку именно с неё.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="gempay-botida-uc-uchun-tolashning">Как оплатить UC в боте GemPay за 5 шагов</h2>
      <p>Заранее найдите Player ID в своём профиле PUBG Mobile. Через GemPay можно пополнить аккаунты глобальной версии игры. Аккаунты PUBG Mobile KR и BGMI не поддерживаются.</p>
      <Steps>
        <Step title={"Выберите пакет"}>откройте <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">бот GemPay</a> и введите Player ID из 10–11 цифр. Отдельного поля для сервера нет. Сверьте ник, который покажет бот, с ником в игровом профиле. Выберите нужное количество UC и запишите цену.</Step>
        <Step title={"Выберите способ оплаты"}>укажите Click или Uzum Bank и перейдите к оплате. Если к приложению привязана карта HUMO, проверьте, можно ли воспользоваться ею для этой покупки.</Step>
        <Step title={"Сравните суммы"}>сопоставьте сумму в приложении со стоимостью выбранного пакета в боте. Если указаны дополнительные расходы, выясните, входят ли они в итоговую сумму.</Step>
        <Step title={"Подтвердите платёж"}>завершите оплату, если аккаунт получателя, количество UC, карта и итоговая сумма указаны верно. Если суммы различаются без понятной причины, сначала выясните, откуда взялась разница.</Step>
        <Step title={"Сохраните чек"}>убедитесь, что операция прошла успешно. Если доступна электронная квитанция, скачайте её. Сохраните также номер заказа в GemPay.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты PUBG Mobile UC и цены</a></p>
      <h3>Если вы покупаете UC для друга</h3>
      <p>Введите в боте Player ID друга. Перед оплатой попросите его подтвердить ник, который появился на экране. Деньги спишутся с вашей карты HUMO, а UC поступят на игровой аккаунт, указанный в заказе.</p>
      <p>Перевести уже купленные UC со своего игрового баланса на баланс друга нельзя. Поэтому определитесь с получателем ещё до выбора пакета.</p>
      <h2 id="click-komissiya-oladimi-va-kartada">Есть ли комиссия в Click и сколько денег нужно на карте?</h2>
      <p>В <a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">разделе вопросов и ответов Click</a> указано, что при наличии комиссии за покупку или услугу пользователь получит предупреждение в процессе оплаты. Информация проверена 22 декабря 2026 года.</p>
      <p>Размер комиссии Click именно за покупку PUBG Mobile UC не подтверждён. Данных о том, что такой платёж всегда проходит без комиссии, тоже нет.</p>
      <p>Если на карте лежит ровно столько денег, сколько стоит пакет, перед подтверждением обратите внимание на дополнительные расходы. Когда комиссия начисляется сверх стоимости заказа, доступного остатка может не хватить.</p>
      <h3>Как рассчитать общую стоимость 325 UC</h3>
      <p>Для примера обозначим цену пакета 325 UC в боте буквой <b>A</b>, а отдельно указанную при оплате комиссию — буквой <b>B</b>. Вместо этих букв подставьте суммы, которые видите при оформлении своего заказа.</p>
      <CompareTable
        headers={["Что указано при оплате", "Как определить общую сумму расходов"]}
        rows={[
          ["Пакет стоит A, сверху начисляется комиссия B", "A + B"],
          ["Комиссия уже включена в итоговую сумму", "Ориентируйтесь на итоговую сумму, повторно прибавлять B не нужно"],
          ["Суммы в боте и приложении совпадают, дополнительные расходы не указаны", "Проверьте сумму, предложенную к подтверждению"],
          ["В приложении сумма выше, причина разницы не указана", "Отложите оплату до выяснения причины"],
        ]}
      />
      <p>При расчёте легко случайно учесть комиссию дважды. Например, приложение может показать общую сумму платежа и отдельно указать, какая её часть приходится на комиссию. Если ещё раз прибавить комиссию к итогу, вы завысите стоимость покупки в своих расчётах.</p>
      <h2 id="uzum-bank-orqali-tolashda-nimalarga">Что проверить при оплате через Uzum Bank?</h2>
      <p>В GemPay покупку PUBG Mobile UC можно оплатить и через Uzum Bank. Подготовьте заказ в боте и выберите Uzum Bank среди доступных способов оплаты.</p>
      <p>Если ваша карта HUMO привязана к Uzum Bank, при оформлении платежа проверьте, доступна ли она для покупки UC. Возможность провести такую операцию со всех карт HUMO не подтверждена.</p>
      <ul>
        <li>Найдите нужную карту в списке доступных.</li>
        <li>Если карт несколько, проверьте, с какой спишутся деньги.</li>
        <li>Сравните сумму в приложении со стоимостью выбранного пакета в боте GemPay.</li>
        <li>Если указаны дополнительные расходы, определите итоговую сумму платежа.</li>
        <li>После покупки сохраните доступное подтверждение операции.</li>
      </ul>
      <p>Размер комиссии Uzum Bank за покупку PUBG UC и точный порядок скачивания электронного чека подтвердить не удалось. Правило Click о предупреждении пользователя при наличии комиссии нельзя автоматически распространять на Uzum Bank.</p>
      <p>Если нужная карта HUMO не появилась в списке, сначала убедитесь, что платёж не прошёл. После этого можно выбрать другой доступный способ оплаты в боте.</p>
      <h2 id="botdagi-narx-va-ilovadagi-summa">Что делать, если цена в боте и сумма в приложении отличаются?</h2>
      <p>Вернитесь в бот GemPay и посмотрите, какой пакет указан в заказе. Если вы сравнивали несколько вариантов пополнения, возможно, вы записали цену другого пакета.</p>
      <p>Например, пакет 325 UC включает 300 основных и 25 бонусных UC. В пакет 660 UC входят 600 основных и 60 бонусных UC.</p>
      <ul>
        <li>300 + 25 = 325 UC.</li>
        <li>600 + 60 = 660 UC.</li>
      </ul>
      <p>Так можно определить, на сколько увеличится игровой баланс. Бонусные UC и возможную комиссию платёжного приложения учитывайте отдельно. Бонус измеряется в игровой валюте, а сумма списания с карты — в сумах.</p>
      <CompareTable
        headers={["Ситуация", "Что делать"]}
        rows={[
          ["Суммы в боте и приложении совпадают", "Проверьте карту и получателя, затем продолжайте оплату"],
          ["Click предупредил о комиссии", "Уточните, включена ли она в итоговую сумму"],
          ["Вы хотели купить 325 UC, а в заказе указано 660 UC", "Вернитесь к выбору пакета до подтверждения платежа"],
          ["Пакет выбран правильно, но разница в суммах непонятна", "Сохраните данные заказа и обратитесь в поддержку"],
          ["Ник в боте отличается от ника в игровом профиле", "Ещё раз сверьте Player ID"],
        ]}
      />
      <p>Если вы не понимаете, из чего складывается итоговая стоимость, переход на меньший пакет может не решить проблему. Сначала выясните причину расхождения. По условиям GemPay уже зачисленные на аккаунт UC возврату не подлежат.</p>
      <h2 id="click-yoki-uzum-bankda-uc">Как сохранить чек за покупку UC в Click или Uzum Bank?</h2>
      <p>Click позволяет скачивать электронные квитанции. Эта возможность описана на <a href={"https://click.uz/uz/service-my-receipts"} target="_blank" rel="noopener noreferrer">странице услуги Click «Мои квитанции»</a>. Информация проверена 22 декабря 2026 года.</p>
      <p>Если для вашей покупки UC доступно скачивание квитанции, сохраните файл. Откройте его и убедитесь, что дата и сумма соответствуют проведённому платежу.</p>
      <p>Если вы платили через Uzum Bank, проверьте, можно ли сохранить подтверждение операции в приложении. Если найти возможность скачивания чека не получилось, запишите доступные сведения о выполненном платеже.</p>
      <h3>Какие данные полезно сохранить вместе с чеком</h3>
      <ul>
        <li>Номер заказа в боте GemPay.</li>
        <li>Player ID и игровой ник получателя.</li>
        <li>Количество купленных UC.</li>
        <li>Дату и время платежа.</li>
        <li>Общую сумму списания в сумах.</li>
        <li>Способ оплаты.</li>
      </ul>
      <p>Допустим, в один день вы купили по 325 UC себе и другу. Суммы в обоих чеках могут совпадать. Если рядом с каждым чеком сохранить номер соответствующего заказа и ник получателя, позже будет проще разобраться, за какой аккаунт вы платили.</p>
      <p>Перед отправкой чека в поддержку скройте лишние персональные данные. Никому не сообщайте PIN-код карты и коды подтверждения из SMS.</p>
      <h2 id="pul-yechildi-lekin-uc-tushmadi">Деньги списались, а UC не пришли — платить ещё раз?</h2>
      <p><b>Сначала проверьте статус первого заказа.</b> Если деньги уже списались с карты, повторная оплата может привести к дополнительным расходам.</p>
      <p>По данным GemPay, UC обычно поступают на баланс PUBG Mobile примерно за 2 минуты. Это ориентировочный срок. Если баланс сразу не изменился, выполните следующие действия.</p>
      <Steps>
        <Step title={"Проверьте операцию"}>убедитесь, что платёж в Click или Uzum Bank завершился успешно.</Step>
        <Step title={"Найдите заказ"}>сверьте номер заказа, количество UC и цену в боте с сохранёнными данными о покупке.</Step>
        <Step title={"Проверьте получателя"}>сравните Player ID и ник из заказа с данными игрового профиля.</Step>
        <Step title={"Посмотрите баланс"}>убедитесь, что в PUBG Mobile открыт именно тот аккаунт, на который оформлен заказ.</Step>
        <Step title={"Обратитесь в поддержку"}>если UC по-прежнему нет, отправьте номер заказа в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Подготовьте чек, если он у вас есть.</Step>
      </Steps>
      <p>Для обращения можно использовать такой текст.</p>
      <Notice label={"Важно"}>Здравствуйте! Заказал 325 UC для PUBG Mobile. Оплатил через Click с карты HUMO. Деньги списались, но баланс UC не изменился. Номер заказа — … . Время платежа — … . Сумма — … сумов. Прилагаю чек. Проверьте, пожалуйста, статус заказа.</Notice>
      <p>По условиям GemPay, если заказ не выполнен, деньги возвращаются в полном объёме в течение 3 рабочих дней. Уже зачисленные UC вернуть нельзя. Сроки зачисления и возврата приведены по данным GemPay, проверенным 22 декабря 2026 года.</p>
      <p>Для покупки UC никому не передавайте пароль от игрового аккаунта, коды из SMS, коды двухфакторной аутентификации и данные для входа в аккаунты Google, Apple или Facebook.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://click.uz/uz/faq", label: "Click SuperApp | Официальный сайт" },
          { href: "https://click.uz/uz/service-my-receipts", label: "Click SuperApp | «Kvitantsiyalarim» xizmati" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "У меня карта HUMO. Где в Click посмотреть, сколько денег спишут?", answer: "Посмотрите на сумму, которую Click предлагает подтвердить, и сверьте её с ценой пакета в GemPay. Если приложение предупреждает о комиссии, уточните итоговую сумму списания с карты." },
  { question: "Берёт ли Click комиссию за покупку PUBG UC?", answer: "Если за покупку предусмотрена комиссия, Click предупреждает об этом в процессе оплаты. Для PUBG Mobile UC не подтверждены ни конкретный размер комиссии, ни возможность всегда платить без неё." },
  { question: "Карта HUMO не отображается в Click. Где подключить SMS-уведомления?", answer: "Обратитесь в банк, который обслуживает вашу карту HUMO. По информации Click, для таких карт услуга SMS-уведомлений подключается через банк." },
  { question: "Можно ли купить UC с карты HUMO, привязанной к Uzum Bank?", answer: "GemPay поддерживает оплату через Uzum Bank. При переходе к платежу посмотрите, позволяет ли приложение выбрать вашу карту HUMO для этой покупки." },
  { question: "За 25 бонусных UC в пакете 325 UC деньги спишут отдельно?", answer: "25 бонусных UC уже входят в пакет. В боте указана единая цена за 300 основных и 25 бонусных UC. Возможная комиссия платёжного приложения учитывается отдельно." },
  { question: "Можно ли оплатить PUBG UC в GemPay через Payme или Paynet?", answer: "Нет. Доступны UzCard, HUMO, Click, Uzum Bank и баланс бота GemPay. Карты Visa и Mastercard также не принимаются." },
  { question: "Что сохранить, если в Click нет электронного чека за UC?", answer: "Сохраните доступные сведения об успешной операции, включая время и сумму платежа. Дополнительно запишите номер заказа GemPay и Player ID получателя." },
  { question: "После оплаты я закрыл окно бота. Что отправить в поддержку?", answer: "Снова откройте бот GemPay и попробуйте найти номер заказа. Подготовьте количество купленных UC, Player ID, время оплаты, сумму и чек, если он сохранился." },
  { question: "Деньги с карты списались, но UC нет. Можно оплатить повторно?", answer: "Дождитесь выяснения статуса первого заказа. Проверьте подтверждение платежа и данные получателя. Если проблема осталась, напишите в @StarsPaymeeSupport и укажите номер заказа." },
  { question: "Могу ли я купить UC другу со своей карты HUMO?", answer: "Да, укажите Player ID друга из 10–11 цифр для глобальной версии PUBG Mobile. Попросите друга подтвердить отображаемый в боте ник и оформите пополнение сразу на его аккаунт." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To buy PUBG Mobile UC with Click, check how much will be charged to your HUMO card before confirming the payment. Compare the amount shown in Click with the pack price in the GemPay bot. If Click displays a fee notice, make sure you understand the total cost before proceeding.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#pubg-uc-click-orqali-olinayotganda", label: "Where can I check the cost of PUBG UC in Click?" },
          { href: "#humo-bilan-uc-olish-uchun", label: "Which payment methods can I use with a HUMO card?" },
          { href: "#gempay-botida-uc-uchun-tolashning", label: "How to pay for UC in the GemPay bot in 5 steps" },
          { href: "#click-komissiya-oladimi-va-kartada", label: "Does Click charge a fee, and how much money do I need?" },
          { href: "#uzum-bank-orqali-tolashda-nimalarga", label: "What should I check when paying through Uzum Bank?" },
          { href: "#botdagi-narx-va-ilovadagi-summa", label: "What if the price in the bot differs from the amount in the app?" },
          { href: "#click-yoki-uzum-bankda-uc", label: "How do I save a UC purchase receipt in Click or Uzum Bank?" },
          { href: "#pul-yechildi-lekin-uc-tushmadi", label: "My card was charged, but the UC hasn’t arrived. Should I pay again?" },
        ]}
      />
      <h2 id="pubg-uc-click-orqali-olinayotganda">Where can I check the cost of PUBG UC in Click?</h2>
      <p>Start by checking the price of your chosen UC pack in Uzbek soums (UZS) in the GemPay bot. This is the price quoted for your order. When you switch to Click, compare the amount shown in the app with the price in the bot before confirming your payment.</p>
      <p>Suppose you want to buy 325 UC. Select that pack in the bot and make a note of its price. If you’ve been comparing several packs, double-check that you’ve recorded the amount next to 325 UC. Then proceed to Click.</p>
      <p>Before confirming, check the following details.</p>
      <ul>
        <li>Have you selected the right HUMO card?</li>
        <li>Does the payment amount match the price of 325 UC in the bot?</li>
        <li>Has Click displayed a fee notice?</li>
        <li>Does your card have enough money to cover the total cost?</li>
      </ul>
      <p>The exact field where Click displays the final amount for a PUBG Mobile UC purchase hasn’t been verified. If you’re unsure how much will come off your card, hold off on confirming the payment.</p>
      <p><b>The current UC pack price is available in the bot.</b> The amount on an old receipt or the price a friend paid for the same pack may differ from today’s price.</p>
      <h2 id="humo-bilan-uc-olish-uchun">Which payment methods can I use with a HUMO card?</h2>
      <p>The “PUBG Mobile UC” menu item on Starstg.uz takes you to GemPay’s PUBG Mobile page. You place your order through the GemPay bot and pay in Uzbek soums.</p>
      <p>If you’ve linked your HUMO card to Click or Uzum Bank, you can select the corresponding payment app when placing your order. At checkout, check whether the app lets you use that particular card. GemPay also offers HUMO as a payment method directly.</p>
      <CompareTable
        headers={["Payment method", "What to check before confirming"]}
        rows={[
          ["HUMO", "The selected card and order amount"],
          ["UzCard", "The card and the pack price in soums"],
          ["Click", "The selected card, payment amount and any fee notice"],
          ["Uzum Bank", "Available cards, payment amount and any additional charges shown"],
          ["GemPay bot balance", "Whether your balance covers the pack price"],
        ]}
      />
      <p>GemPay <b>doesn’t accept Payme, Paynet, Visa or Mastercard</b> for PUBG Mobile UC purchases. The option to pay for UC with Telegram Stars hasn’t been confirmed either.</p>
      <h3>If your HUMO card doesn’t appear in Click</h3>
      <p>Check whether SMS notifications are enabled for your card. According to the <a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">Click help page</a>, the bank that services your HUMO card handles SMS notification activation.</p>
      <p>If notifications are already active but your card still doesn’t appear among the available options, contact your bank to find out why. Enabling SMS notifications doesn’t guarantee that the card will become available for this particular UC purchase.</p>
      <p>If Click displays another card you own, make sure you’re comfortable using it for the purchase before you confirm.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="gempay-botida-uc-uchun-tolashning">How to pay for UC in the GemPay bot in 5 steps</h2>
      <p>Have your Player ID ready before you start. You can find it in your PUBG Mobile profile. GemPay delivers UC to accounts on the global version of PUBG Mobile. PUBG Mobile KR and BGMI accounts aren’t supported.</p>
      <Steps>
        <Step title={"Choose your UC pack"}>Enter your 10–11 digit PUBG Mobile Player ID in the <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">GemPay bot</a>. There’s no separate server field. Compare the nickname displayed by the bot with your in-game profile. Select the pack you want and note its price.</Step>
        <Step title={"Select a payment method"}>Choose Click or Uzum Bank and proceed to the payment screen. If your HUMO card is linked to the app, check whether you can use it for this purchase.</Step>
        <Step title={"Compare the amounts"}>Check the amount shown in the payment app against the price of your selected pack in the bot. If there’s an additional charge, work out how it affects the total.</Step>
        <Step title={"Confirm the payment"}>Make sure the recipient account, UC amount, selected card and total cost are correct. If you spot a difference you can’t explain, resolve it before paying.</Step>
        <Step title={"Save your receipt"}>Check that the transaction was successful. Download the electronic receipt if one is available and keep a copy of your GemPay order number.</Step>
      </Steps>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">View PUBG Mobile UC packs and prices</a></p>
      <h3>If you’re buying UC for a friend</h3>
      <p>Enter your friend’s Player ID when creating the order. Ask them to confirm the nickname displayed by the bot before you pay. Your HUMO card will be charged, and the UC will go to the game account specified in the order.</p>
      <p>You can’t buy UC for your own account and transfer it to your friend’s balance later. Decide who should receive the UC before choosing a pack.</p>
      <h2 id="click-komissiya-oladimi-va-kartada">Does Click charge a fee, and how much money do I need?</h2>
      <p>According to <a href={"https://click.uz/uz/faq"} target="_blank" rel="noopener noreferrer">Click’s FAQ</a>, customers receive a notice during the payment process if a purchase or service carries a fee. This information was checked on December 22, 2026.</p>
      <p>The exact Click fee for PUBG Mobile UC purchases hasn’t been confirmed. There’s also no verified information establishing that these purchases are fee-free.</p>
      <p>If your card balance is exactly equal to the pack price, check for additional charges before confirming. A fee added on top of the quoted price could leave you short of the amount needed to complete the payment.</p>
      <h3>Calculating the total cost of 325 UC</h3>
      <p>For this example, let <b>A</b> represent the price of the 325 UC pack in the bot and <b>B</b> represent a fee displayed separately during payment. Substitute the amounts you see when placing your own order.</p>
      <CompareTable
        headers={["What you see during payment", "How to calculate the total cost"]}
        rows={[
          ["Pack price A with fee B added on top", "A + B"],
          ["The displayed total already includes the fee", "Use the displayed total without adding B again"],
          ["The bot and app show the same amount, with no additional charge displayed", "Check the amount presented for confirmation"],
          ["The app shows a higher amount without explaining the difference", "Wait until you understand the difference before paying"],
        ]}
      />
      <p>One easy mistake is counting the fee twice. For example, an app may display the total payment amount along with a separate breakdown showing how much of that total is the fee. Adding the fee again would overstate the cost of your purchase.</p>
      <h2 id="uzum-bank-orqali-tolashda-nimalarga">What should I check when paying through Uzum Bank?</h2>
      <p>GemPay also accepts Uzum Bank payments for PUBG Mobile UC. Prepare your order in the bot and select Uzum Bank from the available payment methods.</p>
      <p>If your HUMO card is linked to Uzum Bank, check at checkout whether you can use it for this purchase. Availability hasn’t been confirmed for every HUMO card.</p>
      <ul>
        <li>Find the card you want to use among the available options.</li>
        <li>If several cards appear, check which one will be charged.</li>
        <li>Compare the amount in the app with the price of your chosen pack in the GemPay bot.</li>
        <li>If additional charges are displayed, calculate the total payment.</li>
        <li>Once the transaction is complete, save any available payment confirmation.</li>
      </ul>
      <p>The exact Uzum Bank fee for PUBG UC purchases and the steps for downloading an electronic receipt haven’t been verified. Click’s policy on fee notifications doesn’t establish how Uzum Bank handles such charges.</p>
      <p>If your preferred HUMO card isn’t available, first make sure the payment hasn’t already gone through. You can then select another available payment method in the bot.</p>
      <h2 id="botdagi-narx-va-ilovadagi-summa">What if the price in the bot differs from the amount in the app?</h2>
      <p>Return to the GemPay bot and check which pack is listed in your order. If you compared several options earlier, you may have written down the price of a different pack.</p>
      <p>For example, the 325 UC pack contains 300 base UC and 25 bonus UC. The 660 UC pack includes 600 base UC and 60 bonus UC.</p>
      <ul>
        <li>300 + 25 = 325 UC.</li>
        <li>600 + 60 = 660 UC.</li>
      </ul>
      <p>These calculations show how much UC will be added to your game balance. Keep the pack bonus separate from any payment processing fee. The bonus is measured in UC, while the amount charged to your card is shown in soums.</p>
      <CompareTable
        headers={["Situation", "What to do"]}
        rows={[
          ["The amounts in the bot and app match", "Check the card and recipient before proceeding"],
          ["Click displays a fee notice", "Find out whether the displayed total already includes the fee"],
          ["You wanted 325 UC, but the order shows 660 UC", "Go back and select the correct pack before confirming"],
          ["The pack is correct, but the price difference is unexplained", "Save the order details and contact support"],
          ["The nickname in the bot doesn’t match the game profile", "Check the Player ID again"],
        ]}
      />
      <p>Choosing a smaller pack may still leave you with an unexplained difference at checkout. Find out what’s causing the discrepancy first. Under GemPay’s terms, UC that has already been credited to an account is non-refundable.</p>
      <h2 id="click-yoki-uzum-bankda-uc">How do I save a UC purchase receipt in Click or Uzum Bank?</h2>
      <p>Click offers downloadable electronic receipts, as described on its <a href={"https://click.uz/uz/service-my-receipts"} target="_blank" rel="noopener noreferrer">“My Receipts” service page</a>. This information was checked on December 22, 2026.</p>
      <p>If a downloadable receipt is available for your UC purchase, save the file. Open it and check that the date and amount match the payment you made.</p>
      <p>If you paid through Uzum Bank, look for an option to save the transaction confirmation in the app. If you can’t find a downloadable receipt, record the available details of the completed transaction.</p>
      <h3>Details worth keeping alongside your receipt</h3>
      <ul>
        <li>Your GemPay order number.</li>
        <li>The recipient’s Player ID and in-game nickname.</li>
        <li>The amount of UC purchased.</li>
        <li>The payment date and time.</li>
        <li>The total amount paid in soums.</li>
        <li>The payment method you used.</li>
      </ul>
      <p>Suppose you bought 325 UC for yourself and another 325 UC for a friend on the same day. Both receipts could show the same amount. Keeping the relevant order number and recipient’s nickname alongside each receipt makes it easier to identify which payment belongs to which account later.</p>
      <p>Before sharing a receipt with support, hide any unnecessary personal information. Never send anyone your card password or an SMS verification code.</p>
      <h2 id="pul-yechildi-lekin-uc-tushmadi">My card was charged, but the UC hasn’t arrived. Should I pay again?</h2>
      <p><b>Check the status of your original order first.</b> If money has already left your card, paying again could result in a second charge.</p>
      <p>According to GemPay, PUBG Mobile UC usually reaches the game balance in about 2 minutes. This is an estimated delivery time. If your balance hasn’t updated, follow these steps.</p>
      <Steps>
        <Step title={"Check the transaction"}>Open Click or Uzum Bank and verify that the payment was completed successfully.</Step>
        <Step title={"Find your order"}>Check the order number, pack size and price in the bot against the payment details you saved.</Step>
        <Step title={"Verify the recipient"}>Compare the Player ID and nickname in the order with the intended PUBG Mobile profile.</Step>
        <Step title={"Check the UC balance"}>Make sure you’ve opened the PUBG Mobile account that was supposed to receive the UC.</Step>
        <Step title={"Contact support"}>If the issue continues, send your order number to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Have your receipt ready if one is available.</Step>
      </Steps>
      <p>You can use the following message as a starting point.</p>
      <Notice label={"Important"}>Hello. I ordered 325 UC for PUBG Mobile. Click charged my HUMO card, but my UC balance hasn’t changed. My order number is … . I paid at … . The total amount was … UZS. I’ve attached my receipt. Could you check the status of my order?</Notice>
      <p>Under GemPay’s terms, you’ll receive a full refund within 3 business days if the order cannot be fulfilled. UC already credited to an account is non-refundable. GemPay’s delivery and refund information was checked on December 22, 2026.</p>
      <p>Never share your game account password, SMS verification code, two-factor authentication code or Google, Apple or Facebook login details with anyone for a UC purchase.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://click.uz/uz/faq", label: "Click SuperApp | Официальный сайт" },
          { href: "https://click.uz/uz/service-my-receipts", label: "Click SuperApp | “Kvitantsiyalarim” xizmati" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I have a HUMO card. Where can I see how much Click will charge me?", answer: "Review the amount displayed in Click before authorizing the transaction. Compare it with the pack price in GemPay and check whether any fee notice changes the total payable." },
  { question: "Will Click charge me a fee for buying PUBG UC?", answer: "Click says it notifies customers during payment when a fee applies. Neither a specific fee nor a fee-free payment option has been confirmed for PUBG Mobile UC purchases." },
  { question: "My HUMO card isn’t showing up in Click. Where do I enable SMS notifications?", answer: "Contact the bank that services your HUMO card. According to Click, the bank handles SMS notification activation for HUMO cards." },
  { question: "Can I buy UC with a HUMO card linked to Uzum Bank?", answer: "GemPay accepts Uzum Bank payments. Once you reach checkout, see whether Uzum Bank allows you to select your linked HUMO card for this particular order." },
  { question: "Do I pay extra for the 25 bonus UC in the 325 UC pack?", answer: "The 25 bonus UC are included in the pack. GemPay quotes one price for the 300 base UC and 25 bonus UC together. Any payment processing fee is a separate cost." },
  { question: "Can I use Payme or Paynet to buy PUBG UC through GemPay?", answer: "No. GemPay accepts UzCard, HUMO, Click, Uzum Bank and funds from your GemPay bot balance for PUBG Mobile UC. Visa and Mastercard aren’t accepted either." },
  { question: "What should I save if Click doesn’t provide an electronic receipt for my UC purchase?", answer: "Keep the available transaction confirmation, including the amount and time of payment. Record your GemPay order number and the recipient’s Player ID as well." },
  { question: "I closed the bot after paying. What information should I send to support?", answer: "Reopen the GemPay bot and try to locate your order number. Gather the UC pack size, Player ID, payment time, amount paid and any receipt you have." },
  { question: "My card was charged, but I haven’t received my UC. Can I pay a second time?", answer: "Wait until you know what happened to the first order. Check the payment confirmation and recipient account, then contact @StarsPaymeeSupport with your order number if the issue continues." },
  { question: "Can I use my HUMO card to buy UC for a friend’s PUBG account?", answer: "Yes. Enter the 10–11 digit Player ID associated with your friend’s global PUBG Mobile account. Ask your friend to verify the nickname shown in the bot before ordering the pack directly for their account." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 289,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  keywords: ["pubg uc click orqali","humo bilan uc olish","uzum bank pubg donat","pubg mobile uc click orqali to‘lash","pubg uc click komissiyasi","pubg uc to‘lov chekini saqlash","pubg uc so‘mda to‘lash","купить UC PUBG через Click","оплата PUBG Mobile через Uzum Bank","как купить UC с карты HUMO","комиссия Click при покупке UC","как сохранить чек за UC PUBG"],
  howToSteps: [
    { name: "Paketni tanlang", text: "GemPay botida PUBG Mobile uchun 10–11 raqamli Player ID’ni kiriting. Server uchun alohida maydon yo‘q. Bot ko‘rsatgan nikni o‘yindagi profilingiz bilan solishtiring. Kerakli UC paketini tanlab, narxini yozib oling." },
    { name: "To‘lov usulini tanlang", text: "Click yoki Uzum Bank orqali to‘lashni tanlab, to‘lov oynasiga o‘ting. HUMO kartangiz ilovaga ulangan bo‘lsa, undan foydalanish mumkinligini tekshiring." },
    { name: "Summalarni solishtiring", text: "ilovadagi summani botda tanlangan paket narxi bilan taqqoslang. Qo‘shimcha xarajat ko‘rsatilsa, uning jami summaga qanday ta’sir qilishini aniqlang." },
    { name: "To‘lovni tasdiqlang", text: "oluvchi akkaunt, paket miqdori, tanlangan karta va jami summa to‘g‘ri bo‘lsa, to‘lovni yakunlang. Tushunarsiz farq bo‘lsa, avval sababini aniqlang." },
    { name: "Chekni saqlang", text: "operatsiya muvaffaqiyatli yakunlanganini tekshiring. Elektron kvitansiya mavjud bo‘lsa, uni yuklab oling. GemPay’dagi buyurtma raqamini ham yozib qo‘ying." },
  ],
  locales: {
    uz: {
      title: "PUBG UC Click orqali qanday olinadi? 5 qadam",
      excerpt: "PUBG UC uchun qancha pul ketishini Click’da tasdiqlashdan oldin botdagi narx bilan solishtirib tekshiring. HUMO kartasini tanlash, Uzum Bank orqali to‘lash va chekni saqlash tartibi.",
      metaTitle: "PUBG UC Click orqali qanday olinadi? 5 qadam",
      metaDescription: "PUBG UC uchun qancha pul ketishini Click’da tasdiqlashdan oldin botdagi narx bilan solishtirib tekshiring.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Как купить UC для PUBG Mobile через Click за 5 шагов?",
      excerpt: "Перед подтверждением оплаты в Click сравните сумму списания с ценой UC в боте GemPay. Разбираем, как выбрать карту HUMO, оплатить через Uzum Bank и сохранить чек.",
      metaTitle: "Как купить UC для PUBG Mobile через Click за 5 шагов?",
      metaDescription: "Перед подтверждением оплаты в Click сравните сумму списания с ценой UC в боте GemPay. Разбираем, как выбрать карту HUMO, оплатить через Uzum Bank и сохранить…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "How do I buy PUBG Mobile UC with Click in 5 steps?",
      excerpt: "Compare the amount in Click with GemPay’s PUBG Mobile UC price before you pay. Learn how to check your HUMO card, account for fees, pay via Uzum Bank and save your receipt.",
      metaTitle: "How do I buy PUBG Mobile UC with Click in 5 steps?",
      metaDescription: "Compare the amount in Click with GemPay’s PUBG Mobile UC price before you pay. Learn how to check your HUMO card, account for fees, pay via Uzum Bank and save…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
