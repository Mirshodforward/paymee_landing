import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, KeyFacts, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import {
  formatStarsPrice,
  gatewayPriceUzs,
  PREMIUM_PLANS,
} from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "chet-elga-telegram-premium-sovga";

/**
 * Chet eldagi odamga Premium sovg‘a qilish. Qo‘lda yozilgan (2026-12-28), egasining 50 ta g‘oyasidan 27-si.
 *
 * Niyat: o‘zbek kartasi bilan to‘lab, boshqa davlatdagi akkauntga Premium yuborish mumkinligini
 * rasmiy hujjat bilan ko‘rsatish. Raqobat yo‘q: №13 (username orqali sovg‘a) va №24 (Premium bor
 * odamga sovg‘a) oluvchining davlati haqida bitta jumla ham yozmaydi, №295 — Yangi yil ro‘yxati.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-28, telegram.org/faq_premium jonli sahifasi):
 * Payments → «Why do gifted subscriptions have a different price?»: «Gifted subscriptions use the
 * global rate so that they can be sent to and from users in any country. You can always get someone
 * started with a gift, after which they can set up a local subscription.»
 * O‘sha bo‘lim: «If you’re already subscribed to Telegram Premium, open any user’s profile – you’ll
 * see a "Gift Premium" button ... prepaid subscription for 3, 6 or 12 months.»
 * Availability → «Can I transfer my subscription to another account?»: «This is currently not
 * possible, however, you can freely change the number associated with your account.»
 * «Will the subscription apply to all my accounts?»: «Each account requires its own subscription.»
 * Bot API (core.telegram.org/bots/api, giftPremiumSubscription): month_count 3, 6 yoki 12;
 * star_count 1000 / 1500 / 2500.
 */
const FAQ_URL = "https://telegram.org/faq_premium";
const BOTAPI_URL = "https://core.telegram.org/bots/api#giftpremiumsubscription";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);

/** Sovg‘a uchun Telegram Stars miqdori — Bot API talab qiladigan aniq sonlar. */
const GIFT_STARS = { 3: 1000, 6: 1500, 12: 2500 } as const;

const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");
const num = (value: number, l: AeoUiLocale) => sum(value, l).replace(/ \D+$/, "").replace(/\u00a0UZS$/, "");
const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [
    `${m} ${month}`,
    num(p, l),
    num(gatewayPriceUzs(p), l),
  ]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Oluvchining @username’ini oling", text: "Uning profilini oching va username’ini ko‘chirib oling. Yozib olmang — bitta harf xato bo‘lsa, sovg‘a boshqa odamga ketadi. Username yopiq bo‘lsa, oluvchidan uni vaqtincha ochishini so‘rang." },
  { name: "Do‘konda «sovg‘a» yo‘lini tanlang", text: "Shu sahifadagi tugma yoki Telegram’dagi @StarsPaymee_bot orqali Premium bo‘limiga kiring va «O‘zim» emas, oluvchining username’ini yozadigan yo‘lni tanlang." },
  { name: "Muddatni tanlang", text: "3, 6 yoki 12 oy. Oluvchi qaysi davlatda ekani muddat tanloviga ham, narxga ham ta’sir qilmaydi." },
  { name: "So‘mda to‘lang", text: "QR kod, Uzcard/Humo o‘tkazmasi yoki balansdan to‘lasangiz narx sahifadagidek qoladi. Click, Payme, Uzum va Paynet tugmalari xizmat haqi qo‘shadi." },
  { name: "Yetkazilganini tekshiring", text: "Premium oluvchining akkauntiga odatda bir necha daqiqada tushadi va uning profilida yulduzcha belgisi paydo bo‘ladi. 15 daqiqadan oshsa, buyurtma raqami bilan qo‘llab-quvvatlashga yozing." },
];

