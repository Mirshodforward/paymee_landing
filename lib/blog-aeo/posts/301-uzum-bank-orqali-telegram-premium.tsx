import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { GATEWAY_MARKUP_PERCENT, gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "uzum-bank-orqali-telegram-premium";

/**
 * Uzum Bank bilan Premium. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 14-si.
 *
 * Niyat: Uzum Bank ilovasidan to‘lamoqchi bo‘lgan yoki havolasi ochilmagan odam ikki yo‘lni ham biladi.
 * Raqobat yo‘q: Payme №179 da, Click bilan Stars №161 da, iPhone va Android’dagi do‘kon to‘lovlari №298 va №299 da.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): ikki to‘lov usuli, 12% ustama, 8 va 30 daqiqa, hamma tugma va xato nomlari,
 * «Uzum QR» yo‘riqnomasi, HUMO PAY haqidagi gap va «faqat Uzcard / Humo» sharti do‘konning o‘z oynasidan (uz, ru, en);
 * Uzum Bank ilovasiga UZCARD, VISA va HUMO ulanishi spot.uz dan (2026-07-09); UzQR ishga tushgani kun.uz dan
 * (2026-07-03). Do‘konda bo‘lib to‘lash usuli yo‘qligi ochiq /api/payment-methods ro‘yxatidan; telefon raqami va kanal
 * obunasi so‘ralishi botning kodidan.
 */
const TEZ_QR = "https://www.spot.uz/ru/2026/07/09/uzum-bank-uzcard/";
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
/** «Uzum Bank» tugmasi bilan 3 oylik. */
const F3 = gatewayPriceUzs(P3);

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");

/** Jadval katagi: faqat son, birligi ustun nomida (telefonda to‘rt ustun sig‘ishi uchun). */
const num = (value: number, l: AeoUiLocale) => sum(value, l).replace(/ \D+$/, "");
const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [
    `${m} ${month}`,
    num(p, l),
    num(gatewayPriceUzs(p), l),
    num(gatewayPriceUzs(p) - p, l),
  ]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Buyurtma bering", text: "Shu sahifadagi «Premium 3 oy» tugmasini bosing yoki Telegram’da @StarsPaymee_bot’ni oching. Bot birinchi marta telefon raqamingizni ulashishni va kanalga obuna bo‘lishni so‘rashi mumkin. Do‘konda Premium bo‘limiga kirib, «O‘zim»ni bosing yoki boshqa odamning @username’ini yozing va muddatni tanlang. Username’ingiz bo‘lmasa, avval uni Telegram sozlamalarida yarating." },
  { name: "«QR code bilan to‘lash»ni tanlang", text: "Kod chiqqach, «QR’ni saqlash»ni bosing. Saqlanmasa, ekran suratini oling." },
  { name: "Uzum Bank ilovasida «Uzum QR»ni oching", text: "Skaner ochilganda tepadagi galereya belgisini bosing va saqlangan kodni tanlang." },
  { name: "Summani tekshirib, tasdiqlang", text: "Summa kod ichida, uni qo‘lda yozmaysiz. Uzcard yoki Humo kartangizni tanlab, to‘lang." },
  { name: "Telegram’ga qayting", text: "Do‘kon to‘lovni o‘zi ko‘radi. Premium kelishiga odatda 5 soniyadan 2 daqiqagacha vaqt ketadi. Chekni shu paytgacha saqlab turing." },
];

