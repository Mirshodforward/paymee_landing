import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { GamPaySeriesNav } from "@/components/blog/gampay-series-nav";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";
import { GameFee } from "./_gampay-shared";

const SLUG = "pubg-mobile-uc-sotib-olish";

/**
 * PUBG Mobile UC sotib olish: Click, UzCard yoki HUMO bilan so‘mda
 *
 * Qo‘lda qayta yozilgan (2026-12-24), inglizchasi qo‘shildi. «PUBG UC Click orqali» (№289) maqolasining
 * to‘lov qismi shu yerga ko‘chdi.
 * Niyat: o‘yinchi UC’ni mahalliy karta yoki Click bilan olmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24): paketlar, Player ID joyi, yetkazish vaqti, to‘lov haqi va tugma nomlari —
 *   web.starstg.uz (jonli matnlar, uch tilda) va botning o‘yin ro‘yxati.
 */

const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash»ni bosing. Bot shaxsiy havola beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "PUBG Mobile’ni tanlang", text: "U «O‘yinlar» bo‘limida turadi." },
  { name: "Player ID’ni yozing", text: "«Tekshirish»ni bosing va chiqqan nikni o‘yindagi bilan solishtiring. Boshqa nik chiqsa yoki ID topilmasa, to‘lamang." },
  { name: "UC paketini tanlang", text: "Har bir paketning so‘mdagi narxi yonida yozilgan." },
  { name: "To‘lang", text: "To‘lov usulini tanlab, yakuniy summani ko‘ring va tasdiqlang. Natijasi botga ham yoziladi." },
];

function UzAnswer() {
  return <p><b>Player ID va mahalliy karta yetadi.</b> StarsPaymee do‘konida PUBG Mobile’ni tanlaysiz, Player ID’ni yozasiz va UC paketini olasiz. UzCard, HUMO, QR, Click, Payme, Uzum yoki Paynet bilan so‘mda to‘laysiz. UC odatda 2 daqiqada tushadi. O‘yin paroli so‘ralmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#paketlar", label: "Qaysi UC paketlari bor?" },
          { href: "#qadamlar", label: "UC olish: 5 qadam" },
          { href: "#tolov", label: "Click yoki Payme bilan to‘lasam, qancha qo‘shiladi?" },
          { href: "#id", label: "Player ID qayerda?" },
          { href: "#kelmadi", label: "Pul yechildi, UC kelmadi" },
        ]}
      />
      <h2 id="paketlar">Qaysi UC paketlari bor?</h2>
      <CompareTable
        headers={["Hisobga tushadi", "Asosiy UC", "Bonus"]}
        rows={[
          ["60 UC", "60", "yo‘q"],
          ["325 UC", "300", "25"],
          ["660 UC", "600", "60"],
          ["1 800 UC", "1 500", "300"],
          ["3 850 UC", "3 000", "850"],
          ["8 100 UC", "6 000", "2 100"],
        ]}
      />
      <p>Paket qancha katta bo‘lsa, bonusi shuncha ko‘p. So‘mdagi narx dollar kursi bilan o‘zgaradi, shuning uchun uni bu yerga yozmadik: bugungi narx do‘konda, to‘lashdan oldin ko‘rinadi.</p>
      <p>Nechta UC olishni bilmayapsizmi? Buyum narxidan balansingizdagi UC’ni ayiring va shu farqni qoplaydigan eng kichik paketni tanlang. Royale Pass uchun hisobni <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">bu yerda</Link>, 325 va 660 UC farqini <Link href="/blog/pubg-325-uc-yoki-660-uc">bu yerda</Link> ko‘rsatganmiz.</p>

      <h2 id="qadamlar">UC olish: 5 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"PUBG Mobile UC’ni so‘mda oling"} />

      <h2 id="tolov">Click yoki Payme bilan to‘lasam, qancha qo‘shiladi?</h2>
      <GameFee locale="uz" />
      <p>To‘lov chekini saqlab qo‘ying. Muammo chiqsa, yordam xizmati aynan uni so‘raydi.</p>

      <h2 id="id">Player ID qayerda?</h2>
      <p>O‘yinda profilingizni oching. ID nikingiz ostida turadi, u faqat raqamlardan iborat. Uni qo‘lda termang, nusxa oling: bitta raqam xato bo‘lsa, UC boshqa o‘yinchiga ketadi.</p>
      <p>Paketlar PUBG Mobile’ning global versiyasi uchun. Boshqa mintaqa versiyasida o‘ynasangiz, to‘lashdan oldin <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’dan so‘rang.</p>
      <Notice label={"Muhim"}>UC uchun faqat Player ID kerak. Parol, SMS kod yoki akkauntga kirishni so‘ragan sotuvchi firibgar.</Notice>

      <h2 id="kelmadi">Pul yechildi, UC kelmadi: nima qilaman?</h2>
      <Steps>
        <Step title={"Besh daqiqa kuting"}>O‘yindan chiqib, qayta kiring. Balans ekranda darrov yangilanmasligi mumkin.</Step>
        <Step title={"Buyurtmani oching"}>Do‘kondagi «Buyurtmalar»da holatini va Player ID’ni ko‘ring.</Step>
        <Step title={"Qayta to‘lamang"}>Buyurtma raqami va chekni @StarsPaymeeSupport’ga yuboring. Do‘kon UC’ni yetkaza olmasa, pul qaytariladi.</Step>
      </Steps>
      <GamPaySeriesNav locale="uz" />
    </>
  );
}

