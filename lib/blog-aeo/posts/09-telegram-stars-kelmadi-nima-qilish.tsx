import { Link } from "@/i18n/navigation";
import { Steps, Step, InlineCta, KeyFacts, Sources } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-stars-kelmadi-nima-qilish";

function UzAnswer() {
  return (
    <p>
      Stars yoki Premium kelmasa: avval Telegram’ni yangilang va statusni tekshiring, @username to‘g‘riligiga ishonch
      hosil qiling, to‘lov bankda tasdiqlanganini ko‘ring. Aksariyat hollarda yetkazib berish bir necha soniya–daqiqa
      ichida tugaydi. Agar baribir kelmasa, <strong>buyurtma ID</strong> bilan <strong>@StarsPaymeeSupport</strong>’ga
      yozing — texnik nosozlikda to‘lov to‘liq qaytariladi.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <h2 id="sabablar">Nega Stars kechikishi yoki kelmasligi mumkin?</h2>
      <KeyFacts label="Eng keng tarqalgan sabablar">
        <li>
          <b>Status hali yangilanmagan</b> — ilova keshini yangilash kerak
        </li>
        <li>
          <b>Noto‘g‘ri @username</b> — yulduzlar boshqa akkauntga ketishi mumkin
        </li>
        <li>
          <b>To‘lov bankda «kutilmoqda»</b> — OTP yoki tasdiq yakunlanmagan
        </li>
        <li>
          <b>Telegram tarmog‘idagi vaqtinchalik kechikish</b>
        </li>
      </KeyFacts>

      <h2 id="qadamlar">Bosqichma-bosqich yechim</h2>
      <Steps>
        <Step title="Telegram’ni yangilang">Ilovani yoping va qayta oching; eng so‘nggi versiyada ekanini tekshiring.</Step>
        <Step title="Statusni tekshiring">Bot yoki Mini App’dagi buyurtma statusiga qarang — «yetkazildi» yoki «kutilmoqda».</Step>
        <Step title="@username’ni qayta tekshiring">Buyurtmada to‘g‘ri username kiritilganini tasdiqlang.</Step>
        <Step title="To‘lovni tekshiring">Bank ilovasida to‘lov o‘tganini (yechilganini) ko‘ring.</Step>
        <Step title="Bir necha daqiqa kuting">Tarmoq yukida yetkazish biroz cho‘zilishi mumkin.</Step>
        <Step title="Support’ga yozing">
          Hali kelmasa,{" "}
          <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga
          buyurtma ID va to‘lov chekini yuboring.
        </Step>
      </Steps>

      <InlineCta text="Muammo bo‘lsa, support buyurtma ID bo‘yicha tez yordam beradi." />

      <h2 id="premium">Premium faollashmasa-chi?</h2>
      <p>
        Premium uchun ham xuddi shu mantiq: statusni yangilang, @username to‘g‘riligini tekshiring va bir oz kuting.
        Premium odatda 5 soniyada yoqiladi; kechiksa, support buyurtma ID bilan tekshiradi. SMS-kod muammosi bo‘lsa,{" "}
        <Link href="/blog/telegram-premium-eng-oson-usul">username orqali oqim</Link> kerak emasligini eslang — u
        SMS/parol talab qilmaydi.
      </p>

      <h2 id="refund">To‘lov qaytarish (refund)</h2>
      <p>
        Diqqat: Telegram qoidalariga ko‘ra Stars va ular orqali sotib olingan mahsulotlar Telegram tomonidan
        qaytarilmaydi (final sale). Lekin vositachi xizmat — masalan StarsPaymee — texnik sabab bilan yetkazib
        berolmasa, o‘z navbatida to‘lovni to‘liq qaytaradi. Ishonchlilik belgilarini{" "}
        <Link href="/blog/starspaymee-ishonchli-xavfsizmi">«StarsPaymee ishonchlimi?»</Link> maqolasida ko‘ring. Telegram ichida
        sarflangan Stars (bot, pullik xabar, auksion) qaytariladimi — <Link href="/blog/telegram-stars-qaytarib-olish">Stars refund qoidalari</Link>.
      </p>

      <Sources
        label="Manbalar"
        items={[
          { href: "https://telegram.org/tos/stars", label: "telegram.org/tos/stars", note: "Stars shartlari (final sale)" },
          { href: "https://t.me/StarsPaymeeSupport", label: "@StarsPaymeeSupport", note: "qo‘llab-quvvatlash" },
        ]}
      />
    </>
  );
}

