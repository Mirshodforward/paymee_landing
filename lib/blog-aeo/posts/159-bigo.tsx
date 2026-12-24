import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { GamPaySeriesNav } from "@/components/blog/gampay-series-nav";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";
import { GameFee } from "./_gampay-shared";

const SLUG = "bigo-live-olmos-sotib-olish";

/**
 * Bigo Live olmos sotib olish: Bigo ID bo‘yicha, so‘mda
 *
 * Qo‘lda qayta yozilgan (2026-12-24), inglizchasi qo‘shildi. «BIGO sovg‘asi: 500 olmos misoli» (№290)
 * maqolasidan faqat hisob qoidasi va bitta jadval qoldi.
 * Niyat: tomoshabin efirda sovg‘a yubormoqchi, olmosni mahalliy karta bilan olmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24): Bigo ID joyi, yetkazish vaqti, to‘lov haqi va tugma nomlari —
 *   web.starstg.uz (jonli matnlar, uch tilda) va botning o‘yin ro‘yxati. Paketlar ro‘yxati yangilanib turadi.
 */

const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash»ni bosing. Bot shaxsiy havola beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "Bigo Live’ni tanlang", text: "U «O‘yinlar» bo‘limida turadi." },
  { name: "Bigo ID’ni yozing", text: "Ilovada «Me» bo‘limini oching: ID ismingiz ostida. Yozganingizni ilovadagi bilan raqamma-raqam solishtiring." },
  { name: "Olmos sonini tanlang", text: "Har bir paketning so‘mdagi narxi yonida yozilgan." },
  { name: "To‘lang", text: "To‘lov usulini tanlab, yakuniy summani ko‘ring va tasdiqlang. Olmos odatda 3 daqiqada tushadi." },
];

function UzAnswer() {
  return <p><b>Bigo ID va mahalliy karta yetadi.</b> StarsPaymee do‘konida Bigo Live’ni tanlaysiz, o‘z Bigo ID’ingizni yozasiz, olmos sonini belgilaysiz va so‘mda to‘laysiz. Olmos odatda 3 daqiqada hisobingizga tushadi, keyin efirda sovg‘ani o‘zingiz yuborasiz. Bigo paroli so‘ralmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#id", label: "Kimning Bigo ID’sini yozaman?" },
          { href: "#qadamlar", label: "Olmos olish: 5 qadam" },
          { href: "#hisob", label: "Sovg‘aga qancha olmos yetmayapti?" },
          { href: "#tolov", label: "To‘lovda qancha qo‘shiladi?" },
          { href: "#beans", label: "Olmos va Beans bir narsami?" },
          { href: "#kelmadi", label: "Pul yechildi, olmos kelmadi" },
        ]}
      />
      <h2 id="id">Kimning Bigo ID’sini yozaman?</h2>
      <p>O‘zingiznikini. Olmos yozgan ID’ingizga tushadi, sovg‘ani esa keyin efirda o‘zingiz yuborasiz. Shunda boshlovchi sovg‘a sizdan kelganini ko‘radi.</p>
      <p>Boshlovchining ID’sini yozib qo‘ysangiz, olmos uning hisobiga tushadi, lekin efirda sizning sovg‘angiz ko‘rinmaydi. Batafsil: <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">sovg‘a uchun olmos kimning ID’siga olinadi</Link>.</p>

      <h2 id="qadamlar">Olmos olish: 5 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"Bigo Live olmosini so‘mda oling"} />

      <h2 id="hisob">Sovg‘aga qancha olmos yetmayapti?</h2>
      <p>Efirda sovg‘aning narxi uning ostida olmosda yozilgan. Uni nechta yuborishingizga ko‘paytiring va hisobingizdagi olmosni ayiring:</p>
      <CompareTable
        headers={["Bitta sovg‘a", "Nechta", "Hisobingizda", "Yetmaydi"]}
        rows={[
          ["100 olmos", "1", "35", "65 olmos"],
          ["20 olmos", "5", "40", "60 olmos"],
          ["500 olmos", "1", "180", "320 olmos"],
        ]}
      />
      <p>Do‘konda kichik paketlar ham, minglab olmoslik paketlar ham bor. Shu sonni qoplaydigan eng kichigini oling. 320 olmos kerak bo‘lsa, bitta katta paketni 300 va 20 olmoslik ikkita paket bilan ham solishtiring. Bugungi ro‘yxat va so‘mdagi narx to‘lashdan oldin ko‘rinadi.</p>

      <h2 id="tolov">To‘lovda qancha qo‘shiladi?</h2>
      <GameFee locale="uz" />

      <h2 id="beans">Olmos va Beans bir narsami?</h2>
      <p>Yo‘q. Olmosni (Diamond) tomoshabin sotib oladi va sovg‘aga sarflaydi. Beans esa boshlovchining hisobida sovg‘alardan yig‘iladi. Beans’ni do‘kondan sotib olib bo‘lmaydi.</p>
      <p>Birinchi marta yuborayotgan bo‘lsangiz, avval arzon sovg‘adan bittasini sinab ko‘ring. Efirda qaysi tugma nima qilishini <Link href="/blog/bigo-live-efirda-birinchi-sovga-yuborish">birinchi sovg‘a qo‘llanmasida</Link> ko‘rsatganmiz.</p>

      <h2 id="kelmadi">Pul yechildi, olmos kelmadi: nima qilaman?</h2>
      <Steps>
        <Step title={"Besh daqiqa kuting"}>Bigo’ni yopib, qayta oching va hamyoningizni ko‘ring.</Step>
        <Step title={"ID’ni solishtiring"}>Do‘kondagi «Buyurtmalar»da yozilgan ID ilovadagi bilan bir xilmi?</Step>
        <Step title={"Qayta to‘lamang"}>Buyurtma raqami va chekni <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring. Do‘kon olmosni yetkaza olmasa, pul qaytariladi.</Step>
      </Steps>
      <Notice label={"Muhim"}>Olmos uchun faqat Bigo ID kerak. Parol yoki SMS kodni so‘ragan odamga bermang.</Notice>
      <GamPaySeriesNav locale="uz" />
    </>
  );
}

