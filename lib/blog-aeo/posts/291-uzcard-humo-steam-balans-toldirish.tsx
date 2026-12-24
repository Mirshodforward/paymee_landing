import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";
import { gatewayPriceUzs, steamPriceUzs, GATEWAY_MARKUP_PERCENT, STEAM_MAX_USD, STEAM_MIN_USD } from "@/lib/products";
import { uzsText } from "./_gampay-shared";

const SLUG = "uzcard-humo-steam-balans-toldirish";

/**
 * UzCard yoki HUMO bilan Steam balansini to‘ldirish: $5 necha so‘m?
 *
 * Qo‘lda qayta yozilgan (2026-12-24). «Steam balans yetmayapti» (№283) maqolasining hisob qismi shu yerga ko‘chdi.
 * Niyat: Visa kartasi yo‘q odam Steam hamyonini mahalliy karta bilan to‘ldirmoqchi va necha so‘m ketishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   https://partner.steamgames.com/doc/store/pricing/currencies
 *   https://store.steampowered.com/subscriber_agreement/
 *   Do‘kon: kurs, eng kam va eng ko‘p summa, login qoidasi, to‘lov haqi, 120 000 so‘m chegarasi va tugma nomlari
 *   (web.starstg.uz matnlari uch tilda, ochiq /api/payment-methods, bot narx sozlamasi).
 *
 * NARXLAR qo‘lda yozilmagan: `lib/products.ts` dagi kurs o‘zgarsa, matn, jadval va sarlavha birga o‘zgaradi.
 */

const CURRENCY_DOC = "https://partner.steamgames.com/doc/store/pricing/currencies";
const STEAM_SSA = "https://store.steampowered.com/subscriber_agreement/";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

type L = "uz" | "ru" | "en";
/** Telefonda «65 000 so‘m» ikki qatorga bo‘linib ketmasin. */
const butun = (s: string) => s.replace(/ /g, "\u00a0");
/** QR, karta o‘tkazmasi yoki balansdan. `meta` — sarlavha va tavsif uchun, oddiy bo‘sh joy bilan. */
const meta = (usd: number, l: L) => uzsText(steamPriceUzs(usd), l);
const som = (usd: number, l: L) => butun(meta(usd, l));
/** Click, Payme, Uzum yoki Paynet orqali. */
const onlayn = (usd: number, l: L) => butun(uzsText(gatewayPriceUzs(steamPriceUzs(usd)), l));
const haq5 = (l: L) => butun(uzsText(gatewayPriceUzs(steamPriceUzs(5)) - steamPriceUzs(5), l));

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash» tugmasini bosing. Bot shaxsiy kirish havolasini beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "Steam’ni tanlang", text: "U «O‘yinlar» bo‘limida turadi." },
  { name: "Loginni yozing", text: "E-pochta yoki profil nomi emas, aynan Steam login kerak. Yozib bo‘lgach, har bir harfni Steam’dagi bilan solishtiring." },
  { name: "Dollarni tanlang", text: "$1, $3, $5 va $10 tugmalari tayyor turadi. Boshqa summani sentigacha o‘zingiz yozasiz, so‘mdagi narxi yonida chiqadi." },
  { name: "UzCard yoki HUMO’dan to‘lang", text: "To‘lov usullaridan karta o‘tkazmasini tanlang. Bank ilovangizdan buyurtmadagi karta raqamiga ko‘rsatilgan summani aynan yuboring." },
  { name: "Hamyonni tekshiring", text: "Pul odatda bir daqiqada tushadi. Do‘konda «Hamyon to‘ldirildi» yozuvi chiqadi, Steam’da esa ismingiz yonidagi balans o‘zgaradi." },
];

