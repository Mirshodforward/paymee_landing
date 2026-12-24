import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "esim-nima-qanday-ishlaydi";

/**
 * eSIM nima, telefoningizga mosmi va qanday o‘rnatiladi?
 *
 * Qo‘lda qayta yozilgan (2026-12-24): moslik tekshiruvi va Android qadamlari qo‘shildi.
 * Niyat: eSIM haqida endi eshitgan odam u nima ekanini, telefoni qabul qilishini va qanday o‘rnatishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   https://support.apple.com/en-us/118669 (ruscha nomlar: ru-ru/118669 va ru-ru/109316)
 *   https://support.apple.com/en-us/118227
 *   https://www.samsung.com/uz_uz/support/mobile-devices/galaxy-esim-and-supported-network-carriers/
 *   https://support.google.com/pixelphone/answer/9449293
 *   https://personal.nedbank.co.za/nedbank-connect/esim-compatibility.html
 *   Do‘kondagi tugma nomlari va maslahatlar: web.starstg.uz (jonli matnlar, uch tilda)
 */

const APPLE_SETUP = "https://support.apple.com/en-us/118669";
/** iPhone’dagi ruscha tugma nomlari shu sahifadan olingan. */
const APPLE_SETUP_RU = "https://support.apple.com/ru-ru/118669";
const APPLE_TRAVEL = "https://support.apple.com/en-us/118227";
const SAMSUNG_UZ = "https://www.samsung.com/uz_uz/support/mobile-devices/galaxy-esim-and-supported-network-carriers/";
const PIXEL = "https://support.google.com/pixelphone/answer/9449293";
const EID_CHECK = "https://personal.nedbank.co.za/nedbank-connect/esim-compatibility.html";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "*#06# tering", text: "Qo‘ng‘iroq oynasida shu kodni yozing. Chiqqan ro‘yxatda EID bo‘lsa, telefonda eSIM bor." },
  { name: "Wi-Fi’ga ulaning", text: "eSIM ma’lumoti internetdan yuklanadi. Safarga olayotgan bo‘lsangiz, uni uyda o‘rnating." },
  { name: "QR-kodni skanerlang", text: "iPhone’da kamerani, Samsung’da SIM-karta menejeridagi «QR kodni skanerlash»ni oching." },
  { name: "Liniyani yoqing", text: "Telefon sozlamalarida yangi liniya paydo bo‘ladi. Mobil internet uchun aynan shu liniyani tanlang." },
];

