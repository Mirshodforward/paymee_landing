import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, KeyFacts, Sources } from "@/components/blog/aeo-blocks";
import { PREMIUM_LOGIN_PLANS, PREMIUM_PLANS, formatAmount, formatUzs, premiumPrice } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-premium-narxi-ozbekistonda-2026";

/** Narx maqolasi oxirgi marta qachon tekshirilgani — matnda ochiq ko‘rsatiladi. */
const PRICE_CHECKED = "2026-12-20";
const threeMonths = formatUzs(premiumPrice(3), "uz");
const sixMonths = formatUzs(premiumPrice(6), "uz");
const year = formatUzs(premiumPrice(12), "uz");
const monthly = formatUzs(Math.round(premiumPrice(12) / 12), "uz");
const prices = `3 oyga ${threeMonths}, 6 oyga ${sixMonths}, 12 oyga ${year}`;

/**
 * Narx jadvali `lib/products.ts` dan hisoblanadi.
 *
 * NIMA UCHUN: ilgari bu jadval qo‘lda yozilgan edi va sayt narxi
 * o‘zgarganda maqola eskirib qolardi. Endi raqamlar bitta manbadan keladi,
 * oyiga tushadigan summa esa shu yerda bo‘linadi — qo‘lda hisoblashda
 * xatolik bo‘lmaydi.
 */
