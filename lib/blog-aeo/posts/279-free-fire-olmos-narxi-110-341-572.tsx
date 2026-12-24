import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";
import { GameFee } from "./_gampay-shared";

const SLUG = "free-fire-olmos-narxi-110-341-572";

/**
 * Free Fire olmos narxi: 110, 341 yoki 572 olmos, qaysi biri arzon tushadi?
 *
 * Qo‘lda qayta yozilgan (2026-12-24). «100+10 almaz nima» (№288) maqolasi shu yerga ko‘chdi.
 * Niyat: o‘yinchi paketlarni solishtirmoqchi va «100+10» yozuvi nimani anglatishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24): paketlar, mintaqa (MDH), yetkazish vaqti, to‘lov haqi va tugma nomlari —
 *   web.starstg.uz (jonli matnlar, uch tilda) va botning o‘yin ro‘yxati. So‘mdagi narx yozilmagan: u kurs bilan
 *   o‘zgaradi. «Katta paketda 100 olmos biroz arzon» — do‘kon katalogidagi nisbatdan.
 */

const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash»ni bosing. Bot shaxsiy havola beradi, do‘kon brauzerda ochiladi. Havolani boshqalarga yubormang." },
  { name: "Free Fire’ni tanlang", text: "U «O‘yinlar» bo‘limida turadi. Paketlarning bugungi narxi shu yerda ko‘rinadi." },
  { name: "Player ID’ni yozing", text: "U profilingizda, nik ostida. «Tekshirish»ni bosing va chiqqan nikni o‘yindagi bilan solishtiring. Mos kelmasa, to‘lamang." },
  { name: "Paketni tanlang", text: "Narxini yuqoridagi formula bilan boshqa paketga solishtirib ko‘ring." },
  { name: "To‘lang", text: "To‘lov usulini tanlab, yakuniy summani tasdiqlang. Olmos odatda 2 daqiqada tushadi." },
];

