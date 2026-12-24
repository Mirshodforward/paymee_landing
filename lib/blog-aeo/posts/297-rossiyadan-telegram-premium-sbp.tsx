import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "rossiyadan-telegram-premium-sbp";

/**
 * Rossiyadan Premium: СБП orqali rublda. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 17-si.
 *
 * Niyat: Rossiyada turgan odam (ko‘pincha +998 raqamli) Premium’ni rublda qanday oladi va qancha to‘laydi.
 * №68 СБП tizimining o‘zini tushuntiradi (biznes uchun), bu yerda faqat xaridor tomoni.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): СБП ustamasi 3% va 1 ₽ = 150 so‘m do‘konning ochiq /api/payment-methods
 * manzilidan, rublga 2 kasrgacha yuqoriga yaxlitlanadi (server kodi); to‘lash vaqti 30 daqiqa; Click va Payme chet el
 * internetidan ochilmasligi, Uzum, Paynet, karta o‘tkazmasi va СБП ochilishi do‘konning o‘z oynasidan; rasmiy
 * bot narxi raqam davlatiga bog‘liqligi va o‘zi uzayishi t-j.ru dan (2026-10-29); bank ilovalari VPN haqida
 * ogohlantirishi msk1.ru dan (2026-04-15); Telegram 2026-02-10 dan sekinlashtirilgani
 * bitrix24.ru jurnalidan; СБП va unga ulangan banklar ro‘yxati Rossiya Markaziy banki sahifasidan.
 *
 * KURS O‘ZGARSA: `UZS_PER_RUB` (kerak bo‘lsa `SBP_PERCENT`) va `RATE_DATE`ni yangilang, hamma summa o‘zi hisoblanadi.
 * Rasmiy botdagi sovg‘a narxi oktabrda biznikidan biroz past edi, shuning uchun matnda «eng arzon» deyilmaydi.
 */
const UZS_PER_RUB = 150;
const SBP_PERCENT = 3;
const RATE_DATE = { uz: "2026-yil 25-dekabr", ru: "25 декабря 2026 года", en: "25 December 2026" };

const TJ = "https://t-j.ru/how-to-pay-for-tg-ru/";
const VPN_NEWS = "https://msk1.ru/text/world/2026/04/15/76366248/";
const SLOWDOWN = "https://www.bitrix24.ru/journal/blokirovka-telegram/";
const CBR = "https://www.cbr.ru/PSystem/sfp/";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);

/** So‘mdagi narx СБП bilan: 3% ustama. */
const withFee = (uzs: number) => Math.round((uzs * (100 + SBP_PERCENT)) / 100);
/** Do‘kon kabi: tiyingacha yuqoriga yaxlitlanadi. */
const toRub = (uzs: number) => Math.ceil(Number(((withFee(uzs) / UZS_PER_RUB) * 100).toFixed(4))) / 100;

const group = (digits: string, sep: string) => digits.replace(/\B(?=(\d{3})+$)/g, sep);
/** «1 097,98 ₽» (inglizchada «1,097.98 ₽»). `nb` — sahifada raqam bo‘linmasin. */
function rubText(value: number, l: AeoUiLocale, digits = 2, nb = false) {
  const [a, b] = value.toFixed(digits).split(".");
  const space = nb ? "\u00a0" : " ";
  const whole = group(a, l === "en" ? "," : space);
  return whole + (b ? (l === "en" ? "." : ",") + b : "") + space + "₽";
}
const rub = (uzs: number, l: AeoUiLocale) => rubText(toRub(uzs), l, 2, true);
const rubMonth = (uzs: number, months: number, l: AeoUiLocale) => rubText(toRub(uzs) / months, l, 0, true);
/** Sarlavhadagi «1 098 ₽dan». */
const FROM = Math.ceil(toRub(P3));

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");

const priceRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [`${m} ${month}`, rub(p, l), rubMonth(p, m, l)]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "Telegram’da @StarsPaymee_bot’ga kiring, do‘konni ochib, Premium bo‘limini tanlang." },
  { name: "Username va muddatni kiriting", text: "O‘zingizga olsangiz, «O‘zim»ni bosing, boshqa odamga olsangiz, uning @username’ini yozing. Keyin 3, 6 yoki 12 oyni belgilang." },
  { name: "«СБП»ni tanlang", text: "To‘lov usullari ro‘yxatida «СБП»ni bosing. Summa rublda ko‘rinadi." },
  { name: "Bank ilovangizda tasdiqlang", text: "To‘lov sahifasidan bank ilovangizga o‘ting, summa to‘g‘riligini tekshiring va to‘lovni tasdiqlang. Karta raqamini yozmaysiz." },
  { name: "Telegram’ga qayting", text: "Do‘kon to‘lovni o‘zi aniqlaydi, chek yuborish shart emas. Premium odatda 5 soniyadan 2 daqiqagacha bo‘lgan vaqtda keladi." },
];

function UzAnswer() {
  return <p><b>Rossiyada turib StarsPaymee do‘konidan Premium’ni rublda, СБП (SBP) orqali olsa bo‘ladi: 3 oylik {rub(P3, "uz")}, 6 oylik {rub(P6, "uz")}, 12 oylik {rub(P12, "uz")}.</b> Do‘konga @username’ni yozasiz va to‘lovni bank ilovangizda tasdiqlaysiz. Akkauntingiz +998 raqamda bo‘lsa ham farqi yo‘q. Summalar do‘konning {RATE_DATE.uz}dagi kursi bo‘yicha hisoblangan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#narx", label: "Rublda qancha turadi?" },
          { href: "#qadamlar", label: "СБП bilan qanday to‘lanadi?" },
          { href: "#usullar", label: "Rossiyadan yana qanday to‘lasa bo‘ladi?" },
          { href: "#raqam", label: "Raqamim O‘zbekistonniki. Olsam bo‘ladimi?" },
          { href: "#sovga", label: "O‘zbekistondagi yaqinimga sovg‘a qilsam-chi?" },
          { href: "#muammo", label: "To‘lov o‘tmasa nima qilaman?" },
          { href: "#xavfsizlik", label: "Firibgarga aldanmaslik uchun" },
        ]}
      />
      <h2 id="narx">Rublda qancha turadi?</h2>
      <CompareTable headers={["Muddat", "СБП orqali jami", "Oyiga"]} rows={priceRows("oy", "uz")} />
      <p>Do‘kondagi narxlar so‘mda. СБП orqali to‘lasangiz, do‘kon {SBP_PERCENT}% qo‘shadi va summani o‘z kursi bo‘yicha rublga aylantiradi. {RATE_DATE.uz}da 1 ₽ {UZS_PER_RUB} so‘m deb hisoblangan. 3 oylik uchun hisob shunday: {sum(P3, "uz")} ustiga {SBP_PERCENT}% qo‘shilsa, {sum(withFee(P3), "uz")} bo‘ladi, uni {UZS_PER_RUB} ga bo‘lsangiz, {rub(P3, "uz")} chiqadi.</p>
      <p>Kurs o‘zgarsa, rubldagi summa ham o‘zgaradi. To‘lashdan oldin ekrandagi raqamga qarang. Muddatni tanlay olmasangiz, <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">3 va 6 oylikning farqi</Link> alohida hisoblangan.</p>

      <h2 id="qadamlar">СБП bilan qanday to‘lanadi?</h2>
      <p>СБП — <a href={CBR} target="_blank" rel="noopener noreferrer">Rossiya Markaziy bankining tezkor to‘lov tizimi</a>. Unga ulangan bank ilovangiz bo‘lsa yetadi. To‘lashga 30 daqiqa beriladi.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"VPN yoqiq bo‘lsa"}>Telegram Rossiyada <a href={SLOWDOWN} target="_blank" rel="noopener noreferrer">sekinlashtirilgan</a>, shuning uchun uni VPN bilan ochgan bo‘lishingiz mumkin. Bank ilovalari esa <a href={VPN_NEWS} target="_blank" rel="noopener noreferrer">VPN’ni o‘chirishni so‘rashi mumkin</a>. To‘lov sahifasi ochilgach, VPN’ni o‘chiring va to‘lovni bank ilovasida tasdiqlang. Telegram VPN’siz ochilmasa, keyin uni qayta yoqing.</Notice>
      <InlineCta text={`3 oylik Premium СБП orqali ${rub(P3, "uz")}. Tugmada so‘mdagi narx yozilgan.`} product={{ kind: "premium", months: 3 }} />

      <h2 id="usullar">Rossiyadan yana qanday to‘lasa bo‘ladi?</h2>
      <CompareTable
        headers={["Sizda nima bor", "Do‘konda qaysi usul", "3 oylik"]}
        rows={[
          ["Rossiya bankining ilovasi", "СБП", rub(P3, "uz")],
          ["Uzcard yoki Humo kartasi", "Karta o‘tkazmasi", sum(P3, "uz")],
          ["Uzum yoki Paynet ilovasi", "Uzum yoki Paynet", sum(gatewayPriceUzs(P3), "uz")],
        ]}
      />
      <p>Karta o‘tkazmasida ustama yo‘q, Uzum va Paynet’da esa 12%. Avval O‘zbekistondagi bank ilovangiz Rossiyada ham ochilishini tekshiring: ochilsa, karta o‘tkazmasi arzonroq tushadi. Do‘konda Click va Payme faqat O‘zbekiston internetidan ishlaydi.</p>
      <p>Rossiya bankining ilovasi ham, o‘zbek kartasi ham yo‘qmi? O‘zbekistondagi yaqiningiz do‘konga o‘z telefonidan kirib, sizning @username’ingizga Premium olib bera oladi. QR yoki karta o‘tkazmasi bilan 3 oylik {sum(P3, "uz")} turadi.</p>
      <p>Telegram’ning o‘z boti ham bor: @PremiumBot. Undagi narx va valyuta <a href={TJ} target="_blank" rel="noopener noreferrer">akkaunt raqamining davlatiga bog‘liq</a>, obuna esa o‘zi uzayib boradi. Raqamingiz +7 bo‘lsa va Rossiya kartangiz bor bo‘lsa, narxni u yerda ham ko‘rib solishtiring. Bizda obuna o‘zi uzaymaydi, keyingi oylarda pul yechilmaydi.</p>

      <h2 id="raqam">Raqamim O‘zbekistonniki. Olsam bo‘ladimi?</h2>
      <p>Ha. Do‘kon telefon raqamini emas, @username’ni so‘raydi. +998, +7 yoki boshqa davlat raqami bo‘lsa ham, narx bir xil. Username’ingiz bo‘lmasa, avval Telegram sozlamalarida yarating.</p>
      <p>Akkauntda Premium hali ishlab turgan bo‘lsa, do‘kon yangi buyurtmani qabul qilmaydi. Nega shundayligi <Link href="/blog/telegram-premium-muddatini-uzaytirish">Premium muddatini uzaytirish</Link> maqolasida yozilgan.</p>

      <h2 id="sovga">O‘zbekistondagi yaqinimga sovg‘a qilsam-chi?</h2>
      <p>Bo‘ladi, narxi ham o‘sha. Buyurtmada yaqiningizning @username’ini yozasiz, to‘lovni o‘zingiz СБП bilan qilasiz. Premium to‘g‘ri uning akkauntiga tushadi.</p>
      <p>Sovg‘a Yangi yil kechasi borsin desangiz, do‘kondagi «Rejalashtirilgan sovg‘a»dan foydalaning. Moskvada bo‘lsangiz, 31-dekabr soat 22:00 ni qo‘ying: O‘zbekistonda shu payt yarim tun bo‘ladi. Batafsil: <Link href="/blog/yangi-yilga-telegram-premium-sovga">Yangi yil sovg‘asi</Link>.</p>

      <h2 id="muammo">To‘lov o‘tmasa nima qilaman?</h2>
      <ul>
        <li><b>Bank ilovasi ochilmayapti.</b> VPN’ni o‘chirib, qayta urinib ko‘ring.</li>
        <li><b>30 daqiqa o‘tib ketdi.</b> Eski sahifadan to‘lamang, yangi buyurtma bering.</li>
        <li><b>Ro‘yxatda СБП yo‘q.</b> <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</li>
        <li><b>Pul yechildi, Premium kelmadi.</b> Qayta to‘lamang. Do‘kondagi «Buyurtmalar» bo‘limida holatini ko‘ring. 15 daqiqada ham kelmasa, chek va buyurtma raqamini @StarsPaymeeSupport’ga yuboring: operator tekshirib, Premium’ni qayta yuboradi.</li>
      </ul>

      <h2 id="xavfsizlik">Firibgarga aldanmaslik uchun</h2>
      <p>Premium yuborish uchun sotuvchiga faqat @username kerak. Sizdan Telegram’ga kirish kodi, parol yoki bankdan kelgan SMS-kod so‘ralsa, suhbatni to‘xtating. Bot nomini ham tekshiring: bizniki @StarsPaymee_bot. «Bepul Premium» degan takliflar qanday aldashini <Link href="/blog/telegram-premium-bepul-olish-haqiqat">alohida</Link> yozganmiz.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: TJ, label: "Т—Ж: Telegram Premium’ni Rossiyadan to‘lash", note: "rus tilida, 2026-yil oktabr" },
          { href: VPN_NEWS, label: "MSK1: ilovalarning VPN haqidagi ogohlantirishlari", note: "rus tilida, 2026-yil aprel" },
          { href: SLOWDOWN, label: "Битрикс24 jurnali: Telegram Rossiyada nega sekinlashgan", note: "rus tilida" },
          { href: CBR, label: "Rossiya Markaziy banki: СБП haqida", note: "rus tilida" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Qaysi Rossiya bankidan to‘lasa bo‘ladi?", answer: "СБПga ulangan istalgan bankning ilovasidan. Banklar ro‘yxati СБП saytida bor: sbp.nspk.ru." },
  { question: "Keyingi oyda yana rubl yechib olinadimi?", answer: "Yo‘q. Muddat tugasa, Premium o‘chadi. Davom ettirmoqchi bo‘lsangiz, yangi buyurtma berasiz." },
  { question: "1 oylik Premium bormi?", answer: "Hozircha yo‘q. Do‘kondagi eng qisqa muddat 3 oy." },
  { question: "Bitta to‘lov bilan ikki kishiga olsam bo‘ladimi?", answer: "Yo‘q, har bir odam uchun alohida buyurtma berasiz." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "Зайдите в @StarsPaymee_bot в Telegram, откройте магазин и выберите раздел Premium." },
  { name: "Укажите username и срок", text: "Если берёте себе, нажмите «Себе», если другому человеку, введите его @username. Затем выберите 3, 6 или 12 месяцев." },
  { name: "Выберите «СБП»", text: "Нажмите «СБП» в списке способов оплаты. Сумма появится в рублях." },
  { name: "Подтвердите платёж в банке", text: "Со страницы оплаты перейдите в приложение своего банка, сверьте сумму и подтвердите платёж. Номер карты вводить не нужно." },
  { name: "Вернитесь в Telegram", text: "Магазин сам увидит платёж, чек отправлять не надо. Доставка обычно занимает от 5 секунд до 2 минут." },
];

