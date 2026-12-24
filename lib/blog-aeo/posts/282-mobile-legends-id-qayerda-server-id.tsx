import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "mobile-legends-id-qayerda-server-id";

/**
 * Mobile Legends ID qayerda? User ID va Server ID’ni topish
 *
 * Qo‘lda qayta yozilgan (2026-12-24): ikki baravar qisqardi, ID joyi ko‘rsatilgan sxema qo‘shildi.
 * Niyat: olmos olayotgan odamdan ikkita raqam so‘ralgan, u ularni o‘yindan tez topmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   ID joyi va «uzun raqam (qisqa raqam)» ko‘rinishi — bir-biridan mustaqil to‘rtta qo‘llanmada bir xil.
 *   Do‘kondagi maydonlar, «Tekshirish» tugmasi, nik va mintaqa tekshiruvi, yetkazish vaqti: web.starstg.uz
 *   (jonli matnlar, uch tilda).
 *
 * Sxemadagi raqamlar o‘ylab topilgan. O‘yinning o‘z skrinshoti bo‘lsa, `IdSxema` o‘rniga qo‘yish mumkin.
 */

const SUPPORT = "https://t.me/StarsPaymeeSupport";
const USER = "12345678";
const SERVER = "1234";

/** Profildagi ID qatorining sxemasi: qaysi raqam User ID, qaysi biri Server ID. */
function IdSxema({ nick, user, server, caption }: { nick: string; user: string; server: string; caption: string }) {
  const part = (color: string) => ({ flex: "1 1 130px", borderTop: `3px solid ${color}`, paddingTop: 10 });
  const num = { display: "block", fontFamily: "var(--mono2)", fontSize: 24, lineHeight: 1.25, color: "var(--text)" };
  return (
    <figure style={{ margin: "22px 0" }}>
      <div role="img" aria-label={caption} style={{ border: "1px solid var(--line2)", borderRadius: 18, background: "var(--panel)", padding: "18px 18px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <span style={{ width: 44, height: 44, borderRadius: 12, background: "var(--grad)", flex: "none" }} />
          <span style={{ color: "var(--muted)" }}>{nick}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div style={part("var(--pink)")}>
            <span style={num}>{USER}</span>
            <span style={{ color: "var(--pink)" }}>{user}</span>
          </div>
          <div style={part("var(--cyan)")}>
            <span style={num}>({SERVER})</span>
            <span style={{ color: "var(--cyan)" }}>{server}</span>
          </div>
        </div>
      </div>
      <figcaption style={{ color: "var(--muted)", fontSize: 14, marginTop: 10 }}>{caption}</figcaption>
    </figure>
  );
}

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "O‘yinning bosh sahifasini oching", text: "Olmos kerak bo‘lgan akkauntga kirganingizni tekshiring." },
  { name: "Avataringizni bosing", text: "U ekranning chap yuqori burchagida turadi. Bossangiz, profil oynasi ochiladi." },
  { name: "ID qatorini toping", text: "Qavsgacha bo‘lgan uzun raqam User ID, qavs ichidagisi Server ID. Yonida nusxalash belgisi bo‘lsa, uni bosing." },
];

function UzAnswer() {
  return <p><b>Profilingizda.</b> O‘yin bosh sahifasida chap yuqoridagi avatarni bosing. U yerda ID mana shunday turadi: <b>{USER} ({SERVER})</b>. Qavsgacha bo‘lgan uzun raqam User ID, qavs ichidagisi Server ID. Olmos olayotganda ikkalasini alohida maydonga, qavssiz yozasiz.</p>;
}

