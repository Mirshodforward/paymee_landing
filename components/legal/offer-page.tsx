import { Link } from "@/i18n/navigation";
import { LegalFrame, LegalSections, legalLocale, type LegalLocale, type LegalSection } from "@/components/legal/legal-frame";
import { LEGAL_ENTITY, getTelegramBotUrl, getTelegramSupportUrl, legalEntityLabel } from "@/lib/site";

/**
 * Ommaviy oferta — xizmat shartlari. Har bir band saytda allaqachon aytilgan
 * va bot kodida tasdiqlangan qoidalarga asoslanadi (2026-10-20):
 *   - username orqali yetkazish, parol/kod so‘ralmaydi;
 *   - narx to‘lov usuliga bog‘liq, yakuniy summa botda to‘lovdan oldin;
 *   - to‘lov usullari: Uzcard/Humo o‘tkazma, Click, Payme, Uzum, Paynet, SBP, balans;
 *   - yetkazilgan Stars/Premium/sovg‘a Telegram qoidasiga ko‘ra qaytarilmaydi;
 *     ijrochi texnik sababdan yetkaza olmasa — to‘liq qaytaradi;
 *   - cheklovlar (miqdor, to‘ldirish soni, yangi mijoz uchun usullar) botda.
 * Rekvizitlar LEGAL_ENTITY dan; bo‘sh bo‘lsa faqat shakl ko‘rsatiladi.
 */

export const offerMeta: Record<LegalLocale, { title: string; description: string }> = {
  uz: {
    title: "Ommaviy oferta — StarsPaymee xizmat shartlari",
    description:
      "StarsPaymee ommaviy ofertasi: xizmatlar, buyurtma va narx, to‘lov usullari, yetkazish, qaytarish qoidalari, cheklovlar va tomonlarning javobgarligi.",
  },
  ru: {
    title: "Публичная оферта — условия сервиса StarsPaymee",
    description:
      "Публичная оферта StarsPaymee: услуги, заказ и цена, способы оплаты, доставка, правила возврата, ограничения и ответственность сторон.",
  },
  en: {
    title: "Public offer — StarsPaymee terms of service",
    description:
      "StarsPaymee public offer: services, ordering and prices, payment methods, delivery, refund rules, limits and the parties’ liability.",
  },
};