function RuAnswer() {
  return <p><b>Из России Telegram Premium можно оплатить рублями через СБП: 3 месяца — {rub(P3, "ru")}, 6 месяцев — {rub(P6, "ru")}, 12 месяцев — {rub(P12, "ru")}.</b> Вы указываете @username в магазине StarsPaymee и подтверждаете платёж в приложении своего банка. Аккаунт может быть и на номере +7, и на номере +998. Суммы посчитаны по курсу магазина на {RATE_DATE.ru}.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#narx", label: "Сколько это стоит в рублях?" },
          { href: "#qadamlar", label: "Как оплатить через СБП?" },
          { href: "#usullar", label: "Как ещё можно заплатить из России?" },
          { href: "#raqam", label: "У меня узбекский номер. Можно купить?" },
          { href: "#sovga", label: "А если это подарок близкому в Узбекистане?" },
          { href: "#muammo", label: "Что делать, если платёж не проходит?" },
          { href: "#xavfsizlik", label: "Как не попасться мошенникам" },
        ]}
      />
      <h2 id="narx">Сколько это стоит в рублях?</h2>
      <CompareTable headers={["Срок", "Всего через СБП", "В месяц"]} rows={priceRows("мес.", "ru")} />
      <p>Цены в магазине указаны в узбекских сумах. При оплате через СБП магазин добавляет к ним {SBP_PERCENT}% и переводит сумму в рубли по своему курсу. На {RATE_DATE.ru} он считал 1 ₽ за {UZS_PER_RUB} сум. Вот расчёт для трёх месяцев: {sum(P3, "ru")} плюс {SBP_PERCENT}% — это {sum(withFee(P3), "ru")}, делим на {UZS_PER_RUB} и получаем {rub(P3, "ru")}.</p>
      <p>Если курс изменится, изменится и сумма в рублях, поэтому перед оплатой смотрите на экран. Не можете выбрать срок? Мы отдельно посчитали <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">разницу между 3 и 6 месяцами</Link>.</p>

      <h2 id="qadamlar">Как оплатить через СБП?</h2>
      <p>Понадобится приложение банка, <a href={CBR} target="_blank" rel="noopener noreferrer">подключённого к СБП</a>. На оплату даётся 30 минут.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"Если включён VPN"}>Telegram в России <a href={SLOWDOWN} target="_blank" rel="noopener noreferrer">замедлен</a>, поэтому вы могли открыть его через VPN. А приложения банков <a href={VPN_NEWS} target="_blank" rel="noopener noreferrer">могут попросить отключить VPN</a>. Когда откроется страница оплаты, выключите VPN и подтвердите платёж в приложении банка. Если Telegram без VPN не открывается, потом включите VPN снова.</Notice>
      <InlineCta text={`Premium на 3 месяца через СБП: ${rub(P3, "ru")}. На кнопке цена в сумах.`} product={{ kind: "premium", months: 3 }} />

      <h2 id="usullar">Как ещё можно заплатить из России?</h2>
      <CompareTable
        headers={["Что у вас есть", "Способ в магазине", "3 месяца"]}
        rows={[
          ["Приложение российского банка", "СБП", rub(P3, "ru")],
          ["Карта Uzcard или Humo", "Перевод на карту", sum(P3, "ru")],
          ["Приложение Uzum или Paynet", "Uzum или Paynet", sum(gatewayPriceUzs(P3), "ru")],
        ]}
      />
      <p>При переводе на карту доплаты нет, через Uzum и Paynet она 12%. Сначала проверьте, открывается ли в России приложение вашего узбекского банка: если да, перевод на карту выйдет дешевле. Click и Payme в магазине работают только через интернет Узбекистана.</p>
      <p>Нет ни приложения российского банка, ни узбекской карты? Близкий человек в Узбекистане может зайти в магазин со своего телефона и купить Premium на ваш @username. По QR или переводом на карту 3 месяца стоят {sum(P3, "ru")}.</p>
      <p>Есть и собственный бот Telegram — @PremiumBot. Цена и валюта в нём <a href={TJ} target="_blank" rel="noopener noreferrer">зависят от страны номера</a>, а подписка продлевается автоматически. Если у вас номер +7 и российская карта, посмотрите цену и там, чтобы сравнить. У нас подписка сама не продлевается, и в следующие месяцы деньги не списываются.</p>

      <h2 id="raqam">У меня узбекский номер. Можно купить?</h2>
      <p>Да. Магазин спрашивает не телефон, а @username. Цена одинаковая для номеров любой страны: +998, +7 и других. Если username у вас нет, сначала создайте его в настройках Telegram.</p>
      <p>Если Premium на аккаунте ещё действует, оформить новый заказ не получится. Почему так, объясняем в статье <Link href="/blog/telegram-premium-muddatini-uzaytirish">о продлении Premium</Link>.</p>

      <h2 id="sovga">А если это подарок близкому в Узбекистане?</h2>
      <p>Можно, цена та же. В заказе укажите @username близкого человека, а оплатите сами через СБП. Premium придёт сразу на его аккаунт.</p>
      <p>Хотите, чтобы подарок пришёл в новогоднюю ночь? В магазине есть «Отложенный подарок». Если вы в Москве, поставьте 31 декабря, 22:00: в Узбекистане в этот момент полночь. Подробнее в статье <Link href="/blog/yangi-yilga-telegram-premium-sovga">о новогоднем подарке</Link>.</p>

      <h2 id="muammo">Что делать, если платёж не проходит?</h2>
      <ul>
        <li><b>Не открывается приложение банка.</b> Выключите VPN и попробуйте ещё раз.</li>
        <li><b>Прошло больше 30 минут.</b> Не платите со старой страницы, оформите новый заказ.</li>
        <li><b>В списке нет СБП.</b> Напишите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
        <li><b>Деньги списались, а Premium не пришёл.</b> Не платите второй раз. Проверьте статус в разделе «Заказы» в магазине. Если Premium не пришёл и через 15 минут, отправьте чек и номер заказа в @StarsPaymeeSupport: оператор проверит платёж и отправит Premium ещё раз.</li>
      </ul>

      <h2 id="xavfsizlik">Как не попасться мошенникам</h2>
      <p>Чтобы отправить Premium, продавцу нужен только @username. Если у вас просят код входа в Telegram, пароль или код из СМС от банка, прекращайте разговор. Проверяйте и имя бота: наш — @StarsPaymee_bot. О том, как обманывают на «бесплатном Premium», у нас есть <Link href="/blog/telegram-premium-bepul-olish-haqiqat">отдельная статья</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: TJ, label: "Т—Ж: как оплатить Telegram Premium в России", note: "октябрь 2026 года" },
          { href: VPN_NEWS, label: "MSK1: предупреждения приложений о VPN", note: "апрель 2026 года" },
          { href: SLOWDOWN, label: "Журнал Битрикс24: что происходит с Telegram в России" },
          { href: CBR, label: "Банк России: Система быстрых платежей" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Из какого банка можно оплатить?", answer: "Подойдёт приложение любого банка, подключённого к СБП. Список банков есть на сайте СБП: sbp.nspk.ru." },
  { question: "Спишутся ли рубли ещё раз в следующем месяце?", answer: "Нет. Когда срок закончится, Premium отключится. Чтобы продолжить, оформите новый заказ." },
  { question: "Есть Premium на 1 месяц?", answer: "Сейчас нет. Самый короткий срок в магазине — 3 месяца." },
  { question: "Можно одним платежом купить Premium двоим?", answer: "Нет, на каждого человека оформляется отдельный заказ." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "Go to @StarsPaymee_bot in Telegram, open the store and choose the Premium section." },
  { name: "Enter the username and choose a plan", text: "Tap “Me” for your own account, or enter another person’s @username. Then choose 3, 6 or 12 months." },
  { name: "Choose “СБП” (SBP)", text: "Tap “СБП” in the list of payment methods. The amount appears in rubles." },
  { name: "Confirm in your bank app", text: "Go from the payment page to your bank app, check the amount and confirm. You do not enter a card number." },
  { name: "Return to Telegram", text: "The store detects the payment on its own, so there is no receipt to send. Premium usually arrives in 5 seconds to 2 minutes." },
];