function UzAnswer() {
  return <p><b>Ha, UzCard yoki HUMO yetadi, Visa kerak emas.</b> StarsPaymee do‘konida Steam loginingizni yozasiz, dollarni tanlaysiz va so‘mda to‘laysiz. Hozir $1 uchun {som(1, "uz")}, ya’ni $5 uchun <b>{som(5, "uz")}</b>. Pul odatda bir daqiqada hamyonga tushadi. Steam paroli so‘ralmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#narx", label: "$1, $5 va $10 necha so‘m turadi?" },
          { href: "#qadamlar", label: "UzCard yoki HUMO bilan to‘ldirish: 6 qadam" },
          { href: "#login", label: "Steam login qayerda yozilgan?" },
          { href: "#yetishmayapti", label: "O‘yinga qancha dollar yetmayapti?" },
          { href: "#tolov", label: "Qaysi to‘lov usuli arzon, qaysi biri yopiq?" },
          { href: "#tushmadi", label: "Pul yechildi, balans o‘zgarmadi" },
        ]}
      />
      <h2 id="narx">$1, $5 va $10 necha so‘m turadi?</h2>
      <p>Steam’da so‘m yo‘q: O‘zbekiston uchun o‘yin narxlari <a href={CURRENCY_DOC} target="_blank" rel="noopener noreferrer">dollarda belgilanadi</a>. Shuning uchun hamyonga dollar qo‘shasiz, o‘zingiz esa so‘mda to‘laysiz.</p>
      <CompareTable
        headers={["Hamyonga tushadi", "QR yoki karta o‘tkazmasi", "Click, Payme, Uzum, Paynet"]}
        rows={[
          ["$1", som(1, "uz"), onlayn(1, "uz")],
          ["$3", som(3, "uz"), onlayn(3, "uz")],
          [<b key="5">$5</b>, <b key="5s">{som(5, "uz")}</b>, onlayn(5, "uz")],
          ["$10", som(10, "uz"), `${onlayn(10, "uz")}, faqat Paynet`],
        ]}
      />
      <p>Bu 2026-yil 24-dekabrdagi narxlar. Kurs o‘zgarsa, do‘kondagi summa ham o‘zgaradi va uni to‘lashdan oldin ko‘rasiz. Bitta buyurtmada ${STEAM_MIN_USD} dan ${STEAM_MAX_USD} gacha qo‘shsa bo‘ladi. Tanlagan dollaringiz hamyonga to‘liq tushadi.</p>

      <h2 id="qadamlar">UzCard yoki HUMO bilan to‘ldirish: 6 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Karta o‘tkazmasida summani yaxlitlamang. Do‘kon to‘lovingizni aynan shu raqamdan taniydi, shuning uchun u jadvaldagidan biroz kam chiqishi mumkin. Buyurtmada 64 950 so‘m yozilgan bo‘lsa, 65 000 emas, 64 950 yuboring.</p>
      <InlineCta text={"Steam hamyonini so‘mda to‘ldiring"} />

      <h2 id="login">Steam login qayerda yozilgan?</h2>
      <p>Login — akkauntga kirganda yozadigan nomingiz. Do‘stlaringiz ko‘radigan profil nomi boshqa narsa, uni login o‘rniga yozib bo‘lmaydi.</p>
      <ul>
        <li><b>Telefonda:</b> Steam ilovasida profil rasmingizni bosing va pastga tushing. Ruscha ilovada login «Сменить аккаунт» qatorining ostida turadi.</li>
        <li><b>Kompyuterda:</b> yuqori o‘ng burchakdagi ismingizni bosing. Login «Об аккаунте» (Account details) qatorida, ikki nuqtadan keyin yozilgan.</li>
      </ul>
      <p>Do‘kon 3–32 belgili, lotin harfi bilan boshlanadigan loginni qabul qiladi. Ichida harf, raqam va pastki chiziq bo‘lishi mumkin. Faqat raqamdan iborat yozuv login emas, u SteamID. Farqini <Link href="/blog/steam-login-nima">Steam login haqidagi maqolada</Link> ko‘rsatganmiz.</p>
      <Notice label={"Harfni adashtirmang"}>Do‘kon loginning yozilishini tekshiradi, kimniki ekanini emas. Bitta harf xato bo‘lsa va shunday akkaunt mavjud bo‘lsa, pul o‘sha odamga tushadi. Uni qaytarib olishga kafolat yo‘q.</Notice>

      <h2 id="yetishmayapti">O‘yinga qancha dollar yetmayapti?</h2>
      <p>O‘yin narxidan hamyoningizdagi pulni ayiring va faqat shu farqni qo‘shing. Uchta misol:</p>
      <CompareTable
        headers={["O‘yin narxi", "Hamyonda bor", "Yetmaydi", "Karta bilan, so‘mda"]}
        rows={[
          ["$4.99", "$0", "$4.99", som(4.99, "uz")],
          ["$9.99", "$2.40", "$7.59", som(7.59, "uz")],
          ["$14.99", "$3.40", "$11.59", som(11.59, "uz")],
        ]}
      />
      <p>Summani sentigacha yozsangiz, hamyonda ortiqcha pul qolmaydi. Oxirgi misolda $11.59 o‘rniga $12 qo‘shsangiz, xariddan keyin $0.41 ortib qoladi.</p>
      <p>Keragidan ko‘p qo‘shishga shoshilmang. <a href={STEAM_SSA} target="_blank" rel="noopener noreferrer">Steam shartnomasiga</a> ko‘ra, hamyondagi pul qaytarilmaydi va boshqa akkauntga o‘tkazilmaydi. O‘yin chegirmada bo‘lsa, to‘lashdan oldin narxiga yana bir qarang: chegirma tugagan bo‘lishi mumkin.</p>

      <h2 id="tolov">Qaysi to‘lov usuli arzon, qaysi biri yopiq?</h2>
      <ul>
        <li><b>QR-kod, karta o‘tkazmasi, do‘kondagi balans.</b> Narxga hech narsa qo‘shilmaydi.</li>
        <li><b>Click, Payme, Uzum Bank, Paynet.</b> Narxga {GATEWAY_MARKUP_PERCENT}% qo‘shiladi. $5 olsangiz, bu {haq5("uz")}.</li>
        <li><b>Birinchi marta olyapsizmi?</b> Click va Payme ikkinchi xariddan ochiladi. Hozircha QR, karta, Uzum yoki Paynet’ni tanlang.</li>
        <li><b>Buyurtma 120 000 so‘mdan qimmatmi?</b> Unda faqat QR, karta o‘tkazmasi, Paynet va СБП (rublda) qoladi. Hozirgi kursda bu $9.23 dan katta summa.</li>
      </ul>

      <h2 id="tushmadi">Pul yechildi, balans o‘zgarmadi: nima qilaman?</h2>
      <Steps>
        <Step title={"Besh daqiqa kuting"}>Steam’ni yopib, qayta oching. Ekranda eski balans qolib ketgan bo‘lishi mumkin.</Step>
        <Step title={"Holatni ko‘ring"}>Do‘konda «Buyurtmalar»ni oching. Buyurtma hali bajarilayotgan bo‘lsa, yana biroz kuting.</Step>
        <Step title={"Summani solishtiring"}>Yuborgan pulingiz buyurtmadagidan farq qilsa, tizim uni o‘zi taniy olmaydi.</Step>
        <Step title={"Yordamga yozing"}>Qayta to‘lamang. <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami, chek va loginni yuboring.</Step>
      </Steps>
      <p>Do‘kon hamyonni to‘ldira olmasa, bot shuni yozadi va to‘lovingiz qaytariladi. Boshqa sabablarni <Link href="/blog/steam-balansi-tushmadi">Steam balansi tushmadi</Link> maqolasidan qarang.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: CURRENCY_DOC, label: "Steamworks: valyutalar va O‘zbekiston uchun dollar narxi" },
          { href: STEAM_SSA, label: "Steam foydalanuvchi shartnomasi: Steam Wallet" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "UzCard’ni Steam’ning o‘zida ishlatsam bo‘ladimi?", answer: "Odatda yo‘q, Steam kassasida xalqaro karta so‘raladi. Kartangizda Visa yoki Mastercard belgisi ham bo‘lsa, o‘sha yerda sinab ko‘rishingiz mumkin." },
  { question: "Steam’ni eng kamida necha so‘mga to‘ldirsa bo‘ladi?", answer: `$1 dan boshlanadi, hozir bu ${som(1, "uz")}. Bitta buyurtmada eng ko‘pi $${STEAM_MAX_USD}.` },
  { question: "$7.59 kabi sentli summani yozsa bo‘ladimi?", answer: `Ha. Summani o‘zingiz yozasiz, so‘mdagi narxi darrov chiqadi. $7.59 karta o‘tkazmasi bilan ${som(7.59, "uz")} turadi.` },
  { question: "$10 qo‘shsam, hamyonga to‘liq $10 tushadimi?", answer: "Ha. Tanlagan dollaringiz to‘liq tushadi. To‘lov usulining haqi bo‘lsa, u so‘mda, alohida qo‘shiladi." },
  { question: "Do‘stimning Steam hamyonini to‘ldira olamanmi?", answer: "Ha. Uning loginini yozasiz, to‘lovni o‘z kartangizdan qilasiz. Loginni undan matn qilib yuborishini so‘rang, shunda harf adashmaydi." },
  { question: "Steam paroli yoki Steam Guard kodi kerakmi?", answer: "Yo‘q, faqat login kerak. Parol yoki kod so‘ragan odam firibgar." },
  { question: "Hamyonim dollarda emas. Nima qilay?", answer: "To‘lashdan oldin @StarsPaymeeSupport’ga yozib, hamyon valyutasini ayting. Bu maqoladagi hisob dollarli hamyon uchun." },
  { question: "Hamyondagi pulni kartaga qaytarsa bo‘ladimi?", answer: "Yo‘q. Steam qoidasiga ko‘ra, hamyondagi pul qaytarilmaydi va boshqaga o‘tkazilmaydi. U faqat Steam ichida sarflanadi." },
  { question: "Pul qancha vaqtda tushadi?", answer: "Odatda bir daqiqada. Ba’zan bir necha daqiqa ketadi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку для входа, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Выберите Steam", text: "Он находится в разделе «Игры»." },
  { name: "Введите логин", text: "Нужен именно логин Steam, а не почта и не имя профиля. Сверьте каждую букву с тем, что указано в Steam." },
  { name: "Выберите сумму", text: "Кнопки $1, $3, $5 и $10 уже готовы. Другую сумму впишите сами, можно с центами. Цена в сумах появится рядом." },
  { name: "Оплатите с UzCard или HUMO", text: "Выберите перевод на карту. В банковском приложении отправьте на номер карты из заказа ровно ту сумму, которая там указана." },
  { name: "Проверьте кошелёк", text: "Деньги обычно приходят за минуту. В магазине появится надпись «Кошелёк пополнен», а в Steam изменится баланс рядом с вашим именем." },
];

