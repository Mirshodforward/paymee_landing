import { Link } from "@/i18n/navigation";
import {
  CompareTable,
  InfoCard,
  InfoGrid,
  InlineCta,
  KeyFacts,
  Notice,
  Sources,
  Step,
  Steps,
  Toc,
} from "@/components/blog/aeo-blocks";
import { GATEWAY_MARKUP_PERCENT } from "@/lib/products";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "telegram-nft-sovga-ijarasi";

/** Ijara va to‘liq xarid — qaysi biri qachon ma’qul. */
function RentVsBuy({ locale }: { locale: "uz" | "ru" | "en" }) {
  const copy = {
    uz: {
      headers: ["Mezon", "Ijara", "Xarid («NFT bozor»)"],
      rows: [
        ["Xarajat", "Faqat foydalanish vaqti uchun", "Sovg‘aning to‘liq narxi"],
        ["Muddat", "Siz tanlagan kunlar soni", "Cheklanmagan — sizda qoladi"],
        ["Muddat tugagach", "Sovg‘a qaytariladi", "Sovg‘a sizda qoladi"],
        ["Qayta sotish", "Yo‘q — sovg‘a sizniki emas", "Ha, egalik sizda"],
        ["Qachon ma’qul", "Bayram, bir martalik voqea, sinov", "Kolleksiya, uzoq muddatli egalik"],
      ],
    },
    ru: {
      headers: ["Критерий", "Аренда", "Покупка («NFT-маркет»)"],
      rows: [
        ["Затраты", "Только за время использования", "Полная стоимость подарка"],
        ["Срок", "Выбранное вами количество дней", "Не ограничен — остаётся у вас"],
        ["По окончании срока", "Подарок возвращается", "Подарок остаётся у вас"],
        ["Перепродажа", "Нет — подарок не ваш", "Да, владение у вас"],
        ["Когда уместно", "Праздник, разовое событие, проба", "Коллекция, долгое владение"],
      ],
    },
    en: {
      headers: ["Criterion", "Renting", "Buying (NFT market)"],
      rows: [
        ["Cost", "Only for the time you use it", "The gift’s full price"],
        ["Term", "However many days you choose", "Unlimited — it stays yours"],
        ["When the term ends", "The gift goes back", "The gift stays with you"],
        ["Reselling", "No — the gift is not yours", "Yes, you own it"],
        ["When it fits", "A holiday, a one-off event, a trial", "A collection, long-term ownership"],
      ],
    },
  }[locale];

  return (
    <CompareTable
      headers={copy.headers}
      rows={copy.rows.map(([a, b, c]) => [<strong key="a">{a}</strong>, b, c])}
    />
  );
}

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash»ni bosing. Bot shaxsiy havola beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "«Gift ijara» bo‘limiga kiring", text: "U bosh sahifada turadi. Katalogdagi har bir giftda bir kunlik narxi yozilgan." },
  { name: "Giftni tanlang", text: "Kolleksiya, model va fon bo‘yicha filtrlab qidirsangiz bo‘ladi." },
  { name: "Kunlarni belgilang", text: "«1 oy», «3 oy», «MAX» yoki «Boshqa muddat»ni bosing. «Jami» qatori kunlar soniga qarab o‘zgaradi, unga «Bir martalik ustama» ham kiradi." },
  { name: "Telegram profilingizni ulang", text: "Birinchi ijarada «Profilni ulab davom etish»ni, keyin «Havolani ochish»ni bosing. Telegram «Log in to fragment.com» deb so‘raydi, shuni tasdiqlang. Havola 1 daqiqa ishlaydi. So‘rovni o‘zingiz boshlamagan bo‘lsangiz, tasdiqlamang. Keyingi safar bu qadam qaytarilmaydi." },
  { name: "To‘lang", text: "So‘mda yoki rublda (СБП) to‘laysiz. Yakuniy summa to‘lashdan oldin ko‘rinadi." },
  { name: "Profilingizni ko‘ring", text: "Gift odatda bir-ikki daqiqada «Sovg‘alar» bo‘limida chiqadi. Muddat tugagach, o‘zi qaytib ketadi." },
];