function PriceTable({ locale }: { locale: "uz" | "ru" | "en" }) {
  const t = {
    uz: {
      headers: ["Muddat", "Jami", "Oyiga", "Kerak bo‘ladi"],
      month: (n: number) => `${n} oy`,
      username: "@username",
      login: "Login orqali (rasmiy)",
    },
    ru: {
      headers: ["Срок", "Цена", "В месяц", "Сценарий"],
      month: (n: number) => `${n} мес.`,
      username: "По username, ~5 с",
      login: "Через логин (офиц.)",
    },
    en: {
      headers: ["Term", "Price", "Per month", "Flow"],
      month: (n: number) => `${n} mo`,
      username: "By username, ~5 s",
      login: "Through sign-in",
    },
  }[locale];

  const rows = [
    ...PREMIUM_PLANS.map((p) => [
      t.month(p.months),
      formatUzs(p.priceUzs, locale),
      formatUzs(Math.round(p.priceUzs / p.months), locale),
      t.username,
    ]),
    ...PREMIUM_LOGIN_PLANS.map((p) => [
      t.month(p.months),
      formatUzs(p.priceUzs, locale),
      formatUzs(Math.round(p.priceUzs / p.months), locale),
      t.login,
    ]),
  ];

  return <CompareTable headers={t.headers} rows={rows} />;
}

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return (
    <p>
      StarsPaymee’da Telegram Premium 3 oyga <strong>{threeMonths.replaceAll(" ", "\u00a0")}</strong>,{" "}
      6 oyga <strong>{sixMonths.replaceAll(" ", "\u00a0")}</strong>, 12 oyga <strong>{year.replaceAll(" ", "\u00a0")}</strong> turadi.
      Tanlangan muddat uchun to‘liq summani bir yo‘la to‘laysiz.
      Yillik obuna oyiga taxminan {monthly}ga tushadi. Bu oylik hisob faqat taqqoslash uchun.
      1 oylik Premium hozircha sotuvda yo‘q.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <h2 id="narxlar">Telegram Premium narxlari (so‘mda)</h2>
      <p>
        «Jami» ustunida hozir to‘laydigan summangiz, «Oyiga» ustunida esa bir oyga to‘g‘ri keladigan xarajat ko‘rsatilgan.
        Narxlarni <time dateTime={PRICE_CHECKED}>{PRICE_CHECKED}</time> kuni do‘kon bilan solishtirdik.
      </p>
      <PriceTable locale="uz" />
      <p>
        O‘zingiz yoki sovg‘a oluvchi uchun @username kiriting. Akkaunt paroli va SMS-kod so‘ralmaydi.
      </p>

      <InlineCta text="Muddatni tanlang va so‘mda to‘lang." product={{ kind: "premium", months: 12 }} />

      <h2 id="oyiga">Oyiga hisoblaganda qaysi biri arzon?</h2>
      <p>
        Bir yil foydalanmoqchi bo‘lsangiz, 6 oylik obunani ikki marta olish jami{" "}
        {formatUzs(2 * premiumPrice(6), "uz")} turadi. Yillik tarif uchun {year} to‘laysiz.
        Farq <strong>{formatUzs(2 * premiumPrice(6) - premiumPrice(12), "uz")}</strong>.
      </p>

      <h2 id="tolov">To‘lov usullari: Visa ham, karta ham shart emas</h2>
      <p>
        Rasmiy yo‘ldan asosiy farq shu: xalqaro Visa/Mastercard kerak emas va akkauntingizga kirish so‘ralmaydi.
        So‘mda to‘lanadi, konvertatsiya yo‘q.
      </p>
      <ul>
        <li>
          <b>UzCard va HUMO</b> — bot ko‘rsatgan kartaga o‘tkazma.
        </li>
        <li>
          <b>Click</b> va <b>Payme</b> — ilova orqali bir bosishda:{" "}
          <Link href="/blog/click-payme-orqali-telegram-stars-sotib-olish">Click qo‘llanmasi</Link>,{" "}
          <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">Payme qo‘llanmasi</Link>.
        </li>
        <li>
          <b>Uzum</b> va <b>Paynet</b> — botdagi alohida to‘lov usullari, to‘lov avtomatik tasdiqlanadi. Uzum —
          Uzum Bank ilovasi orqali, Paynet — Paynet ilovasi yoki terminali orqali.
        </li>
        <li>
          <b>Naqd pul</b> — naqd pulni terminal, bank kassasi yoki cash-in bankomat orqali kartaga yoki Click/Payme
          hamyoniga solib, keyin botda oddiy to‘lovni tanlash ham mumkin.{" "}
          <Link href="/blog/naqd-pul-bilan-telegram-stars-sotib-olish">Batafsil qo‘llanma</Link>.
        </li>
        <li>
          <b>Rubl (SBP)</b> — Rossiyadan to‘laganda telefon raqami yoki QR orqali, karta rekvizitisiz.
        </li>
      </ul>
      <p>
        Premium narxi tanlangan to‘lov usuliga bog‘liq. Narx aksiya davrlarida o‘zgarishi mumkin, shuning uchun yakuniy summani buyurtma paytida botda ko‘rib
        oling — ko‘rsatilgan raqam yakuniy bo‘ladi.
      </p>

      <h2 id="nega-arzon">Nega bu narx App Store’dan arzon?</h2>
      <p>
        Apple App Store yoki Google Play orqali Premium olganda do‘kon ustamasi qo‘shiladi va xorijiy
        (Visa/Mastercard) karta talab qilinadi. Bundan tashqari narx dollarda ko‘rsatilgani uchun bank konvertatsiya
        komissiyasi ham qo‘shiladi. StarsPaymee mahalliy to‘lov tizimlari bilan to‘g‘ridan-to‘g‘ri ishlaydi —
        konvertatsiya ham, do‘kon ustamasi ham yo‘q. Batafsil:{" "}
        platformalar taqqoslovi.
      </p>

      <h2 id="qaysi">Qaysi paketni tanlash kerak?</h2>
      <KeyFacts label="Tavsiya">
        <li>
          <b>Eng kam to‘lov</b> — 3 oy uchun {threeMonths}.
        </li>
        <li>
          <b>Doimiy foydalansangiz</b> — 12 oylik eng tejamkor.
        </li>
        <li>
          <b>3 va 6 oylik orasida ikkilansangiz</b> — <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">ikkalasining farqi va hisobi</Link>.
        </li>
        <li>
          <b>Sovg‘a qilmoqchi bo‘lsangiz</b> — username oqimi ideal: akkaunt ma’lumoti kerak emas.
        </li>
      </KeyFacts>
      <p>
        Xarid tartibi — <Link href="/blog/telegram-premium-eng-oson-usul">eng oson usul</Link>; 1 oylik tarif —{" "}
        <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">alohida maqolada</Link>; sovg‘a —{" "}
        <Link href="/blog/telegram-premium-sovga-username-orqali">username orqali</Link>. Premium nima berishi —{" "}
        <Link href="/blog/telegram-premium-kerak">«Premium menga kerakmi?»</Link>
      </p>

      <Sources
        label="Manbalar"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "Premium rasmiy FAQ" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "joriy narxlar va buyurtma" },
        ]}
      />
    </>
  );
}

