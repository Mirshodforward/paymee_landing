import { Link } from "@/i18n/navigation";
import {
  InfoCard,
  InfoGrid,
  InlineCta,
  KeyFacts,
  Sources,
  Step,
  Steps,
} from "@/components/blog/aeo-blocks";
import { PremiumPlanBoard } from "@/components/blog/premium-plan-board";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "ozbekistonda-oylik-premium-uza-humo";

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return (
    <p>
      <b>StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. Eng qisqa tarif 3 oyga 159 900 so‘m.</b> UzCard yoki HUMO orqali 6 va 12 oylik tariflarni ham olishingiz mumkin. To‘lovdan oldin muddatni va jami summani tekshiring.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <h2 id="qisqa">Oyiga 53 300 so‘m degani nima?</h2>
      <p>3 oy uchun 159 900 so‘m to‘laysiz. Bu oyiga 53 300 so‘mga teng. Sizga faqat bir oy kerak bo‘lsa, uch oylik buyurtmani tasdiqlamang. Do‘konda kerakli muddat paydo bo‘lganini avval tekshiring.</p>

      <h2 id="narx">3, 6 yoki 12 oyga qancha to‘laysiz?</h2>
      <PremiumPlanBoard locale="uz" />
      <p>Yillik tarifda oyiga taxminan 32 333 so‘m sarflaysiz. Masalan, ikkita 6 oylik obuna jami 432 000 so‘m turadi. 12 oylik tarifni birdan olsangiz, 44 000 so‘m tejaysiz.</p>
      <InlineCta text="3 oylik Premium — 159 900 so‘m" product={{ kind: "premium", months: 3 }} />

      <h2 id="karta">UzCard va HUMO bilan to‘lash</h2>
      <p>
        Bu yerda xalqaro karta umuman kerak emas — to‘lov mahalliy to‘lov tizimi ichida, so‘mda o‘tadi. Ya’ni
        kartangizni «xalqaro operatsiyalar uchun ochish» yoki valyuta konvertatsiyasi bilan ovora bo‘lish shart
        emas.
      </p>
      <InfoGrid>
        <InfoCard emoji="💳" title="UzCard / HUMO">
          Bot ko‘rsatgan kartaga aynan ko‘rsatilgan summani bank ilovangizdan o‘tkazasiz.
        </InfoCard>
        <InfoCard emoji="🟢" title="Click / Payme / Uzum">
          Ilovada bir bosishda — karta rekvizitlarini qayta kiritmasdan.
        </InfoCard>
        <InfoCard emoji="🏧" title="Paynet">
          Paynet ilovasi yoki terminali orqali.
        </InfoCard>
        <InfoCard emoji="🚫" title="Visa kerak emas">
          Narx so‘mda ko‘rsatiladi, bank konvertatsiya komissiyasi qo‘shilmaydi.
        </InfoCard>
      </InfoGrid>
      <p>Qayta to‘lamang. Telegram sozlamalaridagi Premium bo‘limini tekshiring. Obuna ko‘rinmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing.</p>

      <h2 id="qadamlar">Xariddan oldin nimalarni tekshirish kerak?</h2>
      <Steps>
        <Step title="Muddatni tekshiring">@StarsPaymee_bot orqali do‘konni oching. Premium bo‘limidan 3, 6 yoki 12 oyni tanlang.</Step>
        <Step title="Oluvchini tasdiqlang">O‘zingiz yoki sovg‘a oluvchi uchun @username kiriting. Akkaunt paroli va SMS-kod so‘ralmaydi.</Step>
        <Step title="Jami narxni tekshiring">Tanlangan muddat va umumiy narxni jadval bilan solishtiring. Ikkalasi ham sizga mos bo‘lsa, to‘lov usulini tanlang.</Step>
      </Steps>

      <h2 id="tekshirish">Premium faollashganini qanday tekshirish kerak</h2>
      <KeyFacts label="Uchta tekshiruv">
        <li>
          <b>Profil rozetkasi</b> — ismingiz yonida Premium yulduzchasi paydo bo‘ladi. Uni o‘zingiz ham, boshqalar
          ham ko‘radi.
        </li>
        <li>
          <b>Sozlamalar</b> — Telegram sozlamalarida «Telegram Premium» bo‘limi ochiladi va u yerda obuna tugash
          sanasi ko‘rsatiladi. Aynan shu sana muddatning haqiqiy tasdig‘i.
        </li>
        <li>
          <b>Amaliy sinov</b> — 2 GB dan katta fayl yuborib ko‘ring yoki Premium stikerlardan birini oching; ishlasa,
          obuna faol.
        </li>
      </KeyFacts>
      <p>
        Agar to‘lov o‘tgan-u, yuqoridagilarning hech biri ko‘rinmasa — Telegram’ni to‘liq yopib qayta oching
        (ba’zan ilova holatni darrov yangilamaydi). Shundan keyin ham o‘zgarmasa, buyurtma raqami bilan{" "}
        <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">
          @StarsPaymeeSupport
        </a>{" "}
        ga yozing.
      </p>

      <p>
        Qarang: <Link href="/blog/telegram-premium-eng-oson-usul">Premium olishning eng oson usuli</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">barcha tariflar va narxlar</Link>,{" "}
        <Link href="/blog/telegram-premium-kerak">Premium menga kerakmi?</Link>
      </p>

      <Sources
        label="Manbalar"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "Telegram Premium rasmiy FAQ" },
          { href: "https://uzcard.uz/", label: "uzcard.uz", note: "UzCard milliy to‘lov tizimi" },
          { href: "https://click.uz/", label: "click.uz", note: "Click to‘lov tizimi" },
        ]}
      />
    </>
  );
}