function UzAnswer() {
  return (
    <p>
      NFT sovg‘a ijarasi — kolleksion sovg‘ani <b>butunlay sotib olmasdan</b>, tanlangan muddatga olib turish.
      Siz sovg‘aning to‘liq narxini emas, faqat <b>foydalanish muddati haqini</b> to‘laysiz; muddat tugagach
      sovg‘a qaytariladi. Bu Telegramning o‘z funksiyasi emas — <b>@StarsPaymee_bot</b> xizmati.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <Notice label="Holat — 2026-yil dekabr">
        <p>
          NFT ijarasi ishlaydi. Sovg‘ani butunlay o‘zingizniki qilmoqchi bo‘lsangiz, do‘kondagi{" "}
          <Link href="/blog/starspaymee-nft-market">«NFT bozor»</Link> bo‘limini oching.
        </p>
      </Notice>

      <Toc
        label="Mundarija"
        items={[
          { href: "#nima", label: "Ijara nima degani" },
          { href: "#taqqos", label: "Ijara va xarid — taqqoslash" },
          { href: "#kimga", label: "Kimga mos keladi" },
          { href: "#qadamlar", label: "Qanday ijaraga olinadi" },
          { href: "#tugilgan-kun", label: "Tug‘ilgan kun uchun necha kunga olish kerak?" },
          { href: "#tolov", label: "To‘lov usullari" },
          { href: "#bilish", label: "Oldindan bilib qo‘yish kerak" },
        ]}
      />

      <p>
        Kolleksion NFT sovg‘alar profil va yozishmalarda ajralib turishning ommabop yo‘liga aylandi. Muammo
        bitta: noyob sovg‘ani butunlay sotib olish ko‘pincha qimmat. Ijara aynan shu holat uchun — sovg‘a
        kerak, lekin uzoq muddatga emas.
      </p>

      <h2 id="nima">«NFT sovg‘a ijarasi» nima degani</h2>
      <p>
        Oddiy qilib aytganda: siz sovg‘ani abadiy sotib olmaysiz, balki <b>vaqtinchalik foydalanishga</b>{" "}
        olasiz, masalan, bir necha kunga yoki bir haftaga. Ijara muddati davomida u sizda oddiy NFT sovg‘a kabi
        ko‘rinadi, muddat tugagach esa qaytariladi.
      </p>
      <KeyFacts label="Odatda qanday holatlarda kerak bo‘ladi">
        <li>Bayram yoki tug‘ilgan kunga noyob sovg‘a bilan bir marta ajralib turish.</li>
        <li>Profilni qisqa muddatga nufuzli ko‘rinishga keltirish.</li>
        <li>Butunlay sotib olishdan oldin NFT sovg‘ani sinab ko‘rish.</li>
        <li>Qisqa vaqtga kerak bo‘lgan narsaga katta summa sarflamaslik.</li>
      </KeyFacts>

      <h2 id="taqqos">Ijara va to‘liq xarid — nimasi bilan farq qiladi</h2>
      <RentVsBuy locale="uz" />
      <p>
        Asosiy farq egalikda: ijarada sovg‘a <b>sizniki bo‘lmaydi</b>, shuning uchun uni sotish, boshqa odamga
        o‘tkazish yoki blokcheynga chiqarish mumkin emas. Sizga aynan egalik kerak bo‘lsa, do‘kondagi{" "}
        <Link href="/blog/starspaymee-nft-market">«NFT bozor»</Link>dan sotib oling.
      </p>

      <h2 id="kimga">Kimga mos keladi</h2>
      <InfoGrid>
        <InfoCard emoji="🎂" title="Bayram uchun">
          Tug‘ilgan kuningizda profilingizda noyob gift tursin, uni butunlay sotib olish shart emas.
        </InfoCard>
        <InfoCard emoji="🔍" title="Sinab ko‘rmoqchilarga">
          NFT sovg‘alarga qiziqasiz, lekin hali sotib olishga tayyor emassiz.
        </InfoCard>
        <InfoCard emoji="💰" title="Byudjetni tejaganlarga">
          Qisqa muddatga kerak narsa uchun to‘liq narx to‘lash shart emas.
        </InfoCard>
      </InfoGrid>

      <h2 id="qadamlar">Qanday ijaraga olinadi</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>

      <InlineCta text="Noyob sovg‘ani muddatga oling — to‘liq narxsiz." />

      <h2 id="tugilgan-kun">Tug‘ilgan kun uchun necha kunga olish kerak?</h2>
      <p>Bitta kechaga bir kunlik ijara yetadi, faqat uni bayram kunining o‘zida boshlang. 1 kun 24 soatni anglatadi va gift faollashgan paytdan sanaladi. Bayram shanba soat 20:00 da bo‘lsa:</p>
      <CompareTable
        headers={["Ijara boshlandi", "1 kunlik ijara tugaydi", "Kechki bayramga yetadimi"]}
        rows={[
          ["Juma 15:00", "Shanba 15:00", "Yo‘q, 5 soat oldin tugaydi"],
          ["Shanba 09:00", "Yakshanba 09:00", "Ha, tungi tabriklarga ham"],
          ["Shanba 19:30", "Yakshanba 19:30", "Ha, lekin tekshirishga vaqt kam qoladi"],
        ]}
      />
      <p>Juma kechqurundan yakshanbagacha tursin desangiz, 2 kun oling. Ayrim giftlarning eng qisqa muddati bir kundan uzun bo‘ladi, buni gift sahifasida ko‘rasiz. Bayram cho‘zilsa, «Tarix» ichidagi «Uzaytirish» tugmasi bilan kun qo‘shasiz.</p>

      <h2 id="tolov">To‘lov usullari</h2>
      <KeyFacts label="Qabul qilinadigan usullar">
        <li>
          <b>QR-kod, UzCard yoki HUMO’dan karta o‘tkazmasi, do‘kondagi balans:</b> narxga hech narsa qo‘shilmaydi.
        </li>
        <li>
          <b>Click, Payme, Uzum va Paynet:</b> narxga {GATEWAY_MARKUP_PERCENT}% qo‘shiladi.
        </li>
        <li>
          <b>СБП:</b> rublda to‘lash uchun.
        </li>
        <li>Xalqaro karta talab qilinmaydi.</li>
      </KeyFacts>
      <p>
        Har bir usulning qadamlari{" "}
        <Link href="/blog/nft-ijara-click-payme-orqali-tolash">ijara to‘lovi haqidagi maqolada</Link> yozilgan.
      </p>

      <h2 id="bilish">Buyurtmadan oldin bilib qo‘yish kerak</h2>
      <p>Ijara xaridga o‘xshamaydi, shuning uchun bir necha jihatni oldindan aniqlab olgan ma’qul:</p>
      <KeyFacts label="To‘rt jihat">
        <li>
          <b>Sovg‘a sizniki bo‘lmaydi.</b> Uni sotish, o‘tkazish yoki TON’ga chiqarish mumkin emas — muddat
          oxirida u qaytariladi.
        </li>
        <li>
          <b>Muddatni aniq tanlang.</b> 1 kun 24 soat, u gift faollashgan paytdan sanaladi. Ijara bayram oxirigacha
          yetishini tekshiring.
        </li>
        <li>
          <b>Katalog o‘zgarib turadi.</b> Ijaraga beriladigan sovg‘alar ro‘yxati doimiy emas — kerakli gift bugun
          bor, ertaga bo‘lmasligi mumkin.
        </li>
        <li>
          <b>Kolleksion sovg‘alarda o‘tkazish qoidalari bor.</b> Telegram hujjatida ayrim sovg‘alar uchun eng
          erta o‘tkazish sanasi ko‘rsatilgan, shuning uchun har bir gift ijaraga tushavermaydi.
        </li>
      </KeyFacts>

      <p>
        Batafsil: <Link href="/blog/telegram-nft-gift-nima">NFT Gift nima</Link>,{" "}
        <Link href="/blog/telegram-sovga-va-nft-sovga-sotib-olish">oddiy va NFT sovg‘alar xaridi</Link>,{" "}
        <Link href="/blog/telegram-gift-price">sovg‘a narxi nimaga bog‘liq</Link>.
      </p>

      <Sources
        label="Manbalar"
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "core.telegram.org/api/gifts", note: "sovg‘a o‘tkazish qoidalari" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "ijara katalogi va buyurtma" },
        ]}
      />
    </>
  );
}

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Зайдите в «Аренду подарков»", text: "Раздел находится на главной странице. У каждого подарка в каталоге указана цена за день." },
  { name: "Выберите подарок", text: "Каталог можно отфильтровать по коллекции, модели и фону." },
  { name: "Укажите срок", text: "Нажмите «1 мес.», «3 мес.», «МАКС» или «Другой срок». Строка «Итого» меняется вместе с числом дней, в неё входит и «Разовая наценка»." },
  { name: "Подключите профиль Telegram", text: "При первой аренде нажмите «Подключить профиль и продолжить», затем «Открыть ссылку». Telegram спросит «Log in to fragment.com», подтвердите вход. Ссылка действует 1 минуту. Если вы сами ничего не запускали, не подтверждайте. В следующий раз этот шаг не понадобится." },
  { name: "Оплатите", text: "Платите в сумах или в рублях (СБП). Итоговая сумма видна до оплаты." },
  { name: "Откройте свой профиль", text: "Подарок обычно появляется в разделе подарков через минуту-две. Когда срок закончится, он вернётся сам." },
];