function UzAnswer() {
  return <p><b>Paket narxini olmos soniga bo‘lib, 100 ga ko‘paytiring: qaysi birida kam chiqsa, o‘sha arzon.</b> Odatda katta paketda 100 olmos biroz arzonroq tushadi. So‘mdagi narx dollar kursi bilan o‘zgaradi, bugungisini StarsPaymee do‘konida to‘lashdan oldin ko‘rasiz. «100+10» yozuvi jami 110 olmos degani.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#paketlar", label: "Paketlar: 110, 341, 572 va undan kattalari" },
          { href: "#bonus", label: "«100+10 almaz» nima degani?" },
          { href: "#hisob", label: "Qaysi paket arzon tushadi?" },
          { href: "#katta", label: "Bitta katta paketmi yoki bir nechta kichik?" },
          { href: "#obuna", label: "Haftalik va oylik obuna-chi?" },
          { href: "#qadamlar", label: "Bugungi narxni ko‘rish va olish: 5 qadam" },
          { href: "#tolov", label: "To‘lovda qancha qo‘shiladi?" },
          { href: "#kelmadi", label: "Pul yechildi, olmos kelmadi" },
        ]}
      />
      <h2 id="paketlar">Paketlar: 110, 341, 572 va undan kattalari</h2>
      <CompareTable
        headers={["Hisobga tushadi", "Asosiy olmos", "Bonus", "Boshqa joyda yozilishi"]}
        rows={[
          ["110 olmos", "100", "10", "100+10"],
          ["341 olmos", "310", "31", "310+31"],
          ["572 olmos", "520", "52", "520+52"],
          ["1 166 olmos", "1 060", "106", "1060+106"],
          ["2 398 olmos", "2 180", "218", "2180+218"],
          ["6 160 olmos", "5 600", "560", "5600+560"],
        ]}
      />

      <h2 id="bonus">«100+10 almaz» nima degani?</h2>
      <p>Birinchi son asosiy olmos, ikkinchisi bonus. Hisobingizga ularning yig‘indisi, ya’ni 110 olmos tushadi. Ustiga yana 10 ta kutmang: bonus shu sonning ichida.</p>
      <p>O‘yindagi «to‘ldirish tadbiri» esa boshqa narsa. Uning sovg‘asini o‘yinning o‘zi beradi, shartini ham faqat o‘yindagi tadbir oynasida o‘qiysiz. Paketni faqat tadbir uchun olayotgan bo‘lsangiz, avval o‘sha oynaga qarang.</p>

      <h2 id="hisob">Qaysi paket arzon tushadi?</h2>
      <p>Odatda kattarog‘i: 572 lik paketda 100 olmos 110 likdagidan biroz arzonroq tushadi. Buni tekshirish uchun umumiy summaga emas, 100 olmosning narxiga qarang:</p>
      <p><b>paket narxi ÷ olmos soni × 100</b></p>
      <p>Misol: 341 olmos 34 100 so‘m tursa, 34 100 ÷ 341 × 100 = 10 000 so‘m. Bu raqam shunchaki hisob uchun, haqiqiy narxni do‘kondan qo‘yasiz. Xuddi shu amalni 110 va 572 olmos uchun ham qiling va natijalarni solishtiring.</p>
      <p>Hisobda jami sonni oling. 34 100 ni 341 ga emas, 310 ga bo‘lsangiz, paket aslidagidan qimmatroq ko‘rinadi.</p>
      <InlineCta text={"Free Fire olmosining bugungi narxini ko‘ring"} />

      <h2 id="katta">Bitta katta paketmi yoki bir nechta kichik?</h2>
      <ul>
        <li>3 ta 110 lik paket 330 olmos beradi, bitta 341 dan 11 ta kam.</li>
        <li>5 ta 110 lik paket 550 olmos beradi, bitta 572 dan 22 ta kam.</li>
      </ul>
      <p>Lekin keragidan ko‘p olish ham tejash emas. Buyum 400 olmos tursa va balansingizda 80 ta bo‘lsa, sizga 320 ta yetmaydi. 341 lik paket buni qoplaydi, 21 olmos ortib qoladi. Qo‘lingizda aniq summa bo‘lsa, <Link href="/blog/50-ming-somga-free-fire-olmos">50 ming so‘mga qancha olmos chiqishini</Link> hisoblab ko‘ring.</p>

      <h2 id="obuna">Haftalik va oylik obuna-chi?</h2>
      <p>Weekly va Monthly Membership olmosning bir qismini darrov, qolganini kunlarga bo‘lib beradi. Qolganini olish uchun har kuni o‘yinga kirasiz. Olmosning hammasi bugun kerak bo‘lsa, oddiy paket oling. Har kuni o‘ynasangiz, obuna foydaliroq chiqishi mumkin: u beradigan jami olmosni yuqoridagi formulaga qo‘yib solishtiring.</p>

      <h2 id="qadamlar">Bugungi narxni ko‘rish va olish: 5 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Paketlar MDH mintaqasidagi akkauntlar uchun. Akkauntingiz boshqa mintaqada ochilgan bo‘lsa, to‘lashdan oldin <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’dan so‘rang.</p>

      <h2 id="tolov">To‘lovda qancha qo‘shiladi?</h2>
      <GameFee locale="uz" />

      <h2 id="kelmadi">Pul yechildi, olmos kelmadi: nima qilaman?</h2>
      <Steps>
        <Step title={"Besh daqiqa kuting"}>O‘yindan chiqib, qayta kiring.</Step>
        <Step title={"Qancha oshganini hisoblang"}>Hozirgi balansdan oldingisini ayiring. Shu orada sarflagan olmosni ham qo‘shing.</Step>
        <Step title={"Player ID’ni solishtiring"}>Do‘kondagi «Buyurtmalar»da yozilgani o‘yindagi bilan bir xilmi?</Step>
        <Step title={"Qayta to‘lamang"}>Buyurtma raqami va chekni @StarsPaymeeSupport’ga yuboring. Do‘kon olmosni yetkaza olmasa, pul qaytariladi.</Step>
      </Steps>
      <Notice label={"Muhim"}>Olmos uchun faqat Player ID kerak. Parol, SMS kod yoki Google va Facebook’ga kirishni so‘ragan sotuvchi firibgar.</Notice>
      <p>Birinchi marta olayotgan bo‘lsangiz, <Link href="/blog/free-fire-olmos-sotib-olish">Free Fire olmos sotib olish</Link> maqolasidan boshlang.</p>
    </>
  );
}