const faqUz = [
  { question: "Bigo ID’ni qayerdan topaman?", answer: "Ilovada «Me» bo‘limini oching, ID ismingiz ostida yozilgan. Do‘konga faqat raqamli ID yoziladi. ID’ingizda harf bo‘lsa, to‘lashdan oldin @StarsPaymeeSupport’dan so‘rang." },
  { question: "Eng kichik paket nechta olmos?", answer: "Bir necha olmosdan boshlanadi. Aniq ro‘yxatni do‘konda ko‘rasiz, u yangilanib turadi." },
  { question: "Do‘stimga olmos sovg‘a qilsam bo‘ladimi?", answer: "Ha. Uning Bigo ID’sini yozasiz va olmos to‘g‘ri uning hisobiga tushadi. ID’ni undan matn qilib so‘rang." },
  { question: "Click yoki Payme bilan to‘lasa bo‘ladimi?", answer: "Ha. Ularda narxga to‘lov haqi qo‘shiladi. QR yoki UzCard va HUMO’dan karta o‘tkazmasida qo‘shilmaydi." },
  { question: "Olmosni pulga aylantirsa bo‘ladimi?", answer: "Yo‘q. Sotib olingan olmos faqat ilova ichida sarflanadi, do‘kon ham uni qaytarib olmaydi." },
  { question: "Noto‘g‘ri ID yozib qo‘ydim. Nima qilay?", answer: "Hali to‘lamagan bo‘lsangiz, yangi buyurtma oching. To‘lab bo‘lgan bo‘lsangiz, darrov @StarsPaymeeSupport’ga yozing. Olmos tushib bo‘lsa, qaytarib bo‘lmaydi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Выберите Bigo Live", text: "Он находится в разделе «Игры»." },
  { name: "Введите Bigo ID", text: "В приложении откройте раздел «Me»: ID указан под именем. Сверьте введённые цифры с приложением." },
  { name: "Выберите количество алмазов", text: "Рядом с каждым пакетом указана цена в сумах." },
  { name: "Оплатите", text: "Выберите способ оплаты, посмотрите итоговую сумму и подтвердите. Алмазы обычно приходят за 3 минуты." },
];