function RuAnswer() {
  return <p><b>Да, хватит UzCard или HUMO, карта Visa не нужна.</b> В магазине StarsPaymee вы вводите логин Steam, выбираете сумму в долларах и платите в сумах. Сейчас $1 стоит {som(1, "ru")}, то есть $5 обойдутся в <b>{som(5, "ru")}</b>. Деньги обычно приходят за минуту. Пароль от Steam не спрашивают.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#narx", label: "Сколько сумов стоят $1, $5 и $10" },
          { href: "#qadamlar", label: "Как пополнить с UzCard или HUMO: 6 шагов" },
          { href: "#login", label: "Где посмотреть логин Steam" },
          { href: "#yetishmayapti", label: "Сколько долларов не хватает на игру" },
          { href: "#tolov", label: "Какой способ оплаты дешевле, а какой закрыт" },
          { href: "#tushmadi", label: "Деньги списались, баланс не изменился" },
        ]}
      />
      <h2 id="narx">Сколько сумов стоят $1, $5 и $10</h2>
      <p>Сумов в Steam нет: цены на игры для Узбекистана <a href={CURRENCY_DOC} target="_blank" rel="noopener noreferrer">указываются в долларах</a>. Поэтому на кошелёк поступают доллары, а платите вы в сумах.</p>
      <CompareTable
        headers={["Придёт на кошелёк", "QR или перевод на карту", "Click, Payme, Uzum, Paynet"]}
        rows={[
          ["$1", som(1, "ru"), onlayn(1, "ru")],
          ["$3", som(3, "ru"), onlayn(3, "ru")],
          [<b key="5">$5</b>, <b key="5s">{som(5, "ru")}</b>, onlayn(5, "ru")],
          ["$10", som(10, "ru"), `${onlayn(10, "ru")}, только Paynet`],
        ]}
      />
      <p>Это цены на 24 декабря 2026 года. Если курс изменится, изменится и сумма в магазине, вы увидите её до оплаты. В одном заказе можно пополнить кошелёк на сумму от ${STEAM_MIN_USD} до ${STEAM_MAX_USD}. Выбранные доллары приходят полностью.</p>

      <h2 id="qadamlar">Как пополнить с UzCard или HUMO: 6 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>При переводе на карту не округляйте сумму. Магазин узнаёт ваш платёж именно по ней, поэтому она может быть чуть меньше, чем в таблице. Если в заказе стоит 64 950 сум, отправьте 64 950, а не 65 000.</p>
      <InlineCta text={"Пополните кошелёк Steam в сумах"} />

      <h2 id="login">Где посмотреть логин Steam</h2>
      <p>Логин — это имя, которое вы вводите при входе в аккаунт. Имя профиля, которое видят друзья, — другое, вместо логина оно не подойдёт.</p>
      <ul>
        <li><b>На телефоне:</b> в приложении Steam нажмите на фото профиля и прокрутите вниз. Логин указан под строкой «Сменить аккаунт».</li>
        <li><b>На компьютере:</b> нажмите на своё имя в правом верхнем углу. Логин стоит в строке «Об аккаунте» после двоеточия.</li>
      </ul>
      <p>Магазин принимает логин длиной 3–32 символа, который начинается с латинской буквы. Внутри могут быть буквы, цифры и подчёркивание. Запись из одних цифр — это не логин, а SteamID. Разницу мы показали в статье <Link href="/blog/steam-login-nima">о логине Steam</Link>.</p>
      <Notice label={"Не ошибитесь в букве"}>Магазин проверяет, как написан логин, но не знает, чей он. Если ошибиться в одной букве и такой аккаунт существует, деньги получит его владелец. Гарантии, что их удастся вернуть, нет.</Notice>

      <h2 id="yetishmayapti">Сколько долларов не хватает на игру</h2>
      <p>Вычтите из цены игры то, что уже есть на кошельке, и добавьте только разницу. Три примера:</p>
      <CompareTable
        headers={["Цена игры", "Есть на кошельке", "Не хватает", "В сумах, с карты"]}
        rows={[
          ["$4.99", "$0", "$4.99", som(4.99, "ru")],
          ["$9.99", "$2.40", "$7.59", som(7.59, "ru")],
          ["$14.99", "$3.40", "$11.59", som(11.59, "ru")],
        ]}
      />
      <p>Если вписать сумму с центами, лишнего на кошельке не останется. В последнем примере при пополнении на $12 вместо $11.59 после покупки останется $0.41.</p>
      <p>Не пополняйте с большим запасом. По <a href={STEAM_SSA} target="_blank" rel="noopener noreferrer">соглашению Steam</a> деньги с кошелька не возвращают и не переводят на другой аккаунт. Если игра продаётся со скидкой, проверьте цену ещё раз перед оплатой: скидка могла закончиться.</p>

      <h2 id="tolov">Какой способ оплаты дешевле, а какой закрыт</h2>
      <ul>
        <li><b>QR-код, перевод на карту, баланс магазина.</b> К цене ничего не добавляется.</li>
        <li><b>Click, Payme, Uzum Bank, Paynet.</b> К цене добавляется {GATEWAY_MARKUP_PERCENT}%. Для $5 это {haq5("ru")}.</li>
        <li><b>Покупаете впервые?</b> Click и Payme откроются со второй покупки. Пока выберите QR, карту, Uzum или Paynet.</li>
        <li><b>Заказ дороже 120 000 сум?</b> Тогда остаются QR, перевод на карту, Paynet и СБП. По нынешнему курсу это сумма больше $9.23.</li>
      </ul>

      <h2 id="tushmadi">Деньги списались, баланс не изменился: что делать</h2>
      <Steps>
        <Step title={"Подождите пять минут"}>Закройте Steam и откройте снова. На экране мог остаться старый баланс.</Step>
        <Step title={"Посмотрите статус"}>Откройте в магазине «Заказы». Если заказ ещё выполняется, подождите немного.</Step>
        <Step title={"Сверьте сумму"}>Если вы отправили не ту сумму, что в заказе, система не узнает платёж сама.</Step>
        <Step title={"Напишите в поддержку"}>Не платите повторно. Отправьте в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа, чек и логин.</Step>
      </Steps>
      <p>Если магазин не сможет пополнить кошелёк, бот сообщит об этом и оплату вернут. Другие причины разобраны в статье <Link href="/blog/steam-balansi-tushmadi">«Баланс Steam не пополнился»</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: CURRENCY_DOC, label: "Steamworks: валюты и долларовые цены для Узбекистана" },
          { href: STEAM_SSA, label: "Соглашение подписчика Steam: Steam Wallet" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли заплатить UzCard в самом Steam?", answer: "Обычно нет: на кассе Steam просят международную карту. Если на вашей карте есть ещё и знак Visa или Mastercard, можно попробовать её там." },
  { question: "На какую минимальную сумму можно пополнить Steam?", answer: `От $1, сейчас это ${som(1, "ru")}. Максимум в одном заказе — $${STEAM_MAX_USD}.` },
  { question: "Можно ли вписать сумму с центами, например $7.59?", answer: `Да. Вы вводите сумму сами, цена в сумах появляется сразу. $7.59 при переводе на карту стоят ${som(7.59, "ru")}.` },
  { question: "Если выбрать $10, придут ли все $10?", answer: "Да, выбранные доллары приходят полностью. Если у способа оплаты есть комиссия, она добавляется отдельно, в сумах." },
  { question: "Можно ли пополнить кошелёк друга?", answer: "Да. Введите его логин и заплатите со своей карты. Попросите прислать логин текстом, тогда вы не ошибётесь в букве." },
  { question: "Нужен ли пароль или код Steam Guard?", answer: "Нет, нужен только логин. Тот, кто просит пароль или код, — мошенник." },
  { question: "Мой кошелёк не в долларах. Что делать?", answer: "До оплаты напишите в @StarsPaymeeSupport и укажите валюту кошелька. Расчёты в этой статье сделаны для долларового кошелька." },
  { question: "Можно ли вернуть деньги с кошелька на карту?", answer: "Нет. По правилам Steam деньги с кошелька не возвращают и не переводят другим. Потратить их можно только в Steam." },
  { question: "Сколько ждать пополнения?", answer: "Обычно около минуты. Иногда на это уходит несколько минут." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal login link, and the store opens in your browser. Do not forward the link." },
  { name: "Choose Steam", text: "You will find it under “Games”." },
  { name: "Enter your login", text: "It has to be your Steam login, not your email or profile name. Compare every letter with the one shown in Steam." },
  { name: "Pick the amount", text: "There are buttons for $1, $3, $5 and $10. You can also type any other amount, cents included. The price in so‘m appears next to it." },
  { name: "Pay from UzCard or HUMO", text: "Choose card transfer. In your banking app, send exactly the amount shown in the order to the card number listed there." },
  { name: "Check your wallet", text: "The money usually arrives within a minute. The store shows “Wallet topped up”, and the balance next to your name in Steam changes." },
];

function EnAnswer() {
  return <p><b>Yes, an UzCard or HUMO card is enough. You do not need Visa.</b> In the StarsPaymee store you enter your Steam login, pick an amount in dollars and pay in so‘m. Right now $1 costs {som(1, "en")}, so $5 comes to <b>{som(5, "en")}</b>. The money usually arrives within a minute. Nobody asks for your Steam password.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#narx", label: "What $1, $5 and $10 cost in so‘m" },
          { href: "#qadamlar", label: "How to top up with UzCard or HUMO: 6 steps" },
          { href: "#login", label: "Where to find your Steam login" },
          { href: "#yetishmayapti", label: "How many dollars are you short for a game?" },
          { href: "#tolov", label: "Which payment method is cheaper, and which is closed" },
          { href: "#tushmadi", label: "You were charged but the balance has not changed" },
        ]}
      />
      <h2 id="narx">What $1, $5 and $10 cost in so‘m</h2>
      <p>Steam does not support the Uzbek so‘m: game prices for Uzbekistan <a href={CURRENCY_DOC} target="_blank" rel="noopener noreferrer">are set in dollars</a>. So your wallet receives dollars while you pay in so‘m.</p>
      <CompareTable
        headers={["Added to your wallet", "QR or card transfer", "Click, Payme, Uzum, Paynet"]}
        rows={[
          ["$1", som(1, "en"), onlayn(1, "en")],
          ["$3", som(3, "en"), onlayn(3, "en")],
          [<b key="5">$5</b>, <b key="5s">{som(5, "en")}</b>, onlayn(5, "en")],
          ["$10", som(10, "en"), `${onlayn(10, "en")}, Paynet only`],
        ]}
      />
      <p>These are the prices on 24 December 2026. If the rate changes, the amount in the store changes too, and you see it before you pay. One order can add between ${STEAM_MIN_USD} and ${STEAM_MAX_USD}. The dollars you choose arrive in full.</p>

      <h2 id="qadamlar">How to top up with UzCard or HUMO: 6 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Do not round the amount when you pay by card transfer. The store recognises your payment by that exact number, so it may be slightly lower than in the table. If the order says 64,950 UZS, send 64,950, not 65,000.</p>
      <InlineCta text={"Top up your Steam wallet in so‘m"} />

      <h2 id="login">Where to find your Steam login</h2>
      <p>Your login is the name you type when you sign in. The profile name your friends see is something else and will not work here.</p>
      <ul>
        <li><b>On your phone:</b> open the Steam app, tap your profile picture and scroll down. Your login is shown under the row for switching accounts.</li>
        <li><b>On a computer:</b> click your name in the top right corner. The login is in the “Account details” row, after the colon.</li>
      </ul>
      <p>The store accepts logins of 3–32 characters that start with a Latin letter. They may contain letters, digits and underscores. A string made only of digits is not a login but a SteamID. We explain the difference in our article <Link href="/blog/steam-login-nima">about the Steam login</Link>.</p>
      <Notice label={"Check every letter"}>The store checks how the login is written, not who it belongs to. If one letter is wrong and that account exists, its owner gets the money. There is no guarantee of getting it back.</Notice>

      <h2 id="yetishmayapti">How many dollars are you short for a game?</h2>
      <p>Subtract what you already have in your wallet from the price of the game, and add only the difference. Three examples:</p>
      <CompareTable
        headers={["Game price", "In your wallet", "You are short", "In so‘m, by card"]}
        rows={[
          ["$4.99", "$0", "$4.99", som(4.99, "en")],
          ["$9.99", "$2.40", "$7.59", som(7.59, "en")],
          ["$14.99", "$3.40", "$11.59", som(11.59, "en")],
        ]}
      />
      <p>If you type the amount with cents, nothing is left over. In the last example, adding $12 instead of $11.59 leaves $0.41 in your wallet after the purchase.</p>
      <p>Do not add much more than you need. Under the <a href={STEAM_SSA} target="_blank" rel="noopener noreferrer">Steam Subscriber Agreement</a>, wallet funds are non-refundable and cannot be moved to another account. If the game is on sale, check the price once more before you pay, because the sale may have ended.</p>

      <h2 id="tolov">Which payment method is cheaper, and which is closed</h2>
      <ul>
        <li><b>QR code, card transfer, store balance.</b> Nothing is added to the price.</li>
        <li><b>Click, Payme, Uzum Bank, Paynet.</b> {GATEWAY_MARKUP_PERCENT}% is added to the price. For $5 that is {haq5("en")}.</li>
        <li><b>Is this your first purchase?</b> Click and Payme open from your second one. For now, choose QR, card, Uzum or Paynet.</li>
        <li><b>Is the order above 120,000 UZS?</b> Then only QR, card transfer, Paynet and SBP (in roubles) remain. At today’s rate that means more than $9.23.</li>
      </ul>

      <h2 id="tushmadi">You were charged but the balance has not changed</h2>
      <Steps>
        <Step title={"Wait five minutes"}>Close Steam and open it again. The screen may still show the old balance.</Step>
        <Step title={"Look at the status"}>Open “Orders” in the store. If the order is still being processed, give it a little longer.</Step>
        <Step title={"Compare the amounts"}>If you sent a different amount from the one in the order, the system cannot recognise the payment by itself.</Step>
        <Step title={"Write to support"}>Do not pay again. Send <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> your order number, receipt and login.</Step>
      </Steps>
      <p>If the store cannot top up your wallet, the bot tells you and your payment is returned. Other causes are covered in <Link href="/blog/steam-balansi-tushmadi">Steam balance not credited</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: CURRENCY_DOC, label: "Steamworks: currencies and dollar prices for Uzbekistan" },
          { href: STEAM_SSA, label: "Steam Subscriber Agreement: Steam Wallet" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I pay with UzCard on Steam itself?", answer: "Usually not: the Steam checkout asks for an international card. If your card also carries a Visa or Mastercard logo, you can try it there." },
  { question: "What is the smallest Steam top-up?", answer: `$1, which is ${som(1, "en")} right now. The most you can add in one order is $${STEAM_MAX_USD}.` },
  { question: "Can I enter an amount with cents, such as $7.59?", answer: `Yes. You type the amount yourself and the price in so‘m appears at once. By card transfer, $7.59 costs ${som(7.59, "en")}.` },
  { question: "If I choose $10, does the full $10 arrive?", answer: "Yes, the dollars you choose arrive in full. If the payment method has a fee, it is added separately in so‘m." },
  { question: "Can I top up a friend’s Steam wallet?", answer: "Yes. Enter their login and pay from your own card. Ask them to send the login as text so that no letter gets mixed up." },
  { question: "Do you need my password or a Steam Guard code?", answer: "No, only the login. Anyone who asks for a password or a code is a scammer." },
  { question: "My wallet is not in dollars. What should I do?", answer: "Write to @StarsPaymeeSupport before you pay and tell them your wallet currency. The figures in this article are for a dollar wallet." },
  { question: "Can I move wallet money back to my card?", answer: "No. Under Steam’s rules, wallet funds are not refunded or transferred. You can only spend them on Steam." },
  { question: "How long does a top-up take?", answer: "Usually about a minute. Sometimes it takes a few minutes." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 291,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Oq o‘yin joystigini ushlab turgan qo‘llar",
      ru: "Руки держат белый игровой геймпад",
      en: "Hands holding a white game controller",
    },
    credit: { label: "Joshua Bamidele / Burst", href: "https://www.shopify.com/stock-photos/photos/hands-hold-a-video-game-controller" },
  },
  category: "Steam",
  type: "howto",
  datePublished: "2026-12-23",
  dateModified: "2026-12-24",
  keywords: ["uzcard steam","humo bilan steam toldirish","steam balans toldirish uzcard","steam 5 dollar necha som","steam visa kartasiz","steam balans yetmayapti","steamga qancha dollar tashlash kerak","steam hamyonini so‘mda to‘ldirish","пополнить steam uzcard","пополнить стим humo узбекистан","сколько сумов 5 долларов в стим","steam top up uzcard","steam wallet uzbekistan"],
  locales: {
    uz: {
      title: "UzCard yoki HUMO bilan Steam balansini to‘ldirish: $5 necha so‘m?",
      excerpt: "Steam hamyonini Visa kartasiz, so‘mda to‘ldirish: $1, $5 va $10 ning narxi, olti qadam, loginni qayerdan topish va o‘yinga qancha dollar yetmayotganini hisoblash.",
      metaTitle: { absolute: `UzCard bilan Steam to‘ldirish: $5 — ${meta(5, "uz")}` },
      metaDescription: `Steam hamyonini UzCard yoki HUMO bilan Visa’siz to‘ldiring: $1 — ${meta(1, "uz")}, $5 — ${meta(5, "uz")}. 6 qadam, login qayerda va qaysi to‘lov usuli arzon.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Steam hamyonini so‘mda to‘ldiring",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Steam’ni tanlang. $1 dan boshlab, UzCard, HUMO, QR yoki Paynet bilan to‘laysiz. Parol so‘ralmaydi.",
      faq: faqUz,
    },
    ru: {
      title: "Пополнить Steam с UzCard или HUMO: сколько сумов стоят $5",
      excerpt: "Как пополнить кошелёк Steam в сумах без карты Visa: цена $1, $5 и $10, шесть шагов, где посмотреть логин и сколько долларов не хватает на игру.",
      metaTitle: { absolute: `Пополнить Steam с UzCard: $5 — ${meta(5, "ru")}` },
      metaDescription: `Пополните кошелёк Steam с UzCard или HUMO без Visa: $1 — ${meta(1, "ru")}, $5 — ${meta(5, "ru")}. 6 шагов, где найти логин и какой способ оплаты дешевле.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Пополните кошелёк Steam в сумах",
      ctaBody: "В магазине откройте «Игры» и выберите Steam. От $1, оплата с UzCard, HUMO, по QR или через Paynet. Пароль не нужен.",
      faq: faqRu,
    },
    en: {
      title: "Top Up Steam With UzCard or HUMO: What $5 Costs in So‘m",
      excerpt: "How to add money to your Steam wallet in so‘m without a Visa card: the price of $1, $5 and $10, six steps, where to find your login and how to work out what you are short.",
      metaTitle: { absolute: `Top Up Steam With UzCard: $5 Costs ${meta(5, "en")}` },
      metaDescription: `Top up your Steam wallet with UzCard or HUMO, no Visa needed: $1 is ${meta(1, "en")}, $5 is ${meta(5, "en")}. Six steps, where your login is and the cheapest way to pay.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Top up your Steam wallet in so‘m",
      ctaBody: "In the store, open “Games” and choose Steam. Start from $1 and pay with UzCard, HUMO, QR or Paynet. No password needed.",
      faq: faqEn,
    },
  },
};
