import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "premiumbot-ishlamayapti";

/**
 * @PremiumBot ochilmaganda nima qilish kerak. Qo‘lda yozilgan (2026-12-25), egasining 50 ta g‘oyasidan 20-si.
 *
 * Niyat: rasmiy bot ochilmagan odam sababini va qaysi bot ishonchli ekanini biladi.
 * Raqobat yo‘q: App Store’dagi karta №298 da, Google Play xatolari №299 da, soxta «bepul Premium» №31 da.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-25): ikki rasmiy sabab, bot qaysi ilovalarda ochilishi, narxning raqam davlatiga
 * bog‘liqligi, /stop buyrug‘i va qurilmalar haqidagi javob telegram.org/faq_premium dan; Rossiya raqamlaridagi farq
 * kod.ru dan (2026-07-10); botning nomi va oylik foydalanuvchilari t.me/PremiumBot sahifasidan; «store bundled» va
 * «direct» yozuvi hamda telegram.org ilovasi alohida o‘rnatilishi (paket nomiga «.web» qo‘shiladi) Telegram
 * Android’ning ochiq kodidan; o‘rnatishga ruxsat bugs.telegram.org dan; maxfiy chatlar telegram.org/faq dan;
 * botning Uzcard va Humo’ni olmasligi №08 uchun 2026-10-29 da tekshirilgan; O‘zbekistonda Premium sotilishi App Store’ning
 * O‘zbekiston sahifasidan; telefon raqami va kanal obunasi so‘ralishi botning kodidan.
 */
const TG_FAQ = "https://telegram.org/faq_premium";
const TG_FAQ_MAIN = "https://telegram.org/faq";
const TG_ANDROID = "https://telegram.org/android";
const TG_DESKTOP = "https://desktop.telegram.org";
const TG_MAC = "https://macos.telegram.org";
const TG_SOURCE = "https://github.com/DrKLO/Telegram/blob/master/TMessagesProj/src/main/java/org/telegram/ui/SettingsActivity.java";
const APK_HELP = "https://bugs.telegram.org/c/4006";
const PREMIUM_BOT = "https://t.me/PremiumBot";
const KOD = "https://kod.ru/kak-oformit-telegram-premium";
const APPSTORE = "https://apps.apple.com/uz/app/telegram-messenger/id686449807";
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

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Botni sayt orqali oching", text: "Shu sahifadagi tugmani bosing yoki brauzerga starstg.uz manzilini o‘zingiz yozib, «Botni ochish»ni bosing. Telegram’da @StarsPaymee_bot ochiladi. U birinchi marta telefon raqamingizni ulashishni va kanalga obuna bo‘lishni so‘rashi mumkin." },
  { name: "Premium bo‘limiga kiring", text: "Botdagi do‘konni oching. «O‘zim»ni bosing yoki boshqa odamning @username’ini yozing, keyin 3, 6 yoki 12 oyni tanlang. Username’ingiz bo‘lmasa, avval uni Telegram sozlamalarida yarating." },
  { name: "QR orqali to‘lang", text: "«QR code bilan to‘lash»ni tanlab, kodni saqlang. Click, Uzum Bank yoki bankingiz ilovasida QR-skanerni oching, galereya belgisini bosib, saqlangan rasmni tanlang. Summa biroz kam chiqsa, xato emas." },
  { name: "Premium kelishini kuting", text: "Odatda 5 soniyadan 2 daqiqagacha vaqt ketadi. Kelganda ismingiz yonida yulduzcha chiqadi. Chekni shu paytgacha saqlab turing." },
];