const faqUz = [
  { question: "110 olmosga yana 10 ta bonus qo‘shiladimi?", answer: "Yo‘q, bonus 110 ning ichida: 100 asosiy va 10 bonus olmos." },
  { question: "Free Fire’da eng arzon paket qaysi?", answer: "Oddiy olmos paketlari ichida eng kam pul 110 olmosga ketadi. 100 olmosning narxi bo‘yicha esa odatda katta paketlar arzonroq. Bugungi narx bilan formulada tekshirib ko‘ring." },
  { question: "Free Fire MAX uchun olmosni alohida olish kerakmi?", answer: "Yo‘q. Free Fire va Free Fire MAX’da akkaunt ham, olmos ham bitta. Bir marta olsangiz, ikkalasida ko‘rinadi." },
  { question: "Do‘stimga olmos olsam bo‘ladimi?", answer: "Ha. Uning Player ID’sini yozasiz va do‘kon ko‘rsatgan nikni undan so‘rab tasdiqlaysiz." },
  { question: "Narx nega kechagidan boshqacha?", answer: "So‘mdagi narx dollar kursi bilan hisoblanadi, shuning uchun o‘zgarib turadi. Buyurtma ochilgandagi summa esa to‘lashingiz kerak bo‘lgan summa." },
  { question: "Tushgan olmosni qaytarsa bo‘ladimi?", answer: "Yo‘q. To‘lashdan oldin Player ID, nik va paketni yana bir bor tekshiring." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку, магазин откроется в браузере. Никому её не пересылайте." },
  { name: "Выберите Free Fire", text: "Игра находится в разделе «Игры». Там же видны сегодняшние цены пакетов." },
  { name: "Введите Player ID", text: "Он указан в профиле под ником. Нажмите «Проверить» и сравните показанный ник с ником в игре. Если не совпадает, не платите." },
  { name: "Выберите пакет", text: "Сравните его цену с другими по формуле выше." },
  { name: "Оплатите", text: "Выберите способ оплаты и подтвердите итоговую сумму. Алмазы обычно приходят за 2 минуты." },
];

function RuAnswer() {
  return <p><b>Разделите цену пакета на число алмазов и умножьте на 100: где получится меньше, тот и выгоднее.</b> Обычно в больших пакетах 100 алмазов стоят немного дешевле. Цена в сумах меняется вместе с курсом доллара, сегодняшнюю вы увидите в магазине StarsPaymee до оплаты. Запись «100+10» означает 110 алмазов.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#paketlar", label: "Пакеты: 110, 341, 572 и больше" },
          { href: "#bonus", label: "Что значит «100+10 алмазов»" },
          { href: "#hisob", label: "Какой пакет выгоднее" },
          { href: "#katta", label: "Один большой пакет или несколько маленьких" },
          { href: "#obuna", label: "А недельная и месячная подписка?" },
          { href: "#qadamlar", label: "Как узнать цену и купить: 5 шагов" },
          { href: "#tolov", label: "Сколько добавляется при оплате" },
          { href: "#kelmadi", label: "Деньги списались, а алмазов нет" },
        ]}
      />
      <h2 id="paketlar">Пакеты: 110, 341, 572 и больше</h2>
      <CompareTable
        headers={["Придёт на счёт", "Основные", "Бонус", "Как пишут в других местах"]}
        rows={[
          ["110 алмазов", "100", "10", "100+10"],
          ["341 алмаз", "310", "31", "310+31"],
          ["572 алмаза", "520", "52", "520+52"],
          ["1 166 алмазов", "1 060", "106", "1060+106"],
          ["2 398 алмазов", "2 180", "218", "2180+218"],
          ["6 160 алмазов", "5 600", "560", "5600+560"],
        ]}
      />

      <h2 id="bonus">Что значит «100+10 алмазов»</h2>
      <p>Первое число — основные алмазы, второе — бонус. На счёт придёт их сумма, то есть 110. Ещё десяти сверху не ждите: бонус уже внутри этого числа.</p>
      <p>Событие за пополнение в самой игре — другое дело. Награду за него выдаёт игра, и условия написаны только в окне события. Если берёте пакет ради события, сначала загляните туда.</p>

      <h2 id="hisob">Какой пакет выгоднее</h2>
      <p>Обычно тот, что больше: в пакете на 572 алмаза 100 алмазов стоят немного дешевле, чем в пакете на 110. Чтобы проверить, смотрите не на общую сумму, а на цену 100 алмазов:</p>
      <p><b>цена пакета ÷ число алмазов × 100</b></p>
      <p>Пример: если 341 алмаз стоит 34 100 сум, то 34 100 ÷ 341 × 100 = 10 000 сум. Эти числа взяты только для расчёта, настоящую цену возьмите в магазине. Посчитайте так же для 110 и 572 алмазов и сравните результаты.</p>
      <p>Берите общее число алмазов. Если разделить 34 100 не на 341, а на 310, пакет покажется дороже, чем он есть.</p>
      <InlineCta text={"Посмотрите сегодняшнюю цену алмазов Free Fire"} />

      <h2 id="katta">Один большой пакет или несколько маленьких</h2>
      <ul>
        <li>3 пакета по 110 дают 330 алмазов — на 11 меньше, чем один на 341.</li>
        <li>5 пакетов по 110 дают 550 алмазов — на 22 меньше, чем один на 572.</li>
      </ul>
      <p>Но покупать больше, чем нужно, — тоже не экономия. Если предмет стоит 400 алмазов, а на балансе 80, не хватает 320. Пакет на 341 это покрывает, и останется 21 алмаз. Если у вас есть определённая сумма, посчитайте, <Link href="/blog/50-ming-somga-free-fire-olmos">сколько алмазов выйдет на 50 тысяч сумов</Link>.</p>

      <h2 id="obuna">А недельная и месячная подписка?</h2>
      <p>Weekly и Monthly Membership дают часть алмазов сразу, а остальные — по дням, и за ними нужно каждый день заходить в игру. Если все алмазы нужны сегодня, берите обычный пакет. Если вы играете ежедневно, подписка может оказаться выгоднее: подставьте в формулу выше общее число алмазов, которое она даёт.</p>

      <h2 id="qadamlar">Как узнать цену и купить: 5 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Пакеты рассчитаны на аккаунты региона СНГ. Если ваш аккаунт создан в другом регионе, до оплаты спросите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>

      <h2 id="tolov">Сколько добавляется при оплате</h2>
      <GameFee locale="ru" />

      <h2 id="kelmadi">Деньги списались, а алмазов нет: что делать</h2>
      <Steps>
        <Step title={"Подождите пять минут"}>Выйдите из игры и войдите снова.</Step>
        <Step title={"Посчитайте, на сколько вырос баланс"}>Вычтите из нынешнего баланса прежний. Прибавьте алмазы, которые успели потратить.</Step>
        <Step title={"Сверьте Player ID"}>Совпадает ли он в разделе «Заказы» магазина с тем, что указан в игре?</Step>
        <Step title={"Не платите повторно"}>Отправьте номер заказа и чек в @StarsPaymeeSupport. Если магазин не сможет доставить алмазы, деньги вернут.</Step>
      </Steps>
      <Notice label={"Важно"}>Для алмазов нужен только Player ID. Продавец, который просит пароль, код из SMS или вход в Google и Facebook, — мошенник.</Notice>
      <p>Если покупаете впервые, начните со статьи <Link href="/blog/free-fire-olmos-sotib-olish">о покупке алмазов Free Fire</Link>.</p>
    </>
  );
}

