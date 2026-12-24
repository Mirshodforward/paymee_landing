import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { GamPaySeriesNav } from "@/components/blog/gampay-series-nav";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";
import { GameFee } from "./_gampay-shared";

const SLUG = "call-of-duty-mobile-cp-sotib-olish";

/**
 * Call of Duty: Mobile CP sotib olish: Garena SG/MY, so‘mda
 *
 * Qo‘lda qayta yozilgan (2026-12-24), inglizchasi qo‘shildi. «CODM: 80 va 420 CP necha so‘m» (№286)
 * maqolasining paket tanlash qismi shu yerga ko‘chdi.
 * Niyat: o‘yinchi CP olmoqchi, lekin akkaunti mos kelishini va qaysi paket yetishini bilmaydi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24): mintaqa sharti (Garena SG/MY, Activision versiyasi — boshqa akkaunt),
 *   yetkazish vaqti, to‘lov haqi va tugma nomlari — web.starstg.uz va botning o‘yin ro‘yxati.
 *   Paket sonlari misol: ro‘yxat yangilanib turadi, matnda ham shunday deyilgan.
 */

const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash»ni bosing. Bot shaxsiy havola beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "Call of Duty Mobile’ni tanlang", text: "U «O‘yinlar» bo‘limida turadi." },
  { name: "Player ID’ni yozing", text: "«Tekshirish»ni bosing. O‘z nikingiz chiqsa, akkaunt mos. Begona nik chiqsa yoki ID topilmasa, to‘lamang." },
  { name: "CP paketini tanlang", text: "Har bir paketning so‘mdagi narxi yonida yozilgan." },
  { name: "To‘lang", text: "To‘lov usulini tanlab, yakuniy summani ko‘ring va tasdiqlang. CP odatda 3 daqiqada tushadi." },
];

function UzAnswer() {
  return <p><b>Avval versiyangizni tekshiring: do‘kon faqat Garena SG/MY akkauntini to‘ldiradi.</b> Mos bo‘lsa, StarsPaymee do‘konida Player ID’ni yozasiz, CP paketini tanlaysiz va so‘mda to‘laysiz. CP odatda 3 daqiqada tushadi. Activision’ning Global versiyasida o‘ynasangiz, CP’ni o‘yinning o‘z do‘konidan olasiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#versiya", label: "Akkauntim mos keladimi?" },
          { href: "#qadamlar", label: "CP olish: 5 qadam" },
          { href: "#paket", label: "80 yoki 420 CP kerak: qaysi paketni olaman?" },
          { href: "#tolov", label: "To‘lovda qancha qo‘shiladi?" },
          { href: "#kelmadi", label: "Pul yechildi, CP kelmadi" },
        ]}
      />
      <h2 id="versiya">Akkauntim mos keladimi?</h2>
      <CompareTable
        headers={["", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Ilovani kim chiqargan", "Garena", "Activision"],
          ["StarsPaymee’da CP olsa bo‘ladimi", "Ha", "Yo‘q"],
          ["CP boshqa versiyaga o‘tadimi", "Yo‘q", "Yo‘q"],
        ]}
      />
      <p>App Store yoki Google Play’da o‘yin sahifasini oching va ilova muallifi nomiga qarang. SG/MY degani Singapur va Malayziya: bu akkaunt mintaqasi, siz yashaydigan joy emas. O‘zbekistonda o‘ynab, Garena akkauntiga ega bo‘lish mumkin. Garena akkauntingiz boshqa mintaqada ochilgan bo‘lsa, to‘lashdan oldin @StarsPaymeeSupport’dan so‘rang.</p>
      <p>Ishonchingiz komil emasmi? Belgilarni birma-bir <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">Garena yoki Global</Link> maqolasida ko‘rsatganmiz.</p>

      <h2 id="qadamlar">CP olish: 5 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Player ID o‘yindagi profilingizda turadi. Uni qo‘lda termang, nusxa oling.</p>
      <InlineCta text={"Call of Duty Mobile CP’ni so‘mda oling"} />

      <h2 id="paket">80 yoki 420 CP kerak: qaysi paketni olaman?</h2>
      <p>O‘yindagi narx va do‘kondagi paketlar bir-biriga aynan to‘g‘ri kelmaydi. Qoidasi oddiy: buyum narxidan balansingizni ayiring va shu farqni qoplaydigan eng kichik paketni oling. Do‘konda 114, 253 va 529 CP paketlari bor bo‘lsa, shunday chiqadi:</p>
      <CompareTable
        headers={["Buyum narxi", "Balansda", "Yetmaydi", "Olasiz", "Ortib qoladi"]}
        rows={[
          ["80 CP", "0", "80 CP", "114 CP", "34 CP"],
          ["420 CP", "0", "420 CP", "529 CP", "109 CP"],
          ["420 CP", "200 CP", "220 CP", "253 CP", "33 CP"],
        ]}
      />
      <p>Ortib qolgan CP yo‘qolmaydi, keyingi xaridga ishlatasiz. Paketlar ro‘yxati va so‘mdagi narx o‘zgarib turadi, bugungisini do‘konda to‘lashdan oldin ko‘rasiz.</p>

      <h2 id="tolov">To‘lovda qancha qo‘shiladi?</h2>
      <GameFee locale="uz" />

      <h2 id="kelmadi">Pul yechildi, CP kelmadi: nima qilaman?</h2>
      <Steps>
        <Step title={"Besh daqiqa kuting"}>O‘yindan chiqib, qayta kiring va balansni ko‘ring.</Step>
        <Step title={"ID’ni solishtiring"}>Do‘kondagi «Buyurtmalar»da yozilgan Player ID o‘yindagisi bilan bir xilmi?</Step>
        <Step title={"Qayta to‘lamang"}>Buyurtma raqami va chekni <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yuboring. Do‘kon CP’ni yetkaza olmasa, pul qaytariladi.</Step>
      </Steps>
      <Notice label={"Muhim"}>CP uchun faqat Player ID kerak. Garena paroli yoki SMS kodni so‘ragan sotuvchiga ishonmang.</Notice>
      <GamPaySeriesNav locale="uz" />
    </>
  );
}