function RuAnswer() {
  return (
    <p>
      Аренда NFT-подарка — это возможность взять коллекционный подарок <b>во временное пользование</b>, не
      покупая его насовсем. Вы платите не полную стоимость подарка, а только за <b>время пользования</b>; по
      окончании срока подарок возвращается. Это не встроенная функция Telegram, а услуга{" "}
      <b>@StarsPaymee_bot</b>.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <Notice label="Статус — декабрь 2026">
        <p>
          Аренда NFT работает. Если подарок нужен насовсем, откройте в магазине раздел{" "}
          <Link href="/blog/starspaymee-nft-market">«NFT-маркет»</Link>.
        </p>
      </Notice>

      <Toc
        label="Содержание"
        items={[
          { href: "#nima", label: "Что значит аренда" },
          { href: "#taqqos", label: "Аренда и покупка — сравнение" },
          { href: "#kimga", label: "Кому подойдёт" },
          { href: "#qadamlar", label: "Как взять в аренду" },
          { href: "#tugilgan-kun", label: "На сколько дней брать ко дню рождения" },
          { href: "#tolov", label: "Способы оплаты" },
          { href: "#bilish", label: "Что знать заранее" },
        ]}
      />

      <p>
        Коллекционные NFT-подарки стали заметным способом выделиться в профиле и переписке. Проблема одна:
        купить редкий подарок насовсем часто дорого. Аренда — как раз для случая, когда подарок нужен, но не
        навсегда.
      </p>

      <h2 id="nima">Что значит «аренда NFT-подарка»</h2>
      <p>
        Простыми словами: вы не покупаете подарок навсегда, а берёте его <b>во временное пользование</b> —
        например, на несколько дней или на неделю. Всё это время он отображается у вас как обычный NFT-гифт, а
        по окончании срока возвращается.
      </p>
      <KeyFacts label="Когда это обычно нужно">
        <li>Один раз блеснуть редким подарком к празднику или дню рождения.</li>
        <li>Ненадолго придать профилю статусный вид.</li>
        <li>Попробовать NFT-гифт до того, как покупать его насовсем.</li>
        <li>Не тратить крупную сумму на вещь, которая нужна ненадолго.</li>
      </KeyFacts>

      <h2 id="taqqos">Чем аренда отличается от полной покупки</h2>
      <RentVsBuy locale="ru" />
      <p>
        Главное отличие во владении: при аренде подарок <b>вам не принадлежит</b>, поэтому продать, передать
        или вывести его в блокчейн нельзя. Если нужно именно владение, купите подарок в разделе{" "}
        <Link href="/blog/starspaymee-nft-market">«NFT-маркет»</Link> магазина.
      </p>

      <h2 id="kimga">Кому подойдёт</h2>
      <InfoGrid>
        <InfoCard emoji="🎂" title="К празднику">
          Редкий подарок в вашем профиле на день рождения, и покупать его насовсем не нужно.
        </InfoCard>
        <InfoCard emoji="🔍" title="Тем, кто присматривается">
          Интересуетесь NFT-подарками, но покупать пока не готовы.
        </InfoCard>
        <InfoCard emoji="💰" title="Экономящим бюджет">
          За вещь, нужную ненадолго, не обязательно платить полную цену.
        </InfoCard>
      </InfoGrid>

      <h2 id="qadamlar">Как взять подарок в аренду</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>

      <InlineCta text="Возьмите редкий подарок на срок — без полной стоимости." />

      <h2 id="tugilgan-kun">На сколько дней брать подарок ко дню рождения</h2>
      <p>На один вечер хватит аренды на день, только начните её в день праздника. 1 день — это 24 часа с момента, когда подарок активирован. Если праздник в субботу в 20:00:</p>
      <CompareTable
        headers={["Начало аренды", "Конец аренды на 1 день", "Хватит ли на вечер"]}
        rows={[
          ["Пятница, 15:00", "Суббота, 15:00", "Нет, закончится за 5 часов до праздника"],
          ["Суббота, 09:00", "Воскресенье, 09:00", "Да, и на ночные поздравления тоже"],
          ["Суббота, 19:30", "Воскресенье, 19:30", "Да, но на проверку останется мало времени"],
        ]}
      />
      <p>Если подарок нужен с вечера пятницы до воскресенья, берите 2 дня. У некоторых подарков минимальный срок больше одного дня, это видно на странице подарка. Если праздник затянется, добавьте дни кнопкой «Продлить» в разделе «История».</p>

      <h2 id="tolov">Способы оплаты</h2>
      <KeyFacts label="Принимаемые способы">
        <li>
          <b>QR-код, перевод с UzCard или HUMO, баланс магазина:</b> к цене ничего не добавляется.
        </li>
        <li>
          <b>Click, Payme, Uzum и Paynet:</b> к цене добавляется {GATEWAY_MARKUP_PERCENT}%.
        </li>
        <li>
          <b>СБП:</b> для оплаты в рублях.
        </li>
        <li>Иностранная карта не требуется.</li>
      </KeyFacts>
      <p>
        Шаги для каждого способа описаны в статье{" "}
        <Link href="/blog/nft-ijara-click-payme-orqali-tolash">об оплате аренды</Link>.
      </p>

      <h2 id="bilish">Что стоит знать до заказа</h2>
      <p>Аренда — не покупка, поэтому несколько моментов лучше прояснить заранее:</p>
      <KeyFacts label="Четыре момента">
        <li>
          <b>Подарок вам не принадлежит.</b> Продать, передать или вывести его в TON нельзя — в конце срока он
          возвращается.
        </li>
        <li>
          <b>Выбирайте срок точно.</b> 1 день — это 24 часа с момента активации. Проверьте, что аренды хватит до
          конца праздника.
        </li>
        <li>
          <b>Каталог меняется.</b> Список доступных для аренды подарков не постоянен — нужный гифт есть
          сегодня и может отсутствовать завтра.
        </li>
        <li>
          <b>У коллекционных подарков есть правила передачи.</b> В документации Telegram для части подарков
          указана самая ранняя дата передачи, поэтому в аренду попадает не каждый гифт.
        </li>
      </KeyFacts>

      <p>
        Подробнее: <Link href="/blog/telegram-nft-gift-nima">что такое NFT Gift</Link>,{" "}
        <Link href="/blog/telegram-sovga-va-nft-sovga-sotib-olish">покупка обычных и NFT-подарков</Link>,{" "}
        <Link href="/blog/telegram-gift-price">от чего зависит цена подарка</Link>.
      </p>

      <Sources
        label="Источники"
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "core.telegram.org/api/gifts", note: "правила передачи подарков" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "каталог аренды и заказ" },
        ]}
      />
    </>
  );
}

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal link and the store opens in your browser. Do not forward the link." },
  { name: "Go to “Gift rental”", text: "The section is on the home page. Every gift in the catalogue shows its price per day." },
  { name: "Choose a gift", text: "You can filter by collection, model and backdrop." },
  { name: "Set the period", text: "Tap “1 mo”, “3 mo”, “MAX” or “Custom”. The “Total” changes with the number of days and includes a “One-time fee”." },
  { name: "Connect your Telegram profile", text: "On your first rental, tap “Connect your profile to continue”, then “Open link”. Telegram asks “Log in to fragment.com”: confirm it. The link works for 1 minute. If you did not start this yourself, do not confirm. You will not need this step again." },
  { name: "Pay", text: "Pay in so‘m or in roubles (SBP). You see the final amount before you pay." },
  { name: "Check your profile", text: "The gift usually appears among your gifts within a minute or two. When the term ends, it goes back by itself." },
];