/* ---------------- RU ---------------- */
function RuAnswer() {
  return (
    <p>
      Цены на Telegram Premium в StarsPaymee. 3 месяца — 159 900 сум, 6 месяцев — 216 000 сум, 12 месяцев — 388 000 сум. Подписка на 1 месяц в StarsPaymee пока недоступна.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <h2 id="narxlar">Цены на Telegram Premium (в сумах)</h2>
      <p>
        Таблица ниже собирается из цен сайта автоматически, поэтому цифры здесь совпадают с текущими тарифами в
        боте. Дата последней сверки: <b>{PRICE_CHECKED}</b>.
      </p>
      <PriceTable locale="ru" />
      <p>
        Укажите свой @username или имя пользователя получателя. Пароль и код из СМС не нужны.
      </p>

      <InlineCta text="Выберите срок и оплатите в сумах." product={{ kind: "premium", months: 12 }} />

      <h2 id="oyiga">Что выгоднее в пересчёте на месяц?</h2>
      <KeyFacts label="Стоимость месяца">
        <li>
          3 месяца стоят 159 900 сум. Это 53 300 сум в месяц.
        </li>
        <li>
          <b>6 месяцев</b> — 216 000 сум, около 36 000 в месяц. Баланс цены и срока.
        </li>
        <li>
          <b>12 месяцев</b> — 388 000 сум, около 32 300 в месяц. Самый выгодный вариант.
        </li>
      </KeyFacts>
      <p>
        Годовая подписка обходится примерно в 32 333 сум в месяц. Две подписки на полгода стоят 432 000 сум. Если оплатить год сразу, вы сэкономите 44 000 сум.
      </p>

      <h2 id="tolov">Способы оплаты: ни Visa, ни даже карты</h2>
      <p>
        Главное отличие от официального пути: международная Visa/Mastercard не нужна, вход в аккаунт не
        запрашивается. Оплата в сумах, без конвертации.
      </p>
      <ul>
        <li>
          <b>UzCard и HUMO</b> — перевод на карту, которую показал бот.
        </li>
        <li>
          <b>Click</b> и <b>Payme</b> — в одно касание через приложение:{" "}
          <Link href="/blog/click-payme-orqali-telegram-stars-sotib-olish">руководство по Click</Link>,{" "}
          <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">руководство по Payme</Link>.
        </li>
        <li>
          <b>Uzum</b> и <b>Paynet</b> — отдельные способы оплаты в боте, платёж подтверждается автоматически.
          Uzum — через приложение Uzum Bank, Paynet — через приложение или терминал Paynet.
        </li>
        <li>
          <b>Наличные</b> — можно также внести их через терминал, кассу банка или cash-in банкомат на карту либо в
          кошелёк Click/Payme, а затем выбрать в боте обычную оплату.{" "}
          <Link href="/blog/naqd-pul-bilan-telegram-stars-sotib-olish">Подробное руководство</Link>.
        </li>
        <li>
          <b>Рубли (СБП)</b> — при оплате из России по номеру телефона или QR, без реквизитов карты.
        </li>
      </ul>
      <p>
        Итоговая стоимость Premium зависит от способа оплаты.
        В периоды акций цена может меняться, поэтому итоговую сумму смотрите в боте при заказе — показанное число и
        есть окончательное.
      </p>

      <h2 id="nega-arzon">Почему это дешевле, чем в App Store?</h2>
      <p>
        При покупке Premium через Apple App Store или Google Play добавляется наценка магазина и требуется
        зарубежная карта (Visa/Mastercard). Кроме того, цена указана в долларах, поэтому сверху ложится ещё и
        банковская комиссия за конвертацию. StarsPaymee работает напрямую с местными платёжными системами — нет ни
        конвертации, ни магазинной наценки. Подробнее:{" "}
        сравнение платформ.
      </p>

      <h2 id="qaysi">Какой пакет выбрать?</h2>
      <KeyFacts label="Рекомендация">
        <li>
          <b>Минимальная сумма покупки</b> — 159 900 сум за 3 месяца.
        </li>
        <li>
          <b>Пользуетесь постоянно</b> — 12 месяцев выгоднее всего.
        </li>
        <li>
          <b>Выбираете между 3 и 6 месяцами</b> — <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">разница и расчёт</Link>.
        </li>
        <li>
          <b>Дарите</b> — идеален сценарий по username: данные аккаунта не нужны.
        </li>
      </KeyFacts>
      <p>
        Порядок покупки — <Link href="/blog/telegram-premium-eng-oson-usul">самый простой способ</Link>; месячный
        тариф — <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">в отдельной статье</Link>; подарок —{" "}
        <Link href="/blog/telegram-premium-sovga-username-orqali">по username</Link>. Что даёт Premium —{" "}
        <Link href="/blog/telegram-premium-kerak">«нужен ли мне Premium?»</Link>
      </p>

      <Sources
        label="Источники"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "официальный FAQ Premium" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "актуальные цены и заказ" },
        ]}
      />
    </>
  );
}

