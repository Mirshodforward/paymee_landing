import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "pubg-royale-pass-uchun-qancha-uc-kerak";

/**
 * PUBG RP qancha UC: Royale Pass uchun yana nechta UC kerak?
 *
 * Avtoblogyoz yasagan maqola (2026-12-10): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: PUBG Mobile o‘yinchisi Royale Pass oynasidagi UC narxidan balansini ayirib, yana qancha UC va qaysi paket (bitta 660 UC yoki ikkita 325 UC) kerakligini bilish uchun «pubg rp qancha uc» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-10):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>PUBG RP qancha UC turishini o‘yindagi Royale Pass oynasi ko‘rsatadi. Shu narxdan profilingizdagi UC’ni ayirasiz. Masalan, siz tanlagan pass 720 UC turadi, hisobingizda esa 75 UC bor: demak, yana 645 UC kerak. 660 UC to‘ldirsangiz, balans 735 UC bo‘ladi, passni olgach hisobingizda 15 UC qoladi. Bu yerda 720 — shartli misol.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#pubg-rp-qancha-uc-turadi", label: "PUBG RP qancha UC turadi va yana qanchasi kerakligini qanday hisoblayman?" },
          { href: "#pass-720-uc-balansda-75", label: "Pass 720 UC, balansda 75 UC: qaysi paket yetadi?" },
          { href: "#bitta-660-uc-olgan-arzonmi", label: "Bitta 660 UC olgan arzonmi yoki ikkita 325 UC?" },
          { href: "#mavsumdagi-haqiqiy-royale-pass-narxini", label: "Mavsumdagi haqiqiy Royale Pass narxini qanday tekshiraman?" },
          { href: "#balansim-boshqacha-bolsa-chi-tayyor", label: "Balansim boshqacha bo‘lsa-chi: tayyor hisob jadvali" },
          { href: "#passdan-keyin-qolgan-uc-nima", label: "Passdan keyin qolgan UC nima bo‘ladi?" },
          { href: "#yetishmagan-ucni-somda-qanday-toldiraman", label: "Yetishmagan UC’ni so‘mda qanday to‘ldiraman?" },
          { href: "#royale-passni-ucsiz-togridan-togri", label: "Royale Pass’ni UC’siz, to‘g‘ridan-to‘g‘ri olsa bo‘ladimi?" },
          { href: "#hisob-togri-chiqib-pass-baribir", label: "Hisob to‘g‘ri chiqib, pass baribir olinmasa nima bo‘ladi?" },
        ]}
      />
      <h2 id="pubg-rp-qancha-uc-turadi">PUBG RP qancha UC turadi va yana qanchasi kerakligini qanday hisoblayman?</h2>
      <p>Shu misolda ikki marta 325 UC olish ham yetadi: 75 + 650 − 720 = 5 UC qoladi. Ikkala yo‘l ham passni ochadi. Farq ikkita narsada: cho‘ntakdan qancha so‘m ketadi va passdan keyin qancha UC qoladi. Bitta 660 UC ning narxini ikkita 325 UC ning jami narxi bilan solishtirasiz. Ikkala narx ham botda ko‘rsatiladi.</p>
      <p>Hisob har doim bitta formula bilan qilinadi:</p>
      <Notice label={"Kerakli UC = pass narxi − hozirgi balans"}>Natija nol yoki manfiy chiqsa, to‘ldirish shart emas: passni shu balans bilan olaverasiz.</Notice>
      <p>Keyin natijadan kam bo‘lmagan eng kichik paketni yoki paketlar juftini tanlaysiz. Paket nomidagi jami son bilan hisoblang: bonus UC ham shu songa kirgan.</p>
      <p>Royale Pass narxining hammaga mos bitta raqami yo‘q. Narx mavsumga va pass turiga qarab farq qilishi mumkin. Joriy mavsum narxi bu maqolada rasmiy manba bilan tasdiqlanmagan, shuning uchun 720 UC faqat hisobni ko‘rsatish uchun olingan. Asosiy raqam — o‘z akkauntingizdagi pass oynasida ko‘ringan narx. O‘yinning rasmiy sayti — <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">pubgmobile.com</a>.</p>
      <h2 id="pass-720-uc-balansda-75">Pass 720 UC, balansda 75 UC: qaysi paket yetadi?</h2>
      <p>Kerakli miqdor — 645 UC. Quyidagi jadvalda shu misol uchun asosiy variantlar bor.</p>
      <CompareTable
        headers={["Variant", "Qo‘shiladigan UC", "Yangi balans", "Passdan keyin qoladi", "Yetadimi"]}
        rows={[
          ["1 × 660 UC (600 + 60)", "660", "735", "15 UC", "Ha"],
          ["2 × 325 UC (300 + 25)", "650", "725", "5 UC", "Ha"],
          ["1 × 325 UC", "325", "400", "—", "Yo‘q, yana 320 UC kerak"],
          ["1 × 1 800 UC (1 500 + 300)", "1 800", "1 875", "1 155 UC", "Ha, lekin faqat pass uchun ortiqcha"],
        ]}
      />
      <p>GemPay sahifasidagi UC paketlari: 60, 325 (300 + 25), 660 (600 + 60), 1 800 (1 500 + 300), 3 850 (3 000 + 850) va 8 100 (6 000 + 2 100) UC. Qavs ichidagi ikkinchi son — bonus. Ro‘yxatni provayder yangilab turadi, amaldagisini botda ko‘ring.</p>
      <p>Ikkita 325 UC 660 dan 10 UC kam beradi. Bu misolda farq sezilmaydi. Lekin sizga 651 dan 660 UC gacha kerak bo‘lsa, ikkita 325 yetmay qoladi. Unda bitta 660 olinadi yoki ikkita 325 ga 60 UC qo‘shiladi.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="bitta-660-uc-olgan-arzonmi">Bitta 660 UC olgan arzonmi yoki ikkita 325 UC?</h2>
      <p>Bu savolga faqat so‘mdagi narx javob beradi. Bu maqolada so‘mdagi narx yozilmagan: har ikkala paketning narxi GemPay botida ko‘rsatiladi.</p>
      <p>Solishtirish uchun botdagi ikki narxni yozib oling:</p>
      <ul>
        <li><b>A</b> — 325 UC paketining narxi;</li>
        <li><b>B</b> — 660 UC paketining narxi.</li>
      </ul>
      <p>Agar 2 × A summasi B dan kam bo‘lsa, ikkita 325 olish arzonroq, lekin qo‘lda 5 UC qoladi. 2 × A summasi B ga teng yoki undan ko‘p bo‘lsa, bitta 660 oling — 15 UC qoladi.</p>
      <p>Bitta UC qanchaga tushishini ham hisoblash mumkin: B ÷ 660 va A ÷ 325. Qaysi natija kichik bo‘lsa, o‘sha paketda UC arzonroq.</p>
      <p>Narxdan tashqari amaliy farq ham bor:</p>
      <ul>
        <li><b>Bitta buyurtma</b> — bitta to‘lov, bitta kutish va tekshiradigan bitta natija.</li>
        <li><b>Ikkita buyurtma</b> — ikki marta to‘laysiz va ikkala paket tushganini alohida tekshirasiz. Biri kechiksa, qaysi buyurtma ekanini topish uchun ikkala buyurtma raqamini saqlab qo‘ying.</li>
      </ul>
      <h2 id="mavsumdagi-haqiqiy-royale-pass-narxini">Mavsumdagi haqiqiy Royale Pass narxini qanday tekshiraman?</h2>
      <p>Hisob faqat to‘g‘ri pass narxi bilan to‘g‘ri chiqadi. Internetdagi skrinshot, o‘tgan mavsum videosi yoki eski tadbirdagi narx bugungi taklif emas. Bir xil nomli pass turli mavsumda turlicha turishi mumkin.</p>
      <Steps>
        <Step title={"Kerakli akkauntga kiring"}>UC to‘ldirmoqchi va passni olmoqchi bo‘lgan akkauntingizga. Ikkinchi akkaunt bo‘lsa, ularni chalkashtirmang.</Step>
        <Step title={"Pass oynasini oching"}>o‘yindagi Royale Pass bo‘limiga kiring. Bo‘lim nomi va joyi versiyaga qarab o‘zgarishi mumkin, tugma nomlari bo‘yicha rasmiy qo‘llanma bu maqolada tasdiqlanmagan.</Step>
        <Step title={"Pass turini aniqlang"}>oynada bir nechta tur bo‘lishi mumkin. Aynan o‘zingiz olmoqchi bo‘lgan tur yonidagi UC narxini yozib oling.</Step>
        <Step title={"Balansni yozib oling"}>hozirgi UC miqdorini.</Step>
        <Step title={"Ayiring"}>pass narxidan balansni ayiring va keyingi bo‘limdagi jadvaldan paket tanlang.</Step>
        <Step title={"Xarid oldidan qayta qarang"}>UC tushgach, passni olishdan oldin oynadagi narx va tanlangan tur o‘zgarmaganiga ishonch hosil qiling.</Step>
      </Steps>
      <Notice label={"Muhim"}>Pass turlari (masalan, Elite va Elite Plus) o‘rtasidagi farq — alohida mavzu. Bu yerda faqat siz tanlagan pass uchun UC hisobi yoritilgan.</Notice>
      <h2 id="balansim-boshqacha-bolsa-chi-tayyor">Balansim boshqacha bo‘lsa-chi: tayyor hisob jadvali</h2>
      <p>Jadvaldagi hamma qator shartli 720 UC narx bilan hisoblangan. Sizda narx boshqacha bo‘lsa, raqamlar o‘zgaradi, formula esa o‘sha-o‘sha qoladi.</p>
      <CompareTable
        headers={["Hozirgi balans", "Kerakli UC", "Eng qisqa yo‘l", "Passdan keyin qoladi", "Muqobil"]}
        rows={[
          ["0", "720", "660 + 60", "0 UC", "—"],
          ["75", "645", "660", "15 UC", "2 × 325 → 5 UC"],
          ["200", "520", "660", "140 UC", "2 × 325 → 130 UC"],
          ["400", "320", "325", "5 UC", "—"],
          ["600", "120", "2 × 60", "0 UC", "325 → 205 UC"],
          ["700", "20", "60", "40 UC", "—"],
        ]}
      />
      <p>Jadvaldan qoida chiqadi: kerakli UC’dan kam bo‘lmagan eng kichik paket yoki paketlar to‘plami olinadi. Ikki yo‘l ham yetsa, qaysi biri arzonligini botdagi narxlar bilan solishtirasiz.</p>
      <p>Masalan, balans 600 UC bo‘lsa, ikkita 60 UC to‘liq yetadi va hech narsa ortmaydi. Bitta 325 olsangiz, 205 UC qoladi. Bu UC’ni boshqa narsaga ishlatmoqchi bo‘lsangiz — yaxshi, aks holda bu ortiqcha xarajat.</p>
      <h2 id="passdan-keyin-qolgan-uc-nima">Passdan keyin qolgan UC nima bo‘ladi?</h2>
      <p>Qolgan UC balansda turadi va keyingi xaridda hisobga kiradi. Misoldagi 15 UC yoki 5 UC kelasi hisobda formulaning «hozirgi balans» qismiga qo‘shiladi.</p>
      <p>Shu sababli keyingi safar ham hisobni balansdagi aniq raqamdan boshlang, «nolda turibman» deb o‘ylamang. Kichik qoldiq ba’zan kichikroq paket olishga yetarli farq beradi. Masalan, keyingi pass uchun 330 UC kerak bo‘lsa-yu, sizda 5 UC qolgan bo‘lsa, 325 UC paketi yetadi.</p>
      <p>UC boshqa o‘yinchiga o‘tkazilmaydi. Qoldiq faqat shu akkauntda ishlatiladi.</p>
      <h2 id="yetishmagan-ucni-somda-qanday-toldiraman">Yetishmagan UC’ni so‘mda qanday to‘ldiraman?</h2>
      <p>Hisob tayyor bo‘lsa, yetishmagan UC’ni GemPay orqali so‘mda olasiz. Buning uchun faqat Player ID kerak.</p>
      <Steps>
        <Step title={"Player ID’ni ko‘chiring"}>PUBG Mobile’da u 10–11 raqamdan iborat. Qayerdan topish — <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">Player ID qayerda qo‘llanmasida</a>.</Step>
        <Step title={"GemPay’ni oching"}><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">PUBG Mobile sahifasi</a> yoki <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Server maydoni yo‘q, faqat ID kiritiladi.</Step>
        <Step title={"Nikni tekshiring"}>bot nikni bepul ko‘rsatadi. Nik o‘yindagi bilan bir xil bo‘lsagina davom eting.</Step>
        <Step title={"Hisobdagi paketni tanlang"}>misolda bitta 660 UC yoki ikki marta 325 UC.</Step>
        <Step title={"To‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan. Payme, Paynet va Visa/Mastercard bu xaridda qabul qilinmaydi.</Step>
        <Step title={"Balansni tekshiring"}>UC odatda taxminan 2 daqiqada tushadi. Keyin pass oynasiga qaytib, passni sotib olasiz.</Step>
      </Steps>
      <p>Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi. Narx botda ko‘rsatiladi: to‘lashdan oldin paket va summani yana bir bor tekshiring.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">PUBG Mobile UC paketlari va narxlarini ko‘rish</a></p>
      <p>To‘liq xarid tartibi va birinchi buyurtmadagi savollar <Link href="/blog/pubg-mobile-uc-sotib-olish">PUBG Mobile UC sotib olish</Link> maqolasida yoritilgan.</p>
      <h2 id="royale-passni-ucsiz-togridan-togri">Royale Pass’ni UC’siz, to‘g‘ridan-to‘g‘ri olsa bo‘ladimi?</h2>
      <p>GemPay botida Royale Pass va WOW Coins alohida mahsulot sifatida bor. Ular UC emas. Amaldagi ro‘yxat va narx botda.</p>
      <p>Qaysi yo‘l qulayroq — vaziyatga bog‘liq:</p>
      <ul>
        <li><b>Balansda UC kam yoki umuman yo‘q.</b> Botdagi pass mahsulotini ko‘rib chiqing. Qaysi pass turi va qaysi mavsumga tegishli ekanini botdagi ta’rifdan tekshiring.</li>
        <li><b>Balansda UC’ning bir qismi bor.</b> Misoldagidek 75 UC tursa, yetmayotganini to‘ldirib, passni o‘yindan olish foydaliroq chiqishi mumkin. Buni botdagi narxlar bilan solishtiring.</li>
      </ul>
      <p>UC nima, paketlar qanday tuzilgan va Royale Pass nima berishi haqida umumiy tushuncha GemPay’dagi <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">UC, paketlar va Royale Pass</a> maqolasida bor.</p>
      <p>Telegram Stars bilan to‘lash yoki Stars’ni UC’ga almashtirish tasdiqlanmagan, shuning uchun bunday yo‘l va’da qilinmaydi. Stars va o‘yin valyutasi farqi haqida <Link href="/blog/telegram-stars-sotish-premium-pubg-uc">Telegram Stars sotish va PUBG UC</Link> maqolasini o‘qing.</p>
      <h2 id="hisob-togri-chiqib-pass-baribir">Hisob to‘g‘ri chiqib, pass baribir olinmasa nima bo‘ladi?</h2>
      <p>Ko‘pincha sabab hisobda emas, akkaunt yoki narxda bo‘ladi. Eng ko‘p uchraydigan holatlar:</p>
      <ul>
        <li><b>Boshqa versiyadagi akkaunt.</b> GemPay faqat global PUBG Mobile bilan ishlaydi. PUBG Mobile KR va BGMI hisoblari qo‘llab-quvvatlanmaydi.</li>
        <li><b>Noto‘g‘ri ID.</b> Nik tekshirilmasa, UC begona akkauntga tushishi mumkin, u yerdan esa o‘tkazib bo‘lmaydi.</li>
        <li><b>Do‘stga pass.</b> UC’ni o‘zingizdan do‘stingizga o‘tkazib bo‘lmaydi. Paket oluvchining Player ID’siga yangidan olinadi.</li>
        <li><b>Narx o‘zgargan.</b> Hisobni o‘tgan mavsum narxi bilan qilgan bo‘lsangiz, oynadagi raqam boshqacha chiqishi mumkin. Pass oynasini qayta ochib, formulani yangi raqam bilan takrorlang.</li>
        <li><b>Pass turi chalkashgan.</b> Oynada bir nechta tur bo‘lsa, hisobni boshqa tur narxi bilan qilgan bo‘lishingiz mumkin.</li>
        <li><b>UC kelmadi.</b> Avval <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">UC kelmadi yoki ID topilmadi</a> qo‘llanmasidagi tekshiruvni qiling. Keyin buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing. Qayta to‘lamang: ikkinchi to‘lov birinchisini tezlashtirmaydi.</li>
      </ul>
      <p>Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan UC esa qaytarilmaydi, shuning uchun ID va paketni to‘lovdan oldin tekshiring.</p>
      <p>«Tekin UC» va’da qilib, parol, SMS kod yoki o‘yin hisobiga kirishni so‘raganlar — firibgar. Boshqa o‘yinlar uchun umumiy tartib <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida bor.</p>
      <p>Pass narxini akkauntingizda tekshirib, hisobni qilib bo‘lgan bo‘lsangiz: <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">PUBG Mobile UC paketlari va narxlarini ko‘rish</a>.</p>
    </>
  );
}

const faqUz = [
  { question: "RP oynasida 720 UC yozilgan, balansimda 75 bor. Qaysi paket yetadi?", answer: "645 UC yetishmayapti: bitta 660 UC paketi buni yopadi, pass olingach 15 UC qoladi. Ikkita 325 UC ham yetadi va 5 UC qoldiradi. Qaysi biri arzonligini botdagi narx hal qiladi." },
  { question: "Ikkita 325 UC paketi bitta 660 UC o‘rnini bosadimi?", answer: "Ular birga 650 UC beradi, ya’ni 660 dan 10 UC kam. Sizga 651–660 UC kerak bo‘lsa, ikkita 325 yetmaydi." },
  { question: "Royale Pass narxi har mavsumda bir xilmi?", answer: "Bunga tayanmang: narx mavsumga va pass turiga qarab farq qilishi mumkin. Hisobdan oldin pass oynasini har safar yangidan oching." },
  { question: "325 va 660 UC paketidagi bonus UC hisobga kiradimi?", answer: "Ha. 325 = 300 + 25, 660 = 600 + 60, ya’ni paket nomidagi son bonus bilan birga hisoblangan jami miqdor." },
  { question: "Pass narxi 720 emas, boshqacha bo‘lsa, hisob qanday qilinadi?", answer: "Akkauntingizda ko‘ringan narxni oling va undan balansni ayiring. Chiqqan songa yetadigan eng kichik paketni yoki paketlar juftini tanlang." },
  { question: "Do‘stimga Royale Pass olib berish uchun UC’ni unga o‘tkazsam bo‘ladimi?", answer: "Yo‘q, UC o‘yinchidan o‘yinchiga o‘tmaydi. Paketni do‘stingizning Player ID’siga oling, bot ko‘rsatgan nikni esa undan so‘rab tasdiqlang." },
  { question: "PUBG Mobile KR yoki BGMI akkauntiga UC olsa bo‘ladimi?", answer: "GemPay orqali olib bo‘lmaydi: faqat global PUBG Mobile qo‘llab-quvvatlanadi." },
  { question: "UC to‘ldirish uchun parol yoki SMS kod kerakmi?", answer: "Kerak emas, 10–11 raqamli Player ID yetadi. Parol yoki kod so‘ragan odam bilan gaplashishni to‘xtating." },
  { question: "UC to‘ldirdim, lekin pass uchun hali ham yetmayapti. Nima qilay?", answer: "UC tushganini va pass narxi o‘zgarmaganini tekshirib, yetmayotgan qismni qayta hisoblang. UC umuman tushmagan bo‘lsa, qayta to‘lamang — buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "Passdan keyin qolgan 15 UC yo‘qolib ketmaydimi?", answer: "Yo‘q, u balansingizda qoladi. Keyingi xarid hisobida uni hozirgi balansga qo‘shib hisoblaysiz." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Сколько UC стоит RP в PUBG, показывает окно Royale Pass в игре. Из этой цены вычитаете UC, которые уже есть в профиле. Например, выбранный пасс стоит 720 UC, а на счёте 75 UC: значит, нужно ещё 645 UC. Если пополнить на 660 UC, баланс станет 735 UC, а после покупки пасса останется 15 UC. Цена 720 UC здесь условная.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#pubg-rp-qancha-uc-turadi", label: "Сколько UC стоит RP в PUBG и как посчитать, сколько ещё нужно?" },
          { href: "#pass-720-uc-balansda-75", label: "Пасс за 720 UC, на балансе 75 UC: какого пакета хватит?" },
          { href: "#bitta-660-uc-olgan-arzonmi", label: "Что дешевле: один пакет 660 UC или два по 325 UC?" },
          { href: "#mavsumdagi-haqiqiy-royale-pass-narxini", label: "Как проверить реальную цену Royale Pass в текущем сезоне?" },
          { href: "#balansim-boshqacha-bolsa-chi-tayyor", label: "Если баланс другой: готовая таблица расчёта" },
          { href: "#passdan-keyin-qolgan-uc-nima", label: "Что будет с UC, которые останутся после пасса?" },
          { href: "#yetishmagan-ucni-somda-qanday-toldiraman", label: "Как докупить недостающие UC за сумы?" },
          { href: "#royale-passni-ucsiz-togridan-togri", label: "Можно ли купить Royale Pass напрямую, без UC?" },
          { href: "#hisob-togri-chiqib-pass-baribir", label: "Расчёт верный, а пасс купить не получается — что делать?" },
        ]}
      />
      <h2 id="pubg-rp-qancha-uc-turadi">Сколько UC стоит RP в PUBG и как посчитать, сколько ещё нужно?</h2>
      <p>В этом примере хватит и двух пакетов по 325 UC: 75 + 650 − 720 = 5 UC в остатке. Оба варианта открывают пасс. Разница в двух вещах: сколько сумов вы потратите и сколько UC останется после пасса. Сравните цену одного пакета 660 UC с общей ценой двух пакетов по 325 UC. Обе цены есть в боте.</p>
      <p>Считать всегда нужно по одной формуле:</p>
      <Notice label={"Нужно UC = цена пасса − текущий баланс"}>Если получился ноль или минус, пополнять не нужно: пасс можно купить на те UC, что уже есть.</Notice>
      <p>Дальше берёте самый маленький пакет или пару пакетов, которые закрывают эту разницу. Ориентируйтесь на итоговое число в названии пакета: бонусные UC в него уже входят.</p>
      <p>Одной цены Royale Pass, которая подходит всем, нет. Она может зависеть от сезона и типа пасса. Цену текущего сезона в этой статье не удалось подтвердить официальным источником, поэтому 720 UC взяты только для примера расчёта. Главная цифра — та, что вы видите в окне пасса в своём аккаунте. Официальный сайт игры — <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">pubgmobile.com</a>.</p>
      <h2 id="pass-720-uc-balansda-75">Пасс за 720 UC, на балансе 75 UC: какого пакета хватит?</h2>
      <p>Нужно 645 UC. В таблице — основные варианты для этого примера.</p>
      <CompareTable
        headers={["Вариант", "Добавится UC", "Новый баланс", "Останется после пасса", "Хватит?"]}
        rows={[
          ["1 × 660 UC (600 + 60)", "660", "735", "15 UC", "Да"],
          ["2 × 325 UC (300 + 25)", "650", "725", "5 UC", "Да"],
          ["1 × 325 UC", "325", "400", "—", "Нет, нужно ещё 320 UC"],
          ["1 × 1 800 UC (1 500 + 300)", "1 800", "1 875", "1 155 UC", "Да, но для одного пасса это лишнее"],
        ]}
      />
      <p>Пакеты UC на странице GemPay: 60, 325 (300 + 25), 660 (600 + 60), 1 800 (1 500 + 300), 3 850 (3 000 + 850) и 8 100 (6 000 + 2 100) UC. Второе число в скобках — бонус. Поставщик обновляет список, актуальный смотрите в боте.</p>
      <p>Два пакета по 325 UC дают на 10 UC меньше, чем один 660. В этом примере разница не заметна. Но если вам нужно от 651 до 660 UC, двух пакетов по 325 уже не хватит. Тогда берите один 660 или добавьте к двум 325 ещё 60 UC.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="bitta-660-uc-olgan-arzonmi">Что дешевле: один пакет 660 UC или два по 325 UC?</h2>
      <p>Ответ даёт только цена в сумах. В этой статье её нет: цены обоих пакетов показывает бот GemPay.</p>
      <p>Для сравнения запишите две цены из бота:</p>
      <ul>
        <li><b>A</b> — цена пакета 325 UC;</li>
        <li><b>B</b> — цена пакета 660 UC.</li>
      </ul>
      <p>Если 2 × A меньше B, выгоднее взять два пакета по 325, но останется только 5 UC. Если 2 × A равно B или больше, берите один 660 — останется 15 UC.</p>
      <p>Можно посчитать и цену одного UC: B ÷ 660 и A ÷ 325. Где результат меньше, в том пакете UC дешевле.</p>
      <p>Кроме цены есть и практическая разница:</p>
      <ul>
        <li><b>Один заказ</b> — одна оплата, одно ожидание и один результат, который нужно проверить.</li>
        <li><b>Два заказа</b> — платите дважды и проверяете зачисление каждого пакета отдельно. Сохраните оба номера заказа: если один задержится, будет понятно, какой именно.</li>
      </ul>
      <h2 id="mavsumdagi-haqiqiy-royale-pass-narxini">Как проверить реальную цену Royale Pass в текущем сезоне?</h2>
      <p>Расчёт сойдётся, только если цена пасса верная. Скриншот из интернета, видео прошлого сезона или цена из старого события — не сегодняшнее предложение. Пасс с тем же названием в разные сезоны может стоить по-разному.</p>
      <Steps>
        <Step title={"Войдите в нужный аккаунт"}>тот, который будете пополнять и на который покупаете пасс. Если аккаунтов два, не перепутайте.</Step>
        <Step title={"Откройте окно пасса"}>раздел Royale Pass в игре. Название и место раздела могут меняться от версии к версии; официальная инструкция с названиями кнопок в этой статье не подтверждена.</Step>
        <Step title={"Определите тип пасса"}>в окне их может быть несколько. Запишите цену в UC именно у того типа, который собираетесь купить.</Step>
        <Step title={"Запишите баланс"}>сколько UC у вас сейчас.</Step>
        <Step title={"Вычтите"}>отнимите баланс от цены пасса и подберите пакет по таблице из следующего раздела.</Step>
        <Step title={"Проверьте ещё раз перед покупкой"}>когда UC придут, убедитесь, что цена в окне и выбранный тип пасса не изменились.</Step>
      </Steps>
      <Notice label={"Важно"}>Чем отличаются типы пасса (например, Elite и Elite Plus) — отдельная тема. Здесь разобран только расчёт UC для того пасса, который выбрали вы.</Notice>
      <h2 id="balansim-boshqacha-bolsa-chi-tayyor">Если баланс другой: готовая таблица расчёта</h2>
      <p>Все строки таблицы посчитаны для условной цены 720 UC. Если у вас другая цена, цифры изменятся, а формула останется той же.</p>
      <CompareTable
        headers={["Текущий баланс", "Нужно UC", "Самый короткий путь", "Останется после пасса", "Альтернатива"]}
        rows={[
          ["0", "720", "660 + 60", "0 UC", "—"],
          ["75", "645", "660", "15 UC", "2 × 325 → 5 UC"],
          ["200", "520", "660", "140 UC", "2 × 325 → 130 UC"],
          ["400", "320", "325", "5 UC", "—"],
          ["600", "120", "2 × 60", "0 UC", "325 → 205 UC"],
          ["700", "20", "60", "40 UC", "—"],
        ]}
      />
      <p>Правило из таблицы: берите самый маленький пакет или набор пакетов, который закрывает нужное количество UC. Если подходят оба варианта, сравните, какой дешевле, по ценам в боте.</p>
      <p>Например, при балансе 600 UC двух пакетов по 60 UC хватит ровно, без остатка. Если взять один 325, останется 205 UC. Хорошо, если вы собираетесь их на что-то потратить, иначе это лишний расход.</p>
      <h2 id="passdan-keyin-qolgan-uc-nima">Что будет с UC, которые останутся после пасса?</h2>
      <p>Остаток лежит на балансе и учитывается при следующей покупке. 15 UC или 5 UC из примера в следующем расчёте пойдут в часть формулы «текущий баланс».</p>
      <p>Поэтому и в следующий раз начинайте расчёт с точной цифры на балансе, а не с мысли «у меня ноль». Небольшой остаток иногда позволяет взять пакет поменьше. Например, если на следующий пасс нужно 330 UC, а у вас осталось 5 UC, хватит пакета 325 UC.</p>
      <p>UC нельзя передать другому игроку. Остаток тратится только на этом аккаунте.</p>
      <h2 id="yetishmagan-ucni-somda-qanday-toldiraman">Как докупить недостающие UC за сумы?</h2>
      <p>Когда расчёт готов, недостающие UC можно купить через GemPay за сумы. Для этого нужен только Player ID.</p>
      <Steps>
        <Step title={"Скопируйте Player ID"}>в PUBG Mobile он состоит из 10–11 цифр. Где его найти — в <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">инструкции о том, где находится Player ID</a>.</Step>
        <Step title={"Откройте GemPay"}><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">страницу PUBG Mobile</a> или <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. Поля для сервера нет, вводится только ID.</Step>
        <Step title={"Проверьте ник"}>бот бесплатно показывает ник. Продолжайте, только если он совпадает с ником в игре.</Step>
        <Step title={"Выберите пакет по расчёту"}>в примере один пакет 660 UC или два по 325 UC.</Step>
        <Step title={"Оплатите"}>UzCard, HUMO, Click, Uzum Bank или с баланса бота GemPay. Payme, Paynet и Visa/Mastercard для этой покупки не принимаются.</Step>
        <Step title={"Проверьте баланс"}>UC обычно приходят примерно за 2 минуты. Потом вернитесь в окно пасса и купите его.</Step>
      </Steps>
      <p>Пароль, SMS-код или данные для входа в аккаунт не запрашиваются. Цена указана в боте: перед оплатой ещё раз сверьте пакет и сумму.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены PUBG Mobile UC</a></p>
      <p>Полный порядок покупки и ответы на вопросы о первом заказе — в статье <Link href="/blog/pubg-mobile-uc-sotib-olish">«Как купить PUBG Mobile UC»</Link>.</p>
      <h2 id="royale-passni-ucsiz-togridan-togri">Можно ли купить Royale Pass напрямую, без UC?</h2>
      <p>В боте GemPay Royale Pass и WOW Coins есть как отдельные товары. Это не UC. Актуальный список и цены — в боте.</p>
      <p>Какой путь удобнее, зависит от ситуации:</p>
      <ul>
        <li><b>UC на балансе мало или нет совсем.</b> Посмотрите товар-пасс в боте. По описанию в боте проверьте, какой это тип пасса и к какому сезону он относится.</li>
        <li><b>Часть UC уже есть.</b> Если на балансе, как в примере, 75 UC, может оказаться выгоднее докупить недостающее и взять пасс в игре. Сравните по ценам в боте.</li>
      </ul>
      <p>Общее объяснение, что такое UC, как устроены пакеты и что даёт Royale Pass, есть в статье GemPay <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">«UC, пакеты и Royale Pass»</a>.</p>
      <p>Оплата Telegram Stars или обмен Stars на UC не подтверждены, поэтому такой способ не обещаем. Чем Stars отличаются от игровой валюты, читайте в статье <Link href="/blog/telegram-stars-sotish-premium-pubg-uc">«Продажа Telegram Stars и PUBG UC»</Link>.</p>
      <h2 id="hisob-togri-chiqib-pass-baribir">Расчёт верный, а пасс купить не получается — что делать?</h2>
      <p>Чаще всего дело не в расчёте, а в аккаунте или цене. Самые частые случаи:</p>
      <ul>
        <li><b>Аккаунт другой версии.</b> GemPay работает только с глобальной PUBG Mobile. Аккаунты PUBG Mobile KR и BGMI не поддерживаются.</li>
        <li><b>Неверный ID.</b> Если не проверить ник, UC могут уйти на чужой аккаунт, а оттуда их не перенести.</li>
        <li><b>Пасс для друга.</b> Передать свои UC другу нельзя. Пакет покупается заново на Player ID получателя.</li>
        <li><b>Цена изменилась.</b> Если вы считали по цене прошлого сезона, в окне может быть другая цифра. Откройте окно пасса заново и повторите расчёт с новой цифрой.</li>
        <li><b>Перепутан тип пасса.</b> Если в окне несколько типов, вы могли считать по цене другого.</li>
        <li><b>UC не пришли.</b> Сначала пройдите проверку из инструкции <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">«UC не пришли или ID не найден»</a>. Затем напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> с номером заказа. Не платите повторно: второй платёж не ускорит первый.</li>
      </ul>
      <p>Если заказ не выполнен, деньги полностью возвращаются в течение 3 рабочих дней. Зачисленные на счёт UC не возвращаются, поэтому проверяйте ID и пакет до оплаты.</p>
      <p>Те, кто обещает «бесплатные UC» и просит пароль, SMS-код или доступ к игровому аккаунту, — мошенники. Общий порядок для других игр — в статье <Link href="/blog/oyin-hisobini-toldirish">«Пополнение игрового счёта»</Link>.</p>
      <p>Если вы уже проверили цену пасса в своём аккаунте и всё посчитали: <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены PUBG Mobile UC</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "В окне RP написано 720 UC, на балансе 75. Какого пакета хватит?", answer: "Не хватает 645 UC: их закроет один пакет 660 UC, после пасса останется 15 UC. Подойдут и два пакета по 325 UC с остатком 5 UC. Что дешевле, решает цена в боте." },
  { question: "Заменят ли два пакета по 325 UC один пакет 660 UC?", answer: "Вместе они дают 650 UC, то есть на 10 UC меньше, чем 660. Если вам нужно 651–660 UC, двух пакетов по 325 не хватит." },
  { question: "Royale Pass стоит одинаково в каждом сезоне?", answer: "На это лучше не рассчитывать: цена может зависеть от сезона и типа пасса. Перед расчётом каждый раз открывайте окно пасса заново." },
  { question: "Входят ли бонусные UC в пакеты 325 и 660 UC?", answer: "Да. 325 = 300 + 25, 660 = 600 + 60, то есть число в названии пакета — это итог вместе с бонусом." },
  { question: "Как считать, если пасс стоит не 720 UC, а по-другому?", answer: "Возьмите цену, которую видите в своём аккаунте, и вычтите из неё баланс. Под получившееся число подберите самый маленький пакет или пару пакетов, которых хватит." },
  { question: "Можно ли передать UC другу, чтобы он купил Royale Pass?", answer: "Нет, UC не переходят от игрока к игроку. Купите пакет на Player ID друга, а ник, который покажет бот, сверьте с ним." },
  { question: "Можно ли купить UC на аккаунт PUBG Mobile KR или BGMI?", answer: "Через GemPay нельзя: поддерживается только глобальная версия PUBG Mobile." },
  { question: "Нужен ли пароль или SMS-код для пополнения UC?", answer: "Не нужен, достаточно Player ID из 10–11 цифр. Если кто-то просит пароль или код, прекращайте общение." },
  { question: "Пополнил UC, но на пасс всё равно не хватает. Что делать?", answer: "Проверьте, что UC зачислены и цена пасса не изменилась, и пересчитайте недостающую часть. Если UC вообще не пришли, не платите повторно — напишите в @StarsPaymeeSupport с номером заказа." },
  { question: "Не пропадут ли 15 UC, оставшиеся после пасса?", answer: "Нет, они останутся на балансе. При следующем расчёте прибавьте их к текущему балансу." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>The Royale Pass screen in the game shows the RP price in UC. Subtract your current UC balance from it. Say your pass costs 720 UC and you have 75 UC: you need 645 more. If you top up 660 UC, your balance becomes 735 UC, and 15 UC are left after you buy the pass. The 720 is only an example.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#pubg-rp-qancha-uc-turadi", label: "How much UC does PUBG RP cost, and how do I work out how many more I need?" },
          { href: "#pass-720-uc-balansda-75", label: "The pass costs 720 UC and I have 75 UC: which pack covers it?" },
          { href: "#bitta-660-uc-olgan-arzonmi", label: "Is one 660 UC pack cheaper than two 325 UC packs?" },
          { href: "#mavsumdagi-haqiqiy-royale-pass-narxini", label: "How do I check the actual Royale Pass price this season?" },
          { href: "#balansim-boshqacha-bolsa-chi-tayyor", label: "What if my balance is different? A ready-made table" },
          { href: "#passdan-keyin-qolgan-uc-nima", label: "What happens to the UC left over after the pass?" },
          { href: "#yetishmagan-ucni-somda-qanday-toldiraman", label: "How do I top up the missing UC in som?" },
          { href: "#royale-passni-ucsiz-togridan-togri", label: "Can I buy Royale Pass directly, without UC?" },
          { href: "#hisob-togri-chiqib-pass-baribir", label: "What if the maths is right but I still can’t buy the pass?" },
        ]}
      />
      <h2 id="pubg-rp-qancha-uc-turadi">How much UC does PUBG RP cost, and how do I work out how many more I need?</h2>
      <p>In this example, two 325 UC packs also cover it: 75 + 650 − 720 leaves 5 UC. Both options unlock the pass. They differ in two ways: how much you pay in som, and how much UC is left after the pass. Compare the price of one 660 UC pack with the total for two 325 UC packs. Both prices are shown in the bot.</p>
      <p>The calculation always uses one formula:</p>
      <Notice label={"UC needed = pass price − current balance"}>If the result is zero or negative, you don’t need to top up. Just buy the pass with the balance you have.</Notice>
      <p>Then pick the smallest pack, or pair of packs, that adds up to at least that number. Use the total in the pack name. It already includes the bonus UC.</p>
      <p>There’s no single Royale Pass price that applies to everyone. It can vary by season and by pass type. This article couldn’t confirm the current season’s price from an official source, so 720 UC is only there to show the maths. The number that matters is the one on the pass screen in your own account. The game’s official website is <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">pubgmobile.com</a>.</p>
      <h2 id="pass-720-uc-balansda-75">The pass costs 720 UC and I have 75 UC: which pack covers it?</h2>
      <p>You need 645 UC. The table shows the main options for this example.</p>
      <CompareTable
        headers={["Option", "UC added", "New balance", "Left after the pass", "Enough?"]}
        rows={[
          ["1 × 660 UC (600 + 60)", "660", "735", "15 UC", "Yes"],
          ["2 × 325 UC (300 + 25)", "650", "725", "5 UC", "Yes"],
          ["1 × 325 UC", "325", "400", "—", "No, 320 UC short"],
          ["1 × 1 800 UC (1 500 + 300)", "1 800", "1 875", "1 155 UC", "Yes, but more than the pass needs"],
        ]}
      />
      <p>The UC packs on the GemPay page are 60, 325 (300 + 25), 660 (600 + 60), 1 800 (1 500 + 300), 3 850 (3 000 + 850) and 8 100 (6 000 + 2 100) UC. The second number in brackets is the bonus. The provider updates the list from time to time, so check the bot for the current packs.</p>
      <p>Two 325 packs give you 10 UC less than one 660. In this example that doesn’t matter. But if you need anywhere from 651 to 660 UC, two 325s won’t be enough. In that case, buy one 660 or add a 60 UC pack to the two 325s.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="bitta-660-uc-olgan-arzonmi">Is one 660 UC pack cheaper than two 325 UC packs?</h2>
      <p>Only the price in som can answer that. This article doesn’t list som prices. Both packs are priced in the GemPay bot.</p>
      <p>To compare them, write down the two prices from the bot:</p>
      <ul>
        <li><b>A</b>: the price of the 325 UC pack;</li>
        <li><b>B</b>: the price of the 660 UC pack.</li>
      </ul>
      <p>If 2 × A is less than B, two 325s are cheaper, and you keep 5 UC. If 2 × A is equal to or more than B, buy one 660 and keep 15 UC.</p>
      <p>You can also work out the cost of a single UC: B ÷ 660 and A ÷ 325. Whichever result is smaller is the pack where UC costs less.</p>
      <p>There’s also a practical difference besides price:</p>
      <ul>
        <li><b>One order</b>: one payment, one wait, one result to check.</li>
        <li><b>Two orders</b>: you pay twice and check each pack arrived on its own. Keep both order numbers. If one is late, you’ll know which order it is.</li>
      </ul>
      <h2 id="mavsumdagi-haqiqiy-royale-pass-narxini">How do I check the actual Royale Pass price this season?</h2>
      <p>The maths only works with the right pass price. A screenshot online, a video from last season or a price from an old event isn’t today’s offer. A pass with the same name can cost different amounts in different seasons.</p>
      <Steps>
        <Step title={"Log in to the right account"}>the one you want to top up and buy the pass on. If you have a second account, don’t mix them up.</Step>
        <Step title={"Open the pass screen"}>go to the Royale Pass section in the game. Its name and location can change between versions. This article couldn’t confirm the exact button names from an official guide.</Step>
        <Step title={"Pick the pass type"}>the screen may show more than one type. Write down the UC price next to the one you want to buy.</Step>
        <Step title={"Note your balance"}>write down how much UC you have right now.</Step>
        <Step title={"Subtract"}>take your balance away from the pass price and choose a pack from the table in the next section.</Step>
        <Step title={"Check again before buying"}>once the UC arrives, make sure the price and the pass type you chose haven’t changed before you buy.</Step>
      </Steps>
      <Notice label={"Important"}>The difference between pass types (for example, Elite and Elite Plus) is a separate topic. This article only covers the UC maths for the pass you’ve chosen.</Notice>
      <h2 id="balansim-boshqacha-bolsa-chi-tayyor">What if my balance is different? A ready-made table</h2>
      <p>Every row in this table uses the example price of 720 UC. If your price is different, the numbers change, but the formula stays the same.</p>
      <CompareTable
        headers={["Current balance", "UC needed", "Shortest route", "Left after the pass", "Alternative"]}
        rows={[
          ["0", "720", "660 + 60", "0 UC", "—"],
          ["75", "645", "660", "15 UC", "2 × 325 → 5 UC"],
          ["200", "520", "660", "140 UC", "2 × 325 → 130 UC"],
          ["400", "320", "325", "5 UC", "—"],
          ["600", "120", "2 × 60", "0 UC", "325 → 205 UC"],
          ["700", "20", "60", "40 UC", "—"],
        ]}
      />
      <p>The rule from the table: buy the smallest pack, or combination of packs, that covers the UC you need. If two routes both work, compare them using the prices in the bot.</p>
      <p>For example, with 600 UC, two 60 UC packs cover the gap exactly, with nothing left over. If you buy one 325, you’ll keep 205 UC. That’s fine if you plan to spend it on something else. If not, you’ve overspent.</p>
      <h2 id="passdan-keyin-qolgan-uc-nima">What happens to the UC left over after the pass?</h2>
      <p>Leftover UC stays in your balance and counts towards your next purchase. The 15 UC or 5 UC from the example becomes part of the “current balance” in the formula next time.</p>
      <p>So next time, start from your exact balance instead of assuming you’re at zero. A small remainder can sometimes let you buy a smaller pack. For example, if the next pass needs 330 UC and you have 5 UC left, a 325 UC pack will do.</p>
      <p>UC can’t be transferred to another player. Any remainder can only be used on the same account.</p>
      <h2 id="yetishmagan-ucni-somda-qanday-toldiraman">How do I top up the missing UC in som?</h2>
      <p>Once you’ve done the maths, you can buy the missing UC in som through GemPay. All you need is your Player ID.</p>
      <Steps>
        <Step title={"Copy your Player ID"}>in PUBG Mobile it’s 10–11 digits long. To find it, see the <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">where to find your Player ID guide</a>.</Step>
        <Step title={"Open GemPay"}>use the <a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">PUBG Mobile page</a> or <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>. There’s no server field. You only enter the ID.</Step>
        <Step title={"Check the nickname"}>the bot shows the nickname for free. Only continue if it matches the one in the game.</Step>
        <Step title={"Choose the pack from your maths"}>in the example, one 660 UC pack or two 325 UC packs.</Step>
        <Step title={"Pay"}>with UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Payme, Paynet and Visa/Mastercard aren’t accepted for this purchase.</Step>
        <Step title={"Check your balance"}>UC usually arrives in about 2 minutes. Then go back to the pass screen and buy the pass.</Step>
      </Steps>
      <p>Nobody will ask for your password, SMS code or account login. The price is shown in the bot, so check the pack and amount once more before you pay.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">See PUBG Mobile UC packs and prices</a></p>
      <p>The full buying process and common first-order questions are covered in <Link href="/blog/oyin-hisobini-toldirish#pubgm">PUBG Mobile UC and Player ID guide</Link>.</p>
      <h2 id="royale-passni-ucsiz-togridan-togri">Can I buy Royale Pass directly, without UC?</h2>
      <p>The GemPay bot lists Royale Pass and WOW Coins as separate products. They aren’t UC. The current list and prices are in the bot.</p>
      <p>Which route is better depends on your situation:</p>
      <ul>
        <li><b>You have little or no UC.</b> Look at the pass product in the bot. Check its description to see which pass type and which season it covers.</li>
        <li><b>You already have some UC.</b> If you have 75 UC, as in the example, topping up the rest and buying the pass in the game may work out better. Compare using the prices in the bot.</li>
      </ul>
      <p>For a general overview of what UC is, how the packs work and what Royale Pass gives you, see GemPay’s article on <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">UC, packs and Royale Pass</a>.</p>
      <p>Paying with Telegram Stars, or exchanging Stars for UC, isn’t confirmed, so we don’t promise that option. For how Stars differ from in-game currency, read <Link href="/blog/telegram-stars-sotish-premium-pubg-uc">Selling Telegram Stars and PUBG UC</Link>.</p>
      <h2 id="hisob-togri-chiqib-pass-baribir">What if the maths is right but I still can’t buy the pass?</h2>
      <p>Usually the problem is the account or the price, not the maths. The most common cases:</p>
      <ul>
        <li><b>Wrong version of the game.</b> GemPay only works with global PUBG Mobile. PUBG Mobile KR and BGMI accounts aren’t supported.</li>
        <li><b>Wrong ID.</b> If you don’t check the nickname, the UC can land on someone else’s account, and it can’t be moved back.</li>
        <li><b>A pass for a friend.</b> You can’t transfer your UC to a friend. Buy a new pack for their Player ID.</li>
        <li><b>The price changed.</b> If you used last season’s price, the number on the screen may be different. Open the pass screen again and redo the formula with the new number.</li>
        <li><b>Mixed-up pass types.</b> If the screen shows more than one type, you may have used the price of a different one.</li>
        <li><b>The UC didn’t arrive.</b> First go through the checks in the <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">UC didn’t arrive or ID not found</a> guide. Then message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number. Don’t pay again: a second payment won’t speed up the first.</li>
      </ul>
      <p>If an order isn’t completed, you get a full refund within 3 working days. UC that has already reached your account isn’t refunded, so check your ID and pack before you pay.</p>
      <p>Anyone who promises “free UC” and asks for your password, SMS code or game account login is a scammer. For the general process for other games, see <Link href="/blog/oyin-hisobini-toldirish">Topping up a game account</Link>.</p>
      <p>Checked the pass price in your account and done the maths? <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">See PUBG Mobile UC packs and prices</a>.</p>
    </>
  );
}

const faqEn = [
  { question: "The RP screen says 720 UC and I have 75. Which pack covers it?", answer: "You’re 645 UC short. One 660 UC pack covers that and leaves 15 UC after you buy the pass. Two 325 UC packs also work and leave 5 UC. The bot’s prices decide which is cheaper." },
  { question: "Can two 325 UC packs replace one 660 UC pack?", answer: "Together they give 650 UC, which is 10 UC less than 660. If you need 651–660 UC, two 325s won’t be enough." },
  { question: "Is the Royale Pass price the same every season?", answer: "Don’t count on it. The price can vary by season and pass type, so open the pass screen fresh each time before you work it out." },
  { question: "Does the bonus UC in the 325 and 660 packs count?", answer: "Yes. 325 is 300 + 25 and 660 is 600 + 60, so the number in the pack name is the total with the bonus included." },
  { question: "What if my pass doesn’t cost 720? How do I work it out?", answer: "Take the price shown in your account and subtract your balance. Then choose the smallest pack or pair of packs that covers the result." },
  { question: "Can I send my UC to a friend so they can buy Royale Pass?", answer: "No, UC can’t move from one player to another. Buy the pack for your friend’s Player ID, and ask them to confirm the nickname the bot shows." },
  { question: "Can I buy UC for a PUBG Mobile KR or BGMI account?", answer: "Not through GemPay. Only global PUBG Mobile is supported." },
  { question: "Do I need a password or SMS code to top up UC?", answer: "No, your 10–11 digit Player ID is enough. If someone asks for a password or code, stop talking to them." },
  { question: "I topped up UC but still don’t have enough for the pass. What now?", answer: "Check that the UC arrived and the pass price hasn’t changed, then recalculate the shortfall. If the UC never arrived, don’t pay again. Message @StarsPaymeeSupport with your order number." },
  { question: "Will the 15 UC left after the pass disappear?", answer: "No, it stays in your balance. Count it as part of your current balance when you work out your next purchase." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keywords: ["pubg rp qancha uc","royal pass narxi","rp uchun qancha uc","royale pass uchun qancha uc kerak","pubg royale pass uc hisoblash","660 uc yoki 325 uc","pubg uc somda","сколько uc нужно на royale pass","royale pass цена uc","сколько стоит рп в пабг","pubg mobile uc купить узбекистан"],
  howToSteps: [
    { name: "Kerakli akkauntga kiring", text: "UC to‘ldirmoqchi va passni olmoqchi bo‘lgan akkauntingizga. Ikkinchi akkaunt bo‘lsa, ularni chalkashtirmang." },
    { name: "Pass oynasini oching", text: "o‘yindagi Royale Pass bo‘limiga kiring. Bo‘lim nomi va joyi versiyaga qarab o‘zgarishi mumkin, tugma nomlari bo‘yicha rasmiy qo‘llanma bu maqolada tasdiqlanmagan." },
    { name: "Pass turini aniqlang", text: "oynada bir nechta tur bo‘lishi mumkin. Aynan o‘zingiz olmoqchi bo‘lgan tur yonidagi UC narxini yozib oling." },
    { name: "Balansni yozib oling", text: "hozirgi UC miqdorini." },
    { name: "Ayiring", text: "pass narxidan balansni ayiring va keyingi bo‘limdagi jadvaldan paket tanlang." },
    { name: "Xarid oldidan qayta qarang", text: "UC tushgach, passni olishdan oldin oynadagi narx va tanlangan tur o‘zgarmaganiga ishonch hosil qiling." },
  ],
  locales: {
    uz: {
      title: "PUBG RP qancha UC: Royale Pass uchun yana nechta UC kerak?",
      excerpt: "Royale Pass uchun kerakli UC — oynadagi narx minus balansingiz: pass 720 UC, hisobda 75 UC bo‘lsa, yana 645 UC kerak. Maqolada 660 va 2 × 325 UC taqqoslanadi, hisob jadvali va so‘mda to‘ldirish tartibi bor.",
      metaTitle: "PUBG RP qancha UC: Royale Pass uchun yana nechta UC kerak?",
      metaDescription: "Royale Pass uchun kerakli UC — oynadagi narx minus balansingiz: pass 720 UC, hisobda 75 UC bo‘lsa, yana 645 UC kerak.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько UC стоит Royale Pass в PUBG Mobile и сколько ещё докупить?",
      excerpt: "Нужно UC на Royale Pass = цена в окне минус баланс: пасс за 720 UC при 75 UC на счёте — докупить 645 UC. Сравниваем 660 и 2 × 325 UC, даём таблицу расчёта и порядок пополнения в сумах.",
      metaTitle: "Сколько UC стоит Royale Pass в PUBG Mobile",
      metaDescription: "Нужно UC на Royale Pass = цена в окне минус баланс: пасс за 720 UC при 75 UC на счёте — докупить 645 UC.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "PUBG RP cost in UC: how many more UC do you need for Royale Pass?",
      excerpt: "To work out the UC you still need for Royale Pass, subtract your balance from the price on the pass screen. This guide compares 660 with 2 × 325 UC and includes a ready-made table and steps to top up in som.",
      metaTitle: "PUBG RP cost in UC: how many more UC do you need for Royale",
      metaDescription: "To work out the UC you still need for Royale Pass, subtract your balance from the price on the pass screen.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