function EnAnswer() {
  return (
    <p>
      Renting an NFT gift means taking a collectible <b>for a set period</b> instead of buying it outright. You
      pay for the <b>time you use it</b> rather than the gift’s full price, and the gift returns when the term
      ends. This is not a built-in Telegram feature — it is a <b>@StarsPaymee_bot</b> service.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <Notice label="Status — December 2026">
        <p>
          NFT rental is live. If you want to own the gift outright, open the store’s{" "}
          <Link href="/blog/starspaymee-nft-market">NFT market</Link>.
        </p>
      </Notice>

      <Toc
        label="Contents"
        items={[
          { href: "#nima", label: "What renting means" },
          { href: "#taqqos", label: "Renting versus buying" },
          { href: "#kimga", label: "Who it suits" },
          { href: "#qadamlar", label: "How to rent one" },
          { href: "#tugilgan-kun", label: "How many days for a birthday?" },
          { href: "#tolov", label: "Payment methods" },
          { href: "#bilish", label: "What to know first" },
        ]}
      />

      <p>
        Collectible NFT gifts have become a popular way to stand out in a profile or a chat. There is one
        catch: buying a rare gift outright is often expensive. Renting fits exactly the case where you want the
        gift, but not forever.
      </p>

      <h2 id="nima">What “renting an NFT gift” means</h2>
      <p>
        Put simply: you do not buy the gift permanently — you take it <b>for temporary use</b>, for a few days
        or a week. Throughout that time it shows on your account like any NFT gift, and when the term ends it
        goes back.
      </p>
      <KeyFacts label="When people usually want it">
        <li>To show off a rare gift once, for a holiday or a birthday.</li>
        <li>To make a profile look more impressive for a short while.</li>
        <li>To try an NFT gift before committing to buying it.</li>
        <li>To avoid spending a large sum on something needed only briefly.</li>
      </KeyFacts>

      <h2 id="taqqos">How renting differs from buying outright</h2>
      <RentVsBuy locale="en" />
      <p>
        The key difference is ownership: with a rental the gift <b>is not yours</b>, so it cannot be sold,
        transferred or withdrawn to the blockchain. If ownership is what you actually want, buy the gift on the
        store’s <Link href="/blog/starspaymee-nft-market">NFT market</Link>.
      </p>

      <h2 id="kimga">Who it suits</h2>
      <InfoGrid>
        <InfoCard emoji="🎂" title="For an occasion">
          A rare gift on your profile for your birthday, without buying it outright.
        </InfoCard>
        <InfoCard emoji="🔍" title="For the curious">
          You are interested in NFT gifts but not ready to buy one yet.
        </InfoCard>
        <InfoCard emoji="💰" title="For tight budgets">
          Something needed briefly does not have to cost the full price.
        </InfoCard>
      </InfoGrid>

      <h2 id="qadamlar">How to rent a gift</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>

      <InlineCta text="Take a rare gift for a period — without the full price." />

      <h2 id="tugilgan-kun">How many days do you need for a birthday?</h2>
      <p>One day is enough for a single evening, as long as you start the rental on the day of the party. One day means 24 hours from the moment the gift is activated. If the party is on Saturday at 20:00:</p>
      <CompareTable
        headers={["Rental starts", "A 1-day rental ends", "Is it enough for the evening?"]}
        rows={[
          ["Friday 15:00", "Saturday 15:00", "No, it ends 5 hours too early"],
          ["Saturday 09:00", "Sunday 09:00", "Yes, late-night wishes included"],
          ["Saturday 19:30", "Sunday 19:30", "Yes, but there is little time to check it"],
        ]}
      />
      <p>If you want the gift from Friday evening until Sunday, take 2 days. Some gifts have a minimum term longer than one day, which is shown on the gift’s page. If the party goes on, add days with the “Extend” button under “History”.</p>

      <h2 id="tolov">Payment methods</h2>
      <KeyFacts label="Accepted methods">
        <li>
          <b>QR code, transfer from UzCard or HUMO, store balance:</b> nothing is added to the price.
        </li>
        <li>
          <b>Click, Payme, Uzum and Paynet:</b> {GATEWAY_MARKUP_PERCENT}% is added to the price.
        </li>
        <li>
          <b>SBP:</b> for paying in roubles.
        </li>
        <li>No international card required.</li>
      </KeyFacts>
      <p>
        The steps for each method are in our article on{" "}
        <Link href="/blog/nft-ijara-click-payme-orqali-tolash">paying for a rental</Link>.
      </p>

      <h2 id="bilish">What to know before ordering</h2>
      <p>Renting is not buying, so a few points are worth settling in advance:</p>
      <KeyFacts label="Four points">
        <li>
          <b>The gift is not yours.</b> It cannot be sold, transferred or withdrawn to TON — at the end of the
          term it returns.
        </li>
        <li>
          <b>Pick the term carefully.</b> One day is 24 hours from activation, so make sure the rental lasts until
          the party ends.
        </li>
        <li>
          <b>The catalogue changes.</b> What is available to rent is not fixed — a gift that is there today may
          not be tomorrow.
        </li>
        <li>
          <b>Collectibles have transfer rules.</b> Telegram’s documentation sets an earliest transfer date for
          some gifts, so not every gift can be rented.
        </li>
      </KeyFacts>

      <p>
        More: <Link href="/blog/telegram-nft-gift-nima">what an NFT Gift is</Link>,{" "}
        <Link href="/blog/telegram-sovga-va-nft-sovga-sotib-olish">buying regular and NFT gifts</Link>,{" "}
        <Link href="/blog/telegram-gift-price">what a gift’s price depends on</Link>.
      </p>

      <Sources
        label="Sources"
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "core.telegram.org/api/gifts", note: "gift transfer rules" },
          { href: "https://t.me/StarsPaymee_bot", label: "@StarsPaymee_bot", note: "rental catalogue and ordering" },
        ]}
      />
    </>
  );
}