function RuAnswer() {
  return <p><b>Достаточно Bigo ID и местной карты.</b> В магазине StarsPaymee вы выбираете Bigo Live, вводите свой Bigo ID, указываете количество алмазов и платите в сумах. Алмазы обычно приходят на ваш счёт за 3 минуты, а подарок в эфире вы отправляете сами. Пароль от Bigo не спрашивают.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#id", label: "Чей Bigo ID указывать" },
          { href: "#qadamlar", label: "Как купить алмазы: 5 шагов" },
          { href: "#hisob", label: "Сколько алмазов не хватает на подарок" },
          { href: "#tolov", label: "Сколько добавляется при оплате" },
          { href: "#beans", label: "Алмазы и Beans — одно и то же?" },
          { href: "#kelmadi", label: "Деньги списались, а алмазов нет" },
        ]}
      />
      <h2 id="id">Чей Bigo ID указывать</h2>
      <p>Свой. Алмазы придут на указанный ID, а подарок в эфире вы отправите сами. Тогда ведущий увидит, что он от вас.</p>
      <p>Если указать ID ведущего, алмазы попадут на его счёт, но вашего подарка в эфире не будет. Подробнее: <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">на чей ID покупать алмазы для подарка</Link>.</p>

      <h2 id="qadamlar">Как купить алмазы: 5 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"Купите алмазы Bigo Live в сумах"} />

      <h2 id="hisob">Сколько алмазов не хватает на подарок</h2>
      <p>В эфире цена подарка в алмазах указана под ним. Умножьте её на количество подарков и вычтите то, что уже есть на счёте:</p>
      <CompareTable
        headers={["Один подарок", "Сколько штук", "На счёте", "Не хватает"]}
        rows={[
          ["100 алмазов", "1", "35", "65 алмазов"],
          ["20 алмазов", "5", "40", "60 алмазов"],
          ["500 алмазов", "1", "180", "320 алмазов"],
        ]}
      />
      <p>В магазине есть и маленькие пакеты, и пакеты на тысячи алмазов. Берите самый маленький из тех, что покрывают разницу. Если нужно 320, сравните один большой пакет с двумя: на 300 и на 20. Сегодняшний список и цена в сумах видны до оплаты.</p>

      <h2 id="tolov">Сколько добавляется при оплате</h2>
      <GameFee locale="ru" />

      <h2 id="beans">Алмазы и Beans — одно и то же?</h2>
      <p>Нет. Алмазы (Diamond) покупает зритель и тратит их на подарки. Beans накапливаются у ведущего за полученные подарки. Купить Beans в магазине нельзя.</p>
      <p>Если отправляете подарок впервые, попробуйте сначала один недорогой. Какая кнопка в эфире что делает, мы показали <Link href="/blog/bigo-live-efirda-birinchi-sovga-yuborish">в инструкции о первом подарке</Link>.</p>

      <h2 id="kelmadi">Деньги списались, а алмазов нет: что делать</h2>
      <Steps>
        <Step title={"Подождите пять минут"}>Закройте Bigo, откройте снова и проверьте кошелёк.</Step>
        <Step title={"Сверьте ID"}>Совпадает ли ID в разделе «Заказы» магазина с тем, что указан в приложении?</Step>
        <Step title={"Не платите повторно"}>Отправьте номер заказа и чек в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Если магазин не сможет доставить алмазы, деньги вернут.</Step>
      </Steps>
      <Notice label={"Важно"}>Для алмазов нужен только Bigo ID. Не давайте пароль или код из SMS тому, кто их просит.</Notice>
      <GamPaySeriesNav locale="ru" />
    </>
  );
}

