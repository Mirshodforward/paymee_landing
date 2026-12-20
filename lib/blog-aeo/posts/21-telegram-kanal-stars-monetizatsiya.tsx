import { Link } from "@/i18n/navigation";
import { GramNote } from "./_gram-note";
import { Toc, InfoGrid, InfoCard, InlineCta, KeyFacts, Steps, Step, Sources } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-kanal-stars-monetizatsiya";

function UzAnswer() {
  return (
    <p>
      Telegram kanalni Stars yordamida monetizatsiya qilish — bu obunachilardan Telegram’ning rasmiy yulduzlari orqali
      daromad olish demak: pulli postlar (paid media), Stars asosidagi obuna, Star Reactions, pulli xabarlar va sovg‘alar.
      Ishlab topilgan Stars keyin Fragment orqali Gram’ga (sobiq TON), undan pulga chiqariladi. Stars obuna va pullik
      postlar uchun obunachi chegarasi yo‘q; <strong>1000 obunachi</strong> faqat reklama daromadini bo‘lishish uchun kerak.
    </p>
  );
}

function UzBody() {
  return (
    <>
      <Toc
        label="Mundarija"
        items={[
          { href: "#nima", label: "Stars monetizatsiyasi nima" },
          { href: "#usullar", label: "Kanaldan daromad olishning 6 yo‘li" },
          { href: "#bosqichlar", label: "Bosqichma-bosqich yoqish" },
          { href: "#pulga", label: "Stars’ni pulga chiqarish" },
          { href: "#maslahat", label: "Daromadni oshirish maslahatlari" },
        ]}
      />

      <h2 id="nima">Telegram Stars monetizatsiyasi nima?</h2>
      <p>
        2024-yildan boshlab Telegram kreatorlarga rasmiy monetizatsiya vositasini berdi:{" "}
        <strong>Telegram Stars</strong>. Obunachilar sizga yulduz yuboradi yoki pulli kontentingizni Stars bilan sotib
        oladi, siz esa jamlangan Stars’ni real pulga aylantirasiz. Bu — reklama joylashuvidan mustaqil, to‘g‘ridan-to‘g‘ri
        auditoriyadan keladigan daromad. Stars nima ekani va qanday ishlashini{" "}
        <Link href="/blog/telegram-stars-qanday-ishlaydi">«Stars qanday ishlaydi»</Link> maqolasida ko‘ring.
      </p>

      <h2 id="usullar">Kanaldan Stars orqali daromad olishning 6 yo‘li</h2>
      <InfoGrid>
        <InfoCard emoji="📺" title="1. Pulli postlar (Paid Media)">
          Post, video yoki fayllarni Stars evaziga «qulflaysiz» — faqat to‘lagan obunachi ko‘radi.
        </InfoCard>
        <InfoCard emoji="🔁" title="2. Stars obuna">
          Yopiq kanalga oylik Stars-obuna qo‘yasiz; har oy avtomatik yangilanadigan barqaror daromad. Sozlash qadamlari —{" "}
          <Link href="/blog/telegram-pullik-kanal-stars-obuna">pullik kanal qo‘llanmasi</Link>.
        </InfoCard>
        <InfoCard emoji="👍" title="3. Star Reactions">
          Obunachi postingizga yulduzli reaksiya bosadi — har bir reaksiya to‘g‘ridan-to‘g‘ri daromad. Yoqish va qoidalar —{" "}
          <Link href="/blog/telegram-star-reaksiyalari">Star reaksiyalari qo‘llanmasi</Link>.
        </InfoCard>
        <InfoCard emoji="✉️" title="4. Pulli xabarlar">
          Bot yoki shaxsiy hisobda kelgan xabarlar uchun Stars’da narx belgilaysiz.
        </InfoCard>
        <InfoCard emoji="🎁" title="5. Sovg‘a va tip’lar">
          Obunachilar minnatdorchilik uchun sovg‘a (Gift) yoki ixtiyoriy «tip» yuboradi.
        </InfoCard>
        <InfoCard emoji="🤖" title="6. Bot / Mini App to‘lovlari">
          Kanal atrofidagi bot yoki Mini App’da raqamli mahsulot va xizmatlarni Stars bilan sotasiz.
        </InfoCard>
      </InfoGrid>

      <InlineCta text="Obunachilaringizga Stars kerak bo‘lsa — botda so‘mda 5 soniyada oladi." />

      <h2 id="bosqichlar">Kanal monetizatsiyasini bosqichma-bosqich yoqish</h2>
      <Steps>
        <Step title="Talablarni tekshiring">
          Stars obuna, pullik post va reaksiyalar uchun obunachi chegarasi yo‘q; 1000 obunachi faqat reklama daromadi
          (Telegram Ads) uchun kerak. Telegram qoidalariga rioya shart.
        </Step>
        <Step title="Kanal sozlamalarini oching">
          Kanal → «Statistika / Monetizatsiya» bo‘limiga o‘ting (mavjud bo‘lsa).
        </Step>
        <Step title="Stars monetizatsiyasini ulang">
          Star Reactions va pulli kontentni yoqing; TON hamyonini (masalan, Wallet) bog‘lang.
        </Step>
        <Step title="Pulli kontent joylang">
          Bir nechta pulli post yoki obuna darajasini sinab ko‘ring — narxni auditoriyaga moslang.
        </Step>
        <Step title="Daromadni kuzating">
          Statistika orqali qaysi format ko‘proq Stars keltirishini tahlil qiling.
        </Step>
      </Steps>

      <KeyFacts label="Muhim raqamlar">
        <li>
          <b>1000+</b> obunachi — faqat reklama daromadini bo‘lishish uchun; Stars funksiyalarida chegara yo‘q
        </li>
        <li>
          <b>~0,013 $</b> — bitta yulduzning taxminiy bozor qiymati
        </li>
        <li>
          <b>Fragment</b> — Stars’ni TON’ga, undan pulga chiqarish platformasi
        </li>
      </KeyFacts>

      <h2 id="xarajat">Kanal egasi Stars’ni nimaga sarflaydi?</h2>
      <p>
        Monetizatsiya faqat daromad tomoni emas. Kanalni yuritishda egasining o‘zi ham Stars sarflaydi — ko‘pchilik
        buni hisobga olmaydi va balans kerak paytda bo‘sh chiqadi:
      </p>
      <ul>
        <li>Dizayn va grafika botlari — post kartinkasi, banner, oblojka.</li>
        <li>Statistika va tahlil xizmatlari — auditoriya o‘sishi va reklama samarasi.</li>
        <li>Reklama va targeting botlari — joylashtirish va o‘lchov.</li>
        <li>AI botlar — matn, sarlavha va kontent rejasini tayyorlash.</li>
      </ul>
      <p>
        Shuning uchun kanal byudjetini ikki tomonlama rejalashtirgan ma’qul: kelayotgan Stars va ketayotgan Stars.
        Kichik, lekin sodiq auditoriyada ham bu hisob ishlaydi — Stars reklama shartnomasisiz to‘g‘ridan-to‘g‘ri
        moliyaviy aloqa ochadi.
      </p>

      <p>
        Kanal topgan Stars’ni shu kanal reklamasiga ham sarflash mumkin — reklamada 1 Star = 0,02 USD kredit; qachon
        foydali — <Link href="/blog/telegram-ads-stars-sarflash">Stars’ni Telegram Ads’ga sarflash yoki yechib olish</Link>.
      </p>

      <h2 id="pulga">Ishlab topilgan Stars’ni pulga qanday chiqariladi?</h2>
      <p>
        Kreator jamlagan Stars belgilangan chegaradan oshgach, ularni <strong>Fragment</strong> orqali TON
        kriptovalyutasiga aylantiradi, so‘ng TON’ni pulga chiqaradi. Bu jarayon oddiy foydalanuvchi sotib olgan Stars’ga
        taalluqli emas — faqat monetizatsiyadan ishlab topilgan yulduzlar chiqariladi. Batafsil —{" "}
        <Link href="/blog/telegram-stars-daromad-qilish-mumkinmi">«Stars orqali daromad qilish mumkinmi»</Link> va{" "}
        «Telegram Creator Economy» maqolalarida.
      </p>

      <h2 id="maslahat">Daromadni oshirishning 4 maslahati</h2>
      <ul>
        <li>
          <strong>Barqaror qiymat bering:</strong> pulli kontent bepul postdan aniq ustun bo‘lsin — eksklyuziv, chuqur,
          amaliy.
        </li>
        <li>
          <strong>Obunani asos qiling:</strong> bir martalik xariddan ko‘ra oylik obuna barqarorroq daromad beradi.
        </li>
        <li>
          <strong>Star Reactions’ni rag‘batlantiring:</strong> yaxshi postlarga reaksiya so‘rash odatiy va samarali.
        </li>
        <li>
          <strong>Narxni sinab ko‘ring:</strong> kichik paketlardan boshlab, auditoriya reaksiyasiga qarab moslang.
        </li>
      </ul>
      <p>
        Stars bilan yana nima qilish mumkinligini{" "}
        <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">«Stars ishlatish usullari»</Link> maqolasida
        ko‘rasiz; umumiy ekotizim esa{" "}
        «Telegram ekotizimi» maqolasida yoritilgan.
      </p>

      <GramNote locale="uz" />
      <Sources
        label="Manbalar"
        items={[
          { href: "https://telegram.org/blog/telegram-stars", label: "telegram.org/blog/telegram-stars", note: "Stars va monetizatsiya" },
          { href: "https://core.telegram.org/api/stars", label: "core.telegram.org/api/stars", note: "texnik hujjat" },
          { href: "https://fragment.com", label: "fragment.com", note: "Stars ↔ Gram (TON) chiqarish" },
        ]}
      />
    </>
  );
}