function sections(l: LegalLocale, support: string, bot: string): LegalSection[] {
  const provider = legalEntityLabel(l);
  if (l === "ru") {
    return [
      {
        title: "Общие положения",
        blocks: [
          `Настоящий документ — публичная оферта ${provider} (далее — Исполнитель) в соответствии с Гражданским кодексом Республики Узбекистан. Он адресован любому лицу (далее — Заказчик), которое пользуется ботом ${bot}, его Mini App или сайтом www.starstg.uz (далее — Сервис).`,
          "Оформление заказа в боте и его оплата означают полное и безоговорочное принятие (акцепт) настоящей оферты. Если вы не согласны с каким-либо условием, не оформляйте заказ.",
          "Исполнитель — независимый реселлер. Он не является партнёром, представителем или аффилированным лицом Telegram; товарные знаки Telegram принадлежат их владельцам.",
        ],
      },
      {
        title: "Термины",
        blocks: [
          [
            "Сервис — бот, Mini App и сайт, через которые принимаются заказы.",
            "Заказ — выбранный Заказчиком товар или услуга с указанием количества или срока, получателя и способа оплаты.",
            "Получатель — аккаунт Telegram, указанный Заказчиком по @username, на который доставляется заказ.",
            "Баланс — внутренний счёт Заказчика в Сервисе в сумах, которым можно оплачивать заказы.",
          ],
        ],
      },
      {
        title: "Услуги",
        blocks: [
          "Исполнитель за плату передаёт Заказчику или указанному им Получателю цифровые товары и услуги Telegram: Telegram Stars, подписку Telegram Premium, подарки Telegram, аренду и покупку NFT-подарков, boost каналов, виртуальные номера, а также пополнение игровых балансов и кошелька Steam. Актуальный перечень — в боте.",
          "Доставка выполняется по @username Получателя. Исполнитель не запрашивает пароль от Telegram, SMS-коды или вход в аккаунт; для отдельных услуг бот может запросить дополнительные данные, о чём сообщается до оплаты.",
        ],
      },
      {
        title: "Заказ и цена",
        blocks: [
          "Цена указывается в сумах и показывается в боте до оплаты. Цена может зависеть от способа оплаты (например, при оплате через онлайн-шлюзы она может быть выше, чем при переводе на карту); итоговая сумма всегда видна перед подтверждением.",
          "Исполнитель вправе менять цены. К заказу применяется цена, действовавшая в момент его оформления.",
          "Заказчик обязан проверить @username Получателя, количество или срок и сумму до оплаты. Бот показывает карточку найденного профиля; заказ на несуществующий username не открывается.",
        ],
      },
      {
        title: "Оплата",
        blocks: [
          "Способы оплаты: перевод на карту Uzcard/Humo по реквизитам из окна заказа, Click, Payme, Uzum, Paynet, СБП (в рублях) и внутренний Баланс. Доступность способов может отличаться для отдельных товаров и для новых клиентов.",
          "При переводе на карту сумма должна совпадать с указанной в заказе с точностью до сума — платёж распознаётся по сумме. Если оплата не поступила в отведённое время, заказ переходит в статус «истёк»; поступивший позже платёж привязывается через поддержку по чеку.",
          "Исполнитель не хранит данные банковских карт Заказчика; платежи через онлайн-шлюзы обрабатывают соответствующие платёжные системы.",
        ],
      },
      {
        title: "Доставка",
        blocks: [
          "После подтверждения оплаты заказ исполняется автоматически. Stars и Premium обычно доставляются в течение нескольких секунд; подарки, NFT, номера и boost — в зависимости от товара, до нескольких минут; отдельные операции с NFT могут требовать ручного подтверждения, о чём сообщается в боте.",
          "Статус заказа отображается в разделе «Мои заказы». Если заказ не исполнен в течение 10 минут после подтверждения оплаты, Заказчик обращается в поддержку с номером заказа и чеком.",
        ],
      },
      {
        title: "Возврат",
        blocks: [
          "По правилам Telegram доставленные Stars, Premium и подарки не подлежат возврату и отмене. Заказ, исполненный на указанный Заказчиком @username, считается выполненным, даже если Заказчик ошибся в username.",
          "Если Исполнитель не может исполнить оплаченный заказ по техническим причинам, оплата возвращается полностью тем же способом, которым была произведена. Сроки зачисления зависят от банка или платёжной системы.",
          `Запрос на возврат направляется в поддержку ${support} с номером заказа и чеком.`,
        ],
      },
      {
        title: "Ограничения и безопасность",
        blocks: [
          "В целях безопасности Исполнитель вправе устанавливать лимиты на суммы и количество заказов и пополнений, открывать отдельные способы оплаты только после первой выполненной покупки, запрашивать подтверждение платежа и приостанавливать заказ при подозрении на мошенничество.",
          "Заказчик обязуется не использовать Сервис для нарушения законодательства или правил Telegram. Исполнитель вправе отказать в обслуживании при нарушении этих условий.",
        ],
      },
      {
        title: "Ответственность",
        blocks: [
          "Исполнитель не несёт ответственности за сбои, ограничения и изменения правил Telegram, Fragment и платёжных систем, а также за последствия неверных данных, указанных Заказчиком.",
          "Ответственность Исполнителя по заказу ограничена суммой этого заказа.",
        ],
      },
      {
        title: "Персональные данные",
        blocks: [
          "Обработка данных Заказчика описана в Политике конфиденциальности, которая является частью настоящей оферты.",
        ],
      },
      {
        title: "Изменения и споры",
        blocks: [
          "Исполнитель вправе изменять оферту, публикуя новую редакцию на этой странице; новая редакция действует с момента публикации для заказов, оформленных после неё.",
          "Споры решаются переговорами через поддержку; при недостижении согласия — в порядке, установленном законодательством Республики Узбекистан.",
        ],
      },
    ];
  }
  if (l === "en") {
    return [
      {
        title: "General",
        blocks: [
          `This document is a public offer by ${provider} (the Provider) under the Civil Code of the Republic of Uzbekistan. It is addressed to anyone (the Customer) who uses the ${bot} bot, its Mini App or the website www.starstg.uz (the Service).`,
          "Placing an order in the bot and paying for it constitutes full and unconditional acceptance of this offer. If you disagree with any term, do not place an order.",
          "The Provider is an independent reseller. It is not a partner, representative or affiliate of Telegram; Telegram trademarks belong to their owners.",
        ],
      },
      {
        title: "Terms",
        blocks: [
          [
            "Service — the bot, Mini App and website through which orders are taken.",
            "Order — the product or service chosen by the Customer with an amount or term, a recipient and a payment method.",
            "Recipient — the Telegram account, given by the Customer as an @username, to which the order is delivered.",
            "Balance — the Customer’s internal account in the Service, in som, which can pay for orders.",
          ],
        ],
      },
      {
        title: "Services",
        blocks: [
          "For a fee, the Provider delivers Telegram digital goods and services to the Customer or the Recipient named by them: Telegram Stars, Telegram Premium subscriptions, Telegram gifts, NFT gift rental and purchase, channel boosts, virtual numbers, and top-ups of game balances and Steam wallets. The current list is in the bot.",
          "Delivery goes by the Recipient’s @username. The Provider does not ask for a Telegram password, SMS codes or account login; for some services the bot may ask for additional details, which is stated before payment.",
        ],
      },
      {
        title: "Ordering and price",
        blocks: [
          "Prices are in som and are shown in the bot before payment. A price may depend on the payment method (for instance, online gateways may cost more than a card transfer); the final amount is always visible before confirmation.",
          "The Provider may change prices. The price in force when the order was placed applies to it.",
          "The Customer must check the Recipient’s @username, the amount or term and the total before paying. The bot shows a card for the profile it found; an order for a non-existent username does not open.",
        ],
      },
      {
        title: "Payment",
        blocks: [
          "Payment methods: a transfer to an Uzcard/Humo card using the details in the order screen, Click, Payme, Uzum, Paynet, SBP (in roubles) and the internal Balance. Availability may differ for some products and for new customers.",
          "For a card transfer the amount must match the order to the som — the payment is recognised by its amount. If payment does not arrive within the allotted time, the order becomes “expired”; a payment arriving later is matched through support using the receipt.",
          "The Provider does not store the Customer’s bank card details; gateway payments are processed by the respective payment systems.",
        ],
      },
      {
        title: "Delivery",
        blocks: [
          "Once payment is confirmed, the order is fulfilled automatically. Stars and Premium are usually delivered within seconds; gifts, NFTs, numbers and boosts take up to several minutes depending on the product; some NFT operations may need manual confirmation, which the bot states.",
          "The order status is shown under “My orders”. If an order is not fulfilled within 10 minutes of payment confirmation, the Customer contacts support with the order number and receipt.",
        ],
      },
      {
        title: "Refunds",
        blocks: [
          "Under Telegram’s rules, delivered Stars, Premium and gifts cannot be refunded or cancelled. An order fulfilled to the @username given by the Customer is considered complete even if the Customer entered the wrong username.",
          "If the Provider cannot fulfil a paid order for technical reasons, the payment is refunded in full by the method used to pay. Crediting time depends on the bank or payment system.",
          `Refund requests go to support at ${support} with the order number and receipt.`,
        ],
      },
      {
        title: "Limits and security",
        blocks: [
          "For security, the Provider may set limits on order and top-up amounts and counts, open some payment methods only after the first completed purchase, ask for payment confirmation, and hold an order on suspicion of fraud.",
          "The Customer undertakes not to use the Service to break the law or Telegram’s rules. The Provider may refuse service if these terms are breached.",
        ],
      },
      {
        title: "Liability",
        blocks: [
          "The Provider is not liable for outages, restrictions or rule changes of Telegram, Fragment or payment systems, nor for the consequences of incorrect details given by the Customer.",
          "The Provider’s liability for an order is limited to the amount of that order.",
        ],
      },
      {
        title: "Personal data",
        blocks: ["How the Customer’s data is processed is described in the Privacy policy, which forms part of this offer."],
      },
      {
        title: "Changes and disputes",
        blocks: [
          "The Provider may amend this offer by publishing a new version on this page; it applies from publication to orders placed afterwards.",
          "Disputes are resolved by negotiation through support and otherwise in the manner set by the legislation of the Republic of Uzbekistan.",
        ],
      },
    ];
  }
  return [
    {
      title: "Umumiy qoidalar",
      blocks: [
        `Ushbu hujjat — ${provider} (keyingi o‘rinlarda Ijrochi) tomonidan O‘zbekiston Respublikasi Fuqarolik kodeksiga muvofiq e’lon qilingan ommaviy oferta. U ${bot} botidan, uning Mini App’idan yoki www.starstg.uz saytidan (keyingi o‘rinlarda Xizmat) foydalanadigan har qanday shaxsga (keyingi o‘rinlarda Buyurtmachi) qaratilgan.`,
        "Botda buyurtma berish va uni to‘lash ushbu ofertani to‘liq va so‘zsiz qabul qilish (aksept) hisoblanadi. Biror shart bilan rozi bo‘lmasangiz, buyurtma bermang.",
        "Ijrochi — mustaqil reseller. U Telegram’ning hamkori, vakili yoki bog‘liq shaxsi emas; Telegram tovar belgilari ularning egalariga tegishli.",
      ],
    },
    {
      title: "Atamalar",
      blocks: [
        [
          "Xizmat — buyurtmalar qabul qilinadigan bot, Mini App va sayt.",
          "Buyurtma — Buyurtmachi tanlagan mahsulot yoki xizmat: miqdori yoki muddati, qabul qiluvchisi va to‘lov usuli bilan.",
          "Qabul qiluvchi — Buyurtmachi @username orqali ko‘rsatgan, buyurtma yetkaziladigan Telegram akkaunti.",
          "Balans — Buyurtmachining Xizmatdagi so‘mdagi ichki hisobi; u bilan buyurtmalarni to‘lash mumkin.",
        ],
      ],
    },
    {
      title: "Xizmatlar",
      blocks: [
        "Ijrochi haq evaziga Buyurtmachiga yoki u ko‘rsatgan Qabul qiluvchiga Telegram raqamli mahsulot va xizmatlarini yetkazadi: Telegram Stars, Telegram Premium obunasi, Telegram sovg‘alari, NFT sovg‘alarni ijaraga olish va sotib olish, kanal boost, virtual raqamlar, shuningdek o‘yin balanslari va Steam hamyonini to‘ldirish. Joriy ro‘yxat — botda.",
        "Yetkazish Qabul qiluvchining @username’i bo‘yicha amalga oshiriladi. Ijrochi Telegram parolini, SMS-kodlarni yoki akkauntga kirishni so‘ramaydi; ayrim xizmatlar uchun bot qo‘shimcha ma’lumot so‘rashi mumkin — bu to‘lovdan oldin aytiladi.",
      ],
    },
    {
      title: "Buyurtma va narx",
      blocks: [
        "Narx so‘mda ko‘rsatiladi va to‘lovdan oldin botda ko‘rinadi. Narx to‘lov usuliga bog‘liq bo‘lishi mumkin (masalan, onlayn shlyuzlar orqali to‘lovda karta o‘tkazmasidan yuqoriroq); yakuniy summa tasdiqlashdan oldin har doim ko‘rsatiladi.",
        "Ijrochi narxlarni o‘zgartirishga haqli. Buyurtmaga u berilgan paytda amalda bo‘lgan narx qo‘llanadi.",
        "Buyurtmachi to‘lovdan oldin Qabul qiluvchining @username’ini, miqdor yoki muddatni va summani tekshirishi shart. Bot topilgan profil kartochkasini ko‘rsatadi; mavjud bo‘lmagan username’ga buyurtma ochilmaydi.",
      ],
    },
    {
      title: "To‘lov",
      blocks: [
        "To‘lov usullari: buyurtma oynasidagi rekvizitlar bo‘yicha Uzcard/Humo kartasiga o‘tkazma, Click, Payme, Uzum, Paynet, SBP (rublda) va ichki Balans. Usullarning mavjudligi ayrim mahsulotlar va yangi mijozlar uchun farq qilishi mumkin.",
        "Kartaga o‘tkazmada summa buyurtmadagi bilan so‘migacha mos bo‘lishi shart — to‘lov summa bo‘yicha taniladi. To‘lov belgilangan vaqtda kelmasa, buyurtma «muddati o‘tdi» holatiga o‘tadi; keyin kelgan to‘lov chek asosida qo‘llab-quvvatlash orqali bog‘lanadi.",
        "Ijrochi Buyurtmachining bank kartasi ma’lumotlarini saqlamaydi; onlayn shlyuz orqali to‘lovlarni tegishli to‘lov tizimlari qayta ishlaydi.",
      ],
    },
    {
      title: "Yetkazish",
      blocks: [
        "To‘lov tasdiqlangach buyurtma avtomatik bajariladi. Stars va Premium odatda bir necha soniyada yetkaziladi; sovg‘a, NFT, raqam va boost — mahsulotga qarab bir necha daqiqagacha; ayrim NFT amaliyotlari qo‘lda tasdiqlashni talab qilishi mumkin, bu haqda bot xabar beradi.",
        "Buyurtma holati «Buyurtmalarim» bo‘limida ko‘rinadi. To‘lov tasdiqlangandan keyin 10 daqiqa ichida buyurtma bajarilmasa, Buyurtmachi buyurtma raqami va chek bilan qo‘llab-quvvatlashga murojaat qiladi.",
      ],
    },
    {
      title: "Qaytarish",
      blocks: [
        "Telegram qoidalariga ko‘ra yetkazilgan Stars, Premium va sovg‘alar qaytarilmaydi va bekor qilinmaydi. Buyurtmachi ko‘rsatgan @username’ga bajarilgan buyurtma, Buyurtmachi username’da xato qilgan bo‘lsa ham, bajarilgan hisoblanadi.",
        "Ijrochi to‘langan buyurtmani texnik sabablarga ko‘ra bajara olmasa, to‘lov qaysi usulda qilingan bo‘lsa, o‘sha usulda to‘liq qaytariladi. Tushish muddati bank yoki to‘lov tizimiga bog‘liq.",
        `Qaytarish so‘rovi buyurtma raqami va chek bilan ${support} qo‘llab-quvvatlash xizmatiga yuboriladi.`,
      ],
    },
    {
      title: "Cheklovlar va xavfsizlik",
      blocks: [
        "Xavfsizlik maqsadida Ijrochi buyurtma va to‘ldirish summasi hamda soniga cheklov qo‘yishi, ayrim to‘lov usullarini faqat birinchi bajarilgan xariddan keyin ochishi, to‘lovni tasdiqlashni so‘rashi va firibgarlikka shubha bo‘lsa buyurtmani to‘xtatib turishi mumkin.",
        "Buyurtmachi Xizmatdan qonunchilik yoki Telegram qoidalarini buzish uchun foydalanmaslik majburiyatini oladi. Shartlar buzilsa, Ijrochi xizmat ko‘rsatishdan bosh tortishga haqli.",
      ],
    },
    {
      title: "Javobgarlik",
      blocks: [
        "Ijrochi Telegram, Fragment va to‘lov tizimlaridagi uzilishlar, cheklovlar va qoidalar o‘zgarishi, shuningdek Buyurtmachi noto‘g‘ri kiritgan ma’lumotlar oqibatlari uchun javobgar emas.",
        "Ijrochining buyurtma bo‘yicha javobgarligi shu buyurtma summasi bilan cheklanadi.",
      ],
    },
    {
      title: "Shaxsiy ma’lumotlar",
      blocks: ["Buyurtmachi ma’lumotlariga ishlov berish tartibi ushbu ofertaning ajralmas qismi bo‘lgan Maxfiylik siyosatida bayon etilgan."],
    },
    {
      title: "O‘zgartirishlar va nizolar",
      blocks: [
        "Ijrochi ofertani shu sahifada yangi tahririni e’lon qilish yo‘li bilan o‘zgartirishga haqli; yangi tahrir e’lon qilingan paytdan keyin berilgan buyurtmalarga amal qiladi.",
        "Nizolar qo‘llab-quvvatlash orqali muzokara yo‘li bilan hal qilinadi; kelishuvga erishilmasa — O‘zbekiston Respublikasi qonunchiligida belgilangan tartibda.",
      ],
    },
  ];
}

