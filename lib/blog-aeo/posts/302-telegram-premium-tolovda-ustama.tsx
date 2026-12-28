import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, KeyFacts, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import {
  formatStarsPrice,
  GATEWAY_MARKUP_PERCENT,
  gatewayPriceUzs,
  PREMIUM_PLANS,
} from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "telegram-premium-tolovda-ustama";

/**
 * To‘lov paytida summa nega o‘zgaradi. Qo‘lda yozilgan (2026-12-28), egasining 50 ta g‘oyasidan 16-si.
 *
 * Niyat: e’lon qilingan narx bilan to‘lov oynasidagi summa farq qilganda odam aldanganini emas,
 * usulni almashtirsa bo‘lishini bilsin. Raqobat yo‘q: narx sahifalari (№11, №140) ustamani umuman
 * yozmaydi, Uzum (№301), Payme (№179) va Click (№161) faqat o‘z usulini tushuntiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-28, do‘konning ochiq /api/payment-methods ro‘yxati):
 * QR, Uzcard/Humo o‘tkazma va balans — markup_percent 0; Click, Payme, Uzum, Paynet, hitpay — 12,
 * round_to 100; СБП — 3 (rublda). Tariflar lib/products.ts dan, 2026-12-25 da bot bilan solishtirilgan.
 * QR va tugmaning amal qilish muddati (8 va 30 daqiqa) №301 dagi tekshiruvdan.
 */
const UZQR = "https://kun.uz/news/2026/07/03/ozbekistonda-uzqr-tizimi-ishga-tushdi-asosiy-savollarga-javoblar-3dab63";
const SUPPORT = "https://t.me/StarsPaymeeSupport";
const FEE = GATEWAY_MARKUP_PERCENT;

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);
/** Onlayn tugma bilan 6 oylik — maqoladagi asosiy misol. */
const G6 = gatewayPriceUzs(P6);

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");

/** Jadval katagi: faqat son, birligi ustun nomida (telefonda to‘rt ustun sig‘ishi uchun). */
const num = (value: number, l: AeoUiLocale) => sum(value, l).replace(/ \D+$/, "").replace(/\u00a0UZS$/, "");
const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [
    `${m} ${month}`,
    num(p, l),
    num(gatewayPriceUzs(p), l),
    num(gatewayPriceUzs(p) - p, l),
  ]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Buyurtmani oching", text: "Shu sahifadagi tugma yoki Telegram’dagi @StarsPaymee_bot orqali do‘konga kiring, Premium bo‘limida «O‘zim»ni bosing yoki oluvchining @username’ini yozing va muddatni tanlang." },
  { name: "To‘lov usullari ro‘yxatiga qarang", text: "Ro‘yxatda QR, karta o‘tkazmasi, balans va onlayn tugmalar — Click, Payme, Uzum, Paynet — birga turadi. Usulni tanlaganingizda do‘kon yakuniy summani ko‘rsatadi." },
  { name: "Summani jadval bilan solishtiring", text: "Onlayn tugmada summa shu maqoladagi uchinchi ustundek bo‘lsa, hammasi joyida: unga xizmat haqi qo‘shilgan." },
  { name: "Ustama kerak bo‘lmasa, usulni almashtiring", text: "Hali to‘lamagan bo‘lsangiz, orqaga qaytib «QR code bilan to‘lash»ni yoki karta o‘tkazmasini tanlang. Buyurtma bekor bo‘lmaydi." },
  { name: "Bank ilovasida yana bir marta tekshiring", text: "Tasdiqlash oynasidagi summa do‘kon ko‘rsatgani bilan bir xil bo‘lishi kerak. To‘lagach Telegram’ga qayting — Premium odatda 5 soniyadan 2 daqiqagacha keladi." },
];