const faqRu = [
  { question: "Где найти Bigo ID?", answer: "Откройте в приложении раздел «Me», ID указан под вашим именем. Магазин принимает только цифровой ID. Если в вашем есть буквы, до оплаты спросите в @StarsPaymeeSupport." },
  { question: "Сколько алмазов в самом маленьком пакете?", answer: "Пакеты начинаются с нескольких алмазов. Точный список смотрите в магазине, он обновляется." },
  { question: "Можно ли подарить алмазы другу?", answer: "Да. Введите его Bigo ID, и алмазы придут прямо на его счёт. Попросите прислать ID текстом." },
  { question: "Можно ли заплатить через Click или Payme?", answer: "Да. С ними к цене добавляется надбавка за оплату. При QR и переводе с UzCard или HUMO её нет." },
  { question: "Можно ли обменять алмазы на деньги?", answer: "Нет. Купленные алмазы тратят только в приложении, магазин их обратно не принимает." },
  { question: "Я указал неверный ID. Что делать?", answer: "Если вы ещё не заплатили, оформите новый заказ. Если заплатили, сразу напишите в @StarsPaymeeSupport. Уже зачисленные алмазы вернуть нельзя." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal link and the store opens in your browser. Do not forward the link." },
  { name: "Choose Bigo Live", text: "You will find it under “Games”." },
  { name: "Enter your Bigo ID", text: "In the app, open “Me”: the ID is under your name. Compare the digits you typed with the ones in the app." },
  { name: "Choose how many diamonds you want", text: "The price in so‘m is shown next to each pack." },
  { name: "Pay", text: "Choose a payment method, look at the final amount and confirm. Diamonds usually arrive within 3 minutes." },
];

function EnAnswer() {
  return <p><b>Your Bigo ID and a local card are enough.</b> In the StarsPaymee store you choose Bigo Live, enter your own Bigo ID, pick the number of diamonds and pay in so‘m. The diamonds usually reach your account within 3 minutes, and you send the gift yourself during the stream. Nobody asks for your Bigo password.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#id", label: "Whose Bigo ID do I enter?" },
          { href: "#qadamlar", label: "How to buy diamonds: 5 steps" },
          { href: "#hisob", label: "How many diamonds are you short for a gift?" },
          { href: "#tolov", label: "What does the payment method add?" },
          { href: "#beans", label: "Are diamonds and Beans the same?" },
          { href: "#kelmadi", label: "You were charged but the diamonds have not arrived" },
        ]}
      />
      <h2 id="id">Whose Bigo ID do I enter?</h2>
      <p>Your own. The diamonds go to the ID you enter, and you then send the gift yourself during the stream. That way the host sees that it came from you.</p>
      <p>If you enter the host’s ID, the diamonds land in their account, but no gift from you appears on the stream. Read more: <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">whose ID to use for gift diamonds</Link>.</p>

      <h2 id="qadamlar">How to buy diamonds: 5 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"Buy Bigo Live diamonds in so‘m"} />

      <h2 id="hisob">How many diamonds are you short for a gift?</h2>
      <p>During a stream, the price of a gift in diamonds is shown below it. Multiply it by the number of gifts and subtract the diamonds you already have:</p>
      <CompareTable
        headers={["One gift", "How many", "In your account", "You are short"]}
        rows={[
          ["100 diamonds", "1", "35", "65 diamonds"],
          ["20 diamonds", "5", "40", "60 diamonds"],
          ["500 diamonds", "1", "180", "320 diamonds"],
        ]}
      />
      <p>The store has small packs as well as packs of several thousand diamonds. Take the smallest one that covers the difference. If you need 320, compare one larger pack with two packs of 300 and 20. You see today’s list and the price in so‘m before you pay.</p>

      <h2 id="tolov">What does the payment method add?</h2>
      <GameFee locale="en" />

      <h2 id="beans">Are diamonds and Beans the same?</h2>
      <p>No. Viewers buy diamonds and spend them on gifts. Beans build up in the host’s account from the gifts they receive. You cannot buy Beans in the store.</p>
      <p>If this is your first gift, try a single inexpensive one. We show which button does what in our <Link href="/blog/bigo-live-efirda-birinchi-sovga-yuborish">guide to sending a first gift</Link>.</p>

      <h2 id="kelmadi">You were charged but the diamonds have not arrived</h2>
      <Steps>
        <Step title={"Wait five minutes"}>Close Bigo, open it again and check your wallet.</Step>
        <Step title={"Compare the ID"}>Is the ID under “Orders” in the store the same as the one in the app?</Step>
        <Step title={"Do not pay twice"}>Send your order number and receipt to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. If the store cannot deliver the diamonds, your money is returned.</Step>
      </Steps>
      <Notice label={"Important"}>Diamonds only need your Bigo ID. Do not give your password or an SMS code to anyone who asks for them.</Notice>
      <GamPaySeriesNav locale="en" />
    </>
  );
}