/* ---------------- EN ---------------- */
function EnAnswer() {
  return (
    <p>
      Telegram Premium prices at StarsPaymee. 3 months cost 159,900 UZS, 6 months cost 216,000 UZS and 12 months cost 388,000 UZS. StarsPaymee doesn’t currently offer a one-month plan.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <h2 id="narxlar">Telegram Premium prices (in so‘m)</h2>
      <p>
        The table below is built from the site’s own prices, so these figures match the current plans in the bot.
        Last verified: <b>{PRICE_CHECKED}</b>.
      </p>
      <PriceTable locale="en" />
      <p>
        Enter your @username or the recipient’s. You won’t need a password or an SMS code.
      </p>

      <InlineCta text="Pick a term and pay in so‘m." product={{ kind: "premium", months: 12 }} />

      <h2 id="oyiga">Which works out cheaper per month?</h2>
      <KeyFacts label="Cost per month">
        <li>
          Three months cost 159,900 UZS, or 53,300 UZS per month.
        </li>
        <li>
          <b>6 months</b> — 216,000 UZS, about 36,000 per month. The balance of price and term.
        </li>
        <li>
          <b>12 months</b> — 388,000 UZS, about 32,300 per month. The best value.
        </li>
      </KeyFacts>
      <p>
        The annual plan averages about 32,333 UZS per month. Two six-month subscriptions would cost 432,000 UZS in total. Paying for a year upfront saves 44,000 UZS.
      </p>

      <h2 id="tolov">Payment methods: no Visa, and not even a card</h2>
      <p>
        The key difference from the official route: no international Visa/Mastercard, and no account sign-in.
        Payment is in so&lsquo;m, with no conversion.
      </p>
      <ul>
        <li>
          <b>UzCard and HUMO</b> — a transfer to the card the bot shows.
        </li>
        <li>
          <b>Click</b> and <b>Payme</b> — one tap in the app:{" "}
          <Link href="/blog/click-payme-orqali-telegram-stars-sotib-olish">the Click guide</Link>,{" "}
          <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">the Payme guide</Link>.
        </li>
        <li>
          <b>Uzum</b> and <b>Paynet</b> — separate payment methods in the bot, confirmed automatically. Uzum goes
          through the Uzum Bank app, Paynet through the Paynet app or a Paynet terminal.
        </li>
        <li>
          <b>Cash</b> — you can also put cash onto a card or into a Click/Payme wallet at a terminal, a bank desk or a
          cash-in ATM, and then pick the ordinary payment in the bot.{" "}
          <Link href="/blog/naqd-pul-bilan-telegram-stars-sotib-olish">Full guide</Link>.
        </li>
        <li>
          <b>Roubles (SBP)</b> — paying from Russia by phone number or QR, with no card details.
        </li>
      </ul>
      <p>
        The Premium price depends on the payment method. Prices can move during promotions, so check the final total in the bot when you order — the number shown
        is the one you pay.
      </p>

      <h2 id="nega-arzon">Why is this cheaper than the App Store?</h2>
      <p>
        Buying Premium through the Apple App Store or Google Play adds a store margin and requires a foreign
        Visa/Mastercard. On top of that the price is quoted in dollars, so a bank conversion fee lands as well.
        StarsPaymee works directly with local payment systems — no conversion and no store margin. More detail:{" "}
        the platform comparison.
      </p>

      <h2 id="qaysi">Which pack should you pick?</h2>
      <KeyFacts label="Recommendation">
        <li>
          <b>Lowest upfront cost</b> — 159,900 UZS for 3 months.
        </li>
        <li>
          <b>Using it permanently</b> — 12 months is the best value.
        </li>
        <li>
          <b>Choosing between 3 and 6 months</b> — <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">the difference, worked out</Link>.
        </li>
        <li>
          <b>Buying a gift</b> — the username flow is ideal: no account details needed.
        </li>
      </KeyFacts>
      <p>
        For the buying process see <Link href="/blog/telegram-premium-eng-oson-usul">the easiest way</Link>; the
        monthly plan has <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">its own article</Link>; gifting is
        covered in <Link href="/blog/telegram-premium-sovga-username-orqali">gifting by username</Link>. What
        Premium actually gives you: <Link href="/blog/telegram-premium-kerak">“do I need Premium?”</Link>
      </p>

      <Sources
        label="Sources"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "official Premium FAQ" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "current prices and ordering" },
        ]}
      />
    </>
  );
}

