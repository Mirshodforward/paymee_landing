import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "iphone-telegram-premium-olish";

/**
 * iPhone’da Premium: App Store kartani o‘tkazmaganda. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 18-si.
 *
 * Niyat: App Store’da to‘lovi o‘tmagan iPhone egasi sababini biladi va Premium’ni so‘mda oladi.
 * Raqobat yo‘q: №04 umumiy yo‘l, Android №299 da, @PremiumBot №300 da, Uzum Bank №301 da.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): karta rad etilganda nimalarni ko‘rish va to‘lanmagan buyurtma Apple 108095 dan;
 * O‘zbekiston uchun to‘lov usullari Apple 111741 dan (Uzcard, Humo va Apple Pay yozilmagan); obunani bekor qilish
 * 118428, pulni qaytarish 118223, to‘lanmagan buyurtmani to‘lash 118284, xaridlar tarixi 118212, davlatni almashtirish
 * 118283; bitta Apple ID — bitta obuna Telegram FAQ’dan; telefon raqami va kanal obunasi so‘ralishi botning kodidan;
 * App Store narxlari ilovaning O‘zbekiston sahifasidan, kurs Markaziy bankdan; Apple Pay sanalari spot.uz dan;
 * QR qadamlari, 8 daqiqa va HUMO PAY haqidagi gap do‘konning o‘z oynasidan.
 *
 * APP STORE NARXI YOKI KURS O‘ZGARSA: `APPLE_MONTH`, `APPLE_YEAR`, `CBU_RATE` va `CHECKED`ni yangilang.
 * App Store’ning yillik obunasi biznikidan arzonroq chiqadi, shuning uchun matnda «arzon» deyilmaydi.
 */
const APPLE_MONTH = 3.99;
const APPLE_YEAR = 29.99;
const CBU_RATE = 12106.23;
const CHECKED = { uz: "2026-yil 25-dekabr", ru: "25 декабря 2026 года", en: "25 December 2026" };

const DECLINED = "https://support.apple.com/ru-ru/108095";
const DECLINED_EN = "https://support.apple.com/en-us/108095";
const METHODS = "https://support.apple.com/en-us/111741";
const CANCEL = "https://support.apple.com/ru-ru/118428";
const CANCEL_EN = "https://support.apple.com/en-us/118428";
const REFUND = "https://support.apple.com/en-us/118223";
const UNPAID = "https://support.apple.com/ru-ru/118284";
const UNPAID_EN = "https://support.apple.com/en-us/118284";
const PURCHASES = "https://reportaproblem.apple.com";
const TG_FAQ = "https://telegram.org/faq_premium";
const APPSTORE = "https://apps.apple.com/uz/app/telegram-messenger/id686449807";
const PAY_NEWS = "https://www.spot.uz/ru/2026/11/17/apple-pay-cards/";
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
/** App Store’dagi dollar narxi so‘mda, yuzliklargacha yaxlitlangan. */
const appleUzs = (usd: number, l: AeoUiLocale) => sum(Math.round((usd * CBU_RATE) / 100) * 100, l);
const usd = (value: number, l: AeoUiLocale) => "$" + (l === "en" ? value.toFixed(2) : value.toFixed(2).replace(".", ","));

/** Jadval katagi: son bilan «so‘m» ham ikki qatorga bo‘linmasin. */
const cell = (value: number, l: AeoUiLocale) => sum(value, l).replace(" ", "\u00a0");
const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [`${m} ${month}`, cell(p, l), cell(gatewayPriceUzs(p), l)]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "Shu sahifadagi «Premium 3 oy» tugmasini bosing yoki Telegram’da @StarsPaymee_bot’ni oching. Bot birinchi marta telefon raqamingizni ulashishni va kanalga obuna bo‘lishni so‘rashi mumkin. Keyin do‘konda Premium bo‘limini tanlang." },
  { name: "«O‘zim»ni bosing va muddatni tanlang", text: "3, 6 yoki 12 oylik bor. Username’ingiz bo‘lmasa, avval uni Telegram sozlamalarida yarating." },
  { name: "«QR code bilan to‘lash»ni tanlang", text: "Chiqqan kodni «QR’ni saqlash» tugmasi bilan iPhone’ga saqlang. Saqlanmasa, ekran suratini oling." },
  { name: "Kodni bank ilovasida oching", text: "Click, Uzum Bank yoki bankingiz ilovasida QR-skanerni oching, galereya belgisini bosib, saqlangan rasmni tanlang. Summa o‘zi chiqadi, uni tekshirib tasdiqlang. U jadvaldagidan biroz kam bo‘lsa, xato emas." },
  { name: "Telegram’ga qayting", text: "Do‘kon to‘lovni o‘zi ko‘radi, chek yuborish shart emas, lekin uni Premium kelguncha saqlab turing. Odatda 5 soniyadan 2 daqiqagacha vaqt ketadi." },
];