const uzFaq = [
  {
    question: "NFT sovg‘a ijarasi nima?",
    answer:
      "Kolleksion sovg‘ani butunlay sotib olmasdan, tanlangan muddatga olib turish. Muddat tugagach sovg‘a qaytariladi.",
  },
  {
    question: "Ijara xariddan arzonmi?",
    answer:
      "Qisqa muddatga ha: sovg‘aning to‘liq narxini emas, faqat foydalanish muddati haqini to‘laysiz. Aniq narx sovg‘aga va kunlar soniga bog‘liq.",
  },
  {
    question: "Ijaradagi sovg‘ani sota olamanmi?",
    answer: "Yo‘q. Sovg‘a sizniki emas, shuning uchun sotish, o‘tkazish yoki TON’ga chiqarish mumkin emas.",
  },
  {
    question: "Muddat tugagach nima bo‘ladi?",
    answer: "Sovg‘a avtomatik qaytariladi va profilingizda ko‘rinmay qoladi.",
  },
  {
    question: "Har qanday NFT sovg‘ani ijaraga olsa bo‘ladimi?",
    answer:
      "Yo‘q. Katalog o‘zgarib turadi, bundan tashqari Telegram qoidalariga ko‘ra ayrim sovg‘alarda o‘tkazish uchun eng erta sana bo‘lishi mumkin.",
  },
  {
    question: "To‘lov qanday usullarda qabul qilinadi?",
    answer: `So‘mda: QR-kod, UzCard yoki HUMO’dan karta o‘tkazmasi, do‘kondagi balans, Click, Payme, Uzum va Paynet. Oxirgi to‘rttasida narxga ${GATEWAY_MARKUP_PERCENT}% qo‘shiladi. Rublda СБП bor.`,
  },
  {
    question: "Ijaradagi sovg‘a qachon ko‘rinadi?",
    answer:
      "Telegram profilingiz ulangan bo‘lsa, odatda to‘lovdan keyin bir-ikki daqiqada: ijara 30–60 soniyada faollashadi, gift 10–40 soniyada profilingizga qo‘yiladi. Natijasi botga ham yoziladi.",
  },
  {
    question: "Ijara muddatini uzaytirsam bo‘ladimi?",
    answer: "Ha, muddat tugamagan bo‘lsa. Ijara sahifasida «Tarix»ni oching, giftni topib, «Uzaytirish»ni bosing. Buni oxirgi soatga qoldirmang: uzaytirish vaqtincha yopiq bo‘lishi mumkin.",
  },
  {
    question: "Bu Telegramning o‘z funksiyasimi?",
    answer: "Yo‘q. Bu — @StarsPaymee_bot xizmati; Telegramda ijara degan alohida rasmiy funksiya yo‘q.",
  },
];