function RuAnswer() {
  return (
    <p>
      Монетизация Telegram-канала через Stars — это доход от подписчиков в официальной валюте Telegram: платные посты
      (paid media), подписка на основе Stars, Star Reactions, платные сообщения и подарки. Заработанные Stars затем
      выводятся через Fragment в Gram (бывший TON), а оттуда в деньги. Для Stars-подписки и платных постов порога по
      подписчикам нет; <strong>1000 подписчиков</strong> нужны только для доли рекламного дохода.
    </p>
  );
}

function RuBody() {
  return (
    <>
      <Toc
        label="Содержание"
        items={[
          { href: "#nima", label: "Что такое монетизация через Stars" },
          { href: "#usullar", label: "6 способов дохода с канала" },
          { href: "#bosqichlar", label: "Пошаговое включение" },
          { href: "#pulga", label: "Вывод Stars в деньги" },
          { href: "#maslahat", label: "Советы по росту дохода" },
        ]}
      />

      <h2 id="nima">Что такое монетизация через Telegram Stars?</h2>
      <p>
        С 2024 года Telegram дал авторам официальный инструмент монетизации — <strong>Telegram Stars</strong>. Подписчики
        отправляют вам звёзды или покупают платный контент за Stars, а вы конвертируете накопленные Stars в реальные
        деньги. Это доход напрямую от аудитории, независимый от размещения рекламы. Что такое Stars и как они работают —
        в статье <Link href="/blog/telegram-stars-qanday-ishlaydi">«Как работают Stars»</Link>.
      </p>

      <h2 id="usullar">6 способов зарабатывать на канале через Stars</h2>
      <InfoGrid>
        <InfoCard emoji="📺" title="1. Платные посты (Paid Media)">
          Пост, видео или файлы «закрываются» за Stars — видит только оплативший подписчик.
        </InfoCard>
        <InfoCard emoji="🔁" title="2. Подписка на Stars">
          Закрытый канал с ежемесячной Stars-подпиской — стабильный автопродлеваемый доход. Как настроить —{" "}
          <Link href="/blog/telegram-pullik-kanal-stars-obuna">руководство по платному каналу</Link>.
        </InfoCard>
        <InfoCard emoji="👍" title="3. Star Reactions">
          Подписчик ставит звёздную реакцию на пост — каждая реакция это прямой доход. Как включить и правила —{" "}
          <Link href="/blog/telegram-star-reaksiyalari">руководство по Star-реакциям</Link>.
        </InfoCard>
        <InfoCard emoji="✉️" title="4. Платные сообщения">
          В боте или личке задаёте цену в Stars за входящие сообщения.
        </InfoCard>
        <InfoCard emoji="🎁" title="5. Подарки и чаевые">
          Подписчики шлют подарок (Gift) или добровольные чаевые в благодарность.
        </InfoCard>
        <InfoCard emoji="🤖" title="6. Оплата в боте / Mini App">
          Продаёте цифровые товары и услуги за Stars в боте или Mini App вокруг канала.
        </InfoCard>
      </InfoGrid>

      <InlineCta text="Если подписчикам нужны Stars — в боте купят в сумах за 5 секунд." />

      <h2 id="bosqichlar">Пошаговое включение монетизации канала</h2>
      <Steps>
        <Step title="Проверьте требования">
          Для Stars-подписки, платных постов и реакций порога по подписчикам нет; 1000 подписчиков нужны только для
          рекламного дохода (Telegram Ads). Соблюдение правил Telegram обязательно.
        </Step>
        <Step title="Откройте настройки канала">
          Канал → раздел «Статистика / Монетизация» (если доступен).
        </Step>
        <Step title="Подключите монетизацию Stars">
          Включите Star Reactions и платный контент; привяжите TON-кошелёк (например, Wallet).
        </Step>
        <Step title="Разместите платный контент">
          Попробуйте несколько платных постов или уровней подписки — подберите цену под аудиторию.
        </Step>
        <Step title="Отслеживайте доход">
          Через статистику анализируйте, какой формат приносит больше Stars.
        </Step>
      </Steps>

      <KeyFacts label="Важные цифры">
        <li>
          <b>1000+</b> подписчиков — только для доли рекламного дохода; у Stars-функций порога нет
        </li>
        <li>
          <b>~0,013 $</b> — примерная рыночная стоимость одной звезды
        </li>
        <li>
          <b>Fragment</b> — платформа вывода Stars в TON и далее в деньги
        </li>
      </KeyFacts>

      <p>
        Заработанные каналом Stars можно потратить и на рекламу этого канала — в рекламе 1 Star = 0,02 USD кредита;
        когда это выгоднее — <Link href="/blog/telegram-ads-stars-sarflash">Stars канала на Telegram Ads: вывести или в рекламу</Link>.
      </p>

      <h2 id="pulga">Как вывести заработанные Stars в деньги?</h2>
      <p>
        Когда автор накопит Stars сверх установленного порога, он конвертирует их в криптовалюту TON через{" "}
        <strong>Fragment</strong>, а затем выводит TON в деньги. Это не относится к Stars, купленным обычным
        пользователем — выводятся только звёзды, заработанные на монетизации. Подробнее — в статьях{" "}
        <Link href="/blog/telegram-stars-daromad-qilish-mumkinmi">«Можно ли заработать на Stars»</Link> и{" "}
        «Telegram Creator Economy».
      </p>

      <h2 id="maslahat">4 совета по росту дохода</h2>
      <ul>
        <li>
          <strong>Давайте ценность:</strong> платный контент должен явно превосходить бесплатный — эксклюзив, глубина,
          польза.
        </li>
        <li>
          <strong>Делайте ставку на подписку:</strong> ежемесячная подписка стабильнее разовых покупок.
        </li>
        <li>
          <strong>Поощряйте Star Reactions:</strong> просить реакцию на хорошие посты — нормально и эффективно.
        </li>
        <li>
          <strong>Тестируйте цену:</strong> начните с малых пакетов и подстраивайтесь под реакцию аудитории.
        </li>
      </ul>
      <p>
        Что ещё можно делать со Stars — в статье{" "}
        <Link href="/blog/telegram-stars-nima-uchun-ishlatiladi-usullar">«Способы использования Stars»</Link>; общая
        экосистема раскрыта в{" "}
        «Экосистема Telegram».
      </p>

      <GramNote locale="ru" />
      <Sources
        label="Источники"
        items={[
          { href: "https://telegram.org/blog/telegram-stars", label: "telegram.org/blog/telegram-stars", note: "Stars и монетизация" },
          { href: "https://core.telegram.org/api/stars", label: "core.telegram.org/api/stars", note: "техническая документация" },
          { href: "https://fragment.com", label: "fragment.com", note: "вывод Stars ↔ Gram (TON)" },
        ]}
      />
    </>
  );
}

