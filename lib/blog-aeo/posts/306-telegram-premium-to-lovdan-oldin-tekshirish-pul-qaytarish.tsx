import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-premium-to-lovdan-oldin-tekshirish-pul-qaytarish";

/**
 * Telegram Premiumni kafolat bilan sotib olish
 *
 * Avtoblogyoz yasagan maqola (2026-12-31): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O'zbekistonlik foydalanuvchi Telegram Premium sotib olayotganda, to'lovdan oldin nimalarni tekshirish kerakligi va agar Premium kelmasa yoki pul yechilsa, qanday harakat qilish kerakligini 'telegram premium kafolat bilan' kabi so'zlar bilan qidiradi.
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
  return <p>Telegram Premiumni bot orqali sotib olayotganda, ‘kafolat bilan sotib olish’ iborasi ko‘pincha sotuvchining texnik nosozlikda to‘lovni qaytarish imkoniyati degan ma’noni anglatadi. Qaytarish sotuvchining shartlariga bog‘liq. Pulingizni himoya qilish uchun to‘lovdan oldin uchta narsani tekshirish, buyurtmani kuzatish va agar Premium kelmasa chek bilan support’ga yozish kerak.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#telegram-premiumni-kafolat-bilan-sotib", label: "Telegram Premiumni kafolat bilan sotib olish nima degani?" },
          { href: "#tolovdan-oldin-uchta-asosiy-narsani", label: "To‘lovdan oldin uchta asosiy narsani tekshiring" },
          { href: "#buyurtma-holatini-qayerda-va-qanday", label: "Buyurtma holatini qayerda va qanday ko‘rasiz?" },
          { href: "#agar-premium-kelmasa-yoki-pul", label: "Agar Premium kelmasa yoki pul yechilsa nima qilish kerak?" },
          { href: "#tez-tez-uchraydigan-xatolar-va", label: "Tez-tez uchraydigan xatolar va ularning yechimlari" },
          { href: "#xulosa", label: "Xulosa" },
        ]}
      />
      <h2 id="telegram-premiumni-kafolat-bilan-sotib">Telegram Premiumni kafolat bilan sotib olish nima degani?</h2>
      <p>“Telegram premium kafolat bilan” degan so‘rovda foydalanuvchi to‘lagan puli o‘z vaqtida Premium’ga aylanmasa, uni qaytarib olish imkoniyatini nazarda tutadi. StarsPaymee kabi xizmatlarda bu quyidagilarni anglatadi:</p>
      <ul>
        <li>To‘lov tasdiqlangach, Premium odatda bir necha soniyada yetkaziladi.</li>
        <li>Ijrochi texnik sabab bilan to‘langan buyurtmani bajara olmasa, pul to‘liq qaytariladi.</li>
        <li>Qaytarish muddati bank yoki to‘lov tizimiga bog‘liq.</li>
        <li>Yetkazilgan Premium Telegram’ning rasmiy qoidasiga ko‘ra qaytarilmaydi va bekor qilinmaydi.</li>
      </ul>
      <p>Bu shartlar <Link href="/oferta">StarsPaymee ofertasida</Link> keltirilgan. Kafolat muddati yoki 100% yetkazish va‘dasi rasmiy Telegram manbalarida yo‘q.</p>
      <h2 id="tolovdan-oldin-uchta-asosiy-narsani">To‘lovdan oldin uchta asosiy narsani tekshiring</h2>
      <p>Xato va muammolarning oldini olish uchun buyurtma berishdan oldin username, Premium borligi va narxni aniq tekshiring.</p>
      <h3>1. Username’ni aniq yozing</h3>
      <p>Premium faqat @username orqali yetkaziladi. To‘lovdan oldin username’ni ikki marta tekshiring.</p>
      <Steps>
        <Step title={"Ko‘chirib oling"}>username’ni Telegram’dagi kontakt yoki kanaldan nusxa ko‘chiring.</Step>
        <Step title={"Kiriting"}>botda username maydoniga uni «@» belgisi bilan yoki undan foydalanmasdan kiriting (masalan, «john» yoki «@john»).</Step>
        <Step title={"Qayta o‘qing"}>kiritganingizni boshqa qatorga yozib solishtiring.</Step>
      </Steps>
      <p>Agar username noto‘g‘ri yozilsa, Premium o‘sha odamga tushadi va uni qaytarib olib bo‘lmaydi. Telegram ID orqali Premium yuborish imkoni yo‘q.</p>
      <h3>2. Akkauntda Premium borligini tekshiring</h3>
      <p>StarsPaymee boti faol Premium obunasi bor akkauntga yangi Premium buyurtmasini ochmaydi – muddat faol obuna ustiga qo‘shilmaydi.</p>
      <ul>
        <li><b>O‘zingizga olmoqchi bo‘lsangiz</b> – oldingi obuna tugashini kuting. Qachon tugashini bilish uchun Telegram sozlamalarida «Premium» bo‘limiga kiring.</li>
        <li><b>Do‘stingizga sovg‘a qilmoqchi bo‘lsangiz</b> – uning akkauntida Premium yo‘qligiga ishonch hosil qiling. Botga uning username’ini kiriting; agar Premium bo‘lsa, bot «Bu akkauntda Premium allaqachon bor» degan bildirishnoma ko‘rsatadi va buyurtma ochilmaydi, pul yechilmaydi.</li>
      </ul>
      <h3>3. Narxni va to‘lov usulini tanlang</h3>
      <p>Premium narxi to‘lov usuliga bog‘liq. StarsPaymee’da faqat 3, 6 va 12 oylik tariflar mavjud.</p>
      <CompareTable
        headers={["To‘lov usuli", "3 oylik Premium", "6 oylik Premium", "12 oylik Premium", "Izoh"]}
        rows={[
          ["QR-kod, UzCard/HUMO kartaga o‘tkazma yoki bot balansi", `${som(premium(3), "uz")}`, `${som(premium(6), "uz")}`, `${som(premium(12), "uz")}`, "Bazaviy narx, ustama yo‘q."],
          ["Click, Payme, Uzum Bank, Paynet", `${som(premium(3), "uz")} + 12%`, `${som(premium(6), "uz")} + 12%`, `${som(premium(12), "uz")} + 12%`, "12% ustama qo‘shiladi, 100 so‘mgacha yaxlitlanadi."],
        ]}
      />
      <Notice label={"Eslatma"}>Yakuniy summani har doim to‘lov oynasida tasdiqlashdan oldin ko‘rib oling.</Notice>
      <InlineCta text={"Telegram Premium muddatini tanlang"} product={{ kind: "premium", months: 3 }} />
      <h2 id="buyurtma-holatini-qayerda-va-qanday">Buyurtma holatini qayerda va qanday ko‘rasiz?</h2>
      <p>To‘lov qilgach, @StarsPaymee_bot’ning «Buyurtmalarim» bo‘limida buyurtma holatini kuzatishingiz mumkin.</p>
      <h3>To‘g‘ri buyurtma holatlarini tushunish</h3>
      <ul>
        <li><b>To‘lovni kuting</b> – to‘lov tasdiqlanmagan.</li>
        <li><b>Bajarilmoqda</b> – to‘lov tasdiqlangan, Premium yuborilmoqda.</li>
        <li><b>To‘lov muvaffaqiyat</b> – Premium yuborilgan.</li>
        <li><b>To‘lov xatosi</b> – to‘lov amalga oshmagan yoki buyurtma o‘tmagan.</li>
      </ul>
      <h2 id="agar-premium-kelmasa-yoki-pul">Agar Premium kelmasa yoki pul yechilsa nima qilish kerak?</h2>
      <p>Muammo yuzaga kelsa, quyidagi besh qadamli algoritmga amal qiling.</p>
      <Steps>
        <Step title={"Holatni tekshiring"}>Botda «Buyurtmalarim»ga kiring. Agar holat «Bajarilmoqda» bo‘lib, to‘lovdan keyin 10 daqiqa o‘tgan bo‘lsa, yoki holat «To‘lov muvaffaqiyat» bo‘lsa-da Premium akkauntga tushmagan bo‘lsa, bu muammodir.</Step>
        <Step title={"Qayta to‘lamang"}>Bir xil buyurtma uchun qayta to‘lamang.</Step>
        <Step title={"Chekni saqlang"}>Bank ilovasi, Payme, Click yoki Uzum’dagi transaksiya raqami (TXN) yoki QR to‘lovidan olingan tasdiqlash skrinshotini saqlang.</Step>
        <Step title={"Support’ga murojaat qiling"}>@StarsPaymeeSupport’ga ( https://t.me/StarsPaymeeSupport ) quyidagilarni yuboring:</Step>
      </Steps>
      <p>- Buyurtma raqami (botdagi «Buyurtmalarim» bo‘limidan). - To‘lov cheki (skrinshot yoki transaksiya raqami). - Muammoni qisqacha tasvirlang (masalan, «10 daqiqa o‘tdi, Premium kelmadi» yoki «pul yechildi, holat xato»).</p>
      <ol>
        <li><b>Javobni kuting</b> – Operatorlar har kuni soat 08:00–24:00 oralig‘ida ishlaydi.</li>
      </ol>
      <h3>Agar Premium kelmasa, pul qaytariladimi?</h3>
      <p><Link href="/oferta">StarsPaymee ofertasiga</Link> ko‘ra, ijrochi texnik sabab bilan to‘langan buyurtmani bajara olmasa, to‘lov qaysi usulda to‘langan bo‘lsa, shu usulda to‘liq qaytariladi. Qaytarish muddati bank yoki to‘lov tizimiga bog‘liq.</p>
      <p>Telegram’ning o‘zi Premium uchun qaytarishni faqat mahalliy qonun talab qilgan cheklangan hollarda amalga oshiradi. Shuning uchun, Premium yetkazilganidan keyin uni bekor qilish yoki pulni qaytarish mumkin emas.</p>
      <h2 id="tez-tez-uchraydigan-xatolar-va">Tez-tez uchraydigan xatolar va ularning yechimlari</h2>
      <h3>«Premium oldin sotib olganman, yangisi qo‘shilmaydi»</h3>
      <p>Bu normal. Faol obuna tugagunicha yangi buyurtma ochilmaydi. Obunani qayta sotib olmoqchi bo‘lsangiz, avval muddat tugashini kuting. Batafsil: <Link href="/blog/tez-premium-olish">Tez Premium olish</Link>.</p>
      <h3>«Do‘stimga sovg‘a qilmoqchiman, u borligini bilmayman»</h3>
      <p>Bot sizga yordam beradi. Agar uning akkauntida Premium bo‘lsa, bot «Bu akkauntda Premium allaqachon bor» degan bildirishnoma ko‘rsatadi va yangi buyurtma ochilmaydi, pul yechilmaydi. Batafsil: <Link href="/blog/telegram-premium-sovga-username-orqali">Premium username orqali sovg‘a qilish</Link>.</p>
      <h3>«To‘lov usulini tanlay olmayapman»</h3>
      <p>Telegram Premium FAQ’ga ko‘ra, agar tanlagan usulingiz mavjud bo‘lmasa, boshqa usullarni sinab ko‘rish kerak. Masalan, agar Click ishlamasa, QR (UzCard/HUMO) yoki Payme’ni sinang. Botda barcha mavjud usullar ro‘yxati ko‘rsatiladi.</p>
      <h3>«Username noto‘g‘ri yozildi, Premium boshqaga ketdi»</h3>
      <p>Bu holatda Premium allaqachon boshqa akkauntga tushgan bo‘ladi va uni qaytarib olib bo‘lmaydi. Yagona yechim – to‘g‘ri username’ga yangi buyurtma berish. Shuning uchun to‘lovdan oldin username’ni diqqat bilan tekshirish juda muhim.</p>
      <h2 id="xulosa">Xulosa</h2>
      <p>Telegram Premiumni “kafolat bilan” sotib olish – bu sotuvchining aniq shartlarini bilish, to‘lovdan oldin ehtiyotkorlik ko‘rsatish va muammo yuzaga kelsa, buyurtma raqami va chek bilan support’ga tez murojaat qilishdan iborat. Premium sotib olishning xavfsiz yo‘li – narx va to‘lov usulini botda tasdiqlashdan oldin tekshirib, keyin buyurtma holatini kuzatib borishdir.</p>
      <p>Premiumni sotib olish uchun <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’ga kirishingiz mumkin. To‘lashdan oldin tanlangan mahsulot va summani har doim tekshiring.</p>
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
  { question: "Telegram Premiumni kafolat bilan sotib olish nima degani?", answer: "Bu sotuvchining texnik nosozlikda to‘langan pulni qaytarish imkoniyati degan ma’noni anglatadi. Kafolat 100% yetkazish va’dasi emas. StarsPaymee’da Premium odatda to‘lov tasdiqlangach bir necha soniyada keladi; agar texnik sabab bilan kelmasa, pul to‘liq qaytariladi." },
  { question: "To‘lov qilgach, Premium qancha vaqtda keladi?", answer: "To‘lov tasdiqlangach, Premium odatda bir necha soniyada yetkaziladi. Agar 10 daqiqa ichida akkauntga tushmasa, buyurtma raqami va chek bilan @StarsPaymeeSupport’ga murojaat qilish kerak." },
  { question: "Pul yechildi, lekin Premium kelmadi. Qayta to‘layinmi yoki kutishim kerak?", answer: "Qayta to‘lamang. Avval botda «Buyurtmalarim» bo‘limida holatni tekshiring. Agar holat «Bajarilmoqda» bo‘lib 10 daqiqa o‘tgan bo‘lsa, yoki «To‘lov muvaffaqiyat» ko‘rinsa ham Premium kelmagan bo‘lsa, buyurtma raqami va chekni @StarsPaymeeSupport’ga yuboring." },
  { question: "Agar men oldin Premium sotib olgan bo‘lsam, yangi buyurtma qo‘shiladimi?", answer: "Yo‘q. Faol Premium obunasi bor akkauntga bot yangi Premium buyurtmasini ochmaydi – muddat faol obuna ustiga qo‘shilmaydi. Agar siz o‘zingizga olmoqchi bo‘lsangiz, avval obuna tugashini kuting." },
  { question: "Premiumni do‘stimga sovg‘a qilmoqchiman. Uning akkauntida Premium bor-yo‘qligini qanday bilaman?", answer: "Botga uning username’ini kiriting. Agar uning akkauntida Premium bo‘lsa, bot «Bu akkauntda Premium allaqachon bor» degan bildirishnoma ko‘rsatadi va buyurtma ochilmaydi, pul yechilmaydi." },
  { question: "To‘lov usulini tanlashda qanday farq bor? (QR, Click, Payme, Uzum, Paynet)", answer: "QR-kod, UzCard/HUMO kartaga o‘tkazma yoki bot balansi ustamasiz – bazaviy narxda to‘lanadi. Click, Payme, Uzum Bank va Paynet usullari esa 12% ustama qo‘shadi (100 so‘mgacha yaxlitlanadi). Yakuniy summani har doim to‘lov oynasida tasdiqlashdan oldin ko‘rib oling." },
  { question: "Agar username noto‘g‘ri yozilsa, Premium boshqa odamga ketadimi?", answer: "Ha. Siz kiritgan @username’ga Premium tushadi va uni qaytarib olib bo‘lmaydi. Shuning uchun to‘lovdan oldin username’ni diqqat bilan tekshiring." },
  { question: "Buyurtma holati «To‘lov xatosi» deb ko‘rinsa, pul yechilgan bo‘lishi mumkinmi?", answer: "«To‘lov xatosi» odatda to‘lov amalga oshmaganligini anglatadi, pul yechilmagan. Agar pul yechilgandek bo‘lsa ham holat xato ko‘rsatayotgan bo‘lsa, chek bilan @StarsPaymeeSupport’ga yozing." },
  { question: "@StarsPaymeeSupport qachon ishlaydi va qancha tez javob beradi?", answer: "Operatorlar har kuni soat 08:00–24:00 oralig‘ida ishlaydi. Savolingizni buyurtma raqami va chek skrinshoti bilan yuborsangiz, yordam ko‘rsatiladi." },
  { question: "Telegram Premiumni sotib olgach, bekor qilish yoki pulni qaytarish mumkinmi?", answer: "Yetkazilgan Premium (akkauntga tushgan) qaytarilmaydi va bekor qilinmaydi – Telegram’ning rasmiy qoidasiga ko‘ra, qaytarish faqat mahalliy qonun talab qilgan cheklangan hollarda mumkin. StarsPaymee’da esa faqat texnik nosozlik tufayli yetkazilmagan buyurtmalar uchun pul to‘liq qaytariladi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Telegram Premium ботом покупается по username, его доставка занимает секунды, но перед оплатой стоит проверить три ключевые детали: корректность username, отсутствие Premium у получателя и финальную цену в окне бота. Если подписка не пришла или средства списались с ошибкой, обратитесь в @StarsPaymeeSupport, предоставив номер заказа и чек.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#telegram-premiumni-kafolat-bilan-sotib", label: "Что такое «гарантия» при покупке Premium?" },
          { href: "#tolovdan-oldin-uchta-asosiy-narsani", label: "Три пункта для проверки перед оплатой" },
          { href: "#buyurtma-holatini-qayerda-va-qanday", label: "Где отслеживать статус заказа?" },
          { href: "#agar-premium-kelmasa-yoki-pul", label: "Premium не пришёл или списали деньги: план действий" },
          { href: "#tez-tez-uchraydigan-xatolar-va", label: "Частые ситуации и их решение" },
          { href: "#xulosa", label: "Итог: ваша «гарантия» — это ваша внимательность" },
        ]}
      />
      <h2 id="telegram-premiumni-kafolat-bilan-sotib">Что такое «гарантия» при покупке Premium?</h2>
      <p>В StarsPaymee под «гарантией» подразумеваются четкие условия, изложенные в <Link href="/oferta">Оферте</Link>. А именно:</p>
      <ul>
        <li>После подтверждения оплаты Premium доставляется на аккаунт в течение нескольких секунд.</li>
        <li>Если по техническим причинам оплаченный заказ не может быть выполнен, деньги возвращаются полностью тем же способом, которым была произведена оплата (срок возврата зависит от банка или платёжной системы).</li>
        <li>Premium, уже зачисленный на аккаунт, не подлежит возврату или отмене — это официальное правило Telegram. Возврат средств возможен лишь в ограниченных случаях, предусмотренных местным законодательством (подробнее — в <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram Premium FAQ</a>).</li>
      </ul>
      <p>Именно эти правила формируют «гарантию» и определяют ваши действия в случае проблем.</p>
      <h2 id="tolovdan-oldin-uchta-asosiy-narsani">Три пункта для проверки перед оплатой</h2>
      <p>Потратив минуту на проверку этих деталей, вы избежите большинства проблем.</p>
      <h3>1. Точность @username</h3>
      <p>Premium доставляется исключительно по @username. Допущенная ошибка — самая частая причина, по которой подписка уходит не тому человеку, а вернуть её невозможно. Как проверить:</p>
      <ol>
        <li>Скопируйте username прямо из контакта или профиля в Telegram.</li>
        <li>Вставляйте в поле бота имя, его можно вводить с символом «@» или без.</li>
        <li>Перечитайте то, что ввели, прежде чем переходить к оплате.</li>
      </ol>
      <h3>2. Наличие Premium у получателя</h3>
      <p>Бот @StarsPaymee_bot не открывает новый заказ Premium для аккаунта с уже действующей подпиской — срок не прибавляется. Поэтому:</p>
      <ul>
        <li>Если покупаете себе: убедитесь, что текущая подписка истекла (проверить можно в Telegram: Настройки → Telegram Premium).</li>
        <li>Если дарите другу: введите его username в боте; если у аккаунта уже есть Premium, бот покажет «Bu akkauntda Premium allaqachon bor» и не откроет заказ, поэтому деньги не будут списаны.</li>
      </ul>
      <h3>3. Финальная цена и способ оплаты</h3>
      <p>В StarsPaymee продаются только подписки на 3, 6 и 12 месяцев. Цена зависит от способа оплаты, и это важно учесть.</p>
      <CompareTable
        headers={["Способ оплаты", "3 месяца", "6 месяцев", "12 месяцев", "Примечание"]}
        rows={[
          ["QR-код или перевод на карту (UzCard/HUMO)", `${som(premium(3), "ru")}`, `${som(premium(6), "ru")}`, `${som(premium(12), "ru")}`, "Базовая цена, надбавки нет."],
          ["Click, Payme, Uzum Bank, Paynet", `${som(premium(3), "ru")} + 12%`, `${som(premium(6), "ru")} + 12%`, `${som(premium(12), "ru")} + 12%`, "Добавляется надбавка 12%, округляется до 100 сум."],
        ]}
      />
      <p><b>Важно:</b> Финальную сумму всегда просматривайте в окне оплаты бота перед подтверждением. Если цена кажется завышенной, вы можете вернуться и выбрать другой способ оплаты (например, вместо Click — QR-код).</p>
      <InlineCta text={"Выберите срок Telegram Premium"} product={{ kind: "premium", months: 3 }} />
      <h2 id="buyurtma-holatini-qayerda-va-qanday">Где отслеживать статус заказа?</h2>
      <p>После оплаты статус заказа отображается в разделе «Мои заказы» бота @StarsPaymee_bot.</p>
      <ul>
        <li><b>«To’lovni kuting»</b> — оплата ещё не получена.</li>
        <li><b>«Bajarilmoqda»</b> — оплата получена, Premium отправляется.</li>
        <li><b>«To’lov muvaffaqiyat»</b> — заказ выполнен, Premium отправлен.</li>
        <li><b>«To’lov xatosi»</b> — платёж или заказ не прошёл.</li>
      </ul>
      <h2 id="agar-premium-kelmasa-yoki-pul">Premium не пришёл или списали деньги: план действий</h2>
      <p>Действуйте спокойно и последовательно.</p>
      <Steps>
        <Step title={"Не оплачивайте повторно"}>Это главное правило, чтобы избежать двойного списания.</Step>
        <Step title={"Проверьте статус заказа"}>в «Мои заказы». Если статус «Bajarilmoqda» более 10 минут после оплаты, или статус «To’lov muvaffaqiyat», но Premium не появился на аккаунте, переходите к следующему шагу. Если статус «To’lov xatosi», но деньги, по вашим данным, списались (например, пришло SMS от банка), также действуйте далее.</Step>
        <Step title={"Соберите данные"}>номер заказа (из бота) и чек (скриншот из приложения банка, Payme, Click с номером транзакции и суммой).</Step>
        <Step title={"Обратитесь в поддержку @StarsPaymeeSupport"}>Напишите кратко: «Premium не пришёл, заказ №…», прикрепите чек. Операторы работают ежедневно с 08:00 до 24:00 по ташкентскому времени.</Step>
      </Steps>
      <p>По условиям оферты, если заказ не может быть выполнен по техническим причинам, оплата возвращается полностью тем же способом оплаты.</p>
      <h2 id="tez-tez-uchraydigan-xatolar-va">Частые ситуации и их решение</h2>
      <h3>«Я уже купил Premium, а новый заказ не добавляется»</h3>
      <p>Это нормально. Бот не добавит новый срок к активной подписке. Подробнее о работе системы — в статье <Link href="/blog/tez-premium-olish">Быстро получить Premium</Link>.</p>
      <h3>«Не знаю, есть ли у друга Premium»</h3>
      <p>Введите username друга в боте. Если у аккаунта уже есть Premium, бот покажет «Bu akkauntda Premium allaqachon bor» и не создаст заказ, поэтому деньги не будут списаны.</p>
      <h3>«Не работает мой способ оплаты»</h3>
      <p>Если выбранный вами способ оплаты (например, Click) временно недоступен, попробуйте другие варианты — это рекомендуемое действие (подробнее в <a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram Premium FAQ</a>). В боте всегда доступны несколько альтернатив: QR, UzCard/HUMO перевод, Payme, Uzum Bank или Paynet.</p>
      <h2 id="xulosa">Итог: ваша «гарантия» — это ваша внимательность</h2>
      <p>Надёжная покупка Telegram Premium складывается из простых шагов: проверка username и статуса аккаунта перед оплатой, контроль финальной цены в боте и знание, куда обратиться при проблеме. В StarsPaymee ваши права защищены условиями оферты, а оперативная поддержка (@StarsPaymeeSupport) поможет решить любые технические сбои.</p>
      <p>Чтобы сделать заказ, перейдите в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Перед подтверждением платежа обязательно сверьте сумму в окне оплаты.</p>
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
  { question: "Если я куплю Telegram Premium с гарантией, а он не придёт, вернут ли деньги?", answer: "Да, согласно оферте StarsPaymee, если оплаченный заказ не может быть выполнен по техническим причинам, деньги возвращаются полностью тем же способом оплаты. Для этого нужно обратиться в @StarsPaymeeSupport, предоставив номер заказа и чек, после истечения 10 минут с момента подтверждения оплаты." },
  { question: "Через сколько после оплаты приходит Premium?", answer: "После успешного подтверждения оплаты Premium обычно доставляется на аккаунт получателя в течение нескольких секунд. Если в течение 10 минут подписка не появилась, следует обратиться в поддержку @StarsPaymeeSupport с номером заказа." },
  { question: "Деньги списались, но Premium не пришёл. Платить снова или ждать?", answer: "Ни в коем случае не оплачивайте заказ повторно. Сначала проверьте статус в «Мои заказы». Если статус «Bajarilmoqda», подождите 10 минут, затем обратитесь в поддержку. Если статус «To’lov xatosi», но деньги списались, также свяжитесь с @StarsPaymeeSupport, приложив чек — средства должны быть возвращены." },
  { question: "Если у меня уже есть Premium, добавится ли срок при новой покупке?", answer: "Нет, не добавится. Бот StarsPaymee не откроет новый заказ Premium для аккаунта с активной подпиской. Срок не суммируется. Покупать новый Premium стоит только после окончания текущей подписки." },
  { question: "Как узнать, есть ли у друга Premium, чтобы не подарить зря?", answer: "Введите username друга в боте. Если у аккаунта уже есть Premium, бот покажет «Bu akkauntda Premium allaqachon bor» и не создаст заказ, поэтому деньги не будут списаны." },
  { question: "Почему цена Premium разная в зависимости от способа оплаты?", answer: "Базовая цена действует при оплате QR-кодом или переводом на карту UzCard/HUMO. Платёжные системы Click, Payme, Uzum Bank и Paynet добавляют к этой цене надбавку 12% (с округлением до 100 сум) за обработку платежа. Всегда проверяйте итоговую сумму в окне оплаты бота перед подтверждением." },
  { question: "Если я ошибся в username, можно ли вернуть Premium или деньги?", answer: "Нет, Premium, доставленный на указанный username (даже ошибочный), не подлежит возврату или отмене согласно правилам Telegram. Деньги также не возвращаются, так как услуга оказана — просто не тому человеку. Поэтому так важна проверка username перед оплатой." },
  { question: "Статус «To’lov xatosi», но деньги списались. Что делать?", answer: "В этом случае деньги, скорее всего, были временно заблокированы банком. Срок возврата зависит от банка или платёжной системы. Если возврат не произошёл, обратитесь в @StarsPaymeeSupport с номером заказа и чеком — операторы помогут уточнить статус." },
  { question: "В какое время работает @StarsPaymeeSupport и как быстро отвечают?", answer: "Поддержка работает ежедневно с 08:00 до 24:00 по ташкентскому времени. Время ответа зависит от загрузки." },
  { question: "Можно ли отменить Telegram Premium после покупки и вернуть деньги?", answer: "После того как Premium зачислен на аккаунт, отмена и возврат средств невозможны. Это общее правило Telegram (возвраты возможны лишь в редких случаях по требованию местного закона). В StarsPaymee возврат осуществляется только за технически невыполненные заказы." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>When buying Telegram Premium through a bot with a “guarantee,” you should know the seller’s specific refund conditions. This guarantee typically means the seller can refund your payment if a technical failure prevents delivery. You can protect your rights by checking the username, verifying any existing subscription, and confirming the price before paying.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#telegram-premiumni-kafolat-bilan-sotib", label: "What Does ‘Buying Telegram Premium with a Guarantee’ Mean?" },
          { href: "#tolovdan-oldin-uchta-asosiy-narsani", label: "5 Steps to Check Before Payment" },
          { href: "#buyurtma-holatini-qayerda-va-qanday", label: "Frequent Errors and Their Solutions" },
          { href: "#agar-premium-kelmasa-yoki-pul", label: "Conclusion" },
        ]}
      />
      <h2 id="telegram-premiumni-kafolat-bilan-sotib">What Does ‘Buying Telegram Premium with a Guarantee’ Mean?</h2>
      <p>The phrase “buying with a guarantee” is often used to inspire customer confidence, but its practical meaning depends on the seller’s terms. At StarsPaymee, the “guarantee” includes:</p>
      <ul>
        <li>Premium is delivered via @username only.</li>
        <li>If a paid order cannot be completed due to a technical reason, a full refund is issued via the same payment method.</li>
        <li>Delivered Premium cannot be refunded or canceled, per Telegram’s official policy.</li>
      </ul>
      <p>These terms are outlined in the <Link href="/oferta">StarsPaymee offer</Link>.</p>
      <h2 id="tolovdan-oldin-uchta-asosiy-narsani">5 Steps to Check Before Payment</h2>
      <p>Checking these points before placing your Premium order helps prevent errors and issues.</p>
      <h3>1. Enter the Username Accurately</h3>
      <p>Premium is delivered only via @username. To avoid mistakes:</p>
      <ul>
        <li>Copy the username from a Telegram contact or channel.</li>
        <li>Enter the username; it may be typed with or without the “@” symbol (e.g., “john” or “@john”).</li>
        <li>Double-check before payment.</li>
      </ul>
      <p>If the username is incorrect, Premium will be delivered to that person and cannot be retrieved.</p>
      <h3>2. Check if the Account Already Has Premium</h3>
      <p>Enter the recipient’s username in the bot. If Premium is active on that account, the bot will show «Bu akkauntda Premium allaqachon bor» and will not open an order, so no money is charged.</p>
      <h3>3. Choose the Price and Payment Method</h3>
      <p>The Premium price depends on the payment method. Only 3‑month, 6‑month, and 12‑month tariffs are available; a 1‑month tariff is not currently for sale.</p>
      <CompareTable
        headers={["Payment Method", "3‑Month Premium", "6‑Month Premium", "12‑Month Premium", "Note"]}
        rows={[
          ["QR Code or UzCard/HUMO Bank Transfer", `${som(premium(3), "en")}`, `${som(premium(6), "en")}`, `${som(premium(12), "en")}`, "Base price, no surcharge."],
          ["Click, Payme, Uzum Bank, Paynet", `${som(premium(3), "en")} + 12%`, `${som(premium(6), "en")} + 12%`, `${som(premium(12), "en")} + 12%`, "A 12% surcharge is added, rounded up to 100 UZS."],
        ]}
      />
      <p>Always check the final amount on the payment screen before confirming. If the price differs from what you expected, you can change the payment method.</p>
      <h3>4. See Your Order Status</h3>
      <p>After payment, track the order status in the “My Orders” section of <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</p>
      <p><b>Statuses and Their Meanings</b></p>
      <ul>
        <li><b>«To’lovni kuting»</b> – payment not received yet.</li>
        <li><b>«Bajarilmoqda»</b> – payment received, Premium is being sent.</li>
        <li><b>«To’lov muvaffaqiyat»</b> – order completed, Premium sent.</li>
        <li><b>«To’lov xatosi»</b> – payment or order did not go through.</li>
      </ul>
      <h3>5. What to Do If Premium Doesn’t Arrive or Money Is Withdrawn?</h3>
      <p>If Premium doesn’t arrive or money is withdrawn unexpectedly, follow these steps.</p>
      <p><b>Step 1. Check the Status</b></p>
      <ul>
        <li>If the status is still «Bajarilmoqda» 10 minutes after payment, or if it is «To’lov muvaffaqiyat» but Premium is not on the account.</li>
        <li>If «To’lov xatosi,» but the money appears withdrawn (SMS or push notification from your bank).</li>
      </ul>
      <p><b>Step 2. Do Not Pay Again</b> Do not pay again for the same order to avoid a double charge.</p>
      <p><b>Step 3. Contact Support</b> Send the following to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>:</p>
      <ul>
        <li>Order number (from “My Orders” in the bot).</li>
        <li>Payment receipt (screenshot or transaction number from your bank/Payme/Click app).</li>
        <li>Brief description of the problem.</li>
      </ul>
      <p>Operators work daily from 08:00 to 24:00 Tashkent time.</p>
      <p><b>Will the Money Be Refunded?</b> According to the offer, if the executor cannot complete a paid order due to a technical reason, the payment is fully refunded via the same payment method. The refund timeline depends on the bank or payment system; contact them or @StarsPaymeeSupport for details.</p>
      <p>Telegram itself only issues refunds for Premium in limited circumstances, such as when required by local law (<a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram Premium FAQ</a>).</p>
      <InlineCta text={"Choose a Telegram Premium plan"} product={{ kind: "premium", months: 3 }} />
      <h2 id="buyurtma-holatini-qayerda-va-qanday">Frequent Errors and Their Solutions</h2>
      <h3>“I Already Bought Premium, the New One Isn’t Adding Up”</h3>
      <p>This is normal. A new order will not be opened until the active subscription expires. Details: <Link href="/blog/tez-premium-olish">Get Premium Quickly</Link>.</p>
      <h3>“I Want to Gift It to My Friend, but I Don’t Know if They Have It”</h3>
      <p>Enter your friend’s username in the bot. If their account already has Premium, the bot will show «Bu akkauntda Premium allaqachon bor» and will not open an order, so no money is charged.</p>
      <h3>“I Can’t Choose My Preferred Payment Method”</h3>
      <p>If your chosen method is unavailable, try other available methods (<a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Telegram Premium FAQ</a>). For example, if Click doesn’t work, try QR or Payme.</p>
      <h2 id="agar-premium-kelmasa-yoki-pul">Conclusion</h2>
      <p>“Buying Telegram Premium with a guarantee” means understanding and adhering to the seller’s specific terms. Check the username, verify any existing Premium, confirm the price, and monitor the order status. If a problem arises, immediately write to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number and receipt. This is the most reliable way to protect your money and get a quick solution.</p>
      <p>You can visit <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> to purchase Premium. Be cautious when selecting the price and payment method, and always check the final amount in the bot before confirming payment.</p>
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
  { question: "If I buy Telegram Premium with a guarantee and it doesn’t arrive, will I get my money back?", answer: "According to StarsPaymee’s offer, if the order cannot be delivered for a technical reason, the money is returned in full by the same method it was paid with. To request a refund, wait 10 minutes after payment and send your order number and receipt to @StarsPaymeeSupport." },
  { question: "How long does it take for Premium to arrive after payment?", answer: "If Premium has not arrived 10 minutes after payment, write to @StarsPaymeeSupport with the order number and the receipt." },
  { question: "My money was withdrawn, but Premium didn’t arrive. Should I pay again or wait?", answer: "Do not pay again. Check the status in “My Orders.” If the status is still «Bajarilmoqda» 10 minutes after payment, or if it is «To’lov muvaffaqiyat» but Premium is not on the account, contact @StarsPaymeeSupport with your receipt." },
  { question: "If I’ve already bought Premium before, will a new order add to it?", answer: "No. If the recipient already has active Premium, the bot shows «Bu akkauntda Premium allaqachon bor» and does not open an order." },
  { question: "I want to gift Premium to my friend. How can I know if their account already has it?", answer: "Enter your friend’s username in the bot. If Premium is active on that account, the bot will show «Bu akkauntda Premium allaqachon bor» and will not open an order, so no money is charged." },
  { question: "What’s the difference between payment methods? (QR, Click, Payme, Uzum, Paynet)", answer: "QR, UzCard/HUMO card transfer and bot balance: base price. Click, Payme, Uzum Bank, Paynet: +12%, rounded to 100 so’m. Always check the final amount on the payment screen before confirming." },
  { question: "If I enter the username incorrectly, will Premium go to someone else?", answer: "Yes. Premium will be delivered to the @username you entered and cannot be retrieved. Double-check the username carefully before payment." },
  { question: "If the order status shows ’Payment Error,’ could the money still have been withdrawn?", answer: "«To’lov xatosi» means the payment or order did not go through. If the money appears withdrawn, contact @StarsPaymeeSupport with your receipt." },
  { question: "When is @StarsPaymeeSupport available, and how fast do they respond?", answer: "Operators work 08:00-24:00 Tashkent time. Response times depend on the situation; provide your order number and receipt for assistance." },
  { question: "After buying Telegram Premium, can I cancel it or get a refund?", answer: "Delivered Premium is not refunded, even if the username was wrong. A full refund is only issued for orders that were not delivered due to a technical failure." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 306,
  slug: SLUG,
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  keywords: ["telegram premium kafolat bilan","premium pul yechildi kelmadi","tg premium buyurtmani tekshirish","telegram premium qaytarish","premium kelmadi nima qilish","telegram premium narxi","telegram premium sotib olish","telegram premium bot","premium to'lovdan oldin tekshirish","купить Telegram Premium с гарантией","деньги списали премиум не пришёл","проверить заказ тг премиум"],
  howToSteps: [
    { name: "Ko‘chirib oling", text: "username’ni Telegram’dagi kontakt yoki kanaldan nusxa ko‘chiring." },
    { name: "Kiriting", text: "botda username maydoniga uni «@» belgisi bilan yoki undan foydalanmasdan kiriting (masalan, «john» yoki «@john»)." },
    { name: "Qayta o‘qing", text: "kiritganingizni boshqa qatorga yozib solishtiring." },
  ],
  locales: {
    uz: {
      title: "Telegram Premiumni kafolat bilan sotib olish",
      excerpt: "Telegram Premiumni bot orqali sotib olayotganda, to‘lovdan oldin username, Premium borligi va narxni tekshirish, kelmasa chek bilan @StarsPaymeeSupport’ga murojaat qilish kerak. ‘Kafolat’ sotuvchining texnik nosozlikda pulni qaytarish imkoniyati deganidir.",
      metaTitle: "Telegram Premiumni kafolat bilan sotib olish",
      metaDescription: "Telegram Premiumni bot orqali sotib olayotganda, to‘lovdan oldin username, Premium borligi va narxni tekshirish, kelmasa chek bilan @StarsPaymeeSupport’ga…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram Premium muddatini tanlang",
      ctaBody: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. 3, 6 yoki 12 oylik obuna uchun oluvchining @username’ini kiriting.",
      faq: faqUz,
    },
    ru: {
      title: "Telegram Premium с гарантией: что проверить перед покупкой",
      excerpt: "Купленный Telegram Premium ботом приходит за секунды, но перед оплатой стоит проверить три вещи: username, наличие Premium и цену. Если подписка не пришла или списали деньги, напишите в @StarsPaymeeSupport с номером заказа и чеком.",
      metaTitle: "Telegram Premium с гарантией: что проверить перед покупкой",
      metaDescription: "Купленный Telegram Premium ботом приходит за секунды, но перед оплатой стоит проверить три вещи: username, наличие Premium и цену.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выберите срок Telegram Premium",
      ctaBody: "В StarsPaymee подписка на 1 месяц пока недоступна. Для подписки на 3, 6 или 12 месяцев укажите @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "Buying Telegram Premium with a guarantee: what to check",
      excerpt: "The guarantee is the seller’s ability to refund your payment in case of a technical failure. You protect yourself by checking the username, verifying any existing subscription, and confirming the price before paying. If Premium doesn’t arrive, contact @StarsPaymeeSupport with your receipt.",
      metaTitle: "Buying Telegram Premium with a guarantee: what to check",
      metaDescription: "The guarantee is the seller’s ability to refund your payment in case of a technical failure. You protect yourself by checking the username, verifying any…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Choose a Telegram Premium plan",
      ctaBody: "The one-month plan is currently unavailable at StarsPaymee. Enter the recipient’s @username to buy Premium for 3, 6 or 12 months.",
      faq: faqEn,
    },
  },
};