const ruFaq = [
  {
    question: "Что такое аренда NFT-подарка?",
    answer:
      "Это возможность взять коллекционный подарок на выбранный срок, не покупая насовсем. По окончании срока подарок возвращается.",
  },
  {
    question: "Аренда дешевле покупки?",
    answer:
      "На короткий срок да: вы платите не полную стоимость подарка, а только за время пользования. Точная цена зависит от подарка и числа дней.",
  },
  {
    question: "Можно ли продать арендованный подарок?",
    answer: "Нет. Подарок вам не принадлежит, поэтому продать, передать или вывести в TON его нельзя.",
  },
  {
    question: "Что происходит по окончании срока?",
    answer: "Подарок автоматически возвращается и перестаёт отображаться в вашем профиле.",
  },
  {
    question: "Любой ли NFT-подарок можно арендовать?",
    answer:
      "Нет. Каталог меняется, и, кроме того, по правилам Telegram у части подарков может быть задана самая ранняя дата передачи.",
  },
  {
    question: "Какие способы оплаты принимаются?",
    answer: `В сумах: QR-код, перевод с UzCard или HUMO, баланс магазина, Click, Payme, Uzum и Paynet. При оплате последними четырьмя к цене добавляется ${GATEWAY_MARKUP_PERCENT}%. В рублях есть СБП.`,
  },
  {
    question: "Когда арендованный подарок появится?",
    answer:
      "Если профиль Telegram подключён, обычно через минуту-две после оплаты: аренда активируется за 30–60 секунд, ещё 10–40 секунд подарок ставится на профиль. Результат придёт и в бот.",
  },
  {
    question: "Можно ли продлить аренду?",
    answer: "Да, пока срок не закончился. Откройте на странице аренды «Историю», найдите подарок и нажмите «Продлить». Не тяните до последнего часа: продление может быть временно закрыто.",
  },
  {
    question: "Это встроенная функция Telegram?",
    answer: "Нет. Это услуга @StarsPaymee_bot; отдельной официальной функции аренды в Telegram нет.",
  },
];