function EnAnswer() {
  return <p><b>You can pay for Telegram Premium from Russia in rubles via SBP (СБП), Russia’s bank payment system: 3 months costs {rub(P3, "en")}, 6 months {rub(P6, "en")} and 12 months {rub(P12, "en")}.</b> You enter a @username in the StarsPaymee store and confirm the payment in your bank app. The account can have a +7 or a +998 number. The amounts use the store’s rate on {RATE_DATE.en}.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#narx", label: "How much is it in rubles?" },
          { href: "#qadamlar", label: "How do I pay via SBP?" },
          { href: "#usullar", label: "How else can I pay from Russia?" },
          { href: "#raqam", label: "My number is Uzbek. Can I buy it?" },
          { href: "#sovga", label: "Can I gift it to someone in Uzbekistan?" },
          { href: "#muammo", label: "What if the payment does not go through?" },
          { href: "#xavfsizlik", label: "How to avoid scams" },
        ]}
      />
      <h2 id="narx">How much is it in rubles?</h2>
      <CompareTable headers={["Plan", "Total via SBP", "Per month"]} rows={priceRows("months", "en")} />
      <p>Store prices are in Uzbek som (UZS). If you pay via SBP, the store adds {SBP_PERCENT}% and converts the amount to rubles at its own rate. On {RATE_DATE.en} it counted 1 ₽ as {UZS_PER_RUB} UZS. For three months the sum is {sum(P3, "en")} plus {SBP_PERCENT}%, which makes {sum(withFee(P3), "en")}. Divide that by {UZS_PER_RUB} and you get {rub(P3, "en")}.</p>
      <p>If the rate changes, so does the ruble amount, so check the screen before you pay. If you cannot decide on a plan, we have worked out <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">the difference between 3 and 6 months</Link>.</p>

      <h2 id="qadamlar">How do I pay via SBP?</h2>
      <p>SBP (СБП) is <a href={CBR} target="_blank" rel="noopener noreferrer">the Bank of Russia’s fast payment system</a>. You need the app of a bank connected to it. You have 30 minutes to pay.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <Notice label={"If your VPN is on"}>Telegram is <a href={SLOWDOWN} target="_blank" rel="noopener noreferrer">slowed down in Russia</a>, so you may have opened it through a VPN. Bank apps <a href={VPN_NEWS} target="_blank" rel="noopener noreferrer">may ask you to turn the VPN off</a>. When the payment page opens, switch the VPN off and confirm the payment in your bank app. If Telegram does not open without it, turn the VPN back on afterwards.</Notice>
      <InlineCta text={`3 months of Premium via SBP: ${rub(P3, "en")}. The button shows the price in som.`} product={{ kind: "premium", months: 3 }} />

      <h2 id="usullar">How else can I pay from Russia?</h2>
      <CompareTable
        headers={["What you have", "Method in the store", "3 months"]}
        rows={[
          ["A Russian bank app", "СБП (SBP)", rub(P3, "en")],
          ["An Uzcard or Humo card", "Card transfer", sum(P3, "en")],
          ["The Uzum or Paynet app", "Uzum or Paynet", sum(gatewayPriceUzs(P3), "en")],
        ]}
      />
      <p>The store adds nothing to a card transfer and 12% with Uzum or Paynet. Check first that your Uzbek bank app opens in Russia: if it does, a card transfer is cheaper. In the store, Click and Payme work only on an internet connection in Uzbekistan.</p>
      <p>No Russian bank app and no Uzbek card? Someone close to you in Uzbekistan can open the store on their own phone and buy Premium for your @username. By QR or card transfer, 3 months costs {sum(P3, "en")}.</p>
      <p>Telegram also has its own bot, @PremiumBot. Its price and currency <a href={TJ} target="_blank" rel="noopener noreferrer">depend on the country of your phone number</a>, and the subscription renews itself. If you have a +7 number and a Russian card, look at the price there too and compare. With us the subscription does not renew, and nothing is charged in later months.</p>

      <h2 id="raqam">My number is Uzbek. Can I buy it?</h2>
      <p>Yes. The store asks for a @username, not a phone number. The price is the same for a +998, +7 or any other number. If you do not have a username, create one in Telegram settings first.</p>
      <p>If Premium is still active on the account, you cannot place a new order. Our article on <Link href="/blog/telegram-premium-muddatini-uzaytirish">extending Premium</Link> explains why.</p>

      <h2 id="sovga">Can I gift it to someone in Uzbekistan?</h2>
      <p>Yes, at the same price. Enter their @username in the order and pay via SBP yourself. Premium goes straight to their account.</p>
      <p>If you want the gift to arrive at midnight on New Year’s Eve, use “Scheduled gift” in the store. If you are in Moscow, set 31 December, 22:00, which is midnight in Uzbekistan. More in our <Link href="/blog/yangi-yilga-telegram-premium-sovga">New Year gift guide</Link>.</p>

      <h2 id="muammo">What if the payment does not go through?</h2>
      <ul>
        <li><b>The bank app does not open.</b> Turn the VPN off and try again.</li>
        <li><b>More than 30 minutes have passed.</b> Do not pay from the old page. Place a new order.</li>
        <li><b>СБП is not on the list.</b> Message <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
        <li><b>You were charged but Premium has not arrived.</b> Do not pay again. Check the status under “Orders” in the store. If Premium has not arrived after 15 minutes, send the receipt and order number to @StarsPaymeeSupport. An operator will check the payment and send Premium again.</li>
      </ul>

      <h2 id="xavfsizlik">How to avoid scams</h2>
      <p>To send Premium, a seller needs only your @username. If someone asks for your Telegram login code, your password or an SMS code from your bank, stop the conversation. Check the bot’s name too: ours is @StarsPaymee_bot. We have <Link href="/blog/telegram-premium-bepul-olish-haqiqat">a separate article</Link> on how “free Premium” scams work.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: TJ, label: "T—J: how to pay for Telegram Premium in Russia", note: "in Russian, October 2026" },
          { href: VPN_NEWS, label: "MSK1: VPN warnings in apps", note: "in Russian, April 2026" },
          { href: SLOWDOWN, label: "Bitrix24 Journal: what is happening to Telegram in Russia", note: "in Russian" },
          { href: CBR, label: "Bank of Russia: Faster Payments System", note: "in Russian" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Which Russian banks can I pay from?", answer: "The app of any bank connected to SBP will do. The list of banks is on the SBP website: sbp.nspk.ru." },
  { question: "Will I be charged again next month?", answer: "No. When the time runs out, Premium turns off. To continue, you place a new order." },
  { question: "Is there a 1-month plan?", answer: "Not at the moment. The shortest plan in the store is 3 months." },
  { question: "Can one payment cover two people?", answer: "No, each person needs a separate order." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 297,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Qishki Moskva: muzlagan daryo, qor va Kreml devori",
      ru: "Зимняя Москва: лёд на реке, снег и стена Кремля",
      en: "Moscow in winter: ice on the river, snow and the Kremlin wall",
    },
    credit: { label: "rawpixel (CC0)", href: "https://www.rawpixel.com/image/5951418/free-public-domain-cc0-photo" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["rossiyadan telegram premium olish","telegram premium rubl","telegram premium sbp","rossiyada telegram premium","sbp orqali premium","telegram premium из россии","купить telegram premium через сбп","телеграм премиум оплата сбп","telegram premium за рубли","telegram premium россия +998","telegram premium russia sbp","pay telegram premium in rubles"],
  locales: {
    uz: {
      title: `Rossiyadan Telegram Premium: SBP orqali ${rubText(FROM, "uz", 0, true)}dan`,
      excerpt: "3, 6 va 12 oylik Premium’ning rubldagi narxi, СБП bilan to‘lash qadamlari, VPN haqida ogohlantirish va +998 raqamli akkauntlar uchun javob.",
      metaTitle: { absolute: `Rossiyadan Telegram Premium: SBP orqali ${rubText(FROM, "uz", 0)}dan` },
      metaDescription: `Rossiyadan Telegram Premium’ni rublda, СБП bilan olish: 3 oylik ${rubText(toRub(P3), "uz")}, 6 oylik ${rubText(toRub(P6), "uz")}. To‘lash qadamlari, VPN va +998 raqam haqida javoblar.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Muddatni tanlang",
      ctaBody: "Tugma 3 oylikni ochadi. Unda so‘mdagi narx yozilgan, «СБП»ni tanlasangiz, summa rublda chiqadi.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium из России через СБП: от ${rubText(FROM, "ru", 0, true)}`,
      excerpt: "Цена Premium на 3, 6 и 12 месяцев в рублях, оплата через СБП по шагам, что делать с VPN и подойдёт ли аккаунт с номером +998.",
      metaTitle: { absolute: `Telegram Premium из России через СБП: от ${rubText(FROM, "ru", 0)}` },
      metaDescription: `Как оплатить Telegram Premium из России рублями через СБП: 3 месяца за ${rubText(toRub(P3), "ru")}, 6 месяцев за ${rubText(toRub(P6), "ru")}. Шаги, VPN и аккаунты с номером +998.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Выберите срок",
      ctaBody: "Кнопка откроет 3 месяца. На ней цена в сумах, а когда вы выберете «СБП», сумма появится в рублях.",
      faq: faqRu,
    },
    en: {
      title: `Telegram Premium from Russia via SBP: from ${rubText(FROM, "en", 0, true)}`,
      excerpt: "The ruble price of 3, 6 and 12 months of Premium, how to pay via SBP step by step, what to do about a VPN and whether a +998 account works.",
      metaTitle: { absolute: `Telegram Premium from Russia via SBP: from ${rubText(FROM, "en", 0)}` },
      metaDescription: `How to pay for Telegram Premium from Russia in rubles via SBP: 3 months for ${rubText(toRub(P3), "en")}, 6 months for ${rubText(toRub(P6), "en")}. Steps, VPN and +998 numbers.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Choose a plan",
      ctaBody: "The button opens 3 months and shows the price in som. Pick “СБП” as the payment method and the amount appears in rubles.",
      faq: faqEn,
    },
  },
};