const uzFaq = [
  {
    question: "Telegram Premium O‘zbekistonda qancha turadi?",
    answer:
      `StarsPaymee’da Telegram Premium ${prices} turadi. Tanlangan muddat uchun to‘liq summa bir yo‘la to‘lanadi.`,
  },
  { question: "Qaysi muddat oyiga eng arzon?", answer: `12 oylik tarif oyiga taxminan ${monthly}ga tushadi. Yillik to‘lov ${year}.` },
  {
    question: "1 oylik Premium olish mumkinmi?",
    answer: `StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. Eng qisqa tarif 3 oyga ${threeMonths}.`,
  },
  {
    question: "Narxlar qachon oxirgi marta tekshirilgan?",
    answer: `Narxlarni ${PRICE_CHECKED} kuni do‘kon bilan solishtirdik. Buyurtma berayotganda jami summani tekshiring.`,
  },
  {
    question: "Nega App Store’dan arzon?",
    answer: "Do‘kon ustamasi va valyuta konvertatsiyasi komissiyasi yo‘q — to‘lov mahalliy tizimda, so‘mda o‘tadi.",
  },
  { question: "Xorijiy karta kerakmi?", answer: "Yo‘q. UzCard, HUMO, Click, Payme, Uzum yoki Paynet yetarli." },
  {
    question: "Narx keyinchalik o‘zgaradimi?",
    answer: "Joriy aniq summani har doim @StarsPaymee_bot da yoki Premium sahifasida ko‘rish mumkin.",
  },
];

const ruFaq = [
  {
    question: "Сколько стоит Telegram Premium в Узбекистане?",
    answer:
      "По username: 3 мес — 159 900, 6 мес — 216 000, 12 мес — 388 000 сум. Все сроки — по username, без пароля.",
  },
  { question: "Какой срок выгоднее в месяц?", answer: "В потоке по username — 12 месяцев, около 32 300 сум в месяц." },
  {
    question: "Можно ли купить Premium на 1 месяц?",
    answer: "Подписка на 1 месяц в StarsPaymee пока недоступна. Минимальный срок — 3 месяца за 159 900 сум.",
  },
  {
    question: "Когда цены сверялись в последний раз?",
    answer: `Таблица в статье собирается из цен сайта автоматически; дата последней сверки — ${PRICE_CHECKED}.`,
  },
  {
    question: "Почему дешевле, чем в App Store?",
    answer: "Нет наценки магазина и комиссии за конвертацию — платёж проходит в местной системе, в сумах.",
  },
  { question: "Нужна ли иностранная карта?", answer: "Нет. Достаточно UzCard, HUMO, Click, Payme, Uzum или Paynet." },
  {
    question: "Могут ли цены измениться?",
    answer: "Актуальную сумму всегда видно в @StarsPaymee_bot или на странице Premium.",
  },
];