const faqUz = [
  { question: "Global versiyaga CP olib berasizlarmi?", answer: "Yo‘q. Do‘konda faqat Garena SG/MY paketlari bor. Global akkauntda CP’ni o‘yin ichidagi do‘kondan olasiz." },
  { question: "Garena’dagi CP’ni Global’ga o‘tkazsa bo‘ladimi?", answer: "Yo‘q. Bular ikki xil akkaunt, balansi ham alohida." },
  { question: "CP nimaga sarflanadi?", answer: "Battle Pass, qurol va personaj ko‘rinishlari, sandiqlar va to‘plamlarga. Aniq narxini o‘yinning o‘zida ko‘rasiz." },
  { question: "Do‘stimga CP olsam bo‘ladimi?", answer: "Ha, uning akkaunti ham Garena SG/MY bo‘lsa. Player ID’sini oling, chiqqan nik to‘g‘riligini esa o‘zidan so‘rang." },
  { question: "Click yoki Payme bilan to‘lasa bo‘ladimi?", answer: "Ha. Ularda narxga to‘lov haqi qo‘shiladi, QR va karta o‘tkazmasida esa yo‘q. Yakuniy summa to‘lashdan oldin ko‘rinadi." },
  { question: "Tushgan CP qaytariladimi?", answer: "Yo‘q. To‘lashdan oldin versiya, Player ID va paketni tekshiring." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Выберите Call of Duty Mobile", text: "Игра находится в разделе «Игры»." },
  { name: "Введите Player ID", text: "Нажмите «Проверить». Если появился ваш ник, аккаунт подходит. Если ник чужой или ID не найден, не платите." },
  { name: "Выберите пакет CP", text: "Рядом с каждым пакетом указана цена в сумах." },
  { name: "Оплатите", text: "Выберите способ оплаты, посмотрите итоговую сумму и подтвердите. CP обычно приходят за 3 минуты." },
];

function RuAnswer() {
  return <p><b>Сначала проверьте версию игры: магазин пополняет только аккаунты Garena SG/MY.</b> Если аккаунт подходит, введите в магазине StarsPaymee свой Player ID, выберите пакет CP и заплатите в сумах. CP обычно приходят за 3 минуты. Если вы играете в версию Global от Activision, CP покупают в магазине самой игры.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#versiya", label: "Подойдёт ли мой аккаунт" },
          { href: "#qadamlar", label: "Как купить CP: 5 шагов" },
          { href: "#paket", label: "Нужно 80 или 420 CP: какой пакет брать" },
          { href: "#tolov", label: "Сколько добавляется при оплате" },
          { href: "#kelmadi", label: "Деньги списались, а CP нет" },
        ]}
      />
      <h2 id="versiya">Подойдёт ли мой аккаунт</h2>
      <CompareTable
        headers={["", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Кто выпустил приложение", "Garena", "Activision"],
          ["Можно ли купить CP в StarsPaymee", "Да", "Нет"],
          ["Переходят ли CP в другую версию", "Нет", "Нет"],
        ]}
      />
      <p>Откройте страницу игры в App Store или Google Play и посмотрите имя разработчика. SG/MY — это Сингапур и Малайзия: так называется регион аккаунта, а не место, где вы живёте. Играть из Узбекистана с аккаунтом Garena можно. Если ваш аккаунт Garena создан в другом регионе, до оплаты спросите в @StarsPaymeeSupport.</p>
      <p>Не уверены? Все признаки по порядку разобраны в статье <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">«Garena или Global»</Link>.</p>

      <h2 id="qadamlar">Как купить CP: 5 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Player ID указан в вашем профиле в игре. Не набирайте его вручную, скопируйте.</p>
      <InlineCta text={"Купите CP для Call of Duty Mobile в сумах"} />

      <h2 id="paket">Нужно 80 или 420 CP: какой пакет брать</h2>
      <p>Цены в игре и пакеты в магазине не совпадают. Правило простое: вычтите свой баланс из цены предмета и возьмите самый маленький пакет, который покрывает разницу. Если в магазине есть пакеты на 114, 253 и 529 CP, получится так:</p>
      <CompareTable
        headers={["Цена предмета", "На балансе", "Не хватает", "Берёте", "Останется"]}
        rows={[
          ["80 CP", "0", "80 CP", "114 CP", "34 CP"],
          ["420 CP", "0", "420 CP", "529 CP", "109 CP"],
          ["420 CP", "200 CP", "220 CP", "253 CP", "33 CP"],
        ]}
      />
      <p>Остаток CP не сгорает, он пригодится для следующей покупки. Список пакетов и цена в сумах меняются, сегодняшние вы увидите в магазине до оплаты.</p>

      <h2 id="tolov">Сколько добавляется при оплате</h2>
      <GameFee locale="ru" />

      <h2 id="kelmadi">Деньги списались, а CP нет: что делать</h2>
      <Steps>
        <Step title={"Подождите пять минут"}>Выйдите из игры, войдите снова и проверьте баланс.</Step>
        <Step title={"Сверьте ID"}>Совпадает ли Player ID в разделе «Заказы» магазина с тем, что указан в игре?</Step>
        <Step title={"Не платите повторно"}>Отправьте номер заказа и чек в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Если магазин не сможет доставить CP, деньги вернут.</Step>
      </Steps>
      <Notice label={"Важно"}>Для CP нужен только Player ID. Не доверяйте продавцу, который просит пароль Garena или код из SMS.</Notice>
      <GamPaySeriesNav locale="ru" />
    </>
  );
}