function UzAnswer() {
  return <p><b>E’lon qilingan narx — QR, Uzcard/Humo o‘tkazmasi va balansdan to‘laganda amal qiladi: 6 oylik {sum(P6, "uz")}. Click, Payme, Uzum va Paynet tugmalari onlayn to‘lov xarajati uchun narxga {FEE}% qo‘shadi va 100 so‘mgacha yaxlitlaydi — o‘sha 6 oylik {sum(G6, "uz")} bo‘ladi.</b> Farq do‘konning qo‘shimcha foydasi emas, to‘lov tizimining haqi. To‘lamasdan oldin usulni istalgan paytda almashtirsangiz, buyurtma bekor bo‘lmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#uch-satr", label: "Bitta tarif, uchta summa" },
          { href: "#nega", label: `${FEE}% qayerdan chiqadi?` },
          { href: "#almashtirish", label: "To‘lashdan oldin usulni almashtirish" },
          { href: "#chek", label: "Summa jadvaldagidan farq qilsa" },
          { href: "#rubl", label: "Rubl yoki somonida to‘layotganlar" },
          { href: "#stars", label: "Stars va sovg‘alarda hisob boshqacha" },
        ]}
      />

      <h2 id="uch-satr">Bitta tarif, uchta summa</h2>
      <p>Saytda va botda ko‘rinadigan narx — ustamasiz narx. Onlayn tugma bilan to‘lasangiz, unga xizmat haqi qo‘shiladi. Quyidagi jadvalda ikkala summa yonma-yon turibdi.</p>
      <CompareTable
        headers={["Muddat", "QR, o‘tkazma yoki balans, so‘m", "Click · Payme · Uzum · Paynet, so‘m", "Farqi, so‘m"]}
        rows={priceRows("oy", "uz")}
      />
      <p>Masalan, 6 oylik Premium uchun uch joyda uchta raqam ko‘rasiz, lekin ular bir-biriga mos:</p>
      <ol>
        <li><b>Sahifadagi narx — {sum(P6, "uz")}.</b> Shu narxda QR bilan, bot ko‘rsatgan kartaga o‘tkazma bilan yoki do‘kondagi balansingizdan to‘laysiz.</li>
        <li><b>«Payme» tugmasini bossangiz — {sum(G6, "uz")}.</b> Do‘kon shu summani to‘lovdan oldin o‘zi ko‘rsatadi, ya’ni bu oynadan chiqib, boshqa usulni tanlash qo‘lingizda.</li>
        <li><b>Bank ilovasida tasdiqlaysiz — yana {sum(G6, "uz")}.</b> Ilova o‘zidan ustma-ust haq qo‘shmaydi, tasdiqlash oynasida do‘kon ko‘rsatgan summa turadi.</li>
      </ol>
      <Notice label={"Karta o‘tkazmasida bankning o‘z haqi bo‘lishi mumkin"}>Bot ko‘rsatgan kartaga o‘tkazma qilsangiz, ayrim banklar o‘tkazma uchun o‘z haqini oladi. U do‘konga tegishli emas va bank ilovasida alohida qator bo‘lib ko‘rinadi. QR orqali to‘lovda bunday haq yo‘q.</Notice>
      <InlineCta text={`6 oylik Premium — ustamasiz ${sum(P6, "uz")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="nega">{FEE}% qayerdan chiqadi?</h2>
      <p>Click, Payme, Uzum va Paynet tugmalari to‘lovni to‘lov tizimi orqali o‘tkazadi va buning xizmat haqi bor. Do‘kon shu haqni narxga qo‘shadi, keyin summani 100 so‘mgacha yaxlitlaydi — shuning uchun jadvaldagi raqamlar yuzliklarda tugaydi. QR, karta o‘tkazmasi va balansda bunday xarajat yo‘q, shuning uchun u yerda narx o‘zgarmaydi.</p>
      <CompareTable
        headers={["To‘lov usuli", "Narxga qo‘shiladi", "Qanday tasdiqlanadi"]}
        rows={[
          ["QR kod (istalgan bank ilovasi)", "yo‘q", "Avtomatik, kodni skanerlaganingizdan keyin"],
          ["Uzcard / Humo kartaga o‘tkazma", "yo‘q", "Avtomatik, bankdan kelgan SMS orqali"],
          ["Do‘kondagi balans", "yo‘q", "Darhol, hisobingizdan yechiladi"],
          ["Click, Payme, Uzum, Paynet", `${FEE}%, 100 so‘mgacha yaxlitlanadi`, "Avtomatik, ilovada tasdiqlaganingizdan keyin"],
        ]}
      />
      <p>QR kodni faqat bitta bank emas, <a href={UZQR} target="_blank" rel="noopener noreferrer">yagona UzQR tizimiga</a> ulangan ilovalarning hammasi o‘qiydi. Shuning uchun ustamasiz to‘lash uchun alohida karta ochish shart emas.</p>

      <h2 id="almashtirish">To‘lashdan oldin usulni almashtirish</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <KeyFacts label={"Qachongacha almashtirsa bo‘ladi"}>
        <li>Pul hali yechilmagan bo‘lsa — istalgan paytda. Yangi usulni tanlang yoki yangi buyurtma bering.</li>
        <li>QR kod 8 daqiqa, onlayn tugmaning havolasi 30 daqiqa ishlaydi. Vaqti o‘tgan kod bilan to‘lamang.</li>
        <li>Pul yechilib bo‘lgan bo‘lsa, ikkinchi marta to‘lamang: buyurtma holatini ko‘ring, 15 daqiqadan keyin <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</li>
      </KeyFacts>

      <h2 id="chek">Summa jadvaldagidan farq qilsa</h2>
      <p>Ikki xil farq bor va ikkalasi ham normal.</p>
      <CompareTable
        headers={["Nima ko‘rdingiz", "Sababi"]}
        rows={[
          ["Summa yuzlikka yaxlitlangan", `Onlayn tugmada narx ${FEE}% qo‘shilgandan keyin 100 so‘mgacha yaxlitlanadi.`],
          ["Summa jadvaldagidan 100–200 so‘m kam", "Do‘kon buyurtmani aynan summadan taniydi, shuning uchun uni ozgina kamaytirishi mumkin. Kod yoki havola faqat shu buyurtma uchun."],
          ["Bank chekida qo‘shimcha qator bor", "Bu bankning o‘z o‘tkazma haqi — karta o‘tkazmasi yo‘lida uchraydi, do‘konga aloqasi yo‘q."],
          ["Summa kutganingizdan ko‘p", "Ehtimol onlayn tugma tanlangan. Hali to‘lamagan bo‘lsangiz, QR’ga o‘ting."],
        ]}
      />
      <p>Narxning o‘zi <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">tarif sahifasida</Link> doim ustamasiz ko‘rsatiladi, ya’ni jadvaldagi ikkinchi ustun bilan bir xil bo‘ladi.</p>

      <h2 id="rubl">Rubl yoki somonida to‘layotganlar</h2>
      <p>Do‘konda so‘mdan boshqa ikki yo‘l ham bor va ularda hisob o‘zgacha: Rossiyaning СБП tizimida narxga 3% qo‘shiladi va summa rublda chiqadi, Tojikiston banklari (Alif, DC, Eskhata) orqali esa {FEE}% qo‘shilib, somonida to‘lanadi. Kursni do‘kon o‘zi hisoblaydi va to‘lovdan oldin ko‘rsatadi. СБП yo‘li <Link href="/blog/rossiyadan-telegram-premium-sbp">alohida maqolada</Link> batafsil yozilgan.</p>

      <h2 id="stars">Stars va sovg‘alarda hisob boshqacha</h2>
      <p>Premium’da ustama foiz bilan hisoblanadi, Stars’da esa dona narxi bilan: karta o‘tkazmasi va balansda 50 ⭐ {formatStarsPrice(50, "uz")}, onlayn tugmalarda {formatStarsPrice(50, "uz", "gateway")}. Ya’ni Stars olayotganda ham eng arzon yo‘l — QR yoki karta o‘tkazmasi. Tafsilotlari <Link href="/blog/telegram-stars-narxi">Stars narxi haqidagi maqolada</Link>.</p>
      <p>Premium’ni boshqa odamga olsangiz narx o‘zgarmaydi: ustama to‘lov usuliga bog‘liq, oluvchiga emas. <Link href="/blog/telegram-premium-sovga-username-orqali">Sovg‘a qilish tartibi</Link> ham xuddi shunday qoladi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: UZQR, label: "Kun.uz: UzQR tizimi haqida savol-javoblar", note: "2026-yil 3-iyul" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: `Nega ${FEE}% qo‘shiladi?`, answer: `Click, Payme, Uzum va Paynet to‘lovni to‘lov tizimi orqali o‘tkazadi, uning xizmat haqi narxga qo‘shiladi. QR, karta o‘tkazmasi va balansda bunday xarajat yo‘q.` },
  { question: "Ustamasiz to‘lashning eng oson yo‘li qaysi?", answer: "QR kod. Kodni istalgan bank ilovasi bilan skanerlaysiz, narx sahifadagidek qoladi." },
  { question: "Summa 100–200 so‘m kam chiqdi, xatomi?", answer: "Yo‘q. Do‘kon buyurtmani summadan taniydi, shuning uchun uni ozgina kamaytirishi mumkin. Ko‘rsatilgan summani o‘zgartirmasdan to‘lang." },
  { question: "Tugmani bosib qo‘ydim, endi usulni almashtira olamanmi?", answer: "Pul yechilmagan bo‘lsa — ha. Orqaga qaytib boshqa usulni tanlang yoki yangi buyurtma bering, to‘lanmagan havola o‘zi kuchini yo‘qotadi." },
  { question: "Boshqa odamga olsam, narx qimmatroq bo‘ladimi?", answer: "Yo‘q. Narx muddat va to‘lov usuliga bog‘liq, oluvchi kimligiga emas." },
  { question: "Keyingi oy kartadan yana pul yechiladimi?", answer: "Yo‘q, to‘lov bir martalik. Muddat tugaganda Premium o‘chadi, avtomatik yangilanish yo‘q." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте заказ", text: "Нажмите кнопку на этой странице или откройте @StarsPaymee_bot в Telegram. В разделе Premium нажмите «Себе» или введите @username получателя и выберите срок." },
  { name: "Посмотрите список способов оплаты", text: "В списке рядом стоят QR, перевод на карту, баланс и онлайн-кнопки — Click, Payme, Uzum, Paynet. Когда выбираете способ, магазин показывает итоговую сумму." },
  { name: "Сверьте сумму с таблицей", text: "Если при онлайн-кнопке сумма совпадает с третьим столбцом в этой статье — всё в порядке, к цене добавлена комиссия сервиса." },
  { name: "Не нужна доплата — смените способ", text: "Пока вы не заплатили, вернитесь назад и выберите «Оплата по QR-коду» или перевод на карту. Заказ не отменяется." },
  { name: "Проверьте сумму ещё раз в банке", text: "В окне подтверждения должна быть та же сумма, что показал магазин. После оплаты вернитесь в Telegram: Premium приходит за 5 секунд — 2 минуты." },
];

function RuAnswer() {
  return <p><b>Объявленная цена действует при оплате по QR, переводом на карту Uzcard/Humo и с баланса: 6 месяцев — {sum(P6, "ru")}. Кнопки Click, Payme, Uzum и Paynet добавляют {FEE}% за онлайн-платёж и округляют до 100 сумов — те же 6 месяцев выходят {sum(G6, "ru")}.</b> Разница — это комиссия платёжной системы, а не наценка магазина. Пока вы не заплатили, способ можно сменить, заказ при этом не отменяется.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#uch-satr", label: "Один тариф, три суммы" },
          { href: "#nega", label: `Откуда берётся ${FEE}%` },
          { href: "#almashtirish", label: "Как сменить способ до оплаты" },
          { href: "#chek", label: "Если сумма не совпала с таблицей" },
          { href: "#rubl", label: "Оплата в рублях и сомони" },
          { href: "#stars", label: "У Stars и подарков счёт другой" },
        ]}
      />

      <h2 id="uch-satr">Один тариф, три суммы</h2>
      <p>Цена на сайте и в боте — это цена без доплаты. При оплате онлайн-кнопкой к ней добавляется комиссия сервиса. В таблице обе суммы стоят рядом.</p>
      <CompareTable
        headers={["Срок", "QR, перевод или баланс, сум", "Click · Payme · Uzum · Paynet, сум", "Разница, сум"]}
        rows={priceRows("мес.", "ru")}
      />
      <p>Например, за 6 месяцев Premium вы увидите три числа в трёх местах, и они не противоречат друг другу:</p>
      <ol>
        <li><b>Цена на странице — {sum(P6, "ru")}.</b> По ней вы платите по QR, переводом на карту, которую показал бот, или с баланса в магазине.</li>
        <li><b>Нажали «Payme» — {sum(G6, "ru")}.</b> Магазин показывает эту сумму до оплаты, то есть из этого окна ещё можно выйти и выбрать другой способ.</li>
        <li><b>Подтверждаете в банке — снова {sum(G6, "ru")}.</b> Приложение не добавляет свою комиссию сверху: в окне подтверждения стоит сумма, которую показал магазин.</li>
      </ol>
      <Notice label={"У перевода на карту может быть комиссия банка"}>Если вы переводите на карту, которую показал бот, некоторые банки берут свою комиссию за перевод. Она не относится к магазину и видна отдельной строкой в приложении банка. При оплате по QR такой комиссии нет.</Notice>
      <InlineCta text={`6 месяцев Premium — ${sum(P6, "ru")} без доплаты`} product={{ kind: "premium", months: 6 }} />

      <h2 id="nega">Откуда берётся {FEE}%</h2>
      <p>Кнопки Click, Payme, Uzum и Paynet проводят платёж через платёжную систему, и у этого есть стоимость. Магазин добавляет её к цене, а затем округляет сумму до 100 сумов — поэтому числа в таблице заканчиваются на сотни. У QR, перевода на карту и баланса такой статьи расходов нет, поэтому цена там не меняется.</p>
      <CompareTable
        headers={["Способ оплаты", "Добавляется к цене", "Как подтверждается"]}
        rows={[
          ["QR-код (любое банковское приложение)", "нет", "Автоматически, после сканирования кода"],
          ["Перевод на карту Uzcard / Humo", "нет", "Автоматически, по SMS от банка"],
          ["Баланс в магазине", "нет", "Сразу, списывается со счёта"],
          ["Click, Payme, Uzum, Paynet", `${FEE}%, с округлением до 100 сумов`, "Автоматически, после подтверждения в приложении"],
        ]}
      />
      <p>QR-код читает не одно приложение, а все, подключённые к <a href={UZQR} target="_blank" rel="noopener noreferrer">единой системе UzQR</a>. Отдельную карту ради оплаты без доплаты заводить не нужно.</p>

      <h2 id="almashtirish">Как сменить способ до оплаты</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <KeyFacts label={"До какого момента можно сменить"}>
        <li>Пока деньги не списаны — в любой момент. Выберите другой способ или оформите новый заказ.</li>
        <li>QR-код действует 8 минут, ссылка онлайн-кнопки — 30 минут. Просроченным кодом платить не нужно.</li>
        <li>Если деньги уже списались, не платите второй раз: проверьте статус заказа и через 15 минут напишите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </KeyFacts>

      <h2 id="chek">Если сумма не совпала с таблицей</h2>
      <p>Расхождения бывают двух видов, и оба нормальны.</p>
      <CompareTable
        headers={["Что вы увидели", "Почему так"]}
        rows={[
          ["Сумма округлена до сотен", `При онлайн-кнопке цена после ${FEE}% округляется до 100 сумов.`],
          ["Сумма на 100–200 сумов меньше", "Магазин узнаёт заказ по точной сумме, поэтому может немного её уменьшить. Код или ссылка действуют только для этого заказа."],
          ["В чеке банка есть лишняя строка", "Это собственная комиссия банка за перевод, она бывает при переводе на карту и к магазину не относится."],
          ["Сумма больше, чем вы ждали", "Скорее всего выбрана онлайн-кнопка. Если вы ещё не заплатили, перейдите на QR."],
        ]}
      />
      <p>Сама цена на <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">странице тарифов</Link> всегда указана без доплаты, то есть совпадает со вторым столбцом таблицы.</p>

      <h2 id="rubl">Оплата в рублях и сомони</h2>
      <p>Кроме сумов есть ещё два пути, и счёт там другой: через российскую СБП к цене добавляется 3%, а сумма выходит в рублях; через банки Таджикистана (Alif, DC, Eskhata) добавляется {FEE}%, и платёж идёт в сомони. Курс считает магазин и показывает до оплаты. Про путь через СБП есть <Link href="/blog/rossiyadan-telegram-premium-sbp">отдельная статья</Link>.</p>

      <h2 id="stars">У Stars и подарков счёт другой</h2>
      <p>В Premium доплата считается в процентах, а в Stars — по цене за штуку: переводом на карту и с баланса 50 ⭐ стоят {formatStarsPrice(50, "ru")}, онлайн-кнопками — {formatStarsPrice(50, "ru", "gateway")}. То есть и для Stars самый дешёвый путь — QR или перевод на карту. Подробности — в <Link href="/blog/telegram-stars-narxi">статье о цене Stars</Link>.</p>
      <p>Если покупаете Premium другому человеку, цена не меняется: доплата зависит от способа оплаты, а не от получателя. <Link href="/blog/telegram-premium-sovga-username-orqali">Порядок подарка</Link> остаётся тем же.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: UZQR, label: "Kun.uz: вопросы и ответы о системе UzQR", note: "на узбекском, 3 июля 2026" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: `Почему добавляется ${FEE}%?`, answer: `Click, Payme, Uzum и Paynet проводят платёж через платёжную систему, её комиссия добавляется к цене. У QR, перевода на карту и баланса такой статьи расходов нет.` },
  { question: "Какой способ без доплаты самый простой?", answer: "QR-код. Сканируете его любым банковским приложением, цена остаётся такой же, как на странице." },
  { question: "Сумма меньше на 100–200 сумов. Это ошибка?", answer: "Нет. Магазин узнаёт заказ по сумме, поэтому может немного её уменьшить. Платите ровно ту сумму, которую показали." },
  { question: "Я уже нажал кнопку. Можно сменить способ?", answer: "Если деньги не списаны — да. Вернитесь назад и выберите другой способ или оформите новый заказ: неоплаченная ссылка перестаёт действовать сама." },
  { question: "Для другого человека будет дороже?", answer: "Нет. Цена зависит от срока и способа оплаты, а не от того, кому вы покупаете." },
  { question: "Спишут ли деньги в следующем месяце?", answer: "Нет, платёж разовый. Когда срок закончится, Premium просто отключится." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the order", text: "Use the button on this page or open @StarsPaymee_bot in Telegram. In the Premium section tap “For me” or type the recipient’s @username, then pick a plan." },
  { name: "Look at the list of payment methods", text: "QR, card transfer, balance and the online buttons — Click, Payme, Uzum, Paynet — are listed together. When you pick one, the store shows the final amount." },
  { name: "Compare the amount with the table", text: "If an online button shows the number from the third column of this article, nothing is wrong: the service fee is included." },
  { name: "Switch the method if you do not want the fee", text: "As long as you have not paid, go back and choose “Pay by QR code” or a card transfer. The order is not cancelled." },
  { name: "Check the amount again in your bank app", text: "The confirmation screen must show the same amount as the store. After paying, return to Telegram: Premium usually arrives in 5 seconds to 2 minutes." },
];

function EnAnswer() {
  return <p><b>The published price applies when you pay by QR, by Uzcard/Humo transfer or from your balance: 6 months costs {sum(P6, "en")}. The Click, Payme, Uzum and Paynet buttons add {FEE}% for the online payment and round to 100 UZS, so the same 6 months comes to {sum(G6, "en")}.</b> The difference is the payment system’s fee, not an extra margin. Until you pay, you can switch methods and the order stays.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#uch-satr", label: "One plan, three amounts" },
          { href: "#nega", label: `Where the ${FEE}% comes from` },
          { href: "#almashtirish", label: "Switching the method before you pay" },
          { href: "#chek", label: "If the amount differs from the table" },
          { href: "#rubl", label: "Paying in rubles or somoni" },
          { href: "#stars", label: "Stars and gifts are counted differently" },
        ]}
      />

      <h2 id="uch-satr">One plan, three amounts</h2>
      <p>The price on the site and in the bot is the price without a fee. An online button adds the service fee on top. The table puts both amounts side by side.</p>
      <CompareTable
        headers={["Plan", "QR, transfer or balance, UZS", "Click · Payme · Uzum · Paynet, UZS", "Difference, UZS"]}
        rows={priceRows("months", "en")}
      />
      <p>For six months of Premium you see three numbers in three places, and they agree with each other:</p>
      <ol>
        <li><b>The price on the page — {sum(P6, "en")}.</b> That is what you pay by QR, by transfer to the card the bot shows, or from your balance in the store.</li>
        <li><b>You tap “Payme” — {sum(G6, "en")}.</b> The store shows this before payment, so you can still leave that screen and pick another method.</li>
        <li><b>You confirm in the bank app — {sum(G6, "en")} again.</b> The app does not add its own fee on top; the confirmation screen shows what the store showed.</li>
      </ol>
      <Notice label={"A card transfer may carry your bank’s own fee"}>If you transfer to the card the bot shows, some banks charge their own transfer fee. It has nothing to do with the store and appears as a separate line in the bank app. A QR payment has no such fee.</Notice>
      <InlineCta text={`6 months of Premium — ${sum(P6, "en")}, no fee`} product={{ kind: "premium", months: 6 }} />

      <h2 id="nega">Where the {FEE}% comes from</h2>
      <p>The Click, Payme, Uzum and Paynet buttons route the payment through a payment system, and that costs money. The store adds the cost to the price and then rounds the amount to 100 UZS, which is why the numbers in the table end in hundreds. QR, card transfer and balance have no such cost, so the price there does not change.</p>
      <CompareTable
        headers={["Payment method", "Added to the price", "How it is confirmed"]}
        rows={[
          ["QR code (any bank app)", "nothing", "Automatically, once you scan the code"],
          ["Uzcard / Humo card transfer", "nothing", "Automatically, from the bank’s SMS"],
          ["Balance in the store", "nothing", "Immediately, taken from your account"],
          ["Click, Payme, Uzum, Paynet", `${FEE}%, rounded to 100 UZS`, "Automatically, once you confirm in the app"],
        ]}
      />
      <p>A QR code is read not by one app but by every app connected to the <a href={UZQR} target="_blank" rel="noopener noreferrer">national UzQR system</a>. You do not need a separate card to avoid the fee.</p>

      <h2 id="almashtirish">Switching the method before you pay</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <KeyFacts label={"How long you can switch"}>
        <li>Until the money leaves your account — any time. Pick another method or place a new order.</li>
        <li>A QR code lasts 8 minutes, an online button’s link 30 minutes. Do not pay with an expired one.</li>
        <li>If the money is already gone, do not pay twice: check the order status and after 15 minutes write to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </KeyFacts>

      <h2 id="chek">If the amount differs from the table</h2>
      <p>There are two kinds of difference, and both are normal.</p>
      <CompareTable
        headers={["What you saw", "Why"]}
        rows={[
          ["The amount is rounded to hundreds", `With an online button the price is rounded to 100 UZS after the ${FEE}%.`],
          ["The amount is 100–200 UZS lower", "The store recognises the order by its exact amount, so it may lower it slightly. The code or link works for this order only."],
          ["There is an extra line in the bank receipt", "That is your bank’s own transfer fee; it happens with card transfers and is not part of the store’s price."],
          ["The amount is higher than expected", "An online button is probably selected. If you have not paid yet, switch to QR."],
        ]}
      />
      <p>The price on the <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">plans page</Link> is always shown without the fee, matching the second column of the table.</p>

      <h2 id="rubl">Paying in rubles or somoni</h2>
      <p>Besides so‘m there are two more routes, counted differently: Russia’s SBP adds 3% and charges in rubles, while the Tajik banks (Alif, DC, Eskhata) add {FEE}% and charge in somoni. The store works out the rate and shows it before payment. The SBP route has <Link href="/blog/rossiyadan-telegram-premium-sbp">an article of its own</Link>.</p>

      <h2 id="stars">Stars and gifts are counted differently</h2>
      <p>For Premium the fee is a percentage; for Stars it is a price per star: by card transfer or balance 50 ⭐ cost {formatStarsPrice(50, "en")}, with the online buttons {formatStarsPrice(50, "en", "gateway")}. So for Stars too the cheapest route is QR or a card transfer. Details are in <Link href="/blog/telegram-stars-narxi">the article on Stars prices</Link>.</p>
      <p>Buying Premium for someone else costs the same: the fee depends on the payment method, not on the recipient. <Link href="/blog/telegram-premium-sovga-username-orqali">How gifting works</Link> stays the same too.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: UZQR, label: "Kun.uz: questions and answers about UzQR", note: "in Uzbek, 3 July 2026" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: `Why is ${FEE}% added?`, answer: `Click, Payme, Uzum and Paynet route the payment through a payment system, and its fee is added to the price. QR, card transfer and balance have no such cost.` },
  { question: "What is the easiest way to pay without the fee?", answer: "A QR code. Scan it with any bank app and the price stays the same as on the page." },
  { question: "The amount is 100–200 UZS lower. Is that a mistake?", answer: "No. The store recognises the order by its amount, so it may lower it slightly. Pay exactly the amount you were shown." },
  { question: "I already tapped the button. Can I still switch?", answer: "If the money has not left your account, yes. Go back and pick another method or place a new order; an unpaid link expires on its own." },
  { question: "Is it more expensive for another person?", answer: "No. The price depends on the plan and the payment method, not on who receives it." },
  { question: "Will I be charged again next month?", answer: "No, it is a one-time payment. When the plan runs out, Premium simply switches off." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 302,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Onlayn to‘lov: qo‘lda bank kartasi, yonida hamyon va telefon",
      ru: "Онлайн-оплата: банковская карта в руке, рядом кошелёк и телефон",
      en: "Paying online: a bank card in hand next to a wallet and a phone",
    },
    credit: { label: "Shopify Partners / Burst", href: "https://www.shopify.com/stock-photos/photos/online-shopping" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  keywords: ["telegram premium komissiya","premium tolovida ustama","telegram premium narxi nega oshdi","telegram premium qancha yechiladi","premium tolov usuli almashtirish","telegram premium qr bilan ustamasiz","комиссия при покупке telegram premium","почему цена тг премиум изменилась при оплате","сколько спишут за телеграм премиум","telegram premium оплата без комиссии","telegram premium payment fee","why did telegram premium price change at checkout"],
  locales: {
    uz: {
      title: `Telegram Premium narxi to‘lovda nega o‘zgardi? ${FEE}% qayerdan`,
      excerpt: `E’lon qilingan narx va to‘lov oynasidagi summa farq qilsa: qaysi usulda ${FEE}% qo‘shiladi, qaysisida qo‘shilmaydi va to‘lashdan oldin usulni qanday almashtirasiz.`,
      metaTitle: { absolute: `Telegram Premium to‘lovida ustama: ${FEE}% qayerdan chiqadi` },
      metaDescription: `Telegram Premium narxi to‘lovda nega oshdi: onlayn tugmalarda ${FEE}% qo‘shiladi, QR va karta o‘tkazmasida yo‘q. 6 oylik ${uzsText(P6, "uz")} va ${uzsText(G6, "uz")} — farqi qayerda.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Ustamasiz to‘lang",
      ctaBody: "Tugma botni ochadi. Muddatni tanlab, «QR code bilan to‘lash»ni bossangiz, narx sahifadagidek qoladi.",
      faq: faqUz,
    },
    ru: {
      title: `Почему цена Telegram Premium изменилась при оплате? Откуда ${FEE}%`,
      excerpt: `Если объявленная цена и сумма в окне оплаты не совпали: где добавляется ${FEE}%, где нет и как сменить способ оплаты до списания.`,
      metaTitle: { absolute: `Комиссия при оплате Telegram Premium: откуда ${FEE}%` },
      metaDescription: `Почему при оплате Telegram Premium сумма стала больше: онлайн-кнопки добавляют ${FEE}%, у QR и перевода на карту доплаты нет. 6 месяцев — ${uzsText(P6, "ru")} и ${uzsText(G6, "ru")}.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Оплатите без доплаты",
      ctaBody: "Кнопка откроет бота. Выберите срок и «Оплата по QR-коду» — цена останется такой же, как на странице.",
      faq: faqRu,
    },
    en: {
      title: `Why did the Telegram Premium price change at checkout? The ${FEE}% explained`,
      excerpt: `When the published price and the amount at checkout differ: where the ${FEE}% is added, where it is not, and how to switch methods before you pay.`,
      metaTitle: { absolute: `Telegram Premium payment fee: where the ${FEE}% comes from` },
      metaDescription: `Why the Telegram Premium total grew at checkout: online buttons add ${FEE}%, QR and card transfers do not. Six months costs ${uzsText(P6, "en")} or ${uzsText(G6, "en")}.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Pay without the fee",
      ctaBody: "The button opens the bot. Pick a plan and “Pay by QR code”, and the price stays the same as on the page.",
      faq: faqEn,
    },
  },
};