const COPY = {
  uz: { h1: "Ommaviy oferta", effective: "Amal qiladi", req: "Rekvizitlar", provider: "Ijrochi", stir: "STIR", address: "Manzil", phone: "Telefon", contact: "Aloqa", privacy: "Maxfiylik siyosati" },
  ru: { h1: "Публичная оферта", effective: "Действует с", req: "Реквизиты", provider: "Исполнитель", stir: "ИНН (STIR)", address: "Адрес", phone: "Телефон", contact: "Контакты", privacy: "Политика конфиденциальности" },
  en: { h1: "Public offer", effective: "Effective from", req: "Details", provider: "Provider", stir: "Tax ID (STIR)", address: "Address", phone: "Phone", contact: "Contact", privacy: "Privacy policy" },
} as const;

export function OfferPage({ locale }: { locale: string }) {
  const l = legalLocale(locale);
  const c = COPY[l];
  const support = "@" + getTelegramSupportUrl().replace(/^https?:\/\/t\.me\//, "");
  const bot = "@" + getTelegramBotUrl().replace(/^https?:\/\/t\.me\//, "");
  return (
    <LegalFrame locale={locale} path="/oferta" title={c.h1} meta={`${c.effective}: ${LEGAL_ENTITY.effectiveDate}`}>
      <LegalSections sections={sections(l, support, bot)} />
      <h2>{c.req}</h2>
      <p>
        <b>{c.provider}:</b> {legalEntityLabel(locale)}
        {LEGAL_ENTITY.stir ? (
          <>
            <br />
            <b>{c.stir}:</b> {LEGAL_ENTITY.stir}
          </>
        ) : null}
        {LEGAL_ENTITY.address ? (
          <>
            <br />
            <b>{c.address}:</b> {LEGAL_ENTITY.address}
          </>
        ) : null}
        {LEGAL_ENTITY.phone ? (
          <>
            <br />
            <b>{c.phone}:</b> {LEGAL_ENTITY.phone}
          </>
        ) : null}
        <br />
        Telegram: {support}
      </p>
      <p>
        <Link href="/aloqa">{c.contact}</Link> · <Link href="/maxfiylik">{c.privacy}</Link>
      </p>
    </LegalFrame>
  );
}