function UzBody() {
  return (
    <>
      <IdSxema
        nick="Sizning nikingiz"
        user="User ID"
        server="Server ID (Zone ID)"
        caption="Profildagi ID qatori sxemada. Raqamlar misol uchun, o‘zingiznikini o‘yindan oling."
      />
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#qadamlar", label: "ID’ni o‘yindan topish: 3 qadam" },
          { href: "#maydon", label: "Qaysi raqam qaysi maydonga yoziladi?" },
          { href: "#xato", label: "Eng ko‘p uchraydigan 4 ta xato" },
          { href: "#tekshirish", label: "ID to‘g‘riligini to‘lashdan oldin qanday bilaman?" },
          { href: "#xavfsizlik", label: "ID’ni birovga bersam, xavflimi?" },
        ]}
      />
      <h2 id="qadamlar">ID’ni o‘yindan topish: 3 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Android’da ham, iPhone’da ham yo‘l bir xil.</p>

      <h2 id="maydon">Qaysi raqam qaysi maydonga yoziladi?</h2>
      <CompareTable
        headers={["Profilda yozilgani", "User ID maydoniga", "Server ID maydoniga"]}
        rows={[
          ["12345678 (1234)", "12345678", "1234"],
          ["987654321 (5678)", "987654321", "5678"],
        ]}
      />
      <p>Server ID’ni ba’zi saytlar Zone ID deb yozadi, ikkalasi bitta raqam. U yerga mamlakat nomi yoki telefon kodi yozilmaydi.</p>

      <h2 id="xato">Eng ko‘p uchraydigan 4 ta xato</h2>
      <ul>
        <li><b>Ikkala raqam bitta maydonda.</b> Nusxa olganda «12345678(1234)» birga tushadi. Uni ikkiga bo‘lib yozing.</li>
        <li><b>Qavs ham yozib yuborilgan.</b> Maydonga faqat raqam kiradi.</li>
        <li><b>ID o‘rniga nik yozilgan.</b> Nik emas, raqam kerak.</li>
        <li><b>Raqamlar ikki xil akkauntdan.</b> Do‘stingizga olayotgan bo‘lsangiz, ikkala raqamni ham o‘shandan so‘rang.</li>
      </ul>

      <h2 id="tekshirish">ID to‘g‘riligini to‘lashdan oldin qanday bilaman?</h2>
      <p>StarsPaymee do‘koni ID egasining nikini to‘lovdan oldin ko‘rsatadi:</p>
      <ol>
        <li><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali do‘konni oching, «O‘yinlar» bo‘limidan Mobile Legends’ni tanlang.</li>
        <li>User ID va Server ID’ni yozing, «Tekshirish»ni bosing.</li>
        <li>Chiqqan nikni o‘yindagi nik bilan solishtiring. Bir xil bo‘lsa, paketni tanlab to‘lang.</li>
      </ol>
      <p>Olmos odatda bir daqiqada tushadi. Akkauntingiz boshqa mintaqada ochilgan bo‘lsa, do‘kon shu mintaqaga o‘tish tugmasini chiqaradi: paketlar mintaqaga bog‘langan.</p>
      <Notice label={"Nik boshqa chiqsa, to‘lamang"}>Bitta raqam xato bo‘lsa, olmos begona odamga ketadi va qaytmaydi. ID qatorini o‘yindan qaytadan ko‘chiring. Yana boshqa nik chiqsa, <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</Notice>
      <InlineCta text={"Mobile Legends olmosini so‘mda oling"} />

      <h2 id="xavfsizlik">ID’ni birovga bersam, xavflimi?</h2>
      <p>Yo‘q. ID bilan akkauntga kirib bo‘lmaydi, u faqat olmos kimga tushishini bildiradi. Parol, SMS kod va Moonton, Google yoki Facebook akkauntingizga kirish ma’lumotini esa hech kimga bermang. Olmos yuborish uchun ular kerak emas.</p>
      <p>Paket tanlash va to‘lash tartibi <Link href="/blog/mobile-legends-olmos-sotib-olish">Mobile Legends olmos sotib olish</Link> maqolasida. Haftalik obuna yoki oddiy paket foydaliroqmi, <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">bu yerda</Link> solishtirganmiz.</p>
    </>
  );
}

const faqUz = [
  { question: "Zone ID va Server ID bir narsami?", answer: "Ha. Ikkalasi ham profildagi qavs ichida turgan raqam." },
  { question: "Do‘stimga olmos olsam, kimning ID’sini yozaman?", answer: "Olmos kimga tushishi kerak bo‘lsa, o‘shaning User ID va Server ID’sini. To‘lovni o‘z kartangizdan qilaverasiz." },
  { question: "Do‘kon «ID topilmadi» deyapti. Nima qilay?", answer: "Ko‘pincha bitta raqam tushib qolgan yoki Server ID xato bo‘ladi. ID qatorini o‘yindan qaytadan ko‘chiring va qavslarni olib tashlang." },
  { question: "Olmos kelmadi, ID to‘g‘ri edi. Nima qilay?", answer: "Besh daqiqa kuting va o‘yindan chiqib, qayta kiring. O‘zgarmasa, buyurtma raqamini @StarsPaymeeSupport’ga yuboring va qayta to‘lamang." },
  { question: "ID’ni o‘yinga kirmasdan bilsa bo‘ladimi?", answer: "Oldingi buyurtmangizda yozilgan bo‘lishi mumkin. Lekin boshqa akkauntga o‘tgan bo‘lsangiz, u eskirgan, shuning uchun o‘yindan qarab olish ishonchliroq." },
  { question: "Olmos olish uchun parol kerakmi?", answer: "Yo‘q, User ID va Server ID yetadi. Parol so‘ragan odam akkauntingizni o‘g‘irlamoqchi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте главный экран игры", text: "Проверьте, что вошли в тот аккаунт, на который нужны алмазы." },
  { name: "Нажмите на свой аватар", text: "Он в левом верхнем углу. Откроется окно профиля." },
  { name: "Найдите строку ID", text: "Длинное число до скобок — User ID, число в скобках — Server ID. Если рядом есть значок копирования, нажмите его." },
];