const enFaq = [
  {
    question: "What is NFT gift rental?",
    answer:
      "Taking a collectible gift for a chosen period instead of buying it outright. When the term ends, the gift returns.",
  },
  {
    question: "Is renting cheaper than buying?",
    answer:
      "For a short term, yes: you pay for the time you use it rather than the gift’s full price. The exact price depends on the gift and the number of days.",
  },
  {
    question: "Can I sell a rented gift?",
    answer: "No. The gift is not yours, so it cannot be sold, transferred or withdrawn to TON.",
  },
  { question: "What happens when the term ends?", answer: "The gift returns automatically and stops showing on your profile." },
  {
    question: "Can any NFT gift be rented?",
    answer:
      "No. The catalogue changes, and Telegram's rules set an earliest transfer date for some gifts.",
  },
  {
    question: "Which payment methods are accepted?",
    answer: `In so‘m: QR code, transfer from UzCard or HUMO, store balance, Click, Payme, Uzum and Paynet. The last four add ${GATEWAY_MARKUP_PERCENT}% to the price. In roubles: SBP.`,
  },
  {
    question: "When does the rented gift appear?",
    answer:
      "If your Telegram profile is connected, usually within a minute or two of paying: the rental activates in 30–60 seconds, and the gift is placed on your profile 10–40 seconds later. The bot sends you the result as well.",
  },
  {
    question: "Can a rental be extended?",
    answer: "Yes, as long as the term has not ended. Open “History” on the rental page, find the gift and tap “Extend”. Do not leave it to the last hour, because extending may be temporarily closed.",
  },
  {
    question: "Is this a built-in Telegram feature?",
    answer: "No. It is a @StarsPaymee_bot service; Telegram has no separate official rental feature.",
  },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Gifts",
  type: "info",
  datePublished: "2026-09-08",
  dateModified: "2026-12-24",
  keywords: [
    "telegram nft sovga ijarasi",
    "nft gift ijaraga olish",
    "telegram sovga ijara narxi",
    "arzon nft sovga telegram",
    "аренда nft подарков telegram",
    "арендовать подарок телеграм",
  ],
  locales: {
    uz: {
      title: "Telegramda NFT sovg‘a ijarasi: noyob gift’ni arzon va muddatga olish",
      excerpt:
        "Kolleksion sovg‘ani butunlay sotib olmasdan muddatga olish: ijara va xarid farqi, kimga mos, qadamlar, to‘lov usullari va oldindan bilish kerak bo‘lgan cheklovlar.",
      metaTitle: "Telegramda NFT sovg‘a ijarasi — muddatga olish",
      metaDescription:
        "NFT sovg‘a ijarasi: to‘liq narxsiz noyob gift, ijara va xarid farqi, qadam-baqadam buyurtma, so‘mda to‘lov va egalikka oid cheklovlar.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Noyob sovg‘ani sinab ko‘ring",
      ctaBody: "@StarsPaymee_bot — ijara katalogi, so‘mda to‘lov va tezkor yetkazish.",
      faq: uzFaq,
    },
    ru: {
      title: "Аренда NFT-подарков в Telegram: редкий подарок дешевле и на срок",
      excerpt:
        "Как взять коллекционный подарок на время, не покупая насовсем: чем аренда отличается от покупки, кому подойдёт, шаги, оплата и важные ограничения.",
      metaTitle: "Аренда NFT-подарков в Telegram — взять на срок",
      metaDescription:
        "Аренда NFT-подарков: редкий гифт без полной стоимости, отличие от покупки, пошаговый заказ, оплата в сумах и ограничения по владению.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Попробуйте редкий подарок",
      ctaBody: "@StarsPaymee_bot — каталог аренды, оплата в сумах и быстрая выдача.",
      faq: ruFaq,
    },
    en: {
      title: "Renting NFT gifts on Telegram: a rare gift for less, for a while",
      excerpt:
        "Taking a collectible for a set period instead of buying it: how renting differs from buying, who it suits, the steps, payment and the limits to know first.",
      metaTitle: "Renting NFT gifts on Telegram — take one for a term",
      metaDescription:
        "NFT gift rental: a rare gift without the full price, how it differs from buying, step-by-step ordering, payment in so‘m and ownership limits.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Try a rare gift",
      ctaBody: "@StarsPaymee_bot — rental catalogue, payment in so‘m and fast delivery.",
      faq: enFaq,
    },
  },
};