function UzAnswer() {
  return <p><b>eSIM — telefon ichiga o‘rnatilgan raqamli SIM-karta.</b> Plastik karta solmaysiz: QR-kodni skanerlaysiz yoki havolani bosasiz, yangi liniya telefonning o‘zida paydo bo‘ladi. Telefoningiz mosligini bilish uchun qo‘ng‘iroq oynasida <b>*#06#</b> tering. Ekranda EID raqami chiqsa, telefon eSIM’ni qo‘llaydi. U operatorga bog‘lanmagan bo‘lishi ham kerak.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#farqi", label: "eSIM oddiy SIM-kartadan nimasi bilan farq qiladi?" },
          { href: "#moslik", label: "Telefoningiz eSIM’ni qabul qiladimi? 3 ta tekshiruv" },
          { href: "#iphone", label: "iPhone’ga o‘rnatish" },
          { href: "#android", label: "Samsung va Pixel’ga o‘rnatish" },
          { href: "#xorijda", label: "Xorijda internetni qanday yoqaman?" },
          { href: "#ishlamasa", label: "O‘rnatdim, internet ishlamayapti" },
          { href: "#qayerdan", label: "eSIM’ni qayerdan olsa bo‘ladi?" },
        ]}
      />
      <h2 id="farqi">eSIM oddiy SIM-kartadan nimasi bilan farq qiladi?</h2>
      <CompareTable
        headers={["Farqi", "Oddiy SIM-karta", "eSIM"]}
        rows={[
          ["Qanday olinadi", "Plastik karta qo‘lga beriladi", "QR-kod yoki havola keladi"],
          ["Telefonda", "Maxsus joyga solinadi", "Telefonning ichida, chiqarib bo‘lmaydi"],
          ["Telefon yo‘qolsa", "Topgan odam kartani olib tashlay oladi", "Olib tashlay olmaydi"],
          ["Ikkinchi raqam", "Yana bitta karta joyi kerak", "Oddiy SIM bilan birga ishlaydi"],
          ["Boshqa telefonga", "Kartani olib, o‘sha yerga solasiz", "Qaytadan o‘rnatish kerak, safar paketida bu ishlamasligi mumkin"],
        ]}
      />
      <p>eSIM’ning o‘zi internet bermaydi. U SIM-kartaning raqamli shakli, xolos: unda operatoringiz tarifi yoki safar uchun olingan paket ishlaydi.</p>

      <h2 id="moslik">Telefoningiz eSIM’ni qabul qiladimi? 3 ta tekshiruv</h2>
      <Steps>
        <Step title={"EID bormi?"}>Qo‘ng‘iroq oynasida *#06# tering. IMEI yonida EID ham chiqsa, telefon <a href={EID_CHECK} target="_blank" rel="noopener noreferrer">eSIM’ga mos</a>. EID yo‘q bo‘lsa, paket olmang.</Step>
        <Step title={"Model ro‘yxatdami?"}>iPhone XS, XR va undan yangilari, Samsung Galaxy S20 va undan yangi S seriyasi (FE modellaridan faqat S23 FE va undan yangilari), Z Fold va Z Flip modellari, Pixel 3a va undan yangilari mos keladi.</Step>
        <Step title={"Telefon operatorga bog‘lanmaganmi?"}>iPhone’da Settings → General → About (Настройки → Основные → Об этом устройстве) oynasini oching. «Carrier Lock» («Блокировка оператором») yonida «No SIM Restrictions» («SIM без ограничений») yozilgan bo‘lsa, istalgan eSIM’ni o‘rnatsa bo‘ladi. Android’da boshqa operatorning oddiy SIM-kartasini solib ko‘ring: tarmoq chiqsa, telefon bog‘lanmagan.</Step>
      </Steps>
      <Notice label={"Chetdan olingan telefonlar"}>Bir xil modelning hammasida ham eSIM bo‘lavermaydi. <a href={SAMSUNG_UZ} target="_blank" rel="noopener noreferrer">Samsung</a> yozishicha, bu telefon qaysi davlat uchun chiqarilganiga bog‘liq. Xitoy uchun chiqarilgan iPhone’larning esa faqat <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">bir nechta yangi modeli</a> eSIM’ni qabul qiladi. Shuning uchun model nomiga emas, *#06# natijasiga ishoning.</Notice>

      <h2 id="iphone">iPhone’ga o‘rnatish</h2>
      <p>Avval Wi-Fi’ga ulaning. Keyin vaziyatingizga qarab bittasini tanlang:</p>
      <ul>
        <li><b>QR-kod boshqa ekranda.</b> Kamerani kodga qarating va chiqqan xabarni bosing. Keyin «Continue» («Продолжить») va «Add Cellular Plan» («Добавить сотовый тариф»).</li>
        <li><b>QR-kod shu iPhone’ning o‘zida.</b> iOS 17.4 va undan yangi versiyada kod rasmini bosib turing va «Add eSIM» («Добавить eSIM») tugmasini tanlang.</li>
        <li><b>QR o‘qilmayapti.</b> Settings → Cellular → Add eSIM (Настройки → Сотовая связь → Добавить eSIM) yo‘lidan boring, pastdagi «Enter Details Manually» («Ввести данные вручную») tugmasini bosing. SM-DP+ manzili va aktivatsiya kodini ko‘chirib yozasiz.</li>
      </ul>
      <p>Bu tartib <a href={APPLE_SETUP} target="_blank" rel="noopener noreferrer">Apple qo‘llanmasidan</a> olingan.</p>
      <InlineCta text={"Safar uchun eSIM paketlarini do‘konda ko‘ring"} />

      <h2 id="android">Samsung va Pixel’ga o‘rnatish</h2>
      <h3>Samsung Galaxy</h3>
      <Steps>
        <Step title={"SIM-karta menejerini oching"}>Sozlamalar → Ulanishlar → SIM-karta menejeri.</Step>
        <Step title={"«eSIM qo‘shish»ni bosing"}>Keyin «QR kodni skanerlash»ni tanlang va kamerani kodga qarating.</Step>
        <Step title={"Kod o‘qilmasa, qo‘lda yozing"}>O‘sha skaner oynasida «Faollashtirish kodini kiritish» tugmasi bor.</Step>
      </Steps>
      <h3>Google Pixel</h3>
      <p>Settings → Network & internet → SIMs → Add SIM → <a href={PIXEL} target="_blank" rel="noopener noreferrer">Set up an eSIM</a>. Android 11 yoki undan yangi versiya kerak.</p>
      <p>Boshqa Android telefonlarda bo‘lim nomi boshqacha bo‘lishi mumkin. Sozlamalardagi qidiruvga «eSIM» deb yozing. Hech narsa chiqmasa, telefon uni qo‘llamaydi.</p>

      <h2 id="xorijda">Xorijda internetni qanday yoqaman?</h2>
      <ol>
        <li>eSIM’ni safardan oldin, uydagi Wi-Fi bilan o‘rnatib oling.</li>
        <li>Manzilga yetgach, SIM sozlamalarida yangi liniyani yoqing.</li>
        <li>Mobil internet uchun shu liniyani tanlang va aynan unda roumingni yoqing.</li>
        <li>O‘zbekiston SIM-kartangizda roumingni o‘chirib qo‘ying. Aks holda O‘zbekistondagi operatoringiz ham pul yechishi mumkin.</li>
      </ol>
      <p>Safar tugaguncha eSIM’ni telefondan o‘chirmang. Uni ikkinchi marta o‘rnatib bo‘lmasligi mumkin.</p>

      <h2 id="ishlamasa">O‘rnatdim, internet ishlamayapti</h2>
      <CompareTable
        headers={["Nima bo‘lyapti", "Nima qilasiz"]}
        rows={[
          ["Yangi liniya ko‘rinmayapti", "O‘rnatish oxiriga yetmagan. Wi-Fi’ni tekshirib, buyurtmadagi QR yoki havolani qayta oching"],
          ["Liniya bor, internet yo‘q", "Mobil internet uchun aynan eSIM tanlanganini va unda rouming yoniqligini ko‘ring"],
          ["Kamera kodni o‘qimayapti", "Kodni boshqa ekranda oching yoki kodni qo‘lda yozing"],
          ["Internet birdan sekinlashdi", "Paket shartida tezlik necha GB’dan keyin pasayishi yozilgan bo‘ladi"],
          ["Hammasi to‘g‘ri, baribir ishlamayapti", "Telefonni o‘chirib yoqing, keyin yordamga yozing"],
        ]}
      />
      <p>StarsPaymee’dan olgan bo‘lsangiz, <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami va qaysi davlatda ekaningizni yuboring. Aktivatsiya kodini hech kimga bermang.</p>

      <h2 id="qayerdan">eSIM’ni qayerdan olsa bo‘ladi?</h2>
      <ul>
        <li><b>O‘zbekistonda doimiy raqam uchun</b> operatorga murojaat qiling. Samsung ro‘yxatida Beeline, Ucell, UMS, UzMobile va OQ bor.</li>
        <li><b>Safarda internet uchun</b> StarsPaymee do‘konidagi «eSIM» bo‘limini oching. U yerda 200 dan ortiq davlat bor, har bir paketda GB, kunlar va so‘mdagi narx yozilgan.</li>
        <li><b>Xorijiy telefon raqami uchun</b> paketda «qo‘ng‘iroq + SMS» belgisi bo‘lishi shart. Buni <Link href="/blog/xorijiy-raqam-sotib-olish-esim">xorijiy raqam haqidagi maqolada</Link> tushuntirganmiz.</li>
      </ul>
      <p>Do‘konda to‘laganingizdan keyin eSIM odatda bir necha soniyada tayyor bo‘ladi. Uni uch xil usulda o‘rnatsa bo‘ladi: «Shu telefon», «QR-kod» yoki «Qo‘lda». Qolgan internetni «Mening eSIM’larim» bo‘limida ko‘rasiz.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: APPLE_SETUP, label: "Apple: iPhone’da eSIM’ni sozlash" },
          { href: APPLE_TRAVEL, label: "Apple: safarda eSIM’dan foydalanish" },
          { href: SAMSUNG_UZ, label: "Samsung O‘zbekiston: Galaxy eSIM va operatorlar" },
          { href: PIXEL, label: "Google: Pixel’da ikkita SIM va eSIM" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "eSIM uchun internet kerakmi?", answer: "Faqat o‘rnatayotganda: telefon ma’lumotni Wi-Fi orqali yuklab oladi. Keyin Wi-Fi shart emas, mobil internetni eSIM’dagi tarif yoki paket beradi." },
  { question: "Oddiy SIM-kartam ham ishlayveradimi?", answer: "Ha. iPhone’da ham, Pixel’da ham oddiy SIM va eSIM birga ishlaydi. Qo‘ng‘iroq va internet uchun qaysi biri ishlashini sozlamalarda o‘zingiz tanlaysiz." },
  { question: "EID nima?", answer: "EID — telefondagi eSIM’ning takrorlanmas raqami. *#06# terganda yoki telefon haqidagi ma’lumotlarda ko‘rinadi. U bo‘lmasa, telefonda eSIM yo‘q." },
  { question: "QR-kod o‘z telefonimda. Uni qanday skanerlayman?", answer: "Do‘konda «Shu telefon» usulini tanlang, telefon eSIM qo‘shish oynasini o‘zi ochadi. iOS 17.4 va undan yangi iPhone’da kod rasmini bosib turish ham yetadi." },
  { question: "eSIM bilan telefon raqami ham beriladimi?", answer: "Har doim emas. Safar paketlarining ko‘pi faqat internet beradi. «Qo‘ng‘iroq + SMS» belgisi bo‘lsa, raqam ham bor." },
  { question: "eSIM’ni O‘zbekistonda o‘rnatib, chet elda yoqsam bo‘ladimi?", answer: "Ha, eng qulayi shu. Uyda Wi-Fi bilan o‘rnating, liniyani manzilga yetgach yoqing. Paket muddati qachondan sanalishini olishdan oldin @StarsPaymeeSupport’dan so‘rang." },
  { question: "eSIM’ni boshqa telefonga o‘tkazsa bo‘ladimi?", answer: "Safar paketini qayta o‘rnatib bo‘lmasligi mumkin, shuning uchun uni darrov kerakli telefonga o‘rnating. Doimiy raqamni ko‘chirish shartini operatoringizdan so‘rang." },
  { question: "Ikkita eSIM bir vaqtda ishlaydimi?", answer: "Yangi modellarda ha. Apple buni mos iPhone’lar uchun, Google esa Pixel 7 va undan yangilari uchun aytadi. Operatoringiz ham bunga ruxsat berishi kerak." },
  { question: "StarsPaymee’dagi virtual raqam ham eSIM’mi?", answer: "Yo‘q. Virtual raqam tayyor Telegram akkauntidir. U rasmiy Telegram ilovasida ishlamaydi, mobil internet ham, qo‘ng‘iroq ham bermaydi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Наберите *#06#", text: "Введите этот код в окне набора номера. Если в списке есть EID, телефон поддерживает eSIM." },
  { name: "Подключитесь к Wi-Fi", text: "Данные eSIM загружаются через интернет. Если берёте её в поездку, установите дома." },
  { name: "Отсканируйте QR-код", text: "На iPhone откройте камеру, на Samsung — «Сканировать QR-код» в диспетчере SIM-карт." },
  { name: "Включите линию", text: "В настройках телефона появится новая линия. Для мобильного интернета выберите именно её." },
];