/* ---------------- RU ---------------- */
function RuAnswer() {
  return (
    <p>
      <b>Подписка на 1 месяц в StarsPaymee пока недоступна. Минимальный срок — 3 месяца за 159 900 сум.</b> Картой UzCard или HUMO также можно оплатить 6 или 12 месяцев. Перед оплатой проверьте срок и сумму заказа.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <h2 id="qisqa">Что означает цена 53 300 сум в месяц?</h2>
      <p>3 месяца стоят 159 900 сум. Это 53 300 сум в месяц. Если нужен только один месяц, не подтверждайте заказ на три месяца. Сначала проверьте, появился ли нужный срок в магазине.</p>

      <h2 id="narx">Сколько стоят 3, 6 и 12 месяцев?</h2>
      <PremiumPlanBoard locale="ru" />
      <p>Годовая подписка обходится примерно в 32 333 сум в месяц. Две подписки на полгода стоят 432 000 сум. Если оплатить год сразу, вы сэкономите 44 000 сум.</p>
      <InlineCta text="Premium на 3 месяца — 159 900 сум" product={{ kind: "premium", months: 3 }} />

      <h2 id="karta">Оплата картой UzCard и Humo</h2>
      <p>
        Международная карта здесь не нужна вообще — платёж проходит внутри местной платёжной системы, в сумах. Не
        нужно «открывать карту для международных операций» и разбираться с конвертацией валюты.
      </p>
      <InfoGrid>
        <InfoCard emoji="💳" title="UzCard / Humo">
          Переводите ровно указанную сумму на карту, которую показал бот, из своего банковского приложения.
        </InfoCard>
        <InfoCard emoji="🟢" title="Click / Payme / Uzum">
          В один клик в приложении — без повторного ввода реквизитов.
        </InfoCard>
        <InfoCard emoji="🏧" title="Paynet">
          Через приложение или терминал Paynet.
        </InfoCard>
        <InfoCard emoji="🚫" title="Виза не нужна">
          Цена показывается в сумах, комиссия банка за конвертацию не добавляется.
        </InfoCard>
      </InfoGrid>
      <p>Не платите повторно. Откройте раздел Premium в настройках Telegram. Если подписка не появилась, сообщите номер заказа в @StarsPaymeeSupport.</p>

      <h2 id="qadamlar">Что проверить перед оплатой?</h2>
      <Steps>
        <Step title="Проверьте срок">Откройте магазин через @StarsPaymee_bot и выберите в разделе Premium 3, 6 или 12 месяцев.</Step>
        <Step title="Проверьте получателя">Укажите свой @username или имя пользователя получателя. Пароль и код из СМС не нужны.</Step>
        <Step title="Сверьте сумму">Сравните срок и итоговую сумму заказа с таблицей. Если всё верно, выберите способ оплаты.</Step>
      </Steps>

      <h2 id="tekshirish">Как проверить, что Premium активировался</h2>
      <KeyFacts label="Три проверки">
        <li>
          <b>Значок в профиле</b> — рядом с именем появляется звёздочка Premium. Её видите и вы, и другие
          пользователи.
        </li>
        <li>
          <b>Настройки</b> — в настройках Telegram открывается раздел «Telegram Premium» с датой окончания
          подписки. Именно эта дата — настоящее подтверждение срока.
        </li>
        <li>
          <b>Практическая проверка</b> — отправьте файл больше 2 ГБ или откройте премиум-стикер; если работает,
          подписка активна.
        </li>
      </KeyFacts>
      <p>
        Если оплата прошла, а ничего из перечисленного не видно — полностью закройте и снова откройте Telegram
        (иногда приложение не обновляет состояние сразу). Если и после этого ничего не изменилось, напишите в{" "}
        <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">
          @StarsPaymeeSupport
        </a>{" "}
        с номером заказа.
      </p>

      <p>
        Смотрите: <Link href="/blog/telegram-premium-eng-oson-usul">самый простой способ оформить Premium</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">все тарифы и цены</Link>,{" "}
        <Link href="/blog/telegram-premium-kerak">нужен ли мне Premium?</Link>
      </p>

      <Sources
        label="Источники"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "официальный FAQ Telegram Premium" },
          { href: "https://uzcard.uz/", label: "uzcard.uz", note: "национальная платёжная система UzCard" },
          { href: "https://click.uz/", label: "click.uz", note: "платёжная система Click" },
        ]}
      />
    </>
  );
}