const faqUz = [
  { question: "Do‘stimga UC olsam bo‘ladimi?", answer: "Ha. Uning Player ID’sini yozasiz, to‘lovni o‘z kartangizdan qilasiz. To‘lashdan oldin chiqqan nikni undan so‘rab tasdiqlang." },
  { question: "HUMO bilan UC olsa bo‘ladimi?", answer: "Ha. HUMO va UzCard’dan karta o‘tkazmasi yoki QR orqali to‘lasangiz, narxga hech narsa qo‘shilmaydi." },
  { question: "Naqd pul bilan-chi?", answer: "«Paynet bankomat»ni tanlang. Naqd pulni Paynet terminaliga solasiz, u do‘kondagi balansingizga tushadi va UC balansdan to‘lanadi." },
  { question: "UC olish uchun VPN kerakmi?", answer: "Yo‘q. Aksincha, Click va Payme VPN yoqilganda ochilmaydi, uni o‘chirib qo‘ying." },
  { question: "325 UC paketida 300 ta tushadimi yoki 325?", answer: "325 ta tushadi: 300 asosiy va 25 bonus. Bonus uchun alohida hech narsa qilmaysiz." },
  { question: "Tushgan UC’ni qaytarib bersa bo‘ladimi?", answer: "Yo‘q. Shuning uchun to‘lashdan oldin Player ID va paketni yana bir marta tekshiring." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Выберите PUBG Mobile", text: "Игра находится в разделе «Игры»." },
  { name: "Введите Player ID", text: "Нажмите «Проверить» и сравните показанный ник с ником в игре. Если ник другой или ID не найден, не платите." },
  { name: "Выберите пакет UC", text: "Рядом с каждым пакетом указана цена в сумах." },
  { name: "Оплатите", text: "Выберите способ оплаты, посмотрите итоговую сумму и подтвердите. Результат придёт и в бот." },
];

function RuAnswer() {
  return <p><b>Достаточно Player ID и местной карты.</b> В магазине StarsPaymee вы выбираете PUBG Mobile, вводите Player ID и берёте пакет UC. Платите в сумах: UzCard, HUMO, QR, Click, Payme, Uzum или Paynet. UC обычно приходят за 2 минуты. Пароль от игры не спрашивают.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#paketlar", label: "Какие есть пакеты UC" },
          { href: "#qadamlar", label: "Как купить UC: 5 шагов" },
          { href: "#tolov", label: "Сколько добавляется при оплате через Click или Payme" },
          { href: "#id", label: "Где найти Player ID" },
          { href: "#kelmadi", label: "Деньги списались, а UC нет" },
        ]}
      />
      <h2 id="paketlar">Какие есть пакеты UC</h2>
      <CompareTable
        headers={["Придёт на счёт", "Основные UC", "Бонус"]}
        rows={[
          ["60 UC", "60", "нет"],
          ["325 UC", "300", "25"],
          ["660 UC", "600", "60"],
          ["1 800 UC", "1 500", "300"],
          ["3 850 UC", "3 000", "850"],
          ["8 100 UC", "6 000", "2 100"],
        ]}
      />
      <p>Чем больше пакет, тем больше бонус. Цена в сумах меняется вместе с курсом доллара, поэтому здесь мы её не пишем: сегодняшняя цена видна в магазине до оплаты.</p>
      <p>Не знаете, сколько UC брать? Вычтите свой баланс из цены предмета и выберите ближайший пакет, который покрывает разницу. Расчёт для Royale Pass есть <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">здесь</Link>, а сравнение 325 и 660 UC — <Link href="/blog/pubg-325-uc-yoki-660-uc">здесь</Link>.</p>

      <h2 id="qadamlar">Как купить UC: 5 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"Купите UC для PUBG Mobile в сумах"} />

      <h2 id="tolov">Сколько добавляется при оплате через Click или Payme</h2>
      <GameFee locale="ru" />
      <p>Сохраните чек. Если что-то пойдёт не так, поддержка попросит именно его.</p>

      <h2 id="id">Где найти Player ID</h2>
      <p>Откройте свой профиль в игре. ID указан под ником и состоит только из цифр. Не набирайте его вручную, скопируйте: при ошибке в одной цифре UC уйдут другому игроку.</p>
      <p>Пакеты рассчитаны на глобальную версию PUBG Mobile. Если вы играете в версию другого региона, до оплаты спросите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Notice label={"Важно"}>Для UC нужен только Player ID. Продавец, который просит пароль, код из SMS или вход в аккаунт, — мошенник.</Notice>

      <h2 id="kelmadi">Деньги списались, а UC нет: что делать</h2>
      <Steps>
        <Step title={"Подождите пять минут"}>Выйдите из игры и войдите снова. Баланс на экране обновляется не сразу.</Step>
        <Step title={"Откройте заказ"}>В разделе «Заказы» посмотрите его статус и Player ID.</Step>
        <Step title={"Не платите повторно"}>Отправьте номер заказа и чек в @StarsPaymeeSupport. Если магазин не сможет доставить UC, деньги вернут.</Step>
      </Steps>
      <GamPaySeriesNav locale="ru" />
    </>
  );
}