function UzAnswer() {
  return <p><b>Telegram’ning yozishicha, @PremiumBot ikki sababdan ishlamaydi: ilova App Store yoki Google Play’dan o‘rnatilgan yoki davlatingizda Premium sotilmaydi.</b> O‘zbekistonda Premium sotiladi, demak, sabab odatda ilovada. Uchta yo‘l bor: botni kompyuterdagi Telegram Desktop’da yoki telegram.org’dan yuklangan Android ilovada ochish, Premium’ni App Store yoki Google Play orqali olish, StarsPaymee botida Uzcard yoki Humo bilan to‘lash. StarsPaymee’da 3 oylik QR orqali {sum(P3, "uz")} turadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#sabab", label: "PremiumBot qayerda ochiladi, qayerda yo‘q?" },
          { href: "#ilova", label: "Menda qaysi Telegram o‘rnatilgan?" },
          { href: "#yechim", label: "Premium olishning uchta yo‘li" },
          { href: "#android", label: "telegram.org’dagi ilovaga o‘tsam, chatlarim qoladimi?" },
          { href: "#haqiqiy", label: "Haqiqiy botni qanday tanib olaman?" },
          { href: "#starspaymee", label: "StarsPaymee botidan qanday olinadi?" },
          { href: "#bekor", label: "PremiumBot’dagi obunani qanday to‘xtataman?" },
        ]}
      />
      <h2 id="sabab">PremiumBot qayerda ochiladi, qayerda yo‘q?</h2>
      <p>O‘zbekistonda Premium sotiladi, uning narxi App Store’ning <Out href={APPSTORE}>O‘zbekiston sahifasida</Out> ham turibdi. Shuning uchun bot ochilmasa, avval Telegram’ni qayerdan o‘rnatganingizni aniqlang. <Out href={TG_FAQ}>Rasmiy savol-javoblarda</Out> bot faqat «to‘g‘ridan-to‘g‘ri» ilovalarda, ya’ni Telegram saytidan yuklanganlarida ishlashi yozilgan.</p>
      <CompareTable
        headers={["Telegram qayerdan o‘rnatilgan", "@PremiumBot"]}
        rows={[
          ["App Store (iPhone, iPad, Mac)", "Ochilmaydi"],
          ["Google Play", "Ochilmaydi"],
          [<Out key="a" href={TG_ANDROID}>telegram.org/android</Out>, "Ochiladi"],
          [<><Out href={TG_DESKTOP}>desktop.telegram.org</Out> (Windows, Mac, Linux)</>, "Ochiladi"],
          [<Out key="m" href={TG_MAC}>macos.telegram.org</Out>, "Ochiladi"],
        ]}
      />
      <p>Rossiya raqamlarida bu cheklov yo‘q: <Out href={KOD}>«Код Дурова» nashrining yozishicha</Out>, ularda bot App Store va Google Play’dagi ilovada ham ochiladi. +998 raqamlarda esa cheklov bor.</p>
      <p>VPN yordam bermaydi. U internet manzilingizni o‘zgartiradi, ilova esa qayerdan o‘rnatilgan bo‘lsa, o‘shaligicha qoladi.</p>

      <h2 id="ilova">Menda qaysi Telegram o‘rnatilgan?</h2>
      <p>iPhone’ga Telegram App Store’dan o‘rnatiladi, demak, bot unda ochilmaydi. Android’da esa tekshirish kerak: Telegram sozlamalarini ochib, eng pastga tushing. U yerda versiya raqami bilan birga bitta inglizcha yozuv turadi.</p>
      <ul>
        <li><b>«store bundled»</b> yozilgan bo‘lsa, ilova Google Play’dan. Bot ochilmaydi.</li>
        <li><b>«direct»</b> yozilgan bo‘lsa, ilova telegram.org’dan. Bot ochiladi.</li>
      </ul>
      <p>Bu yozuvlarni Telegram’ning <Out href={TG_SOURCE}>ochiq kodidan</Out> tekshirdik.</p>

      <h2 id="yechim">Premium olishning uchta yo‘li</h2>
      <CompareTable
        headers={["Yo‘l", "Qaysi karta", "O‘zi uzayadimi"]}
        rows={[
          ["@PremiumBot kompyuterda yoki telegram.org ilovasida", "Xalqaro karta. Uzcard va Humo o‘tmaydi", "Ha, bekor qilguningizcha"],
          ["App Store yoki Google Play", "Visa, Mastercard", "Ha, bekor qilguningizcha"],
          ["StarsPaymee boti", "Uzcard, Humo", "Yo‘q, bir martalik to‘lov"],
        ]}
      />
      <p>Chet el to‘lovlari ochiq Visa yoki Mastercard’ingiz bo‘lsa, avval rasmiy botni sinab ko‘ring. Telegram’ning yozishicha, unda narx App Store va Google Play’dagidan past, chunki ularning haqi qo‘shilmaydi. Aniq narxni botning o‘zi ko‘rsatadi, u raqamingiz davlatiga bog‘liq.</p>
      <p>Kartangiz faqat Uzcard yoki Humo bo‘lsa, birinchi ikki yo‘l to‘g‘ri kelmaydi. Shunda uchinchisi qoladi. Bizda QR orqali 3 oylik {sum(P3, "uz")}, 6 oylik {sum(P6, "uz")}, 12 oylik {sum(P12, "uz")} turadi. Click, Payme, Uzum Bank yoki Paynet tugmasi bilan to‘lansa, 12% qo‘shiladi. App Store yoki Google Play kartangizni o‘tkazmayotgan bo‘lsa, sabablarini <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> va <Link href="/blog/android-telegram-premium-olish">Android</Link> maqolalarida ko‘ring.</p>
      <InlineCta text={`3 oylik Premium QR orqali ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="android">telegram.org’dagi ilovaga o‘tsam, chatlarim qoladimi?</h2>
      <p>Ha. Oddiy chatlar Telegram bulutida turadi, yangi ilovaga o‘sha raqam bilan kirsangiz, hammasi chiqadi. Faqat <Out href={TG_FAQ_MAIN}>maxfiy chatlar</Out> ko‘chmaydi, ular ochilgan ilovada qoladi. Shuning uchun eski Telegram’ni shoshilib o‘chirmang: saytdagisi alohida ilova bo‘lib o‘rnatiladi va ikkalasi yonma-yon ishlaydi.</p>
      <p>Faylni faqat telegram.org/android sahifasidan oling. Android brauzerdan ilova o‘rnatishga ruxsat so‘raydi: chiqqan oynadan sozlamaga o‘tib, «Разрешить установку из этого источника» (Allow from this source) yozuvini yoqing. Oyna chiqmasa, bu sozlamaning Samsung, Xiaomi va boshqa markalardagi joyini <Out href={APK_HELP}>Telegram yo‘riqnomasidan</Out> toping. O‘rnatib bo‘lgach, ruxsatni qaytarib o‘chirib qo‘ying.</p>
      <Notice label={"«Premium ochilgan» ilovalarni yuklamang"}>Premium ilovada emas, Telegram serveridagi akkauntingizda turadi, shuning uchun o‘zgartirilgan ilova uni bera olmaydi. Bunday fayllar <Link href="/blog/telegram-premium-bepul-olish-haqiqat">akkauntni o‘g‘irlashda</Link> ishlatiladi.</Notice>

      <h2 id="haqiqiy">Haqiqiy botni qanday tanib olaman?</h2>
      <p>Rasmiy botning manzili bitta: <Out href={PREMIUM_BOT}>t.me/PremiumBot</Out>. Nomi «Premium Bot», yonida tasdiq belgisi bor, sahifasida oyiga 7,8 millionga yaqin foydalanuvchi ko‘rsatilgan (2026-yil 25-dekabr holati). Manzildagi «PremiumBot» so‘ziga raqam, pastki chiziq yoki ortiqcha harf qo‘shilgan bo‘lsa, bu boshqa bot.</p>
      <p>Premium uchun Telegram’ga kirish kodi ham, ikki bosqichli himoya paroli ham kerak emas. Bot ulardan birini so‘rasa, yopib chiqing.</p>

      <h2 id="starspaymee">StarsPaymee botidan qanday olinadi?</h2>
      <p>Biz Telegram’ning o‘zi emasmiz, Premium’ni so‘mda sotadigan mustaqil do‘konmiz. Telegram qidiruvida o‘xshash nomlar chiqishi mumkin, shuning uchun botni sayt orqali ochgan ma’qul.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Kod 8 daqiqa ishlaydi. Vaqt tugagan, siz esa hali to‘lamagan bo‘lsangiz, yangi buyurtma bering. HUMO PAY ilovasi bu kodni hozircha o‘qimaydi: Humo kartangizni Click, Uzum Bank yoki Alif ilovasiga qo‘shib to‘lang. To‘laganingizdan keyin 15 daqiqada ham Premium kelmasa, qayta to‘lamang: chek rasmini va buyurtma raqamini <Out href={SUPPORT}>@StarsPaymeeSupport</Out>’ga yuboring.</p>
      <p>Uzum Bank’dan to‘lasangiz, <Link href="/blog/uzum-bank-orqali-telegram-premium">havola ochilmaganda nima qilish</Link> haqida alohida maqolamiz bor.</p>

      <h2 id="bekor">PremiumBot’dagi obunani qanday to‘xtataman?</h2>
      <p>Botga /stop deb yozasiz. Telefoningizda bot ochilmasa, kompyuterdagi Telegram Desktop’ga shu akkaunt bilan kirib yozing. To‘xtatganingizdan keyin ham Premium to‘langan muddat oxirigacha ishlaydi.</p>
      <p>Obuna App Store yoki Google Play’dan olingan bo‘lsa, /stop yordam bermaydi, uni o‘sha do‘konda bekor qilasiz. Qadamlar <Link href="/blog/telegram-premium-avtotolovni-ochirish">avtoto‘lovni o‘chirish</Link> maqolasida.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: TG_FAQ, label: "Telegram Premium: savol-javoblar", note: "ingliz tilida" },
          { href: KOD, label: "Код Дурова: Premium’ni qanday rasmiylashtirish mumkin", note: "rus tilida, 2026-yil 10-iyul" },
          { href: APK_HELP, label: "Telegram: APK faylni saytdan o‘rnatish", note: "ingliz tilida" },
          { href: TG_SOURCE, label: "Telegram Android’ning ochiq kodi: versiya yozuvi" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "PremiumBot Uzcard yoki Humo’ni oladimi?", answer: "Yo‘q, 2026-yil oktabrda tekshirganimizda bu kartalar o‘tmagan." },
  { question: "Kompyuterda to‘lasam, telefonda ham Premium bo‘ladimi?", answer: "Ha. Premium akkauntga ulanadi va shu akkauntga kirilgan hamma qurilmada ishlaydi." },
  { question: "Premium sotadigan bot ishonchli ekanini qanday bilaman?", answer: "Botni sotuvchining saytidan oching va nomini harfma-harf solishtiring. Telegram’ga kirish kodi yoki parolni so‘ragan bot firibgarniki." },
  { question: "PremiumBot’da boshqa odamga Premium olsa bo‘ladimi?", answer: "Ha, botning o‘z tavsifida sovg‘a obunalari ham sotilishi yozilgan. Bizda ham boshqa odamga olsa bo‘ladi: buyurtmada uning @username’ini yozasiz." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте бота через сайт", text: "Нажмите кнопку на этой странице или сами наберите в браузере starstg.uz и нажмите «Открыть бота». В Telegram откроется @StarsPaymee_bot. При первом входе он может попросить поделиться номером телефона и подписаться на канал." },
  { name: "Зайдите в раздел Premium", text: "Откройте магазин в боте. Нажмите «Себе» или введите @username другого человека, затем выберите 3, 6 или 12 месяцев. Если username у вас нет, сначала создайте его в настройках Telegram." },
  { name: "Оплатите по QR", text: "Выберите «Оплата по QR-коду» и сохраните код. Запустите QR-сканер в Click, Uzum Bank или приложении своего банка, нажмите значок галереи и выберите сохранённую картинку. Если сумма чуть меньше, это не ошибка." },
  { name: "Дождитесь Premium", text: "Обычно это занимает от 5 секунд до 2 минут. Когда он придёт, рядом с вашим именем появится звёздочка. До этого не удаляйте чек." },
];

function RuAnswer() {
  return <p><b>Telegram называет две причины, по которым @PremiumBot не работает: приложение установлено из App Store или Google Play либо Premium не продаётся в вашей стране.</b> В Узбекистане Premium продаётся, значит, дело обычно в приложении. Есть три выхода: открыть бота в Telegram Desktop на компьютере или в Android-приложении с telegram.org, купить Premium через App Store или Google Play либо заплатить картой Uzcard или Humo в боте StarsPaymee. В StarsPaymee 3 месяца по QR стоят {sum(P3, "ru")}.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#sabab", label: "Где PremiumBot открывается, а где нет?" },
          { href: "#ilova", label: "Какой Telegram установлен у меня?" },
          { href: "#yechim", label: "Три способа купить Premium" },
          { href: "#android", label: "Останутся ли чаты, если перейти на приложение с telegram.org?" },
          { href: "#haqiqiy", label: "Как узнать настоящего бота?" },
          { href: "#starspaymee", label: "Как купить Premium в боте StarsPaymee?" },
          { href: "#bekor", label: "Как остановить подписку в PremiumBot?" },
        ]}
      />
      <h2 id="sabab">Где PremiumBot открывается, а где нет?</h2>
      <p>В Узбекистане Premium продаётся, его цена есть и <Out href={APPSTORE}>на странице App Store для Узбекистана</Out>. Поэтому, если бот не открывается, сначала выясните, откуда вы установили Telegram. <Out href={TG_FAQ}>В официальных ответах</Out> сказано, что бот работает только в «прямых» версиях, то есть скачанных с сайта Telegram.</p>
      <CompareTable
        headers={["Откуда установлен Telegram", "@PremiumBot"]}
        rows={[
          ["App Store (iPhone, iPad, Mac)", "Не открывается"],
          ["Google Play", "Не открывается"],
          [<Out key="a" href={TG_ANDROID}>telegram.org/android</Out>, "Открывается"],
          [<><Out href={TG_DESKTOP}>desktop.telegram.org</Out> (Windows, Mac, Linux)</>, "Открывается"],
          [<Out key="m" href={TG_MAC}>macos.telegram.org</Out>, "Открывается"],
        ]}
      />
      <p>Для российских номеров такого ограничения нет: <Out href={KOD}>по данным «Кода Дурова»</Out>, у них бот открывается и в приложениях из App Store и Google Play. Для номеров +998 ограничение действует.</p>
      <p>VPN не поможет. Он меняет ваш адрес в сети, а приложение остаётся тем же: из App Store или Google Play.</p>

      <h2 id="ilova">Какой Telegram установлен у меня?</h2>
      <p>На iPhone Telegram ставят из App Store, значит, бот там не откроется. На Android нужно проверить: откройте настройки Telegram и пролистайте в самый низ. Рядом с номером версии есть пометка на английском.</p>
      <ul>
        <li><b>«store bundled»</b> означает, что приложение из Google Play. Бот не откроется.</li>
        <li><b>«direct»</b> означает, что приложение с telegram.org. Бот откроется.</li>
      </ul>
      <p>Эти пометки мы проверили по <Out href={TG_SOURCE}>открытому коду Telegram</Out>.</p>

      <h2 id="yechim">Три способа купить Premium</h2>
      <CompareTable
        headers={["Способ", "Какая карта", "Продлевается сам"]}
        rows={[
          ["@PremiumBot на компьютере или в приложении с telegram.org", "Международная карта. Uzcard и Humo не проходят", "Да, пока не отмените"],
          ["App Store или Google Play", "Visa, Mastercard", "Да, пока не отмените"],
          ["Бот StarsPaymee", "Uzcard, Humo", "Нет, платёж разовый"],
        ]}
      />
      <p>Если у вас Visa или Mastercard с открытыми зарубежными платежами, сначала попробуйте официального бота. Telegram пишет, что в нём дешевле, чем в App Store и Google Play, потому что нет сборов этих магазинов. Точную цену покажет сам бот, она зависит от страны вашего номера.</p>
      <p>Если у вас только Uzcard или Humo, первые два способа не подойдут, остаётся третий. У нас по QR 3 месяца стоят {sum(P3, "ru")}, 6 месяцев — {sum(P6, "ru")}, 12 месяцев — {sum(P12, "ru")}. При оплате кнопкой Click, Payme, Uzum Bank или Paynet добавляется 12%. Почему App Store и Google Play отклоняют карту, мы разобрали отдельно для <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> и для <Link href="/blog/android-telegram-premium-olish">Android</Link>.</p>
      <InlineCta text={`Premium на 3 месяца по QR: ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="android">Останутся ли чаты, если перейти на приложение с telegram.org?</h2>
      <p>Да. Обычные чаты хранятся в облаке Telegram: войдите в новое приложение с тем же номером, и всё появится. Не переносятся только <Out href={TG_FAQ_MAIN}>секретные чаты</Out>, они остаются в том приложении, где были созданы. Поэтому не спешите удалять старый Telegram: версия с сайта ставится как отдельное приложение, и обе работают рядом.</p>
      <p>Скачивайте файл только со страницы telegram.org/android. Android спросит разрешение на установку из браузера: перейдите из этого окна в настройки и включите «Разрешить установку из этого источника». Если окно не появилось, посмотрите <Out href={APK_HELP}>в инструкции Telegram</Out> (на английском), где эта настройка на Samsung, Xiaomi и телефонах других марок. После установки разрешение лучше снова выключить.</p>
      <Notice label={"Не скачивайте приложения с «разблокированным Premium»"}>Premium хранится не в приложении, а в вашем аккаунте на серверах Telegram, поэтому изменённое приложение его дать не может. Такие файлы используют, чтобы <Link href="/blog/telegram-premium-bepul-olish-haqiqat">украсть аккаунт</Link>.</Notice>

      <h2 id="haqiqiy">Как узнать настоящего бота?</h2>
      <p>У официального бота один адрес: <Out href={PREMIUM_BOT}>t.me/PremiumBot</Out>. Он называется «Premium Bot», рядом с именем есть отметка о подтверждении, а на странице указано около 7,8 млн пользователей в месяц (на 25 декабря 2026 года). Если в адресе к слову «PremiumBot» добавлены буква, цифра или подчёркивание, это другой бот.</p>
      <p>Для покупки Premium не нужны ни код входа в Telegram, ни пароль двухэтапной проверки. Если бот их просит, закройте чат.</p>

      <h2 id="starspaymee">Как купить Premium в боте StarsPaymee?</h2>
      <p>Мы не Telegram, а независимый магазин, который продаёт Premium за сумы. В поиске Telegram могут попасться похожие имена, поэтому бота лучше открывать через сайт.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Код действует 8 минут. Если время вышло, а вы ещё не заплатили, оформите новый заказ. Приложение HUMO PAY этот код пока не читает: добавьте карту Humo в Click, Uzum Bank или Alif. Если вы заплатили, а Premium нет и через 15 минут, не платите второй раз: отправьте чек и номер заказа в <Out href={SUPPORT}>@StarsPaymeeSupport</Out>.</p>
      <p>Платите через Uzum Bank? Что делать, если ссылка не открылась, мы <Link href="/blog/uzum-bank-orqali-telegram-premium">описали отдельно</Link>.</p>

      <h2 id="bekor">Как остановить подписку в PremiumBot?</h2>
      <p>Отправьте боту команду /stop. Если на телефоне бот не открывается, войдите в тот же аккаунт в Telegram Desktop на компьютере и напишите оттуда. Premium будет работать до конца оплаченного срока.</p>
      <p>Если подписка оформлена в App Store или Google Play, команда /stop не поможет, отменять её нужно в том же магазине. Шаги есть в статье <Link href="/blog/telegram-premium-avtotolovni-ochirish">об отключении автоплатежа</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: TG_FAQ, label: "Telegram Premium: вопросы и ответы", note: "на английском" },
          { href: KOD, label: "Код Дурова: как оформить Telegram Premium", note: "10 июля 2026 года" },
          { href: APK_HELP, label: "Telegram: установка APK с сайта", note: "на английском" },
          { href: TG_SOURCE, label: "Открытый код Telegram для Android: строка с версией" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Принимает ли PremiumBot карты Uzcard и Humo?", answer: "Нет. Когда мы проверяли в октябре 2026 года, эти карты не проходили." },
  { question: "Если оплатить на компьютере, Premium будет и на телефоне?", answer: "Да. Premium подключается к аккаунту и работает на всех устройствах, где вы в него вошли." },
  { question: "Как понять, что боту для покупки Premium можно доверять?", answer: "Открывайте бота с сайта продавца и сверяйте имя по буквам. Бот, который просит код входа в Telegram или пароль, принадлежит мошенникам." },
  { question: "Можно ли в PremiumBot купить Premium другому человеку?", answer: "Да, в описании бота сказано, что он продаёт и подарочные подписки. У нас тоже можно: укажите в заказе @username этого человека." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the bot from our site", text: "Tap the button on this page, or type starstg.uz into your browser yourself and tap “Open the bot”. @StarsPaymee_bot opens in Telegram. The first time, it may ask you to share your phone number and join the channel." },
  { name: "Go to the Premium section", text: "Open the store in the bot. Tap “Me” or enter another person’s @username, then choose 3, 6 or 12 months. If you do not have a username, create one in Telegram settings first." },
  { name: "Pay by QR", text: "Choose “Pay by QR code” and save the code. Open the QR scanner in Click, Uzum Bank or your bank’s app, tap the gallery icon and pick the saved picture. A slightly lower amount is not a mistake." },
  { name: "Wait for Premium", text: "It usually takes 5 seconds to 2 minutes. When it arrives, a star appears next to your name. Keep the receipt until then." },
];

function EnAnswer() {
  return <p><b>Telegram gives two reasons why @PremiumBot may not work: your app came from the App Store or Google Play, or Premium is not sold in your country.</b> Premium is sold in Uzbekistan, so the app is usually the cause. There are three ways out: open the bot in Telegram Desktop on a computer or in the Android app from telegram.org, buy Premium through the App Store or Google Play, or pay with an Uzcard or Humo card in the StarsPaymee bot. At StarsPaymee, 3 months costs {sum(P3, "en")} by QR.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#sabab", label: "Where does PremiumBot open, and where not?" },
          { href: "#ilova", label: "Which Telegram do I have?" },
          { href: "#yechim", label: "Three ways to buy Premium" },
          { href: "#android", label: "Will I keep my chats in the telegram.org app?" },
          { href: "#haqiqiy", label: "How do I recognize the real bot?" },
          { href: "#starspaymee", label: "How do I buy from the StarsPaymee bot?" },
          { href: "#bekor", label: "How do I stop a PremiumBot subscription?" },
        ]}
      />
      <h2 id="sabab">Where does PremiumBot open, and where not?</h2>
      <p>Premium is sold in Uzbekistan, and <Out href={APPSTORE}>the App Store page for the country</Out> lists its price. So if the bot does not open, first find out where you installed Telegram from. <Out href={TG_FAQ}>Telegram’s FAQ</Out> says the bot works only in the direct versions of the apps, meaning the ones downloaded from Telegram’s own site.</p>
      <CompareTable
        headers={["Where Telegram came from", "@PremiumBot"]}
        rows={[
          ["App Store (iPhone, iPad, Mac)", "Does not open"],
          ["Google Play", "Does not open"],
          [<Out key="a" href={TG_ANDROID}>telegram.org/android</Out>, "Opens"],
          [<><Out href={TG_DESKTOP}>desktop.telegram.org</Out> (Windows, Mac, Linux)</>, "Opens"],
          [<Out key="m" href={TG_MAC}>macos.telegram.org</Out>, "Opens"],
        ]}
      />
      <p>Russian phone numbers are an exception. <Out href={KOD}>Kod Durova reports</Out> that for them the bot also opens in the App Store and Google Play apps. For +998 numbers the limit still applies.</p>
      <p>A VPN will not help. It changes your address on the internet, but the app stays the one you installed.</p>

      <h2 id="ilova">Which Telegram do I have?</h2>
      <p>On an iPhone, Telegram comes from the App Store, so the bot will not open there. On Android you have to check. Open Telegram settings and scroll to the very bottom, where a short label follows the version number.</p>
      <ul>
        <li><b>“store bundled”</b> means the app is from Google Play. The bot will not open.</li>
        <li><b>“direct”</b> means the app is from telegram.org. The bot will open.</li>
      </ul>
      <p>We checked these labels in <Out href={TG_SOURCE}>Telegram’s open source code</Out>.</p>

      <h2 id="yechim">Three ways to buy Premium</h2>
      <CompareTable
        headers={["Way", "Which card", "Renews itself"]}
        rows={[
          ["@PremiumBot on a computer or in the telegram.org app", "An international card. Not Uzcard or Humo", "Yes, until you cancel"],
          ["App Store or Google Play", "Visa, Mastercard", "Yes, until you cancel"],
          ["The StarsPaymee bot", "Uzcard, Humo", "No, it is a one-time payment"],
        ]}
      />
      <p>If you have a Visa or Mastercard that can pay abroad, try the official bot first. Telegram says it costs less there than in the App Store or Google Play, because their fees are not added. The bot shows the exact price, which depends on the country of your phone number.</p>
      <p>With only an Uzcard or Humo, the first two ways will not work, which leaves the third. In our store, 3 months costs {sum(P3, "en")} by QR, 6 months {sum(P6, "en")} and 12 months {sum(P12, "en")}. The Click, Payme, Uzum Bank and Paynet buttons add 12%. We have separate articles on why the App Store and Google Play decline cards, one for <Link href="/blog/iphone-telegram-premium-olish">iPhone</Link> and one for <Link href="/blog/android-telegram-premium-olish">Android</Link>.</p>
      <InlineCta text={`3 months of Premium by QR: ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="android">Will I keep my chats in the telegram.org app?</h2>
      <p>Yes. Ordinary chats are stored in Telegram’s cloud, so they appear once you sign in to the new app with the same number. Only <Out href={TG_FAQ_MAIN}>secret chats</Out> do not move. They stay in the app where you started them. For that reason, do not rush to delete the old Telegram. The version from the site installs as a separate app, and the two run side by side.</p>
      <p>Download the file only from telegram.org/android. Android will ask you to allow installs from your browser. Go from that window to the setting and turn on “Allow from this source”. If no window appears, <Out href={APK_HELP}>Telegram’s instructions</Out> show where the setting is on Samsung, Xiaomi and other phones. Turn the permission off again when you are done.</p>
      <Notice label={"Do not download “unlocked Premium” apps"}>Premium is stored in your account on Telegram’s servers, not in the app, so a modified app cannot give it to you. Files like these are used to <Link href="/blog/telegram-premium-bepul-olish-haqiqat">steal accounts</Link>.</Notice>

      <h2 id="haqiqiy">How do I recognize the real bot?</h2>
      <p>The official bot has one address: <Out href={PREMIUM_BOT}>t.me/PremiumBot</Out>. It is called “Premium Bot”, has a verification mark next to its name, and its page shows about 7.8 million monthly users (on 25 December 2026). If the address has an extra letter, digit or underscore in “PremiumBot”, it is a different bot.</p>
      <p>Buying Premium takes neither your Telegram login code nor your two-step password. If a bot asks for one, close the chat.</p>

      <h2 id="starspaymee">How do I buy from the StarsPaymee bot?</h2>
      <p>We are not Telegram. We are an independent store that sells Premium in som. Telegram search may show similar names, so it is safer to open the bot from our site.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>The code works for 8 minutes. If the time runs out before you have paid, place a new order. The HUMO PAY app cannot read this code yet, so add your Humo card to Click, Uzum Bank or Alif. If you have paid and Premium has still not arrived after 15 minutes, do not pay again. Send the receipt and order number to <Out href={SUPPORT}>@StarsPaymeeSupport</Out>.</p>
      <p>If you pay with Uzum Bank and the link does not open, see <Link href="/blog/uzum-bank-orqali-telegram-premium">what to do in each case</Link>.</p>

      <h2 id="bekor">How do I stop a PremiumBot subscription?</h2>
      <p>Send the bot the /stop command. If the bot does not open on your phone, sign in to the same account in Telegram Desktop on a computer and send it from there. Premium keeps working until the paid period ends.</p>
      <p>If you subscribed through the App Store or Google Play, /stop does nothing, and you cancel in that store. On an iPhone, open Settings → your name → Subscriptions. On Android, open Google Play, tap your profile picture, then Payments & subscriptions → Subscriptions. Choose Telegram there and cancel it.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: TG_FAQ, label: "Telegram Premium FAQ" },
          { href: KOD, label: "Kod Durova: how to get Telegram Premium", note: "in Russian, 10 July 2026" },
          { href: APK_HELP, label: "Telegram: installing the APK from the site" },
          { href: TG_SOURCE, label: "Telegram for Android source code: the version line" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Does PremiumBot take Uzcard or Humo?", answer: "No. When we checked in October 2026, these cards did not work there." },
  { question: "If I pay on a computer, will my phone have Premium too?", answer: "Yes. Premium attaches to your account and works on every device signed in to it." },
  { question: "How do I know a Premium bot can be trusted?", answer: "Open it from the seller’s own site and compare the name letter by letter. A bot that asks for your Telegram login code or password belongs to scammers." },
  { question: "Can I buy Premium for someone else in PremiumBot?", answer: "Yes, the bot’s description says it also sells gift subscriptions. You can do it with us too: enter that person’s @username in the order." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 300,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Qorong‘ida turgan eski o‘yinchoq robot",
      ru: "Старый игрушечный робот в темноте",
      en: "An old toy robot standing in the dark",
    },
    credit: { label: "Matthew Henry / Burst", href: "https://www.shopify.com/stock-photos/photos/robot-standing-in-dark" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  keywords: ["premiumbot ishlamayapti","premiumbot ochilmayapti","telegram premium bot","telegram premium oladigan bot","ishonchli premium bot uz","store bundled telegram","не работает premiumbot","не открывается premiumbot","бот для покупки телеграм премиум","где купить тг премиум","premiumbot not working","telegram premium bot not opening"],
  locales: {
    uz: {
      title: "Telegram PremiumBot ochilmayaptimi? 2 sabab va 3 ta yechim",
      excerpt: "@PremiumBot qaysi ilovalarda ochiladi, sizda qaysi Telegram turganini qanday bilish mumkin va bot ishlamasa Premium’ni qayerdan olish.",
      metaTitle: { absolute: "Telegram PremiumBot ochilmayaptimi? 2 sabab va 3 ta yechim" },
      metaDescription: `@PremiumBot ilova App Store yoki Google Play’dan bo‘lsa ochilmaydi. Sizdagi Telegram’ni tekshirish va Premium olishning 3 yo‘li: QR orqali 3 oylik ${uzsText(P3, "uz")}.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Bot ochilmasa, so‘mda oling",
      ctaBody: "Tugma @StarsPaymee_bot’ni ochadi, 3, 6 yoki 12 oylikni do‘konning o‘zida tanlaysiz.",
      faq: faqUz,
    },
    ru: {
      title: "Не открывается Telegram PremiumBot? 2 причины и 3 решения",
      excerpt: "В каких приложениях работает @PremiumBot, как узнать, какой Telegram стоит у вас, и где купить Premium, если бот не открывается.",
      metaTitle: { absolute: "Не открывается Telegram PremiumBot? 2 причины и 3 решения" },
      metaDescription: `@PremiumBot не работает в Telegram из App Store и Google Play. Как проверить своё приложение и купить Premium тремя способами, от ${uzsText(P3, "ru")} за 3 месяца.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Бот не открывается? Купите за сумы",
      ctaBody: "Кнопка откроет @StarsPaymee_bot, а срок 3, 6 или 12 месяцев вы выберете в самом магазине.",
      faq: faqRu,
    },
    en: {
      title: "Telegram PremiumBot not opening? 2 reasons and 3 fixes",
      excerpt: "Which apps @PremiumBot opens in, how to tell which Telegram you have, and where to buy Premium if the bot does not open.",
      metaTitle: { absolute: "Telegram PremiumBot not opening? 2 reasons and 3 fixes" },
      metaDescription: `@PremiumBot does not open in Telegram from the App Store or Google Play. How to check your app, and three ways to buy Premium, from ${uzsText(P3, "en")} for 3 months.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Bot not opening? Pay in som",
      ctaBody: "The button opens @StarsPaymee_bot. You choose 3, 6 or 12 months in the store itself.",
      faq: faqEn,
    },
  },
};