/* ---------------- EN ---------------- */
function EnAnswer() {
  return (
    <p>
      <b>StarsPaymee doesn’t currently offer a one-month plan. The shortest subscription costs 159,900 UZS for 3 months.</b> You can also pay for 6 or 12 months with UzCard or HUMO. Check the term and full amount before paying.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <h2 id="qisqa">What does 53,300 UZS per month mean?</h2>
      <p>Three months cost 159,900 UZS, or 53,300 UZS per month. If you only need one month, don’t confirm a three-month order. Check whether the term you want is available before paying.</p>

      <h2 id="narx">What do 3, 6 and 12 months cost?</h2>
      <PremiumPlanBoard locale="en" />
      <p>The annual plan averages about 32,333 UZS per month. Two six-month subscriptions would cost 432,000 UZS in total. Paying for a year upfront saves 44,000 UZS.</p>
      <InlineCta text="3 months of Premium — 159,900 UZS" product={{ kind: "premium", months: 3 }} />

      <h2 id="karta">Paying with UzCard and HUMO</h2>
      <p>
        No international card is involved at all — the payment runs inside the local payment system, in so‘m. There
        is nothing to “enable for international transactions” and no currency conversion to think about.
      </p>
      <InfoGrid>
        <InfoCard emoji="💳" title="UzCard / HUMO">
          Send exactly the shown amount to the card the bot displays, from your banking app.
        </InfoCard>
        <InfoCard emoji="🟢" title="Click / Payme / Uzum">
          One tap in the app — no re-entering card details.
        </InfoCard>
        <InfoCard emoji="🏧" title="Paynet">
          Through the Paynet app or a Paynet terminal.
        </InfoCard>
        <InfoCard emoji="🚫" title="No Visa needed">
          The price is shown in so‘m and no bank conversion fee is added.
        </InfoCard>
      </InfoGrid>
      <p>Avoid paying twice. Check the Premium section of Telegram settings. If the subscription is missing, send your order number to @StarsPaymeeSupport.</p>

      <h2 id="qadamlar">What should I check before paying?</h2>
      <Steps>
        <Step title="Check the term">Open the store through @StarsPaymee_bot and choose 3, 6 or 12 months under Premium.</Step>
        <Step title="Check the recipient">Enter your @username or the recipient’s. You won’t need a password or an SMS code.</Step>
        <Step title="Review the total">Compare the order’s length and full cost with the table. Choose a payment method once both match.</Step>
      </Steps>

      <h2 id="tekshirish">How to check that Premium actually activated</h2>
      <KeyFacts label="Three checks">
        <li>
          <b>The profile badge</b> — a Premium star appears next to your name. Both you and everyone else can see
          it.
        </li>
        <li>
          <b>Settings</b> — a “Telegram Premium” section opens in Telegram’s settings and shows the subscription’s
          end date. That date is the real confirmation of the term.
        </li>
        <li>
          <b>A practical test</b> — send a file larger than 2 GB or open a Premium sticker; if it works, the
          subscription is live.
        </li>
      </KeyFacts>
      <p>
        If the payment went through but none of the above shows up, close Telegram completely and reopen it — the
        app does not always refresh its state immediately. If nothing changes after that, message{" "}
        <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">
          @StarsPaymeeSupport
        </a>{" "}
        with your order number.
      </p>

      <p>
        See also: <Link href="/blog/telegram-premium-eng-oson-usul">the easiest way to get Premium</Link>,{" "}
        <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">all plans and prices</Link>,{" "}
        <Link href="/blog/telegram-premium-kerak">do I actually need Premium?</Link>
      </p>

      <Sources
        label="Sources"
        items={[
          { href: "https://telegram.org/faq_premium", label: "telegram.org/faq_premium", note: "official Telegram Premium FAQ" },
          { href: "https://uzcard.uz/", label: "uzcard.uz", note: "UzCard national payment system" },
          { href: "https://click.uz/", label: "click.uz", note: "Click payment system" },
        ]}
      />
    </>
  );
}