const faqRu = [
  { question: "Продаёте ли вы CP для версии Global?", answer: "Нет. В магазине есть только пакеты для Garena SG/MY. На аккаунт Global CP покупают в магазине внутри игры." },
  { question: "Можно ли перенести CP из Garena в Global?", answer: "Нет. Это два разных аккаунта с отдельными балансами." },
  { question: "На что тратят CP?", answer: "На Battle Pass, облики оружия и персонажей, ящики и наборы. Точные цены смотрите в самой игре." },
  { question: "Можно ли купить CP другу?", answer: "Да, если у него тоже аккаунт Garena SG/MY. Попросите его Player ID и уточните у него ник, который показал магазин." },
  { question: "Можно ли заплатить через Click или Payme?", answer: "Да. С ними к цене добавляется надбавка за оплату, а при QR и переводе на карту её нет. Итоговая сумма видна до оплаты." },
  { question: "Можно ли вернуть полученные CP?", answer: "Нет. До оплаты проверьте версию игры, Player ID и пакет." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal link and the store opens in your browser. Do not forward the link." },
  { name: "Choose Call of Duty Mobile", text: "You will find it under “Games”." },
  { name: "Enter your Player ID", text: "Tap “Check”. If your own nickname appears, the account is compatible. If you see a stranger’s nickname or the ID is not found, do not pay." },
  { name: "Pick a CP pack", text: "The price in so‘m is shown next to each pack." },
  { name: "Pay", text: "Choose a payment method, look at the final amount and confirm. CP usually arrives within 3 minutes." },
];

function EnAnswer() {
  return <p><b>Check your version first: the store only tops up Garena SG/MY accounts.</b> If yours matches, enter your Player ID in the StarsPaymee store, pick a CP pack and pay in so‘m. CP usually arrives within 3 minutes. If you play the Global version by Activision, you buy CP in the game’s own shop.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#versiya", label: "Is my account compatible?" },
          { href: "#qadamlar", label: "How to buy CP: 5 steps" },
          { href: "#paket", label: "You need 80 or 420 CP: which pack?" },
          { href: "#tolov", label: "What does the payment method add?" },
          { href: "#kelmadi", label: "You were charged but the CP has not arrived" },
        ]}
      />
      <h2 id="versiya">Is my account compatible?</h2>
      <CompareTable
        headers={["", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Who published the app", "Garena", "Activision"],
          ["Can you buy CP at StarsPaymee?", "Yes", "No"],
          ["Does CP move to the other version?", "No", "No"],
        ]}
      />
      <p>Open the game’s page in the App Store or Google Play and look at the developer’s name. SG/MY stands for Singapore and Malaysia. It is the region of the account, not the place where you live, so you can play from Uzbekistan on a Garena account. If your Garena account was created in another region, ask @StarsPaymeeSupport before you pay.</p>
      <p>Not sure? Our article <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">Garena or Global</Link> goes through every sign.</p>

      <h2 id="qadamlar">How to buy CP: 5 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Your Player ID is in your in-game profile. Copy it instead of typing it.</p>
      <InlineCta text={"Buy Call of Duty Mobile CP in so‘m"} />

      <h2 id="paket">You need 80 or 420 CP: which pack?</h2>
      <p>Prices in the game and packs in the store do not match exactly. The rule is simple: subtract your balance from the price of the item and take the smallest pack that covers the difference. If the store has packs of 114, 253 and 529 CP, it works out like this:</p>
      <CompareTable
        headers={["Item price", "Your balance", "You are short", "You buy", "Left over"]}
        rows={[
          ["80 CP", "0", "80 CP", "114 CP", "34 CP"],
          ["420 CP", "0", "420 CP", "529 CP", "109 CP"],
          ["420 CP", "200 CP", "220 CP", "253 CP", "33 CP"],
        ]}
      />
      <p>Leftover CP is not lost. You can use it for your next purchase. The list of packs and the price in so‘m change, and the store shows today’s before you pay.</p>

      <h2 id="tolov">What does the payment method add?</h2>
      <GameFee locale="en" />

      <h2 id="kelmadi">You were charged but the CP has not arrived</h2>
      <Steps>
        <Step title={"Wait five minutes"}>Leave the game, sign in again and check your balance.</Step>
        <Step title={"Compare the ID"}>Is the Player ID under “Orders” in the store the same as the one in the game?</Step>
        <Step title={"Do not pay twice"}>Send your order number and receipt to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. If the store cannot deliver the CP, your money is returned.</Step>
      </Steps>
      <Notice label={"Important"}>CP only needs your Player ID. Do not trust a seller who asks for your Garena password or an SMS code.</Notice>
      <GamPaySeriesNav locale="en" />
    </>
  );
}