const enSteps = [
  { name: "Choose a format", text: "Decide whether readers pay for access, a specific post or voluntary support." },
  { name: "Check permissions", text: "Open the channel settings and check which options your account can manage." },
  { name: "Set the terms", text: "Choose the feature and check the price and billing period shown to readers." },
  { name: "Publish the offer", text: "Explain exactly what readers receive and how to request help." },
  { name: "Review the results", text: "Compare the channel’s transaction records with views and renewals." },
];

function EnAnswer() {
  return (
    <p>
      Telegram channel owners can use paid reactions for voluntary support, paid media for individual photos or videos and subscription links for monthly access. Pick a format that fits what you publish. Before sharing the offer, check how much a reader pays, what it unlocks and whether the charge repeats.
    </p>
  );
}

function EnBody() {
  return (
    <>
      <Toc label="On this page" items={[
        { href: "#nima", label: "Channel earnings" }, { href: "#usullar", label: "Six options" },
        { href: "#bosqichlar", label: "Setup" }, { href: "#xarajat", label: "Costs" },
        { href: "#pulga", label: "Balances" }, { href: "#maslahat", label: "Review" },
      ]} />
      <h2 id="nima">What does a channel earn?</h2>
      <p>A reader can spend Stars on a specific offer or send a paid reaction to support a post. The offer determines where the Stars go. A channel, a separate bot and a personal account can have different balances.</p>
      <h2 id="usullar">Which of these six options fits your channel?</h2>
      <InfoGrid>
        <InfoCard title="1. Paid media">Publish a preview and set a price for a photo or video. Tell readers what they’ll see once they unlock it.</InfoCard>
        <InfoCard title="2. Monthly subscriptions">Create a paid invitation for recurring access to a private channel. See <Link href="/blog/telegram-pullik-kanal-stars-obuna">how paid channel subscriptions work</Link>.</InfoCard>
        <InfoCard title="3. Star reactions">Keep the post open to everyone and let readers decide whether to support it with a <Link href="/blog/telegram-star-reaksiyalari">paid reaction</Link>.</InfoCard>
        <InfoCard title="4. Paid messages">If enabled, the sender sees a price before contacting a channel. Read about <Link href="/blog/kanal-direct-messages-stars-narxi">channel direct messages</Link>.</InfoCard>
        <InfoCard title="5. Gifts">Readers can <Link href="/blog/telegram-kanalga-sovga-yuborish">send a channel a gift</Link>. Check how the gift is recorded before counting it as spendable Stars.</InfoCard>
        <InfoCard title="6. Bots and mini apps">A separate bot can sell a digital product to readers. Keep its payment and delivery records separate from the channel’s own activity.</InfoCard>
      </InfoGrid>
      <h2 id="bosqichlar">How do I start with one format?</h2>
      <Steps>
        {enSteps.map(({ name, text }) => <Step key={name} title={name}>{text}</Step>)}
      </Steps>
      <p>For paid reactions, open the channel’s reaction settings. For subscriptions, create an invite link in the channel’s invite management screen and look for the monthly fee option. Check the options available to the channel you manage.</p>
      <InlineCta />

      <h2 id="xarajat">Which costs should I record?</h2>
      <p>Keep a separate record of what the channel receives and what you spend on design, editing, analytics and promotion. For a subscription, include the time it takes to prepare a month of material. For a paid video, record the production cost of that video.</p>
      <h2 id="pulga">How do I read the balance?</h2>
      <p>Check the channel’s own revenue and transaction screens. A reader’s personal balance is separate from creator earnings. Review the <Link href="/blog/telegram-stars-21-kunlik-kutish-muddati">availability period for earned Stars</Link> before treating a pending amount as available.</p>
      <h2 id="maslahat">How can I compare results?</h2>
      <KeyFacts label="Four questions after publication">
        <li>How many people saw the offer?</li>
        <li>How many readers paid, and how many chose to renew?</li>
        <li>Did anyone need help finding the promised content?</li>
        <li>After production costs, which format can you keep publishing consistently?</li>
      </KeyFacts>
      <Sources label="Sources" items={[
        { href: "https://telegram.org/blog/superchannels-star-reactions-subscriptions", label: "Telegram", note: "Star reactions and subscription links" },
        { href: "https://telegram.org/blog/mini-app-bar-paid-media-and-more", label: "Telegram", note: "Paid photos and videos" },
        { href: "https://telegram.org/tos/stars", label: "Telegram Stars terms", note: "Personal balances and digital purchases" },
      ]} />
    </>
  );
}

