import { Link } from "@/i18n/navigation";
import { InlineCta, Sources, KeyFacts, Steps, Step } from "@/components/blog/aeo-blocks";
import { PremiumPlanBoard } from "@/components/blog/premium-plan-board";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-premium-narxi";

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return (
    <p>
      3 oylik tarifda Telegram Premium oyiga 53 300 so‘m, 6 oylikda 36 000 so‘m, 12 oylikda taxminan 32 333 so‘mga tushadi. Tanlangan muddat uchun to‘liq summani bir yo‘la to‘laysiz. StarsPaymee’da 1 oylik tarif hozircha sotuvda yo‘q.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <h2 id="omillar">Premium narxiga ta’sir qiluvchi omillar</h2>
      <KeyFacts label="Narx nimaga bog‘liq">
        <li><b>Obuna muddati</b> — 3, 6 yoki 12 oy.</li>
        <li><b>To‘lov platformasi</b> — App Store, Google Play yoki veb orqali narx farq qilishi mumkin.</li>
        <li><b>Mintaqa</b> — turli davlatlarda narx valyuta kursiga qarab o‘zgaradi.</li>
        <li><b>To‘lov usuli</b> — yakuniy summaga ta’sir qiladi. Botda karta o‘tkazmasi va onlayn to‘lov narxini solishtiring.</li>
      </KeyFacts>

      <h2 id="jadval">Joriy tariflar</h2>
      <PremiumPlanBoard locale="uz" flow="username" />

      <h2 id="uzoq">Uzoq muddatli obuna nima uchun tejamli?</h2>
      <p>
        Yillik tarifda oyiga taxminan 32 333 so‘m sarflaysiz. Masalan, ikkita 6 oylik obuna jami 432 000 so‘m turadi. 12 oylik tarifni birdan olsangiz, 44 000 so‘m tejaysiz.
      </p>

      <InlineCta text="Muddatni tanlang — yakuniy summani ko‘ring." />

      <h2 id="rasmiy">Rasmiy narx va muqobil xizmatlar narxi</h2>
      <p>
        Rasmiy ilova orqali sotib olishda App Store yoki Google Play komissiyalari narxni oshirishi mumkin. Shu
        sababli ko‘pchilik mahalliy xizmat orqali sotib olishni afzal ko‘radi — to‘lov so‘mda, konvertatsiyasiz.
      </p>

      <h2 id="tekshirish">Narxni qanday tekshirish kerak?</h2>
      <Steps>
        <Step title="1. Botni oching">@StarsPaymee_bot.</Step>
        <Step title="2. Premium bo‘limini tanlang">Tariflar ro‘yxati chiqadi.</Step>
        <Step title="3. Muddatni belgilang">Yakuniy summa ko‘rsatiladi.</Step>
        <Step title="4. Tasdiqlang">Tasdiqlangan summa o‘zgarmaydi.</Step>
      </Steps>

      <p>
        Qarang: <Link href="/blog/telegram-premium-eng-oson-usul">Premium sotib olish</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">arzon narxda olish</Link> va{" "}
        <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">1 oylik tarif haqida</Link>.
      </p>

      <Sources
        label="Manbalar"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "Telegram Premium rasmiy FAQ" },
          { href: "https://cbu.uz/", label: "cbu.uz", note: "Markaziy bank — valyuta kurslari" },
        ]}
      />
    </>
  );
}