function RuAnswer() {
  return <p><b>В вашем профиле.</b> На главном экране игры нажмите на аватар слева вверху. Там ID записан так: <b>{USER} ({SERVER})</b>. Длинное число до скобок — User ID, число в скобках — Server ID. При покупке алмазов их вводят в разные поля и без скобок.</p>;
}

function RuBody() {
  return (
    <>
      <IdSxema
        nick="Ваш ник"
        user="User ID"
        server="Server ID (Zone ID)"
        caption="Схема строки ID в профиле. Числа приведены для примера, свои возьмите из игры."
      />
      <Toc
        label={"Содержание"}
        items={[
          { href: "#qadamlar", label: "Как найти ID в игре: 3 шага" },
          { href: "#maydon", label: "Какое число в какое поле вводить" },
          { href: "#xato", label: "4 самые частые ошибки" },
          { href: "#tekshirish", label: "Как проверить ID до оплаты" },
          { href: "#xavfsizlik", label: "Опасно ли показывать свой ID" },
        ]}
      />
      <h2 id="qadamlar">Как найти ID в игре: 3 шага</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>На Android и iPhone путь одинаковый.</p>

      <h2 id="maydon">Какое число в какое поле вводить</h2>
      <CompareTable
        headers={["Записано в профиле", "Поле User ID", "Поле Server ID"]}
        rows={[
          ["12345678 (1234)", "12345678", "1234"],
          ["987654321 (5678)", "987654321", "5678"],
        ]}
      />
      <p>Некоторые сайты называют Server ID словом Zone ID, это одно и то же число. Название страны или телефонный код туда не пишут.</p>

      <h2 id="xato">4 самые частые ошибки</h2>
      <ul>
        <li><b>Оба числа в одном поле.</b> При копировании «12345678(1234)» вставляется целиком. Разделите запись на две части.</li>
        <li><b>Вместе с числом вписаны скобки.</b> В поле нужны только цифры.</li>
        <li><b>Вместо ID указан ник.</b> Нужен номер, а не имя.</li>
        <li><b>Числа взяты из разных аккаунтов.</b> Если покупаете другу, попросите у него оба числа.</li>
      </ul>

      <h2 id="tekshirish">Как проверить ID до оплаты</h2>
      <p>Магазин StarsPaymee показывает ник владельца ID ещё до оплаты:</p>
      <ol>
        <li>Откройте магазин через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и в разделе «Игры» выберите Mobile Legends.</li>
        <li>Введите User ID и Server ID и нажмите «Проверить».</li>
        <li>Сравните ник на экране с ником в игре. Если совпадает, выбирайте пакет и платите.</li>
      </ol>
      <p>Алмазы обычно приходят за минуту. Если аккаунт создан в другом регионе, магазин покажет кнопку для перехода в него: пакеты привязаны к региону.</p>
      <Notice label={"Если ник другой, не платите"}>При ошибке в одной цифре алмазы уйдут чужому игроку, и вернуть их нельзя. Скопируйте строку ID из игры заново. Если снова виден чужой ник, напишите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Notice>
      <InlineCta text={"Купите алмазы Mobile Legends в сумах"} />

      <h2 id="xavfsizlik">Опасно ли показывать свой ID</h2>
      <p>Нет. Войти в аккаунт по ID нельзя, он лишь указывает, кому придут алмазы. А вот пароль, код из SMS и данные для входа в Moonton, Google или Facebook никому не давайте. Для отправки алмазов они не нужны.</p>
      <p>Как выбрать пакет и оплатить, описано в статье <Link href="/blog/mobile-legends-olmos-sotib-olish">о покупке алмазов Mobile Legends</Link>. Что выгоднее, недельный пропуск или обычный пакет, мы сравнили <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">здесь</Link>.</p>
    </>
  );
}

