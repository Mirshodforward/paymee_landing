import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "xorijiy-raqam-sotib-olish-esim";

/**
 * Xorijiy raqam sotib olish: eSIM va yana 2 ta yo‘l
 *
 * Qo‘lda yozilgan (2026-12-24).
 * Niyat: O‘zbekistondagi odam xorijiy telefon raqami olmoqchi va qaysi mahsulot maqsadiga mosligini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   https://support.apple.com/en-us/118227
 *   https://telegram.org/faq
 *   https://faq.whatsapp.com/441163784889902
 *   Do‘kondagi bo‘lim nomlari, eSIM belgisi va virtual raqam shartlari: web.starstg.uz (jonli matnlar, uch tilda)
 */

const APPLE_TRAVEL = "https://support.apple.com/en-us/118227";
const TELEGRAM_FAQ = "https://telegram.org/faq";
const WHATSAPP_REG = "https://faq.whatsapp.com/441163784889902";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Do‘konni oching", text: "@StarsPaymee_bot’da «Xaridni boshlash» tugmasini bosing va bot yuborgan shaxsiy havola orqali kiring." },
  { name: "eSIM bo‘limiga o‘ting", text: "U do‘konning bosh sahifasida, «Telegram» qatorida turadi." },
  { name: "Davlatni toping", text: "«Davlatlar» yoki «Mintaqalar va global» ro‘yxatidan kerakli joyni qidiring." },
  { name: "Belgini tekshiring", text: "Paket kartasida «qo‘ng‘iroq + SMS» yozuvi bo‘lsin. U bo‘lmasa, paket faqat internet beradi." },
  { name: "Savolni oldindan bering", text: "Raqam qaysi davlat kodi bilan kelishini va SMS qabul qilishini @StarsPaymeeSupport’dan so‘rang." },
  { name: "To‘lang va o‘rnating", text: "eSIM odatda bir necha soniyada tayyor bo‘ladi. O‘rnatish uchun «Shu telefon», «QR-kod» yoki «Qo‘lda» usulini tanlang." },
];