/* ---------------- RU ---------------- */
function RuAnswer() {
  return (
    <p>
      Месяц Telegram Premium обходится в 53 300 сум при покупке на 3 месяца, 36 000 сум на полгода и примерно 32 333 сум на год. Вы оплачиваете весь срок сразу. Подписка на 1 месяц в StarsPaymee пока недоступна.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <h2 id="omillar">Факторы, влияющие на цену Premium</h2>
      <KeyFacts label="От чего зависит цена">
        <li><b>Срок подписки</b> — 3, 6 или 12 месяцев.</li>
        <li><b>Платформа оплаты</b> — цена может отличаться в App Store, Google Play или в вебе.</li>
        <li><b>Регион</b> — в разных странах цена меняется по курсу валюты.</li>
        <li><b>Способ оплаты</b> — влияет на итог. Сравните в боте сумму при переводе на карту и при онлайн-оплате.</li>
      </KeyFacts>

      <h2 id="jadval">Актуальные тарифы</h2>
      <PremiumPlanBoard locale="ru" flow="username" />

      <h2 id="uzoq">Почему длительная подписка выгоднее?</h2>
      <p>
        Годовая подписка обходится примерно в 32 333 сум в месяц. Две подписки на полгода стоят 432 000 сум. Если оплатить год сразу, вы сэкономите 44 000 сум.
      </p>

      <InlineCta text="Выберите срок — увидите итоговую сумму." />

      <h2 id="rasmiy">Официальная цена и цены альтернатив</h2>
      <p>
        При покупке через официальное приложение комиссии App Store или Google Play могут повысить цену. Поэтому
        многие предпочитают местный сервис — оплата в сумах, без конвертации.
      </p>

      <h2 id="tekshirish">Как проверить цену?</h2>
      <Steps>
        <Step title="1. Откройте бота">@StarsPaymee_bot.</Step>
        <Step title="2. Выберите раздел Premium">Появится список тарифов.</Step>
        <Step title="3. Укажите срок">Показывается итоговая сумма.</Step>
        <Step title="4. Подтвердите">Подтверждённая сумма не меняется.</Step>
      </Steps>

      <p>
        Смотрите: <Link href="/blog/telegram-premium-eng-oson-usul">покупка Premium</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">как купить дешевле</Link> и{" "}
        <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">вопросы о подписке на месяц</Link>.
      </p>

      <Sources
        label="Источники"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "официальный FAQ Telegram Premium" },
          { href: "https://cbu.uz/", label: "cbu.uz", note: "Центральный банк — курсы валют" },
        ]}
      />
    </>
  );
}

/* ---------------- EN ---------------- */
function EnAnswer() {
  return (
    <p>
      Telegram Premium averages 53,300 UZS per month for 3 months, 36,000 UZS for 6 months or about 32,333 UZS for 12 months. You pay for the entire term upfront. StarsPaymee doesn’t currently offer a one-month plan.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <h2 id="omillar">What affects the Premium price</h2>
      <KeyFacts label="What the price depends on">
        <li><b>Subscription term</b> — 3, 6 or 12 months.</li>
        <li><b>Payment platform</b> — the price can differ on App Store, Google Play or the web.</li>
        <li><b>Region</b> — prices shift with the exchange rate across countries.</li>
        <li><b>Payment method</b> — can affect the total. Compare the card transfer and online payment amounts in the bot.</li>
      </KeyFacts>

      <h2 id="jadval">Current plans</h2>
      <PremiumPlanBoard locale="en" flow="username" />

      <h2 id="uzoq">Why a longer subscription is better value</h2>
      <p>
        The annual plan averages about 32,333 UZS per month. Two six-month subscriptions would cost 432,000 UZS in total. Paying for a year upfront saves 44,000 UZS.
      </p>

      <InlineCta text="Choose a term — see the final total." />

      <h2 id="rasmiy">The official price versus alternatives</h2>
      <p>
        Buying through the official app can add App Store or Google Play fees that raise the price. That is why many
        people prefer a local service — payment in so‘m, with no conversion.
      </p>

      <h2 id="tekshirish">How to check the price</h2>
      <Steps>
        <Step title="1. Open the bot">@StarsPaymee_bot.</Step>
        <Step title="2. Choose the Premium section">The list of plans appears.</Step>
        <Step title="3. Set a term">The final total is shown.</Step>
        <Step title="4. Confirm">A confirmed total does not change.</Step>
      </Steps>

      <p>
        See: <Link href="/blog/telegram-premium-eng-oson-usul">buying Premium</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">getting it cheaper</Link> and{" "}
        <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">one-month availability</Link>.
      </p>

      <Sources
        label="Sources"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "official Telegram Premium FAQ" },
          { href: "https://cbu.uz/", label: "cbu.uz", note: "Central Bank — exchange rates" },
        ]}
      />
    </>
  );
}