const faqRu = [
  { question: "К 110 алмазам добавится ещё 10 бонусных?", answer: "Нет, бонус уже внутри: 100 основных и 10 бонусных алмазов." },
  { question: "Какой пакет в Free Fire самый дешёвый?", answer: "Среди обычных пакетов меньше всего денег уйдёт на 110 алмазов. А в пересчёте на 100 алмазов обычно выгоднее большие пакеты. Проверьте по формуле с сегодняшней ценой." },
  { question: "Нужно ли отдельно покупать алмазы для Free Fire MAX?", answer: "Нет. У Free Fire и Free Fire MAX общий аккаунт и общие алмазы. Одна покупка видна в обеих играх." },
  { question: "Можно ли купить алмазы другу?", answer: "Да. Введите его Player ID и попросите подтвердить ник, который покажет магазин." },
  { question: "Почему цена не такая, как вчера?", answer: "Цена в сумах считается по курсу доллара, поэтому меняется. Заплатить нужно ту сумму, которая указана в вашем заказе." },
  { question: "Можно ли вернуть полученные алмазы?", answer: "Нет. До оплаты ещё раз проверьте Player ID, ник и пакет." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal link and the store opens in your browser. Do not forward the link." },
  { name: "Choose Free Fire", text: "You will find it under “Games”. Today’s pack prices are shown there." },
  { name: "Enter your Player ID", text: "It is in your profile, under your nickname. Tap “Check” and compare the nickname shown with the one in the game. If they differ, do not pay." },
  { name: "Pick a pack", text: "Compare its price with the others using the formula above." },
  { name: "Pay", text: "Choose a payment method and confirm the final amount. Diamonds usually arrive within 2 minutes." },
];

function EnAnswer() {
  return <p><b>Divide the price of a pack by its number of diamonds and multiply by 100: the lowest result is the best deal.</b> In larger packs, 100 diamonds usually cost slightly less. Prices in so‘m move with the dollar rate, and the StarsPaymee store shows today’s before you pay. “100+10” means 110 diamonds in total.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#paketlar", label: "Packs: 110, 341, 572 and larger" },
          { href: "#bonus", label: "What does “100+10 diamonds” mean?" },
          { href: "#hisob", label: "Which pack is the best deal?" },
          { href: "#katta", label: "One large pack or several small ones?" },
          { href: "#obuna", label: "What about the weekly and monthly membership?" },
          { href: "#qadamlar", label: "Checking the price and buying: 5 steps" },
          { href: "#tolov", label: "What does the payment method add?" },
          { href: "#kelmadi", label: "You were charged but the diamonds have not arrived" },
        ]}
      />
      <h2 id="paketlar">Packs: 110, 341, 572 and larger</h2>
      <CompareTable
        headers={["You receive", "Base", "Bonus", "How others write it"]}
        rows={[
          ["110 diamonds", "100", "10", "100+10"],
          ["341 diamonds", "310", "31", "310+31"],
          ["572 diamonds", "520", "52", "520+52"],
          ["1,166 diamonds", "1,060", "106", "1060+106"],
          ["2,398 diamonds", "2,180", "218", "2180+218"],
          ["6,160 diamonds", "5,600", "560", "5600+560"],
        ]}
      />

      <h2 id="bonus">What does “100+10 diamonds” mean?</h2>
      <p>The first number is the base amount and the second is the bonus. You receive the sum, which is 110. Do not expect another 10 on top, because the bonus is already included.</p>
      <p>A top-up event inside the game is something else. The game itself gives that reward, and its terms are only shown in the event window. If you are buying a pack because of an event, read that window first.</p>

      <h2 id="hisob">Which pack is the best deal?</h2>
      <p>Usually the larger one: 100 diamonds cost slightly less in the 572 pack than in the 110 pack. To check, look at the price of 100 diamonds, not at the total:</p>
      <p><b>pack price ÷ number of diamonds × 100</b></p>
      <p>Example: if 341 diamonds cost 34,100 UZS, then 34,100 ÷ 341 × 100 = 10,000 UZS. These figures are only for the calculation, so take the real price from the store. Do the same for 110 and 572 diamonds and compare the results.</p>
      <p>Use the total number of diamonds. If you divide 34,100 by 310 instead of 341, the pack looks more expensive than it is.</p>
      <InlineCta text={"See today’s Free Fire diamond prices"} />

      <h2 id="katta">One large pack or several small ones?</h2>
      <ul>
        <li>Three packs of 110 give you 330 diamonds, 11 fewer than one pack of 341.</li>
        <li>Five packs of 110 give you 550 diamonds, 22 fewer than one pack of 572.</li>
      </ul>
      <p>Buying more than you need is not a saving either. If an item costs 400 diamonds and you have 80, you are 320 short. The 341 pack covers that and leaves you 21. If you have a set budget, work out <Link href="/blog/50-ming-somga-free-fire-olmos">how many diamonds 50,000 so‘m buys</Link>.</p>

      <h2 id="obuna">What about the weekly and monthly membership?</h2>
      <p>The Weekly and Monthly Membership give you some of the diamonds at once and the rest day by day, and you have to open the game every day to collect them. If you need all the diamonds today, take a regular pack. If you play daily, a membership may work out cheaper: put the total number of diamonds it gives into the formula above.</p>

      <h2 id="qadamlar">Checking the price and buying: 5 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>The packs are for accounts in the CIS region. If your account was created elsewhere, ask <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before you pay.</p>

      <h2 id="tolov">What does the payment method add?</h2>
      <GameFee locale="en" />

      <h2 id="kelmadi">You were charged but the diamonds have not arrived</h2>
      <Steps>
        <Step title={"Wait five minutes"}>Leave the game and sign in again.</Step>
        <Step title={"Work out how much the balance grew"}>Subtract your old balance from the current one. Add any diamonds you have spent since.</Step>
        <Step title={"Compare the Player ID"}>Is the one under “Orders” in the store the same as the one in the game?</Step>
        <Step title={"Do not pay twice"}>Send your order number and receipt to @StarsPaymeeSupport. If the store cannot deliver the diamonds, your money is returned.</Step>
      </Steps>
      <Notice label={"Important"}>Diamonds only need your Player ID. A seller who asks for your password, an SMS code or access to Google or Facebook is a scammer.</Notice>
    </>
  );
}

