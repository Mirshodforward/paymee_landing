import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "android-telegram-premium-olish";

/**
 * Android’da Premium: Google Play to‘lovni o‘tkazmaganda. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 19-si.
 *
 * Niyat: Google Play’da xato xabarini ko‘rgan odam uning ma’nosini topadi va Premium’ni so‘mda oladi.
 * Raqobat yo‘q: iPhone №298 da, @PremiumBot va telegram.org ilovasi №300 da, Uzum Bank №301 da.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): xato xabarlari Google Play yordamining 1267137-sahifasidan (ruscha matn aynan);
 * davlatlar va kartalar 2651410 dan (O‘zbekiston ro‘yxatda yo‘q, virtual kredit karta qabul qilinmaydi); band qilingan
 * pul 6224192 dan; xaridlar tarixi 2850369 dan; obuna 7018481 dan; bitta Google hisobi — bitta obuna Telegram FAQ’dan;
 * Google Pay va Visa/Mastercard kun.uz va spot.uz dan; «store bundled» va «direct» yozuvi Telegram Android’ning ochiq
 * kodidan (SettingsActivity.java); QR yo‘riqnomasi, banklar ro‘yxati va 8 daqiqa do‘konning o‘z oynasidan; telefon
 * raqami va kanal obunasi so‘ralishi botning kodidan.
 */
const ERRORS_RU = "https://support.google.com/googleplay/answer/1267137?hl=ru";
const ERRORS_EN = "https://support.google.com/googleplay/answer/1267137?hl=en";
const CARDS_RU = "https://support.google.com/googleplay/answer/2651410?hl=ru";
const CARDS_EN = "https://support.google.com/googleplay/answer/2651410?hl=en";
const HOLD_RU = "https://support.google.com/googleplay/answer/6224192?hl=ru";
const HOLD_EN = "https://support.google.com/googleplay/answer/6224192?hl=en";
const SUBS_RU = "https://support.google.com/googleplay/answer/7018481?hl=ru";
const SUBS_EN = "https://support.google.com/googleplay/answer/7018481?hl=en";
const TG_FAQ = "https://telegram.org/faq_premium";
const PAY_NEWS = "https://www.spot.uz/ru/2026/10/31/google-pay/";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");

/** Jadval katagi: son bilan «so‘m» ham ikki qatorga bo‘linmasin. */
const cell = (value: number, l: AeoUiLocale) => sum(value, l).replace(" ", "\u00a0");
const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [`${m} ${month}`, cell(p, l), cell(gatewayPriceUzs(p), l)]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "Shu sahifadagi «Premium 3 oy» tugmasini bosing yoki Telegram’da @StarsPaymee_bot’ni oching. Bot birinchi marta telefon raqamingizni ulashishni va kanalga obuna bo‘lishni so‘rashi mumkin. Keyin do‘konda Premium bo‘limini tanlang." },
  { name: "«O‘zim»ni bosing va muddatni tanlang", text: "3, 6 yoki 12 oylik bor. Username’ingiz bo‘lmasa, avval uni Telegram sozlamalarida yarating." },
  { name: "«QR code bilan to‘lash»ni tanlang", text: "Chiqqan kodni «QR’ni saqlash» tugmasi bilan telefonga saqlang. Saqlanmasa, ekran suratini oling." },
  { name: "Kodni to‘lov ilovasida tanlang", text: "Click’da «QR-skaner»ni ochib, pastdagi «Galereya»ni bosing. Uzum Bank’da «Uzum QR»ni ochib, tepadagi galereya belgisini bosing. Saqlangan rasmni tanlang, summani tekshirib tasdiqlang. U jadvaldagidan biroz kam bo‘lsa, xato emas." },
  { name: "Telegram’ga qayting", text: "Do‘kon to‘lovni o‘zi ko‘radi, chek yuborish shart emas, lekin uni Premium kelguncha saqlab turing. Odatda 5 soniyadan 2 daqiqagacha vaqt ketadi." },
];