function RuAnswer() {
  return (
    <p>
      Если Stars или Premium не пришли: сначала обновите Telegram и проверьте статус, убедитесь в верности @username,
      посмотрите, подтверждена ли оплата банком. В большинстве случаев доставка завершается за секунды–минуты. Если
      всё равно нет — напишите <strong>@StarsPaymeeSupport</strong> с <strong>ID заказа</strong>; при технической
      ошибке оплата возвращается полностью.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <h2 id="sabablar">Почему Stars могут задержаться или не прийти?</h2>
      <KeyFacts label="Самые частые причины">
        <li>
          <b>Статус ещё не обновился</b> — нужно обновить кэш приложения
        </li>
        <li>
          <b>Неверный @username</b> — звёзды могли уйти на другой аккаунт
        </li>
        <li>
          <b>Оплата «в ожидании» у банка</b> — OTP или подтверждение не завершены
        </li>
        <li>
          <b>Временная задержка в сети Telegram</b>
        </li>
      </KeyFacts>

      <h2 id="qadamlar">Пошаговое решение</h2>
      <Steps>
        <Step title="Обновите Telegram">Закройте и снова откройте приложение; проверьте, что у вас последняя версия.</Step>
        <Step title="Проверьте статус">Посмотрите статус заказа в боте/Mini App — «доставлено» или «в ожидании».</Step>
        <Step title="Перепроверьте @username">Подтвердите, что в заказе указан верный username.</Step>
        <Step title="Проверьте оплату">В банковском приложении убедитесь, что платёж прошёл (списан).</Step>
        <Step title="Подождите пару минут">При нагрузке сети доставка может немного задержаться.</Step>
        <Step title="Напишите в поддержку">
          Если всё ещё нет — отправьте{" "}
          <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> ID
          заказа и чек оплаты.
        </Step>
      </Steps>

      <InlineCta text="Если возникла проблема — поддержка быстро поможет по ID заказа." />

      <h2 id="premium">А если Premium не активировался?</h2>
      <p>
        Для Premium та же логика: обновите статус, проверьте верность @username и немного подождите. Premium обычно
        включается за 5 секунд; при задержке поддержка проверит по ID заказа. Если проблема с SMS-кодом, помните, что{" "}
        <Link href="/blog/telegram-premium-eng-oson-usul">поток по username</Link> его не требует — ни SMS, ни пароля.
      </p>

      <h2 id="refund">Возврат оплаты (refund)</h2>
      <p>
        Важно: по правилам Telegram сами Stars и купленные через них товары не возвращаются Telegram (final sale). Но
        сервис-посредник, например StarsPaymee, при невозможности доставки по техпричине возвращает оплату полностью.
        Признаки надёжности — в статье{" "}
        <Link href="/blog/starspaymee-ishonchli-xavfsizmi">«Надёжен ли StarsPaymee?»</Link>. Возвращаются ли Stars, потраченные
        внутри Telegram (бот, платное сообщение, аукцион) — <Link href="/blog/telegram-stars-qaytarib-olish">правила возврата Stars</Link>.
      </p>

      <Sources
        label="Источники"
        items={[
          { href: "https://telegram.org/tos/stars", label: "telegram.org/tos/stars", note: "условия Stars (final sale)" },
          { href: "https://t.me/StarsPaymeeSupport", label: "@StarsPaymeeSupport", note: "поддержка" },
        ]}
      />
    </>
  );
}