const enFaq = [
  {
    question: "How much does Telegram Premium cost in Uzbekistan?",
    answer:
      "By username: 3 months — 159,900, 6 months — 216,000, 12 months — 388,000 UZS. Every term goes by username, with no password.",
  },
  { question: "Which term is cheapest per month?", answer: "In the username flow, 12 months — about 32,300 UZS a month." },
  {
    question: "Can I buy Premium for one month?",
    answer: "StarsPaymee doesn’t currently offer a one-month plan. The shortest subscription costs 159,900 UZS for 3 months.",
  },
  {
    question: "When were the prices last verified?",
    answer: `The table is generated from the site’s own prices; the last verification date is ${PRICE_CHECKED}.`,
  },
  {
    question: "Why is it cheaper than the App Store?",
    answer: "There is no store margin and no conversion fee — the payment runs in the local system, in so‘m.",
  },
  { question: "Do I need a foreign card?", answer: "No. UzCard, HUMO, Click, Payme, Uzum or Paynet is enough." },
  {
    question: "Can the prices change?",
    answer: "The exact current amount is always visible in @StarsPaymee_bot or on the Premium page.",
  },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Premium",
  type: "info",
  datePublished: "2026-06-20",
  dateModified: PRICE_CHECKED,
  keywords: [
    "telegram premium narxi",
    "telegram premium narxi ozbekistonda",
    "arzon telegram premium",
    "telegram premium 12 oy narxi",
    "telegram premium 3 6 oy paket",
    "telegram premium tolov usullari",
    "telegram premium qancha turadi",
    "telegram premium tariflari",
    "premium 12 oy narxi",
    "цена telegram premium узбекистан",
  ],
  locales: {
    uz: {
      title: "O‘zbekistonda Telegram Premium narxi — 3, 6 va 12 oy",
      excerpt: "Qaysi tarifda hozir kamroq to‘laysiz? Qaysi biri yil davomida arzonroq tushadi? Uchala muddatni jami to‘lov va oylik xarajat bo‘yicha solishtiring.",
      metaTitle: { absolute: `Telegram Premium narxi — 3 oy ${formatAmount(premiumPrice(3), "uz")}, 12 oy ${year}` },
      metaDescription:
        `O‘zbekistonda Telegram Premium ${prices} turadi. Jami to‘lov va oylik xarajatni solishtiring.`,
      answerTitle: "Qisqa javob",
      answerPlans: "premium",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Premium’ni so‘mda oling",
      ctaBody: "@StarsPaymee_bot — muddatni tanlang, UzCard, HUMO, Click yoki Payme bilan to‘lang.",
      faq: uzFaq,
    },
    ru: {
      title: "Цена Telegram Premium в Узбекистане (2026)",
      excerpt:
        "Все действующие тарифы в одном месте: 3, 6 и 12 месяцев по username, стоимость месяца и дата последней сверки.",
      metaTitle: "Цена Telegram Premium в Узбекистане — 2026",
      metaDescription:
        "Цена Telegram Premium в Узбекистане: 3 мес 159 900, 6 мес 216 000, 12 мес 388 000 сум — все по username. Стоимость месяца и способы оплаты.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Оформите Premium в сумах",
      ctaBody: "@StarsPaymee_bot — выберите срок и оплатите через UzCard, HUMO, Click или Payme.",
      faq: ruFaq,
    },
    en: {
      title: "Telegram Premium pricing in Uzbekistan (2026)",
      excerpt:
        "Every current plan in one place: 3, 6 and 12 months by username, the cost per month and the last verification date.",
      metaTitle: "Telegram Premium pricing in Uzbekistan — 2026",
      metaDescription:
        "Telegram Premium prices in Uzbekistan: 3 months 159,900, 6 months 216,000, 12 months 388,000 UZS — all by username. Monthly cost and payment methods.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Get Premium in so‘m",
      ctaBody: "@StarsPaymee_bot — choose a term and pay with UzCard, HUMO, Click or Payme.",
      faq: enFaq,
    },
  },
};