function UzAnswer() {
  return <p><b>Google Play to‘lovni o‘tkazmasa, Premium’ni Android telefoningizdan so‘mda olsa bo‘ladi: Telegram’dagi StarsPaymee do‘konida (@StarsPaymee_bot) QR orqali 3 oylik {sum(P3, "uz")}, 6 oylik {sum(P6, "uz")}, 12 oylik {sum(P12, "uz")}.</b> Uzcard yoki Humo kartasi yetadi. Buyurtmadan oldin Google Play’dagi obunalaringizni ko‘rib chiqing, shunda bitta Premium uchun ikki marta to‘lab qo‘ymaysiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#xabar", label: "Google Play’dagi xabar nimani bildiradi?" },
          { href: "#karta", label: "Google Play qaysi kartalarni oladi?" },
          { href: "#yechildi", label: "Pul yechilgandek ko‘rinyapti. Kutaymi?" },
          { href: "#obuna", label: "Eski obuna qolib ketmaganmi?" },
          { href: "#qadamlar", label: "Android’dan so‘mda qanday olinadi?" },
          { href: "#narx", label: "Qancha turadi?" },
          { href: "#sayt", label: "Telegram’ni saytdan o‘rnatsam-chi?" },
        ]}
      />
      <h2 id="xabar">Google Play’dagi xabar nimani bildiradi?</h2>
      <p>To‘lov o‘tmasa, Google Play sababini ekranga yozadi. Telefon rus tilida bo‘lsa, xabarlar quyidagicha chiqadi. Ularning har biri <a href={ERRORS_RU} target="_blank" rel="noopener noreferrer">Google’ning yordam sahifasida</a> tushuntirilgan.</p>
      <CompareTable
        headers={["Ekrandagi xabar", "Nima qilasiz"]}
        rows={[
          ["«Недостаточно средств на карте»", "Kartada pul yetmayapti. Balansni to‘ldirib, qayta urinib ko‘ring."],
          ["«Срок действия карты истек»", "Kartaning muddati tugagan. Google Play’ga yangi kartani qo‘shing."],
          ["«Используйте другой способ оплаты»", "Bu karta bilan to‘lov o‘tmaydi. Boshqa karta qo‘shing yoki sababini bankingizdan so‘rang."],
          ["«Обновите данные этой банковской карты или используйте другую»", "Karta ma’lumoti yoki manzil eskirgan. Ularni payments.google.com’da yangilang."],
          ["«Платеж отклонен из-за проблемы в вашем аккаунте»", "To‘lov Google’ga shubhali ko‘ringan yoki sizdan qo‘shimcha ma’lumot so‘ralyapti. payments.google.com’ga kirib, so‘ralganini tasdiqlang."],
        ]}
      />

      <h2 id="karta">Google Play qaysi kartalarni oladi?</h2>
      <p>Google <a href={CARDS_RU} target="_blank" rel="noopener noreferrer">davlatlar bo‘yicha ro‘yxat</a> tuzgan, O‘zbekiston unda yo‘q. Ro‘yxatga kirmagan davlatlar uchun to‘rt xil karta yozilgan: Visa, Mastercard, American Express va Discover. Uzcard va Humo tilga olinmagan. Virtual kredit kartalar qabul qilinmaydi.</p>
      <Notice label={"Google Pay bilan adashtirmang"}>Google Pay O‘zbekistonda <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">2026-yil 27-oktabrda ochildi</a> va mahalliy banklarning Visa va Mastercard kartalari bilan ishlay boshladi. U asosan oddiy do‘konlardagi terminalda telefon bilan to‘lash uchun. Telefoningizda Google Pay ishlayotgani Google Play’da Uzcard yoki Humo o‘tadi degani emas.</Notice>

      <h2 id="yechildi">Pul yechilgandek ko‘rinyapti. Kutaymi?</h2>
      <p>Google xariddan oldin kartani tekshirish uchun bankka so‘rov yuboradi. Bank ilovasida bu so‘rov yechilgan puldek ko‘rinishi mumkin. <a href={HOLD_RU} target="_blank" rel="noopener noreferrer">Google’ning yozishicha</a>, u uchun pul olinmaydi va yozuv keyin o‘zi yo‘qoladi, ba’zan 14 ish kunigacha turadi. Undan ham oshsa, bankingizga murojaat qiling.</p>
      <p>Xarid o‘tgan-o‘tmaganini Google Play’ning o‘zidan bilasiz. Profil suratingizni bosing, «Платежи и подписки» (Payments & subscriptions) → «Бюджет и история заказов» (Budget & history) bo‘limiga kiring. Premium u yerda ko‘rinmasa, shu Google hisobidan xarid qilinmagan.</p>

      <h2 id="obuna">Eski obuna qolib ketmaganmi?</h2>
      <p>Google Play’da profil suratingizni bosib, «Платежи и подписки» → «Подписки» (Subscriptions) bo‘limini oching. Ro‘yxatda Telegram Premium faol tursa, sizda Premium bor. Ilovani telefondan o‘chirish <a href={SUBS_RU} target="_blank" rel="noopener noreferrer">obunani to‘xtatmaydi</a>, uni shu bo‘limda o‘zingiz bekor qilasiz. Bekor qilsangiz ham, Premium to‘langan muddat oxirigacha ishlaydi. Shu davrda do‘konimiz yangi buyurtma olmaydi.</p>
      <p>Telegram’da ikkita akkauntingiz bormi? Bitta Google hisobida bir vaqtda faqat <a href={TG_FAQ} target="_blank" rel="noopener noreferrer">bitta Premium obunasi</a> bo‘lishi mumkin, shuning uchun ikkinchi akkauntga to‘lov o‘tmasligi mumkin. Bizda bunday cheklov yo‘q: har bir @username’ga alohida buyurtma berasiz.</p>

      <h2 id="qadamlar">Android’dan so‘mda qanday olinadi?</h2>
      <p>Bitta telefon yetadi: kodni saqlaysiz va to‘lov ilovasida galereyadan tanlaysiz.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Boshqa bankdan to‘lasangiz, kod ostidagi «Qaysi bank ilovasidan to‘laysiz?» qatoridan bankingizni tanlab, «Qo‘llanma»ni bosing. Alif, Anorbank, SQB, Xazna, Ipak Yo‘li, OFB va Unired uchun rasmli yo‘riqnoma bor. Humo kartangizni Click, Uzum Bank yoki Alif’ga qo‘shib to‘laysiz, HUMO PAY ilovasi bu kodni hozircha o‘qimaydi.</p>
      <p>Kod 8 daqiqa ishlaydi. Vaqt tugagan, siz esa hali to‘lamagan bo‘lsangiz, eski kod bilan to‘lamang, yangi buyurtma bering. Buyurtma uchun parol ham, kod ham kerak emas. Kimdir Google hisobingiz paroli yoki Telegram’ga kirish kodini so‘rasa, bu firibgar.</p>
      <InlineCta text={`3 oylik Premium QR orqali ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />
      <p><b>Bizda to‘ladingiz, Premium kelmadimi?</b> Qayta to‘lamang. Do‘kondagi «Buyurtmalar» bo‘limida holatini ko‘ring. 15 daqiqada ham kelmasa, chek rasmini va buyurtma raqamini <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring. Operatorlar har kuni 08:00 dan 24:00 gacha ishlaydi.</p>

      <h2 id="narx">Qancha turadi?</h2>
      <CompareTable headers={["Muddat", "QR orqali", "Click, Payme, Uzum Bank yoki Paynet tugmasi"]} rows={priceRows("oy", "uz")} />
      <p>Tugma orqali to‘lansa, narxga 12% qo‘shiladi. QR kodni o‘sha Click yoki Uzum Bank ilovasida skanerlasangiz, ustama bo‘lmaydi. To‘lov bir martalik: muddat tugagach, Premium o‘chadi, kartangizdan pul yechilmaydi. Qaysi muddat foydaliroq ekanini <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">3 va 6 oylik taqqosidan</Link> ko‘ring.</p>

      <h2 id="sayt">Telegram’ni saytdan o‘rnatsam-chi?</h2>
      <p>Google Play’dan o‘rnatilgan Telegram’da rasmiy @PremiumBot ishlamaydi, telegram.org’dan yuklangan ilovada ishlaydi. Sizda qaysi biri turganini Telegram sozlamalarining eng pastidagi versiya yozuvi ko‘rsatadi. Unda «store bundled» bo‘lsa, ilova Google Play’dan, «direct» bo‘lsa, telegram.org’dan.</p>
      <p>Lekin rasmiy bot Uzcard va Humo’ni olmaydi. Visa yoki Mastercard’ingiz bo‘lsa, bu yo‘l haqida <Link href="/blog/premiumbot-ishlamayapti">PremiumBot maqolasida</Link> o‘qing.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: ERRORS_RU, label: "Google Play: to‘lov xatolari va yechimlari", note: "rus tilida" },
          { href: CARDS_RU, label: "Google Play: davlatlar bo‘yicha to‘lov usullari", note: "rus tilida" },
          { href: HOLD_RU, label: "Google Play: band qilingan pul haqida", note: "rus tilida" },
          { href: TG_FAQ, label: "Telegram Premium: savol-javoblar", note: "ingliz tilida" },
          { href: PAY_NEWS, label: "Spot: O‘zbekistonda Google Pay", note: "rus tilida, 2026-yil 31-oktabr" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Samsung, Xiaomi yoki Honor’da farqi bormi?", answer: "Yo‘q. Premium telefonga emas, Telegram akkauntiga ulanadi, qadamlar ham bir xil." },
  { question: "Telefonimda Google Play yo‘q. Olsam bo‘ladimi?", answer: "Ha. Buyurtma Telegram ichidagi bot orqali beriladi, Google Play kerak emas." },
  { question: "Telefonni almashtirsam, Premium yo‘qoladimi?", answer: "Yo‘q. Yangi telefonda o‘sha akkauntga kirsangiz, Premium ham ishlaydi." },
  { question: "Keyingi oy pul yechiladimi?", answer: "Bizdan olsangiz, yo‘q. Google Play obunasi esa bekor qilmaguningizcha uzayadi." },
  { question: "Do‘konda 1 oylik Premium bormi?", answer: "Hozircha yo‘q, eng qisqa muddat 3 oy." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "Нажмите на этой странице кнопку «Premium 3 мес.» или откройте @StarsPaymee_bot в Telegram. При первом входе бот может попросить поделиться номером телефона и подписаться на канал. Затем выберите в магазине раздел Premium." },
  { name: "Нажмите «Себе» и выберите срок", text: "Есть 3, 6 и 12 месяцев. Если username у вас нет, сначала создайте его в настройках Telegram." },
  { name: "Выберите «Оплата по QR-коду»", text: "Сохраните код на телефон кнопкой «Сохранить QR». Если не сохраняется, сделайте снимок экрана." },
  { name: "Откройте код в платёжном приложении", text: "В Click откройте «QR-сканер» и нажмите «Галерея» внизу. В Uzum Bank откройте «Uzum QR» и нажмите значок галереи вверху. Выберите сохранённую картинку, проверьте сумму и подтвердите платёж. Она может быть чуть меньше, чем в таблице, это не ошибка." },
  { name: "Вернитесь в Telegram", text: "Магазин сам увидит платёж. Чек отправлять не нужно, но не удаляйте его, пока Premium не придёт. Обычно это занимает от 5 секунд до 2 минут." },
];

function RuAnswer() {
  return <p><b>Если платёж в Google Play не проходит, Premium на Android можно купить за сумы: в Telegram-магазине StarsPaymee (@StarsPaymee_bot) по QR 3 месяца стоят {sum(P3, "ru")}, 6 месяцев — {sum(P6, "ru")}, 12 месяцев — {sum(P12, "ru")}.</b> Подойдёт карта Uzcard или Humo. Перед заказом проверьте подписки в Google Play, чтобы не заплатить за один Premium дважды.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#xabar", label: "Что значит сообщение в Google Play?" },
          { href: "#karta", label: "Какие карты принимает Google Play?" },
          { href: "#yechildi", label: "Деньги как будто списались. Ждать?" },
          { href: "#obuna", label: "Не осталась ли старая подписка?" },
          { href: "#qadamlar", label: "Как купить Premium на Android за сумы?" },
          { href: "#narx", label: "Сколько это стоит?" },
          { href: "#sayt", label: "А если поставить Telegram с сайта?" },
        ]}
      />
      <h2 id="xabar">Что значит сообщение в Google Play?</h2>
      <p>Если платёж не прошёл, Google Play пишет причину на экране. Каждое сообщение разобрано <a href={ERRORS_RU} target="_blank" rel="noopener noreferrer">в справке Google</a>, а здесь коротко о том, что делать.</p>
      <CompareTable
        headers={["Сообщение на экране", "Что сделать"]}
        rows={[
          ["«Недостаточно средств на карте»", "На карте не хватает денег. Пополните её и попробуйте ещё раз."],
          ["«Срок действия карты истек»", "Карта просрочена. Добавьте в Google Play новую."],
          ["«Используйте другой способ оплаты»", "С этой карты заплатить не получится. Добавьте другую или спросите причину у банка."],
          ["«Обновите данные этой банковской карты или используйте другую»", "Устарели данные карты или адрес. Обновите их на payments.google.com."],
          ["«Платеж отклонен из-за проблемы в вашем аккаунте»", "Платёж показался Google подозрительным, или от вас нужны дополнительные данные. Зайдите на payments.google.com и подтвердите то, что просят."],
        ]}
      />

      <h2 id="karta">Какие карты принимает Google Play?</h2>
      <p>У Google есть <a href={CARDS_RU} target="_blank" rel="noopener noreferrer">список способов оплаты по странам</a>, Узбекистана в нём нет. Для стран вне списка указаны четыре вида карт: Visa, Mastercard, American Express и Discover. Uzcard и Humo не упомянуты. Виртуальные кредитные карты не принимаются.</p>
      <Notice label={"Не путайте с Google Pay"}>Google Pay <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">открылся в Узбекистане 27 октября 2026 года</a> и заработал с картами Visa и Mastercard местных банков. Он нужен прежде всего, чтобы платить телефоном на терминале в обычном магазине. Если Google Pay у вас работает, это ещё не значит, что Google Play примет Uzcard или Humo.</Notice>

      <h2 id="yechildi">Деньги как будто списались. Ждать?</h2>
      <p>Перед покупкой Google отправляет в банк запрос, чтобы проверить карту. В приложении банка он может выглядеть как списание. <a href={HOLD_RU} target="_blank" rel="noopener noreferrer">Google пишет</a>, что за такой запрос вы не платите и запись потом исчезает сама, иногда она видна до 14 рабочих дней. Если дольше, обратитесь в банк.</p>
      <p>Прошла ли покупка, видно в самом Google Play. Нажмите на фото профиля, затем «Платежи и подписки» → «Бюджет и история заказов». Если Premium там нет, с этого аккаунта Google его не покупали.</p>

      <h2 id="obuna">Не осталась ли старая подписка?</h2>
      <p>В Google Play нажмите на фото профиля, затем «Платежи и подписки» → «Подписки». Если подписка Telegram Premium там активна, Premium у вас уже есть. Удаление приложения <a href={SUBS_RU} target="_blank" rel="noopener noreferrer">подписку не отменяет</a>, это нужно сделать в этом разделе вручную. После отмены Premium работает до конца оплаченного срока. Всё это время наш магазин новый заказ не примет.</p>
      <p>У вас два аккаунта в Telegram? На одном аккаунте Google может быть только <a href={TG_FAQ} target="_blank" rel="noopener noreferrer">одна подписка Premium</a>, поэтому платёж за второй может не пройти. У нас такого ограничения нет: на каждый @username оформляется отдельный заказ.</p>

      <h2 id="qadamlar">Как купить Premium на Android за сумы?</h2>
      <p>Хватит одного телефона: сохраняете код и выбираете его из галереи в платёжном приложении.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Платите из другого банка? Под кодом есть строка «Через какой банк будете платить?»: выберите свой банк и нажмите «Инструкция». Пошаговые картинки есть для Alif, Anorbank, SQB, Xazna, Ipak Yo‘li, OFB и Unired. Карту Humo добавьте в Click, Uzum Bank или Alif: приложение HUMO PAY этот код пока не читает.</p>
      <p>Код действует 8 минут. Если время вышло, а вы ещё не заплатили, не платите по старому коду, оформите новый заказ. Для заказа не нужны ни пароль, ни код. Тот, кто просит пароль от Google или код входа в Telegram, — мошенник.</p>
      <InlineCta text={`Premium на 3 месяца по QR: ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />
      <p><b>Заплатили у нас, а Premium не пришёл?</b> Не платите второй раз. Проверьте статус в разделе «Заказы» в магазине. Если Premium нет и через 15 минут, отправьте чек и номер заказа в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Операторы работают каждый день с 08:00 до 24:00 по ташкентскому времени.</p>

      <h2 id="narx">Сколько это стоит?</h2>
      <CompareTable headers={["Срок", "По QR", "Кнопкой Click, Payme, Uzum Bank или Paynet"]} rows={priceRows("мес.", "ru")} />
      <p>При оплате кнопкой к цене добавляется 12%. Если отсканировать QR-код в том же приложении Click или Uzum Bank, доплаты не будет. Платёж разовый: когда срок закончится, Premium отключится, а деньги с карты не спишутся. Какой срок выгоднее, смотрите в <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">сравнении 3 и 6 месяцев</Link>.</p>

      <h2 id="sayt">А если поставить Telegram с сайта?</h2>
      <p>В Telegram из Google Play официальный @PremiumBot не работает, а в приложении с telegram.org работает. Какое стоит у вас, видно в самом низу настроек Telegram, в строке с версией. Если там есть слова «store bundled», приложение из Google Play, если «direct» — с telegram.org.</p>
      <p>Но карты Uzcard и Humo официальный бот не принимает. Если у вас Visa или Mastercard, прочитайте об этом способе в <Link href="/blog/premiumbot-ishlamayapti">статье о PremiumBot</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: ERRORS_RU, label: "Google Play: ошибки при оплате и их решение" },
          { href: CARDS_RU, label: "Google Play: способы оплаты по странам" },
          { href: HOLD_RU, label: "Google Play: авторизация списаний" },
          { href: TG_FAQ, label: "Telegram Premium: вопросы и ответы", note: "на английском" },
          { href: PAY_NEWS, label: "Spot: Google Pay в Узбекистане", note: "31 октября 2026 года" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Есть ли разница для Samsung, Xiaomi или Honor?", answer: "Нет. Premium подключается не к телефону, а к аккаунту Telegram, и шаги везде одинаковые." },
  { question: "На телефоне нет Google Play. Можно купить?", answer: "Да. Заказ оформляется в боте внутри Telegram, Google Play для этого не нужен." },
  { question: "Пропадёт ли Premium, если сменить телефон?", answer: "Нет. Войдите на новом телефоне в тот же аккаунт, и Premium будет работать." },
  { question: "Спишутся ли деньги в следующем месяце?", answer: "При покупке у нас — нет. Подписка Google Play продлевается, пока вы её не отмените." },
  { question: "Есть ли в магазине Premium на 1 месяц?", answer: "Пока нет, самый короткий срок — 3 месяца." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "Tap the “Premium 3 months” button on this page or open @StarsPaymee_bot in Telegram. The first time, the bot may ask you to share your phone number and join the channel. Then choose the Premium section in the store." },
  { name: "Tap “Me” and choose a plan", text: "There are 3, 6 and 12 month plans. If you do not have a username, create one in Telegram settings first." },
  { name: "Choose “Pay by QR code”", text: "Save the code to your phone with “Save QR”. If it does not save, take a screenshot." },
  { name: "Open the code in your payment app", text: "In Click, open the QR scanner and tap the gallery button at the bottom. In Uzum Bank, open “Uzum QR” and tap the gallery icon at the top. Pick the saved picture, check the amount and confirm. It may be slightly lower than in the table, and that is not a mistake." },
  { name: "Return to Telegram", text: "The store detects the payment on its own. You do not need to send the receipt, but keep it until Premium arrives. That usually takes 5 seconds to 2 minutes." },
];