export const post: AeoPost = {
  slug: SLUG,
  category: "Biznes",
  type: "howto",
  datePublished: "2026-06-29",
  dateModified: "2026-12-19",
  keywords: [
    "telegram kanal monetizatsiya",
    "telegram stars monetizatsiya",
    "telegram kanal daromad",
    "telegram creator",
    "telegram stars monetization",
    "kanalni pullik qilish",
  ],
  howToSteps: [
    { name: "Talablarni tekshiring", text: "Stars funksiyalari uchun obunachi chegarasi yo‘q (1000 obunachi — faqat reklama daromadi uchun); Telegram qoidalariga rioya shart." },
    { name: "Kanal sozlamalarini oching", text: "Kanal → Statistika/Monetizatsiya bo‘limiga o‘ting." },
    { name: "Stars monetizatsiyasini ulang", text: "Star Reactions va pulli kontentni yoqing, TON hamyonini bog‘lang." },
    { name: "Pulli kontent joylang", text: "Pulli post yoki obuna darajasini sinab, narxni auditoriyaga moslang." },
    { name: "Daromadni kuzating", text: "Statistika orqali qaysi format ko‘proq Stars keltirishini tahlil qiling." },
  ],
  locales: {
    uz: {
      title: "Telegram kanalni Stars yordamida monetizatsiya qilish (2026)",
      excerpt:
        "Telegram kanaldan Stars orqali daromad olishning 6 yo‘li: pulli postlar, obuna, Star Reactions, sovg‘alar. Yoqish bosqichlari va Stars’ni pulga chiqarish.",
      metaTitle: "Telegram kanal monetizatsiya — Stars bilan daromad 2026",
      metaDescription:
        "Telegram kanalni Stars yordamida monetizatsiya qilish: pulli postlar, obuna, Star Reactions, sovg‘alar orqali daromad, yoqish bosqichlari va Fragment orqali pulga chiqarish.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Auditoriyangizga Stars kerakmi?",
      ctaBody: "Obunachilaringiz @StarsPaymee_bot orqali so‘mda, mahalliy karta bilan 5 soniyada Stars oladi.",
      faq: [
        {
          question: "Telegram kanalni monetizatsiya qilish uchun nechta obunachi kerak?",
          answer:
            "Stars obuna, pullik post va Star Reactions uchun obunachi chegarasi yo‘q — ular istalgan kanalda ishlaydi. 1000 obunachi faqat Telegram Ads reklama daromadini bo‘lishish uchun talab qilinadi.",
        },
        {
          question: "Ishlab topilgan Stars’ni pulga aylantirsa bo‘ladimi?",
          answer:
            "Ha. Monetizatsiyadan jamlangan Stars belgilangan chegaradan oshgach, Fragment orqali TON’ga, undan pulga chiqariladi.",
        },
        {
          question: "Pulli post va Stars obuna o‘rtasida qaysi biri yaxshiroq?",
          answer:
            "Obuna barqarorroq — har oy avtomatik yangilanadi. Pulli post esa alohida eksklyuziv kontent uchun qulay. Ko‘pchilik ikkalasini birga ishlatadi.",
        },
        {
          question: "Star Reactions qanday daromad keltiradi?",
          answer:
            "Obunachi postga yulduzli reaksiya bosganda yulduzlarning bir qismi muallif balansiga tushadi va keyin pulga chiqariladi.",
        },
        {
          question: "Monetizatsiya uchun TON hamyoni shartmi?",
          answer:
            "Stars’ni pulga chiqarish uchun ha — Fragment TON tarmog‘i orqali ishlaydi, shuning uchun TON hamyoni (masalan, Wallet) kerak bo‘ladi.",
        },
      ],
    },
    ru: {
      title: "Монетизация Telegram-канала через Stars (2026)",
      excerpt:
        "6 способов дохода с Telegram-канала через Stars: платные посты, подписка, Star Reactions, подарки. Шаги включения и вывод Stars в деньги.",
      metaTitle: "Монетизация Telegram-канала — доход на Stars 2026",
      metaDescription:
        "Монетизация Telegram-канала через Stars: доход от платных постов, подписки, Star Reactions и подарков, шаги включения и вывод через Fragment в деньги.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Вашей аудитории нужны Stars?",
      ctaBody: "Подписчики покупают Stars через @StarsPaymee_bot в сумах локальной картой за 5 секунд.",
      faq: [
        {
          question: "Сколько подписчиков нужно для монетизации Telegram-канала?",
          answer:
            "Для Stars-подписки, платных постов и Star Reactions порога по подписчикам нет — они работают в любом канале. 1000 подписчиков требуются только для доли дохода от Telegram Ads.",
        },
        {
          question: "Можно ли вывести заработанные Stars в деньги?",
          answer:
            "Да. Накопленные с монетизации Stars сверх порога выводятся через Fragment в TON, а затем в деньги.",
        },
        {
          question: "Что лучше — платный пост или подписка на Stars?",
          answer:
            "Подписка стабильнее — продлевается автоматически каждый месяц. Платный пост удобен для отдельного эксклюзива. Многие используют оба формата.",
        },
        {
          question: "Как Star Reactions приносят доход?",
          answer:
            "Когда подписчик ставит звёздную реакцию на пост, часть звёзд поступает на баланс автора и затем выводится в деньги.",
        },
        {
          question: "Обязателен ли TON-кошелёк для монетизации?",
          answer:
            "Для вывода Stars — да: Fragment работает через сеть TON, поэтому нужен TON-кошелёк (например, Wallet).",
        },
      ],
    },
    en: {
      title: "Telegram channel monetization with Stars — 6 options",
      excerpt: "Match paid posts, subscriptions and reactions to the way your audience uses a channel. Check what the reader receives and where the earnings appear.",
      metaTitle: "Telegram channel monetization with Stars — 6 options",
      metaDescription: "Compare six ways a Telegram channel can use Stars. Learn how paid reactions, subscriptions and media work and how to check your channel’s results.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      howToSteps: enSteps,
      Body: EnBody,
      ctaHeading: "Check a Stars order",
      ctaBody: "Confirm the recipient’s username and the amount on an existing order.",
      faq: [
        { question: "Which format leaves posts open to everyone?", answer: "Star reactions let readers support a public post voluntarily." },
        { question: "Is a subscription a one-time payment?", answer: "A paid channel invite link can carry a monthly fee. Show the fee and renewal terms clearly." },
        { question: "What can a paid media post unlock?", answer: "A reader can pay to reveal a photo or video attached to the post." },
        { question: "Is a channel gift the same as a paid reaction?", answer: "No. Check the gift’s own details and the channel’s records separately." },
        { question: "Where should I check orders from a bot?", answer: "Use the bot’s payment and delivery records. They may appear separately from channel activity." },
        { question: "Which number should I track first?", answer: "Choose a measure that matches the offer, such as paid views for a video or renewals for a subscription." },
      ],
    },
  },
};