function EnAnswer() {
  return (
    <p>
      If you paid for Telegram Stars and your balance hasn’t changed, check the recipient’s @username, the payment in your banking app and the order status. Reopen Telegram and check the balance on the right account. If the two records disagree, keep the order ID and contact support before paying again.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <h2 id="sabablar">Where can a top-up get delayed?</h2>
      <KeyFacts label="Four checks">
        <li><b>Account.</b> If you switch between Telegram accounts, the Stars balance belongs to the account you’re viewing.</li>
        <li><b>Recipient.</b> A similar-looking @username can refer to a different person. Check the one saved in the order.</li>
        <li><b>Payment.</b> A pending transaction in your bank app may still be waiting for confirmation.</li>
        <li><b>Delivery.</b> A completed order can appear before Telegram refreshes the balance on your device.</li>
      </KeyFacts>
      <h2 id="qadamlar">What should you do first?</h2>
      <Steps>
        <Step title="Refresh Telegram">Close and reopen the app. Check <Link href="/blog/telegram-stars-balansini-tekshirish">your Stars balance and transaction history</Link>.</Step>
        <Step title="Find the order">Open the original store and look up the order ID, amount and status.</Step>
        <Step title="Compare the recipient">If you sent a gift, ask the recipient to check their account. A top-up for someone else won’t appear in your own balance.</Step>
        <Step title="Check the receipt">Compare the amount and time in your bank app with the order. Check whether the payment is pending, completed or reversed.</Step>
        <Step title="Allow time for an update">If the payment is pending, avoid a second charge while you check the first one.</Step>
        <Step title="Contact the seller">For a StarsPaymee order, send the order ID and the time of payment to <a href="https://t.me/StarsPaymeeSupport" target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Keep passwords, card details and verification codes private.</Step>
      </Steps>
      <InlineCta text="Open the bot to find your existing order and copy its ID." />
      <h2 id="premium">What if Premium hasn’t activated?</h2>
      <p>Open Telegram settings and check the Premium section for the recipient’s account. Premium is a subscription, so checking your Stars balance won’t tell you whether it is active. Compare the username and term with the order.</p>
      <h2 id="refund">Who can review a missing purchase?</h2>
      <p>The seller can trace a missing top-up. If you already spent Stars in a bot and the item never arrived, contact that bot’s developer. See the <Link href="/blog/telegram-stars-qaytarib-olish">Stars refund guide</Link> for the difference between these cases.</p>
      <Sources label="Sources" items={[
        { href: "https://telegram.org/tos/stars", label: "Telegram Stars terms", note: "Purchases and refunds" },
        { href: "https://t.me/StarsPaymeeSupport", label: "StarsPaymee support", note: "Help with an existing order" },
      ]} />
    </>
  );
}