const uzFaq = [
  { question: "UzCard yoki HUMO bilan faqat bir oyga to‘lasam bo‘ladimi?", answer: "Hozircha yo‘q. StarsPaymee’da karta turidan qat’i nazar, 3, 6 yoki 12 oyni tanlash mumkin." },
  { question: "Eng qisqa tarif qancha turadi?", answer: "3 oy uchun 159 900 so‘m to‘laysiz. Bu oyiga 53 300 so‘mga teng." },
  { question: "53 300 so‘m to‘lab, bir oy ishlatsam bo‘ladimi?", answer: "Yo‘q. 53 300 so‘m — uch oylik to‘lovning oyiga to‘g‘ri keladigan qismi. Jami 159 900 so‘m bir yo‘la to‘lanadi." },
  { question: "6 oyga olish qancha turadi?", answer: "6 oy uchun 216 000 so‘m. Bu oyiga 36 000 so‘mga teng." },
  { question: "Bir yilga olish qancha turadi?", answer: "12 oy uchun 388 000 so‘m. Oyiga taxminan 32 333 so‘m chiqadi." },
  { question: "Qachon bir oylik tarif qaytadi?", answer: "Hozircha aniq sana yo‘q. Do‘konning Premium bo‘limida mavjud muddatlarni tekshirishingiz mumkin." },
  { question: "Sovg‘a uchun qanday ma’lumot kerak?", answer: "Sovg‘a oluvchining @username’ini kiriting. Akkaunt paroli va SMS-kod so‘ralmaydi." },
  { question: "Pul yechildi, Premium ko‘rinmayapti. Nima qilay?", answer: "Qayta to‘lamang. Telegram sozlamalaridagi Premium bo‘limini tekshiring. Obuna ko‘rinmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
];

const ruFaq = [
  { question: "Можно ли оплатить только месяц картой UzCard или HUMO?", answer: "Пока нет. В StarsPaymee доступны 3, 6 и 12 месяцев при любом способе оплаты." },
  { question: "Сколько стоит подписка на минимальный срок?", answer: "3 месяца стоят 159 900 сум. Это 53 300 сум в месяц." },
  { question: "Можно заплатить 53 300 сум за один месяц?", answer: "Нет. 53 300 сум — средняя цена месяца при оплате 159 900 сум за три месяца сразу." },
  { question: "Сколько стоят полгода?", answer: "6 месяцев стоят 216 000 сум, в среднем по 36 000 сум в месяц." },
  { question: "Сколько стоит год?", answer: "12 месяцев стоят 388 000 сум. Это около 32 333 сум в месяц." },
  { question: "Когда появится подписка на один месяц?", answer: "Подтверждённой даты пока нет. Перед оплатой проверьте доступные сроки в магазине." },
  { question: "Что нужно для подарка?", answer: "Введите @username получателя. Пароль и код из СМС не нужны." },
  { question: "Деньги списались, но Premium не появился. Как поступить?", answer: "Не платите повторно. Откройте раздел Premium в настройках Telegram. Если подписка не появилась, сообщите номер заказа в @StarsPaymeeSupport." },
];

const enFaq = [
  { question: "Can I pay for just one month with UzCard or HUMO?", answer: "Not at present. StarsPaymee offers 3, 6 and 12 months with either card." },
  { question: "What is the shortest subscription?", answer: "Three months cost 159,900 UZS, or 53,300 UZS per month." },
  { question: "Can I pay 53,300 UZS for one month?", answer: "No. 53,300 UZS is the monthly average when you pay 159,900 UZS for three months upfront." },
  { question: "How much is a six-month subscription?", answer: "Six months cost 216,000 UZS, an average of 36,000 UZS per month." },
  { question: "How much is a year?", answer: "A year costs 388,000 UZS, or about 32,333 UZS per month." },
  { question: "When will a one-month plan be available?", answer: "There is no confirmed date. Check the plans in the store before you pay." },
  { question: "What do I need to send a gift?", answer: "Enter the recipient’s @username. You won’t need a password or an SMS code." },
  { question: "I was charged but Premium hasn’t appeared. What should I do?", answer: "Avoid paying twice. Check the Premium section of Telegram settings. If the subscription is missing, send your order number to @StarsPaymeeSupport." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Premium",
  type: "info",
  datePublished: "2026-04-07",
  dateModified: "2026-12-19",
  keywords: [
    "1 oylik telegram premium",
    "bir oylik premium olish",
    "telegram premium uzcard",
    "telegram premium humo",
    "oylik premium narxi",
    "premium на месяц узбекистан",
  ],
  locales: {
    uz: {
      title: "O‘zbekistonda 1 oylik Telegram Premium olish mumkinmi?",
      excerpt: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. Eng qisqa tarif 3 oyga 159 900 so‘m.",
      metaTitle: "O‘zbekistonda 1 oylik Telegram Premium olish mumkinmi?",
      metaDescription: "StarsPaymee’da 1 oylik Telegram Premium hozircha sotuvda yo‘q. 3 oyga 159 900 so‘m to‘laysiz. 6 va 12 oylik tariflar, UzCard va HUMO orqali to‘lov.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Mavjud tariflarni solishtiring",
      ctaBody: "3 oy — 159 900 so‘m, 6 oy — 216 000 so‘m, 12 oy — 388 000 so‘m.",
      faq: uzFaq,
    },
    ru: {
      title: "Можно ли купить Telegram Premium на 1 месяц в Узбекистане?",
      excerpt: "Подписка на 1 месяц в StarsPaymee пока недоступна. Минимальный срок — 3 месяца за 159 900 сум.",
      metaTitle: "Можно ли купить Telegram Premium на 1 месяц в Узбекистане?",
      metaDescription: "В StarsPaymee Telegram Premium на 1 месяц пока недоступен. 3 месяца стоят 159 900 сум. Сравните цены на 6 и 12 месяцев и узнайте, как оплатить картой UzCard или HUMO.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Сравните доступные сроки",
      ctaBody: "3 месяца — 159 900 сум, 6 месяцев — 216 000 сум, 12 месяцев — 388 000 сум.",
      faq: ruFaq,
    },
    en: {
      title: "Can you buy one month of Telegram Premium in Uzbekistan?",
      excerpt: "StarsPaymee doesn’t currently offer a one-month plan. The shortest subscription costs 159,900 UZS for 3 months.",
      metaTitle: "Can you buy one month of Telegram Premium in Uzbekistan?",
      metaDescription: "StarsPaymee doesn’t currently offer Telegram Premium for one month. Compare 3, 6 and 12 months from 159,900 UZS and see how to pay with UzCard or HUMO.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Compare available plans",
      ctaBody: "3 months cost 159,900 UZS, 6 months cost 216,000 UZS and 12 months cost 388,000 UZS.",
      faq: enFaq,
    },
  },
};