const faqRu = [
  { question: "Zone ID и Server ID — это одно и то же?", answer: "Да. Оба названия означают число в скобках в вашем профиле." },
  { question: "Покупаю алмазы другу. Чей ID указывать?", answer: "User ID и Server ID того, кому нужны алмазы. Платить можно со своей карты." },
  { question: "Магазин пишет «ID не найден». Что делать?", answer: "Чаще всего пропущена цифра или неверен Server ID. Скопируйте строку ID из игры ещё раз и уберите скобки." },
  { question: "Алмазы не пришли, хотя ID верный. Что делать?", answer: "Подождите пять минут, выйдите из игры и войдите снова. Если ничего не изменилось, отправьте номер заказа в @StarsPaymeeSupport и не платите повторно." },
  { question: "Можно ли узнать ID, не заходя в игру?", answer: "Он мог сохраниться в прошлом заказе. Но если вы сменили аккаунт, запись устарела, поэтому надёжнее посмотреть в игре." },
  { question: "Нужен ли пароль для покупки алмазов?", answer: "Нет, достаточно User ID и Server ID. Тот, кто просит пароль, хочет украсть аккаунт." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the main screen of the game", text: "Make sure you are signed in to the account that needs the diamonds." },
  { name: "Tap your avatar", text: "It is in the top left corner. Your profile opens." },
  { name: "Find the ID line", text: "The long number before the brackets is your User ID, and the one inside them is your Server ID. If there is a copy icon next to it, tap it." },
];

function EnAnswer() {
  return <p><b>In your profile.</b> On the main screen of the game, tap your avatar in the top left corner. Your ID looks like this: <b>{USER} ({SERVER})</b>. The long number before the brackets is your User ID, and the number inside is your Server ID. When you buy diamonds, type them into separate fields, without the brackets.</p>;
}

function EnBody() {
  return (
    <>
      <IdSxema
        nick="Your nickname"
        user="User ID"
        server="Server ID (Zone ID)"
        caption="A drawing of the ID line in your profile. The numbers are examples, so take your own from the game."
      />
      <Toc
        label={"Contents"}
        items={[
          { href: "#qadamlar", label: "Finding your ID in the game: 3 steps" },
          { href: "#maydon", label: "Which number goes into which field?" },
          { href: "#xato", label: "The 4 most common mistakes" },
          { href: "#tekshirish", label: "How do I check the ID before paying?" },
          { href: "#xavfsizlik", label: "Is it risky to share your ID?" },
        ]}
      />
      <h2 id="qadamlar">Finding your ID in the game: 3 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>The steps are the same on Android and iPhone.</p>

      <h2 id="maydon">Which number goes into which field?</h2>
      <CompareTable
        headers={["Shown in your profile", "User ID field", "Server ID field"]}
        rows={[
          ["12345678 (1234)", "12345678", "1234"],
          ["987654321 (5678)", "987654321", "5678"],
        ]}
      />
      <p>Some sites call the Server ID a Zone ID. It is the same number. Do not enter a country name or phone code there.</p>

      <h2 id="xato">The 4 most common mistakes</h2>
      <ul>
        <li><b>Both numbers in one field.</b> When you copy the line, “12345678(1234)” is pasted as a whole. Split it in two.</li>
        <li><b>The brackets were typed too.</b> The field takes digits only.</li>
        <li><b>A nickname instead of an ID.</b> You need the number, not the name.</li>
        <li><b>Numbers from two different accounts.</b> If you are buying for a friend, ask them for both numbers.</li>
      </ul>

      <h2 id="tekshirish">How do I check the ID before paying?</h2>
      <p>The StarsPaymee store shows the nickname behind an ID before you pay:</p>
      <ol>
        <li>Open the store through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> and choose Mobile Legends under “Games”.</li>
        <li>Enter your User ID and Server ID and tap “Check”.</li>
        <li>Compare the nickname on the screen with the one in the game. If they match, choose a pack and pay.</li>
      </ol>
      <p>Diamonds usually arrive within a minute. If your account was created in another region, the store shows a button to switch to it, because packs are tied to a region.</p>
      <Notice label={"Different nickname? Do not pay"}>With one wrong digit, the diamonds go to a stranger and cannot be returned. Copy the ID line from the game again. If you still see someone else’s nickname, write to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Notice>
      <InlineCta text={"Buy Mobile Legends diamonds in so‘m"} />

      <h2 id="xavfsizlik">Is it risky to share your ID?</h2>
      <p>No. Nobody can sign in with your ID. It only tells the store who should receive the diamonds. Never share your password, an SMS code or the sign-in details of your Moonton, Google or Facebook account. They are not needed to send diamonds.</p>
      <p>Not sure what to buy? We compared the weekly pass with a regular diamond pack <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">here</Link>.</p>
    </>
  );
}

const faqEn = [
  { question: "Are Zone ID and Server ID the same thing?", answer: "Yes. Both names mean the number in brackets in your profile." },
  { question: "I am buying diamonds for a friend. Whose ID do I enter?", answer: "The User ID and Server ID of the person who should receive them. You can pay from your own card." },
  { question: "The store says “ID not found”. What should I do?", answer: "Usually a digit is missing or the Server ID is wrong. Copy the ID line from the game again and remove the brackets." },
  { question: "The ID was right but the diamonds did not arrive. What now?", answer: "Wait five minutes, then leave the game and sign in again. If nothing changes, send your order number to @StarsPaymeeSupport and do not pay twice." },
  { question: "Can I find my ID without opening the game?", answer: "It may be saved in an earlier order. If you have switched accounts since then it is out of date, so checking in the game is safer." },
  { question: "Do I need my password to buy diamonds?", answer: "No, the User ID and Server ID are enough. Anyone who asks for your password wants to steal the account." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 282,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Smartfonni ushlab turgan qo‘l",
      ru: "Рука со смартфоном",
      en: "A hand holding a smartphone",
    },
    credit: { label: "Tomáš Hustoles / Burst", href: "https://www.shopify.com/stock-photos/photos/a-woman-plays-on-her-phone" },
  },
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-20",
  dateModified: "2026-12-24",
  keywords: ["mobile legends id qayerda","mlbb server id topish","zone id nima","mobile legends user id qayerda","mobile legends server id qayerda","mlbb id qanday topiladi","mobile legends olmos uchun id","где найти id mobile legends","zone id mobile legends что это","как узнать server id mlbb","mobile legends user id and server id","where to find mlbb id"],
  locales: {
    uz: {
      title: "Mobile Legends ID qayerda? User ID va Server ID’ni topish",
      excerpt: "ID o‘yindagi profilingizda turadi. Qaysi raqam User ID, qaysi biri Server ID, ularni qayerga yozish va to‘lashdan oldin qanday tekshirish: sxema va 3 qadam.",
      metaTitle: { absolute: "Mobile Legends ID qayerda? User ID va Server ID" },
      metaDescription: "Mobile Legends ID profilingizda turadi: avatarni bosing. 12345678 (1234) yozuvida User ID — 12345678, Server ID — 1234. Sxema, 3 qadam va 4 ta xato.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Olmosni ID bo‘yicha oling",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Mobile Legends’ni tanlang. Nikingiz to‘lovdan oldin chiqadi, parol so‘ralmaydi.",
      faq: faqUz,
    },
    ru: {
      title: "Где найти ID в Mobile Legends: User ID и Server ID",
      excerpt: "ID указан в профиле игры. Какое число — User ID, а какое — Server ID, куда их вводить и как проверить до оплаты: схема и 3 шага.",
      metaTitle: { absolute: "Где найти ID в Mobile Legends: User ID и Server ID" },
      metaDescription: "ID в Mobile Legends указан в профиле: нажмите на аватар. В записи 12345678 (1234) User ID — 12345678, Server ID — 1234. Схема, 3 шага и 4 ошибки.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите алмазы по ID",
      ctaBody: "В магазине откройте «Игры» и выберите Mobile Legends. Ник виден до оплаты, пароль не нужен.",
      faq: faqRu,
    },
    en: {
      title: "Where to Find Your Mobile Legends User ID and Server ID",
      excerpt: "Your ID is in your in-game profile. Which number is the User ID, which is the Server ID, where to enter them and how to check them before paying: a drawing and 3 steps.",
      metaTitle: { absolute: "Find Your Mobile Legends User ID and Server ID" },
      metaDescription: "Your Mobile Legends ID is in your profile: tap the avatar. In 12345678 (1234), the User ID is 12345678 and the Server ID is 1234. A drawing and 3 steps.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Buy diamonds with your ID",
      ctaBody: "In the store, open “Games” and choose Mobile Legends. You see the nickname before you pay, and no password is needed.",
      faq: faqEn,
    },
  },
};
