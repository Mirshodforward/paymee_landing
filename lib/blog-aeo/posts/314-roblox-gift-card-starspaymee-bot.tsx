import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "roblox-gift-card-starspaymee-bot";

/**
 * StarsPaymee Roblox Gift Card: botda 6 qadamda olish
 *
 * Avtoblogyoz yasagan maqola (2027-01-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Starstg.uz saytidan @StarsPaymee_bot’ga o‘tgan o‘zbek o‘yinchisi (yoki ota-onasi) bot ichida Roblox Gift Card bo‘limini qayerdan topishni va karta qanday sotib olinishini qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2027-01-02):
 *   https://www.roblox.com/giftcards
 *   https://www.roblox.com/shopgiftcards
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Starstg.uz’da starspaymee roblox kartasi sayt menyusidagi «Roblox Gift card» havolasi orqali ochiladi: havola @StarsPaymee_bot’ga olib boradi, bot ichida Roblox Gift Card bo‘limi tanlanadi, nominal belgilanadi va to‘lov so‘mda yakunlanadi. Kod bot orqali beriladi. Uni faqat Roblox’ning rasmiy sahifasida o‘zingiz kiritasiz. Quyida sayt menyusidan botdagi buyurtmagacha bo‘lgan yo‘l, nominalni tekshirish va kodni xavfsiz ishlatish tartibi bor.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#starspaymee-botida-roblox-gift-card", label: "StarsPaymee botida Roblox Gift Card bo‘limini qayerdan topaman?" },
          { href: "#roblox-gift-card-qanday-turlari", label: "Roblox Gift Card qanday turlari bor va ular nimasi bilan farq qiladi?" },
          { href: "#rasmiy-roblox-dokonida-qanday-summalar", label: "Rasmiy Roblox do‘konida qanday summalar taklif qilinadi?" },
          { href: "#ozbekistondan-roblox-gift-card-olish", label: "O‘zbekistondan Roblox Gift Card olish mumkinmi va hudud nimaga ta’sir qiladi?" },
          { href: "#nominal-va-somdagi-narxni-qayerdan", label: "Nominal va so‘mdagi narxni qayerdan tekshiraman?" },
          { href: "#roblox-gift-card-kodini-qanday", label: "Roblox Gift Card kodini qanday kiritaman va qanday ma’lumot so‘ralmaydi?" },
          { href: "#tolovni-qanday-amalga-oshiraman", label: "To‘lovni qanday amalga oshiraman?" },
          { href: "#roblox-gift-card-olishda-qaysi", label: "Roblox Gift Card olishda qaysi xatolar ko‘p uchraydi?" },
          { href: "#nimadan-boshlash-kerak-qisqa-tartib", label: "Nimadan boshlash kerak: qisqa tartib" },
        ]}
      />
      <h2 id="starspaymee-botida-roblox-gift-card">StarsPaymee botida Roblox Gift Card bo‘limini qayerdan topaman?</h2>
      <p>Starstg.uz saytida Roblox uchun alohida sahifa yo‘q. Sayt menyusidagi «Roblox Gift card» bandi bosilganda bot ochiladi; qolgan hamma narsa bot ichida hal bo‘ladi. Telegramda Robux yoki Roblox kartasini olish uchun aynan shu bo‘lim ishlatiladi — boshqa joydan qidirish shart emas.</p>
      <p>Tugma va bo‘lim nomlarini botning o‘zida ko‘rasiz. Tartib esa quyidagicha.</p>
      <Steps>
        <Step title={"Sayt menyusi"}>Starstg.uz’da «Roblox Gift card» havolasini tanlang. Havola @StarsPaymee_bot’ni ochadi.</Step>
        <Step title={"Botni ishga tushirish"}>botni oching.</Step>
        <Step title={"Bo‘limni tanlash"}>bot ichidagi ro‘yxatdan Roblox Gift Card bo‘limini tanlang.</Step>
        <Step title={"Nominal"}>taklif qilingan nominal yoki paketlardan keraklisini belgilang.</Step>
        <Step title={"Ma’lumotni tasdiqlash"}>botdagi ko‘rsatmaga muvofiq buyurtma ma’lumotlarini kiriting. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi.</Step>
        <Step title={"Tasdiqlash va to‘lov"}>buyurtma oynasida mahsulot va yakuniy summani tekshirib, to‘lovni so‘mda yakunlang.</Step>
      </Steps>
      <p>Buyurtma botdagi tartibda yetkaziladi. Buyurtma raqamini saqlab qo‘ying: muammo chiqsa, aynan shu raqam bilan @StarsPaymeeSupport’ga murojaat qilasiz.</p>
      <h2 id="roblox-gift-card-qanday-turlari">Roblox Gift Card qanday turlari bor va ular nimasi bilan farq qiladi?</h2>
      <p>Roblox’ning <a href={"https://www.roblox.com/giftcards"} target="_blank" rel="noopener noreferrer">rasmiy sahifasida</a> sovg‘a kartasining to‘rt turi e’lon qilingan. Ularning tarkibi va ishlatilishi har xil, shuning uchun avval qaysi biri kerakligini aniqlab olish foydali.</p>
      <CompareTable
        headers={["Tur", "Tarkibi", "Kimga mos"]}
        rows={[
          ["Fizik karta", "Qiymat o‘zingiz tanlanadi va buyurtma beriladi", "Do‘kondan xarid qilishni xohlaganga"],
          ["Party Pack", "Har biri 200 Robux qiymatidagi 25 ta karta", "Bayram va guruh sovg‘alari uchun"],
          ["Mini Pack", "Har biri 50 Robux qiymatidagi 40 ta Robux tangasi", "Kichik rag‘batlantirish uchun"],
          ["Raqamli karta", "Summa tanlanadi, xabar qo‘shiladi, email orqali yuboriladi", "Tez yetkazish kerak bo‘lganda"],
        ]}
      />
      <p>Fizik karta onlayn va tanlangan chakana sotuvchilarda bor. Mini Pack hozircha Target do‘konlarida, onlayn holati esa «tez orada» deb ko‘rsatilgan. Raqamli kartada yetkazib berish yo‘q — xabar elektron pochta orqali boradi.</p>
      <p>Karta va to‘g‘ridan-to‘g‘ri to‘ldirish orasida ham farq bor. Karta kod ko‘rinishida beriladi: oluvchi kodni o‘zi kerak paytda ishlatadi va qaysi akkauntga kiritishni o‘zi tanlaydi. Akkauntga to‘g‘ridan-to‘g‘ri qo‘shishda esa summa darhol balansga tushadi, oraliq kod bo‘lmaydi. Sovg‘a uchun karta qulayroq, o‘z akkauntini to‘ldirish uchun — to‘g‘ridan-to‘g‘ri usul.</p>
      <p>Roblox sovg‘a karta yordamida 25% gacha ko‘proq Robux olish mumkinligini e’lon qilgan. Bu davriy aksiya: shartlari va muddati rasmiy sahifada tekshiriladi, doimiy taklif deb qabul qilinmaydi.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="rasmiy-roblox-dokonida-qanday-summalar">Rasmiy Roblox do‘konida qanday summalar taklif qilinadi?</h2>
      <p>Roblox’ning <a href={"https://www.roblox.com/shopgiftcards"} target="_blank" rel="noopener noreferrer">rasmiy onlayn do‘koni</a> ikki turdagi kartani taklif qiladi: raqamli va fizik. Summa AQSh dollarida $10 dan $500 gacha belgilangan. Tezkor summalar sifatida 10, 25, 50 va 100 ko‘rsatilgan.</p>
      <ul>
        <li>Fizik kartalar misolida $25 karta, $50 Party Pack, $10 karta va $20 Mini Pack keltirilgan.</li>
        <li>Bu raqamlar rasmiy sahifadan olingan va o‘zgarmas qiymat emas — sotib olishdan oldin joriy holatni tekshirish kerak.</li>
        <li>Roblox’da O‘zbekiston (UZS) uchun nominallar va so‘mdagi narxlar e’lon qilinmagan; rasmiy onlayn do‘kon faqat dollar summalarini ko‘rsatadi.</li>
      </ul>
      <p>Shu sababli «rasmiy do‘kondagi $25 = botdagi shu summa» degan tenglik yo‘q. Dollar summalari Roblox’ning o‘z do‘koni uchun, so‘mdagi summalar esa mahalliy xarid uchun alohida hisoblanadi.</p>
      <h2 id="ozbekistondan-roblox-gift-card-olish">O‘zbekistondan Roblox Gift Card olish mumkinmi va hudud nimaga ta’sir qiladi?</h2>
      <p>Roblox kartani onlayn va mahalliy chakana sotuvchilarda sotib olish mumkinligini yozadi, ammo sotuvchilar ro‘yxati hududga qarab farq qiladi. Ro‘yxatda Albertsons, Amazon, CVS, Dollar General, Dollar Tree, Family Dollar, Kroger, Target, Walgreens va Walmart bor — bular asosan AQSh do‘konlari, shuning uchun O‘zbekistondan turib ularga borish amaliy emas.</p>
      <p>Rasmiy onlayn savdo hududga qarab farq qiladi. Shu sababli «O‘zbekistondan rasmiy Roblox do‘konidan bevosita sotib olinadi» deb qat’iy yozib bo‘lmaydi. Amaliy yo‘l — so‘mdagi xarid: Starstg.uz orqali @StarsPaymee_bot’da Roblox Gift Card olish.</p>
      <p>Karta va akkaunt hududi bo‘yicha shartlarni xariddan oldin tekshirib oling.</p>
      <h2 id="nominal-va-somdagi-narxni-qayerdan">Nominal va so‘mdagi narxni qayerdan tekshiraman?</h2>
      <p>Nominal, so‘mdagi summa va mavjud paketlar botda ko‘rsatiladi.</p>
      <Steps>
        <Step title={"Bo‘limga o‘tish"}>botda Roblox Gift Card bo‘limini oching.</Step>
        <Step title={"Ro‘yxatni ko‘rish"}>nominal yoki paketlar ro‘yxatini ko‘rib chiqing.</Step>
        <Step title={"Tanlash"}>kerakli summani tanlang; yakuniy summa to‘lov oynasida chiqadi.</Step>
        <Step title={"Tekshirish"}>summani tasdiqlashdan oldin o‘qib chiqing.</Step>
      </Steps>
      <p>Rasmiy Roblox do‘koni dollar bilan ishlaydi ($10–$500), botdagi so‘m summasi esa alohida hisoblanadi — ikkalasini bir xil deb qabul qilmang.</p>
      <h2 id="roblox-gift-card-kodini-qanday">Roblox Gift Card kodini qanday kiritaman va qanday ma’lumot so‘ralmaydi?</h2>
      <p>Kod faqat Roblox’ning rasmiy sahifasida kiritiladi. <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> manzili brauzerda ochiladi.</p>
      <ol>
        <li><b>Brauzer</b> — telefonda yoki kompyuterda brauzerni oching.</li>
        <li><b>Manzil</b> — <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasiga o‘ting.</li>
        <li><b>Kirish</b> — Roblox akkauntingizga kiring.</li>
        <li><b>Kod</b> — kodni maydonga kiriting va tasdiqlang.</li>
        <li>Tekshirish — balansni ko‘ring.</li>
      </ol>
      <p>Kod kiritilgandan keyin Robux balansi darhol ko‘rinmasligi mumkin — sahifani yangilab ko‘ring, ba’zan bir necha soniya kerak bo‘ladi. Agar o‘sha payt ham balans o‘zgarmagan bo‘lsa, kod to‘g‘ri kiritilganini va akkaunt hududini qayta tekshiring.</p>
      <p>Parol, SMS kod, ikki bosqichli tasdiqlash kodi yoki boshqa akkauntga kirish ma’lumoti hech kimga berilmaydi. Bunday so‘rov kelishini kutish ham shart emas. Kodni chatda, shaxsiy xabarda yoki «bepul Robux» va’dasi bilan so‘ragan har kim — firibgar. Kod bir marta ishlaydigan qiymat: uni hech kimga ko‘rsatmang.</p>
      <p>Telefonda kiritishning nozik joylari <Link href="/blog/roblox-redeem-kod-telefonda-kiritish">Roblox redeem kod: telefonda qayerga kiritiladi?</Link> maqolasida batafsil yozilgan.</p>
      <h2 id="tolovni-qanday-amalga-oshiraman">To‘lovni qanday amalga oshiraman?</h2>
      <p>To‘lov so‘mda, mahalliy usullar bilan amalga oshiriladi. Xalqaro karta, kripto hamyon yoki VPN kerak emas.</p>
      <CompareTable
        headers={["To‘lov usuli", "Izoh"]}
        rows={[
          ["UzCard yoki HUMO kartaga o‘tkazma", "So‘mda, karta orqali"],
          ["Click, Payme, Uzum", "Ilova orqali onlayn to‘lov"],
          ["Paynet", "Ilova yoki terminal orqali, naqd ham mumkin"],
          ["Bot balansi", "Avval to‘ldirilgan balansdan"],
        ]}
      />
      <p>To‘lovdan oldin tanlangan mahsulot (Roblox Gift Card nominali) va yakuniy summani botdagi tasdiqlash oynasida tekshiring. Buyurtma raqami — murojaat uchun asosiy identifikator: u yordam so‘rovini tezlashtiradi. Buyurtma bajarilmasa, @StarsPaymeeSupport’ga aynan shu raqam bilan yozing.</p>
      <p>Botdagi to‘lov o‘zbek so‘mida va mahalliy usullar bilan amalga oshiriladi — bu ikki jarayonni aralashtirmang.</p>
      <h2 id="roblox-gift-card-olishda-qaysi">Roblox Gift Card olishda qaysi xatolar ko‘p uchraydi?</h2>
      <ul>
        <li><b>Nominalni tekshirmasdan to‘lash.</b> To‘lov oynasidagi summa kutilganidan farq qilishi mumkin — tasdiqlashdan oldin o‘qish kerak.</li>
        <li><b>Hudud va valyutani hisobga olmaslik.</b> Karta qaysi hudud uchun chiqarilgani va akkaunt hududi mos kelmasligi mumkin.</li>
        <li><b>Kodni uchinchi tomon ilovasida kiritishga urinish.</b> Kod faqat rasmiy roblox.com/redeem sahifasida kiritiladi.</li>
        <li><b>Kodni boshqa akkauntga kiritish.</b> Kod kiritilgandan keyin u boshqa akkauntga o‘tkazilmaydi — avval akkauntni to‘g‘ri tekshiring.</li>
        <li><b>Kodni birovga ko‘rsatish.</b> Kod bir marta ishlaydigan qiymat, uni hech kimga bermang.</li>
        <li><b>Parol, SMS kod yoki 2FA kodini so‘rovchiga ishonish.</b> Roblox xaridi uchun bu ma’lumotlar hech qachon kerak emas.</li>
        <li><b>Buyurtma raqamini saqlamaslik.</b> Muammo chiqqanda support uchun aynan shu raqam kerak bo‘ladi.</li>
        <li><b>«Bepul Robux» va’dasiga ishonish.</b> Bunday takliflar odatda akkauntni yo‘qotish bilan tugaydi.</li>
      </ul>
      <h2 id="nimadan-boshlash-kerak-qisqa-tartib">Nimadan boshlash kerak: qisqa tartib</h2>
      <p>Avval botda Roblox Gift Card bo‘limini topib, mavjud nominal va so‘mdagi summani ko‘ring. Keyin botdagi ko‘rsatmaga muvofiq buyurtmani tasdiqlang: parol va akkauntga kirish ma’lumoti so‘ralmaydi. To‘lovni so‘mda yakunlang; buyurtma botdagi tartibda yetkaziladi. Kodni faqat <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida o‘zingiz kiriting va balansni profil orqali tekshiring.</p>
      <p>Robux va paketlar narxini solishtirish haqida <Link href="/blog/robux-narxi-paketlar-somda">Robux narxi: paketlar so‘mda</Link>, O‘zbekistonda xarid yo‘li haqida <Link href="/blog/robux-sotib-olish-ozbekistonda">Robux sotib olish O‘zbekistonda</Link>, o‘yin hisobini to‘ldirishning umumiy tartibi haqida <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolalarida yozilgan.</p>
      <p>Buyurtma <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali. To‘lashdan oldin tanlangan mahsulot va summani tekshiring. Savol bo‘lsa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> yozing.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://www.roblox.com/giftcards", label: "Buy Roblox & Robux Gift Cards Online" },
          { href: "https://www.roblox.com/shopgiftcards", label: "Roblox" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "StarsTG saytidan botga o‘tdim. Roblox kartasini qayerdan tanlayman?", answer: "Bot ichida Roblox Gift Card bo‘limi bor: sayt menyusidagi «Roblox Gift card» havolasi @StarsPaymee_bot’ni ochadi, bo‘lim esa bot ichida tanlanadi. Saytda alohida Roblox sahifasi yo‘q." },
  { question: "Starstg.uz saytida Roblox sahifasi bormi yoki hammasi botda hal bo‘ladimi?", answer: "Saytda Roblox uchun alohida sahifa yo‘q. Menyu havolasi botni ochadi; nominal, narx va buyurtma botda hal bo‘ladi." },
  { question: "Roblox Gift Card uchun akkaunt paroli yoki SMS kod kerakmi?", answer: "Yo‘q. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi; buyurtma tartibi botda ko‘rsatiladi." },
  { question: "Botda Roblox Gift Card nominallari va so‘mdagi narxi qayerda ko‘rinadi?", answer: "Buyurtma oynasida: bo‘limga kirgach paketlar ro‘yxati va yakuniy summa ko‘rsatiladi. Narx botda ko‘rsatiladi, shuning uchun to‘lashdan oldin tekshiring." },
  { question: "Roblox Gift Card kodini telefonda kiritish mumkinmi?", answer: "Ha, kod brauzerda rasmiy roblox.com/redeem sahifasida kiritiladi." },
  { question: "Roblox sovg‘a kartasining qaysi turlari bor?", answer: "To‘rt turi e’lon qilingan: fizik karta, Party Pack, Mini Pack va raqamli karta. Ular tarkibi va yetkazish usuli bilan farq qiladi." },
  { question: "O‘zbekistondan Roblox Gift Card sotib olish mumkinmi?", answer: "So‘mda xarid qilish uchun Starstg.uz orqali @StarsPaymee_bot ishlatiladi. Rasmiy Roblox do‘koni dollar bilan ishlaydi va hudud bo‘yicha cheklovlari bor." },
  { question: "Karta hududi va valyutasi akkauntga qanday ta’sir qiladi?", answer: "Karta va akkaunt hududi bo‘yicha shartlarni xariddan oldin tekshirib oling." },
  { question: "To‘lov qaysi usullar bilan amalga oshiriladi va xalqaro karta kerakmi?", answer: "To‘lov so‘mda: UzCard yoki HUMO kartaga o‘tkazma, Click, Payme, Uzum, Paynet yoki bot balansi. Xalqaro karta, kripto hamyon va VPN kerak emas." },
  { question: "Buyurtma bajarilmasa yoki kod ishlamasa nima qilish kerak?", answer: "Buyurtma raqami bilan @StarsPaymeeSupport’ga murojaat qiling. Kod ishlamasa, avval kod to‘g‘ri kiritilganini va hudud mosligini tekshiring." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>На Starstg.uz карта Roblox для StarsPaymee открывается по ссылке «Roblox Gift card» в меню сайта: ссылка ведёт в @StarsPaymee_bot, внутри бота выбирается раздел Roblox Gift Card, определяется номинал, а оплата завершается в сумах. Код выдаёт бот. Вводите его только сами на официальной странице Roblox. Ниже — путь от меню сайта до заказа в боте, проверка номинала и безопасное использование кода.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#starspaymee-botida-roblox-gift-card", label: "Где в боте StarsPaymee найти раздел Roblox Gift Card?" },
          { href: "#roblox-gift-card-qanday-turlari", label: "Какие виды Roblox Gift Card бывают и чем они отличаются?" },
          { href: "#rasmiy-roblox-dokonida-qanday-summalar", label: "Какие суммы предлагает официальный магазин Roblox?" },
          { href: "#ozbekistondan-roblox-gift-card-olish", label: "Можно ли получить Roblox Gift Card из Узбекистана и на что влияет регион?" },
          { href: "#nominal-va-somdagi-narxni-qayerdan", label: "Где проверить номинал и цену в сумах?" },
          { href: "#roblox-gift-card-kodini-qanday", label: "Как ввести код Roblox Gift Card и какие данные никогда не запрашиваются?" },
          { href: "#tolovni-qanday-amalga-oshiraman", label: "Как выполнить оплату?" },
          { href: "#roblox-gift-card-olishda-qaysi", label: "Какие ошибки встречаются чаще всего при получении Roblox Gift Card?" },
          { href: "#nimadan-boshlash-kerak-qisqa-tartib", label: "С чего начать: короткий порядок действий" },
        ]}
      />
      <h2 id="starspaymee-botida-roblox-gift-card">Где в боте StarsPaymee найти раздел Roblox Gift Card?</h2>
      <p>На сайте Starstg.uz отдельной страницы для Roblox нет. При нажатии на пункт «Roblox Gift card» в меню сайта открывается бот; всё остальное решается внутри него. Чтобы получить Robux или карту Roblox в Telegram, используется именно этот раздел — искать в другом месте не нужно.</p>
      <p>Названия кнопок и разделов вы увидите в самом боте. Порядок действий такой.</p>
      <Steps>
        <Step title={"Меню сайта"}>на Starstg.uz выберите ссылку «Roblox Gift card». Ссылка открывает @StarsPaymee_bot.</Step>
        <Step title={"Запуск бота"}>откройте бота.</Step>
        <Step title={"Выбор раздела"}>в списке внутри бота выберите раздел Roblox Gift Card.</Step>
        <Step title={"Номинал"}>отметьте нужный номинал или пакет из предложенных.</Step>
        <Step title={"Подтверждение данных"}>введите данные заказа по указанию бота. Пароль, SMS-код или данные для входа в аккаунт не запрашиваются.</Step>
        <Step title={"Подтверждение и оплата"}>в окне заказа проверьте товар и итоговую сумму и завершите оплату в сумах.</Step>
      </Steps>
      <p>Заказ доставляется по порядку, установленному в боте. Сохраните номер заказа: если возникнет проблема, именно с этим номером вы обратитесь в @StarsPaymeeSupport.</p>
      <h2 id="roblox-gift-card-qanday-turlari">Какие виды Roblox Gift Card бывают и чем они отличаются?</h2>
      <p>На <a href={"https://www.roblox.com/giftcards"} target="_blank" rel="noopener noreferrer">официальной странице</a> Roblox объявлены четыре вида подарочной карты. Их состав и способ использования различаются, поэтому сначала полезно определить, какой из них вам нужен.</p>
      <CompareTable
        headers={["Вид", "Состав", "Кому подходит"]}
        rows={[
          ["Физическая карта", "Стоимость выбираете сами и оформляете заказ", "Тем, кто хочет купить в магазине"],
          ["Party Pack", "25 карт по 200 Robux каждая", "Для праздников и групповых подарков"],
          ["Mini Pack", "40 монет Robux по 50 Robux каждая", "Для небольшого поощрения"],
          ["Цифровая карта", "Сумма выбирается, добавляется сообщение, отправка по email", "Когда нужна быстрая доставка"],
        ]}
      />
      <p>Физическая карта есть онлайн и у отдельных розничных продавцов. Mini Pack пока представлен в магазинах Target, а его онлайн-статус обозначен как «скоро». У цифровой карты доставки нет — сообщение приходит по электронной почте.</p>
      <p>Есть разница и между картой и прямым пополнением. Карта выдаётся в виде кода: получатель сам использует код в нужный момент и сам выбирает, на какой аккаунт его ввести. При прямом зачислении на аккаунт сумма сразу попадает на баланс, промежуточного кода нет. Для подарка удобнее карта, для пополнения своего аккаунта — прямой способ.</p>
      <p>Roblox сообщает, что с подарочной картой можно получить до 25% больше Robux. Это периодическая акция: условия и сроки проверяются на официальной странице, воспринимать её как постоянное предложение не стоит.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="rasmiy-roblox-dokonida-qanday-summalar">Какие суммы предлагает официальный магазин Roblox?</h2>
      <p><a href={"https://www.roblox.com/shopgiftcards"} target="_blank" rel="noopener noreferrer">Официальный онлайн-магазин</a> Roblox предлагает два вида карт: цифровую и физическую. Сумма указана в долларах США — от $10 до $500. В качестве быстрых сумм показаны 10, 25, 50 и 100.</p>
      <ul>
        <li>В примерах физических карт приведены карта за $25, Party Pack за $50, карта за $10 и Mini Pack за $20.</li>
        <li>Эти числа взяты с официальной страницы и не являются неизменной величиной — перед покупкой стоит проверить текущее положение.</li>
        <li>Для Узбекистана (UZS) номиналы и цены в сумах Roblox не объявлял; официальный онлайн-магазин показывает только суммы в долларах.</li>
      </ul>
      <p>Поэтому знака равенства «$25 в официальном магазине = та же сумма в боте» не существует. Долларовые суммы относятся к собственному магазину Roblox, а суммы в сумах считаются отдельно для местной покупки.</p>
      <h2 id="ozbekistondan-roblox-gift-card-olish">Можно ли получить Roblox Gift Card из Узбекистана и на что влияет регион?</h2>
      <p>Roblox пишет, что карту можно купить онлайн и у местных розничных продавцов, но список продавцов зависит от региона. В списке указаны Albertsons, Amazon, CVS, Dollar General, Dollar Tree, Family Dollar, Kroger, Target, Walgreens и Walmart — это в основном магазины США, поэтому добраться до них из Узбекистана непрактично.</p>
      <p>Официальная онлайн-продажа зависит от региона. Поэтому утверждать, что «из Узбекистана карта покупается напрямую в официальном магазине Roblox», нельзя. Практический путь — покупка Roblox Gift Card в сумах через Starstg.uz в @StarsPaymee_bot.</p>
      <p>Условия по региону карты и аккаунта проверьте до покупки.</p>
      <h2 id="nominal-va-somdagi-narxni-qayerdan">Где проверить номинал и цену в сумах?</h2>
      <p>Номинал, сумма в сумах и доступные пакеты показываются в боте.</p>
      <Steps>
        <Step title={"Перейти в раздел"}>откройте в боте раздел Roblox Gift Card.</Step>
        <Step title={"Посмотреть список"}>просмотрите список номиналов или пакетов.</Step>
        <Step title={"Выбрать"}>отметьте нужную сумму; итоговая сумма появится в окне оплаты.</Step>
        <Step title={"Проверить"}>прочитайте сумму до подтверждения.</Step>
      </Steps>
      <p>Официальный магазин Roblox работает в долларах ($10–$500), а сумма в сумах в боте считается отдельно — не принимайте одно за другое.</p>
      <h2 id="roblox-gift-card-kodini-qanday">Как ввести код Roblox Gift Card и какие данные никогда не запрашиваются?</h2>
      <p>Код вводится только на официальной странице Roblox. Адрес <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> открывается в браузере.</p>
      <ol>
        <li><b>Браузер</b> — откройте браузер на телефоне или компьютере.</li>
        <li><b>Адрес</b> — перейдите на страницу <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>.</li>
        <li><b>Вход</b> — войдите в свой аккаунт Roblox.</li>
        <li><b>Код</b> — введите код в поле и подтвердите.</li>
        <li>Проверка — посмотрите баланс.</li>
      </ol>
      <p>После ввода кода баланс Robux может показаться не сразу — обновите страницу, иногда нужно несколько секунд. Если и тогда баланс не изменился, перепроверьте, правильно ли введён код и совпадает ли регион аккаунта.</p>
      <p>Пароль, SMS-код, код двухэтапной проверки или другие данные для входа в аккаунт никому не передаются. И ждать такого запроса тоже не нужно. Любой, кто просит код в чате, в личном сообщении или под обещание «бесплатных Robux», — мошенник. Код — это одноразовая ценность: не показывайте его никому.</p>
      <p>Тонкости ввода с телефона подробно описаны в статье <Link href="/blog/roblox-redeem-kod-telefonda-kiritish">Roblox redeem код: куда вводить на телефоне</Link>.</p>
      <h2 id="tolovni-qanday-amalga-oshiraman">Как выполнить оплату?</h2>
      <p>Оплата проходит в сумах, местными способами. Международная карта, крипто-кошелёк или VPN не нужны.</p>
      <CompareTable
        headers={["Способ оплаты", "Пояснение"]}
        rows={[
          ["Перевод на карту UzCard или HUMO", "В сумах, по карте"],
          ["Click, Payme, Uzum", "Онлайн-платёж через приложение"],
          ["Paynet", "Через приложение или терминал, можно наличными"],
          ["Баланс бота", "Из ранее пополненного баланса"],
        ]}
      />
      <p>Перед оплатой проверьте выбранный товар (номинал Roblox Gift Card) и итоговую сумму в окне подтверждения в боте. Номер заказа — основной идентификатор для обращения: он ускоряет запрос в поддержку. Если заказ не выполнен, напишите в @StarsPaymeeSupport именно с этим номером.</p>
      <p>Оплата в боте проходит в узбекских сумах и местными способами — не путайте эти два процесса.</p>
      <h2 id="roblox-gift-card-olishda-qaysi">Какие ошибки встречаются чаще всего при получении Roblox Gift Card?</h2>
      <ul>
        <li><b>Оплата без проверки номинала.</b> Сумма в окне оплаты может отличаться от ожидаемой — читайте до подтверждения.</li>
        <li><b>Игнорирование региона и валюты.</b> Регион, для которого выпущена карта, и регион аккаунта могут не совпадать.</li>
        <li><b>Попытка ввести код в стороннем приложении.</b> Код вводится только на официальной странице roblox.com/redeem.</li>
        <li><b>Ввод кода на другом аккаунте.</b> После ввода код на другой аккаунт не переносится — сначала проверьте, тот ли это аккаунт.</li>
        <li><b>Показ кода постороннему.</b> Код — одноразовая ценность, не отдавайте его никому.</li>
        <li><b>Доверие тому, кто просит пароль, SMS-код или код 2FA.</b> Для покупки Roblox эти данные не нужны никогда.</li>
        <li><b>Отсутствие номера заказа.</b> При проблеме поддержке нужен именно этот номер.</li>
        <li><b>Вера в обещание «бесплатных Robux».</b> Такие предложения обычно заканчиваются потерей аккаунта.</li>
      </ul>
      <h2 id="nimadan-boshlash-kerak-qisqa-tartib">С чего начать: короткий порядок действий</h2>
      <p>Сначала найдите в боте раздел Roblox Gift Card и посмотрите доступный номинал и сумму в сумах. Затем подтвердите заказ по указанию бота: пароль и данные для входа в аккаунт не запрашиваются. Завершите оплату в сумах; заказ доставляется в порядке, установленном в боте. Код вводите сами только на странице <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> и проверяйте баланс через профиль.</p>
      <p>О сравнении цен на Robux и пакеты читайте в статье <Link href="/blog/robux-narxi-paketlar-somda">Цена Robux: пакеты в сумах</Link>, о пути покупки в Узбекистане — в статье <Link href="/blog/robux-sotib-olish-ozbekistonda">Купить Robux в Узбекистане</Link>, об общем порядке пополнения игрового аккаунта — в статье <Link href="/blog/oyin-hisobini-toldirish">Пополнение игрового аккаунта</Link>.</p>
      <p>Заказ — через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Перед оплатой проверьте выбранный товар и сумму. Если есть вопросы, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> с номером заказа.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://www.roblox.com/giftcards", label: "Buy Roblox & Robux Gift Cards Online" },
          { href: "https://www.roblox.com/shopgiftcards", label: "Roblox" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Я перешёл с сайта StarsTG в бота. Где выбрать карту Roblox?", answer: "Внутри бота есть раздел Roblox Gift Card: ссылка «Roblox Gift card» в меню сайта открывает @StarsPaymee_bot, а раздел выбирается уже в боте. Отдельной страницы Roblox на сайте нет." },
  { question: "На сайте Starstg.uz есть страница Roblox или всё решается в боте?", answer: "Отдельной страницы для Roblox на сайте нет. Ссылка в меню открывает бота; номинал, цена и заказ решаются в боте." },
  { question: "Нужен ли для Roblox Gift Card пароль аккаунта или SMS-код?", answer: "Нет. Пароль, SMS-код или данные для входа в аккаунт не запрашиваются; порядок заказа указан в боте." },
  { question: "Где в боте видны номиналы Roblox Gift Card и цена в сумах?", answer: "В окне заказа: после входа в раздел показывается список пакетов и итоговая сумма. Цена указана в боте, поэтому проверьте её до оплаты." },
  { question: "Можно ли ввести код Roblox Gift Card с телефона?", answer: "Да, код вводится в браузере на официальной странице roblox.com/redeem." },
  { question: "Какие виды подарочной карты Roblox существуют?", answer: "Объявлены четыре вида: физическая карта, Party Pack, Mini Pack и цифровая карта. Они различаются составом и способом доставки." },
  { question: "Можно ли купить Roblox Gift Card из Узбекистана?", answer: "Для покупки в сумах используется @StarsPaymee_bot через Starstg.uz. Официальный магазин Roblox работает в долларах и имеет ограничения по региону." },
  { question: "Как регион и валюта карты влияют на аккаунт?", answer: "Условия по региону карты и аккаунта проверьте до покупки." },
  { question: "Какими способами проходит оплата и нужна ли международная карта?", answer: "Оплата в сумах: перевод на карту UzCard или HUMO, Click, Payme, Uzum, Paynet или баланс бота. Международная карта, крипто-кошелёк и VPN не нужны." },
  { question: "Что делать, если заказ не выполнен или код не работает?", answer: "Обратитесь в @StarsPaymeeSupport с номером заказа. Если код не работает, сначала проверьте, правильно ли он введён и совпадает ли регион." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>On Starstg.uz, the Roblox Gift Card flow starts from the site menu. The “Roblox Gift card” link opens @StarsPaymee_bot; inside the bot you choose the Roblox Gift Card section, select a denomination, and pay in soums. The code arrives through the bot. Redeem it only on Roblox’s official page. Below is the path from menu to order, how to check the amount, and how to use the code safely.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#starspaymee-botida-roblox-gift-card", label: "Where do I find the Roblox Gift Card section in the StarsPaymee bot?" },
          { href: "#roblox-gift-card-qanday-turlari", label: "What types of Roblox Gift Cards exist, and how do they differ?" },
          { href: "#rasmiy-roblox-dokonida-qanday-summalar", label: "What amounts are offered in the official Roblox store?" },
          { href: "#ozbekistondan-roblox-gift-card-olish", label: "Can I get a Roblox Gift Card from Uzbekistan, and why does region matter?" },
          { href: "#nominal-va-somdagi-narxni-qayerdan", label: "Where do I check the denomination and the soum price?" },
          { href: "#roblox-gift-card-kodini-qanday", label: "How do I redeem a Roblox Gift Card code, and what information is never asked for?" },
          { href: "#tolovni-qanday-amalga-oshiraman", label: "How do I make the payment?" },
          { href: "#roblox-gift-card-olishda-qaysi", label: "What mistakes are common when getting a Roblox Gift Card?" },
          { href: "#nimadan-boshlash-kerak-qisqa-tartib", label: "What should I start with: a short order" },
        ]}
      />
      <h2 id="starspaymee-botida-roblox-gift-card">Where do I find the Roblox Gift Card section in the StarsPaymee bot?</h2>
      <p>Starstg.uz has no separate page for Roblox. When you tap “Roblox Gift card” in the site menu, the bot opens; everything else happens inside it. In Telegram, this section is used to get Robux or a Roblox card — you don’t need to look elsewhere.</p>
      <p>You’ll see the button and section names inside the bot. The order is:</p>
      <Steps>
        <Step title={"Site menu"}>On Starstg.uz, select “Roblox Gift card.” The link opens @StarsPaymee_bot.</Step>
        <Step title={"Start the bot"}>Open the bot.</Step>
        <Step title={"Select section"}>From the bot’s list, choose Roblox Gift Card.</Step>
        <Step title={"Denomination"}>Pick the amount or package you need.</Step>
        <Step title={"Confirm details"}>Enter the order details as instructed in the bot. You are not asked for a password, SMS code, or account login.</Step>
        <Step title={"Confirm and pay"}>In the order window, check the product and final amount, then complete payment in soums.</Step>
      </Steps>
      <p>The order is delivered according to the bot’s procedure. Save the order number: if something goes wrong, you’ll contact @StarsPaymeeSupport with that number.</p>
      <h2 id="roblox-gift-card-qanday-turlari">What types of Roblox Gift Cards exist, and how do they differ?</h2>
      <p>Roblox’s <a href={"https://www.roblox.com/giftcards"} target="_blank" rel="noopener noreferrer">official page</a> lists four types of gift cards. Their contents and use differ, so it helps to decide which one you need first.</p>
      <CompareTable
        headers={["Type", "Contents", "Best for"]}
        rows={[
          ["Physical card", "You choose the value and place an order", "Someone who wants to buy in a store"],
          ["Party Pack", "25 cards worth 200 Robux each", "Holidays and group gifts"],
          ["Mini Pack", "40 Robux coins worth 50 Robux each", "Small rewards"],
          ["Digital card", "Choose an amount, add a message, deliver by email", "When you need fast delivery"],
        ]}
      />
      <p>Physical cards are available online and at select retailers. Mini Pack is currently in Target stores, while its online status is listed as “coming soon.” A digital card has no shipping — the message goes by email.</p>
      <p>There is also a difference between a card and a direct top-up. A card comes as a code: the recipient uses it when they want and chooses which account to redeem it on. With a direct account top-up, the amount goes straight to the balance, with no code in between. A card is more convenient for a gift; a direct method is for topping up your own account.</p>
      <p>Roblox has announced that you can get up to 25% more Robux with a gift card. This is a periodic promotion: check its terms and dates on the official page; don’t treat it as a permanent offer.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="rasmiy-roblox-dokonida-qanday-summalar">What amounts are offered in the official Roblox store?</h2>
      <p>Roblox’s <a href={"https://www.roblox.com/shopgiftcards"} target="_blank" rel="noopener noreferrer">official online store</a> offers two card types: digital and physical. The amount is set in US dollars, from $10 to $500. Quick amounts shown are 10, 25, 50, and 100.</p>
      <ul>
        <li>Physical card examples include a $25 card, $50 Party Pack, $10 card, and $20 Mini Pack.</li>
        <li>These figures come from the official page and are not fixed values — check the current state before buying.</li>
        <li>Roblox has not announced denominations or prices in Uzbek soums (UZS); the official online store shows only dollar amounts.</li>
      </ul>
      <p>So there is no equation “$25 in the official store = the same amount in the bot.” Dollar amounts are for Roblox’s own store, while soum amounts for local purchases are calculated separately.</p>
      <h2 id="ozbekistondan-roblox-gift-card-olish">Can I get a Roblox Gift Card from Uzbekistan, and why does region matter?</h2>
      <p>Roblox says gift cards can be bought online and from local retailers, but the retailer list varies by region. The list includes Albertsons, Amazon, CVS, Dollar General, Dollar Tree, Family Dollar, Kroger, Target, Walgreens, and Walmart — mostly US stores, so visiting them from Uzbekistan isn’t practical.</p>
      <p>Official online sales vary by region. That’s why you can’t state firmly that “you can buy directly from the official Roblox store from Uzbekistan.” The practical route is a soum purchase: getting a Roblox Gift Card through Starstg.uz in @StarsPaymee_bot.</p>
      <p>Check the card and account region terms before buying.</p>
      <h2 id="nominal-va-somdagi-narxni-qayerdan">Where do I check the denomination and the soum price?</h2>
      <p>The denomination, soum amount, and available packages are shown in the bot.</p>
      <Steps>
        <Step title={"Go to the section"}>Open Roblox Gift Card in the bot.</Step>
        <Step title={"View the list"}>Look through the denomination or package list.</Step>
        <Step title={"Choose"}>Select the amount you need; the final amount appears in the payment window.</Step>
        <Step title={"Check"}>Read the amount before confirming.</Step>
      </Steps>
      <p>The official Roblox store uses dollars ($10–$500), while the soum amount in the bot is calculated separately — don’t treat them as the same.</p>
      <h2 id="roblox-gift-card-kodini-qanday">How do I redeem a Roblox Gift Card code, and what information is never asked for?</h2>
      <p>The code is redeemed only on Roblox’s official page. Open <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> in a browser.</p>
      <ol>
        <li><b>Browser</b> — Open a browser on your phone or computer.</li>
        <li><b>Address</b> — Go to <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>.</li>
        <li><b>Sign in</b> — Log in to your Roblox account.</li>
        <li><b>Code</b> — Enter the code in the field and confirm.</li>
        <li>Check — Look at your balance.</li>
      </ol>
      <p>After the code is entered, the Robux balance may not appear immediately — refresh the page; sometimes a few seconds are needed. If the balance still hasn’t changed, check again that the code was entered correctly and that your account region matches.</p>
      <p>Never give anyone your password, SMS code, two-factor authentication code, or any other account login information. You shouldn’t expect such a request either. Anyone who asks for a code in a chat, DM, or with a “free Robux” promise is a scammer. A code is a one-time value: don’t show it to anyone.</p>
      <p>Phone redemption details are covered in <Link href="/blog/roblox-redeem-kod-telefonda-kiritish">Roblox redeem code: where to enter it on a phone?</Link>.</p>
      <h2 id="tolovni-qanday-amalga-oshiraman">How do I make the payment?</h2>
      <p>Payment is made in soums with local methods. You don’t need an international card, crypto wallet, or VPN.</p>
      <CompareTable
        headers={["Payment method", "Note"]}
        rows={[
          ["Transfer to UzCard or HUMO card", "In soums, by card"],
          ["Click, Payme, Uzum", "Online payment in the app"],
          ["Paynet", "Via app or terminal, cash is also possible"],
          ["Bot balance", "From a previously topped-up balance"],
        ]}
      />
      <p>Before paying, check the selected product (Roblox Gift Card denomination) and the final amount in the bot’s confirmation window. The order number is the main identifier for support: it speeds up a help request. If the order isn’t completed, message @StarsPaymeeSupport with that number.</p>
      <p>Payment in the bot is in Uzbek soums and with local methods — don’t mix up these two processes.</p>
      <h2 id="roblox-gift-card-olishda-qaysi">What mistakes are common when getting a Roblox Gift Card?</h2>
      <ul>
        <li><b>Paying without checking the denomination.</b> The amount in the payment window may differ from what you expected — read it before confirming.</li>
        <li><b>Ignoring region and currency.</b> The card’s region and your account region may not match.</li>
        <li><b>Trying to enter the code in a third-party app.</b> The code is redeemed only on the official roblox.com/redeem page.</li>
        <li><b>Entering the code into another account.</b> Once redeemed, the code cannot be moved to another account — check the account first.</li>
        <li><b>Showing the code to someone.</b> The code is a one-time value; don’t give it to anyone.</li>
        <li><b>Trusting someone who asks for a password, SMS code, or 2FA code.</b> These details are never needed for a Roblox purchase.</li>
        <li><b>Not saving the order number.</b> If a problem appears, support will need exactly that number.</li>
        <li><b>Believing a “free Robux” promise.</b> Such offers usually end with losing your account.</li>
      </ul>
      <h2 id="nimadan-boshlash-kerak-qisqa-tartib">What should I start with: a short order</h2>
      <p>First, find the Roblox Gift Card section in the bot and look at the available denomination and soum amount. Then confirm the order according to the bot’s instructions: no password or account login information is requested. Complete payment in soums; the order is delivered according to the bot’s procedure. Enter the code yourself only on <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> and check the balance in your profile.</p>
      <p>For comparing Robux and package prices, see <Link href="/blog/robux-narxi-paketlar-somda">Robux prices: packages in soums</Link>; for the buying route in Uzbekistan, see <Link href="/blog/robux-sotib-olish-ozbekistonda">Buying Robux in Uzbekistan</Link>; for the general process of topping up a game account, see <Link href="/blog/oyin-hisobini-toldirish">Topping up a game account</Link>.</p>
      <p>Order via <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Before paying, check the selected product and amount. If you have questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://www.roblox.com/giftcards", label: "Buy Roblox & Robux Gift Cards Online" },
          { href: "https://www.roblox.com/shopgiftcards", label: "Roblox" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I moved from the Starstg.uz site to the bot. Where do I choose the Roblox card?", answer: "The bot has a Roblox Gift Card section: the “Roblox Gift card” link in the site menu opens @StarsPaymee_bot, and the section itself is selected inside the bot. There is no separate Roblox page on the site." },
  { question: "Is there a Roblox page on Starstg.uz, or is everything handled in the bot?", answer: "There is no separate page for Roblox on the site. The menu link opens the bot; the denomination, price, and order are handled in the bot." },
  { question: "Does a Roblox Gift Card require an account password or SMS code?", answer: "No. You are not asked for a password, SMS code, or account login information; the order procedure is shown in the bot." },
  { question: "Where can I see the Roblox Gift Card denominations and soum price in the bot?", answer: "In the order window: after entering the section, you see the package list and the final amount. The price is shown in the bot, so check it before paying." },
  { question: "Can I enter a Roblox Gift Card code on my phone?", answer: "Yes, the code is redeemed in a browser on the official roblox.com/redeem page." },
  { question: "What types of Roblox gift cards are there?", answer: "Four types are listed: physical card, Party Pack, Mini Pack, and digital card. They differ in contents and delivery method." },
  { question: "Can I buy a Roblox Gift Card from Uzbekistan?", answer: "For a soum purchase, use @StarsPaymee_bot through Starstg.uz. The official Roblox store works in dollars and has region restrictions." },
  { question: "How do the card region and currency affect the account?", answer: "Check the card and account region terms before buying." },
  { question: "What payment methods are available, and do I need an international card?", answer: "Payment is in soums: transfer to a UzCard or HUMO card, Click, Payme, Uzum, Paynet, or bot balance. No international card, crypto wallet, or VPN is needed." },
  { question: "What should I do if the order isn’t completed or the code doesn’t work?", answer: "Contact @StarsPaymeeSupport with your order number. If the code doesn’t work, first check that it was entered correctly and that the region matches." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 314,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  keywords: ["starspaymee roblox","starspaymee botida roblox gift card","telegramda robux olish","roblox gift karta bot","roblox gift card sotib olish","roblox gift card kodini kiritish","роблокс гифт карта узбекистан","робукс через телеграм бот","roblox gift card qayerdan olinadi","starspaymee роблокс","roblox sovg'a kartasi narxi","roblox gift card uzs"],
  howToSteps: [
    { name: "Sayt menyusi", text: "Starstg.uz’da «Roblox Gift card» havolasini tanlang. Havola @StarsPaymee_bot’ni ochadi." },
    { name: "Botni ishga tushirish", text: "botni oching." },
    { name: "Bo‘limni tanlash", text: "bot ichidagi ro‘yxatdan Roblox Gift Card bo‘limini tanlang." },
    { name: "Nominal", text: "taklif qilingan nominal yoki paketlardan keraklisini belgilang." },
    { name: "Ma’lumotni tasdiqlash", text: "botdagi ko‘rsatmaga muvofiq buyurtma ma’lumotlarini kiriting. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi." },
    { name: "Tasdiqlash va to‘lov", text: "buyurtma oynasida mahsulot va yakuniy summani tekshirib, to‘lovni so‘mda yakunlang." },
  ],
  locales: {
    uz: {
      title: "StarsPaymee Roblox Gift Card: botda 6 qadamda olish",
      excerpt: "Roblox Gift Card bo‘limi Starstg.uz menyusidagi havola orqali @StarsPaymee_bot’da ochiladi: nominal tanlanadi, kod esa roblox.com/redeem sahifasida kiritiladi.",
      metaTitle: "StarsPaymee Roblox Gift Card: botda 6 qadamda olish",
      metaDescription: "Roblox Gift Card bo‘limi Starstg.uz menyusidagi havola orqali @StarsPaymee_bot’da ochiladi: nominal tanlanadi, kod esa roblox.com/redeem sahifasida kiritiladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Roblox Gift Card в StarsPaymee: 6 шагов в боте",
      excerpt: "Раздел Roblox Gift Card открывается в @StarsPaymee_bot по ссылке из меню Starstg.uz: номинал выбирается, а код вводится на странице roblox.com/redeem.",
      metaTitle: "Roblox Gift Card в StarsPaymee: 6 шагов в боте",
      metaDescription: "Раздел Roblox Gift Card открывается в @StarsPaymee_bot по ссылке из меню Starstg.uz: номинал выбирается, а код вводится на странице roblox.com/redeem.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "StarsPaymee Roblox Gift Card: 6 Steps in the Bot",
      excerpt: "The Roblox Gift Card section opens through the Starstg.uz menu link in @StarsPaymee_bot: you choose a denomination, and the code is entered on the roblox.com/redeem page.",
      metaTitle: "StarsPaymee Roblox Gift Card: 6 Steps in the Bot",
      metaDescription: "The Roblox Gift Card section opens through the Starstg.uz menu link in @StarsPaymee_bot: you choose a denomination, and the code is entered on the…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