const uzFaq = [
  { question: "Telegram Premium narxi qancha?", answer: "3 oy 159 900, 6 oy 216 000, 12 oy 388 000 so‘m — hammasi username orqali." },
  { question: "Qaysi muddat tejamli?", answer: "12 oylik — oyiga tushadigan xarajat eng past." },
  { question: "1 oylik Premium olish mumkinmi?", answer: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. Eng qisqa tarif 3 oyga 159 900 so‘m." },
  { question: "Narx nega platformaga qarab farq qiladi?", answer: "App Store va Google Play o‘z komissiyasini qo‘shadi." },
  { question: "Narx o‘zgaradimi?", answer: "Bozor sharoitiga qarab yangilanishi mumkin — botda joriy narxni tekshiring." },
  { question: "Tasdiqlangan summa o‘zgaradimi?", answer: "Yo‘q, buyurtma tasdiqlangach summa qat’iy." },
  { question: "Qaysi valyutada to‘layman?", answer: "So‘mda (UZS); rublda faqat SBP orqali." },
  { question: "Chegirma bo‘ladimi?", answer: "Aksiyalar davriy bo‘lib turadi — botni kuzatib boring." },
];

const ruFaq = [
  { question: "Сколько стоит Telegram Premium?", answer: "3 мес. 159 900, 6 мес. 216 000, 12 мес. 388 000 сум — все сроки по username." },
  { question: "Какой срок выгоднее?", answer: "12 месяцев — самая низкая стоимость в пересчёте на месяц." },
  { question: "Можно ли купить Premium на 1 месяц?", answer: "Подписка на 1 месяц в StarsPaymee пока недоступна. Минимальный срок — 3 месяца за 159 900 сум." },
  { question: "Почему цена зависит от платформы?", answer: "App Store и Google Play добавляют свою комиссию." },
  { question: "Меняется ли цена?", answer: "Может обновляться по рыночным условиям — проверяйте в боте." },
  { question: "Меняется ли подтверждённая сумма?", answer: "Нет, после подтверждения заказа сумма фиксирована." },
  { question: "В какой валюте оплата?", answer: "В сумах (UZS); в рублях — только через СБП." },
  { question: "Бывают ли скидки?", answer: "Акции проходят периодически — следите за ботом." },
];

const enFaq = [
  { question: "How much does Telegram Premium cost?", answer: "3 mo 159,900, 6 mo 216,000, 12 mo 388,000 UZS — every term through the username flow." },
  { question: "Which term is best value?", answer: "Twelve months — the lowest effective monthly cost." },
  { question: "Can I buy Premium for one month?", answer: "StarsPaymee doesn’t currently offer a one-month plan. The shortest subscription costs 159,900 UZS for 3 months." },
  { question: "Why does the price depend on the platform?", answer: "App Store and Google Play add their own fee." },
  { question: "Do prices change?", answer: "They can update with market conditions — check in the bot." },
  { question: "Can a confirmed total change?", answer: "No, once the order is confirmed the amount is fixed." },
  { question: "Which currency do I pay in?", answer: "So‘m (UZS); roubles only through SBP." },
  { question: "Are there discounts?", answer: "Promotions run periodically — keep an eye on the bot." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Premium",
  type: "info",
  datePublished: "2026-08-02",
  dateModified: "2026-12-19",
  keywords: [
    "telegram premium narxi",
    "premium narxi qancha",
    "telegram premium oylik narx",
    "premium yillik narx",
    "telegram premium tarif 2026",
    "premium narx uzbekistan",
  ],
  locales: {
    uz: {
      title: "Telegram Premium oyiga qancha tushadi?",
      excerpt:
        "Telegram Premium tariflari: 3, 6 va 12 oylik narxlar, narxga ta’sir qiluvchi omillar va uzoq muddatli obuna nega tejamli.",
      metaTitle: "Telegram Premium narxi — 3, 6 va 12 oy taqqoslanadi",
      metaDescription:
        "Telegram Premium narxi: 3 oy 159 900, 6 oy 216 000, 12 oy 388 000 so‘m — hammasi username orqali. Narxga ta’sir qiluvchi omillar.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Tarifni tanlang",
      ctaBody: "@StarsPaymee_bot da muddatni belgilang — yakuniy summa darhol ko‘rinadi.",
      faq: uzFaq,
    },
    ru: {
      title: "Сколько стоит месяц Telegram Premium при оплате на 3, 6 и 12 месяцев?",
      excerpt:
        "Тарифы Telegram Premium: цены на 3, 6 и 12 месяцев, факторы, влияющие на цену, и почему длительная подписка выгоднее.",
      metaTitle: "Цена Telegram Premium на 3, 6 и 12 месяцев",
      metaDescription:
        "Цена Telegram Premium: 3 мес. 159 900, 6 мес. 216 000, 12 мес. 388 000 сум — все по username. Что влияет на цену.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выберите тариф",
      ctaBody: "Укажите срок в @StarsPaymee_bot — итоговая сумма появится сразу.",
      faq: ruFaq,
    },
    en: {
      title: "How much does Telegram Premium cost per month?",
      excerpt:
        "Telegram Premium plans: prices for 3, 6 and 12 months, the factors that affect them, and why a longer subscription is better value.",
      metaTitle: "Telegram Premium prices for 3, 6 and 12 months",
      metaDescription:
        "Telegram Premium price: 3 mo 159,900, 6 mo 216,000, 12 mo 388,000 UZS — all via username. What affects the price.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Pick a plan",
      ctaBody: "Set a term in @StarsPaymee_bot — the final total appears instantly.",
      faq: enFaq,
    },
  },
};