const faqEn = [
  { question: "Do you sell CP for the Global version?", answer: "No. The store only has packs for Garena SG/MY. On a Global account, you buy CP in the shop inside the game." },
  { question: "Can I move CP from Garena to Global?", answer: "No. These are two different accounts with separate balances." },
  { question: "What is CP used for?", answer: "For the Battle Pass, weapon and character skins, crates and bundles. Check the exact prices in the game itself." },
  { question: "Can I buy CP for a friend?", answer: "Yes, if their account is also Garena SG/MY. Ask for their Player ID and have them confirm the nickname the store shows." },
  { question: "Can I pay with Click or Payme?", answer: "Yes. They add a payment fee to the price, while QR and card transfer do not. You see the final amount before you pay." },
  { question: "Can delivered CP be refunded?", answer: "No. Check the game version, Player ID and pack before you pay." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 154,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-08-23",
  dateModified: "2026-12-24",
  keywords: ["codm cp sotib olish","call of duty mobile cp uzbekistan","codm cp narxi","codm 80 cp","codm 420 cp","cod points sotib olish","garena codm cp","купить cp codm","call of duty mobile cp сумы","код мобайл cp купить","buy codm cp garena"],
  locales: {
    uz: {
      title: "Call of Duty: Mobile CP sotib olish: Garena SG/MY, so‘mda",
      excerpt: "CODM CP’ni Player ID bo‘yicha so‘mda olish: akkauntingiz mos kelishini tekshirish, 5 qadam, 80 yoki 420 CP uchun qaysi paket yetishi va to‘lov haqi.",
      metaTitle: { absolute: "CODM CP sotib olish so‘mda: Garena SG/MY akkaunti" },
      metaDescription: "Call of Duty: Mobile CP’ni so‘mda oling. Do‘kon Garena SG/MY akkauntini to‘ldiradi: versiyani tekshirish, 5 qadam, 80 yoki 420 CP uchun qaysi paket kerak.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "CODM CP’ni so‘mda oling",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Call of Duty Mobile’ni tanlang. Player ID yetadi, narx to‘lashdan oldin ko‘rinadi.",
      faq: faqUz,
    },
    ru: {
      title: "Купить CP для Call of Duty: Mobile: Garena SG/MY, в сумах",
      excerpt: "Как купить CP для CODM по Player ID в сумах: подходит ли аккаунт, 5 шагов, какой пакет нужен для 80 или 420 CP и сколько добавляется при оплате.",
      metaTitle: { absolute: "Купить CP для CODM в сумах: аккаунт Garena SG/MY" },
      metaDescription: "Купите CP для Call of Duty: Mobile в сумах. Магазин пополняет аккаунты Garena SG/MY: как проверить версию, 5 шагов и какой пакет взять для 80 или 420 CP.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите CP для CODM в сумах",
      ctaBody: "В магазине откройте «Игры» и выберите Call of Duty Mobile. Достаточно Player ID, цена видна до оплаты.",
      faq: faqRu,
    },
    en: {
      title: "Buy Call of Duty: Mobile CP in So‘m: Garena SG/MY Accounts",
      excerpt: "How to buy CODM CP with your Player ID and pay in so‘m: checking that your account is compatible, 5 steps, which pack covers 80 or 420 CP, and payment fees.",
      metaTitle: { absolute: "Buy CODM CP in So‘m: Garena SG/MY Accounts" },
      metaDescription: "Buy Call of Duty: Mobile CP and pay in so‘m. The store tops up Garena SG/MY accounts: how to check your version, 5 steps and which pack covers 80 or 420 CP.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Buy CODM CP in so‘m",
      ctaBody: "In the store, open “Games” and choose Call of Duty Mobile. Your Player ID is enough, and you see the price before you pay.",
      faq: faqEn,
    },
  },
};
