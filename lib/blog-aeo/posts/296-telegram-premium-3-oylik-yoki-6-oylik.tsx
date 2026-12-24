import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Sources, Toc } from "@/components/blog/aeo-blocks";
import { gatewayPriceUzs, PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "telegram-premium-3-oylik-yoki-6-oylik";

/**
 * 3 oylikmi yoki 6 oylik Premium? Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 5-si (4 va 6 bilan birga).
 *
 * Niyat: «qaysi muddatni olay» va «3 oylik telegram premium» qidiruvi. №11 hamma tariflarning narxini va 12 oylikni
 * ikkita 6 oylik bilan solishtiradi, №08 Premium kerakmi degan savolga, №164 bir oylik tarifga, №194 faol obunani
 * uzaytirishga javob beradi. Ulardagi jadvallar bu yerda takrorlanmaydi, havola qilinadi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): narxlar `lib/products.ts`dan (do‘kon va server bilan bir xil); faol Premium
 * ustiga buyurtma ochilmasligi va uning matni do‘konning Premium sahifasidan uch tilda; obuna boshqa akkauntga
 * ko‘chmasligi, raqam almashsa qolishi, hamma qurilmada ishlashi va har bir akkauntga alohida kerakligi
 * telegram.org/faq_premium dan; to‘lov vaqti (8 va 30 daqiqa) do‘konning to‘lov oynasidan;
 * QR kodni Click, Payme, Uzum yoki bank ilovasida galereyadan tanlash do‘konning o‘z yo‘riqnomasidan; 15 daqiqadan
 * keyin operatorga yozish egasining yetkazish qoidasidan.
 */
const TG_PREMIUM_FAQ = "https://telegram.org/faq_premium";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);
const F3 = gatewayPriceUzs(P3);
const F6 = gatewayPriceUzs(P6);
/** 6 oylik 3 oylikdan qancha qimmat. */
const DIFF = P6 - P3;
/** 3 oylikni ikki marta olish 6 oylikdan qancha qimmat. */
const TWICE_EXTRA = 2 * P3 - P6;
const TWICE_EXTRA_ONLINE = 2 * F3 - F6;
/** To‘qqiz oy: 6 va 3 oylik ketma-ket. */
const NINE = P6 + P3;

/** Matndagi summa: minglar orasi bo‘linmas bo‘sh joy, telefonda son ikki qatorga ajralmasin. */
const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");