const faqRu = [
  { question: "Можно ли купить UC другу?", answer: "Да. Введите его Player ID и заплатите со своей карты. До оплаты уточните у него ник, который показал магазин." },
  { question: "Можно ли купить UC с карты HUMO?", answer: "Да. При переводе с HUMO или UzCard и при оплате по QR к цене ничего не добавляется." },
  { question: "А наличными?", answer: "Выберите «Банкомат Paynet». Наличные вносят в терминал Paynet, они зачисляются на баланс магазина, и UC оплачиваются с него." },
  { question: "Нужен ли VPN, чтобы купить UC?", answer: "Нет. Наоборот, Click и Payme не открываются при включённом VPN, поэтому выключите его." },
  { question: "В пакете 325 UC придёт 300 или 325?", answer: "Придёт 325: 300 основных и 25 бонусных. Для бонуса ничего отдельно делать не нужно." },
  { question: "Можно ли вернуть полученные UC?", answer: "Нет. Поэтому перед оплатой ещё раз проверьте Player ID и пакет." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal link and the store opens in your browser. Do not forward the link." },
  { name: "Choose PUBG Mobile", text: "You will find it under “Games”." },
  { name: "Enter your Player ID", text: "Tap “Check” and compare the nickname shown with the one in the game. If it is different or the ID is not found, do not pay." },
  { name: "Pick a UC pack", text: "The price in so‘m is shown next to each pack." },
  { name: "Pay", text: "Choose a payment method, look at the final amount and confirm. The bot sends you the result as well." },
];

function EnAnswer() {
  return <p><b>Your Player ID and a local card are enough.</b> In the StarsPaymee store you choose PUBG Mobile, enter your Player ID and pick a UC pack. You pay in so‘m with UzCard, HUMO, QR, Click, Payme, Uzum or Paynet. UC usually arrives within 2 minutes. Nobody asks for your game password.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#paketlar", label: "Which UC packs are there?" },
          { href: "#qadamlar", label: "How to buy UC: 5 steps" },
          { href: "#tolov", label: "What does Click or Payme add to the price?" },
          { href: "#id", label: "Where is my Player ID?" },
          { href: "#kelmadi", label: "You were charged but the UC has not arrived" },
        ]}
      />
      <h2 id="paketlar">Which UC packs are there?</h2>
      <CompareTable
        headers={["You receive", "Base UC", "Bonus"]}
        rows={[
          ["60 UC", "60", "none"],
          ["325 UC", "300", "25"],
          ["660 UC", "600", "60"],
          ["1,800 UC", "1,500", "300"],
          ["3,850 UC", "3,000", "850"],
          ["8,100 UC", "6,000", "2,100"],
        ]}
      />
      <p>The bigger the pack, the bigger the bonus. Prices in so‘m move with the dollar rate, so we do not list them here: the store shows today’s price before you pay.</p>
      <p>Not sure how much UC you need? Subtract your balance from the price of the item and choose the nearest pack that covers the difference. We worked this out for the Royale Pass <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">here</Link> and compared 325 and 660 UC <Link href="/blog/pubg-325-uc-yoki-660-uc">here</Link>.</p>

      <h2 id="qadamlar">How to buy UC: 5 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <InlineCta text={"Buy PUBG Mobile UC in so‘m"} />

      <h2 id="tolov">What does Click or Payme add to the price?</h2>
      <GameFee locale="en" />
      <p>Keep the receipt. If something goes wrong, support will ask for it.</p>

      <h2 id="id">Where is my Player ID?</h2>
      <p>Open your profile in the game. The ID is under your nickname and contains digits only. Copy it instead of typing it: with one wrong digit, the UC goes to another player.</p>
      <p>The packs are for the global version of PUBG Mobile. If you play another regional version, ask <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before you pay.</p>
      <Notice label={"Important"}>UC only needs your Player ID. A seller who asks for your password, an SMS code or access to your account is a scammer.</Notice>

      <h2 id="kelmadi">You were charged but the UC has not arrived</h2>
      <Steps>
        <Step title={"Wait five minutes"}>Leave the game and sign in again. The balance on the screen does not always refresh at once.</Step>
        <Step title={"Open the order"}>Check its status and the Player ID under “Orders” in the store.</Step>
        <Step title={"Do not pay twice"}>Send your order number and receipt to @StarsPaymeeSupport. If the store cannot deliver the UC, your money is returned.</Step>
      </Steps>
      <GamPaySeriesNav locale="en" />
    </>
  );
}