function UzAnswer() {
  return <p><b>App Store kartangizni o‘tkazmasa ham, iPhone’da Premium’ni so‘mda olsa bo‘ladi: Telegram’dagi StarsPaymee do‘konida (@StarsPaymee_bot) QR orqali 3 oylik {sum(P3, "uz")}, 6 oylik {sum(P6, "uz")}, 12 oylik {sum(P12, "uz")}.</b> Uzcard yoki Humo kartasi yetadi, uni Apple ID’ga ulash shart emas. Premium Telegram akkauntingizga ulanadi, shuning uchun iPhone’da ham, boshqa qurilmalaringizda ham ishlaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#nega", label: "App Store kartani nega rad etadi?" },
          { href: "#obuna", label: "Sizda faol obuna bormi?" },
          { href: "#qadamlar", label: "iPhone’dan Premium qanday olinadi?" },
          { href: "#narx", label: "Qancha turadi?" },
          { href: "#applepay", label: "Apple Pay yordam beradimi?" },
          { href: "#keldi", label: "Premium kelganini qayerdan bilaman?" },
          { href: "#muammo", label: "Pul yechildi, Premium yo‘q. Nima qilaman?" },
        ]}
      />
      <h2 id="nega">App Store kartani nega rad etadi?</h2>
      <p>Kartani bank rad etgan bo‘lsa, aniq sababini faqat bank ayta oladi, Apple uni ko‘rmaydi. Qolganini o‘zingiz tekshirasiz. <a href={DECLINED} target="_blank" rel="noopener noreferrer">Apple’ning yordam sahifasi</a> va Telegram qoidalariga ko‘ra, xaridga quyidagilar xalaqit berishi mumkin.</p>
      <CompareTable
        headers={["Nima xalaqit berishi mumkin", "Nima qilasiz"]}
        rows={[
          ["Karta turi", <>Apple O‘zbekiston uchun <a href={METHODS} target="_blank" rel="noopener noreferrer">«ko‘pchilik kredit va debet kartalar»</a> deb yozgan, Uzcard va Humo’ni alohida aytmagan. Visa yoki Mastercard bilan urinib ko‘ring.</>],
          ["Kartada xalqaro to‘lov yopiq", "Bankingizdan chet el to‘lovlarini ochishni so‘rang."],
          ["Karta ma’lumoti eskirgan", "«Настройки» (Settings) → ismingiz → «Оплата и доставка» (Payment & Shipping) bo‘limida kartani yangilang yoki boshqasini qo‘shing."],
          ["Eski xarid to‘lanmay qolgan", <>U to‘lanmaguncha App Store yangi xaridni o‘tkazmaydi, bepul ilovani ham yuklatmaydi. O‘sha «Оплата и доставка» bo‘limiga ishlaydigan karta qo‘shib, eskisini o‘chiring: qarz yangi kartadan yechiladi. <a href={UNPAID} target="_blank" rel="noopener noreferrer">Apple yo‘riqnomasi</a></>],
          ["Shu Apple ID’da boshqa Premium bor", "Bitta Apple ID’da bir vaqtda faqat bitta Telegram Premium obunasi bo‘lishi mumkin. Ikkinchi akkauntga boshqa yo‘l bilan olasiz."],
        ]}
      />

      <h2 id="obuna">Sizda faol obuna bormi?</h2>
      <p>Bitta Premium uchun ikki marta to‘lab qo‘ymang. «Настройки» (Settings) → ismingiz → «Подписки» (Subscriptions) bo‘limini oching.</p>
      <ul>
        <li><b>Telegram Premium faol turibdi.</b> Obunangiz bor. Undan voz kechmoqchi bo‘lsangiz, <a href={CANCEL} target="_blank" rel="noopener noreferrer">«Отменить подписку»ni bosing</a>. Premium to‘langan muddat oxirigacha ishlaydi.</li>
        <li><b>Ro‘yxatda yo‘q, lekin Telegram’da ismingiz yonida yulduzcha bor.</b> Premium boshqa yo‘l bilan olingan, masalan, kimdir sovg‘a qilgan. Obuna holati Telegram sozlamalaridagi «Telegram Premium» bo‘limida turadi, <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">tugash sanasini bilish yo‘lini</Link> alohida yozganmiz.</li>
        <li><b>Ikkalasi ham yo‘q.</b> Yangi buyurtma bersangiz bo‘ladi.</li>
      </ul>
      <p>Premium hali ishlab turgan bo‘lsa, do‘konimiz buyurtmani olmaydi va «Bu akkauntda Premium allaqachon bor» deb yozadi.</p>

      <h2 id="qadamlar">iPhone’dan Premium qanday olinadi?</h2>
      <p>Hammasi bitta iPhone’da bo‘ladi. Kodni boshqa telefon bilan skanerlash kerak emas.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"Kod 8 daqiqa ishlaydi"}>Vaqt tugagan, siz esa hali to‘lamagan bo‘lsangiz, eski kod bilan to‘lamang, yangi buyurtma bering. To‘lab bo‘lgan bo‘lsangiz, qayta to‘lamang. HUMO PAY ilovasi bu kodni hozircha o‘qimaydi: Humo kartangizni Click, Uzum Bank yoki Alif ilovasiga qo‘shib to‘lang.</Notice>
      <InlineCta text={`3 oylik Premium QR orqali ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />
      <p>Buyurtma uchun parol ham, kod ham kerak emas. Kimdir sizdan Apple ID paroli, Telegram’ga kirish kodi yoki bankdan kelgan SMS-kodni so‘rasa, suhbatni to‘xtating.</p>

      <h2 id="narx">Qancha turadi?</h2>
      <CompareTable headers={["Muddat", "QR orqali", "Click, Payme, Uzum Bank yoki Paynet tugmasi"]} rows={priceRows("oy", "uz")} />
      <p>Tugmalar orqali to‘lansa, 12% qo‘shiladi, QR’da ustama yo‘q. Click yoki Uzum Bank ilovangiz bo‘lsa ham, QR’ni tanlayvering: kodni o‘sha ilovaning skaneri o‘qiydi. To‘lov bir martalik, Premium o‘zi uzaymaydi.</p>
      <p>App Store’da narx dollarda: <a href={APPSTORE} target="_blank" rel="noopener noreferrer">O‘zbekiston sahifasida</a> oylik obuna {usd(APPLE_MONTH, "uz")}, yillik obuna {usd(APPLE_YEAR, "uz")}. {CHECKED.uz}dagi Markaziy bank kursida bu taxminan {appleUzs(APPLE_MONTH, "uz")} va {appleUzs(APPLE_YEAR, "uz")}. Ular bekor qilmaguningizcha o‘zi uzayib boradi. Kartangiz App Store’da o‘tsa, u yerdagi narxni ham solishtiring: oylik obunada 3 oy uchun pul uch marta yechiladi.</p>
      <p>Muddatni tanlay olmayapsizmi? <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">3 va 6 oylikning farqini</Link> alohida hisoblaganmiz.</p>

      <h2 id="applepay">Apple Pay yordam beradimi?</h2>
      <p>Hozircha yo‘q. Apple’ning <a href={METHODS} target="_blank" rel="noopener noreferrer">O‘zbekiston uchun to‘lov usullari ro‘yxatida</a> Apple Pay ko‘rsatilmagan. App Store pulni Apple ID’ga ulangan to‘lov usulidan oladi, shuning uchun Wallet’ga qo‘shilgan Uzcard yoki Humo’ga bu yerda umid qilmang.</p>
      <p>Apple Pay O‘zbekistonda 2026-yil 27-oktabrda ishga tushdi, noyabrda unga <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">ayrim banklarning Uzcard va Humo kartalari ham</a> qo‘shildi. U asosan oddiy do‘konlardagi terminalda telefon bilan to‘lash uchun.</p>

      <h2 id="keldi">Premium kelganini qayerdan bilaman?</h2>
      <p>Telegram’da ismingiz yonida yulduzcha chiqadi. iPhone’ning «Подписки» ro‘yxatidan qidirmang: Premium Apple orqali olinmagani uchun u yerda ko‘rinmaydi. Uning holatini Telegram sozlamalaridagi «Telegram Premium» bo‘limi ko‘rsatadi. iPad yoki kompyuterda shu akkauntga kirsangiz, Premium o‘sha yerda ham ishlaydi.</p>

      <h2 id="muammo">Pul yechildi, Premium yo‘q. Nima qilaman?</h2>
      <ul>
        <li><b>Pulni App Store yechgan bo‘lsa.</b> «Подписки» (Subscriptions) ro‘yxatini oching. Obuna u yerda turgan bo‘lsa, Telegram’da xarid qilingan akkauntga kirganingizni tekshiring: obuna bitta akkauntga ulanadi, boshqasiga ko‘chmaydi. Ro‘yxatda yo‘q bo‘lsa, qayta to‘lamang, avval <a href={PURCHASES} target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>’da xaridlaringizni ko‘ring. <a href={REFUND} target="_blank" rel="noopener noreferrer">Pulni qaytarish so‘rovi</a> ham o‘sha yerda yuboriladi, qarorni Apple chiqaradi.</li>
        <li><b>Bizning do‘konda to‘lagan bo‘lsangiz.</b> Qayta to‘lamang. Do‘kondagi «Buyurtmalar» bo‘limida holatini ko‘ring. 15 daqiqada ham kelmasa, chek rasmini va buyurtma raqamini <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring. Operatorlar har kuni 08:00 dan 24:00 gacha ishlaydi.</li>
      </ul>
      <Sources
        label={"Manbalar"}
        items={[
          { href: DECLINED, label: "Apple: to‘lov usuli rad etilsa", note: "rus tilida, 2026-yil 29-oktabr" },
          { href: METHODS, label: "Apple: davlatlar bo‘yicha to‘lov usullari", note: "ingliz tilida, 2026-yil 20-noyabr" },
          { href: TG_FAQ, label: "Telegram Premium: savol-javoblar", note: "ingliz tilida" },
          { href: PAY_NEWS, label: "Spot: Apple Pay va Uzcard, Humo kartalari", note: "rus tilida, 2026-yil noyabr" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "@PremiumBot iPhone’da ochiladimi?", answer: "App Store’dan o‘rnatilgan Telegram’da yo‘q, buni Telegram’ning o‘zi yozgan. Bot kompyuterdagi Telegram Desktop’da ochiladi." },
  { question: "Apple ID davlatini almashtirsam-chi?", answer: "Buning uchun Apple balansingizni oxirigacha sarflab, ayrim obunalarni bekor qilasiz va yangi davlatning to‘lov usulini kiritasiz. Faqat Premium uchun bunga hojat yo‘q." },
  { question: "Keyingi oy pul yechiladimi?", answer: "Bizdan olsangiz, yo‘q: muddat tugasa, Premium o‘chadi. App Store obunasi esa bekor qilmaguningizcha uzayadi." },
  { question: "Do‘stimning iPhone’iga olib bersam bo‘ladimi?", answer: "Ha. «O‘zim» o‘rniga uning @username’ini yozasiz. Unda qaysi telefon borligi ahamiyatsiz." },
  { question: "Do‘konda 1 oylik Premium bormi?", answer: "Hozircha yo‘q, eng qisqa muddat 3 oy." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "Нажмите на этой странице кнопку «Premium 3 мес.» или откройте @StarsPaymee_bot в Telegram. При первом входе бот может попросить поделиться номером телефона и подписаться на канал. Затем выберите в магазине раздел Premium." },
  { name: "Нажмите «Себе» и выберите срок", text: "Есть 3, 6 и 12 месяцев. Если username у вас нет, сначала создайте его в настройках Telegram." },
  { name: "Выберите «Оплата по QR-коду»", text: "Сохраните код на iPhone кнопкой «Сохранить QR». Если не сохраняется, сделайте снимок экрана." },
  { name: "Откройте код в приложении банка", text: "Запустите QR-сканер в Click, Uzum Bank или приложении своего банка, нажмите значок галереи и выберите сохранённую картинку. Сумма подставится сама, проверьте её и подтвердите платёж. Она может быть чуть меньше, чем в таблице, это не ошибка." },
  { name: "Вернитесь в Telegram", text: "Магазин сам увидит платёж. Чек отправлять не нужно, но не удаляйте его, пока Premium не придёт. Обычно это занимает от 5 секунд до 2 минут." },
];

function RuAnswer() {
  return <p><b>Если App Store не принимает карту, Premium на iPhone можно купить за сумы: в Telegram-магазине StarsPaymee (@StarsPaymee_bot) по QR 3 месяца стоят {sum(P3, "ru")}, 6 месяцев — {sum(P6, "ru")}, 12 месяцев — {sum(P12, "ru")}.</b> Подойдёт карта Uzcard или Humo, привязывать её к Apple ID не нужно. Premium подключается к аккаунту Telegram, поэтому работает и на iPhone, и на остальных ваших устройствах.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#nega", label: "Почему App Store отклоняет карту?" },
          { href: "#obuna", label: "Может, подписка уже есть?" },
          { href: "#qadamlar", label: "Как купить Premium с iPhone?" },
          { href: "#narx", label: "Сколько это стоит?" },
          { href: "#applepay", label: "Поможет ли Apple Pay?" },
          { href: "#keldi", label: "Как понять, что Premium пришёл?" },
          { href: "#muammo", label: "Деньги списались, а Premium нет. Что делать?" },
        ]}
      />
      <h2 id="nega">Почему App Store отклоняет карту?</h2>
      <p>Если карту отклонил банк, точную причину знает только он, Apple её не видит. Остальное вы можете проверить сами. Судя по <a href={DECLINED} target="_blank" rel="noopener noreferrer">справке Apple</a> и правилам Telegram, помешать покупке может вот что.</p>
      <CompareTable
        headers={["Что может мешать", "Что сделать"]}
        rows={[
          ["Тип карты", <>Для Узбекистана Apple указывает <a href={METHODS} target="_blank" rel="noopener noreferrer">«большинство кредитных и дебетовых карт»</a> и не упоминает Uzcard и Humo. Попробуйте Visa или Mastercard.</>],
          ["На карте закрыты зарубежные платежи", "Попросите банк их открыть."],
          ["Устарели данные карты", "Откройте «Настройки» → ваше имя → «Оплата и доставка», обновите карту или добавьте другую."],
          ["Осталась неоплаченная покупка", <>Пока вы за неё не заплатите, App Store не проведёт новую и не даст скачать даже бесплатное приложение. В том же разделе «Оплата и доставка» добавьте рабочую карту и удалите старую: долг спишется с новой. <a href={UNPAID} target="_blank" rel="noopener noreferrer">Инструкция Apple</a></>],
          ["На этом Apple ID уже есть Premium", "На одном Apple ID может быть только одна подписка Telegram Premium. Для второго аккаунта понадобится другой способ."],
        ]}
      />

      <h2 id="obuna">Может, подписка уже есть?</h2>
      <p>Проверьте это, чтобы не заплатить за один Premium дважды. Откройте «Настройки» → ваше имя → «Подписки».</p>
      <ul>
        <li><b>Telegram Premium в списке активных.</b> Подписка у вас есть. Если она не нужна, <a href={CANCEL} target="_blank" rel="noopener noreferrer">нажмите «Отменить подписку»</a>. Premium проработает до конца оплаченного срока.</li>
        <li><b>В списке её нет, но в Telegram рядом с именем стоит звёздочка.</b> Premium оформлен другим способом, например вам его подарили. Состояние подписки видно в настройках Telegram, в разделе «Telegram Premium». Как узнать <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">дату окончания</Link>, мы описали отдельно.</li>
        <li><b>Нет ни того, ни другого.</b> Можно оформлять новый заказ.</li>
      </ul>
      <p>Если Premium ещё действует, наш магазин не примет заказ и покажет надпись «У этого аккаунта уже есть Premium».</p>

      <h2 id="qadamlar">Как купить Premium с iPhone?</h2>
      <p>Всё делается на одном iPhone. Второй телефон, чтобы сканировать код, не нужен.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"Код действует 8 минут"}>Если время вышло, а вы ещё не заплатили, не платите по старому коду, оформите новый заказ. Если уже заплатили, второй раз не платите. Приложение HUMO PAY этот код пока не читает: добавьте карту Humo в Click, Uzum Bank или Alif и оплатите оттуда.</Notice>
      <InlineCta text={`Premium на 3 месяца по QR: ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />
      <p>Для заказа не нужны ни пароль, ни код. Если у вас просят пароль от Apple ID, код входа в Telegram или код из СМС от банка, прекращайте разговор.</p>

      <h2 id="narx">Сколько это стоит?</h2>
      <CompareTable headers={["Срок", "По QR", "Кнопкой Click, Payme, Uzum Bank или Paynet"]} rows={priceRows("мес.", "ru")} />
      <p>При оплате кнопкой добавляется 12%, по QR доплаты нет. Даже если у вас Click или Uzum Bank, выбирайте QR: код прочитает сканер в том же приложении. Платёж разовый, сам Premium не продлевается.</p>
      <p>В App Store цена в долларах: <a href={APPSTORE} target="_blank" rel="noopener noreferrer">на странице для Узбекистана</a> месячная подписка стоит {usd(APPLE_MONTH, "ru")}, годовая — {usd(APPLE_YEAR, "ru")}. По курсу Центрального банка на {CHECKED.ru} это примерно {appleUzs(APPLE_MONTH, "ru")} и {appleUzs(APPLE_YEAR, "ru")}. Эти подписки продлеваются сами, пока вы их не отмените. Если ваша карта в App Store проходит, сравните цену и там: при месячной подписке за 3 месяца деньги спишутся три раза.</p>
      <p>Не можете выбрать срок? Мы отдельно посчитали <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">разницу между 3 и 6 месяцами</Link>.</p>

      <h2 id="applepay">Поможет ли Apple Pay?</h2>
      <p>Пока нет. В <a href={METHODS} target="_blank" rel="noopener noreferrer">списке способов оплаты Apple для Узбекистана</a> Apple Pay не указан. App Store списывает деньги с карты, привязанной к Apple ID, поэтому на Uzcard или Humo из Wallet здесь рассчитывать не стоит.</p>
      <p>Apple Pay заработал в Узбекистане 27 октября 2026 года, а в ноябре к нему подключили <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">карты Uzcard и Humo некоторых банков</a>. Он нужен прежде всего, чтобы платить телефоном на терминале в обычном магазине.</p>

      <h2 id="keldi">Как понять, что Premium пришёл?</h2>
      <p>В Telegram рядом с вашим именем появится звёздочка. В «Подписках» на iPhone искать Premium не нужно: он куплен не через Apple, поэтому там его не будет. Состояние подписки показывает раздел «Telegram Premium» в настройках Telegram. Если войти в тот же аккаунт на iPad или компьютере, Premium будет работать и там.</p>

      <h2 id="muammo">Деньги списались, а Premium нет. Что делать?</h2>
      <ul>
        <li><b>Деньги списал App Store.</b> Откройте «Подписки». Если подписка там есть, проверьте, что в Telegram вы вошли в тот же аккаунт, что и при покупке: подписка привязана к одному аккаунту и на другой не переносится. Если её там нет, не платите второй раз, сначала посмотрите свои покупки на <a href={PURCHASES} target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>. <a href={REFUND} target="_blank" rel="noopener noreferrer">Запрос на возврат</a> отправляют там же, решение принимает Apple.</li>
        <li><b>Вы платили в нашем магазине.</b> Не платите второй раз. Проверьте статус в разделе «Заказы». Если Premium не пришёл и через 15 минут, отправьте чек и номер заказа в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Операторы работают каждый день с 08:00 до 24:00 по ташкентскому времени.</li>
      </ul>
      <Sources
        label={"Источники"}
        items={[
          { href: DECLINED, label: "Apple: если способ оплаты отклонён", note: "29 октября 2026 года" },
          { href: METHODS, label: "Apple: способы оплаты по странам", note: "на английском, 20 ноября 2026 года" },
          { href: TG_FAQ, label: "Telegram Premium: вопросы и ответы", note: "на английском" },
          { href: PAY_NEWS, label: "Spot: Apple Pay с картами Uzcard и Humo", note: "ноябрь 2026 года" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Открывается ли @PremiumBot на iPhone?", answer: "В Telegram из App Store нет, об этом пишет сам Telegram. Бот открывается в Telegram Desktop на компьютере." },
  { question: "А если сменить страну Apple ID?", answer: "Для этого нужно полностью потратить баланс Apple, отменить некоторые подписки и указать способ оплаты новой страны. Ради одного Premium это не нужно." },
  { question: "Спишутся ли деньги в следующем месяце?", answer: "При покупке у нас — нет: когда срок закончится, Premium отключится. Подписка App Store продлевается, пока вы её не отмените." },
  { question: "Можно купить Premium другу с iPhone?", answer: "Да. Вместо «Себе» укажите его @username. Какой у него телефон, значения не имеет." },
  { question: "Есть ли в магазине Premium на 1 месяц?", answer: "Пока нет, самый короткий срок — 3 месяца." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "Tap the “Premium 3 months” button on this page or open @StarsPaymee_bot in Telegram. The first time, the bot may ask you to share your phone number and join the channel. Then choose the Premium section in the store." },
  { name: "Tap “Me” and choose a plan", text: "There are 3, 6 and 12 month plans. If you do not have a username, create one in Telegram settings first." },
  { name: "Choose “Pay by QR code”", text: "Save the code to your iPhone with “Save QR”. If it does not save, take a screenshot." },
  { name: "Open the code in your bank app", text: "Open the QR scanner in Click, Uzum Bank or your bank’s app, tap the gallery icon and pick the saved picture. The amount fills in by itself. Check it and confirm. It may be slightly lower than in the table, and that is not a mistake." },
  { name: "Return to Telegram", text: "The store detects the payment on its own. You do not need to send the receipt, but keep it until Premium arrives. That usually takes 5 seconds to 2 minutes." },
];

function EnAnswer() {
  return <p><b>If the App Store declines your card in Uzbekistan, you can still buy Premium for your iPhone in som: in the StarsPaymee store on Telegram (@StarsPaymee_bot), 3 months costs {sum(P3, "en")} by QR, 6 months {sum(P6, "en")} and 12 months {sum(P12, "en")}.</b> An Uzcard or Humo card is enough, and you do not link it to your Apple ID. Premium attaches to your Telegram account, so it works on your iPhone and on your other devices.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#nega", label: "Why does the App Store decline the card?" },
          { href: "#obuna", label: "Do you already have a subscription?" },
          { href: "#qadamlar", label: "How do I buy Premium from an iPhone?" },
          { href: "#narx", label: "How much does it cost?" },
          { href: "#applepay", label: "Does Apple Pay help?" },
          { href: "#keldi", label: "How do I know Premium has arrived?" },
          { href: "#muammo", label: "I was charged but have no Premium. What now?" },
        ]}
      />
      <h2 id="nega">Why does the App Store decline the card?</h2>
      <p>If your bank declined the card, only the bank knows the exact reason, and Apple does not see it. You can check the rest yourself. According to <a href={DECLINED_EN} target="_blank" rel="noopener noreferrer">Apple’s support page</a> and Telegram’s own rules, these things can get in the way.</p>
      <CompareTable
        headers={["What may be in the way", "What to do"]}
        rows={[
          ["The type of card", <>For Uzbekistan, Apple lists <a href={METHODS} target="_blank" rel="noopener noreferrer">“most credit and debit cards”</a> and does not mention Uzcard or Humo. Try a Visa or Mastercard.</>],
          ["International payments are off", "Ask your bank to turn them on for the card."],
          ["The card details are out of date", "Open Settings → your name → Payment & Shipping, then update the card or add another one."],
          ["An earlier purchase is unpaid", <>Until you pay for it, the App Store will not process a new purchase or even let you download a free app. In the same Payment & Shipping section, add a working card and remove the old one, and the debt is charged to the new card. <a href={UNPAID_EN} target="_blank" rel="noopener noreferrer">Apple’s instructions</a></>],
          ["This Apple ID already has Premium", "One Apple ID can have only one Telegram Premium subscription at a time. A second account needs another way to pay."],
        ]}
      />

      <h2 id="obuna">Do you already have a subscription?</h2>
      <p>Check this first so you do not pay twice for the same Premium. Open Settings → your name → Subscriptions.</p>
      <ul>
        <li><b>Telegram Premium is listed as active.</b> You have a subscription. If you do not want it, <a href={CANCEL_EN} target="_blank" rel="noopener noreferrer">tap Cancel Subscription</a>. Premium keeps working until the paid period ends.</li>
        <li><b>It is not listed, but there is a star next to your name in Telegram.</b> Premium came another way, for example as a gift. Its status is in Telegram settings, under Telegram Premium. We have a separate guide to <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">finding the end date</Link>.</li>
        <li><b>Neither.</b> You can place a new order.</li>
      </ul>
      <p>If Premium is still active, our store will not take the order and shows “This account already has Premium”.</p>

      <h2 id="qadamlar">How do I buy Premium from an iPhone?</h2>
      <p>You do everything on one iPhone. You do not need a second phone to scan the code.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"The code works for 8 minutes"}>If the time runs out before you have paid, do not pay with the old code. Place a new order. If you have already paid, do not pay again. The HUMO PAY app cannot read this code yet, so add your Humo card to Click, Uzum Bank or Alif and pay from there.</Notice>
      <InlineCta text={`3 months of Premium by QR: ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />
      <p>The order needs no password and no code. If someone asks for your Apple ID password, your Telegram login code or an SMS code from your bank, stop the conversation.</p>

      <h2 id="narx">How much does it cost?</h2>
      <CompareTable headers={["Plan", "By QR", "Click, Payme, Uzum Bank or Paynet button"]} rows={priceRows("months", "en")} />
      <p>The buttons add 12%, and QR adds nothing. Choose QR even if you use Click or Uzum Bank, because the scanner in the same app reads the code. It is a one-time payment, and Premium does not renew itself.</p>
      <p>The App Store charges in dollars. <a href={APPSTORE} target="_blank" rel="noopener noreferrer">On its page for Uzbekistan</a>, the monthly subscription is {usd(APPLE_MONTH, "en")} and the annual one {usd(APPLE_YEAR, "en")}. At the Central Bank rate on {CHECKED.en}, that is about {appleUzs(APPLE_MONTH, "en")} and {appleUzs(APPLE_YEAR, "en")}. Both renew until you cancel them. If your card works in the App Store, compare the price there too. With the monthly subscription, 3 months means three charges.</p>
      <p>If you cannot decide on a plan, we have worked out <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">the difference between 3 and 6 months</Link>.</p>

      <h2 id="applepay">Does Apple Pay help?</h2>
      <p>Not at the moment. Apple’s <a href={METHODS} target="_blank" rel="noopener noreferrer">list of payment methods for Uzbekistan</a> does not include Apple Pay. The App Store charges the payment method linked to your Apple ID, so do not count on an Uzcard or Humo from your Wallet here.</p>
      <p>Apple Pay launched in Uzbekistan on 27 October 2026, and in November <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">Uzcard and Humo cards from some banks</a> were added. It is mainly for paying with your phone at a shop terminal.</p>

      <h2 id="keldi">How do I know Premium has arrived?</h2>
      <p>A star appears next to your name in Telegram. Do not look for Premium under Subscriptions on your iPhone. You did not buy it through Apple, so it will not be there. The Telegram Premium section in Telegram settings shows its status. Sign in to the same account on an iPad or a computer and Premium works there as well.</p>

      <h2 id="muammo">I was charged but have no Premium. What now?</h2>
      <ul>
        <li><b>The App Store charged you.</b> Open Subscriptions. If the subscription is there, check that Telegram is signed in to the account you used for the purchase. A subscription belongs to one account and cannot be moved to another. If it is not there, do not pay again. First look at your purchases at <a href={PURCHASES} target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>. You <a href={REFUND} target="_blank" rel="noopener noreferrer">request a refund</a> there too, and Apple decides.</li>
        <li><b>You paid in our store.</b> Do not pay again. Check the status under “Orders”. If Premium has not arrived after 15 minutes, send the receipt and order number to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Operators work every day from 08:00 to 24:00, Tashkent time.</li>
      </ul>
      <Sources
        label={"Sources"}
        items={[
          { href: DECLINED_EN, label: "Apple: if your payment method is declined", note: "October 2026" },
          { href: METHODS, label: "Apple: payment methods by country", note: "20 November 2026" },
          { href: TG_FAQ, label: "Telegram Premium FAQ" },
          { href: PAY_NEWS, label: "Spot: Apple Pay with Uzcard and Humo cards", note: "in Russian, November 2026" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Does @PremiumBot open on an iPhone?", answer: "Not in Telegram from the App Store, as Telegram itself explains. The bot opens in Telegram Desktop on a computer." },
  { question: "What if I change my Apple ID country?", answer: "You would have to spend all of your Apple balance, cancel some subscriptions and add a payment method for the new country. There is no need to do that just for Premium." },
  { question: "Will I be charged next month?", answer: "Not if you buy from us: Premium turns off when the time runs out. An App Store subscription renews until you cancel it." },
  { question: "Can I buy Premium for a friend’s iPhone?", answer: "Yes. Enter their @username instead of tapping “Me”. It does not matter which phone they use." },
  { question: "Is there a 1-month plan in the store?", answer: "Not at the moment. The shortest plan is 3 months." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 298,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Qo‘lda ushlab turilgan qora telefon, orqada ko‘cha",
      ru: "Чёрный телефон в руке на фоне улицы",
      en: "A black phone held in one hand against a street",
    },
    credit: { label: "Tomáš Hustoles / Burst", href: "https://www.shopify.com/stock-photos/photos/hand-holds-out-a-black-cell-phone-with-scenery-out-of-focus" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["iphone telegram premium olish","ayfonda premium sotib olish","app store karta qabul qilmayapti","app store telegram premium","iphone premium uzcard","iphone premium humo","купить telegram premium на айфоне","телеграм премиум без app store","app store отклоняет карту telegram premium","айфон не принимает карту премиум","telegram premium iphone uzbekistan","app store card declined telegram premium"],
  locales: {
    uz: {
      title: `iPhone’da Telegram Premium: App Store’siz ${sum(P3, "uz")}dan`,
      excerpt: "App Store kartani nega o‘tkazmaydi, faol obunani qayerdan ko‘rish mumkin va iPhone’dan Premium’ni so‘mda olish qadamlari.",
      metaTitle: { absolute: `iPhone’da Telegram Premium: App Store’siz ${uzsText(P3, "uz")}dan` },
      metaDescription: `App Store kartangizni o‘tkazmayaptimi? Sababini tekshiring yoki iPhone’da Telegram Premium’ni so‘mda oling: 3 oylik ${uzsText(P3, "uz")}, Uzcard yoki Humo, QR orqali.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "iPhone uchun muddatni tanlang",
      ctaBody: "Tugma botni ochadi, 3, 6 yoki 12 oylikni do‘konning o‘zida tanlaysiz.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium на iPhone без App Store: от ${sum(P3, "ru")}`,
      excerpt: "Почему App Store не принимает карту, где посмотреть активную подписку и как купить Premium с iPhone за сумы по шагам.",
      metaTitle: { absolute: `Telegram Premium на iPhone без App Store: от ${uzsText(P3, "ru")}` },
      metaDescription: `App Store отклоняет карту? Проверьте причину или купите Telegram Premium на iPhone за сумы: 3 месяца за ${uzsText(P3, "ru")}, карта Uzcard или Humo, оплата по QR.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Выберите срок для iPhone",
      ctaBody: "Кнопка откроет бота, а срок 3, 6 или 12 месяцев вы выберете в самом магазине.",
      faq: faqRu,
    },
    en: {
      title: `Telegram Premium on iPhone from ${sum(P3, "en")}, no App Store`,
      excerpt: "Why the App Store declines your card, where to see an active subscription and how to buy Premium in som from an iPhone.",
      metaTitle: { absolute: `Telegram Premium on iPhone from ${uzsText(P3, "en")}, no App Store` },
      metaDescription: `App Store declining your card in Uzbekistan? Check why, or buy Telegram Premium on your iPhone in som: 3 months for ${uzsText(P3, "en")} with Uzcard or Humo by QR.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Choose a plan for your iPhone",
      ctaBody: "The button opens the bot. You choose 3, 6 or 12 months in the store itself.",
      faq: faqEn,
    },
  },
};