function EnAnswer() {
  return <p><b>If Google Play will not take your payment in Uzbekistan, you can buy Premium on your Android phone in som: in the StarsPaymee store on Telegram (@StarsPaymee_bot), 3 months costs {sum(P3, "en")} by QR, 6 months {sum(P6, "en")} and 12 months {sum(P12, "en")}.</b> An Uzcard or Humo card is enough. Check your Google Play subscriptions before you order, so you do not pay twice for the same Premium.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#xabar", label: "What does the Google Play message mean?" },
          { href: "#karta", label: "Which cards does Google Play accept?" },
          { href: "#yechildi", label: "It looks like I was charged. Should I wait?" },
          { href: "#obuna", label: "Is an old subscription still running?" },
          { href: "#qadamlar", label: "How do I buy Premium on Android in som?" },
          { href: "#narx", label: "How much does it cost?" },
          { href: "#sayt", label: "What if I install Telegram from its website?" },
        ]}
      />
      <h2 id="xabar">What does the Google Play message mean?</h2>
      <p>When a payment fails, Google Play shows the reason on the screen. <a href={ERRORS_EN} target="_blank" rel="noopener noreferrer">Google’s help page</a> explains each message. The wording depends on your phone’s language, so match it by meaning.</p>
      <CompareTable
        headers={["What the message says", "What to do"]}
        rows={[
          ["Insufficient funds", "There is not enough money on the card. Top it up and try again."],
          ["The card has expired", "Add a new card to Google Play."],
          ["Use a different payment method", "This card will not work. Add another one or ask your bank for the reason."],
          ["Correct the card information or use a different card", "The card details or address are out of date. Update them at payments.google.com."],
          ["Payment declined because of an issue with your account", "Google found the payment suspicious or needs more information from you. Go to payments.google.com and confirm what it asks for."],
        ]}
      />

      <h2 id="karta">Which cards does Google Play accept?</h2>
      <p>Google keeps <a href={CARDS_EN} target="_blank" rel="noopener noreferrer">a list of payment methods by country</a>, and Uzbekistan is not on it. For countries that are not listed, it names four kinds of card: Visa, Mastercard, American Express and Discover. It does not mention Uzcard or Humo. Virtual credit cards are not accepted.</p>
      <Notice label={"Google Pay is something else"}>Google Pay <a href={PAY_NEWS} target="_blank" rel="noopener noreferrer">opened in Uzbekistan on 27 October 2026</a> for Visa and Mastercard cards from local banks. It is mainly for paying with your phone at a shop terminal. Having Google Pay on your phone does not mean Google Play will take an Uzcard or Humo.</Notice>

      <h2 id="yechildi">It looks like I was charged. Should I wait?</h2>
      <p>Before a purchase, Google sends your bank a request to check the card. In your bank app it can look like a charge. <a href={HOLD_EN} target="_blank" rel="noopener noreferrer">Google says</a> you do not pay for these requests and they disappear on their own, although some stay visible for up to 14 business days. If one stays longer, contact your bank.</p>
      <p>Google Play itself shows whether the purchase went through. Tap your profile picture, then Payments & subscriptions → Budget & history. If Premium is not there, it was not bought with this Google account.</p>

      <h2 id="obuna">Is an old subscription still running?</h2>
      <p>In Google Play, tap your profile picture, then Payments & subscriptions → Subscriptions. If Telegram Premium is active there, you already have it. Deleting the app <a href={SUBS_EN} target="_blank" rel="noopener noreferrer">does not cancel the subscription</a>. You have to cancel it there yourself. Premium then works until the paid period ends, and our store will not take a new order during that time.</p>
      <p>Do you have two Telegram accounts? One Google account can have only <a href={TG_FAQ} target="_blank" rel="noopener noreferrer">one Premium subscription</a> at a time, so the payment for the second may fail. Our store has no such limit: you place a separate order for each @username.</p>

      <h2 id="qadamlar">How do I buy Premium on Android in som?</h2>
      <p>One phone is enough. You save the code and pick it from the gallery in your payment app.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>If you pay from another bank, look for “Which bank app will you pay with?” under the code, choose your bank and tap “Guide”. There are picture guides for Alif, Anorbank, SQB, Xazna, Ipak Yo‘li, OFB and Unired. Add a Humo card to Click, Uzum Bank or Alif, because the HUMO PAY app cannot read this code yet.</p>
      <p>The code works for 8 minutes. If the time runs out before you have paid, do not pay with the old code. Place a new order. The order needs no password and no code. Anyone who asks for your Google password or your Telegram login code is a scammer.</p>
      <InlineCta text={`3 months of Premium by QR: ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />
      <p><b>Paid in our store but Premium has not arrived?</b> Do not pay again. Check the status under “Orders” in the store. If Premium has still not arrived after 15 minutes, send the receipt and order number to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Operators work every day from 08:00 to 24:00, Tashkent time.</p>

      <h2 id="narx">How much does it cost?</h2>
      <CompareTable headers={["Plan", "By QR", "Click, Payme, Uzum Bank or Paynet button"]} rows={priceRows("months", "en")} />
      <p>The buttons add 12% to the price. If you scan the QR code in the same Click or Uzum Bank app instead, there is no extra fee. It is a one-time payment: when the time runs out, Premium turns off and nothing is charged to your card. To pick a plan, see how <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">3 and 6 months compare</Link>.</p>

      <h2 id="sayt">What if I install Telegram from its website?</h2>
      <p>The official @PremiumBot does not work in Telegram from Google Play, but it does in the app from telegram.org. To see which one you have, scroll to the bottom of Telegram settings and read the version line. “store bundled” means Google Play, and “direct” means telegram.org.</p>
      <p>The official bot does not take Uzcard or Humo, though. If you have a Visa or Mastercard, our <Link href="/blog/premiumbot-ishlamayapti">PremiumBot article</Link> covers that route.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: ERRORS_EN, label: "Google Play: fix payment issues" },
          { href: CARDS_EN, label: "Google Play: payment methods by country" },
          { href: HOLD_EN, label: "Google Play: authorizations and charges" },
          { href: TG_FAQ, label: "Telegram Premium FAQ" },
          { href: PAY_NEWS, label: "Spot: Google Pay in Uzbekistan", note: "in Russian, 31 October 2026" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Is it different on Samsung, Xiaomi or Honor?", answer: "No. Premium attaches to your Telegram account, not to the phone, and the steps are the same." },
  { question: "My phone has no Google Play. Can I still buy it?", answer: "Yes. You order through a bot inside Telegram, so you do not need Google Play." },
  { question: "Will I lose Premium if I change phones?", answer: "No. Sign in to the same account on the new phone and Premium works there." },
  { question: "Will I be charged next month?", answer: "Not if you buy from us. A Google Play subscription renews until you cancel it." },
  { question: "Is there a 1-month plan in the store?", answer: "Not at the moment. The shortest plan is 3 months." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 299,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Qora fonda qo‘lda ushlab turilgan Android telefon, ekrani oq",
      ru: "Android-телефон с белым экраном в руке на чёрном фоне",
      en: "An Android phone with a white screen held against a black background",
    },
    credit: { label: "Avelino Calvar Martinez / Burst", href: "https://www.shopify.com/stock-photos/photos/hand-holds-out-phone-against-black-background" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["android telegram premium olish","google play premium tolov otmadi","google play telegram premium","samsungda telegram premium olish","google play uzcard humo","android premium uzcard","купить telegram premium на андроид","оплатить премиум без google play","не проходит оплата telegram premium на android","google play отклоняет карту узбекистан","telegram premium android uzbekistan","google play payment declined telegram premium"],
  locales: {
    uz: {
      title: `Android’da Telegram Premium: Google Play’siz ${sum(P3, "uz")}dan`,
      excerpt: "Google Play xabarlarining ma’nosi, band qilingan pul, faol obunani tekshirish va Android’dan Premium’ni so‘mda olish qadamlari.",
      metaTitle: { absolute: `Android’da Telegram Premium: Google Play’siz ${uzsText(P3, "uz")}dan` },
      metaDescription: `Google Play to‘lovni o‘tkazmayaptimi? Xabar ma’nosi, band qilingan pul va Android’dan Telegram Premium’ni so‘mda olish: QR orqali 3 oylik ${uzsText(P3, "uz")}.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Android uchun muddatni tanlang",
      ctaBody: "Tugma botni ochadi, 3, 6 yoki 12 oylikni do‘konning o‘zida tanlaysiz.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium на Android без Google Play: от ${sum(P3, "ru")}`,
      excerpt: "Что значат сообщения Google Play, почему деньги «зависли», где проверить подписку и как купить Premium на Android за сумы.",
      metaTitle: { absolute: `Telegram Premium на Android без Google Play: от ${uzsText(P3, "ru")}` },
      metaDescription: `Платёж в Google Play не проходит? Что значит сообщение, куда делись деньги и как купить Telegram Premium на Android за сумы: 3 месяца за ${uzsText(P3, "ru")} по QR.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Выберите срок для Android",
      ctaBody: "Кнопка откроет бота, а срок 3, 6 или 12 месяцев вы выберете в самом магазине.",
      faq: faqRu,
    },
    en: {
      title: `Telegram Premium on Android from ${sum(P3, "en")}, no Google Play`,
      excerpt: "What Google Play payment messages mean, why it looks as if you were charged, where to check subscriptions and how to buy Premium in som.",
      metaTitle: { absolute: `Telegram Premium on Android from ${uzsText(P3, "en")}, no Google Play` },
      metaDescription: `Google Play payment failing in Uzbekistan? What the message means, where the money went, and how to buy Telegram Premium in som: 3 months for ${uzsText(P3, "en")}.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Choose a plan for your Android phone",
      ctaBody: "The button opens the bot. You choose 3, 6 or 12 months in the store itself.",
      faq: faqEn,
    },
  },
};