const faqEn = [
  { question: "Can I buy UC for a friend?", answer: "Yes. Enter their Player ID and pay from your own card. Before paying, ask them to confirm the nickname the store shows." },
  { question: "Can I buy UC with a HUMO card?", answer: "Yes. With a transfer from HUMO or UzCard, or a QR payment, nothing is added to the price." },
  { question: "What about cash?", answer: "Choose “Paynet ATM”. You put the cash into a Paynet terminal, it is credited to your store balance, and the UC is paid from there." },
  { question: "Do I need a VPN to buy UC?", answer: "No. In fact, Click and Payme do not open while a VPN is on, so turn it off." },
  { question: "Does the 325 UC pack give me 300 or 325?", answer: "You get 325: 300 base UC and 25 bonus UC. You do not need to do anything extra for the bonus." },
  { question: "Can delivered UC be refunded?", answer: "No. That is why you should check the Player ID and the pack once more before you pay." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 151,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-08-23",
  dateModified: "2026-12-24",
  keywords: ["pubg mobile uc sotib olish","pubg uc sotib olish","pubg uc click orqali","pubg uc humo","pubg uc uzcard","pubg uc payme","pubg mobile uc uzbekistan","купить uc pubg mobile","купить uc pubg узбекистан","pubg uc через click","buy pubg uc uzbekistan"],
  locales: {
    uz: {
      title: "PUBG Mobile UC sotib olish: Click, UzCard yoki HUMO bilan so‘mda",
      excerpt: "PUBG Mobile UC’ni Player ID bo‘yicha so‘mda olish: paketlar va bonuslar, 5 qadam, Click va Payme’da qancha haq qo‘shilishi, UC kechiksa nima qilish.",
      metaTitle: { absolute: "PUBG Mobile UC sotib olish: Click, UzCard, HUMO" },
      metaDescription: "PUBG Mobile UC’ni Player ID bo‘yicha so‘mda oling: 60 dan 8 100 UC gacha. 5 qadam, Click va Payme’da qancha haq qo‘shiladi, UC kechiksa nima qilish.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "PUBG Mobile UC’ni so‘mda oling",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan PUBG Mobile’ni tanlang. Faqat Player ID kerak, narx to‘lashdan oldin ko‘rinadi.",
      faq: faqUz,
    },
    ru: {
      title: "Купить UC для PUBG Mobile: Click, UzCard или HUMO, в сумах",
      excerpt: "Как купить UC для PUBG Mobile по Player ID в сумах: пакеты и бонусы, 5 шагов, сколько добавляется при оплате через Click и Payme и что делать, если UC задерживаются.",
      metaTitle: { absolute: "Купить UC для PUBG Mobile: Click, UzCard, HUMO" },
      metaDescription: "Купите UC для PUBG Mobile по Player ID в сумах: от 60 до 8 100 UC. 5 шагов, сколько добавляется при оплате через Click и Payme и что делать при задержке.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите UC для PUBG Mobile в сумах",
      ctaBody: "В магазине откройте «Игры» и выберите PUBG Mobile. Нужен только Player ID, цена видна до оплаты.",
      faq: faqRu,
    },
    en: {
      title: "Buy PUBG Mobile UC in Uzbekistan With Click, UzCard or HUMO",
      excerpt: "How to buy PUBG Mobile UC with your Player ID and pay in so‘m: packs and bonuses, 5 steps, what Click and Payme add to the price, and what to do if the UC is late.",
      metaTitle: { absolute: "Buy PUBG Mobile UC in Uzbekistan: Click, UzCard" },
      metaDescription: "Buy PUBG Mobile UC with your Player ID and pay in so‘m: packs from 60 to 8,100 UC, 5 steps, what Click and Payme add, and what to do if the UC is late.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Buy PUBG Mobile UC in so‘m",
      ctaBody: "In the store, open “Games” and choose PUBG Mobile. You only need your Player ID, and you see the price before you pay.",
      faq: faqEn,
    },
  },
};