function UzAnswer() {
  return <p><b>Telegram’dagi StarsPaymee do‘konida (@StarsPaymee_bot) Premium uchun Uzum Bank ilovasidan ikki xil yo‘l bilan to‘lasa bo‘ladi. QR orqali ustama yo‘q, 3 oylik {sum(P3, "uz")} turadi. «Uzum Bank» tugmasi bilan {FEE}% qo‘shiladi va {sum(F3, "uz")} bo‘ladi.</b> Tugma ilovani ochmasa, QR’ni tanlang, unga havola kerak emas. Pul yechilib, Premium kelmagan bo‘lsa, qayta to‘lamang: buyurtma holatini ko‘ring va 15 daqiqadan keyin @StarsPaymeeSupport’ga yozing.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#farq", label: "QR yoki tugma: farqi qancha?" },
          { href: "#qr", label: "Uzum Bank’da QR bilan qanday to‘lanadi?" },
          { href: "#tugma", label: "«Uzum Bank» tugmasi bilan-chi?" },
          { href: "#ochilmadi", label: "Havola ochilmadi. Nima qilaman?" },
          { href: "#yechildi", label: "Pul yechildi, Premium kelmadi" },
          { href: "#karta", label: "Ilovadagi qaysi karta to‘g‘ri keladi?" },
        ]}
      />
      <h2 id="farq">QR yoki tugma: farqi qancha?</h2>
      <CompareTable headers={["Muddat", "QR, so‘m", "«Uzum Bank» tugmasi, so‘m", "Farqi, so‘m"]} rows={priceRows("oy", "uz")} />
      <p>Ikkalasida ham pul Uzum Bank ilovasidagi kartangizdan ketadi. Tugmada do‘kon narxga {FEE}% qo‘shadi, QR’da qo‘shmaydi.</p>
      <p>Tugmaning bitta qulayligi bor: unda to‘lashga 30 daqiqa beriladi, QR esa 8 daqiqa ishlaydi. Kartaga hali pul tushirishingiz kerak bo‘lsa, avval balansni to‘ldiring, keyin buyurtma bering.</p>

      <h2 id="qr">Uzum Bank’da QR bilan qanday to‘lanadi?</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Kod boshqa ekranda, masalan, kompyuterda ochilgan bo‘lsa, uni saqlash shart emas: telefoningizdagi «Uzum QR» bilan to‘g‘ridan-to‘g‘ri skanerlang.</p>
      <Notice label={"Summa biroz kam chiqsa, xato emas"}>Do‘kon buyurtmangizni aynan summadan taniydi, shuning uchun u jadvaldagidan biroz kam bo‘lishi mumkin, masalan {sum(P3 - 100, "uz")}. Kod faqat shu buyurtma uchun. Eski yoki boshqa buyurtmaning kodi bilan to‘lamang.</Notice>
      <InlineCta text={`3 oylik Premium QR orqali ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="tugma">«Uzum Bank» tugmasi bilan-chi?</h2>
      <p>To‘lov usullari ro‘yxatida «Uzum Bank»ni tanlang va «Uzum Bank orqali to‘lash»ni bosing. Telefoningizda ilova ochiladi, to‘lov raqami va summa tayyor turadi. Tekshirib, tasdiqlaysiz. Ilova to‘lov raqamini so‘rasa, uni do‘kon sahifasidagi «To‘lov raqami» qatoridan ko‘chiring, summani ham o‘sha sahifadagidek yozing.</p>
      <p>To‘laganingizdan keyin Telegram’ga qayting. Do‘kon to‘lovni ko‘rgach, buyurtma o‘zi davom etadi.</p>

      <h2 id="ochilmadi">Havola ochilmadi. Nima qilaman?</h2>
      <CompareTable
        headers={["Nima bo‘ldi", "Nima qilasiz"]}
        rows={[
          ["Tugmani bosdingiz, ilova ochilmadi", "Uzum Bank ilovasi shu telefonda borligini tekshiring va «Uzum Bank’ni qayta ochish»ni bosing. Yana ochilmasa, yangi buyurtma berib, QR’ni tanlang."],
          ["Telegram kompyuterda ochilgan", "Kompyuter telefoningizdagi ilovani ocha olmaydi. QR usulini tanlab, ekrandagi kodni telefoningiz bilan skanerlang."],
          ["«To‘lov havolasini yaratib bo‘lmadi» chiqdi", "«Qayta urinish»ni bosing. Yana chiqsa, QR’ga o‘ting. Havola yaratilmagani uchun hali pul yechilmagan."],
          ["To‘lash vaqti tugadi (QR’da 8, tugmada 30 daqiqa)", "Hali to‘lamagan bo‘lsangiz, eski kod yoki havoladan to‘lamang, yangi buyurtma bering."],
        ]}
      />
      <p>Pul hali yechilmagan bo‘lsa, boshqa ilovadan ham to‘lasa bo‘ladi. <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">Payme</Link>, Click va Paynet tugmalarida narx Uzum Bank tugmasidagi bilan bir xil. QR kodni esa boshqa banklarning ilovalari ham o‘qiydi, chunki u <a href={UZQR} target="_blank" rel="noopener noreferrer">yagona UzQR tizimida</a> ishlaydi. HUMO PAY esa uni hozircha o‘qimaydi.</p>

      <h2 id="yechildi">Pul yechildi, Premium kelmadi</h2>
      <p>Avvalo, ikkinchi marta to‘lamang. Keyin shu tartibda tekshiring.</p>
      <ol>
        <li><b>Uzum Bank ilovasini oching.</b> To‘lovlar tarixida to‘lov bajarilganmi, summasi to‘g‘rimi? Yo‘q bo‘lsa, kutmasdan bizga yozing.</li>
        <li><b>Do‘konda «Buyurtmalar» bo‘limiga kiring.</b> Buyurtma holati shu yerda ko‘rinadi. Telegram’ni yopsangiz ham, buyurtma bajarilaveradi.</li>
        <li><b>15 daqiqa o‘tsa, bizga yozing.</b> Chek rasmini va buyurtma raqamini <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring. Operatorlar har kuni 08:00 dan 24:00 gacha ishlaydi.</li>
      </ol>
      <p>Yordam xizmati sizdan karta PIN-kodini, SMS-kodni yoki Telegram’ga kirish kodini so‘ramaydi. So‘ragan odam firibgar.</p>

      <h2 id="karta">Ilovadagi qaysi karta to‘g‘ri keladi?</h2>
      <p>QR uchun Uzcard yoki Humo kerak. Uzum Bank ilovasiga <a href={TEZ_QR} target="_blank" rel="noopener noreferrer">Visa ham ulanadi</a>, lekin bu kod orqali to‘layotganda uni tanlamang. Humo kartangizni HUMO PAY ilovasida ishlatayotgan bo‘lsangiz, uni Uzum Bank’ga qo‘shib to‘lang: HUMO PAY bu kodni hozircha o‘qimaydi.</p>
      <p>Premium allaqachon ishlab turgan akkauntga do‘kon buyurtma olmaydi. Obuna holatini Telegram sozlamalaridagi «Telegram Premium» bo‘limi ko‘rsatadi, <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">tugash sanasini bilish yo‘lini</Link> alohida yozganmiz. App Store yoki Google Play’da to‘lovi o‘tmaganlar uchun <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> va <Link href="/blog/android-telegram-premium-olish">Android</Link> bo‘yicha alohida maqola bor.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: TEZ_QR, label: "Spot: Uzum Bank ilovasida QR to‘lov", note: "rus tilida, 2026-yil 9-iyul" },
          { href: UZQR, label: "Kun.uz: UzQR tizimi haqida savol-javoblar", note: "2026-yil 3-iyul" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Uzum Nasiya bilan bo‘lib to‘lasa bo‘ladimi?", answer: "Yo‘q, do‘konda bo‘lib to‘lash usuli yo‘q. Eng qisqa muddat 3 oy." },
  { question: "Uzum Bank kartam yo‘q, faqat ilovasi bor. To‘lay olamanmi?", answer: "Ha. Ilovaga boshqa bankning Uzcard yoki Humo kartasini ulab, o‘shandan to‘laysiz." },
  { question: "Chek yuborishim kerakmi?", answer: "Yo‘q, do‘kon to‘lovni o‘zi aniqlaydi. Chekni Premium kelguncha saqlab turing." },
  { question: "Uzum Bank bilan Stars ham olsa bo‘ladimi?", answer: "Ha, Stars’da ham shu ikki yo‘l bor: QR va «Uzum Bank» tugmasi." },
  { question: "Keyingi oy Uzum Bank’dan yana pul yechiladimi?", answer: "Yo‘q, to‘lov bir martalik. Muddat tugasa, Premium o‘chadi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Оформите заказ", text: "Нажмите на этой странице кнопку «Premium 3 мес.» или откройте @StarsPaymee_bot в Telegram. При первом входе бот может попросить поделиться номером телефона и подписаться на канал. Откройте магазин, зайдите в раздел Premium, нажмите «Себе» или введите @username другого человека и выберите срок. Если username у вас нет, сначала создайте его в настройках Telegram." },
  { name: "Выберите «Оплата по QR-коду»", text: "Когда появится код, нажмите «Сохранить QR». Если не сохраняется, сделайте снимок экрана." },
  { name: "Откройте «Uzum QR» в приложении Uzum Bank", text: "Когда включится сканер, нажмите значок галереи вверху и выберите сохранённый код." },
  { name: "Проверьте сумму и подтвердите", text: "Сумма уже в коде, вводить её не нужно. Выберите карту Uzcard или Humo и оплатите." },
  { name: "Вернитесь в Telegram", text: "Магазин сам увидит платёж. Обычно Premium приходит быстро: от 5 секунд до 2 минут. До этого не удаляйте чек." },
];

function RuAnswer() {
  return <p><b>В Telegram-магазине StarsPaymee (@StarsPaymee_bot) за Premium можно заплатить из приложения Uzum Bank двумя способами. По QR доплаты нет, 3 месяца стоят {sum(P3, "ru")}. Кнопка «Uzum Bank» добавляет {FEE}%, и выходит {sum(F3, "ru")}.</b> Если кнопка не открывает приложение, выбирайте QR, ссылка для него не нужна. Если деньги списались, а Premium нет, не платите второй раз: проверьте статус заказа и через 15 минут напишите в @StarsPaymeeSupport.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#farq", label: "QR или кнопка: какая разница в цене?" },
          { href: "#qr", label: "Как заплатить по QR в Uzum Bank?" },
          { href: "#tugma", label: "А как через кнопку «Uzum Bank»?" },
          { href: "#ochilmadi", label: "Ссылка не открывается. Что делать?" },
          { href: "#yechildi", label: "Деньги списались, а Premium не пришёл" },
          { href: "#karta", label: "Какая карта в приложении подойдёт?" },
        ]}
      />
      <h2 id="farq">QR или кнопка: какая разница в цене?</h2>
      <CompareTable headers={["Срок", "QR, сум", "Кнопка «Uzum Bank», сум", "Разница, сум"]} rows={priceRows("мес.", "ru")} />
      <p>В обоих случаях деньги уходят с вашей карты в приложении Uzum Bank. При оплате кнопкой магазин добавляет к цене {FEE}%, по QR — ничего.</p>
      <p>У кнопки есть одно удобство: на оплату даётся 30 минут, а QR действует 8 минут. Если карту ещё нужно пополнить, сначала пополните её, а потом оформляйте заказ.</p>

      <h2 id="qr">Как заплатить по QR в Uzum Bank?</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Если код открыт на другом экране, например на компьютере, сохранять его не нужно: отсканируйте его сразу через «Uzum QR» на телефоне.</p>
      <Notice label={"Сумма чуть меньше — это не ошибка"}>Магазин узнаёт заказ именно по сумме, поэтому она может быть немного ниже, чем в таблице, например {sum(P3 - 100, "ru")}. Код действует только для этого заказа. Не платите по старому коду или коду другого заказа.</Notice>
      <InlineCta text={`Premium на 3 месяца по QR: ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="tugma">А как через кнопку «Uzum Bank»?</h2>
      <p>В списке способов оплаты выберите «Uzum Bank» и нажмите «Оплатить через Uzum Bank». На телефоне откроется приложение, где номер платежа и сумма уже заполнены. Проверьте их и подтвердите. Если приложение попросит номер, скопируйте «Номер платежа» со страницы магазина, а сумму введите точно как на странице магазина.</p>
      <p>После оплаты вернитесь в Telegram. Когда магазин увидит платёж, заказ продолжится сам.</p>

      <h2 id="ochilmadi">Ссылка не открывается. Что делать?</h2>
      <CompareTable
        headers={["Что случилось", "Что сделать"]}
        rows={[
          ["Нажали кнопку, а приложение не открылось", "Проверьте, что Uzum Bank установлен на этом телефоне, и нажмите «Открыть Uzum Bank снова». Если не помогло, оформите новый заказ и выберите QR."],
          ["Telegram открыт на компьютере", "Компьютер не может открыть приложение на вашем телефоне. Выберите QR и отсканируйте код с экрана телефоном."],
          ["Появилось «Не удалось создать ссылку на оплату»", "Нажмите «Повторить». Если не помогло, переходите на QR. Ссылка не создалась, значит, деньги ещё не списаны."],
          ["Время на оплату вышло (8 минут для QR, 30 для кнопки)", "Если вы ещё не заплатили, не платите по старому коду или ссылке, оформите новый заказ."],
        ]}
      />
      <p>Пока деньги не списаны, можно заплатить и из другого приложения. У кнопок <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">Payme</Link>, Click и Paynet цена такая же, как у кнопки Uzum Bank. А QR-код читают и приложения других банков, потому что он работает <a href={UZQR} target="_blank" rel="noopener noreferrer">в единой системе UzQR</a>. Приложение HUMO PAY его пока не читает.</p>

      <h2 id="yechildi">Деньги списались, а Premium не пришёл</h2>
      <p>Главное — не платить второй раз. Дальше проверьте по порядку.</p>
      <ol>
        <li><b>Откройте Uzum Bank.</b> Выполнен ли платёж в истории и верна ли сумма? Если нет, напишите нам сразу, не ждите.</li>
        <li><b>Зайдите в раздел «Заказы» в магазине.</b> Там виден статус. Заказ выполняется, даже если вы закрыли Telegram.</li>
        <li><b>Прошло 15 минут? Напишите нам.</b> Отправьте чек и номер заказа в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Операторы работают каждый день с 08:00 до 24:00 по ташкентскому времени.</li>
      </ol>
      <p>Поддержка не спрашивает ПИН-код карты, код из СМС или код входа в Telegram. Если их просят, перед вами мошенник.</p>

      <h2 id="karta">Какая карта в приложении подойдёт?</h2>
      <p>Для QR нужна Uzcard или Humo. К Uzum Bank можно <a href={TEZ_QR} target="_blank" rel="noopener noreferrer">привязать и Visa</a>, но для оплаты по этому коду её не выбирайте. Если вы пользуетесь картой Humo в приложении HUMO PAY, добавьте её в Uzum Bank: HUMO PAY этот код пока не читает.</p>
      <p>Если Premium на аккаунте ещё действует, магазин не примет заказ. Состояние подписки показывает раздел «Telegram Premium» в настройках Telegram, а как узнать <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">дату окончания</Link>, мы описали отдельно. Если у вас не прошла оплата в App Store или Google Play, есть отдельные статьи для <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> и <Link href="/blog/android-telegram-premium-olish">Android</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: TEZ_QR, label: "Spot: оплата по QR в приложении Uzum Bank", note: "9 июля 2026 года" },
          { href: UZQR, label: "Kun.uz: вопросы и ответы о системе UzQR", note: "на узбекском, 3 июля 2026 года" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли оплатить в рассрочку через Uzum Nasiya?", answer: "Нет, рассрочки в магазине нет. Самый короткий срок — 3 месяца." },
  { question: "Карты Uzum Bank нет, есть только приложение. Получится оплатить?", answer: "Да. Привяжите к приложению карту Uzcard или Humo другого банка и платите с неё." },
  { question: "Нужно ли отправлять чек?", answer: "Нет, магазин сам определяет платёж. Но не удаляйте чек, пока Premium не придёт." },
  { question: "Можно ли через Uzum Bank купить и Stars?", answer: "Да, для Stars есть те же два способа: QR и кнопка «Uzum Bank»." },
  { question: "Спишет ли Uzum Bank деньги в следующем месяце?", answer: "Нет, платёж разовый. Когда срок закончится, Premium отключится." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Place an order", text: "Tap the “Premium 3 months” button on this page or open @StarsPaymee_bot in Telegram. The first time, the bot may ask you to share your phone number and join the channel. In the store, go to Premium, tap “Me” or enter another person’s @username, then choose a plan. If you do not have a username, create one in Telegram settings first." },
  { name: "Choose “Pay by QR code”", text: "When the code appears, tap “Save QR”. If it does not save, take a screenshot." },
  { name: "Open “Uzum QR” in the Uzum Bank app", text: "When the scanner opens, tap the gallery icon at the top and pick the saved code." },
  { name: "Check the amount and confirm", text: "The amount is inside the code, so you do not type it. Choose your Uzcard or Humo card and pay." },
  { name: "Return to Telegram", text: "The store detects the payment on its own. Premium usually arrives in 5 seconds to 2 minutes. Keep the receipt until then." },
];

function EnAnswer() {
  return <p><b>In the StarsPaymee store on Telegram (@StarsPaymee_bot), you can pay for Premium from the Uzum Bank app in two ways. By QR there is no extra fee, and 3 months costs {sum(P3, "en")}. The “Uzum Bank” button adds {FEE}%, which makes it {sum(F3, "en")}.</b> If the button does not open the app, choose QR, which needs no link. If you were charged but have no Premium, do not pay again. Check the order status and, after 15 minutes, write to @StarsPaymeeSupport.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#farq", label: "QR or button: what is the price difference?" },
          { href: "#qr", label: "How do I pay by QR in Uzum Bank?" },
          { href: "#tugma", label: "How does the “Uzum Bank” button work?" },
          { href: "#ochilmadi", label: "The link does not open. What do I do?" },
          { href: "#yechildi", label: "I was charged but Premium has not arrived" },
          { href: "#karta", label: "Which card in the app will work?" },
        ]}
      />
      <h2 id="farq">QR or button: what is the price difference?</h2>
      <CompareTable headers={["Plan", "QR, UZS", "“Uzum Bank” button, UZS", "Difference, UZS"]} rows={priceRows("months", "en")} />
      <p>Either way, the money comes from your card in the Uzum Bank app. With the button, the store adds {FEE}% to the price. With QR, it adds nothing.</p>
      <p>The button has one advantage: you get 30 minutes to pay, while the QR code works for 8. If your card needs topping up, do that first and then place the order.</p>

      <h2 id="qr">How do I pay by QR in Uzum Bank?</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>If the code is on another screen, such as a computer, you do not need to save it. Scan it straight from the screen with “Uzum QR” on your phone.</p>
      <Notice label={"A slightly lower amount is not a mistake"}>The store recognizes your order by the exact amount, so it may be a little lower than in the table, for example {sum(P3 - 100, "en")}. The code is for this order only. Do not pay with an old code or one from another order.</Notice>
      <InlineCta text={`3 months of Premium by QR: ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="tugma">How does the “Uzum Bank” button work?</h2>
      <p>Choose “Uzum Bank” in the list of payment methods and tap “Pay with Uzum Bank”. The app opens on your phone with the payment number and amount filled in. Check them and confirm. If the app asks for a number, copy the “Payment number” from the store page and enter the amount exactly as shown there.</p>
      <p>Return to Telegram after paying. Once the store sees the payment, the order continues on its own.</p>

      <h2 id="ochilmadi">The link does not open. What do I do?</h2>
      <CompareTable
        headers={["What happened", "What to do"]}
        rows={[
          ["You tapped the button and the app did not open", "Make sure Uzum Bank is installed on this phone, then tap “Reopen Uzum Bank”. If that does not help, place a new order and choose QR."],
          ["Telegram is open on a computer", "The computer cannot open an app on your phone. Choose QR and scan the code from the screen with your phone."],
          ["“Couldn’t create the payment link” appeared", "Tap “Try again”. If that does not help, switch to QR. No link was created, so nothing has been charged yet."],
          ["The time to pay has run out (8 minutes for QR, 30 for the button)", "If you have not paid yet, do not use the old code or link. Place a new order."],
        ]}
      />
      <p>As long as you have not been charged, you can pay from another app too. The <Link href="/blog/payme-orqali-stars-va-premium-sotib-olish">Payme</Link>, Click and Paynet buttons cost the same as the Uzum Bank one. Other banks’ apps read the QR code too, because it runs on <a href={UZQR} target="_blank" rel="noopener noreferrer">the national UzQR system</a>. The HUMO PAY app cannot read it yet.</p>

      <h2 id="yechildi">I was charged but Premium has not arrived</h2>
      <p>First of all, do not pay a second time. Then check these in order.</p>
      <ol>
        <li><b>Open Uzum Bank.</b> In the payment history, is the payment completed and is the amount right? If not, write to us straight away.</li>
        <li><b>Go to “Orders” in the store.</b> The status is there. The store completes the order even if you have closed Telegram.</li>
        <li><b>If 15 minutes have passed, write to us.</b> Send the receipt and order number to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Operators work every day from 08:00 to 24:00, Tashkent time.</li>
      </ol>
      <p>Support never asks for your card PIN, an SMS code or your Telegram login code. Anyone who does is a scammer.</p>

      <h2 id="karta">Which card in the app will work?</h2>
      <p>For QR you need an Uzcard or Humo. You can <a href={TEZ_QR} target="_blank" rel="noopener noreferrer">link a Visa to Uzum Bank as well</a>, but do not choose it for this code. If you use your Humo card in the HUMO PAY app, add it to Uzum Bank, because HUMO PAY cannot read this code yet.</p>
      <p>The store does not take orders for an account where Premium is still active. The Telegram Premium section in Telegram settings shows its status, and we have a separate guide to <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">finding the end date</Link>. If a payment failed in the App Store or Google Play, we have separate articles for <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> and <Link href="/blog/android-telegram-premium-olish">Android</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: TEZ_QR, label: "Spot: QR payment in the Uzum Bank app", note: "in Russian, 9 July 2026" },
          { href: UZQR, label: "Kun.uz: questions and answers about UzQR", note: "in Uzbek, 3 July 2026" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I pay in installments with Uzum Nasiya?", answer: "No, the store has no installment option. The shortest plan is 3 months." },
  { question: "I have the Uzum Bank app but no Uzum Bank card. Can I pay?", answer: "Yes. Link an Uzcard or Humo card from another bank to the app and pay from it." },
  { question: "Do I need to send a receipt?", answer: "No, the store detects the payment on its own. Keep the receipt until Premium arrives." },
  { question: "Can I buy Stars with Uzum Bank too?", answer: "Yes, Stars has the same two options: QR and the “Uzum Bank” button." },
  { question: "Will Uzum Bank charge me again next month?", answer: "No, it is a one-time payment. When the time runs out, Premium turns off." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 301,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Telefon kamerasi QR kodni skanerlayapti",
      ru: "Камера телефона сканирует QR-код",
      en: "A phone camera scanning a QR code",
    },
    credit: { label: "Shopify Partners / Burst", href: "https://www.shopify.com/stock-photos/photos/cell-phone-camera-qr-scan" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["uzum bank telegram premium","uzumdan premium sotib olish","telegram premium uzum tolov havolasi","uzum qr telegram premium","uzum bank orqali premium olish","uzum orqali telegram premium","купить телеграм премиум через uzum bank","оплата тг премиум через узум","не открывается оплата premium в uzum","uzum bank telegram premium qr","telegram premium uzum bank","pay telegram premium with uzum bank"],
  locales: {
    uz: {
      title: `Uzum Bank orqali Telegram Premium: ${sum(P3, "uz")}, ustamasiz`,
      excerpt: "Uzum Bank’dan QR va tugma orqali to‘lash, ikkalasining narxi, havola ochilmagan va pul yechilgan holatlarda nima qilish.",
      metaTitle: { absolute: `Uzum Bank orqali Telegram Premium: ${uzsText(P3, "uz")}, ustamasiz` },
      metaDescription: `Telegram Premium’ni Uzum Bank’dan QR orqali ustamasiz oling: 3 oylik ${uzsText(P3, "uz")}. Tugma va QR narxi, havola ochilmasa yoki pul yechilsa nima qilish kerak.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Uzum Bank bilan to‘lang",
      ctaBody: "Tugma botni ochadi. Do‘konda muddatni va «QR code bilan to‘lash»ni tanlasangiz, ustama qo‘shilmaydi.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium через Uzum Bank: ${sum(P3, "ru")} без доплаты`,
      excerpt: "Как заплатить из Uzum Bank по QR и кнопкой, сколько выходит в каждом случае и что делать, если ссылка не открылась или деньги списались.",
      metaTitle: { absolute: `Telegram Premium через Uzum Bank: ${uzsText(P3, "ru")} без доплаты` },
      metaDescription: `Telegram Premium через Uzum Bank: по QR 3 месяца стоят ${uzsText(P3, "ru")} без доплаты. Чем отличается кнопка, что делать, если ссылка не открылась или деньги ушли.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Оплатите через Uzum Bank",
      ctaBody: "Кнопка откроет бота. Выберите в магазине срок и «Оплата по QR-коду», и доплаты не будет.",
      faq: faqRu,
    },
    en: {
      title: `Telegram Premium via Uzum Bank: ${sum(P3, "en")}, no extra fee`,
      excerpt: "How to pay from Uzum Bank by QR or button, what each costs, and what to do if the link does not open or you were charged.",
      metaTitle: { absolute: `Telegram Premium via Uzum Bank: ${uzsText(P3, "en")}, no fee` },
      metaDescription: `Pay for Telegram Premium with Uzum Bank: 3 months costs ${uzsText(P3, "en")} by QR with no extra fee. How the button differs, and what to do if the link does not open.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Pay with Uzum Bank",
      ctaBody: "The button opens the bot. Choose a plan and “Pay by QR code” in the store, and there is no extra fee.",
      faq: faqEn,
    },
  },
};