const priceRows = (labels: [string, string], l: AeoUiLocale) => [
  [labels[0], sum(P3, l), sum(P6, l), sum(DIFF, l)],
  [labels[1], sum(F3, l), sum(F6, l), sum(F6 - F3, l)],
];

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p><b>Premium 4–6 oy kerak bo‘lsa, 3 oylikni emas, birato‘la 6 oylikni oling.</b> StarsPaymee’da QR yoki karta o‘tkazmasi bilan 3 oylik {sum(P3, "uz")}, 6 oylik {sum(P6, "uz")} turadi, ya’ni yana uch oy uchun {sum(DIFF, "uz")} qo‘shasiz. Uch oydan keyin yana 3 oylik olsangiz, qaytadan {sum(P3, "uz")} to‘laysiz. Faqat sinab ko‘rish uchun 3 oylik yetadi, 7 oy va undan ko‘piga esa 12 oylik bor.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#farq", label: "3 oylik va 6 oylikning farqi nimada?" },
          { href: "#necha-oy", label: "Sizga necha oy kerak?" },
          { href: "#ikki-marta", label: "3 oylikni ikki marta olsam-chi?" },
          { href: "#uch-oy", label: "Qachon 3 oylik yaxshiroq?" },
          { href: "#olti-oy", label: "Qachon 6 oylik yaxshiroq?" },
          { href: "#olish", label: "Qanday olinadi?" },
          { href: "#tugaganda", label: "Muddat tugasa nima bo‘ladi?" },
        ]}
      />
      <h2 id="farq">3 oylik va 6 oylikning farqi nimada?</h2>
      <p>Faqat muddati va narxida. Imkoniyatlari bir xil: 4 GB gacha fayl yuborish, ovozli xabarni matnga aylantirish, kanallarni reklamasiz o‘qish va boshqalar. 6 oylikda qo‘shimcha funksiya yo‘q.</p>
      <CompareTable
        headers={["To‘lov usuli", "3 oylik", "6 oylik", "Farqi"]}
        rows={priceRows(["QR, karta o‘tkazmasi yoki do‘kondagi balans", "Click, Payme, Uzum yoki Paynet"], "uz")}
      />
      <p>QR bilan 3 oylikning bir oyi {sum(P3 / 3, "uz")}ga, 6 oylikniki {sum(P6 / 6, "uz")}ga tushadi. Qo‘shimcha uch oyning har biri esa atigi {sum(DIFF / 3, "uz")}ga tushadi. Narxlar 2026-yil 25-dekabrda tekshirilgan.</p>
      <p>To‘lov usuli ham muhim: Click, Payme, Uzum va Paynet orqali to‘lansa, narxga 12% qo‘shiladi. 6 oylikni QR bilan olsangiz, 3 oylikni Click orqali olgandagidan atigi {sum(P6 - F3, "uz")} ko‘p to‘laysiz. 12 oylik tarif ham bor, uning hisobi <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">Premium narxlari</Link> maqolasida.</p>

      <h2 id="necha-oy">Sizga necha oy kerak?</h2>
      <CompareTable
        headers={["Premium qancha vaqt kerak", "Nima olasiz", "QR yoki karta o‘tkazmasi"]}
        rows={[
          ["3 oygacha", "3 oylik", sum(P3, "uz")],
          ["4–6 oy", "6 oylik", sum(P6, "uz")],
          ["7 oy va undan ko‘p", "12 oylik", sum(P12, "uz")],
        ]}
      />
      <p>To‘qqiz oy kerak bo‘lsa-chi? 6 oylik va 3 oylikni ketma-ket olish {sum(NINE, "uz")}, 12 oylik esa {sum(P12, "uz")} turadi. {sum(P12 - NINE, "uz")} qo‘shib, yana uch oy olasiz.</p>
      <p>Bir oylik tarif hozircha sotuvda yo‘q. Bu haqda <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">1 oylik Premium</Link> maqolasida yozganmiz.</p>

      <h2 id="ikki-marta">3 oylikni ikki marta olsam-chi?</h2>
      <p>Qimmatroq chiqadi. Ikkita 3 oylik {sum(2 * P3, "uz")}, bitta 6 oylik {sum(P6, "uz")} turadi, farqi {sum(TWICE_EXTRA, "uz")}. Click yoki Payme bilan to‘lasangiz, farq {sum(TWICE_EXTRA_ONLINE, "uz")}ga yetadi.</p>
      <p>Ikkinchisini oldindan olib qo‘yib ham bo‘lmaydi. Akkauntda Premium ishlab turgan bo‘lsa, do‘kon «Bu akkauntda Premium allaqachon bor» deb yozadi va buyurtmani qabul qilmaydi. Birinchisi tugashini kutasiz, yangisini olguningizcha Premium o‘chib turadi. Batafsil: <Link href="/blog/telegram-premium-muddatini-uzaytirish">Premium muddatini uzaytirish</Link>.</p>
      <p>Demak, uch oydan keyin davom ettirmasangizgina 3 oylik arzonga tushadi.</p>

      <h2 id="uch-oy">Qachon 3 oylik yaxshiroq?</h2>
      <ul>
        <li><b>Premium’ni birinchi marta olyapsiz.</b> Yoqmay qolsa, kamroq pul sarflagan bo‘lasiz. Premium yetib borgach, pul qaytarilmaydi.</li>
        <li><b>Premium faqat bitta ish uchun kerak.</b> Masalan, ikki oylik loyiha davomida katta fayllar yuborib turasiz.</li>
        <li><b>Tez orada boshqa Telegram akkauntiga o‘tmoqchisiz.</b> Obuna <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">yangi akkauntga ko‘chmaydi</a>. Hozirgi akkauntingizda faqat raqamni almashtirsangiz, Premium qoladi.</li>
        <li><b>Premium’ni hali sinab ko‘rmagan do‘stingizga sovg‘a qilasiz.</b> Bir nechta do‘stingizga olsangiz, <Link href="/blog/yangi-yilga-telegram-premium-sovga">uch kishi uchun hisob-kitob va tayyor tabriklar</Link> bor.</li>
      </ul>
      <InlineCta text={`3 oylik Premium QR yoki karta o‘tkazmasi bilan ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="olti-oy">Qachon 6 oylik yaxshiroq?</h2>
      <ul>
        <li><b>Premium’ni avval ishlatgansiz</b> va yana davom ettirmoqchisiz.</li>
        <li><b>Kanal yuritasiz yoki ish uchun katta fayl yuborasiz.</b> Bunday ehtiyoj odatda uch oyda tugamaydi.</li>
        <li><b>Uch oydan keyin ham kerak bo‘lib qolishi mumkin.</b></li>
        <li><b>Har uch oyda buyurtma berib yurishni istamaysiz.</b></li>
      </ul>
      <InlineCta text={`6 oylik Premium QR yoki karta o‘tkazmasi bilan ${sum(P6, "uz")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="olish">Qanday olinadi?</h2>
      <p>@StarsPaymee_bot orqali do‘konni ochib, Premium bo‘limiga kiring. Username’ingizni yozing yoki «O‘zim»ni bosing, 3 yoki 6 oyni tanlab, to‘lang. Telegram parolingiz kerak emas. Premium to‘lovdan keyin odatda 5 soniyadan 2 daqiqagacha bo‘lgan vaqtda keladi. 15 daqiqada ham kelmasa, buyurtma raqami va chekni <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring.</p>
      <p>QR bilan to‘lash uchun do‘kon ko‘rsatgan kodni telefoningizga saqlang. Keyin Click, Payme, Uzum yoki bankingiz ilovasida QR-skanerni ochib, kodni galereyadan tanlang. Shunda Click ilovasidan to‘lasangiz ham, do‘kon narxga ustama qo‘shmaydi.</p>
      <p>To‘lash uchun QR va karta o‘tkazmasida 8 daqiqa, Click, Payme, Uzum va Paynet’da esa 30 daqiqa vaqtingiz bor. Ekrandagi summaning aynan o‘zini o‘tkazing: QR va karta o‘tkazmasida u maqoladagi narxdan biroz kam bo‘lishi mumkin.</p>

      <h2 id="tugaganda">Muddat tugasa nima bo‘ladi?</h2>
      <p>Premium o‘zi uzaymaydi va kartangizdan pul yechilmaydi. 25-dekabrda olingan 3 oylik 2027-yil 25-mart atrofida, 6 oylik 25-iyun atrofida tugaydi. Aniq sana Telegram sozlamalaridagi «Telegram Premium» bo‘limida turadi, uni topishning boshqa yo‘llari <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">tugash sanasi</Link> maqolasida.</p>
      <p>Yuborgan fayllaringiz va chatlaringiz joyida qoladi. Qaysi imkoniyatlar o‘chishi <Link href="/blog/telegram-premium-tugasa-nima-boladi">Premium tugasa nima bo‘ladi</Link> maqolasida jadval bilan ko‘rsatilgan.</p>
      <Sources
        label={"Manbalar"}
        items={[{ href: TG_PREMIUM_FAQ, label: "Telegram Premium: savol-javoblar", note: "rasmiy sahifa, ingliz tilida" }]}
      />
    </>
  );
}

