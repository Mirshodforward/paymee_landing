import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "click-orqali-telegram-premium";

/**
 * Click orqali Telegram Premium: qaysi summani tasdiqlaysiz?
 *
 * Avtoblogyoz yasagan maqola (2026-12-31): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistonlik Telegram foydalanuvchisi Click ilovasi orqali Telegram Premium sotib olmoqchi va to‘lov qilishdan oldin qaysi summani tasdiqlashi kerakligini bilmoqchi, chunki turli ekranlarda summalar farq qilishi mumkin.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-31):
 *   https://telegram.org/faq_premium
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;
const premium = (months: number) => PREMIUM_PLANS.find((p) => p.months === months)?.priceUzs ?? 0;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Click orqali Telegram Premium sotib olayotganda, to‘lov qilishdan oldin botda ko‘rgan yakuniy summa to‘g‘ri ekanligini tasdiqlash kerak. Chunki usul tanlanganda: «Click SuperApp»da summa avtomatik, QR’da skanerlanganidan keyin Click’da chiqadi, kartaga o‘tkazmada esa siz bot ko‘rsatgan aniq summani o‘zingiz kiritasiz. Bu maqola har bir holatda qaysi summani ko‘rib, qanday tekshirish kerakligini tushuntiradi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#telegram-premium-narxi-click-orqali", label: "Telegram Premium narxi Click orqali" },
          { href: "#click-orqali-premium-olishning-uchta", label: "Click orqali Premium olishning uchta usuli" },
          { href: "#1-click-superapp-orqali-tolash", label: "1. Click SuperApp orqali to‘lash" },
          { href: "#2-qr-code-bilan-tolash", label: "2. QR code bilan to‘lash" },
          { href: "#3-uzcard-humo-kartaga-otkazma", label: "3. UzCard/HUMO kartaga o‘tkazma" },
          { href: "#qaysi-usulda-qanday-summa-korinadi", label: "Qaysi usulda qanday summa ko‘rinadi?" },
          { href: "#click-superapp-ishlamasa-nima-qilish", label: "Click SuperApp ishlamasa nima qilish kerak?" },
          { href: "#tolov-holatini-qayerdan-korish-mumkin", label: "To‘lov holatini qayerdan ko‘rish mumkin?" },
          { href: "#premiumni-click-orqali-xarid-qilishda", label: "Premium’ni Click orqali xarid qilishda nimalarni yodda tutish kerak?" },
        ]}
      />
      <h2 id="telegram-premium-narxi-click-orqali">Telegram Premium narxi Click orqali</h2>
      <p>Telegram Premium’ning 3, 6 va 12 oylik tariflari mavjud. Bazaviy narxlari: 3 oy {som(premium(3), "uz")}, 6 oy {som(premium(6), "uz")}, 12 oy {som(premium(12), "uz")}. Bu narxlar QR code, UzCard/HUMO kartaga o‘tkazma yoki bot balansidan to‘lashda amal qiladi. Click, Payme, Uzum Bank yoki Paynet orqali onlayn to‘lovda esa bazaviy narxga 12% qo‘shiladi (100 so‘mgacha yaxlitlanadi). To‘lov usuli tanlanganda, botdagi tasdiqlash oynasida yakuniy summa ko‘rinadi. Hozirda faqat 3, 6 va 12 oylik tariflar sotiladi, 1 oylik Premium sotuvda yo‘q.</p>
      <h2 id="click-orqali-premium-olishning-uchta">Click orqali Premium olishning uchta usuli</h2>
      <p>@StarsPaymee_bot orqali Premium tanlaganingizda to‘lov oynasida quyidagi usullarni ko‘rasiz:</p>
      <ul>
        <li><b>«Click SuperApp»</b> — to‘g‘ridan-to‘g‘ri Click ilovasini ochib, summa avtomatik ko‘chiriladi.</li>
        <li><b>«QR code bilan to‘lash»</b> — Click ilovasi bilan QR skanerlanadi.</li>
        <li><b>«Uzcard / Humo o‘tkazma»</b> — bot bergan aniq summani bank ilovangizga o‘zingiz kiritasiz.</li>
      </ul>
      <p>Har birida summa ko‘rinishi va tasdiqlash tartibi farq qiladi.</p>
      <InlineCta text={"Telegram Premium muddatini tanlang"} product={{ kind: "premium", months: 3 }} />
      <h2 id="1-click-superapp-orqali-tolash">1. Click SuperApp orqali to‘lash</h2>
      <p>Bu usulda summa botda avtomatik hisoblanadi, siz kiritmaysiz.</p>
      <Steps>
        <Step title={"Tanlash"}>to‘lov oynasida «Click SuperApp» ni tanlang.</Step>
        <Step title={"Summani ko‘rish"}>ekranda yakuniy summa ko‘rinadi, 12% ustama unga allaqachon qo‘shilgan.</Step>
        <Step title={"Click’ga o‘tish"}>Click ilovasi ochilishi kerak, summa avtomatik to‘ldiriladi.</Step>
        <Step title={"To‘lov"}>Click ilovasida summani botdagi summa bilan solishtiring va to‘lovni yakunlang.</Step>
      </Steps>
      <Notice label={"Muhim"}>Bu usul faqat O‘zbekiston internetidan ishlaydi. VPN yoqilgan bo‘lsa, bot uni o‘chirishni yoki boshqa usulni tanlashni so‘raydi.</Notice>
      <h2 id="2-qr-code-bilan-tolash">2. QR code bilan to‘lash</h2>
      <p>Bu usulda summa QR kodning o‘zida bo‘ladi.</p>
      <Steps>
        <Step title={"Tanlash"}>«QR code bilan to‘lash» ni tanlang.</Step>
        <Step title={"QR kod olish"}>ekranda QR kod paydo bo‘ladi.</Step>
        <Step title={"Skanerlash"}>Click ilovasi yoki boshqa bank ilovasi bilan QR ni skanerlang.</Step>
        <Step title={"Summani ko‘rish"}>ilova summani o‘qiydi va to‘lov sahifasida ko‘rsatadi.</Step>
        <Step title={"To‘lov"}>ilovada to‘lovni amalga oshiring.</Step>
      </Steps>
      <Notice label={"Muhim"}>QR kod ichidagi summa botda ko‘rsatilganidan bir necha so‘m farq qilishi mumkin — bu odatiy holat.</Notice>
      <h2 id="3-uzcard-humo-kartaga-otkazma">3. UzCard/HUMO kartaga o‘tkazma</h2>
      <p>Bu usulda siz aniq summani o‘zingiz kiritasiz.</p>
      <Steps>
        <Step title={"Tanlash"}>«Uzcard / Humo o‘tkazma» ni tanlang.</Step>
        <Step title={"Summani ko‘rish va kiritish"}>bot sizga to‘lash kerak bo‘lgan aniq summani (masalan, {som(premium(3), "uz")}) ko‘rsatadi. Iltimos, aynan shu summani bank ilovangizga o‘zingiz kiriting.</Step>
        <Step title={"Karta ma’lumotlari"}>bot sizga karta raqami va karta egasining ismini ko‘rsatadi. Faqat UzCard yoki HUMO kartasidan o‘tkazma qiling.</Step>
        <Step title={"O‘tkazma"}>bank ilovangizda o‘tkazmani bajaring.</Step>
        <Step title={"Tasdiqlash"}>o‘tkazma qabul qilingach, bot buyurtmani avtomatik tasdiqlaydi.</Step>
      </Steps>
      <Notice label={"Muhim"}>Kiritilgan summa botda ko‘rsatilgan bilan bir tiyin ham farq qilmasligi kerak.</Notice>
      <h2 id="qaysi-usulda-qanday-summa-korinadi">Qaysi usulda qanday summa ko‘rinadi?</h2>
      <CompareTable
        headers={["Usul", "Summa qayerda ko‘rinadi", "Tekshirish nima"]}
        rows={[
          ["Click SuperApp", "Botdagi to‘lov oynasida", "Yakuniy summa to‘g‘ri ekanligini tasdiqlang; siz kiritmaysiz."],
          ["QR code bilan to‘lash", "QR skanerlanganidan keyin Click yoki bank ilovasida", "Ilovadagi summa botdagiga deyarli mos (bir necha so‘m farqi bo‘lishi mumkin)."],
          ["UzCard/HUMO o‘tkazma", "Bot sizga ko‘rsatadi, siz bank ilovasiga kiritasiz", "Bank ilovasiga kiritilayotgan summa botdagisi bilan aniq bir xil bo‘lishi kerak."],
        ]}
      />
      <p>Agar summa noto‘g‘ri ko‘rinsa, to‘lovni davom ettirmang va @StarsPaymeeSupport ga buyurtma raqami bilan murojaat qiling.</p>
      <h2 id="click-superapp-ishlamasa-nima-qilish">Click SuperApp ishlamasa nima qilish kerak?</h2>
      <p>Agar «Click SuperApp» tugmasi Click ilovasini ochmasa:</p>
      <Steps>
        <Step title={"VPN ni o‘chiring"}>bu usul faqat O‘zbekiston internetida ishlaydi.</Step>
        <Step title={"Internet aloqasini tekshiring"}>barqaror Wi-Fi yoki mobil internet bo‘lishi kerak.</Step>
        <Step title={"Click ilovasini yangilang"}>eski versiya muammo chiqarishi mumkin.</Step>
        <Step title={"Boshqa usulni tanlang"}>muammo davom etsa, «QR code bilan to‘lash» yoki «Uzcard / Humo o‘tkazma» usullaridan foydalaning.</Step>
      </Steps>
      <h2 id="tolov-holatini-qayerdan-korish-mumkin">To‘lov holatini qayerdan ko‘rish mumkin?</h2>
      <p>@StarsPaymee_bot’ning «Buyurtmalarim» bo‘limida barcha buyurtmalar va ularning holatlari ko‘rinadi:</p>
      <ul>
        <li><b>«To‘lovni kuting»</b> — to‘lov usuli tanlandi, to‘lov hali qabul qilinmagan.</li>
        <li><b>«Bajarilmoqda»</b> — to‘lov qabul qilindi, Premium yuborilmoqda.</li>
        <li><b>«To‘lov muvaffaqiyat»</b> — buyurtma yakunlandi, Premium yuborildi.</li>
        <li><b>«To‘lov xatosi»</b> — to‘lov yoki buyurtma amalga oshmadi.</li>
      </ul>
      <p>Agar to‘lovdan keyin 10 daqiqa o‘tgan bo‘lsa va holat o‘zgarmagan bo‘lsa, buyurtma raqami va chek bilan @StarsPaymeeSupport ga murojaat qiling.</p>
      <h2 id="premiumni-click-orqali-xarid-qilishda">Premium’ni Click orqali xarid qilishda nimalarni yodda tutish kerak?</h2>
      <p>Telegram Premium’ni so‘mda olishning oson yo‘li — @StarsPaymee_bot’dan foydalanish. To‘lov usulini tanlashda, botdagi tasdiqlash oynasidagi yakuniy summani diqqat bilan tekshirish asosiy qoidadir. Premium faollashgach, uni Telegram’dagi Sozlamalar (Settings) → Telegram Premium bo‘limida ko‘rishingiz mumkin. To‘lovda summa farqi haqida batafsil ma’lumot uchun <Link href="/blog/telegram-premium-tolovda-ustama">Telegram Premium narxi to‘lovda nega o‘zgardi?</Link> maqolasiga qarang yoki <Link href="/blog/telegram-premium-eng-oson-usul">Telegram Premium’ni oson usulda olish</Link> yo‘llanmasiga murojaat qiling.</p>
      <p>Premium’ni do‘stingizga sovg‘a qilishni xohlasangiz, botda oluvchi sifatida uning @username’ini kiritishingiz yetarli. Premium faqat 3, 6 yoki 12 oylik muddatga beriladi. Buyurtmani @StarsPaymee_bot orqali tekshirib, to‘lovdan oldin tanlangan mahsulot va summani tasdiqlang.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Click orqali Telegram Premium olishda qaysi summani tasdiqlaysiz?", answer: "To‘lov usuliga bog‘liq: «Click SuperApp» tanlasangiz botdagi yakuniy summani; «QR code» tanlasangiz QR skanerlanganidan keyin Click ilovasida chiqadigan summani; «UzCard/HUMO o‘tkazma» tanlasangiz bot ko‘rsatgan aniq summani bank ilovangizga kiritishdan oldin tasdiqlaysiz." },
  { question: "Click orqali to‘lovda necha foiz ustama qo‘shiladi?", answer: "Click, Payme, Uzum Bank yoki Paynet orqali onlayn to‘lovda bazaviy narxga 12% qo‘shiladi (100 so‘mgacha yaxlitlanadi). QR code, kartaga o‘tkazma yoki bot balansidan to‘lashda bu ustama qo‘shilmaydi, yakuniy summa botdagi tasdiqlash oynasida ko‘rsatiladi." },
  { question: "Click SuperApp orqali to‘lash bilan kartaga o‘tkazma farqi nima?", answer: "«Click SuperApp» tanlaganingizda summa avtomatik hisoblanadi va siz uni kiritmaysiz. «UzCard/HUMO o‘tkazma» da esa bot sizga aniq summani ko‘rsatadi va siz uni bank ilovangizga qo‘lda kiritib o‘tkazma qilasiz." },
  { question: "QR code bilan to‘lashda summa qayerda ko‘rinadi?", answer: "Summa QR kodning o‘zida bo‘ladi. Click ilovasi yoki boshqa bank ilovasi bilan QR ni skanerlaganingizdan so‘ng, ilovaning to‘lov sahifasida bu summa chiqadi. Bu botda ko‘rsatilganidan bir necha so‘m farq qilishi mumkin." },
  { question: "Agar to‘lov summasini noto‘g‘ri kiritib qo‘ysam nima bo‘ladi?", answer: "«UzCard/HUMO o‘tkazma» usulida botda ko‘rsatilgan aniq summadan har qanday og‘ish (hatto bir tiyin ham) bo‘lsa, bank o‘tkazmasi buyurtma bilan bog‘lanmaydi va Premium faollashmaydi. Pul kartangizdan chiqib ketgan bo‘ladi, shuning uchun buyurtma raqami va chek bilan @StarsPaymeeSupport ga murojaat qilishingiz kerak." },
  { question: "Click SuperApp ishlamay qolsa nima qilish kerak?", answer: "VPN ni o‘chiring (usul faqat O‘zbekiston internetida ishlaydi), internet aloqasini tekshiring, Click ilovasini yangilang. Muammo davom etsa, «QR code bilan to‘lash» yoki «Uzcard / Humo o‘tkazma» kabi boshqa to‘lov usullaridan foydalaning." },
  { question: "To‘lov qilgach Premium qachon faollashadi?", answer: "To‘lov muvaffaqiyatli amalga oshirilgach, Premium odatda bir necha soniya ichida akkauntingizga tushadi. Agar 10 daqiqa o‘tgan bo‘lsa va Premium tushmagan bo‘lsa, buyurtma raqami va chek bilan @StarsPaymeeSupport ga murojaat qiling." },
  { question: "Premiumni sovg‘a qilish mumkinmi?", answer: "Ha, mumkin. @StarsPaymee_bot orqali Premium tanlaganingizda, oluvchi sifatida sovg‘a qilmoqchi bo‘lgan shaxsning @username’ini kiritishingiz kerak. Premium faqat 3, 6 yoki 12 oylik muddatga sotiladi." },
  { question: "1 oylik Premium sotuvda bormi?", answer: "StarsPaymee xizmati orqali hozirda faqat 3 oylik, 6 oylik va 12 oylik Telegram Premium tariflari mavjud. 1 oylik Premium sotuvda yo‘q." },
  { question: "To‘lov holatini qayerdan ko‘rish mumkin?", answer: "Barcha buyurtmalaringiz va ularning holatini @StarsPaymee_bot’ning «Buyurtmalarim» bo‘limidan ko‘rishingiz mumkin. «To‘lovni kuting», «Bajarilmoqda», «To‘lov muvaffaqiyat» yoki «To‘lov xatosi» kabi holatlar ko‘rsatiladi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>При покупке Telegram Premium через Click важно проверить сумму перед оплатой, потому что в разных окнах могут отображаться разные цифры. Зная, какая сумма откуда берётся, вы избежите ошибок и лишних вопросов в поддержку.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#telegram-premium-narxi-click-orqali", label: "Какую сумму нужно проверить при покупке Telegram Premium через Click?" },
          { href: "#click-orqali-premium-olishning-uchta", label: "Сколько стоит Telegram Premium при оплате через Click?" },
          { href: "#1-click-superapp-orqali-tolash", label: "Сравнение трёх способов оплаты Telegram Premium через Click" },
          { href: "#2-qr-code-bilan-tolash", label: "1. Оплата через Click SuperApp: проверка автоматической суммы" },
          { href: "#3-uzcard-humo-kartaga-otkazma", label: "2. Оплата через QR-код: сумма внутри кода" },
          { href: "#qaysi-usulda-qanday-summa-korinadi", label: "3. Перевод на карту UzCard/HUMO: точный ручной ввод" },
          { href: "#click-superapp-ishlamasa-nima-qilish", label: "Что делать, если сумма в окне оплаты кажется неверной?" },
          { href: "#tolov-holatini-qayerdan-korish-mumkin", label: "Где отслеживать статус заказа после оплаты?" },
          { href: "#premiumni-click-orqali-xarid-qilishda", label: "Полезные ссылки по теме" },
        ]}
      />
      <h2 id="telegram-premium-narxi-click-orqali">Какую сумму нужно проверить при покупке Telegram Premium через Click?</h2>
      <p>Перед оплатой необходимо сверить итоговую сумму, которую вы подтверждаете. Она отображается в разных местах в зависимости от выбранного способа:</p>
      <ul>
        <li><b>«Click SuperApp»</b>: сумма уже рассчитана в окне бота — проверяйте её там.</li>
        <li><b>«QR code bilan to‘lash»</b>: сумма зашита в QR-код, вы увидите её только в приложении после сканирования.</li>
        <li><b>«Uzcard / Humo o‘tkazma»</b>: бот показывает точную сумму, которую вы должны ввести в банковское приложение вручную.</li>
      </ul>
      <p>Чтобы не ошибиться, всегда проверяйте сумму в том месте, которое соответствует вашему способу оплаты.</p>
      <h2 id="click-orqali-premium-olishning-uchta">Сколько стоит Telegram Premium при оплате через Click?</h2>
      <p>Цена зависит от способа оплаты и срока:</p>
      <ul>
        <li><b>Базовые цены</b> (действуют для QR, перевода на карту и оплаты с баланса бота): {som(premium(3), "ru")} за 3 месяца, {som(premium(6), "ru")} за 6 месяцев и {som(premium(12), "ru")} за 12 месяцев.</li>
        <li><b>Онлайн-оплата через Click, Payme, Uzum Bank или Paynet</b>: к базовой цене добавляется надбавка 12%, округлённая до 100 сумов. Итоговая сумма всегда отображается в окне подтверждения бота перед самой оплатой.</li>
      </ul>
      <Notice label={"Важно"}>В настоящее время через сервис StarsPaymee доступны только тарифы на 3, 6 и 12 месяцев. Premium на 1 месяц в продаже отсутствует.</Notice>
      <InlineCta text={"Выберите срок Telegram Premium"} product={{ kind: "premium", months: 3 }} />
      <h2 id="1-click-superapp-orqali-tolash">Сравнение трёх способов оплаты Telegram Premium через Click</h2>
      <p>В боте @StarsPaymee_bot при покупке Premium доступны три основных способа оплаты, и в каждом сумма подтверждается по-разному.</p>
      <CompareTable
        headers={["Способ оплаты", "Где проверять сумму перед оплатой?", "Кто вводит сумму?", "Особенности"]}
        rows={[
          [<span key="r0c0"><b>Click SuperApp</b></span>, "В окне подтверждения бота.", "Бот рассчитывает автоматически, пользователь не вводит.", "Работает только при использовании интернета Узбекистана (VPN нужно отключить)."],
          [<span key="r1c0"><b>QR code bilan to‘lash</b></span>, "В приложении после сканирования QR-кода.", "Сумма зашита в QR-код.", "Сумма в приложении может незначительно отличаться от указанной в боте (на несколько сумов)."],
          [<span key="r2c0"><b>Uzcard / Humo o‘tkazma</b></span>, "Бот показывает точную сумму; её нужно ввести в банковском приложении.", "Пользователь вводит сумму вручную в банковском приложении.", "Введённая сумма должна совпадать с указанной ботом точно, до одного тийина. Перевод только с карты UzCard или HUMO."],
        ]}
      />
      <h2 id="2-qr-code-bilan-tolash">1. Оплата через Click SuperApp: проверка автоматической суммы</h2>
      <p>При выборе этого способа сумма формируется автоматически, и вам нужно только проверить её корректность.</p>
      <Steps>
        <Step title={"Выбор способа"}>в окне оплаты бота нажмите «Click SuperApp».</Step>
        <Step title={"Проверка суммы"}>внимательно изучите итоговую сумму, отображаемую в этом же окне бота. Это та сумма, которая будет списана (надбавка 12% уже включена).</Step>
        <Step title={"Переход в Click"}>откроется приложение Click, сумма в нём уже заполнена.</Step>
        <Step title={"Завершение платежа"}>сравните сумму в приложении с суммой в боте и завершите операцию.</Step>
      </Steps>
      <p>Этот способ требует, чтобы на устройстве не был активен VPN, а интернет-соединение было из Узбекистана.</p>
      <h2 id="3-uzcard-humo-kartaga-otkazma">2. Оплата через QR-код: сумма внутри кода</h2>
      <p>Здесь сумма содержится в самом QR-коде, и вы увидите её только после сканирования.</p>
      <Steps>
        <Step title={"Выбор способа"}>в окне оплаты выберите «QR code bilan to‘lash».</Step>
        <Step title={"Получение кода"}>на экране появится QR-код.</Step>
        <Step title={"Сканирование"}>откройте приложение Click или любое банковское приложение, перейдите в «QR-сканер» и отсканируйте код.</Step>
        <Step title={"Проверка суммы"}>после сканирования приложение отобразит страницу оплаты с суммой. Сравните её с той, что была указана в боте. Допускается небольшое расхождение (буквально несколько сумов).</Step>
        <Step title={"Оплата"}>совершите платёж.</Step>
      </Steps>
      <p>Этот способ удобен, если прямое открытие Click SuperApp не работает.</p>
      <h2 id="qaysi-usulda-qanday-summa-korinadi">3. Перевод на карту UzCard/HUMO: точный ручной ввод</h2>
      <p>Этот способ требует максимальной внимательности, так как сумму нужно вводить вручную.</p>
      <Steps>
        <Step title={"Выбор способа"}>в окне оплаты нажмите «Uzcard / Humo o‘tkazma».</Step>
        <Step title={"Запоминание суммы"}>бот покажет точную сумму для оплаты (например, {som(premium(3), "ru")}), номер карты и имя её держателя (Karta egasi). Запомните или скопируйте их.</Step>
        <Step title={"Ввод в банковское приложение"}>откройте приложение своего банка, создайте новый перевод и введите полученную сумму.</Step>
        <Step title={"Указание реквизитов"}>для перевода используйте номер карты и имя получателя, которые указал бот.</Step>
        <Step title={"Совершение перевода"}>выполните перевод и дождитесь его завершения.</Step>
      </Steps>
      <Notice label={"Важно"}>сумма перевода должна совпадать с указанной ботом вплоть до одного тийина. Любое отклонение приведёт к тому, что платёж не будет автоматически сопоставлен с заказом, и Premium не активируется. В этом случае обратитесь в @StarsPaymeeSupport с номером заказа и квитанцией.</Notice>
      <h2 id="click-superapp-ishlamasa-nima-qilish">Что делать, если сумма в окне оплаты кажется неверной?</h2>
      <p>Если итоговая сумма в боте или приложении Click вызывает сомнения:</p>
      <ol>
        <li><b>Не совершайте платёж.</b></li>
        <li><b>Выйдите из окна оплаты</b> и начните заказ заново, внимательно выбрав нужный тариф (3, 6 или 12 месяцев).</li>
        <li><b>Сравните сумму</b> с базовыми ценами: {som(premium(3), "ru")}, {som(premium(6), "ru")}, {som(premium(12), "ru")}. Помните, что при онлайн-оплате через Click, Payme, Uzum Bank или Paynet добавляется надбавка 12%.</li>
        <li>Если несоответствие повторяется, <b>обратитесь в поддержку</b> @StarsPaymeeSupport, указав номер заказа и скриншот с суммой.</li>
      </ol>
      <h2 id="tolov-holatini-qayerdan-korish-mumkin">Где отслеживать статус заказа после оплаты?</h2>
      <p>Всю историю покупок и текущий статус можно посмотреть в боте @StarsPaymee_bot в разделе «Мои заказы»:</p>
      <ul>
        <li><b>«To’lovni kuting»</b> — платёж ещё не получен.</li>
        <li><b>«Bajarilmoqda»</b> — платёж получен, Premium отправляется.</li>
        <li><b>«To’lov muvaffaqiyat»</b> — заказ выполнен, Premium отправлен.</li>
        <li><b>«To’lov xatosi»</b> — платёж или заказ не прошли.</li>
      </ul>
      <p>Если 10 минут прошло с момента оплаты, а статус не изменился, или вы видите ошибку, свяжитесь с @StarsPaymeeSupport, указав номер заказа и квитанцию.</p>
      <h2 id="premiumni-click-orqali-xarid-qilishda">Полезные ссылки по теме</h2>
      <p>Если вы хотите глубже разобраться в различиях цен или ищете простой способ купить Premium, вам могут помочь эти статьи:</p>
      <ul>
        <li><b><Link href="/blog/telegram-premium-tolovda-ustama">Почему изменилась цена Telegram Premium при оплате?</Link></b> — подробно о том, в каких случаях и почему к базовой цене добавляется надбавка.</li>
        <li><b><Link href="/blog/telegram-premium-eng-oson-usul">Самый простой способ получить Telegram Premium</Link></b> — общая инструкция по покупке Premium через бота.</li>
        <li><b><Link href="/blog/uzum-bank-orqali-telegram-premium">Uzum Bank orqali Telegram Premium</Link></b> — аналогичная инструкция для оплаты через Uzum Bank.</li>
      </ul>
      <p>Главное, что нужно запомнить: при любом способе оплаты <b>внимательно проверяйте итоговую сумму в окне подтверждения бота</b> перед тем, как совершить платёж. Это убережёт вас от ошибок и лишних обращений в поддержку.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Какую сумму нужно проверить при покупке Telegram Premium через Click?", answer: "Проверяйте сумму в зависимости от способа: для «Click SuperApp» — в окне бота; для QR-кода — в приложении после сканирования; для перевода на карту — точную сумму, которую бот просит ввести в банковское приложение." },
  { question: "Почему сумма в Click может отличаться от суммы в боте?", answer: "При оплате QR-кодом сумма зашита в сам код. Из-за технических особенностей она может незначительно (на несколько сумов) отличаться от той, что изначально показал бот. Это нормально." },
  { question: "Что будет, если при переводе на карту я введу не ту сумму?", answer: "Если сумма перевода не совпадёт точно с той, что указал бот, платёж не будет автоматически засчитан. Premium не активируется. Деньги уже списаны с карты, поэтому обратитесь в @StarsPaymeeSupport с номером заказа и квитанцией для решения проблемы." },
  { question: "Click SuperApp не открывается, что делать?", answer: "Вероятная причина — активный VPN. Отключите его, так как этот способ работает только через интернет Узбекистана. Если не помогло, воспользуйтесь альтернативными способами: QR-кодом или переводом на карту." },
  { question: "Сколько стоит Telegram Premium на 1 месяц?", answer: `Через сервис StarsPaymee в настоящее время продаются только тарифы на 3, 6 и 12 месяцев. Premium на 1 месяц в ассортименте отсутствует. Базовые цены на доступные тарифы — ${som(premium(3), "ru")}, ${som(premium(6), "ru")}, ${som(premium(12), "ru")}.` },
  { question: "Где я увижу, что Premium активирован?", answer: "После успешной оплаты статус заказа в боте @StarsPaymee_bot изменится на «To’lov muvaffaqiyat». В самом Telegram Premium можно проверить в Настройках (Settings) → Telegram Premium." },
  { question: "Можно ли подарить Premium через этот способ оплаты?", answer: "Да, конечно. В процессе заказа в боте @StarsPaymee_bot нужно указать @username того, кому вы хотите подарить Premium. Остальные шаги по оплате идентичны." },
  { question: "Что означает статус «Bajarilmoqda» в истории заказов?", answer: "Это означает, что ваш платёж успешно получен, и система отправляет Premium на указанный аккаунт. Обычно это занимает несколько секунд. Если 10 минут прошло, а статус не изменился, обратитесь в поддержку." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>When buying Telegram Premium via the Click app, it is important to carefully check the amount you see before confirming the payment. The amount in the bot’s payment window, the amount visible in Click after scanning a QR code, or the amount to be transferred to a card number may differ from each other. The article explains which amount to check for each payment method and how to check it.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#telegram-premium-narxi-click-orqali", label: "Telegram Premium price via Click" },
          { href: "#click-orqali-premium-olishning-uchta", label: "Three ways to get Premium" },
          { href: "#1-click-superapp-orqali-tolash", label: "1. Paying via Click SuperApp" },
          { href: "#2-qr-code-bilan-tolash", label: "2. Paying via QR code" },
          { href: "#3-uzcard-humo-kartaga-otkazma", label: "3. Transfer via UzCard/HUMO card" },
          { href: "#qaysi-usulda-qanday-summa-korinadi", label: "Where does the amount appear for each method?" },
          { href: "#click-superapp-ishlamasa-nima-qilish", label: "What to do if Click SuperApp does not work?" },
          { href: "#tolov-holatini-qayerdan-korish-mumkin", label: "Where to check the payment status?" },
          { href: "#premiumni-click-orqali-xarid-qilishda", label: "What to remember when buying Premium via Click?" },
        ]}
      />
      <h2 id="telegram-premium-narxi-click-orqali">Telegram Premium price via Click</h2>
      <p>Telegram Premium base price: 3 months {som(premium(3), "en")}, 6 months {som(premium(6), "en")}, 12 months {som(premium(12), "en")}. These prices apply when paying via QR code, UzCard/HUMO card transfer, or from the bot balance. When paying online via Click, Payme, Uzum Bank, or Paynet, the final amount changes. When you select a payment method, the final amount is shown in the bot’s confirmation window. Currently, only 3, 6, and 12-month plans are available; a 1-month plan is not for sale.</p>
      <h2 id="click-orqali-premium-olishning-uchta">Three ways to get Premium</h2>
      <p>When you select Premium via @StarsPaymee_bot, the payment window offers the following methods:</p>
      <ul>
        <li><b>“Click SuperApp”</b> – opens the Click app directly, the amount is automatically filled in.</li>
        <li><b>“QR code bilan to‘lash”</b> – the QR code is scanned using the Click app.</li>
        <li><b>“UzCard / Humo o‘tkazma”</b> – you manually enter the exact amount shown by the bot into your banking app.</li>
      </ul>
      <p>The way the amount appears and the confirmation process differ for each method.</p>
      <InlineCta text={"Choose a Telegram Premium plan"} product={{ kind: "premium", months: 3 }} />
      <h2 id="1-click-superapp-orqali-tolash">1. Paying via Click SuperApp</h2>
      <p>With this method, the amount is calculated automatically by the bot; you do not enter it.</p>
      <Steps>
        <Step title={"Select"}>choose “Click SuperApp” in the payment window.</Step>
        <Step title={"See the amount"}>the final amount is displayed on the screen. Review it carefully.</Step>
        <Step title={"Switch to Click"}>the payment opens in the Click app with the amount filled in. Compare it with the amount in the bot and confirm there.</Step>
        <Step title={"Pay"}>complete the payment in the Click app.</Step>
      </Steps>
      <Notice label={"Important"}>This method usually works only from Uzbekistan internet. If a VPN is on, the bot asks to switch it off or to choose another method.</Notice>
      <h2 id="2-qr-code-bilan-tolash">2. Paying via QR code</h2>
      <p>With this method, the amount is embedded in the QR code itself.</p>
      <Steps>
        <Step title={"Select"}>choose “QR code bilan to‘lash”.</Step>
        <Step title={"Get the QR code"}>a QR code appears on the screen.</Step>
        <Step title={"Scan"}>scan the QR code using the “QR scanner” in your Click app or with any bank app.</Step>
        <Step title={"See the amount"}>the Click app reads the amount and displays it on the payment page.</Step>
        <Step title={"Pay"}>complete the payment in the Click app.</Step>
      </Steps>
      <Notice label={"Important"}>The amount inside the QR code may differ from the one shown in the bot by a few so’m – this is normal.</Notice>
      <h2 id="3-uzcard-humo-kartaga-otkazma">3. Transfer via UzCard/HUMO card</h2>
      <p>With this method, you manually enter the exact amount.</p>
      <Steps>
        <Step title={"Select"}>choose “UzCard / Humo o‘tkazma”.</Step>
        <Step title={"See and enter the amount"}>the bot shows you the exact amount to pay (e.g., {som(premium(3), "en")}). Please enter exactly this amount into your banking app.</Step>
        <Step title={"Card details"}>the bot provides you with the card number and the card holder’s name (Karta egasi). Transfer only from a UzCard or HUMO card.</Step>
        <Step title={"Make the transfer"}>execute the transfer in your banking app.</Step>
        <Step title={"Confirmation"}>once the transfer is received, the bot automatically confirms the order.</Step>
      </Steps>
      <Notice label={"Important"}>The entered amount must not differ from the one shown by the bot even by one tiyin.</Notice>
      <h2 id="qaysi-usulda-qanday-summa-korinadi">Where does the amount appear for each method?</h2>
      <CompareTable
        headers={["Method", "Where the amount appears", "What to check"]}
        rows={[
          ["Click SuperApp", "In the bot’s payment window", "Check that the final amount is correct; you do not enter it."],
          ["QR code bilan to‘lash", "In the Click app after scanning the QR", "The amount in Click should almost match the bot’s (a few so’m difference is possible)."],
          ["UzCard/HUMO o‘tkazma", "Shown by the bot; you enter it into the banking app", "The amount entered into the banking app must be exactly the same as shown by the bot."],
        ]}
      />
      <p>If the amount seems incorrect, do not proceed with the payment and contact @StarsPaymeeSupport with your order number.</p>
      <h2 id="click-superapp-ishlamasa-nima-qilish">What to do if Click SuperApp does not work?</h2>
      <p>If the “Click SuperApp” button does not open the Click app:</p>
      <ul>
        <li>Turn off your VPN. This method works only from Uzbekistan internet.</li>
        <li>Check your internet connection.</li>
        <li>Update the Click app.</li>
        <li>If the problem persists, use another payment method such as “QR code bilan to‘lash” or “UzCard / Humo o‘tkazma”.</li>
      </ul>
      <h2 id="tolov-holatini-qayerdan-korish-mumkin">Where to check the payment status?</h2>
      <p>You can view all your orders and their statuses in the “Buyurtmalarim” section of @StarsPaymee_bot:</p>
      <ul>
        <li><b>“To’lovni kuting”</b> – payment method selected, payment not received yet.</li>
        <li><b>“Bajarilmoqda”</b> – payment received, Premium is being sent.</li>
        <li><b>“To’lov muvaffaqiyat”</b> – order completed, Premium sent.</li>
        <li><b>“To’lov xatosi”</b> – payment or order did not go through.</li>
      </ul>
      <p>If 10 minutes have passed since the payment, contact @StarsPaymeeSupport.</p>
      <h2 id="premiumni-click-orqali-xarid-qilishda">What to remember when buying Premium via Click?</h2>
      <p>The easiest way to get Telegram Premium in soums is to use @StarsPaymee_bot. When choosing a payment method, the main rule is to carefully check the final amount shown in the bot’s confirmation window. After Premium is activated, you can see it in Telegram under Settings → Telegram Premium. For detailed information about price differences at the time of payment, see the article <Link href="/blog/telegram-premium-tolovda-ustama">Telegram Premium narxi to‘lovda nega o‘zgardi?</Link> or the guide <Link href="/blog/telegram-premium-eng-oson-usul">Telegram Premium’ni eng oson usulda olish</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Which amount should I confirm when buying Telegram Premium via Click?", answer: "This depends on the payment method: if you choose “Click SuperApp”, confirm the final amount shown in the bot; if you choose “QR code”, confirm the amount that appears in the Click app after scanning; if you choose “UzCard/HUMO o‘tkazma”, confirm the exact amount shown by the bot before entering it into the banking app." },
  { question: "How much is the fee for paying via Click?", answer: "When paying online via Click, Payme, Uzum Bank, or Paynet, 12% is added to the base price (rounded to 100 so’m). This fee is not added when paying via QR code, card transfer, or from the bot balance. The final amount is shown in the bot’s confirmation window." },
  { question: "What is the difference between Click SuperApp and a card transfer?", answer: "If you choose “Click SuperApp”, the amount is calculated automatically and you do not enter it. With “UzCard/HUMO o‘tkazma”, the bot shows you the exact amount and you must manually enter it into your banking app and execute the transfer." },
  { question: "Where is the amount shown when paying by QR code?", answer: "The amount is embedded in the QR code itself. After you scan the QR with the Click app or any bank app, this amount appears on the payment page in Click. It may differ from the one shown in the bot by a few so’m." },
  { question: "What happens if I transfer the wrong amount?", answer: "In the “UzCard/HUMO o‘tkazma” method, deviating from the exact amount shown by the bot (even by one tiyin) means the bot cannot match the payment to your order and the order does not proceed; the money has already left your card, so you need to contact @StarsPaymeeSupport with the order number and the receipt." },
  { question: "What should I do if Click SuperApp does not work?", answer: "Turn off your VPN (this method works only from Uzbekistan internet), check your internet connection, update the Click app. If the problem persists, use another payment method such as “QR code bilan to‘lash” or “UzCard / Humo o‘tkazma”." },
  { question: "When does Premium arrive after payment?", answer: "After a successful payment, Premium usually arrives within a few seconds. You can monitor the status in the “Buyurtmalarim” section of @StarsPaymee_bot." },
  { question: "Can I gift Premium to someone?", answer: "Yes, you can gift it. When selecting Premium via @StarsPaymee_bot, you need to enter the @username of the person you want to gift it to as the recipient. Premium is sold only for 3, 6, or 12-month terms." },
  { question: "Is there a 1-month Premium?", answer: "Via the StarsPaymee service, only 3-month, 6-month, and 12-month Telegram Premium plans are currently available. A 1-month Premium is not offered for sale." },
  { question: "Where can I check the payment status?", answer: "You can view all your orders and their statuses in the “Buyurtmalarim” section of @StarsPaymee_bot. Statuses such as “To’lovni kuting”, “Bajarilmoqda”, “To’lov muvaffaqiyat”, or “To’lov xatosi” are shown." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 307,
  slug: SLUG,
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  keywords: ["click orqali telegram premium","klikdan premium olish","telegram premium click tolov","click ilovasi premium","telegram premium narxi click","телеграм премиум через Click","купить тг премиум через Клик","оплата подписки Telegram в Click","Click оплата Telegram Premium","премиум телеграм через Click"],
  howToSteps: [
    { name: "Tanlash", text: "to‘lov oynasida «Click SuperApp» ni tanlang." },
    { name: "Summani ko‘rish", text: "ekranda yakuniy summa ko‘rinadi, 12% ustama unga allaqachon qo‘shilgan." },
    { name: "Click’ga o‘tish", text: "Click ilovasi ochilishi kerak, summa avtomatik to‘ldiriladi." },
    { name: "To‘lov", text: "Click ilovasida summani botdagi summa bilan solishtiring va to‘lovni yakunlang." },
  ],
  locales: {
    uz: {
      title: "Click orqali Telegram Premium: qaysi summani tasdiqlaysiz?",
      excerpt: "Click orqali Telegram Premium olayotganda, to‘lov usuli tanlanganda botdagi yakuniy summani tasdiqlang. QR va kartaga o‘tkazmada summa qayda chiqadi, uni qanday tekshirish kerak — bu maqolada batafsil.",
      metaTitle: "Click orqali Telegram Premium: qaysi summani tasdiqlaysiz?",
      metaDescription: "Click orqali Telegram Premium olayotganda, to‘lov usuli tanlanganda botdagi yakuniy summani tasdiqlang.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram Premium muddatini tanlang",
      ctaBody: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. 3, 6 yoki 12 oylik obuna uchun oluvchining @username’ini kiriting.",
      faq: faqUz,
    },
    ru: {
      title: "Telegram Premium через Click: какую сумму проверить?",
      excerpt: "При покупке Telegram Premium через Click итоговая сумма зависит от выбранного способа оплаты: «Click SuperApp», QR-код или перевод на карту. В статье объясняется, какую именно сумму нужно проверить в каждом случае перед тем, как подтверждать платеж.",
      metaTitle: "Telegram Premium через Click: какую сумму проверить?",
      metaDescription: "При покупке Telegram Premium через Click итоговая сумма зависит от выбранного способа оплаты: «Click SuperApp», QR-код или перевод на карту.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выберите срок Telegram Premium",
      ctaBody: "В StarsPaymee подписка на 1 месяц пока недоступна. Для подписки на 3, 6 или 12 месяцев укажите @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "Telegram Premium via Click: which amount to confirm?",
      excerpt: "When buying Telegram Premium via Click, find out which amount on which screen you need to confirm before making the payment for ’Click SuperApp’, QR code, or card transfer.",
      metaTitle: "Telegram Premium via Click: which amount to confirm?",
      metaDescription: "When buying Telegram Premium via Click, find out which amount on which screen you need to confirm before making the payment for ’Click SuperApp’, QR code, or…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Choose a Telegram Premium plan",
      ctaBody: "The one-month plan is currently unavailable at StarsPaymee. Enter the recipient’s @username to buy Premium for 3, 6 or 12 months.",
      faq: faqEn,
    },
  },
};