const faqEn = [
  { question: "Do I get another 10 bonus diamonds on top of 110?", answer: "No, the bonus is already included: 100 base and 10 bonus diamonds." },
  { question: "Which Free Fire pack is the cheapest?", answer: "Among the regular packs, 110 diamonds cost the least money. Per 100 diamonds, larger packs are usually cheaper. Check it with the formula and today’s price." },
  { question: "Do I need separate diamonds for Free Fire MAX?", answer: "No. Free Fire and Free Fire MAX share the same account and diamonds. One purchase shows up in both." },
  { question: "Can I buy diamonds for a friend?", answer: "Yes. Enter their Player ID and have them confirm the nickname the store shows." },
  { question: "Why is the price different from yesterday’s?", answer: "The price in so‘m is calculated from the dollar rate, so it changes. The amount to pay is the one shown in your order." },
  { question: "Can delivered diamonds be refunded?", answer: "No. Check the Player ID, nickname and pack once more before you pay." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 279,
  slug: SLUG,
  category: "O‘yinlar",
  type: "comparison",
  datePublished: "2026-12-14",
  dateModified: "2026-12-24",
  keywords: ["free fire olmos narxi","free fire almaz narxi","free fire 100+10 almaz nima","110 almaz necha som","341 almaz free fire","572 olmos free fire","free fire olmos paketlari","цена алмазов free fire","free fire 100+10 алмазов","сколько стоят 110 алмазов free fire","free fire diamonds price uzbekistan"],
  locales: {
    uz: {
      title: "Free Fire olmos narxi: 110, 341 yoki 572 olmos, qaysi biri arzon tushadi?",
      excerpt: "Free Fire olmos paketlarini to‘g‘ri solishtirish: «100+10» nima degani, 100 olmos narxini hisoblash formulasi, obuna bilan farqi va bugungi narxni ko‘rish yo‘li.",
      metaTitle: { absolute: "Free Fire olmos narxi: 110, 341 yoki 572 arzonmi?" },
      metaDescription: "Free Fire’da 100+10 almaz jami 110 olmos degani. Paketlar jadvali, 100 olmos narxini hisoblash formulasi, obuna bilan farqi va to‘lovda qo‘shiladigan haq.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Bugungi olmos narxini ko‘ring",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Free Fire’ni tanlang. Player ID yetadi, narx to‘lashdan oldin ko‘rinadi.",
      faq: faqUz,
    },
    ru: {
      title: "Цена алмазов Free Fire: что выгоднее, 110, 341 или 572?",
      excerpt: "Как правильно сравнить пакеты алмазов Free Fire: что значит «100+10», формула цены 100 алмазов, чем отличается подписка и где посмотреть сегодняшнюю цену.",
      metaTitle: { absolute: "Цена алмазов Free Fire: что выгоднее, 110, 341 или 572?" },
      metaDescription: "100+10 алмазов Free Fire — это 110. Таблица пакетов, формула цены 100 алмазов, чем отличается подписка и сколько добавляется к цене при оплате.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Посмотрите сегодняшнюю цену алмазов",
      ctaBody: "В магазине откройте «Игры» и выберите Free Fire. Достаточно Player ID, цена видна до оплаты.",
      faq: faqRu,
    },
    en: {
      title: "Free Fire Diamond Prices: Which Is the Best Deal, 110, 341 or 572?",
      excerpt: "How to compare Free Fire diamond packs properly: what “100+10” means, the formula for the price of 100 diamonds, how memberships differ and where to see today’s price.",
      metaTitle: { absolute: "Free Fire Diamond Prices: 110, 341 or 572?" },
      metaDescription: "In Free Fire, 100+10 diamonds means 110. See the pack table, the formula for the price of 100 diamonds, how memberships differ and what payment adds.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "See today’s diamond prices",
      ctaBody: "In the store, open “Games” and choose Free Fire. Your Player ID is enough, and you see the price before you pay.",
      faq: faqEn,
    },
  },
};