const faqUz = [
  { question: "3 oylik olib, keyin farqini to‘lab 6 oylikka o‘tsam bo‘ladimi?", answer: "Yo‘q. Yoqilgan Premium’ning muddatini o‘zgartirib bo‘lmaydi. 3 oylik tugagandan keyin yangi buyurtma berasiz." },
  { question: "6 oylikni bo‘lib to‘lasa bo‘ladimi?", answer: "Yo‘q, summa bir martada to‘liq to‘lanadi." },
  { question: "Premium telefonda ham, kompyuterda ham ishlaydimi?", answer: "Ha. U akkauntga yoqiladi va shu akkaunt ochilgan hamma qurilmada ishlaydi." },
  { question: "Ikkita akkauntim bor. Bitta Premium ikkalasiga yetadimi?", answer: "Yo‘q, har bir akkauntga alohida Premium kerak." },
  { question: "Username’im yo‘q. Premium olsam bo‘ladimi?", answer: "Avval Telegram sozlamalarida o‘zingizga username yarating. Do‘kon Premium’ni shu nom bo‘yicha yuboradi." },
  { question: "Boshqa odamga 6 oylik olib bersam bo‘ladimi?", answer: "Ha, uning @username’ini yozasiz. Unda Premium ishlab turgan bo‘lsa, do‘kon buyurtmani qabul qilmaydi va pul yechilmaydi." },
  { question: "Olganimdan keyin narx oshsa, yana pul to‘laymanmi?", answer: "Yo‘q. To‘langan muddat oxirigacha ishlayveradi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p><b>Если Premium нужен на 4–6 месяцев, берите сразу 6, а не 3.</b> В StarsPaymee при оплате по QR или переводом на карту 3 месяца стоят {sum(P3, "ru")}, 6 месяцев — {sum(P6, "ru")}, то есть ещё три месяца обойдутся в {sum(DIFF, "ru")}. Вторая подписка на 3 месяца, купленная позже, будет стоить ещё {sum(P3, "ru")}. Чтобы просто попробовать, хватит трёх месяцев, а если Premium нужен на 7 месяцев и дольше, есть подписка на 12.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#farq", label: "Чем отличаются 3 и 6 месяцев?" },
          { href: "#necha-oy", label: "Сколько месяцев нужно вам?" },
          { href: "#ikki-marta", label: "А если купить 3 месяца дважды?" },
          { href: "#uch-oy", label: "Когда лучше взять 3 месяца?" },
          { href: "#olti-oy", label: "Когда лучше взять 6 месяцев?" },
          { href: "#olish", label: "Как купить?" },
          { href: "#tugaganda", label: "Что будет, когда срок закончится?" },
        ]}
      />
      <h2 id="farq">Чем отличаются 3 и 6 месяцев?</h2>
      <p>Только сроком и ценой. Возможности одинаковые: файлы до 4 ГБ, расшифровка голосовых сообщений, каналы без рекламы и всё остальное. В подписке на 6 месяцев дополнительных функций нет.</p>
      <CompareTable
        headers={["Способ оплаты", "3 месяца", "6 месяцев", "Разница"]}
        rows={priceRows(["QR, перевод на карту или баланс в магазине", "Click, Payme, Uzum или Paynet"], "ru")}
      />
      <p>При оплате по QR один месяц обходится в {sum(P3 / 3, "ru")}, если брать на 3 месяца, и в {sum(P6 / 6, "ru")}, если на 6. А каждый из трёх дополнительных месяцев стоит всего {sum(DIFF / 3, "ru")}. Цены проверены 25 декабря 2026 года.</p>
      <p>Способ оплаты тоже важен: при оплате через Click, Payme, Uzum и Paynet к цене добавляется 12%. Шесть месяцев по QR дороже трёх месяцев через Click всего на {sum(P6 - F3, "ru")}. Есть и подписка на 12 месяцев, расчёт по ней в статье <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">о ценах на Premium</Link>.</p>

      <h2 id="necha-oy">Сколько месяцев нужно вам?</h2>
      <CompareTable
        headers={["На какой срок нужен Premium", "Что брать", "По QR или переводом на карту"]}
        rows={[
          ["До 3 месяцев", "3 месяца", sum(P3, "ru")],
          ["4–6 месяцев", "6 месяцев", sum(P6, "ru")],
          ["7 месяцев и дольше", "12 месяцев", sum(P12, "ru")],
        ]}
      />
      <p>А если нужно девять месяцев? Подписки на 6 и на 3 месяца подряд обойдутся в {sum(NINE, "ru")}, а 12 месяцев — в {sum(P12, "ru")}. Доплатив {sum(P12 - NINE, "ru")}, вы получите ещё три месяца.</p>
      <p>Подписки на один месяц сейчас в продаже нет. Об этом есть <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">отдельная статья</Link>.</p>

      <h2 id="ikki-marta">А если купить 3 месяца дважды?</h2>
      <p>Выйдет дороже. Два раза по 3 месяца стоят {sum(2 * P3, "ru")}, а 6 месяцев сразу — {sum(P6, "ru")}, разница {sum(TWICE_EXTRA, "ru")}. При оплате через Click или Payme она вырастет до {sum(TWICE_EXTRA_ONLINE, "ru")}.</p>
      <p>Купить вторую подписку заранее тоже не получится. Пока Premium на аккаунте действует, магазин пишет «У этого аккаунта уже есть Premium» и не даёт оформить заказ. Придётся ждать, пока закончится первая, и до новой покупки Premium будет выключен. Подробнее: <Link href="/blog/telegram-premium-muddatini-uzaytirish">можно ли продлить Premium</Link>.</p>
      <p>Получается, 3 месяца выгоднее, только если вы не собираетесь продлевать.</p>

      <h2 id="uch-oy">Когда лучше взять 3 месяца?</h2>
      <ul>
        <li><b>Вы покупаете Premium впервые.</b> Если он вам не подойдёт, вы потратите меньше. Деньги за уже доставленный Premium не возвращаются.</li>
        <li><b>Он нужен для одной задачи.</b> Например, вы два месяца работаете над проектом и обмениваетесь большими файлами.</li>
        <li><b>Вы скоро перейдёте на другой аккаунт Telegram.</b> Подписка <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">на него не переносится</a>. Если же сменить номер в том же аккаунте, Premium останется.</li>
        <li><b>Это подарок другу, который ещё не пробовал Premium.</b> Если друзей несколько, посмотрите <Link href="/blog/yangi-yilga-telegram-premium-sovga">расчёт на троих и готовые поздравления</Link>.</li>
      </ul>
      <InlineCta text={`Premium на 3 месяца по QR или переводом на карту: ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="olti-oy">Когда лучше взять 6 месяцев?</h2>
      <ul>
        <li><b>Вы уже пользовались Premium</b> и хотите продолжать.</li>
        <li><b>Вы ведёте канал или отправляете большие файлы по работе.</b> Через три месяца это обычно не заканчивается.</li>
        <li><b>Premium может понадобиться и после трёх месяцев.</b></li>
        <li><b>Вам не хочется оформлять заказ каждые три месяца.</b></li>
      </ul>
      <InlineCta text={`Premium на 6 месяцев по QR или переводом на карту: ${sum(P6, "ru")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="olish">Как купить?</h2>
      <p>Откройте магазин через @StarsPaymee_bot и зайдите в раздел Premium. Введите свой username или нажмите «Себе», выберите 3 или 6 месяцев и оплатите. Пароль от Telegram не нужен. После оплаты доставка обычно занимает от 5 секунд до 2 минут. Если Premium не пришёл и через 15 минут, отправьте номер заказа и чек в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p>Чтобы оплатить по QR, сохраните код из магазина на телефон, откройте QR-сканер в Click, Payme, Uzum или в приложении своего банка и выберите код из галереи. Тогда магазин ничего не добавит к цене, даже если вы платите из приложения Click.</p>
      <p>На оплату по QR и переводом на карту даётся 8 минут, через Click, Payme, Uzum и Paynet — 30 минут. Переводите ровно ту сумму, которая показана на экране: по QR и при переводе на карту она бывает чуть меньше цены в статье.</p>

      <h2 id="tugaganda">Что будет, когда срок закончится?</h2>
      <p>Premium не продлевается сам, и деньги с карты не списываются. Если купить его 25 декабря, 3 месяца закончатся около 25 марта 2027 года, а 6 месяцев — около 25 июня. Точная дата указана в настройках Telegram, в разделе «Telegram Premium». Другие способы её узнать собраны в статье <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">о дате окончания</Link>.</p>
      <p>Чаты и отправленные файлы останутся на месте. Что именно отключится, показано в таблице в статье <Link href="/blog/telegram-premium-tugasa-nima-boladi">о том, что будет, когда Premium закончится</Link>.</p>
      <Sources
        label={"Источники"}
        items={[{ href: TG_PREMIUM_FAQ, label: "Telegram Premium: вопросы и ответы", note: "официальная страница на английском" }]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно взять 3 месяца, а потом доплатить до 6?", answer: "Нет. Срок действующей подписки изменить нельзя. Когда 3 месяца закончатся, вы оформите новый заказ." },
  { question: "Можно оплатить 6 месяцев частями?", answer: "Нет, вся сумма оплачивается сразу." },
  { question: "Premium работает и на телефоне, и на компьютере?", answer: "Да. Он включается для аккаунта и работает на всех устройствах, где вы в него вошли." },
  { question: "У меня два аккаунта. Хватит одного Premium?", answer: "Нет, каждому аккаунту нужен свой Premium." },
  { question: "У меня нет username. Можно купить Premium?", answer: "Сначала создайте username в настройках Telegram. Магазин отправляет Premium именно по нему." },
  { question: "Можно купить 6 месяцев другому человеку?", answer: "Да, укажите его @username. Если Premium у него уже действует, оформить заказ не получится и деньги не спишутся." },
  { question: "Если цена потом вырастет, придётся доплачивать?", answer: "Нет. Оплаченный срок действует до конца." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p><b>If you need Premium for four to six months, buy the 6-month plan rather than the 3-month one.</b> At StarsPaymee, if you pay by QR code or card transfer, 3 months costs {sum(P3, "en")} and 6 months costs {sum(P6, "en")}, so the extra three months cost {sum(DIFF, "en")}. A second 3-month plan bought later would cost another {sum(P3, "en")}. Three months is enough to try Premium, and for seven months or longer there is a 12-month plan.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#farq", label: "What is the difference between 3 and 6 months?" },
          { href: "#necha-oy", label: "How many months do you need?" },
          { href: "#ikki-marta", label: "What if I buy 3 months twice?" },
          { href: "#uch-oy", label: "When is 3 months the better choice?" },
          { href: "#olti-oy", label: "When is 6 months the better choice?" },
          { href: "#olish", label: "How do I buy it?" },
          { href: "#tugaganda", label: "What happens when it ends?" },
        ]}
      />
      <h2 id="farq">What is the difference between 3 and 6 months?</h2>
      <p>Only the length and the price. The features are the same: files up to 4 GB, voice messages turned into text, channels without ads and the rest. The 6-month plan has no extra features.</p>
      <CompareTable
        headers={["Payment method", "3 months", "6 months", "Difference"]}
        rows={priceRows(["QR code, card transfer or store balance", "Click, Payme, Uzum or Paynet"], "en")}
      />
      <p>Paying by QR, one month works out at {sum(P3 / 3, "en")} on the 3-month plan and {sum(P6 / 6, "en")} on the 6-month plan. Each of the three extra months costs only {sum(DIFF / 3, "en")}. Prices were checked on 25 December 2026.</p>
      <p>How you pay matters too: paying with Click, Payme, Uzum or Paynet adds 12% to the price. Six months by QR costs only {sum(P6 - F3, "en")} more than three months with Click. There is also a 12-month plan, and our <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">Premium price guide</Link> covers it.</p>

      <h2 id="necha-oy">How many months do you need?</h2>
      <CompareTable
        headers={["How long you need Premium", "What to take", "By QR or card transfer"]}
        rows={[
          ["Up to 3 months", "3 months", sum(P3, "en")],
          ["4–6 months", "6 months", sum(P6, "en")],
          ["7 months or longer", "12 months", sum(P12, "en")],
        ]}
      />
      <p>What if you need nine months? Six months followed by three costs {sum(NINE, "en")}, while 12 months costs {sum(P12, "en")}. For {sum(P12 - NINE, "en")} more you get another three months.</p>
      <p>We do not sell a one-month plan at the moment. We have <Link href="/blog/ozbekistonda-oylik-premium-uza-humo">a separate article</Link> about that.</p>

      <h2 id="ikki-marta">What if I buy 3 months twice?</h2>
      <p>You pay more. Two 3-month plans cost {sum(2 * P3, "en")} and one 6-month plan costs {sum(P6, "en")}, a difference of {sum(TWICE_EXTRA, "en")}. With Click or Payme the difference grows to {sum(TWICE_EXTRA_ONLINE, "en")}.</p>
      <p>You cannot buy the second one in advance either. While Premium is active on an account, the store says “This account already has Premium” and does not let you order. You have to wait for the first plan to end, and Premium stays off until you buy again. More in <Link href="/blog/telegram-premium-muddatini-uzaytirish">extending Premium</Link>.</p>
      <p>So 3 months is cheaper only if you do not continue afterwards.</p>

      <h2 id="uch-oy">When is 3 months the better choice?</h2>
      <ul>
        <li><b>You are buying Premium for the first time.</b> If you do not like it, you have spent less. Premium that has been delivered is not refundable.</li>
        <li><b>You need it for one task.</b> For example, you share large files during a two-month project.</li>
        <li><b>You will soon move to another Telegram account.</b> A subscription <a href={TG_PREMIUM_FAQ} target="_blank" rel="noopener noreferrer">cannot be moved to it</a>. If you change the number on the same account, Premium stays.</li>
        <li><b>It is a gift for a friend who has never tried Premium.</b> For several friends, see <Link href="/blog/yangi-yilga-telegram-premium-sovga">the total for three and ready-made greetings</Link>.</li>
      </ul>
      <InlineCta text={`3 months of Premium by QR or card transfer: ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="olti-oy">When is 6 months the better choice?</h2>
      <ul>
        <li><b>You have used Premium before</b> and want to keep it.</li>
        <li><b>You run a channel or send large files for work.</b> That need rarely ends after three months.</li>
        <li><b>You may still need Premium after three months.</b></li>
        <li><b>You do not want to place an order every three months.</b></li>
      </ul>
      <InlineCta text={`6 months of Premium by QR or card transfer: ${sum(P6, "en")}`} product={{ kind: "premium", months: 6 }} />

      <h2 id="olish">How do I buy it?</h2>
      <p>Open the store through @StarsPaymee_bot and go to the Premium section. Enter your username or tap “Me”, choose 3 or 6 months and pay. Your Telegram password is not needed. Premium usually arrives 5 seconds to 2 minutes after you pay. If it has not arrived after 15 minutes, send your order number and receipt to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p>To pay by QR, save the code from the store to your phone, open the QR scanner in Click, Payme, Uzum or your bank app and pick the code from the gallery. That way the store adds nothing to the price, even if you pay from the Click app.</p>
      <p>You have 8 minutes to pay by QR or card transfer, and 30 minutes with Click, Payme, Uzum or Paynet. Transfer exactly the amount shown on the screen: with QR or a card transfer it can be slightly below the price in this article.</p>

      <h2 id="tugaganda">What happens when it ends?</h2>
      <p>Premium does not renew itself and nothing is charged to your card. If you buy on 25 December, 3 months ends around 25 March 2027 and 6 months around 25 June. The exact date is in Telegram settings, under “Telegram Premium”. Other ways to find it are in our article on <Link href="/blog/telegram-premium-tugash-sanasini-tekshirish">the end date</Link>.</p>
      <p>Your chats and the files you have already sent stay where they are. Only the Premium features turn off, such as 4 GB uploads and channels without ads.</p>
      <Sources
        label={"Sources"}
        items={[{ href: TG_PREMIUM_FAQ, label: "Telegram Premium FAQ", note: "official page" }]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I take 3 months and pay the difference for 6 later?", answer: "No. The length of an active plan cannot be changed. When the 3 months end, you place a new order." },
  { question: "Can I pay for 6 months in instalments?", answer: "No, the whole amount is paid at once." },
  { question: "Does Premium work on both my phone and my computer?", answer: "Yes. It is turned on for the account and works on every device where you are signed in to it." },
  { question: "I have two accounts. Is one Premium enough?", answer: "No, each account needs its own Premium." },
  { question: "I do not have a username. Can I buy Premium?", answer: "Create a username in Telegram settings first. The store sends Premium to that name." },
  { question: "Can I buy 6 months for someone else?", answer: "Yes, enter their @username. If their Premium is still active, you cannot place the order and nothing is charged." },
  { question: "If the price goes up later, do I pay more?", answer: "No. The time you have paid for runs to the end." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 296,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Taqvimning iyun sahifasi, 30-kun ruchka bilan aylantirib belgilangan",
      ru: "Календарь на июнь, число 30 обведено ручкой",
      en: "June on a paper calendar with the 30th circled in pen",
    },
    credit: { label: "rawpixel (CC0)", href: "https://www.rawpixel.com/image/5943881/free-public-domain-cc0-photo" },
  },
  category: "Premium",
  type: "comparison",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["3 oylik telegram premium","telegram premium 3 oylik","telegram premium 6 oylik","telegram premium 3 oylik narxi","telegram premium 6 oylik narxi","premium necha oylik olish kerak","telegram premium 3 oy","телеграм премиум на 3 месяца","телеграм премиум на 6 месяцев","telegram premium 3 месяца цена","telegram premium 3 months price","telegram premium 6 months price"],
  locales: {
    uz: {
      title: `Telegram Premium: 3 oylikmi, 6 oylikmi? Farqi ${sum(DIFF, "uz")}`,
      excerpt: "Ikki muddatning narxi va farqi, 3 oylikni ikki marta olish nega qimmatroq, kimga qaysi biri mos va muddat qachon tugaydi.",
      metaTitle: { absolute: `Telegram Premium: 3 oylikmi, 6 oylikmi? Farqi ${uzsText(DIFF, "uz")}` },
      metaDescription: `3 oylik Premium ${uzsText(P3, "uz")}, 6 oylik ${uzsText(P6, "uz")}. Qaysi biri sizga mos, 3 oylikni ikki marta olish nega qimmatroq va muddat qachon tugaydi: aniq hisob.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Necha oylik olishni tanladingizmi?",
      ctaBody: "Tugma 6 oylikni ochadi. Do‘konda uni 3 yoki 12 oylikka almashtirsa bo‘ladi.",
      faq: faqUz,
    },
    ru: {
      title: `Telegram Premium на 3 или 6 месяцев: разница ${sum(DIFF, "ru")}`,
      excerpt: "Сколько стоят 3 и 6 месяцев, почему дважды по 3 месяца дороже, кому какой срок подходит и когда он закончится.",
      metaTitle: { absolute: `Telegram Premium на 3 или 6 месяцев: разница ${uzsText(DIFF, "ru")}` },
      metaDescription: `Premium на 3 месяца стоит ${uzsText(P3, "ru")}, на 6 месяцев ${uzsText(P6, "ru")}. Какой срок вам подойдёт, почему дважды по 3 месяца дороже и когда закончится подписка.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выбрали срок?",
      ctaBody: "Кнопка откроет 6 месяцев. В магазине их можно поменять на 3 или 12.",
      faq: faqRu,
    },
    en: {
      title: `Telegram Premium for 3 or 6 months: ${uzsText(DIFF, "en")} apart`,
      excerpt: "The price of both plans and the difference, why buying 3 months twice costs more, who each plan suits and when it ends.",
      metaTitle: { absolute: `Telegram Premium for 3 or 6 months: ${uzsText(DIFF, "en")} apart` },
      metaDescription: `Telegram Premium costs ${uzsText(P3, "en")} for 3 months and ${uzsText(P6, "en")} for 6. Which plan suits you, why buying 3 months twice costs more, and when each ends.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Decided on a plan?",
      ctaBody: "The button opens 6 months. You can switch to 3 or 12 in the store.",
      faq: faqEn,
    },
  },
};