const faqEn = [
  { question: "Where do I find my Bigo ID?", answer: "Open “Me” in the app: the ID is under your name. The store only takes an ID made of digits. If yours contains letters, ask @StarsPaymeeSupport before you pay." },
  { question: "How many diamonds are in the smallest pack?", answer: "Packs start from just a few diamonds. The store shows the exact list, which is updated from time to time." },
  { question: "Can I send diamonds to a friend?", answer: "Yes. Enter their Bigo ID and the diamonds go straight to their account. Ask them to send the ID as text." },
  { question: "Can I pay with Click or Payme?", answer: "Yes. They add a payment fee to the price. QR and transfers from UzCard or HUMO do not." },
  { question: "Can I turn diamonds back into money?", answer: "No. Purchased diamonds can only be spent inside the app, and the store does not take them back." },
  { question: "I entered the wrong ID. What should I do?", answer: "If you have not paid yet, place a new order. If you have, write to @StarsPaymeeSupport straight away. Diamonds that were already credited cannot be returned." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 159,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-08-23",
  dateModified: "2026-12-24",
  keywords: ["bigo live olmos sotib olish","bigo almaz olish","bigo olmos narxi","bigo diamonds uzbekistan","bigo gift qancha olmos","bigo live hisob toldirish","купить алмазы bigo live","бриллианты биго лайв купить","биго лайв узбекистан","buy bigo live diamonds uzbekistan"],
  locales: {
    uz: {
      title: "Bigo Live olmos sotib olish: Bigo ID bo‘yicha, so‘mda",
      excerpt: "Bigo Live olmosini so‘mda olish: kimning ID’sini yozish, 5 qadam, sovg‘aga qancha olmos yetmayotganini hisoblash, to‘lov haqi va olmos bilan Beans farqi.",
      metaTitle: { absolute: "Bigo Live olmos sotib olish so‘mda: Bigo ID bilan" },
      metaDescription: "Bigo Live olmosini Bigo ID bo‘yicha so‘mda oling: 5 qadam, UzCard, HUMO, Click yoki Payme. Sovg‘aga qancha olmos yetmayotganini ham hisoblab bilasiz.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Bigo Live olmosini so‘mda oling",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Bigo Live’ni tanlang. Bigo ID yetadi, narx to‘lashdan oldin ko‘rinadi.",
      faq: faqUz,
    },
    ru: {
      title: "Купить алмазы Bigo Live по Bigo ID, в сумах",
      excerpt: "Как купить алмазы Bigo Live в сумах: чей ID указывать, 5 шагов, сколько алмазов не хватает на подарок, надбавка за оплату и чем алмазы отличаются от Beans.",
      metaTitle: { absolute: "Купить алмазы Bigo Live в сумах: по Bigo ID" },
      metaDescription: "Купите алмазы Bigo Live по Bigo ID в сумах: 5 шагов, UzCard, HUMO, Click или Payme. Здесь же — как посчитать, сколько алмазов не хватает на подарок.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите алмазы Bigo Live в сумах",
      ctaBody: "В магазине откройте «Игры» и выберите Bigo Live. Достаточно Bigo ID, цена видна до оплаты.",
      faq: faqRu,
    },
    en: {
      title: "Buy Bigo Live Diamonds With Your Bigo ID and Pay in So‘m",
      excerpt: "How to buy Bigo Live diamonds in so‘m: whose ID to enter, 5 steps, how many diamonds you are short for a gift, payment fees, and how diamonds differ from Beans.",
      metaTitle: { absolute: "Buy Bigo Live Diamonds in So‘m With Your Bigo ID" },
      metaDescription: "Buy Bigo Live diamonds with your Bigo ID and pay in so‘m: 5 steps, UzCard, HUMO, Click or Payme, and how to work out how many diamonds you are short.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Buy Bigo Live diamonds in so‘m",
      ctaBody: "In the store, open “Games” and choose Bigo Live. Your Bigo ID is enough, and you see the price before you pay.",
      faq: faqEn,
    },
  },
};
