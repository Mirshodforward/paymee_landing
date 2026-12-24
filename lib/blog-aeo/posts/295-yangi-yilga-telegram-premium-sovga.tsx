import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "yangi-yilga-telegram-premium-sovga";

/**
 * Yangi yilga uch kishiga Premium sovg‘a. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 22-si.
 *
 * Niyat: «uch do‘stga qancha ketadi va 00:00 da qanday yetib boradi». №13 (username orqali sovg‘a), №175 (taymer
 * qanday ishlaydi) va №167 (Premium bor odamga sovg‘a) boshqa savollarga javob beradi, shuning uchun u yerdagi
 * qadamlar bu yerda takrorlanmaydi, havola qilinadi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): narxlar `lib/products.ts`dan; rejalashtirish shartlari do‘konning ochiq
 * /api/scheduled-gift/config manzilidan (7 kungacha 0%, 90 kungacha 5%, 365 kungacha 12%, kamida 15 daqiqa oldin);
 * tugma nomlari /gift-schedule sahifasining o‘zidan uch tilda; muddat 3/6/12 oy telegram.org/faq_premium dan;
 * to‘lovdan keyingi va yetkazilgandagi bot xabarlari hamda o‘yinchoq hisobi bot kodidan; bekor qilish tugmasi yo‘q;
 * 24-dekabrdagi kechikish @StarsPaymee kanalidagi 304-postdan. Aksiya («Sovg‘a archasi») 2027-01-07 da tugaydi:
 * keyingi yil shu bo‘limni yangilash yoki olib tashlash kerak.
 */
const TG_PREMIUM_FAQ = "https://telegram.org/faq_premium";
const DELAY_POST = "https://t.me/StarsPaymee/304";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");
/** Do‘kondagi «Muddat ustamasi»: 100 so‘mgacha yaxlitlanadi. */
const early = (base: number, percent: number) => Math.round((base * (100 + percent)) / 10_000) * 100;

const add = (items: number[]) => items.reduce((a, b) => a + b, 0);
const online = (items: number[]) => add(items.map(gatewayPriceUzs));
const SETS = [
  [P3, P3, P3],
  [P3, P3, P6],
  [P6, P6, P6],
  [P12, P12, P12],
];
const setRows = (labels: string[], l: AeoUiLocale) =>
  SETS.map((s, i) => [labels[i], sum(add(s), l), sum(online(s), l)]);
const THREE = SETS[0];
const EXTRA = online(THREE) - add(THREE);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Bo‘limni oching", text: "StarsPaymee do‘koniga @StarsPaymee_bot orqali kiring. «Sovg‘alar» bo‘limida «Rejalashtirilgan sovg‘a»ni bosing." },
  { name: "Premium’ni tanlang", text: "«Nima yuborasiz?» qismida Premium’ni, keyin 3, 6 yoki 12 oyni belgilang." },
  { name: "Do‘stingizni yozing", text: "«Kimga?» maydoniga @username’ini kiriting. Sovg‘a aynan shu nomga boradi." },
  { name: "1-yanvar, 00:00 ni qo‘ying", text: "«Sana»dan 1-yanvarni, «Vaqt»dan 00:00 ni tanlang. Tagida yetkazishgacha qolgan vaqt sanala boshlaydi." },
  { name: "Tabrik yozing", text: "Matn sovg‘adan keyin alohida xabar bo‘lib boradi, oxirida @username’ingiz turadi. Username’ingiz bo‘lmasa, ismingizni o‘zingiz yozib qo‘ying." },
  { name: "Shartlarni belgilab, to‘lang", text: "«Kafolat shartlarini o‘qidim va qabul qilaman»ni belgilang, «Rejalashtirish»ni bosing va to‘lov usulini tanlang." },
];