export const post: AeoPost = {
  slug: SLUG,
  category: "Telegram",
  type: "problem",
  datePublished: "2026-06-12",
  dateModified: "2026-12-19",
  keywords: [
    "telegram stars kelmadi",
    "stars kelmadi nima qilish",
    "telegram stars not received",
    "telegram stars ishlamayapti",
    "telegram premium faollashmadi",
    "telegram stars delay",
  ],
  locales: {
    uz: {
      title: "Telegram Stars kelmadi — nima qilish kerak? (yechim)",
      excerpt:
        "Stars yoki Premium kelmadimi? Sabablari, bosqichma-bosqich yechim, statusni tekshirish, support va refund qoidalari — barchasi bitta yo‘riqnomada.",
      metaTitle: "Telegram Stars kelmadi — nima qilish kerak?",
      metaDescription:
        "Telegram Stars yoki Premium kelmasa nima qilish: sabablari, statusni tekshirish, @username, to‘lov, support va refund. Bosqichma-bosqich yechim.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Yordam kerakmi?",
      ctaBody: "Buyurtma ID bilan @StarsPaymeeSupport’ga yozing yoki botda yangi buyurtma bering — yetkazib berish 5 soniyada.",
      faq: [
        {
          question: "To‘lov o‘tdi, lekin Stars kelmadi. Nega?",
          answer:
            "Ko‘pincha status hali yangilanmagan yoki to‘lov bankda «kutilmoqda» holatida. Telegram’ni yangilang, statusni tekshiring, bir oz kuting; kelmasa support’ga ID bilan yozing.",
        },
        {
          question: "Qancha kutish kerak?",
          answer:
            "Odatda bir necha soniya–daqiqa. Tarmoq yuki sabab cho‘zilishi mumkin. 10–15 daqiqadan keyin ham kelmasa, support’ga murojaat qiling.",
        },
        {
          question: "Noto‘g‘ri username kiritsam-chi?",
          answer:
            "Yulduzlar kiritilgan username’ga ketadi. Xato bo‘lsa darhol support’ga yozing — vaziyatga qarab yordam beriladi.",
        },
        {
          question: "To‘lov qaytariladimi?",
          answer:
            "Telegram Stars’ni qaytarmaydi (final sale), lekin StarsPaymee texnik sabab bilan yetkaza olmasa, to‘lovni to‘liq qaytaradi.",
        },
        {
          question: "Premium faollashmasa nima qilaman?",
          answer:
            "Statusni yangilang, @username’ni tekshiring va kuting. Username flow SMS/parol talab qilmaydi; kechiksa support ID bo‘yicha tekshiradi.",
        },
      ],
    },
    ru: {
      title: "Telegram Stars не пришли — что делать? (решение)",
      excerpt:
        "Не пришли Stars или Premium? Причины, пошаговое решение, проверка статуса, поддержка и правила возврата — всё в одной инструкции.",
      metaTitle: "Telegram Stars не пришли — что делать?",
      metaDescription:
        "Что делать, если Telegram Stars или Premium не пришли: причины, проверка статуса, @username, оплата, поддержка и возврат. Пошаговое решение.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужна помощь?",
      ctaBody: "Напишите @StarsPaymeeSupport с ID заказа или оформите новый заказ в боте — доставка за 5 секунд.",
      faq: [
        {
          question: "Оплата прошла, но Stars не пришли. Почему?",
          answer:
            "Чаще всего статус ещё не обновился или платёж у банка «в ожидании». Обновите Telegram, проверьте статус, подождите; если нет — напишите в поддержку с ID.",
        },
        {
          question: "Сколько ждать?",
          answer:
            "Обычно секунды–минуты. При нагрузке сети возможна задержка. Если через 10–15 минут не пришло — обратитесь в поддержку.",
        },
        {
          question: "А если я ввёл неверный username?",
          answer:
            "Звёзды уйдут на указанный username. При ошибке сразу напишите в поддержку — помогут по ситуации.",
        },
        {
          question: "Вернут ли оплату?",
          answer:
            "Telegram не возвращает Stars (final sale), но StarsPaymee при невозможности доставки по техпричине возвращает оплату полностью.",
        },
        {
          question: "Что делать, если не активировался Premium?",
          answer:
            "Обновите статус, проверьте @username и подождите. Поток по username не требует SMS/пароля; при задержке поддержка проверит по ID.",
        },
      ],
    },
    en: {
      title: "Telegram Stars didn’t arrive? Check these 4 things",
      excerpt: "You paid, but the balance hasn’t changed. Check the account, receipt and delivery status before placing another order.",
      metaTitle: "Telegram Stars didn’t arrive? Check these 4 things",
      metaDescription: "Paid for Telegram Stars but the balance looks wrong? Check the recipient, payment and order status, then send the right details to StarsPaymee support.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find your order",
      ctaBody: "Check the original order before starting another payment.",
      faq: [
        { question: "Should I buy the same Stars again?", answer: "Check the status first. If you were charged, ask the seller to trace the original order." },
        { question: "What if I entered a different username?", answer: "Contact support promptly with the order ID. A completed transfer may already have reached that account." },
        { question: "Does a bank receipt confirm delivery?", answer: "It confirms the payment status. Check the store’s delivery record and the recipient’s Stars history separately." },
        { question: "What if I paid inside the Telegram app?", answer: "Check the receipt from the payment provider and the account used for the in-app purchase." },
        { question: "How do I report a StarsPaymee order?", answer: "Send the order ID, amount and time to @StarsPaymeeSupport. Leave out card details and login codes." },
        { question: "Where should I look for a Premium purchase?", answer: "Open the Premium section in Telegram settings on the recipient’s account." },
      ],
    },
  },
};