function UzAnswer() {
  return <p><b>Avval raqam nima uchun kerakligini aniqlang.</b> Safarda qo‘ng‘iroq va SMS kerak bo‘lsa, kartasida «qo‘ng‘iroq + SMS» belgisi bor eSIM oling. Belgi bo‘lmasa, u faqat internet beradi. Ikkinchi Telegram uchun «Virtual raqam» bo‘limi bor, lekin cheklovlari ko‘p. Asosiy akkauntingizni vaqtinchalik raqamga ulamang: raqam ketsa, akkauntni ham yo‘qotishingiz mumkin.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#maqsad", label: "Sizga xorijiy raqam nima uchun kerak?" },
          { href: "#esim", label: "eSIM bilan telefon raqami beriladimi?" },
          { href: "#telefon", label: "Telefoningiz eSIM’ni qabul qiladimi?" },
          { href: "#olish", label: "StarsPaymee’da raqami bor eSIM tanlash: 6 qadam" },
          { href: "#telegram", label: "Telegram uchun virtual raqam: nimaga rozi bo‘lasiz?" },
          { href: "#kod", label: "WhatsApp va bank kodlari keladimi?" },
          { href: "#yoqotish", label: "Raqam muddati tugasa, akkauntim nima bo‘ladi?" },
          { href: "#xato", label: "Ko‘p uchraydigan 5 ta xato" },
        ]}
      />
      <h2 id="maqsad">Sizga xorijiy raqam nima uchun kerak?</h2>
      <p>«Menga +1 yoki +44 raqam kerak» degan odamlar aslida har xil narsani nazarda tutadi. Raqam olishning esa uchta yo‘li bor:</p>
      <ul>
        <li><b>Raqami bor eSIM.</b> Safar uchun: internet, qo‘ng‘iroq va SMS bitta paketda.</li>
        <li><b>Virtual raqam.</b> Faqat Telegram’ga kirish uchun.</li>
        <li><b>Mahalliy SIM.</b> O‘sha davlatda uzoq yashaydigan odam uni operatorning o‘zidan oladi.</li>
      </ul>
      <p>Quyidagi jadvaldan o‘z maqsadingizni toping:</p>
      <CompareTable
        headers={["Nima uchun kerak", "Nima mos keladi", "Oldindan biling"]}
        rows={[
          ["Safarda internet, xarita, taksi", "Faqat internetli eSIM", "Telefon raqami berilmaydi"],
          ["Mehmonxona yoki idoraga qo‘ng‘iroq", "«qo‘ng‘iroq + SMS» belgisi bor eSIM", "Raqam paket muddati bilan cheklangan"],
          ["Ikkinchi Telegram akkaunti", "O‘z nomingizdagi ikkinchi SIM yoki virtual raqam", "Virtual raqam rasmiy Telegram ilovasida ishlamaydi"],
          ["WhatsApp", "SMS yoki qo‘ng‘iroq qabul qiladigan raqam", "Faqat internetli eSIM to‘g‘ri kelmaydi"],
          ["Xorijda uzoq yashash, bank, ijara", "O‘sha davlat operatorining raqami", "Pasport yoki yashash hujjati so‘ralishi mumkin"],
          ["Raqamni ko‘rsatmay yozishish", "Telegram’dagi @username", "Bepul, yangi raqam shart emas"],
        ]}
      />
      <p>Oxirgi qatorga e’tibor bering. Raqamingizni begonalardan yashirish uchun yangi raqam olish shart emas. Telegram’da Sozlamalar → Maxfiylik va xavfsizlik → Telefon raqami bo‘limiga kiring va uni kim ko‘rishini tanlang.</p>
      <h2 id="esim">eSIM bilan telefon raqami beriladimi?</h2>
      <p>Har doim emas. eSIM telefon ichiga yoziladigan SIM karta, xolos. U bilan nima kelishi paketga bog‘liq:</p>
      <ul>
        <li><b>Xalqaro sayohat paketi</b> odatda faqat internet beradi.</li>
        <li><b>Mahalliy operator paketi</b> ko‘pincha o‘sha davlat raqami bilan keladi. <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">Apple ham shunday yozadi</a>.</li>
      </ul>
      <p>StarsPaymee’da buni paket kartasidan bilasiz. «qo‘ng‘iroq + SMS» belgisi bo‘lsa, paketda raqam bor. Belgi bo‘lmasa, faqat internet. Paket nomidagi davlat raqam kodini emas, eSIM qayerda ishlashini bildiradi.</p>
      <h3>Raqam Toshkentda ham ishlaydimi?</h3>
      <p>Ko‘pchilik shu yerda adashadi. Safar eSIM’i faqat paketda ko‘rsatilgan davlatda tarmoqqa ulanadi. Turkiya paketini olib, uyda o‘tirib SMS kutsangiz, u kelmasligi mumkin. Raqam sizga O‘zbekistonda kerak bo‘lsa, paket O‘zbekistonni ham qamrab olishini to‘lovdan oldin so‘rang.</p>
      <Notice label={"To‘lashdan oldin"}>Raqamning davlat kodi paket kartasida yozilmaydi. Sizga aynan bitta kod kerak bo‘lsa, avval <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’dan so‘rang: raqam qaysi kod bilan keladi va SMS qabul qiladimi.</Notice>
      <p>eSIM’ning o‘zi qanday ishlashini <Link href="/blog/esim-nima-qanday-ishlaydi">eSIM nima</Link> maqolasida, bitta davlat misolini <Link href="/blog/turkiya-esim-raqam-beradimi">Turkiya eSIM’i raqam beradimi</Link> maqolasida ko‘rasiz.</p>
      <h2 id="telefon">Telefoningiz eSIM’ni qabul qiladimi?</h2>
      <p>Buni to‘lovdan oldin tekshiring, chunki o‘rnatilgan eSIM uchun pul qaytmaydi.</p>
      <ul>
        <li><b>Model.</b> iPhone XS va undan yangi modellar, Google Pixel 3 va yangiroq, Samsung Galaxy S20 va yangiroq modellar odatda mos keladi.</li>
        <li><b>Bozor.</b> Xitoy uchun chiqarilgan iPhone’larning ko‘pida eSIM yo‘q. Telefon Xitoydan kelgan bo‘lsa, alohida tekshiring.</li>
        <li><b>Operator qulfi.</b> iPhone’da Sozlamalar → Umumiy → Qurilma haqida bo‘limini oching. «Carrier Lock» qatorida «No SIM Restrictions» yozilgan bo‘lsa, telefon ochiq.</li>
      </ul>
      <p>+998 SIM’ingiz joyida qolaveradi. Mos iPhone’larda bir vaqtda ikkita liniya ishlaydi: biri uy raqami, ikkinchisi safar uchun.</p>
      <InlineCta text={"eSIM va raqamlar bo‘limini oching"} />
      <h2 id="olish">StarsPaymee’da raqami bor eSIM tanlash: 6 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>O‘rnatishda uchta qoida</h3>
      <ul>
        <li>eSIM’ni uyda, Wi-Fi’da o‘rnating. Mobil internet va roumingni manzilga yetganda yoqasiz.</li>
        <li>O‘rnatilgan eSIM’ni safar tugamasdan o‘chirmang.</li>
        <li>QR-kodni hech kimga yubormang. Uni birinchi bo‘lib boshqa odam o‘rnatib olishi mumkin.</li>
      </ul>
      <h2 id="telegram">Telegram uchun virtual raqam: nimaga rozi bo‘lasiz?</h2>
      <p>Do‘konda «Virtual raqam» degan alohida bo‘lim bor. Bu eSIM emas. Siz tayyor Telegram akkauntining raqamini, kirish kodini va ikki bosqichli parolini olasiz. Raqam faqat Telegram’ga kirish uchun beriladi, unga qo‘ng‘iroq yoki boshqa ilovaning SMS’i kelishini kutmang.</p>
      <p>Olishdan oldin to‘rtta shartni o‘qing:</p>
      <ul>
        <li>Rasmiy ko‘k Telegram ilovasi bu raqam bilan ishlamaydi, norasmiy ilova kerak bo‘ladi.</li>
        <li>Norasmiy ilova ichidagi yozishmalaringizni ko‘ra oladi. Unga asosiy akkauntingiz bilan kirmang.</li>
        <li>Kod kelmasa yoki akkaunt keyinroq bloklansa, pul qaytarilmaydi va yangi raqam berilmaydi.</li>
        <li>Akkaunt muhim yozishma, kanal egaligi yoki katta miqdordagi Stars saqlashga yaramaydi.</li>
      </ul>
      <p>Shunga qaramay kerak bo‘lsa, birinchi safar arzonroq raqamdan boshlang. Davlatlar bo‘yicha tanlash <Link href="/blog/telegram-raqam-sotib-olish">Telegram raqam sotib olish</Link> maqolasida bor.</p>
      <h3>Tinchroq yo‘l: ikkinchi SIM</h3>
      <p>Ikkinchi akkaunt uzoq kerak bo‘lsa, o‘z nomingizga yana bitta SIM oling. Telegram bitta ilovada bir nechta akkauntni ochadi, chiqib-kirish shart emas. Raqam esa sizniki bo‘lib qoladi, akkauntni undan boshqa hech kim tortib ololmaydi.</p>
      <p>+888 bilan boshlanadigan raqamlar ham uchraydi. Ular biror davlatning raqami emas, Telegram ichidagi anonim raqam. Narxi qanday o‘zgarishini <Link href="/blog/888-raqam-narxi-fragment-floor-tushadimi">+888 raqam narxi</Link> maqolasida ko‘rib chiqqanmiz.</p>
      <h2 id="kod">WhatsApp va bank kodlari keladimi?</h2>
      <p>WhatsApp akkauntni faqat kod bilan ochadi. <a href={WHATSAPP_REG} target="_blank" rel="noopener noreferrer">WhatsApp qoidasiga</a> ko‘ra, kod SMS yoki qo‘ng‘iroq orqali keladi. Demak, raqam ulardan kamida bittasini qabul qilishi shart, faqat internetli eSIM bu yerda yordam bermaydi.</p>
      <p>Boshqa ilovalarning o‘z qoidasi bor va ular ayrim raqamlarni rad etishi mumkin. Shuning uchun «kod albatta keladi» degan va’daga ishonmang. Raqam muhim xizmat uchun kerak bo‘lsa, avval o‘sha xizmatning yordamidan so‘rang.</p>
      <p>Bank va to‘lov ilovalarini +998 raqamingizda qoldiring. Karta kodlari o‘sha raqamga keladi, shuning uchun safarda ham o‘zbek SIM’ingizni o‘chirib qo‘ymang.</p>
      <p>Internetda «SMS qabul qiladigan bepul raqam» saytlari ham bor. U yerdagi xabarlarni hamma o‘qiydi, jumladan akkauntingiz kodini ham. Ulardan hech qachon foydalanmang.</p>
      <h2 id="yoqotish">Raqam muddati tugasa, akkauntim nima bo‘ladi?</h2>
      <p><a href={TELEGRAM_FAQ} target="_blank" rel="noopener noreferrer">Telegram qoidasi</a> oddiy: raqam kimda bo‘lsa, akkaunt ham o‘shaniki. Vaqtinchalik raqam keyin boshqa odamga berilsa, u akkauntingizga kirishga urinib ko‘rishi mumkin. Shuning uchun raqam tugashidan oldin quyidagilarni qiling.</p>
      <CompareTable
        headers={["Xizmat", "Raqam yo‘qolsa", "Oldindan nima qilasiz"]}
        rows={[
          ["Telegram", "Yangi qurilmada kira olmay qolishingiz mumkin", "Raqamni doimiysiga almashtiring, ikki bosqichli parol qo‘ying"],
          ["WhatsApp", "Qayta kirish kodi eski raqamga ketadi", "Akkaunt sozlamalariga e-pochtangizni qo‘shing"],
          ["Bank va to‘lov ilovasi", "Tasdiqlash SMS’i kelmaydi", "Raqamni bank orqali oldindan yangilang"],
        ]}
      />
      <p>Telegram’da Sozlamalarni oching, telefon raqamingizni bosing va raqamni almashtirishni tanlang. Yozishmalar, kontaktlar va fayllar joyida qoladi. Himoyani <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA va passkey qo‘llanmasi</Link> bo‘yicha kuchaytiring.</p>
      <h2 id="xato">Ko‘p uchraydigan 5 ta xato</h2>
      <ul>
        <li><b>Belgisiz paketni olib, raqam kutish.</b> «qo‘ng‘iroq + SMS» yozilmagan bo‘lsa, raqam bo‘lmaydi.</li>
        <li><b>Asosiy Telegram’ni bir haftalik raqamga o‘tkazish.</b> Safar tugaydi, raqam ketadi, akkaunt xavf ostida qoladi.</li>
        <li><b>Sotuvchiga Telegram kodini aytish.</b> «Raqamni faollashtirib beraman» degan odam o‘zingizning akkauntingizga kirmoqchi.</li>
        <li><b>Telefonni to‘lovdan keyin tekshirish.</b> Mos kelmasa ham, o‘rnatilgan eSIM uchun pul qaytmaydi.</li>
        <li><b>Arzon paketni ko‘rib, shartini o‘qimaslik.</b> Davlat, muddat va belgi kartaning o‘zida yozilgan.</li>
      </ul>
      <Sources
        label={"Manbalar"}
        items={[
          { href: APPLE_TRAVEL, label: "Apple: safarda eSIM ishlatish" },
          { href: TELEGRAM_FAQ, label: "Telegram FAQ: raqam va akkaunt" },
          { href: WHATSAPP_REG, label: "WhatsApp: ro‘yxatdan o‘tish" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "O‘zbekistondan chiqmasdan xorijiy raqam olsa bo‘ladimi?", answer: "Raqami bor eSIM’ni uyda sotib olib, o‘rnatib qo‘ysa bo‘ladi. Lekin u faqat paket qamragan davlatda tarmoqqa ulanadi. O‘zbekistonda ishlashini to‘lovdan oldin so‘rang." },
  { question: "eSIM olganda +1 yoki +44 raqamni tanlay olamanmi?", answer: "Paket kartasida raqam kodi yozilmaydi va uni ro‘yxatdan tanlab bo‘lmaydi. Aynan bitta kod kerak bo‘lsa, buyurtmadan oldin @StarsPaymeeSupport’ga yozing." },
  { question: "Faqat internetli eSIM bilan qo‘ng‘iroq qilsa bo‘ladimi?", answer: "Telegram yoki WhatsApp ichida ha, chunki ular internetdan foydalanadi. Oddiy telefon raqamiga qo‘ng‘iroq qilish uchun raqamli paket kerak." },
  { question: "eSIM o‘rnatsam, +998 raqamim o‘chib qoladimi?", answer: "Yo‘q. Mos telefonlarda ikkala liniya birga ishlaydi. Faqat safarda uy liniyasi uchun rouming to‘lovi chiqishi mumkin, uni operatoringizdan so‘rang." },
  { question: "Virtual raqamga WhatsApp ochsa bo‘ladimi?", answer: "Yo‘q. Do‘kondagi virtual raqam tayyor Telegram akkaunti bilan birga beriladi. Unga WhatsApp kodi kelmaydi." },
  { question: "Virtual raqam bilan rasmiy Telegram’ga kirsam nima bo‘ladi?", answer: "Do‘kon shartida bu raqam rasmiy ko‘k ilovada ishlamasligi yozilgan. Akkaunt bloklansa, pul qaytmaydi." },
  { question: "+888 raqamga SMS yoki qo‘ng‘iroq keladimi?", answer: "Yo‘q. +888 raqam faqat Telegram’ga kirish uchun ishlatiladi. Uni mehmonxona yoki bankka telefon raqami sifatida bermang." },
  { question: "Xorijiy raqam olish uchun pasport kerakmi?", answer: "Mahalliy operatordan olsangiz, so‘rashi mumkin: bu davlat qoidasiga bog‘liq. Uzoq muddatli tarifda yashash hujjati yoki bank kartasi ham talab qilinadi." },
  { question: "eSIM’ni bexosdan o‘chirib yuborsam, raqam qaytadimi?", answer: "Bunga ishonib qolmang. Avval @StarsPaymeeSupport’ga buyurtma raqamini yuboring. O‘rnatilgan eSIM uchun pul qaytarilmaydi." },
  { question: "Telegram’da raqamimni yashirish uchun yangi raqam kerakmi?", answer: "Yo‘q. Sozlamalar → Maxfiylik va xavfsizlik → Telefon raqami bo‘limida uni hech kimga ko‘rsatmaslikni tanlang. Odamlar sizga @username orqali yozadi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте магазин", text: "В @StarsPaymee_bot нажмите «Xaridni boshlash» («Начать покупки») и войдите по личной ссылке из сообщения бота." },
  { name: "Перейдите в раздел eSIM", text: "Он находится на главной странице магазина, в блоке «Telegram»." },
  { name: "Найдите страну", text: "Поищите нужное место в списке «Страны» или «Регионы и весь мир»." },
  { name: "Проверьте отметку", text: "На карточке пакета должно быть написано «звонки + SMS». Без этой отметки пакет даёт только интернет." },
  { name: "Задайте вопрос заранее", text: "Уточните в @StarsPaymeeSupport, с каким кодом страны придёт номер и принимает ли он SMS." },
  { name: "Оплатите и установите", text: "eSIM обычно готова через несколько секунд. Для установки выберите «Этот телефон», «QR-код» или «Вручную»." },
];

function RuAnswer() {
  return <p><b>Сначала решите, для чего нужен номер.</b> Если в поездке нужны звонки и SMS, берите eSIM с отметкой «звонки + SMS». Без неё пакет даёт только интернет. Для второго Telegram есть раздел «Виртуальный номер», но у него много ограничений. Основной аккаунт к временному номеру не привязывайте: вместе с номером можно потерять и его.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#maqsad", label: "Для чего вам иностранный номер" },
          { href: "#esim", label: "Есть ли у eSIM номер телефона" },
          { href: "#telefon", label: "Подойдёт ли ваш телефон" },
          { href: "#olish", label: "Как выбрать eSIM с номером в StarsPaymee: 6 шагов" },
          { href: "#telegram", label: "Виртуальный номер для Telegram: на что вы соглашаетесь" },
          { href: "#kod", label: "Придут ли коды WhatsApp и банка" },
          { href: "#yoqotish", label: "Что будет с аккаунтом, когда срок номера закончится" },
          { href: "#xato", label: "5 частых ошибок" },
        ]}
      />
      <h2 id="maqsad">Для чего вам иностранный номер</h2>
      <p>Когда люди говорят «мне нужен номер +1 или +44», они имеют в виду разное. А получить номер можно тремя способами:</p>
      <ul>
        <li><b>eSIM с номером.</b> Для поездки: интернет, звонки и SMS в одном пакете.</li>
        <li><b>Виртуальный номер.</b> Только для входа в Telegram.</li>
        <li><b>Местная SIM-карта.</b> Её берут у оператора те, кто надолго остаётся в стране.</li>
      </ul>
      <p>Найдите свою задачу в таблице:</p>
      <CompareTable
        headers={["Для чего", "Что подойдёт", "Что знать заранее"]}
        rows={[
          ["Интернет в поездке, карты, такси", "eSIM только с интернетом", "Номера телефона не будет"],
          ["Звонки в гостиницу или учреждение", "eSIM с отметкой «звонки + SMS»", "Номер действует, пока действует пакет"],
          ["Второй аккаунт Telegram", "Вторая SIM на ваше имя или виртуальный номер", "Виртуальный номер не работает в официальном Telegram"],
          ["WhatsApp", "Номер, который принимает SMS или звонки", "eSIM только с интернетом не подойдёт"],
          ["Долгая жизнь за границей, банк, аренда", "Номер местного оператора", "Могут попросить паспорт или документ о проживании"],
          ["Переписка без показа номера", "@username в Telegram", "Бесплатно, новый номер не нужен"],
        ]}
      />
      <p>Обратите внимание на последнюю строку. Чтобы скрыть номер от посторонних, новый покупать не нужно. Откройте в Telegram Настройки → Конфиденциальность → Номер телефона и выберите, кто его видит.</p>
      <h2 id="esim">Есть ли у eSIM номер телефона</h2>
      <p>Не всегда. eSIM — это просто SIM-карта, записанная в память телефона. Что она даёт, зависит от пакета:</p>
      <ul>
        <li><b>Международный пакет для поездок</b> обычно даёт только интернет.</li>
        <li><b>Пакет местного оператора</b> часто идёт с номером этой страны. Об этом <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">пишет и Apple</a>.</li>
      </ul>
      <p>В StarsPaymee это видно на карточке пакета. Есть отметка «звонки + SMS» — номер входит в пакет. Нет отметки — только интернет. Страна в названии показывает, где работает eSIM, а не код будущего номера.</p>
      <h3>Будет ли номер работать в Ташкенте?</h3>
      <p>Здесь ошибаются чаще всего. eSIM для поездок подключается к сети только в той стране, что указана в пакете. Если купить пакет для Турции и ждать SMS дома, они могут не прийти. Нужен номер, который работает в Узбекистане? Уточните это до оплаты.</p>
      <Notice label={"Перед оплатой"}>Код страны на карточке пакета не указан. Если вам нужен конкретный код, сначала спросите в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, с каким кодом придёт номер и принимает ли он SMS.</Notice>
      <p>Как работает сама технология, мы объяснили в статье <Link href="/blog/esim-nima-qanday-ishlaydi">что такое eSIM</Link>. Пример одной страны есть в статье <Link href="/blog/turkiya-esim-raqam-beradimi">даёт ли eSIM для Турции номер</Link>.</p>
      <h2 id="telefon">Подойдёт ли ваш телефон</h2>
      <p>Проверьте это до оплаты: деньги за установленную eSIM не возвращают.</p>
      <ul>
        <li><b>Модель.</b> Обычно подходят iPhone XS и новее, Google Pixel 3 и новее, Samsung Galaxy S20 и новее.</li>
        <li><b>Рынок.</b> У большинства iPhone, выпущенных для Китая, eSIM нет. Если телефон привезли оттуда, проверьте его отдельно.</li>
        <li><b>Блокировка оператора.</b> На iPhone откройте Настройки → Основные → Об этом устройстве. Если в строке Carrier Lock написано No SIM Restrictions, телефон не заблокирован.</li>
      </ul>
      <p>Ваша SIM с номером +998 останется на месте. На подходящих iPhone одновременно работают две линии: домашняя и для поездки.</p>
      <InlineCta text={"Откройте раздел eSIM и номеров"} />
      <h2 id="olish">Как выбрать eSIM с номером в StarsPaymee: 6 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>Три правила установки</h3>
      <ul>
        <li>Устанавливайте eSIM дома, по Wi-Fi. Мобильный интернет и роуминг включите уже на месте.</li>
        <li>Не удаляйте установленную eSIM до конца поездки.</li>
        <li>Никому не отправляйте QR-код: другой человек может установить eSIM раньше вас.</li>
      </ul>
      <h2 id="telegram">Виртуальный номер для Telegram: на что вы соглашаетесь</h2>
      <p>В магазине есть отдельный раздел «Виртуальный номер». Это не eSIM. Вы получаете номер готового аккаунта Telegram, код входа и пароль двухэтапной проверки. Номер нужен только для входа в Telegram: не ждите на него звонков и SMS от других приложений.</p>
      <p>Перед покупкой прочитайте четыре условия:</p>
      <ul>
        <li>Официальное синее приложение Telegram с этим номером не работает, понадобится неофициальное.</li>
        <li>Неофициальное приложение может читать переписку внутри себя. Не входите в него с основным аккаунтом.</li>
        <li>Если код не придёт или аккаунт позже заблокируют, деньги не вернут и новый номер не дадут.</li>
        <li>Такой аккаунт не годится для важной переписки, владения каналом и хранения большого числа Stars.</li>
      </ul>
      <p>Если он всё же нужен, в первый раз возьмите номер подешевле. Как выбрать страну, рассказано в статье <Link href="/blog/telegram-raqam-sotib-olish">купить номер для Telegram</Link>.</p>
      <h3>Спокойнее взять вторую SIM</h3>
      <p>Если второй аккаунт нужен надолго, оформите на своё имя ещё одну SIM-карту. Telegram открывает несколько аккаунтов в одном приложении, и выходить из них не нужно. Номер останется вашим, и никто другой не заберёт аккаунт через него.</p>
      <p>Встречаются и номера, которые начинаются с +888. Это не номер какой-то страны, а анонимный номер внутри Telegram. Как меняется его цена, мы разобрали в статье <Link href="/blog/888-raqam-narxi-fragment-floor-tushadimi">сколько стоит номер +888</Link>.</p>
      <h2 id="kod">Придут ли коды WhatsApp и банка</h2>
      <p>WhatsApp активирует аккаунт только по коду. <a href={WHATSAPP_REG} target="_blank" rel="noopener noreferrer">По правилам WhatsApp</a>, код приходит в SMS или по звонку. Значит, номер должен принимать хотя бы одно из двух, и eSIM только с интернетом здесь не поможет.</p>
      <p>У других приложений свои правила, и некоторые номера они могут отклонить. Поэтому не верьте обещанию «код точно придёт». Если номер нужен для важного сервиса, сначала спросите в его поддержке.</p>
      <p>Банк и платёжные приложения оставьте на номере +998. Коды по картам приходят туда, поэтому не отключайте узбекскую SIM и в поездке.</p>
      <p>В интернете есть сайты с «бесплатными номерами для SMS». Сообщения там читают все, в том числе код от вашего аккаунта. Никогда ими не пользуйтесь.</p>
      <h2 id="yoqotish">Что будет с аккаунтом, когда срок номера закончится</h2>
      <p><a href={TELEGRAM_FAQ} target="_blank" rel="noopener noreferrer">Правило Telegram</a> простое: у кого номер, у того и аккаунт. Если временный номер потом достанется другому человеку, он может попробовать войти в ваш аккаунт. Поэтому подготовьтесь до окончания срока.</p>
      <CompareTable
        headers={["Сервис", "Если номера больше нет", "Что сделать заранее"]}
        rows={[
          ["Telegram", "Можно не войти на новом устройстве", "Сменить номер на постоянный и поставить пароль двухэтапной проверки"],
          ["WhatsApp", "Код для повторного входа уйдёт на старый номер", "Добавить свою почту в настройках аккаунта"],
          ["Банк и платёжное приложение", "Не придёт SMS с подтверждением", "Обновить номер через банк"],
        ]}
      />
      <p>В Telegram откройте Настройки, нажмите на свой номер и выберите смену номера. Переписка, контакты и файлы останутся на месте. Усилить защиту поможет <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">инструкция по 2FA и ключам доступа</Link>.</p>
      <h2 id="xato">5 частых ошибок</h2>
      <ul>
        <li><b>Взять пакет без отметки и ждать номер.</b> Если «звонки + SMS» не написано, номера не будет.</li>
        <li><b>Перевести основной Telegram на номер на неделю.</b> Поездка закончится, номер пропадёт, аккаунт окажется под угрозой.</li>
        <li><b>Сказать продавцу код из Telegram.</b> Тот, кто обещает «активировать номер», хочет войти в ваш собственный аккаунт.</li>
        <li><b>Проверить телефон после оплаты.</b> Даже если он не подошёл, деньги за установленную eSIM не вернут.</li>
        <li><b>Увидеть низкую цену и не прочитать условия.</b> Страна, срок и отметка указаны прямо на карточке.</li>
      </ul>
      <Sources
        label={"Источники"}
        items={[
          { href: APPLE_TRAVEL, label: "Apple: eSIM в поездках" },
          { href: TELEGRAM_FAQ, label: "Telegram FAQ: номер и аккаунт" },
          { href: WHATSAPP_REG, label: "WhatsApp: регистрация" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли получить иностранный номер, не выезжая из Узбекистана?", answer: "eSIM с номером можно купить и установить дома. Но в сеть она выйдет только в стране из пакета. Работает ли она в Узбекистане, уточните до оплаты." },
  { question: "Можно ли выбрать номер +1 или +44 при покупке eSIM?", answer: "Код номера на карточке не указан, и выбрать его из списка нельзя. Если нужен конкретный код, напишите в @StarsPaymeeSupport до заказа." },
  { question: "Можно ли звонить с eSIM, где только интернет?", answer: "В Telegram и WhatsApp да, они используют интернет. Чтобы позвонить на обычный телефонный номер, нужен пакет со звонками." },
  { question: "Отключится ли мой номер +998 после установки eSIM?", answer: "Нет. На подходящих телефонах обе линии работают вместе. Но в поездке за домашнюю линию может списываться плата за роуминг, уточните её у оператора." },
  { question: "Можно ли открыть WhatsApp на виртуальный номер?", answer: "Нет. Виртуальный номер в магазине выдают вместе с готовым аккаунтом Telegram. Код WhatsApp на него не придёт." },
  { question: "Что будет, если войти с виртуальным номером в официальный Telegram?", answer: "В условиях магазина указано, что в официальном синем приложении этот номер не работает. Если аккаунт заблокируют, деньги не вернутся." },
  { question: "Приходят ли SMS и звонки на номер +888?", answer: "Нет. Номер +888 нужен только для входа в Telegram. Не указывайте его как телефон в гостинице или банке." },
  { question: "Нужен ли паспорт, чтобы получить иностранный номер?", answer: "Местный оператор может его попросить, это зависит от законов страны. Для долгосрочного тарифа иногда требуют документ о проживании или банковскую карту." },
  { question: "Я случайно удалил eSIM. Номер вернётся?", answer: "Не рассчитывайте на это. Сначала отправьте номер заказа в @StarsPaymeeSupport. Деньги за установленную eSIM не возвращают." },
  { question: "Нужен ли новый номер, чтобы скрыть свой в Telegram?", answer: "Нет. В разделе Настройки → Конфиденциальность → Номер телефона выберите, чтобы его никто не видел. Писать вам будут по @username." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open the store", text: "In @StarsPaymee_bot, tap “Xaridni boshlash” (“Start shopping”) and use the personal login link the bot sends you." },
  { name: "Go to eSIM", text: "It is on the store’s home page, in the “Telegram” block." },
  { name: "Find the country", text: "Search the “Countries” or “Regions & global” list." },
  { name: "Check the label", text: "The plan card must say “calls + SMS”. Without that label, the plan gives you internet only." },
  { name: "Ask before you pay", text: "Ask @StarsPaymeeSupport which country code the number will have and whether it receives SMS." },
  { name: "Pay and install", text: "The eSIM is usually ready in a few seconds. Install it with “This phone”, “QR code” or “Manual”." },
];

function EnAnswer() {
  return <p><b>First decide what you need the number for.</b> For calls and SMS on a trip, choose an eSIM labelled “calls + SMS”. Without that label, a plan gives you internet only. Virtual numbers for a second Telegram account come with many limits. Do not link your main account to a temporary number: lose the number and you can lose the account.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#maqsad", label: "What do you need a foreign number for?" },
          { href: "#esim", label: "Does an eSIM come with a phone number?" },
          { href: "#telefon", label: "Will your phone accept an eSIM?" },
          { href: "#olish", label: "How to choose an eSIM with a number at StarsPaymee: 6 steps" },
          { href: "#telegram", label: "A virtual number for Telegram: what you agree to" },
          { href: "#kod", label: "Will WhatsApp and bank codes arrive?" },
          { href: "#yoqotish", label: "What happens to your account when the number expires?" },
          { href: "#xato", label: "5 common mistakes" },
        ]}
      />
      <h2 id="maqsad">What do you need a foreign number for?</h2>
      <p>People who say “I need a +1 or +44 number” mean different things. There are three ways to get one:</p>
      <ul>
        <li><b>An eSIM with a number.</b> For a trip: internet, calls and SMS in one plan.</li>
        <li><b>A virtual number.</b> Only for logging in to Telegram.</li>
        <li><b>A local SIM card.</b> People staying in a country for long get it from a carrier there.</li>
      </ul>
      <p>Find your purpose in the table:</p>
      <CompareTable
        headers={["What for", "What fits", "Know in advance"]}
        rows={[
          ["Internet on a trip, maps, taxis", "Data-only eSIM", "It has no phone number"],
          ["Calls to a hotel or an office", "eSIM labelled “calls + SMS”", "The number lasts as long as the plan"],
          ["A second Telegram account", "A second SIM in your name or a virtual number", "A virtual number does not work in the official Telegram app"],
          ["WhatsApp", "A number that receives SMS or calls", "A data-only eSIM will not do"],
          ["Living abroad, a bank, renting a flat", "A number from a local carrier", "You may be asked for a passport or proof of residence"],
          ["Chatting without showing your number", "A Telegram @username", "Free, and no new number is needed"],
        ]}
      />
      <p>Note the last row. You do not need a new number to hide yours from strangers. In Telegram, open Settings → Privacy and Security → Phone Number and choose who can see it.</p>
      <h2 id="esim">Does an eSIM come with a phone number?</h2>
      <p>Not always. An eSIM is simply a SIM card stored inside the phone. What you get depends on the plan:</p>
      <ul>
        <li><b>An international travel plan</b> usually gives you internet only.</li>
        <li><b>A local carrier’s plan</b> often comes with a number from that country. <a href={APPLE_TRAVEL} target="_blank" rel="noopener noreferrer">Apple says the same</a>.</li>
      </ul>
      <p>At StarsPaymee, the plan card tells you. If it says “calls + SMS”, a number is included. If it does not, you get internet only. The country in the plan’s name shows where the eSIM works, not the code of your future number.</p>
      <h3>Will the number work in Tashkent?</h3>
      <p>This is the most common mistake. A travel eSIM connects only in the country listed in the plan. If you buy a plan for Turkey and wait for an SMS at home, it may never arrive. If you need the number in Uzbekistan, ask whether the plan covers it before you pay.</p>
      <Notice label={"Before you pay"}>The plan card does not show the number’s country code. If you need a specific one, ask <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> first which code the number has and whether it receives SMS.</Notice>
      <p>The technology itself is explained in <Link href="/blog/esim-nima-qanday-ishlaydi">what an eSIM is</Link>. For one country as an example, see <Link href="/blog/turkiya-esim-raqam-beradimi">whether a Turkey eSIM includes a number</Link>.</p>
      <h2 id="telefon">Will your phone accept an eSIM?</h2>
      <p>Check this before you pay, because an installed eSIM is not refunded.</p>
      <ul>
        <li><b>Model.</b> iPhone XS or newer, Google Pixel 3 or newer and Samsung Galaxy S20 or newer usually work.</li>
        <li><b>Market.</b> Most iPhones made for mainland China have no eSIM. If yours came from there, check it separately.</li>
        <li><b>Carrier lock.</b> On an iPhone, open Settings → General → About. If the Carrier Lock line says “No SIM Restrictions”, the phone is unlocked.</li>
      </ul>
      <p>Your +998 SIM stays where it is. Supported iPhones run two lines at once: your home number and one for the trip.</p>
      <InlineCta text={"Open the eSIM and numbers section"} />
      <h2 id="olish">How to choose an eSIM with a number at StarsPaymee: 6 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>Three rules for installing it</h3>
      <ul>
        <li>Install the eSIM at home on Wi-Fi. Turn on mobile data and roaming when you arrive.</li>
        <li>Do not delete the installed eSIM before the trip is over.</li>
        <li>Do not send the QR code to anyone. Someone else could install the eSIM before you do.</li>
      </ul>
      <h2 id="telegram">A virtual number for Telegram: what you agree to</h2>
      <p>The store has a separate “Virtual number” section. It is not an eSIM. You get the number of a ready-made Telegram account, its login code and its two-step password. The number is only for logging in to Telegram, so do not expect calls or SMS from other apps.</p>
      <p>Read four conditions before buying:</p>
      <ul>
        <li>The official blue Telegram app does not work with this number. You need an unofficial app.</li>
        <li>An unofficial app can read the chats inside it. Do not log in there with your main account.</li>
        <li>If the code does not arrive or the account is blocked later, there is no refund and no replacement number.</li>
        <li>Such an account is no place for important chats, owning a channel or keeping a lot of Stars.</li>
      </ul>
      <p>If you still need one, start with a cheaper number the first time.</p>
      <h3>The calmer option: a second SIM</h3>
      <p>If you need the second account for a long time, get another SIM in your own name. Telegram keeps several accounts in one app, with no need to log out. The number stays yours, so nobody else can take the account through it.</p>
      <p>You may also see numbers that start with +888. They do not belong to any country. They are anonymous numbers inside Telegram. We looked at how their price moves in <Link href="/blog/888-raqam-narxi-fragment-floor-tushadimi">+888 number prices</Link>.</p>
      <h2 id="kod">Will WhatsApp and bank codes arrive?</h2>
      <p>WhatsApp activates an account only with a code. <a href={WHATSAPP_REG} target="_blank" rel="noopener noreferrer">Under WhatsApp’s rules</a>, the code comes by SMS or phone call. The number must therefore receive at least one of them, and a data-only eSIM will not help.</p>
      <p>Other apps have their own rules and may reject some numbers. Do not trust a promise that “the code will definitely arrive”. If you need the number for an important service, ask that service’s support first.</p>
      <p>Keep your bank and payment apps on your +998 number. Card codes go there, so do not switch off your Uzbek SIM on a trip.</p>
      <p>Some websites offer “free numbers for SMS”. Everyone can read the messages there, including the code for your account. Never use them.</p>
      <h2 id="yoqotish">What happens to your account when the number expires?</h2>
      <p><a href={TELEGRAM_FAQ} target="_blank" rel="noopener noreferrer">Telegram’s rule</a> is simple: whoever has the number has the account. If a temporary number later goes to someone else, they can try to log in to your account. Prepare before it expires.</p>
      <CompareTable
        headers={["Service", "If the number is gone", "What to do in advance"]}
        rows={[
          ["Telegram", "You may be unable to log in on a new device", "Change to a permanent number and set a two-step password"],
          ["WhatsApp", "The code for logging in again goes to the old number", "Add your email in the account settings"],
          ["Bank and payment app", "The confirmation SMS does not arrive", "Update the number through your bank"],
        ]}
      />
      <p>In Telegram, open Settings, tap your phone number and choose to change it. Your chats, contacts and files stay in place. To protect the account further, follow the <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA and passkey guide</Link>.</p>
      <h2 id="xato">5 common mistakes</h2>
      <ul>
        <li><b>Buying a plan without the label and waiting for a number.</b> If it does not say “calls + SMS”, there is no number.</li>
        <li><b>Moving your main Telegram to a one-week number.</b> The trip ends, the number goes, and the account is at risk.</li>
        <li><b>Telling the seller your Telegram code.</b> Someone who offers to “activate the number” wants to get into your own account.</li>
        <li><b>Checking the phone after paying.</b> Even if it does not work, an installed eSIM is not refunded.</li>
        <li><b>Seeing a low price and skipping the conditions.</b> The country, the duration and the label are all on the card.</li>
      </ul>
      <Sources
        label={"Sources"}
        items={[
          { href: APPLE_TRAVEL, label: "Apple: using eSIM while travelling" },
          { href: TELEGRAM_FAQ, label: "Telegram FAQ: numbers and accounts" },
          { href: WHATSAPP_REG, label: "WhatsApp: registration" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I get a foreign number without leaving Uzbekistan?", answer: "You can buy and install an eSIM with a number at home. It connects only in the country the plan covers, though. Ask before paying whether it works in Uzbekistan." },
  { question: "Can I choose a +1 or +44 number when I buy an eSIM?", answer: "The card does not show the number’s code, and you cannot pick it from a list. If you need a specific one, write to @StarsPaymeeSupport before ordering." },
  { question: "Can I make calls with a data-only eSIM?", answer: "In Telegram and WhatsApp, yes, because they use the internet. To call an ordinary phone number, you need a plan with calls." },
  { question: "Will my +998 number stop working after I install an eSIM?", answer: "No. Supported phones run both lines together. Your home line may be charged for roaming on a trip, so ask your carrier." },
  { question: "Can I open WhatsApp on a virtual number?", answer: "No. The store’s virtual number comes with a ready-made Telegram account. A WhatsApp code will not reach it." },
  { question: "What if I log in to the official Telegram app with a virtual number?", answer: "The store’s conditions say this number does not work in the official blue app. If the account is blocked, there is no refund." },
  { question: "Does a +888 number receive SMS or calls?", answer: "No. A +888 number is only for logging in to Telegram. Do not give it to a hotel or bank as your phone number." },
  { question: "Do I need a passport to get a foreign number?", answer: "A local carrier may ask for one, depending on the country’s rules. A long-term plan may also require proof of residence or a bank card." },
  { question: "I deleted my eSIM by accident. Will the number come back?", answer: "Do not count on it. Send your order number to @StarsPaymeeSupport first. An installed eSIM is not refunded." },
  { question: "Do I need a new number to hide mine in Telegram?", answer: "No. In Settings → Privacy and Security → Phone Number, choose to show it to nobody. People will write to you by @username." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 293,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Sariq fonda osilib turgan moviy telefon go‘shagi",
      ru: "Бирюзовая телефонная трубка на жёлтом фоне",
      en: "Teal telephone handset on a yellow background",
    },
    credit: { label: "Sarah Pflug / Burst", href: "https://www.shopify.com/stock-photos/photos/teal-phone-on-yellow" },
  },
  category: "Telegram",
  type: "comparison",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keywords: ["xorijiy raqam sotib olish","chet el nomer olish","xorijiy raqam olish","esim raqam beradimi","virtual raqam telegram","ikkinchi telegram uchun raqam","whatsapp uchun xorijiy raqam","купить иностранный номер","купить зарубежный номер телефона","esim с номером телефона","виртуальный номер для телеграм","buy foreign phone number","esim with phone number"],
  locales: {
    uz: {
      title: "Xorijiy raqam sotib olish: eSIM va yana 2 ta yo‘l",
      excerpt: "Hamma eSIM ham raqam beravermaydi, virtual raqam esa rasmiy Telegram’da ishlamaydi. Maqsadingizga qaysi biri mosligini, SMS kod kelish-kelmasligini va akkauntni qanday yo‘qotmaslikni ko‘rib chiqamiz.",
      metaTitle: { absolute: "Xorijiy raqam sotib olish: eSIM va yana 2 ta yo‘l" },
      metaDescription: "Xorijiy raqam kerakmi? Raqami bor eSIM’ni faqat internetlisidan ajratish, virtual raqam cheklovlari, WhatsApp kodi va akkauntni yo‘qotmaslik yo‘llari.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "eSIM va raqamlarni so‘mda oling",
      ctaBody: "Do‘konning bosh sahifasida «eSIM»ni oching. Raqam kerak bo‘lsa, «qo‘ng‘iroq + SMS» belgisi bor paketni tanlang.",
      faq: faqUz,
    },
    ru: {
      title: "Купить иностранный номер: eSIM и ещё 2 способа",
      excerpt: "Не каждая eSIM идёт с номером, а виртуальный номер не работает в официальном Telegram. Разбираем, что подойдёт под вашу задачу, придёт ли SMS-код и как не потерять аккаунт.",
      metaTitle: { absolute: "Купить иностранный номер: eSIM и ещё 2 способа" },
      metaDescription: "Нужен иностранный номер? Как отличить eSIM с номером от eSIM с интернетом, какие ограничения у виртуального номера и придёт ли код WhatsApp.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите eSIM и номера за сумы",
      ctaBody: "На главной странице магазина откройте eSIM. Если нужен номер, выбирайте пакет с отметкой «звонки + SMS».",
      faq: faqRu,
    },
    en: {
      title: "Buying a Foreign Number: eSIM and 2 Other Ways",
      excerpt: "Not every eSIM comes with a number, and a virtual number does not work in the official Telegram app. See what fits your purpose, whether SMS codes arrive and how not to lose your account.",
      metaTitle: { absolute: "Buying a Foreign Number: eSIM and 2 Other Ways" },
      metaDescription: "Need a foreign number? How to tell an eSIM with a number from a data-only one, the limits of virtual numbers and whether WhatsApp codes arrive.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Get eSIMs and numbers in soms",
      ctaBody: "On the store’s home page, open eSIM. If you need a number, choose a plan labelled “calls + SMS”.",
      faq: faqEn,
    },
  },
};