function UzAnswer() {
  return <p><b>Uch do‘stga 3 oylik Premium QR yoki karta o‘tkazmasi bilan {sum(add(THREE), "uz")} turadi.</b> Click, Payme, Uzum yoki Paynet’da jami {sum(online(THREE), "uz")} bo‘ladi. Har bir do‘stga alohida buyurtma ochasiz. Pulni hozir to‘lab, sovg‘ani 1-yanvar soat 00:00 ga qo‘ysa bo‘ladi: 25-dekabrdan boshlab buning qo‘shimcha haqi yo‘q.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#narx", label: "Uch kishiga Premium qancha turadi?" },
          { href: "#yarim-tun", label: "Sovg‘a 1-yanvar soat 00:00 da borishi uchun" },
          { href: "#tolov", label: "Uchta buyurtmani qanday to‘lash kerak?" },
          { href: "#royxat", label: "Adashmaslik uchun qisqa ro‘yxat" },
          { href: "#premium-bor", label: "Do‘stimda Premium bor. Nima beraman?" },
          { href: "#tabrik", label: "Tayyor tabriklar" },
          { href: "#oxirgi-kun", label: "31-dekabrda ulguramanmi?" },
          { href: "#bekor", label: "Fikrimdan qaytsam, pul qaytadimi?" },
        ]}
      />
      <h2 id="narx">Uch kishiga Premium qancha turadi?</h2>
      <p>Bu ikki narsaga bog‘liq: necha oylik olasiz va qanday to‘laysiz. QR-kod, Uzcard/Humo o‘tkazmasi va StarsPaymee’dagi balansda ustama yo‘q. Click, Payme, Uzum va Paynet narxga 12% qo‘shadi.</p>
      <CompareTable
        headers={["Uchta sovg‘a", "QR yoki karta o‘tkazmasi", "Click, Payme, Uzum, Paynet"]}
        rows={setRows(["Uchalasiga 3 oylik", "Ikkitasiga 3 oylik, bittasiga 6 oylik", "Uchalasiga 6 oylik", "Uchalasiga 12 oylik"], "uz")}
      />
      <p>Uchta 3 oylikni Click o‘rniga QR bilan to‘lasangiz, {sum(EXTRA, "uz")} yoningizda qoladi. Sovg‘aning o‘zi esa bir xil.</p>
      <p>Do‘stlaringiz soni boshqacha bo‘lsa, bitta narxni songa ko‘paytiring. Ikki kishiga 3 oylik {sum(2 * P3, "uz")}, besh kishiga {sum(5 * P3, "uz")} bo‘ladi. Har bir muddatning oyiga qanchadan tushishi <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">Premium narxlari</Link> maqolasida.</p>
      <h3>Kimga necha oy?</h3>
      <ul>
        <li><b>Premium’ni birinchi marta sinaydigan do‘stga:</b> 3 oylik.</li>
        <li><b>Kanal yuritadigan yoki katta fayl yuboradigan do‘stga:</b> 6 oylik. Farqi {sum(P6 - P3, "uz")}.</li>
        <li><b>Eng yaqin odamingizga:</b> 12 oylik. U keyingi Yangi yilgacha yetadi.</li>
      </ul>
      <p>Sovg‘a uchun 1 oylik muddat yo‘q. Telegram’ning o‘zi ham Premium’ni <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">faqat 3, 6 yoki 12 oyga</a> sovg‘a qilishga ruxsat beradi. 3 va 6 oylik orasida ikkilansangiz, <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">ikkalasining hisobi</Link>ni ko‘ring.</p>

      <h2 id="yarim-tun">Sovg‘a 1-yanvar soat 00:00 da borishi uchun nima qilaman?</h2>
      <p>StarsPaymee do‘konida «Rejalashtirilgan sovg‘a» bo‘limi bor. Pulni hozir to‘laysiz, sovg‘a esa siz qo‘ygan daqiqada o‘zi ketadi. Yarim tunda telefon poylab o‘tirmaysiz.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Ikkinchi va uchinchi do‘stingiz uchun shu qadamlarni qaytaring. Bitta buyurtma bitta odamga ketadi. Bayram kechasi Telegram band bo‘lsa, sovg‘a 5–10 daqiqa kechikishi mumkin.</p>
      <Notice label={"Sanada adashmang"}>Yangi yil kechasi uchun sana <b>1-yanvar</b> bo‘ladi. 31-dekabr 00:00 ni qo‘ysangiz, sovg‘a bir kun erta, 30-dekabrdan 31-dekabrga o‘tar kechasi boradi.</Notice>
      <InlineCta text={"«Rejalashtirilgan sovg‘a» do‘konning sovg‘alar bo‘limida"} product={{ kind: "section", key: "gifts" }} />
      <h3>Oldindan qo‘yish pullikmi?</h3>
      <p>Yetkazishgacha 7 kun yoki undan kam qolgan bo‘lsa, yo‘q. Undan uzoqroq muddatga «Muddat ustamasi» qo‘shiladi:</p>
      <CompareTable
        headers={["Yetkazishgacha", "Ustama", "3 oylik Premium"]}
        rows={[
          ["7 kungacha", "Yo‘q", sum(P3, "uz")],
          ["7 kundan 90 kungacha", "5%", sum(early(P3, 5), "uz")],
          ["90 kundan 365 kungacha", "12%", sum(early(P3, 12), "uz")],
        ]}
      />
      <p>Demak, Yangi yil sovg‘asini 25-dekabrdan boshlab qo‘ygan odam ustama to‘lamaydi. To‘lagan kuningizdagi narx qotib qoladi: keyin qimmatlashsa ham, sizdan yana pul so‘ralmaydi.</p>
      <h3>Do‘stingiz boshqa davlatda bo‘lsa</h3>
      <p>Do‘kon soatni sizning telefoningizdan oladi. Do‘stingizda ham yarim tun bo‘lsin desangiz, O‘zbekistondan turib shu vaqtni qo‘ying:</p>
      <CompareTable
        headers={["Do‘stingiz qayerda", "Toshkent vaqti bilan"]}
        rows={[
          ["Seul", "31-dekabr, 20:00"],
          ["Dubay", "1-yanvar, 01:00"],
          ["Moskva, Istanbul", "1-yanvar, 02:00"],
          ["Berlin, Varshava", "1-yanvar, 04:00"],
          ["Nyu-York", "1-yanvar, 10:00"],
        ]}
      />
      <p>O‘zingiz chet elda, do‘stingiz O‘zbekistonda bo‘lsa, o‘zingiz turgan joyning soatini qo‘ying: Moskvada 31-dekabr 22:00, Seulda 1-yanvar 04:00.</p>
      <p>Taymerning qolgan imkoniyatlari <Link href="/blog/taymer-bilan-sovga-yuborish">taymerli sovg‘a</Link> maqolasida yozilgan.</p>

      <h2 id="tolov">Uchta buyurtmani qanday to‘lash kerak?</h2>
      <p>Birma-bir. Buyurtma oching, to‘lang, tasdiqni kuting, keyin keyingisiga o‘ting. Uchta tuzoq bor:</p>
      <ul>
        <li><b>Hammasini bitta o‘tkazmada yubormang.</b> Do‘kon buyurtmani summasidan taniydi. {sum(add(THREE), "uz")}ni birdan o‘tkazsangiz, tizim uni birorta buyurtmaga bog‘lay olmaydi.</li>
        <li><b>Summani ekrandan ko‘chiring.</b> QR va karta o‘tkazmasida u {sum(P3, "uz")}dan biroz kam chiqishi mumkin, masalan {sum(P3 - 100, "uz")}. Aynan ko‘rsatilgan raqamni yuboring.</li>
        <li><b>Vaqtni kuzating.</b> QR va karta o‘tkazmasiga 8 daqiqa, Click, Payme, Uzum va Paynet’ga 30 daqiqa beriladi. Uchta buyurtmani birdan ochib qo‘ysangiz, vaqt uchalasida ham ketaveradi. Vaqti o‘tgan buyurtmaga pul o‘tkazmang, yangisini oching.</li>
      </ul>
      <p>Pul tushgach, bot sovg‘a qachon va kimga borishini yozib yuboradi. O‘sha xabarni ko‘rmaguningizcha keyingi buyurtmani ochmang. Click va Payme faqat O‘zbekiston internetidan ishlaydi, VPN’ni o‘chirib qo‘ying.</p>
      <h3>Xarid «Sovg‘a archasi»ga ham hisoblanadi</h3>
      <p>Do‘konda 2027-yil 7-yanvargacha «Sovg‘a archasi» aksiyasi bor. Premium’ga ketgan har {sum(10_000, "uz")}ga bitta o‘yinchoq beriladi, 25 ta o‘yinchoq bitta sovg‘a qutisiga aylanadi. Uchta 3 oylikni QR yoki karta o‘tkazmasi bilan olsangiz, {Math.floor(add(THREE) / 10_000)} ta o‘yinchoq yig‘iladi, ya’ni bitta quti sizniki. Qatnashish uchun aksiya sahifasida qoidalarga rozilik berasiz. Rejalashtirilgan sovg‘a hisobga yetkazilgandan keyin qo‘shiladi.</p>

      <h2 id="royxat">Adashmaslik uchun qisqa ro‘yxat</h2>
      <p>Uchta buyurtmada biriga ikki marta yuborib, boshqasini unutib qo‘yish oson. Telefoningiz eslatmasiga shunday jadval yozib oling:</p>
      <CompareTable
        headers={["Kimga", "Muddat", "Premium’i bormi?", "Holati"]}
        rows={[
          ["Aziz, @aziz…", "3 oy", "Yo‘q", "To‘landi, buyurtma raqami yozildi"],
          ["Nilufar, @nilu…", "6 oy", "Bor", "Premium o‘rniga Stars beraman"],
          ["Kamol, username’i yo‘q", "3 oy", "Yo‘q", "Username ochishini so‘radim"],
        ]}
      />
      <p>To‘lashdan oldin har bir do‘st bo‘yicha to‘rtta savolga javob bering:</p>
      <ul>
        <li>Username’i umuman bormi? Bo‘lmasa, Telegram sozlamalarida bittasini ochishini so‘rang.</li>
        <li>Username to‘g‘rimi? Uni Telegram qidiruvida oching, ismi va suratiga qarang.</li>
        <li>Premium’i yo‘qmi? Ismi yonida yulduzcha yoki emoji tursa, Premium’i bor.</li>
        <li>1-yanvargacha username’ini almashtirmaydimi? Eski nomga qo‘yilgan sovg‘a uni topolmaydi.</li>
      </ul>
      <p>Username’ni tekshirish va oddiy sovg‘a yuborish qadamlari <Link href="/blog/telegram-premium-sovga-username-orqali">Premium’ni username orqali sovg‘a qilish</Link> maqolasida batafsil ko‘rsatilgan.</p>

      <h2 id="premium-bor">Do‘stimda Premium bor. Nima beraman?</h2>
      <p>Stars yoki oddiy Telegram sovg‘asini bering. Premium’i bor akkauntga do‘kon Premium buyurtmasini ochmaydi, pul ham yechilmaydi. Stars’ni esa xuddi shu «Rejalashtirilgan sovg‘a» sahifasida 1-yanvar 00:00 ga qo‘yish mumkin.</p>
      <p>Yangi yil arafasida unga boshqa odam ham Premium sovg‘a qilib ulgurishi mumkin. Unda sizniki yetkazilmaydi va do‘kon kafolatiga ko‘ra pul balansingizga to‘liq qaytadi. Boshqa holatlar <Link href="/blog/premium-bor-odamga-premium-sovga">Premium’i bor odamga sovg‘a</Link> maqolasida.</p>

      <h2 id="tabrik">Tayyor tabriklar</h2>
      <p>«Tabrik matni» maydoniga 500 belgigacha yozsa bo‘ladi. Yoqqanini ko‘chirib, ismni almashtiring:</p>
      <ul>
        <li><b>Yaqin do‘stga:</b> Aziz, Yangi yil muborak! 2027 senga sog‘liq, kulgi va yaxshi daromad olib kelsin. Premium mendan 🎄</li>
        <li><b>Singlingizga:</b> Bayraming bilan, Nilufar! Endi istagan stikeringni yuboraver.</li>
        <li><b>Hamkasbingizga:</b> Yangi yilingiz bilan! Birga ishlayotganimizdan xursandman, yangi yilda ham shunday davom etsin.</li>
        <li><b>Sinfdoshingizga:</b> Yangi yil muborak! 2027-yilda ko‘proq ko‘rishaylik.</li>
        <li><b>Uzoqdagi do‘stga:</b> Oramiz uzoq bo‘lsa ham, sovg‘am yetib bordi. Yangi yiling bilan!</li>
        <li><b>Hazil bilan:</b> Qorbobo band ekan, sovg‘ani mendan berib yubordi 🎅</li>
      </ul>
      <p>Tabrik sizning akkauntingizdan emas, do‘konning xizmat akkauntidan keladi. U «Sizga sovg‘a keldi» degan qator bilan boshlanadi, oxirida @username’ingiz turgani uchun kimdanligi bilinadi. «Anonim yuborish»ni belgilasangiz, tabrik yuborilmaydi va kim sovg‘a qilgani sir qoladi. Do‘stingiz notanishlardan xabar olishni yopgan bo‘lsa, tabrik bormasligi mumkin, lekin Premium baribir yetadi.</p>

      <h2 id="oxirgi-kun">31-dekabrda ulguramanmi?</h2>
      <p>Ha, lekin uchinchi buyurtma ham Toshkent vaqti bilan 23:45 gacha ochilishi kerak, shuning uchun 23:00 dan kechikmay boshlang. Do‘kon rejani kamida 15 daqiqa oldin qabul qiladi. Undan keyin Premium’ni oddiy yo‘l bilan yuboring: to‘lovdan keyin u odatda 5 soniyadan 2 daqiqagacha bo‘lgan vaqtda yetib boradi.</p>
      <p>Lekin oxirgi soatga qoldirmang. 24-dekabrda yangi sovg‘a chiqib, Telegram haddan tashqari band bo‘lgan va Stars bilan Premium <a href={DELAY_POST} target="_blank" rel="noopener noreferrer">5–10 daqiqa kechikib</a> tushgan edi. Bayram kechasi ham shunday bo‘lishi mumkin.</p>

      <h2 id="bekor">Fikrimdan qaytsam, pul qaytadimi?</h2>
      <p>Ha, sovg‘a hali yetkazilmagan bo‘lsa. Do‘konda bekor qilish tugmasi yo‘q, shuning uchun buyurtma raqamini <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga oldinroq yozing. Pul kartaga emas, do‘kondagi balansingizga to‘liq qaytadi va uni istalgan xizmatga ishlatasiz.</p>
      <p>Yetkazilgan Premium esa qaytarilmaydi. Username’da bitta harf xato bo‘lib, bunday nomli odam haqiqatan bor bo‘lsa, sovg‘a o‘shaniki bo‘ladi. Shuning uchun yuqoridagi to‘rtta savolga to‘lashdan oldin javob bering.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: TG_PREMIUM_FAQ, label: "Telegram Premium: savol-javoblar", note: "rasmiy sahifa, ingliz tilida" },
          { href: DELAY_POST, label: "StarsPaymee kanali: 24-dekabrdagi kechikish haqida" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Sovg‘a yetib borganini qayerdan bilaman?", answer: "Bot sizga xabar yozadi: nima, kimga va qachon yetkazilgani ko‘rsatiladi. Tabrik bormay qolgan bo‘lsa, buni ham aytadi." },
  { question: "Biriga 3 oylik, boshqasiga 12 oylik qilsam bo‘ladimi?", answer: `Ha, buyurtmalar bir-biriga bog‘liq emas. Masalan, ikkita 3 oylik va bitta 12 oylik QR bilan ${sum(2 * P3 + P12, "uz")} bo‘ladi.` },
  { question: "Do‘stimning paroli yoki telefon raqami kerakmi?", answer: "Yo‘q, @username’i yetadi. Parol yoki Telegram kirish kodini so‘ragan odamga ishonmang." },
  { question: "Premium muddati qachondan sanaladi?", answer: "Sovg‘a yetgan paytdan. 1-yanvar soat 00:00 da borgan 3 oylik Premium aprel boshigacha ishlaydi." },
  { question: "Do‘stim sovg‘ani o‘zi yoqishi kerakmi?", answer: "Yo‘q. Premium akkauntiga o‘zi tushadi, bu haqda unga Telegram xabar beradi." },
  { question: "Rossiyadaman. Rubl bilan to‘lasam bo‘ladimi?", answer: "Ha. To‘lov ro‘yxatida СБП bor, summa rublda chiqadi. Click va Payme chet eldan ochilmaydi." },
  { question: "Tabrikni keyin o‘zgartirsam bo‘ladimi?", answer: "To‘lovdan keyin matnni o‘zingiz tahrirlay olmaysiz. Xato ketgan bo‘lsa, yetkazish vaqtidan oldin @StarsPaymeeSupport’ga buyurtma raqami bilan yozing." },
  { question: "To‘ladim, botdan xabar kelmadi. Nima qilaman?", answer: "Qayta to‘lamang. Do‘kondagi «Buyurtmalar» bo‘limida holatini ko‘ring. Yangilanmasa, chek va buyurtma raqamini @StarsPaymeeSupport’ga yuboring." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте раздел", text: "Откройте магазин StarsPaymee через @StarsPaymee_bot. В разделе «Подарки» нажмите «Отложенный подарок»." },
  { name: "Выберите Premium", text: "В блоке «Что отправляем?» отметьте Premium, затем 3, 6 или 12 месяцев." },
  { name: "Укажите друга", text: "В поле «Кому?» введите его @username. Подарок уйдёт именно на это имя." },
  { name: "Поставьте 1 января, 00:00", text: "В поле «Дата» выберите 1 января, в поле «Время» — 00:00. Ниже начнётся отсчёт до доставки." },
  { name: "Напишите поздравление", text: "Текст придёт после подарка отдельным сообщением, в конце будет ваш @username. Если у вас его нет, подпишитесь именем в самом тексте." },
  { name: "Примите условия и оплатите", text: "Отметьте «Я прочитал(а) условия гарантии и принимаю их», нажмите «Запланировать» и выберите способ оплаты." },
];

function RuAnswer() {
  return <p><b>Telegram Premium на 3 месяца для троих друзей стоит {sum(add(THREE), "ru")} при оплате по QR или переводом на карту.</b> Через Click, Payme, Uzum или Paynet выйдет {sum(online(THREE), "ru")}. На каждого друга нужен отдельный заказ. Заплатить можно сейчас, а доставку назначить на 1 января, 00:00: с 25 декабря доплаты за это нет.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#narx", label: "Сколько стоит Premium для троих?" },
          { href: "#yarim-tun", label: "Как сделать, чтобы подарок пришёл 1 января в 00:00" },
          { href: "#tolov", label: "Как оплатить три заказа?" },
          { href: "#royxat", label: "Короткий список, чтобы никого не забыть" },
          { href: "#premium-bor", label: "У друга уже есть Premium. Что подарить?" },
          { href: "#tabrik", label: "Готовые поздравления" },
          { href: "#oxirgi-kun", label: "Успею ли я 31 декабря?" },
          { href: "#bekor", label: "Вернут ли деньги, если я передумаю?" },
        ]}
      />
      <h2 id="narx">Сколько стоит Premium для троих?</h2>
      <p>Сумма зависит от срока и способа оплаты. При оплате по QR-коду, переводом с Uzcard/Humo и с баланса в StarsPaymee доплаты нет. Click, Payme, Uzum и Paynet добавляют к цене 12%.</p>
      <CompareTable
        headers={["Три подарка", "QR или перевод на карту", "Click, Payme, Uzum, Paynet"]}
        rows={setRows(["Всем на 3 месяца", "Двоим на 3 месяца, одному на 6", "Всем на 6 месяцев", "Всем на 12 месяцев"], "ru")}
      />
      <p>Если оплатить три подписки на 3 месяца по QR, а не через Click, у вас останется {sum(EXTRA, "ru")}. Сам подарок при этом один и тот же.</p>
      <p>Друзей больше или меньше? Умножьте цену одной подписки на их число. Для двоих 3 месяца обойдутся в {sum(2 * P3, "ru")}, для пятерых — в {sum(5 * P3, "ru")}. Сколько выходит в месяц при каждом сроке, смотрите в статье <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">о ценах на Premium</Link>.</p>
      <h3>Кому какой срок?</h3>
      <ul>
        <li><b>Другу, который попробует Premium впервые:</b> 3 месяца.</li>
        <li><b>Тому, кто ведёт канал или пересылает большие файлы:</b> 6 месяцев. Разница — {sum(P6 - P3, "ru")}.</li>
        <li><b>Самому близкому человеку:</b> 12 месяцев. Хватит до следующего Нового года.</li>
      </ul>
      <p>Подарить Premium на 1 месяц нельзя. Сам Telegram тоже разрешает дарить подписку <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">только на 3, 6 или 12 месяцев</a>. Не можете выбрать между 3 и 6 месяцами? Посмотрите <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">сравнение этих двух сроков</Link>.</p>

      <h2 id="yarim-tun">Как сделать, чтобы подарок пришёл 1 января в 00:00?</h2>
      <p>В магазине StarsPaymee есть раздел «Отложенный подарок». Вы платите сейчас, а подарок уходит сам в назначенную минуту. Караулить полночь с телефоном не придётся.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Для второго и третьего друга повторите те же шаги. Один заказ — один получатель. Если в праздничную ночь Telegram будет перегружен, подарок может опоздать на 5–10 минут.</p>
      <Notice label={"Не ошибитесь с датой"}>Для новогодней ночи нужна дата <b>1 января</b>. Если поставить 31 декабря, 00:00, подарок придёт на сутки раньше, в ночь с 30 на 31 декабря.</Notice>
      <InlineCta text={"«Отложенный подарок» находится в разделе подарков"} product={{ kind: "section", key: "gifts" }} />
      <h3>Нужно ли доплачивать за отложенную доставку?</h3>
      <p>Если до доставки 7 дней или меньше — нет. На более долгий срок добавляется «Наценка за срок»:</p>
      <CompareTable
        headers={["До доставки", "Наценка", "Premium на 3 месяца"]}
        rows={[
          ["До 7 дней", "Нет", sum(P3, "ru")],
          ["От 7 до 90 дней", "5%", sum(early(P3, 5), "ru")],
          ["От 90 до 365 дней", "12%", sum(early(P3, 12), "ru")],
        ]}
      />
      <p>Значит, начиная с 25 декабря новогодний подарок можно запланировать без наценки. Цена фиксируется в день оплаты: если потом она вырастет, доплачивать не нужно.</p>
      <h3>Если друг живёт в другой стране</h3>
      <p>Магазин берёт время с вашего телефона. Если вы в Узбекистане, а подарок нужен к полуночи у друга, поставьте:</p>
      <CompareTable
        headers={["Где живёт друг", "Время по Ташкенту"]}
        rows={[
          ["Сеул", "31 декабря, 20:00"],
          ["Дубай", "1 января, 01:00"],
          ["Москва, Стамбул", "1 января, 02:00"],
          ["Берлин, Варшава", "1 января, 04:00"],
          ["Нью-Йорк", "1 января, 10:00"],
        ]}
      />
      <p>Если вы за границей, а друг в Узбекистане, ставьте своё местное время: 31 декабря, 22:00 в Москве или 14:00 в Нью-Йорке.</p>
      <p>Остальные возможности таймера описаны в статье <Link href="/blog/taymer-bilan-sovga-yuborish">о подарке по расписанию</Link>.</p>

      <h2 id="tolov">Как оплатить три заказа?</h2>
      <p>По одному. Оформите заказ, оплатите его, дождитесь подтверждения и только потом переходите к следующему. Ошибиться можно в трёх местах:</p>
      <ul>
        <li><b>Не платите за всё одним переводом.</b> Магазин узнаёт заказ по сумме. Если отправить {sum(add(THREE), "ru")} разом, система не свяжет их ни с одним заказом.</li>
        <li><b>Копируйте сумму с экрана.</b> При оплате по QR или переводом она бывает чуть меньше {sum(P3, "ru")}, например {sum(P3 - 100, "ru")}. Отправляйте ровно то, что показано.</li>
        <li><b>Следите за временем.</b> На QR и перевод даётся 8 минут, на Click, Payme, Uzum и Paynet — 30 минут. Если оформить три заказа сразу, время пойдёт у всех трёх. Просроченный заказ не оплачивайте, оформите новый.</li>
      </ul>
      <p>Когда деньги поступят, бот напишет, кому и когда придёт подарок. Пока этого сообщения нет, следующий заказ не оформляйте. Click и Payme работают только через интернет Узбекистана, поэтому выключите VPN.</p>
      <h3>Покупка идёт в зачёт «Ёлки подарков»</h3>
      <p>До 7 января 2027 года в магазине проходит акция «Ёлка подарков». За каждые {sum(10_000, "ru")}, потраченные на Premium, вы получаете одну игрушку, а 25 игрушек дают коробку с подарком. Три подписки на 3 месяца при оплате по QR или переводом принесут {Math.floor(add(THREE) / 10_000)} игрушек, то есть одну коробку. Чтобы участвовать, примите правила на странице акции. Отложенный подарок засчитывается после доставки.</p>

      <h2 id="royxat">Короткий список, чтобы никого не забыть</h2>
      <p>С тремя заказами легко отправить одному дважды, а другого пропустить. Заведите такую таблицу в заметках телефона:</p>
      <CompareTable
        headers={["Кому", "Срок", "Premium уже есть?", "Что сделано"]}
        rows={[
          ["Азиз, @aziz…", "3 мес.", "Нет", "Оплачено, номер заказа записан"],
          ["Нилуфар, @nilu…", "6 мес.", "Да", "Вместо Premium подарю Stars"],
          ["Камол, без username", "3 мес.", "Нет", "Попросил создать username"],
        ]}
      />
      <p>Перед оплатой ответьте по каждому другу на четыре вопроса:</p>
      <ul>
        <li>Есть ли у него username вообще? Если нет, попросите создать его в настройках Telegram.</li>
        <li>Верный ли username? Найдите его в поиске Telegram, посмотрите на имя и фото.</li>
        <li>Нет ли у него Premium? Звёздочка или эмодзи рядом с именем означает, что подписка есть.</li>
        <li>Не сменит ли он username до 1 января? По старому имени подарок его не найдёт.</li>
      </ul>
      <p>Проверка username и обычная отправка подарка по шагам показаны в статье <Link href="/blog/telegram-premium-sovga-username-orqali">«Как подарить Premium по username»</Link>.</p>

      <h2 id="premium-bor">У друга уже есть Premium. Что подарить?</h2>
      <p>Stars или обычный подарок Telegram. На аккаунт с подпиской магазин не откроет заказ Premium, и деньги не спишутся. А Stars можно поставить на 1 января, 00:00 на той же странице «Отложенный подарок».</p>
      <p>Бывает и так, что перед праздником Premium другу подарит кто-то ещё. Тогда ваш подарок не доставят, а деньги по гарантии магазина полностью вернутся на ваш баланс. Другие случаи разобраны в статье <Link href="/blog/premium-bor-odamga-premium-sovga">о подарке тому, у кого уже есть Premium</Link>.</p>

      <h2 id="tabrik">Готовые поздравления</h2>
      <p>В поле «Текст поздравления» помещается до 500 символов. Скопируйте подходящий вариант и поменяйте имя:</p>
      <ul>
        <li><b>Близкому другу:</b> Азиз, с Новым годом! Пусть 2027-й принесёт здоровье, смех и хороший доход. Premium от меня 🎄</li>
        <li><b>Сестре:</b> С праздником, Нилуфар! Теперь отправляй любые стикеры, какие захочешь.</li>
        <li><b>Коллеге:</b> С Новым годом! Рад, что мы работаем вместе. Пусть и в новом году будет так же.</li>
        <li><b>Однокласснику:</b> С Новым годом! Давай в 2027-м видеться чаще.</li>
        <li><b>Другу, который далеко:</b> Мы далеко, но мой подарок уже у тебя. С Новым годом!</li>
        <li><b>С шуткой:</b> Дед Мороз сегодня занят и передал подарок через меня 🎅</li>
      </ul>
      <p>Поздравление приходит не с вашего аккаунта, а со служебного аккаунта магазина. Первая строка в нём на узбекском: «Sizga sovg‘a keldi», то есть «Вам пришёл подарок». В конце стоит ваш @username, поэтому друг поймёт, от кого оно. Если отметить «Отправить анонимно», поздравления не будет и отправитель останется в тайне. Если друг закрыл сообщения от незнакомцев, поздравление может не дойти, но Premium всё равно придёт.</p>

      <h2 id="oxirgi-kun">Успею ли я 31 декабря?</h2>
      <p>Да, но и третий заказ нужно оформить до 23:45 по Ташкенту, поэтому начните не позже 23:00. Магазин принимает отложенный заказ минимум за 15 минут до доставки. Позже отправьте Premium обычным способом: после оплаты он, как правило, приходит за 5 секунд – 2 минуты.</p>
      <p>Но лучше не тянуть до последнего часа. 24 декабря вышел новый подарок, Telegram был перегружен, и Stars с Premium приходили <a href={DELAY_POST} target="_blank" rel="noopener noreferrer">с опозданием на 5–10 минут</a>. В новогоднюю ночь может повториться то же самое.</p>

      <h2 id="bekor">Вернут ли деньги, если я передумаю?</h2>
      <p>Да, пока подарок не доставлен. Кнопки отмены в магазине нет, поэтому заранее отправьте номер заказа в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Вся сумма вернётся не на карту, а на ваш баланс в магазине, и её можно потратить на любую услугу.</p>
      <p>Доставленный Premium вернуть нельзя. Если ошибиться в одной букве username и такой человек существует, подарок достанется ему. Поэтому ответьте на четыре вопроса выше до оплаты.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: TG_PREMIUM_FAQ, label: "Telegram Premium: вопросы и ответы", note: "официальная страница на английском" },
          { href: DELAY_POST, label: "Канал StarsPaymee: о задержке 24 декабря", note: "на узбекском" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Как я узнаю, что подарок дошёл?", answer: "Бот напишет вам, что, кому и когда доставлено. Если поздравление не дошло, он сообщит и об этом." },
  { question: "Можно ли одному подарить 3 месяца, а другому 12?", answer: `Да, заказы не связаны между собой. Например, две подписки на 3 месяца и одна на 12 по QR стоят ${sum(2 * P3 + P12, "ru")}.` },
  { question: "Нужен ли пароль или номер телефона друга?", answer: "Нет, достаточно @username. Не доверяйте тем, кто просит пароль или код входа в Telegram." },
  { question: "С какого момента считается срок Premium?", answer: "С момента доставки. Подписка на 3 месяца, пришедшая 1 января в 00:00, проработает до начала апреля." },
  { question: "Нужно ли другу что-то включать самому?", answer: "Нет. Premium появится на его аккаунте сам, и Telegram пришлёт ему уведомление." },
  { question: "Я в России. Можно ли заплатить рублями?", answer: "Да. В списке способов есть СБП, сумма будет в рублях. Click и Payme из-за границы не открываются." },
  { question: "Можно ли потом изменить поздравление?", answer: "После оплаты сами вы текст не отредактируете. Если в нём ошибка, до времени доставки напишите в @StarsPaymeeSupport и укажите номер заказа." },
  { question: "Я оплатил, а бот молчит. Что делать?", answer: "Не платите второй раз. Посмотрите статус в разделе «Заказы». Если он не меняется, отправьте чек и номер заказа в @StarsPaymeeSupport." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the section", text: "Open the StarsPaymee store through @StarsPaymee_bot. In “Gifts”, tap “Scheduled gift”." },
  { name: "Choose Premium", text: "Under “What are you sending?” select Premium, then 3, 6 or 12 months." },
  { name: "Enter your friend’s username", text: "Type their @username under “To whom?”. The gift goes to exactly that name." },
  { name: "Set 1 January, 00:00", text: "Pick 1 January under “Date” and 00:00 under “Time”. A countdown to delivery starts below." },
  { name: "Write a greeting", text: "The text arrives after the gift as a separate message, with your @username at the end. If you do not have one, sign the greeting yourself." },
  { name: "Accept the terms and pay", text: "Tick “I have read and accept the guarantee terms”, tap “Schedule” and choose a payment method." },
];

function EnAnswer() {
  return <p><b>Three months of Telegram Premium for three friends costs {sum(add(THREE), "en")} by QR code or card transfer.</b> With Click, Payme, Uzum or Paynet the total is {sum(online(THREE), "en")}. Each friend needs a separate order. You can pay now and set delivery for 1 January at 00:00, and from 25 December there is no extra charge for that.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#narx", label: "How much is Premium for three people?" },
          { href: "#yarim-tun", label: "How to make the gift arrive on 1 January at 00:00" },
          { href: "#tolov", label: "How do I pay for three orders?" },
          { href: "#royxat", label: "A short list so nobody is missed" },
          { href: "#premium-bor", label: "My friend already has Premium. What can I give?" },
          { href: "#tabrik", label: "Ready-made greetings" },
          { href: "#oxirgi-kun", label: "Is 31 December too late?" },
          { href: "#bekor", label: "Do I get my money back if I change my mind?" },
        ]}
      />
      <h2 id="narx">How much is Premium for three people?</h2>
      <p>It depends on the length and on how you pay. A QR code, an Uzcard/Humo transfer and your StarsPaymee balance have no fee. Click, Payme, Uzum and Paynet add 12% to the price. Visa and Mastercard are not on the payment list.</p>
      <CompareTable
        headers={["Three gifts", "QR or card transfer", "Click, Payme, Uzum, Paynet"]}
        rows={setRows(["3 months for everyone", "3 months for two, 6 months for one", "6 months for everyone", "12 months for everyone"], "en")}
      />
      <p>Pay for three 3-month gifts by QR instead of Click and you keep {sum(EXTRA, "en")}. The gift itself is the same.</p>
      <p>For a different number of friends, multiply the price of one gift. Three months costs {sum(2 * P3, "en")} for two people and {sum(5 * P3, "en")} for five. The monthly cost of each plan is in our <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">Premium price guide</Link>.</p>
      <h3>Who should get which length?</h3>
      <ul>
        <li><b>A friend trying Premium for the first time:</b> 3 months.</li>
        <li><b>Someone who runs a channel or sends large files:</b> 6 months. It costs {sum(P6 - P3, "en")} more.</li>
        <li><b>The person closest to you:</b> 12 months. It lasts until next New Year.</li>
      </ul>
      <p>There is no 1-month gift. Telegram itself also offers gifted Premium <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">for 3, 6 or 12 months only</a>. If you cannot decide between 3 and 6 months, see <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">how the two plans compare</Link>.</p>

      <h2 id="yarim-tun">How do I make the gift arrive on 1 January at 00:00?</h2>
      <p>The StarsPaymee store has a “Scheduled gift” section. You pay now, and the gift leaves on its own at the minute you set. You do not have to wait up with your phone.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Repeat these steps for the second and third friend. One order goes to one person. If Telegram is overloaded that night, the gift may be 5–10 minutes late.</p>
      <Notice label={"Check the date"}>For New Year’s midnight the date is <b>1 January</b>. If you choose 31 December, 00:00, the gift arrives a day early, on the night of 30–31 December.</Notice>
      <InlineCta text={"“Scheduled gift” is in the store’s gift section"} product={{ kind: "section", key: "gifts" }} />
      <h3>Does scheduling cost extra?</h3>
      <p>Not if delivery is 7 days away or less. For a longer wait the store adds an “Advance scheduling fee”:</p>
      <CompareTable
        headers={["Until delivery", "Fee", "3 months of Premium"]}
        rows={[
          ["Up to 7 days", "None", sum(P3, "en")],
          ["7 to 90 days", "5%", sum(early(P3, 5), "en")],
          ["90 to 365 days", "12%", sum(early(P3, 12), "en")],
        ]}
      />
      <p>So from 25 December you can schedule a New Year gift with no fee. The price is fixed on the day you pay. If it goes up later, you are not asked for more.</p>
      <h3>If your friend lives in another country</h3>
      <p>The store reads the time from your phone. To hit midnight where your friend is while you are in Uzbekistan, set:</p>
      <CompareTable
        headers={["Your friend is in", "Tashkent time to set"]}
        rows={[
          ["Seoul", "31 December, 20:00"],
          ["Dubai", "1 January, 01:00"],
          ["Moscow, Istanbul", "1 January, 02:00"],
          ["Berlin, Warsaw", "1 January, 04:00"],
          ["New York", "1 January, 10:00"],
        ]}
      />
      <p>If you are abroad and your friend is in Uzbekistan, set your own local time: 31 December, 22:00 in Moscow or 14:00 in New York.</p>
      <p>Our <Link href="/blog/taymer-bilan-sovga-yuborish">scheduled gift guide</Link> covers the rest of what the timer can do.</p>

      <h2 id="tolov">How do I pay for three orders?</h2>
      <p>One at a time. Open an order, pay, wait for the confirmation, then move on to the next. There are three things to watch:</p>
      <ul>
        <li><b>Do not send one transfer for all three.</b> The store recognises an order by its amount. If you send {sum(add(THREE), "en")} at once, the system cannot match it to any order.</li>
        <li><b>Copy the amount from the screen.</b> With QR or a card transfer it can be slightly below {sum(P3, "en")}, for example {sum(P3 - 100, "en")}. Send exactly what is shown.</li>
        <li><b>Watch the clock.</b> You get 8 minutes for QR and card transfers, and 30 minutes for Click, Payme, Uzum and Paynet. If you open three orders together, the time runs on all of them. Do not pay an order whose time has run out. Place a new one.</li>
      </ul>
      <p>When the money arrives, the bot tells you who will get the gift and when. Do not open the next order until you see that message. Click and Payme only work on an internet connection in Uzbekistan, so turn off your VPN.</p>
      <h3>Your purchase counts towards the New Year tree</h3>
      <p>The store runs a New Year tree promotion («Sovg‘a archasi») until 7 January 2027. Every {sum(10_000, "en")} you spend on Premium gives one toy, and 25 toys make one gift box. Three 3-month gifts paid by QR or card transfer bring {Math.floor(add(THREE) / 10_000)} toys, which is one box. To take part, accept the rules on the promotion page. A scheduled gift is counted after it is delivered.</p>

      <h2 id="royxat">A short list so nobody is missed</h2>
      <p>With three orders it is easy to send one friend two gifts and forget another. Keep a table like this in your phone’s notes:</p>
      <CompareTable
        headers={["Who", "Length", "Has Premium?", "Status"]}
        rows={[
          ["Aziz, @aziz…", "3 months", "No", "Paid, order number saved"],
          ["Nilufar, @nilu…", "6 months", "Yes", "Giving Stars instead"],
          ["Kamol, no username", "3 months", "No", "Asked him to create one"],
        ]}
      />
      <p>Before you pay, answer four questions about each friend:</p>
      <ul>
        <li>Do they have a username at all? If not, ask them to create one in Telegram settings.</li>
        <li>Is the username right? Open it in Telegram search and check the name and photo.</li>
        <li>Do they already have Premium? A star or an emoji next to the name means they do.</li>
        <li>Will they keep the username until 1 January? A gift set for the old name will not find them.</li>
      </ul>
      <p>Checking a username and sending a regular gift are shown step by step in <Link href="/blog/telegram-premium-sovga-username-orqali">how to gift Premium by username</Link>.</p>

      <h2 id="premium-bor">My friend already has Premium. What can I give?</h2>
      <p>Give Stars or a regular Telegram gift. The store does not open a Premium order for an account that already has it, and no money is taken. Stars can be set for 1 January, 00:00 on the same “Scheduled gift” page.</p>
      <p>Someone else may also gift them Premium just before the holiday. In that case yours is not delivered, and under the store’s guarantee the full amount returns to your balance. Other cases are covered in <Link href="/blog/premium-bor-odamga-premium-sovga">gifting someone who already has Premium</Link>.</p>

      <h2 id="tabrik">Ready-made greetings</h2>
      <p>The “Greeting text” field holds up to 500 characters. Copy the one you like and change the name:</p>
      <ul>
        <li><b>For a close friend:</b> Happy New Year, Aziz! May 2027 bring you health, laughter and a good income. Premium is from me 🎄</li>
        <li><b>For your sister:</b> Happy New Year, Nilufar! Now you can send any sticker you like.</li>
        <li><b>For a colleague:</b> Happy New Year! I am glad we work together. Here is to another good year.</li>
        <li><b>For a school friend:</b> Happy New Year! Let’s see each other more often in 2027.</li>
        <li><b>For a friend far away:</b> We are far apart, but my gift has reached you. Happy New Year!</li>
        <li><b>With a joke:</b> Santa was busy, so he sent this one through me 🎅</li>
      </ul>
      <p>The greeting comes from the store’s service account, not from yours. Its first line is in Uzbek: «Sizga sovg‘a keldi», which means “You have received a gift”. Your @username stands at the end, so your friend knows who it is from. If you tick “Send anonymously”, no greeting is sent and the sender stays secret. If your friend blocks messages from strangers, the greeting may not arrive, but Premium still will.</p>

      <h2 id="oxirgi-kun">Is 31 December too late?</h2>
      <p>No, but the third order must also be placed by 23:45 Tashkent time, so start by 23:00. The store accepts a scheduled order at least 15 minutes before delivery. After that, send Premium the regular way: it usually arrives 5 seconds to 2 minutes after payment.</p>
      <p>Still, do not leave it to the last hour. On 24 December a new gift overloaded Telegram, and Stars and Premium arrived <a href={DELAY_POST} target="_blank" rel="noopener noreferrer">5–10 minutes late</a>. New Year’s night can be just as busy.</p>

      <h2 id="bekor">Do I get my money back if I change my mind?</h2>
      <p>Yes, until the gift is delivered. There is no cancel button in the store, so send the order number to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> well in advance. The full amount goes back to your store balance, not to your card, and you can spend it on any service.</p>
      <p>Premium that has been delivered cannot be returned. If one letter of the username is wrong and such a person exists, the gift is theirs. That is why the four questions above come before payment.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: TG_PREMIUM_FAQ, label: "Telegram Premium FAQ", note: "official page" },
          { href: DELAY_POST, label: "StarsPaymee channel: the delay on 24 December", note: "in Uzbek" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "How will I know the gift arrived?", answer: "The bot messages you with what was delivered, to whom and when. If the greeting did not get through, it tells you that too." },
  { question: "Can I give one friend 3 months and another 12?", answer: `Yes, the orders are independent. For example, two 3-month gifts and one 12-month gift cost ${sum(2 * P3 + P12, "en")} by QR.` },
  { question: "Do I need my friend’s password or phone number?", answer: "No, the @username is enough. Do not trust anyone who asks for a password or a Telegram login code." },
  { question: "When does the Premium term start?", answer: "At delivery. A 3-month gift that arrives on 1 January at 00:00 works until early April." },
  { question: "Does my friend have to activate the gift?", answer: "No. Premium appears on their account by itself, and Telegram sends them a notification." },
  { question: "I am in Russia. Can I pay in rubles?", answer: "Yes. SBP is on the list of payment methods, and the amount is shown in rubles. Click and Payme do not open from abroad." },
  { question: "Can I change the greeting later?", answer: "You cannot edit the text yourself after paying. If there is a mistake, message @StarsPaymeeSupport with your order number before the delivery time." },
  { question: "I paid but the bot is silent. What now?", answer: "Do not pay again. Check the status under “Orders” in the store. If it does not change, send the receipt and order number to @StarsPaymeeSupport." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 295,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Archa shoxi yonida qizil lentali beshta sovg‘a qutisi",
      ru: "Пять подарочных коробок с красными лентами рядом с еловой веткой",
      en: "Five gift boxes with red ribbons next to a fir branch",
    },
    credit: { label: "Sarah Pflug / Burst", href: "https://www.shopify.com/stock-photos/photos/christmas-gifts-flatlay" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["yangi yilga telegram premium","yangi yilga telegram sovg‘a","uch kishiga premium sovg‘a","premium sovg‘a qilish narxi","yangi yil sovg‘asi telegram","premium 00:00 da yuborish","rejalashtirilgan sovg‘a","telegram premium на новый год","подарить премиум на новый год","новогодний подарок в телеграме","telegram premium new year gift","schedule telegram premium gift"],
  locales: {
    uz: {
      title: `Yangi yilga 3 kishiga Telegram Premium: ${sum(add(THREE), "uz")}dan`,
      excerpt: "Uchta sovg‘aning jami narxi, ularni 1-yanvar soat 00:00 ga oldindan qo‘yish tartibi, tayyor tabriklar va hech kimni unutmaslik uchun qisqa ro‘yxat.",
      metaTitle: { absolute: `Yangi yilga 3 kishiga Telegram Premium: ${uzsText(add(THREE), "uz")}dan` },
      metaDescription: `Uch do‘stga 3 oylik Premium QR bilan ${uzsText(add(THREE), "uz")}, Click va Payme bilan ${uzsText(online(THREE), "uz")}. Sovg‘ani 1-yanvar soat 00:00 ga oldindan qanday qo‘yish kerak.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Birinchi sovg‘ani tanlang",
      ctaBody: "Bu tugma orqali sovg‘a to‘lovdan keyin darhol ketadi. 1-yanvar 00:00 da borsin desangiz, do‘konda «Rejalashtirilgan sovg‘a»ni oching.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium троим на Новый год: от ${sum(add(THREE), "ru")}`,
      excerpt: "Сколько стоят три подарка, как заранее назначить доставку на 1 января, 00:00, готовые поздравления и короткий список, чтобы никого не забыть.",
      metaTitle: { absolute: `Telegram Premium троим на Новый год: от ${uzsText(add(THREE), "ru")}` },
      metaDescription: `Premium на 3 месяца троим друзьям: ${uzsText(add(THREE), "ru")} по QR, ${uzsText(online(THREE), "ru")} через Click и Payme. Как заранее назначить доставку подарка на 1 января в 00:00.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Выберите первый подарок",
      ctaBody: "Через эту кнопку подарок уйдёт сразу после оплаты. Чтобы он пришёл 1 января в 00:00, откройте в магазине «Отложенный подарок».",
      faq: faqRu,
    },
    en: {
      title: `New Year Telegram Premium for 3 friends: from ${uzsText(add(THREE), "en")}`,
      excerpt: "The total for three gifts, how to schedule them for 1 January at 00:00, ready-made greetings and a short list so nobody is missed.",
      metaTitle: { absolute: `New Year Telegram Premium for 3 friends: from ${uzsText(add(THREE), "en")}` },
      metaDescription: `Three months of Premium for three friends: ${uzsText(add(THREE), "en")} by QR, ${uzsText(online(THREE), "en")} with Click or Payme. How to schedule delivery for 1 January at 00:00.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Choose the first gift",
      ctaBody: "With this button the gift goes out right after payment. To have it arrive on 1 January at 00:00, open “Scheduled gift” in the store.",
      faq: faqEn,
    },
  },
};