function UzAnswer() {
  return <p><b>Ha, mumkin. Telegram sovg‘a obunalarini global narxda sotadi va rasmiy savol-javobda ular «istalgan davlatdagi foydalanuvchiga va undan» yuborilishi aytilgan. Oluvchidan kartasi ham, hujjati ham so‘ralmaydi — faqat ochiq @username kerak.</b> Bizda esa siz so‘mda to‘laysiz: 3 oy {sum(P3, "uz")}, 6 oy {sum(P6, "uz")}, 12 oy {sum(P12, "uz")}. Oluvchining davlati bu narxni o‘zgartirmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#username", label: "Oluvchidan faqat bitta narsa kerak" },
          { href: "#narx", label: "Narx oluvchining davlatiga bog‘liq emas" },
          { href: "#tartib", label: "Qanday yuboriladi" },
          { href: "#telegram-ichida", label: "Telegram ichidan sovg‘a qilsangiz" },
          { href: "#cheklovlar", label: "Oldindan bilib qo‘yish kerak bo‘lgan beshta narsa" },
          { href: "#muammo", label: "Sovg‘a yetib bormasa" },
        ]}
      />

      <h2 id="username">Oluvchidan faqat bitta narsa kerak</h2>
      <p>Chet eldagi odamga Premium olib bergingiz kelganda birinchi savol odatda shunday bo‘ladi: uning kartasi kerakmi, yoki o‘sha davlatning raqami kerakmi? Ikkalasi ham kerak emas. Telegram’ning rasmiy savol-javobida sovg‘a obunalari alohida tushuntirilgan: ular global narxda sotiladi, <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">«istalgan davlatdagi foydalanuvchiga va undan»</a> yuborish mumkin bo‘lsin deb.</p>
      <p>Ya’ni to‘lovchi va oluvchi butunlay ajratilgan. Siz Toshkentda o‘zbek kartangiz bilan to‘laysiz, obuna esa Istanbul, Seul, Moskva yoki Berlindagi akkauntga tushadi. Oluvchidan talab qilinadigan yagona narsa — uning Telegram profilidagi ochiq username.</p>
      <KeyFacts label={"Oluvchi haqida nima kerak va nima kerak emas"}>
        <li><b>Kerak:</b> ochiq @username. Profilda ko‘rinib turgan, qidiruvdan topiladigan nom.</li>
        <li><b>Kerak emas:</b> telefon raqami, karta, pasport, davlat, hatto uning roziligi ham — sovg‘a kutilmaganda ham yuboriladi.</li>
        <li><b>Diqqat:</b> username’ni qo‘lda yozmang, profilidan ko‘chirib oling. Telegram’da bo‘sh qolgan username’ni boshqa odam olib qo‘ygan bo‘lishi mumkin.</li>
      </KeyFacts>
      <p>Username’ni ko‘chirish va buyurtma berish tartibi <Link href="/blog/telegram-premium-sovga-username-orqali">alohida maqolada</Link> ekran-ekran yozilgan — chet eldagi oluvchi uchun ham o‘sha tartib ishlaydi.</p>

      <h2 id="narx">Narx oluvchining davlatiga bog‘liq emas</h2>
      <p>Telegram ilova ichidagi obuna narxini har davlat uchun alohida belgilaydi: do‘kon haqi, uchinchi tomon to‘lovlari va mahalliy soliq qo‘shiladi. Sovg‘a esa boshqacha hisoblanadi — u global narxda ketadi. Shuning uchun Premium qimmat turadigan davlatga sovg‘a yuborish qimmatga tushmaydi.</p>
      <p>Bizda hisob yanada oddiy: narx so‘mda, muddatga qarab, oluvchi qayerda bo‘lishidan qat’i nazar.</p>
      <CompareTable
        headers={["Muddat", "QR, o‘tkazma yoki balans, so‘m", "Click · Payme · Uzum · Paynet, so‘m"]}
        rows={priceRows("oy", "uz")}
      />
      <p>Ikkinchi ustundagi raqam katta, chunki onlayn tugmalar to‘lov tizimining xizmat haqini qo‘shadi. Bu haq oluvchiga emas, to‘lov usuliga bog‘liq — sababi <Link href="/blog/telegram-premium-tolovda-ustama">ustama haqidagi maqolada</Link> yozilgan.</p>
      <InlineCta text={`Chet eldagi do‘stga 6 oylik Premium — ${sum(P6, "uz")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="tartib">Qanday yuboriladi</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"Oluvchida allaqachon Premium bo‘lsa"}>Bu alohida holat: sovg‘a yo‘qolmaydi, lekin u darhol ishga tushmaydi. Nima bo‘lishini <Link href="/blog/premium-bor-odamga-premium-sovga">shu maqolada</Link> ko‘rib chiqqanmiz — yuborishdan oldin o‘qib chiqing.</Notice>

      <h2 id="telegram-ichida">Telegram ichidan sovg‘a qilsangiz</h2>
      <p>Telegram’ning o‘zida ham sovg‘a tugmasi bor, lekin uning sharti boshqacha. Rasmiy savol-javobdagi band shunday boshlanadi: <b>agar siz allaqachon Premium obunachisi bo‘lsangiz</b>, istalgan odamning profilida «Gift Premium» tugmasi ko‘rinadi. Ya’ni Premium’siz akkaunt bu yo‘l bilan sovg‘a qila olmaydi.</p>
      <p>Ikkinchi yo‘l — Telegram Stars bilan sovg‘a qilish. Bu yerda miqdorlar qat’iy belgilangan: Bot API hujjatida sovg‘a uchun muddat faqat 3, 6 yoki 12 oy bo‘lishi va mos ravishda {GIFT_STARS[3]}, {GIFT_STARS[6]} yoki {GIFT_STARS[12]} Stars to‘lanishi yozilgan.</p>
      <CompareTable
        headers={["Yo‘l", "Nima talab qilinadi", "3 oylik uchun to‘lov"]}
        rows={[
          ["@StarsPaymee_bot orqali", "Faqat oluvchining ochiq username’i", `${sum(P3, "uz")}`],
          ["Telegram profilidagi «Gift Premium»", "Sizda Premium bo‘lishi va chet el to‘lov usuli", "Telegram belgilagan global narx"],
          ["Telegram Stars bilan sovg‘a", `${GIFT_STARS[3]} Stars`, `${formatStarsPrice(GIFT_STARS[3], "uz")} (Stars narxi bo‘yicha)`],
        ]}
      />
      <p>Uchinchi qator qiziq natija beradi: aynan sovg‘a uchun Stars sotib olish bizdan to‘g‘ridan-to‘g‘ri Premium olishdan qimmatroq tushadi. Stars o‘zi kerak bo‘lsa — boshqa gap, lekin faqat Premium sovg‘a qilish uchun ularni aylanma yo‘l bilan olishning hojati yo‘q.</p>

      <h2 id="cheklovlar">Oldindan bilib qo‘yish kerak bo‘lgan beshta narsa</h2>
      <KeyFacts label={"Rasmiy savol-javobdan"}>
        <li><b>Obuna akkauntga biriktiriladi.</b> Uni keyin boshqa akkauntga o‘tkazib bo‘lmaydi — ya’ni «avval o‘zimga olib, keyin beraman» degan yo‘l ishlamaydi.</li>
        <li><b>Har akkauntga alohida obuna kerak.</b> Bitta obuna bir nechta akkauntni qoplamaydi.</li>
        <li><b>Faqat 3, 6 yoki 12 oy.</b> Sovg‘a sifatida bir oylik obuna yo‘q.</li>
        <li><b>Ba’zi davlatlarda Premium umuman mavjud emas.</b> Telegram buni mahalliy qonun yoki to‘lov provayderi bilan izohlaydi. Oluvchi shunday davlatda bo‘lsa, avval qo‘llab-quvvatlashga yozing.</li>
        <li><b>Raqam almashsa obuna qoladi.</b> Oluvchi chet elda yangi raqamga o‘tsa ham, Premium akkauntida saqlanadi.</li>
      </KeyFacts>
      <p>Oxirgi band ko‘chib yurganlar uchun muhim: Telegram raqamni almashtirishga obunani yo‘qotmasdan ruxsat beradi, shuning uchun sovg‘ani hozirgi profilga bemalol yuborsa bo‘ladi.</p>

      <h2 id="muammo">Sovg‘a yetib bormasa</h2>
      <CompareTable
        headers={["Nima bo‘ldi", "Nima qilish kerak"]}
        rows={[
          ["Username xato yozilgan", `To‘xtating va darhol ${"@StarsPaymeeSupport"}’ga buyurtma raqami bilan yozing. Yetkazilgan sovg‘ani qaytarib olish Telegram tomonida ko‘zda tutilmagan.`],
          ["15 daqiqa o‘tdi, Premium yo‘q", "Buyurtma holatini botda ko‘ring, keyin qo‘llab-quvvatlashga yozing. Ikkinchi marta to‘lamang."],
          ["Oluvchining davlatida Premium yo‘q", "Yuborishdan oldin so‘rang: bu Telegram cheklovi, do‘kon uni chetlab o‘ta olmaydi."],
          ["Oluvchi username’ini o‘zgartirgan", "Yangi username’ini oling va yangi buyurtma bering — eski nomga yuborilgan sovg‘a o‘sha nomni olgan odamga ketadi."],
        ]}
      />
      <p>Har qanday holatda <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami bilan yozing — chet eldagi oluvchi bilan bog‘liq buyurtmalar ham xuddi shu tartibda ko‘riladi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: FAQ_URL, label: "Telegram: Premium bo‘yicha rasmiy savol-javob", note: "Payments va Availability bo‘limlari, 2026-12-28 da tekshirilgan" },
          { href: BOTAPI_URL, label: "Telegram Bot API: giftPremiumSubscription", note: "Muddat va Stars miqdori, 2026-12-28" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Chet eldagi odamga Premium sovg‘a qilsa bo‘ladimi?", answer: "Ha. Telegram sovg‘a obunalarini global narxda sotadi va rasmiy savol-javobda ular istalgan davlatdagi foydalanuvchiga yuborilishi mumkinligi yozilgan. Oluvchining kartasi yoki hujjati so‘ralmaydi." },
  { question: "Oluvchining davlati narxni oshiradimi?", answer: `Yo‘q. Bizda narx so‘mda va muddatga qarab belgilanadi: 3 oy ${uzsText(P3, "uz")}, 6 oy ${uzsText(P6, "uz")}, 12 oy ${uzsText(P12, "uz")}. Oluvchi qaysi davlatda bo‘lishi bu raqamlarga ta’sir qilmaydi.` },
  { question: "Oluvchidan nima kerak?", answer: "Faqat ochiq @username. Telefon raqami, karta ma’lumoti yoki hujjat kerak emas. Username’ni profilidan ko‘chirib oling, qo‘lda yozmang." },
  { question: "O‘zimda Premium bo‘lmasa ham sovg‘a qila olamanmi?", answer: "Bizning botda — ha. Telegram’ning o‘z «Gift Premium» tugmasi esa rasmiy savol-javobga ko‘ra siz allaqachon Premium obunachisi bo‘lsangiz ko‘rinadi." },
  { question: "Sovg‘ani keyin boshqa akkauntga o‘tkazsa bo‘ladimi?", answer: "Yo‘q. Telegram obunani boshqa akkauntga o‘tkazishni qo‘llab-quvvatlamaydi. Shuning uchun username’ni yuborishdan oldin tekshirib oling." },
  { question: "Bir oylik qilib sovg‘a qilsa bo‘ladimi?", answer: "Yo‘q. Sovg‘a obunasi faqat 3, 6 yoki 12 oy bo‘ladi — bu Telegram tomonidan belgilangan, do‘kon uni o‘zgartira olmaydi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Скопируйте @username получателя", text: "Откройте его профиль и скопируйте имя пользователя. Не печатайте вручную: ошибка в одной букве — и подарок уйдёт другому человеку. Если username скрыт, попросите получателя временно открыть его." },
  { name: "Выберите в магазине вариант «в подарок»", text: "Нажмите кнопку на этой странице или откройте @StarsPaymee_bot. В разделе Premium выберите не «Себе», а вариант с вводом username получателя." },
  { name: "Выберите срок", text: "3, 6 или 12 месяцев. Страна получателя не влияет ни на выбор срока, ни на цену." },
  { name: "Оплатите в сумах", text: "По QR-коду, переводом на карту Uzcard/Humo или с баланса цена останется такой же, как на странице. Кнопки Click, Payme, Uzum и Paynet добавляют комиссию сервиса." },
  { name: "Проверьте доставку", text: "Premium обычно приходит на аккаунт получателя за несколько минут, в его профиле появляется значок. Если прошло больше 15 минут — напишите в поддержку с номером заказа." },
];

function RuAnswer() {
  return <p><b>Да, можно. Telegram продаёт подарочные подписки по глобальной цене, и в официальном FAQ сказано, что их можно отправлять пользователям в любой стране и из любой страны. У получателя не спрашивают ни карту, ни документы — нужен только открытый @username.</b> Вы при этом платите в сумах: 3 месяца — {sum(P3, "ru")}, 6 месяцев — {sum(P6, "ru")}, 12 месяцев — {sum(P12, "ru")}. Страна получателя эту цену не меняет.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#username", label: "От получателя нужно только одно" },
          { href: "#narx", label: "Цена не зависит от страны получателя" },
          { href: "#tartib", label: "Как отправить" },
          { href: "#telegram-ichida", label: "Если дарить изнутри Telegram" },
          { href: "#cheklovlar", label: "Пять вещей, о которых стоит знать заранее" },
          { href: "#muammo", label: "Если подарок не дошёл" },
        ]}
      />

      <h2 id="username">От получателя нужно только одно</h2>
      <p>Когда хочется оформить Premium человеку за границей, первый вопрос обычно такой: нужна ли его карта или номер той страны? Ни то, ни другое. В официальном FAQ Telegram подарочные подписки описаны отдельно: они идут по глобальной цене — именно для того, чтобы их можно было отправлять <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">пользователям в любой стране и из любой страны</a>.</p>
      <p>То есть плательщик и получатель полностью разделены. Вы платите узбекской картой в Ташкенте, а подписка приходит на аккаунт в Стамбуле, Сеуле, Москве или Берлине. От получателя требуется только одно — открытый username в профиле.</p>
      <KeyFacts label={"Что нужно и что не нужно знать о получателе"}>
        <li><b>Нужно:</b> открытый @username — тот, что виден в профиле и находится через поиск.</li>
        <li><b>Не нужно:</b> номер телефона, карта, документы, страна и даже его согласие — подарок можно отправить сюрпризом.</li>
        <li><b>Важно:</b> копируйте username из профиля, а не печатайте. Освободившееся имя в Telegram мог занять другой человек.</li>
      </KeyFacts>
      <p>Как скопировать username и оформить заказ, по шагам разобрано <Link href="/blog/telegram-premium-sovga-username-orqali">в отдельной статье</Link> — для получателя за границей порядок тот же.</p>

      <h2 id="narx">Цена не зависит от страны получателя</h2>
      <p>Цену подписки внутри приложения Telegram назначает по странам: туда входят комиссия магазина, сторонние платежи и местный налог. Подарок считается иначе — по глобальной цене. Поэтому отправить подарок в страну, где Premium дорогой, не дороже обычного.</p>
      <p>У нас счёт ещё проще: цена в сумах, по сроку, независимо от того, где находится получатель.</p>
      <CompareTable
        headers={["Срок", "QR, перевод или баланс, сум", "Click · Payme · Uzum · Paynet, сум"]}
        rows={priceRows("мес.", "ru")}
      />
      <p>Во втором столбце сумма больше, потому что онлайн-кнопки добавляют комиссию платёжной системы. Она зависит от способа оплаты, а не от получателя — подробности <Link href="/blog/telegram-premium-tolovda-ustama">в статье о комиссии</Link>.</p>
      <InlineCta text={`Другу за границей — 6 месяцев Premium за ${sum(P6, "ru")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="tartib">Как отправить</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"Если у получателя уже есть Premium"}>Это отдельный случай: подарок не пропадёт, но и не включится сразу. Что именно происходит, разобрано <Link href="/blog/premium-bor-odamga-premium-sovga">в этой статье</Link> — прочитайте до отправки.</Notice>

      <h2 id="telegram-ichida">Если дарить изнутри Telegram</h2>
      <p>В самом Telegram кнопка подарка тоже есть, но условие у неё другое. Пункт официального FAQ начинается так: <b>если вы уже подписаны на Telegram Premium</b>, в профиле любого пользователя появляется кнопка «Gift Premium». То есть аккаунт без Premium подарить этим способом не может.</p>
      <p>Второй путь — подарок за Telegram Stars. Здесь суммы заданы жёстко: в документации Bot API указано, что срок подарка может быть только 3, 6 или 12 месяцев, а оплата составляет {GIFT_STARS[3]}, {GIFT_STARS[6]} или {GIFT_STARS[12]} Stars соответственно.</p>
      <CompareTable
        headers={["Путь", "Что требуется", "Оплата за 3 месяца"]}
        rows={[
          ["Через @StarsPaymee_bot", "Только открытый username получателя", `${sum(P3, "ru")}`],
          ["Кнопка «Gift Premium» в профиле", "Ваш собственный Premium и зарубежный способ оплаты", "Глобальная цена Telegram"],
          ["Подарок за Telegram Stars", `${GIFT_STARS[3]} Stars`, `${formatStarsPrice(GIFT_STARS[3], "ru")} (по цене Stars)`],
        ]}
      />
      <p>Третья строка даёт любопытный результат: покупать Stars специально ради подарка выходит дороже, чем взять Premium напрямую у нас. Если Stars нужны сами по себе — другое дело, но ради одного подарка идти окольным путём смысла нет.</p>

      <h2 id="cheklovlar">Пять вещей, о которых стоит знать заранее</h2>
      <KeyFacts label={"Из официального FAQ"}>
        <li><b>Подписка привязана к аккаунту.</b> Перенести её на другой аккаунт нельзя — вариант «сначала оформлю себе, потом передам» не работает.</li>
        <li><b>Каждому аккаунту нужна своя подписка.</b> Одна подписка не покрывает несколько аккаунтов.</li>
        <li><b>Только 3, 6 или 12 месяцев.</b> Подарочной подписки на один месяц не существует.</li>
        <li><b>В некоторых странах Premium недоступен.</b> Telegram объясняет это местным законодательством или платёжным провайдером. Если получатель в такой стране — сначала напишите в поддержку.</li>
        <li><b>При смене номера подписка остаётся.</b> Получатель может перейти на новый номер за границей, Premium сохранится на аккаунте.</li>
      </KeyFacts>
      <p>Последний пункт важен для тех, кто переезжает: Telegram разрешает менять номер без потери подписки, поэтому подарок спокойно отправляется на нынешний профиль.</p>

      <h2 id="muammo">Если подарок не дошёл</h2>
      <CompareTable
        headers={["Что случилось", "Что делать"]}
        rows={[
          ["Username указан с ошибкой", "Остановитесь и сразу напишите в @StarsPaymeeSupport с номером заказа. Возврат уже доставленного подарка на стороне Telegram не предусмотрен."],
          ["Прошло 15 минут, Premium нет", "Посмотрите статус заказа в боте, затем напишите в поддержку. Повторно не оплачивайте."],
          ["В стране получателя Premium недоступен", "Спросите до отправки: это ограничение Telegram, магазин обойти его не может."],
          ["Получатель сменил username", "Возьмите новое имя и оформите новый заказ — подарок на старое имя уйдёт тому, кто его занял."],
        ]}
      />
      <p>В любом случае пишите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> с номером заказа — заказы с получателем за границей разбираются в том же порядке.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: FAQ_URL, label: "Telegram: официальный FAQ о Premium", note: "разделы Payments и Availability, проверено 28.12.2026" },
          { href: BOTAPI_URL, label: "Telegram Bot API: giftPremiumSubscription", note: "срок и количество Stars, 28.12.2026" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли подарить Premium человеку в другой стране?", answer: "Да. Telegram продаёт подарочные подписки по глобальной цене, и в официальном FAQ сказано, что их можно отправлять пользователям в любой стране. Карта и документы получателя не нужны." },
  { question: "Страна получателя повышает цену?", answer: `Нет. У нас цена в сумах и зависит только от срока: 3 месяца — ${uzsText(P3, "ru")}, 6 месяцев — ${uzsText(P6, "ru")}, 12 месяцев — ${uzsText(P12, "ru")}. Страна получателя на эти суммы не влияет.` },
  { question: "Что нужно от получателя?", answer: "Только открытый @username. Номер телефона, данные карты или документы не нужны. Username лучше скопировать из профиля, а не печатать вручную." },
  { question: "Можно ли подарить, если у меня самого нет Premium?", answer: "Через нашего бота — да. А кнопка «Gift Premium» внутри Telegram, по официальному FAQ, появляется у тех, кто уже подписан на Premium." },
  { question: "Можно ли потом перенести подписку на другой аккаунт?", answer: "Нет. Telegram не поддерживает перенос подписки между аккаунтами. Поэтому username стоит проверить до отправки." },
  { question: "Бывает ли подарок на один месяц?", answer: "Нет. Подарочная подписка бывает только на 3, 6 или 12 месяцев — так установил Telegram, магазин это изменить не может." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Copy the recipient’s @username", text: "Open their profile and copy the username. Do not type it out: one wrong letter sends the gift to someone else. If the username is hidden, ask them to open it for a moment." },
  { name: "Choose the gift option in the shop", text: "Use the button on this page or open @StarsPaymee_bot in Telegram. In the Premium section pick the option that asks for a username instead of “For me”." },
  { name: "Pick the term", text: "3, 6 or 12 months. The recipient’s country affects neither the term nor the price." },
  { name: "Pay in so‘m", text: "QR code, an Uzcard/Humo transfer or your shop balance keep the price exactly as shown on this page. Click, Payme, Uzum and Paynet add the payment provider’s fee." },
  { name: "Check delivery", text: "Premium usually reaches the recipient’s account within minutes and a badge appears on their profile. If more than 15 minutes pass, message support with the order number." },
];

function EnAnswer() {
  return <p><b>Yes. Telegram sells gifted subscriptions at the global rate, and its official FAQ states they can be sent to and from users in any country. The recipient is never asked for a card or any document — an open @username is all you need.</b> You pay in so‘m: 3 months {sum(P3, "en")}, 6 months {sum(P6, "en")}, 12 months {sum(P12, "en")}. Where the recipient lives does not change those figures.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#username", label: "Only one thing is needed from the recipient" },
          { href: "#narx", label: "The price does not follow the recipient’s country" },
          { href: "#tartib", label: "How to send it" },
          { href: "#telegram-ichida", label: "Gifting from inside Telegram" },
          { href: "#cheklovlar", label: "Five things to know first" },
          { href: "#muammo", label: "If the gift does not arrive" },
        ]}
      />

      <h2 id="username">Only one thing is needed from the recipient</h2>
      <p>The first question people ask before buying Premium for someone abroad is whether they need that person’s card, or a number from that country. Neither. Telegram’s official FAQ describes gifted subscriptions separately: they use the global rate precisely so that they can be sent <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">to and from users in any country</a>.</p>
      <p>Payer and recipient are fully separated. You pay with an Uzbek card in Tashkent, and the subscription lands on an account in Istanbul, Seoul, Moscow or Berlin. The only thing required from the recipient is an open username on their profile.</p>
      <KeyFacts label={"What you need, and what you do not"}>
        <li><b>Needed:</b> an open @username — the one visible on the profile and findable in search.</li>
        <li><b>Not needed:</b> phone number, card, documents, country, or even their consent — a gift can be a surprise.</li>
        <li><b>Careful:</b> copy the username from the profile instead of typing it. A freed-up username in Telegram may already belong to someone else.</li>
      </KeyFacts>
      <p>Copying the username and placing the order is covered step by step <Link href="/blog/telegram-premium-sovga-username-orqali">in a separate article</Link>; the same flow applies to a recipient abroad.</p>

      <h2 id="narx">The price does not follow the recipient’s country</h2>
      <p>Telegram sets in-app subscription prices per country, with store fees, third-party payments and local tax included. A gift is counted differently — at the global rate. Sending a gift to a country where Premium is expensive therefore costs no more than usual.</p>
      <p>With us the arithmetic is simpler still: the price is in so‘m, by term, wherever the recipient happens to be.</p>
      <CompareTable
        headers={["Term", "QR, transfer or balance, UZS", "Click · Payme · Uzum · Paynet, UZS"]}
        rows={priceRows("months", "en")}
      />
      <p>The second column is higher because online buttons add the payment provider’s fee. That fee follows the payment method, not the recipient — the details are <Link href="/blog/telegram-premium-tolovda-ustama">in the article about the markup</Link>.</p>
      <InlineCta text={`Six months of Premium for a friend abroad — ${sum(P6, "en")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="tartib">How to send it</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"If the recipient already has Premium"}>That is a separate case: the gift is not lost, but it does not start right away. What actually happens is covered <Link href="/blog/premium-bor-odamga-premium-sovga">in this article</Link> — read it before sending.</Notice>

      <h2 id="telegram-ichida">Gifting from inside Telegram</h2>
      <p>Telegram has its own gift button, but it comes with a condition. The FAQ entry opens with it: <b>if you are already subscribed to Telegram Premium</b>, a “Gift Premium” button appears on any user’s profile. An account without Premium cannot gift this way.</p>
      <p>The second route is a gift paid in Telegram Stars, where the amounts are fixed. The Bot API documentation states that a gifted subscription must run for 3, 6 or 12 months, costing {GIFT_STARS[3]}, {GIFT_STARS[6]} or {GIFT_STARS[12]} Stars respectively.</p>
      <CompareTable
        headers={["Route", "What it requires", "Cost for 3 months"]}
        rows={[
          ["Through @StarsPaymee_bot", "Just the recipient’s open username", `${sum(P3, "en")}`],
          ["“Gift Premium” on the profile", "Your own Premium plus a foreign payment method", "Telegram’s global rate"],
          ["A gift paid in Telegram Stars", `${GIFT_STARS[3]} Stars`, `${formatStarsPrice(GIFT_STARS[3], "en")} at our Stars rate`],
        ]}
      />
      <p>The third row produces a curious result: buying Stars purely to send a gift costs more than taking Premium from us directly. If you want Stars for their own sake that is another matter, but there is no reason to take the long way round for one gift.</p>

      <h2 id="cheklovlar">Five things to know first</h2>
      <KeyFacts label={"From the official FAQ"}>
        <li><b>A subscription belongs to one account.</b> It cannot be transferred later, so “I will buy it for myself and hand it over” does not work.</li>
        <li><b>Every account needs its own subscription.</b> One subscription does not cover several accounts.</li>
        <li><b>Only 3, 6 or 12 months.</b> There is no one-month gift subscription.</li>
        <li><b>Premium is unavailable in some countries.</b> Telegram points to local law or payment providers. If the recipient is in one of them, ask support first.</li>
        <li><b>Changing the number keeps the subscription.</b> A recipient who moves to a new number abroad keeps Premium on the account.</li>
      </KeyFacts>
      <p>That last point matters for people who relocate: Telegram allows a number change without losing the subscription, so the gift can go to the current profile safely.</p>

      <h2 id="muammo">If the gift does not arrive</h2>
      <CompareTable
        headers={["What happened", "What to do"]}
        rows={[
          ["The username was mistyped", "Stop and message @StarsPaymeeSupport immediately with the order number. Telegram has no mechanism for taking back a delivered gift."],
          ["15 minutes passed, no Premium", "Check the order status in the bot, then contact support. Do not pay a second time."],
          ["Premium is unavailable where the recipient lives", "Ask before sending: this is a Telegram restriction and the shop cannot work around it."],
          ["The recipient changed their username", "Take the new name and place a new order — a gift sent to the old name goes to whoever holds it now."],
        ]}
      />
      <p>In every case write to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with the order number; orders with a recipient abroad are handled the same way.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: FAQ_URL, label: "Telegram: official Premium FAQ", note: "Payments and Availability sections, checked 2026-12-28" },
          { href: BOTAPI_URL, label: "Telegram Bot API: giftPremiumSubscription", note: "term and Stars amounts, 2026-12-28" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I gift Telegram Premium to someone in another country?", answer: "Yes. Telegram sells gifted subscriptions at the global rate, and its FAQ states they can be sent to users in any country. The recipient’s card and documents are never required." },
  { question: "Does the recipient’s country raise the price?", answer: `No. Our price is in so‘m and depends only on the term: 3 months ${uzsText(P3, "en")}, 6 months ${uzsText(P6, "en")}, 12 months ${uzsText(P12, "en")}. The recipient’s location does not affect those figures.` },
  { question: "What do I need from the recipient?", answer: "An open @username, nothing else. No phone number, card details or documents. Copy the username from the profile rather than typing it by hand." },
  { question: "Can I gift Premium without having it myself?", answer: "Through our bot, yes. Telegram’s own “Gift Premium” button, according to the official FAQ, appears for people who are already subscribed to Premium." },
  { question: "Can the subscription be moved to another account later?", answer: "No. Telegram does not support transferring a subscription between accounts, which is why the username is worth checking before you send." },
  { question: "Is there a one-month gift?", answer: "No. A gifted subscription runs for 3, 6 or 12 months only. Telegram sets those terms and the shop cannot change them." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 303,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Kumush lentali sovg\u2018a qutisi qora fonda",
      ru: "\u041f\u043e\u0434\u0430\u0440\u043e\u0447\u043d\u0430\u044f \u043a\u043e\u0440\u043e\u0431\u043a\u0430 \u0441 \u0441\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439 \u043d\u0430 \u0447\u0451\u0440\u043d\u043e\u043c \u0444\u043e\u043d\u0435",
      en: "A gift box with a silver ribbon on a black background",
    },
    credit: { label: "Samantha Hurley / Burst", href: "https://www.shopify.com/stock-photos/photos/black-and-white-gift-box" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  keywords: ["chet elga telegram premium sovga","boshqa davlatdagi odamga premium","telegram premium sovga username orqali","chet eldagi dostga premium olish","telegram premium global narx","подарить telegram premium в другую страну","премиум другу за границей","подарок telegram premium по юзернейму","gift telegram premium to another country","telegram premium gift global rate"],
  locales: {
    uz: {
      title: "Chet eldagi do‘stga Telegram Premium sovg‘a qilish mumkinmi?",
      excerpt: `Oluvchi boshqa davlatda bo‘lsa ham Premium yuborish mumkin: rasmiy qoida, kerakli yagona narsa, narx (6 oy ${uzsText(P6, "uz")}) va beshta cheklov.`,
      metaTitle: { absolute: "Chet eldagi odamga Telegram Premium sovg‘a qilish" },
      metaDescription: `Chet eldagi do‘stga Telegram Premium sovg‘a qilsa bo‘ladimi: faqat @username kerak, narx oluvchining davlatiga bog‘liq emas — 6 oy ${uzsText(P6, "uz")}. Rasmiy cheklovlar ham bor.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Chet eldagi yaqiningizga yuboring",
      ctaBody: "Tugma botni ochadi. Oluvchining username’ini yozib, muddatni tanlasangiz — qolganini do‘kon o‘zi qiladi.",
      faq: faqUz,
    },
    ru: {
      title: "Можно ли подарить Telegram Premium другу в другой стране?",
      excerpt: `Подписку можно отправить и за границу: официальное правило, единственное требование, цена (6 месяцев — ${uzsText(P6, "ru")}) и пять ограничений.`,
      metaTitle: { absolute: "Подарить Telegram Premium человеку в другой стране" },
      metaDescription: `Можно ли подарить Telegram Premium другу за границей: нужен только @username, цена не зависит от страны получателя — 6 месяцев ${uzsText(P6, "ru")}. Плюс официальные ограничения.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Отправьте близкому за границу",
      ctaBody: "Кнопка откроет бота. Укажите username получателя и срок — остальное магазин сделает сам.",
      faq: faqRu,
    },
    en: {
      title: "Can you gift Telegram Premium to someone in another country?",
      excerpt: `A subscription can cross borders: the official rule, the single requirement, the price (six months ${uzsText(P6, "en")}) and five limits worth knowing.`,
      metaTitle: { absolute: "Gift Telegram Premium to someone in another country" },
      metaDescription: `Can you gift Telegram Premium abroad: only an @username is needed and the price does not follow the recipient’s country — six months ${uzsText(P6, "en")}. Plus the official limits.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Send it to someone abroad",
      ctaBody: "The button opens the bot. Enter the recipient’s username and pick a term — the shop handles the rest.",
      faq: faqEn,
    },
  },
};