function RuAnswer() {
  return <p><b>eSIM — это цифровая SIM-карта, встроенная в телефон.</b> Пластиковую карту вставлять не нужно: вы сканируете QR-код или нажимаете ссылку, и новая линия появляется прямо в телефоне. Чтобы узнать, подходит ли ваш телефон, наберите <b>*#06#</b>. Если на экране есть номер EID, телефон поддерживает eSIM. Кроме того, он не должен быть привязан к оператору.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#farqi", label: "Чем eSIM отличается от обычной SIM-карты" },
          { href: "#moslik", label: "Подойдёт ли ваш телефон: 3 проверки" },
          { href: "#iphone", label: "Установка на iPhone" },
          { href: "#android", label: "Установка на Samsung и Pixel" },
          { href: "#xorijda", label: "Как включить интернет за границей" },
          { href: "#ishlamasa", label: "eSIM установлена, а интернета нет" },
          { href: "#qayerdan", label: "Где взять eSIM" },
        ]}
      />
      <h2 id="farqi">Чем eSIM отличается от обычной SIM-карты</h2>
      <CompareTable
        headers={["Отличие", "Обычная SIM-карта", "eSIM"]}
        rows={[
          ["Как получить", "Пластиковую карту дают в руки", "Приходит QR-код или ссылка"],
          ["В телефоне", "Вставляется в лоток", "Встроена, вынуть нельзя"],
          ["Если телефон потерян", "Нашедший может вынуть карту", "Вынуть не получится"],
          ["Второй номер", "Нужен ещё один лоток", "Работает вместе с обычной SIM"],
          ["На другой телефон", "Переставляете карту", "Нужно устанавливать заново, с пакетом для поездки это может не получиться"],
        ]}
      />
      <p>Сама eSIM интернета не даёт. Это лишь цифровая форма SIM-карты: на ней работает тариф вашего оператора или пакет, купленный для поездки.</p>

      <h2 id="moslik">Подойдёт ли ваш телефон: 3 проверки</h2>
      <Steps>
        <Step title={"Есть ли EID?"}>Наберите *#06#. Если рядом с IMEI показан EID, телефон <a href={EID_CHECK} target="_blank" rel="noopener noreferrer">поддерживает eSIM</a>. Если EID нет, пакет не покупайте.</Step>
        <Step title={"Есть ли модель в списке?"}>Подходят iPhone XS, XR и новее, Samsung Galaxy S20 и более новые модели серии S (среди FE только S23 FE и новее), Z Fold и Z Flip, Pixel 3a и новее.</Step>
        <Step title={"Не привязан ли телефон к оператору?"}>На iPhone откройте Настройки → Основные → Об этом устройстве. Если рядом с «Блокировка оператором» написано «SIM без ограничений», подойдёт любая eSIM. На Android вставьте обычную SIM-карту другого оператора: если сеть появилась, телефон не привязан.</Step>
      </Steps>
      <Notice label={"Телефоны, привезённые из-за границы"}>Не у каждого экземпляра одной модели есть eSIM. <a href={SAMSUNG_UZ} target="_blank" rel="noopener noreferrer">Samsung</a> предупреждает, что это зависит от страны, для которой выпущен телефон. Из iPhone, выпущенных для материкового Китая, eSIM поддерживают лишь <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">несколько новых моделей</a>. Поэтому верьте не названию модели, а результату *#06#.</Notice>

      <h2 id="iphone">Установка на iPhone</h2>
      <p>Сначала подключитесь к Wi-Fi. Затем выберите свой случай:</p>
      <ul>
        <li><b>QR-код на другом экране.</b> Наведите камеру на код и нажмите на уведомление. Дальше «Продолжить» и «Добавить сотовый тариф».</li>
        <li><b>QR-код на этом же iPhone.</b> В iOS 17.4 и новее нажмите на картинку с кодом, удерживайте её и выберите «Добавить eSIM».</li>
        <li><b>QR не читается.</b> Откройте Настройки → Сотовая связь → Добавить eSIM и внизу нажмите «Ввести данные вручную». Перепишите адрес SM-DP+ и код активации.</li>
      </ul>
      <p>Порядок взят из <a href={APPLE_SETUP_RU} target="_blank" rel="noopener noreferrer">инструкции Apple</a>.</p>
      <InlineCta text={"Посмотрите пакеты eSIM для поездок"} />

      <h2 id="android">Установка на Samsung и Pixel</h2>
      <h3>Samsung Galaxy</h3>
      <Steps>
        <Step title={"Откройте диспетчер SIM-карт"}>Настройки → Подключения → Диспетчер SIM-карт.</Step>
        <Step title={"Нажмите «Добавить eSIM»"}>Затем выберите сканирование QR-кода и наведите камеру.</Step>
        <Step title={"Не читается — введите вручную"}>В том же окне сканера есть кнопка для ввода кода активации.</Step>
      </Steps>
      <h3>Google Pixel</h3>
      <p>Settings → Network & internet → SIMs → Add SIM → <a href={PIXEL} target="_blank" rel="noopener noreferrer">Set up an eSIM</a>. Нужен Android 11 или новее.</p>
      <p>На других Android раздел может называться иначе. Введите «eSIM» в поиске по настройкам. Если ничего не нашлось, телефон её не поддерживает.</p>

      <h2 id="xorijda">Как включить интернет за границей</h2>
      <ol>
        <li>Установите eSIM до поездки, дома по Wi-Fi.</li>
        <li>По прибытии включите новую линию в настройках SIM.</li>
        <li>Выберите её для мобильного интернета и включите роуминг именно для неё.</li>
        <li>На узбекской SIM-карте роуминг выключите. Иначе счёт может прийти и от домашнего оператора.</li>
      </ol>
      <p>Не удаляйте eSIM до конца поездки. Установить её второй раз, возможно, не получится.</p>

      <h2 id="ishlamasa">eSIM установлена, а интернета нет</h2>
      <CompareTable
        headers={["Что происходит", "Что сделать"]}
        rows={[
          ["Новой линии не видно", "Установка не завершилась. Проверьте Wi-Fi и снова откройте QR-код или ссылку из заказа"],
          ["Линия есть, интернета нет", "Проверьте, что для мобильного интернета выбрана eSIM и для неё включён роуминг"],
          ["Камера не читает код", "Откройте код на другом экране или введите его вручную"],
          ["Интернет резко замедлился", "В условиях пакета указано, после скольких ГБ падает скорость"],
          ["Всё верно, но не работает", "Перезагрузите телефон, затем напишите в поддержку"],
        ]}
      />
      <p>Если вы покупали в StarsPaymee, отправьте в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа и страну, где находитесь. Код активации никому не передавайте.</p>

      <h2 id="qayerdan">Где взять eSIM</h2>
      <ul>
        <li><b>Постоянный номер в Узбекистане</b> оформляет оператор. В списке Samsung есть Beeline, Ucell, UMS, UzMobile и OQ.</li>
        <li><b>Интернет в поездке</b> можно купить в разделе «eSIM» магазина StarsPaymee. Там больше 200 стран, в каждом пакете указаны гигабайты, срок и цена в сумах.</li>
        <li><b>Иностранный номер</b> даёт только пакет с пометкой «звонки + SMS». Подробнее в статье <Link href="/blog/xorijiy-raqam-sotib-olish-esim">об иностранном номере</Link>.</li>
      </ul>
      <p>После оплаты в магазине eSIM обычно готова через несколько секунд. Установить её можно тремя способами: «Этот телефон», «QR-код» или «Вручную». Остаток интернета виден в разделе «Мои eSIM».</p>
      <Sources
        label={"Источники"}
        items={[
          { href: APPLE_SETUP_RU, label: "Apple: настройка eSIM на iPhone" },
          { href: APPLE_TRAVEL, label: "Apple: eSIM в поездках" },
          { href: SAMSUNG_UZ, label: "Samsung Узбекистан: eSIM на Galaxy и операторы" },
          { href: PIXEL, label: "Google: две SIM-карты и eSIM на Pixel" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Нужен ли интернет для eSIM?", answer: "Только при установке: телефон загружает данные по Wi-Fi. Дальше Wi-Fi не нужен: мобильный интернет даёт тариф или пакет, который работает на eSIM." },
  { question: "Обычная SIM-карта продолжит работать?", answer: "Да. И на iPhone, и на Pixel обычная SIM и eSIM работают вместе. Для звонков и интернета линию вы выбираете в настройках сами." },
  { question: "Что такое EID?", answer: "Это уникальный номер eSIM в вашем телефоне. Его видно после набора *#06# или в сведениях о телефоне. Если его нет, eSIM в телефоне нет." },
  { question: "QR-код открыт на моём телефоне. Как его отсканировать?", answer: "Выберите в магазине способ «Этот телефон»: окно добавления eSIM откроется само. На iPhone с iOS 17.4 и новее достаточно нажать на картинку с кодом и удерживать её." },
  { question: "Дают ли с eSIM номер телефона?", answer: "Не всегда. Большинство пакетов для поездок дают только интернет. Если есть пометка «звонки + SMS», номер тоже есть." },
  { question: "Можно установить eSIM в Узбекистане, а включить за границей?", answer: "Да, так удобнее всего. Установите её дома по Wi-Fi, а линию включите по прибытии. С какого момента считается срок пакета, до покупки спросите в @StarsPaymeeSupport." },
  { question: "Можно ли перенести eSIM на другой телефон?", answer: "Пакет для поездки, возможно, не удастся установить повторно, поэтому сразу ставьте его на нужный телефон. Условия переноса постоянного номера узнайте у оператора." },
  { question: "Работают ли две eSIM одновременно?", answer: "На новых моделях да. Apple пишет это о подходящих iPhone, Google — о Pixel 7 и новее. Оператор тоже должен это поддерживать." },
  { question: "Виртуальный номер в StarsPaymee — это eSIM?", answer: "Нет. Виртуальный номер — это готовый аккаунт Telegram. В официальном приложении Telegram он не работает и не даёт ни мобильного интернета, ни звонков." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Dial *#06#", text: "Type this code on the phone keypad. If the list includes an EID, your phone has an eSIM." },
  { name: "Connect to Wi-Fi", text: "eSIM data is downloaded over the internet. If it is for a trip, install it at home." },
  { name: "Scan the QR code", text: "On an iPhone open the camera. On a Samsung open the QR scanner in SIM manager." },
  { name: "Turn the line on", text: "A new line appears in your phone settings. Choose that line for mobile data." },
];

function EnAnswer() {
  return <p><b>An eSIM is a digital SIM card built into your phone.</b> There is no plastic card to insert: you scan a QR code or tap a link, and a new line appears on the phone itself. To see whether your phone supports it, dial <b>*#06#</b>. If an EID number shows up, the phone supports eSIM. It must also not be locked to one carrier.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#farqi", label: "How is an eSIM different from a regular SIM?" },
          { href: "#moslik", label: "Will your phone accept an eSIM? 3 checks" },
          { href: "#iphone", label: "Installing on an iPhone" },
          { href: "#android", label: "Installing on Samsung and Pixel" },
          { href: "#xorijda", label: "Turning on data abroad" },
          { href: "#ishlamasa", label: "It is installed, but there is no internet" },
          { href: "#qayerdan", label: "Where can you get an eSIM?" },
        ]}
      />
      <h2 id="farqi">How is an eSIM different from a regular SIM?</h2>
      <CompareTable
        headers={["Difference", "Regular SIM card", "eSIM"]}
        rows={[
          ["How you get it", "You are handed a plastic card", "You receive a QR code or a link"],
          ["In the phone", "Goes into a tray", "Built in, cannot be taken out"],
          ["If the phone is lost", "Whoever finds it can remove the card", "It cannot be removed"],
          ["A second number", "Needs another tray", "Works alongside a regular SIM"],
          ["Moving to another phone", "You move the card", "It has to be installed again, which may not work for a travel package"],
        ]}
      />
      <p>An eSIM does not provide internet by itself. It is only the digital form of a SIM card, and your carrier’s plan or a travel package runs on it.</p>

      <h2 id="moslik">Will your phone accept an eSIM? 3 checks</h2>
      <Steps>
        <Step title={"Is there an EID?"}>Dial *#06#. If an EID is listed next to the IMEI, the phone <a href={EID_CHECK} target="_blank" rel="noopener noreferrer">supports eSIM</a>. If there is no EID, do not buy a package.</Step>
        <Step title={"Is your model on the list?"}>iPhone XS, XR and newer, Samsung Galaxy S20 and newer S models (of the FE phones, only S23 FE and newer), Z Fold and Z Flip, and Pixel 3a and newer all qualify.</Step>
        <Step title={"Is the phone free of a carrier lock?"}>On an iPhone, open Settings → General → About. If “Carrier Lock” says “No SIM Restrictions”, any eSIM will do. On Android, insert a regular SIM from another carrier: if it finds a network, the phone is not locked.</Step>
      </Steps>
      <Notice label={"Phones bought abroad"}>Two phones of the same model may differ. <a href={SAMSUNG_UZ} target="_blank" rel="noopener noreferrer">Samsung</a> warns that eSIM support depends on the country the phone was made for. Among iPhones made for mainland China, only <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">a few recent models</a> support eSIM. So trust the *#06# result, not the model name.</Notice>

      <h2 id="iphone">Installing on an iPhone</h2>
      <p>Connect to Wi-Fi first. Then pick the case that fits you:</p>
      <ul>
        <li><b>The QR code is on another screen.</b> Point the camera at it and tap the notification. Then tap “Continue” and “Add Cellular Plan”.</li>
        <li><b>The QR code is on this iPhone.</b> On iOS 17.4 or later, touch and hold the picture of the code and choose “Add eSIM”.</li>
        <li><b>The code will not scan.</b> Go to Settings → Cellular → Add eSIM and tap “Enter Details Manually” at the bottom. Copy in the SM-DP+ address and the activation code.</li>
      </ul>
      <p>These steps come from <a href={APPLE_SETUP} target="_blank" rel="noopener noreferrer">Apple’s guide</a>.</p>
      <InlineCta text={"See travel eSIM packages in the store"} />

      <h2 id="android">Installing on Samsung and Pixel</h2>
      <h3>Samsung Galaxy</h3>
      <Steps>
        <Step title={"Open SIM manager"}>Settings → Connections → SIM manager.</Step>
        <Step title={"Tap “Add eSIM”"}>Then choose to scan a QR code and point the camera at it.</Step>
        <Step title={"If it will not scan, type it in"}>The same scanner screen has an “Enter activation code” button.</Step>
      </Steps>
      <h3>Google Pixel</h3>
      <p>Settings → Network & internet → SIMs → Add SIM → <a href={PIXEL} target="_blank" rel="noopener noreferrer">Set up an eSIM</a>. You need Android 11 or later.</p>
      <p>On other Android phones the section may have a different name. Type “eSIM” into the settings search. If nothing comes up, the phone does not support it.</p>

      <h2 id="xorijda">Turning on data abroad</h2>
      <ol>
        <li>Install the eSIM before you leave, at home on Wi-Fi.</li>
        <li>When you arrive, turn the new line on in your SIM settings.</li>
        <li>Choose it for mobile data and turn roaming on for that line only.</li>
        <li>Turn roaming off on your Uzbek SIM. Otherwise your home carrier may charge you too.</li>
      </ol>
      <p>Do not delete the eSIM until the trip is over. You may not be able to install it a second time.</p>

      <h2 id="ishlamasa">It is installed, but there is no internet</h2>
      <CompareTable
        headers={["What you see", "What to do"]}
        rows={[
          ["No new line", "The installation did not finish. Check Wi-Fi and open the QR code or link from your order again"],
          ["The line is there, no internet", "Check that the eSIM is selected for mobile data and that roaming is on for it"],
          ["The camera will not read the code", "Open the code on another screen or type it in"],
          ["The internet suddenly slowed down", "The package terms say after how many GB the speed drops"],
          ["Everything looks right, still nothing", "Restart the phone, then write to support"],
        ]}
      />
      <p>If you bought it from StarsPaymee, send <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> your order number and the country you are in. Never share the activation code.</p>

      <h2 id="qayerdan">Where can you get an eSIM?</h2>
      <ul>
        <li><b>For a permanent number in Uzbekistan,</b> go to a carrier. Samsung’s list includes Beeline, Ucell, UMS, UzMobile and OQ.</li>
        <li><b>For internet on a trip,</b> open the “eSIM” section of the StarsPaymee store. It covers more than 200 countries, and each package shows its gigabytes, number of days and price in so‘m.</li>
        <li><b>For a foreign phone number,</b> the package must be marked “calls + SMS”. We explain this in our article on <Link href="/blog/xorijiy-raqam-sotib-olish-esim">getting a foreign number</Link>.</li>
      </ul>
      <p>After you pay in the store, the eSIM is usually ready within seconds. You can install it in three ways: “This phone”, “QR code” or “Manual”. The data you have left is shown under “My eSIMs”.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: APPLE_SETUP, label: "Apple: set up eSIM on iPhone" },
          { href: APPLE_TRAVEL, label: "Apple: use eSIM while traveling" },
          { href: SAMSUNG_UZ, label: "Samsung Uzbekistan: Galaxy eSIM and carriers" },
          { href: PIXEL, label: "Google: dual SIMs and eSIM on Pixel" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Does an eSIM need internet?", answer: "Only while you install it: the phone downloads the data over Wi-Fi. After that, mobile data comes from the plan or package on the eSIM." },
  { question: "Will my regular SIM card keep working?", answer: "Yes. A regular SIM and an eSIM work together on both iPhone and Pixel. You choose in settings which line handles calls and data." },
  { question: "What is an EID?", answer: "It is the unique number of the eSIM inside your phone. You can see it by dialing *#06# or in the phone details. No EID means no eSIM." },
  { question: "The QR code is on my own phone. How do I scan it?", answer: "Choose “This phone” in the store and the Add eSIM screen opens by itself. On an iPhone with iOS 17.4 or later you can also touch and hold the picture of the code." },
  { question: "Does an eSIM come with a phone number?", answer: "Not always. Most travel packages provide data only. If a package is marked “calls + SMS”, it includes a number." },
  { question: "Can I install the eSIM at home and turn it on abroad?", answer: "Yes, that is the easiest way. Install it on Wi-Fi at home and turn the line on when you arrive. Before you buy, ask @StarsPaymeeSupport when the package period starts." },
  { question: "Can I move an eSIM to another phone?", answer: "You may not be able to install a travel package twice, so put it on the right phone from the start. For a permanent number, ask your carrier about its transfer rules." },
  { question: "Can two eSIMs work at the same time?", answer: "On newer models, yes. Apple says so for supported iPhones and Google for Pixel 7 and later. Your carrier has to allow it as well." },
  { question: "Is the StarsPaymee virtual number an eSIM?", answer: "No. A virtual number is a ready-made Telegram account. It does not work in the official Telegram app and gives you no mobile internet or calls." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 285,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Samolyot illyuminatoridan ko‘ringan aeroport",
      ru: "Вид на аэропорт из иллюминатора самолёта",
      en: "An airport seen through a plane window",
    },
    credit: { label: "Adrien Olichon / Burst", href: "https://www.shopify.com/stock-photos/photos/airport-through-plane-window" },
  },
  category: "Telegram",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-24",
  keywords: ["esim nima","esim qanday ishlaydi","esim qanday o‘rnatiladi","telefonim esim qo‘llaydimi","esim samsung ornatish","iphone esim ornatish","esim qo‘llaydigan telefonlar","elektron sim karta","xorijda esim internet","что такое esim","как установить esim на samsung","поддерживает ли телефон esim","what is esim","esim android setup"],
  locales: {
    uz: {
      title: "eSIM nima, telefoningizga mosmi va qanday o‘rnatiladi?",
      excerpt: "eSIM telefon ichidagi raqamli SIM-karta. Mosligini *#06# bilan tekshirish, iPhone, Samsung va Pixel’ga o‘rnatish, xorijda internetni yoqish va ishlamasa nima qilish.",
      metaTitle: { absolute: "eSIM nima va qanday ishlaydi? iPhone, Samsung, Pixel" },
      metaDescription: "eSIM telefon ichidagi raqamli SIM-karta. Mosligini *#06# bilan tekshiring, iPhone yoki Samsung’ga QR-kod orqali o‘rnating va xorijda internetni yoqing.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Safar uchun eSIM oling",
      ctaBody: "StarsPaymee do‘konida 200 dan ortiq davlat bor. Paketni so‘mda olasiz, eSIM odatda bir necha soniyada tayyor bo‘ladi.",
      faq: faqUz,
    },
    ru: {
      title: "Что такое eSIM, подойдёт ли она вашему телефону и как её установить",
      excerpt: "eSIM — цифровая SIM-карта внутри телефона. Как проверить поддержку через *#06#, установить на iPhone, Samsung и Pixel, включить интернет за границей и что делать, если он не работает.",
      metaTitle: { absolute: "Что такое eSIM и как она работает: iPhone и Samsung" },
      metaDescription: "eSIM — цифровая SIM-карта внутри телефона. Проверьте поддержку через *#06#, установите её по QR-коду на iPhone или Samsung и включите интернет за границей.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Возьмите eSIM в поездку",
      ctaBody: "В магазине StarsPaymee больше 200 стран. Пакет оплачивается в сумах, eSIM обычно готова через несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "What Is an eSIM, Will It Work on Your Phone and How to Install It",
      excerpt: "An eSIM is a digital SIM card inside your phone. How to check support with *#06#, install it on iPhone, Samsung and Pixel, turn on data abroad and fix it when it does not work.",
      metaTitle: { absolute: "What Is an eSIM and How Does It Work? iPhone, Samsung" },
      metaDescription: "An eSIM is a digital SIM card inside your phone. Check support with *#06#, install it by QR code on an iPhone or Samsung, and turn on mobile data abroad.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Get an eSIM for your trip",
      ctaBody: "The StarsPaymee store covers more than 200 countries. Pay in so‘m, and the eSIM is usually ready within seconds.",
      faq: faqEn,
    },
  },
};
