import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "standoff-2-gold-sotib-olish";

/**
 * Standoff 2 Gold sotib olish: telefonda birinchi xarid nimadan boshlanadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-10): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telefonda birinchi marta Gold olmoqchi bo'lgan O'zbekistondagi Standoff 2 o'yinchisi (ko'pincha o'smir yoki ota-ona) so'mda qanday to'lashni, nimadan boshlashni va Gold qachon tushishini «standoff 2 gold sotib olish», «standoff 2 danat» so'zlari bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-10):
 *   https://standoff2.com/en/eula.html
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Standoff 2 Gold sotib olish yetishmayotgan miqdorni hisoblashdan boshlanadi. Masalan, ko‘zingiz tushgan skin 250 Gold tursa va balansingizda 190 G bo‘lsa, sizga yana 60 G kerak. Keyin shu miqdorni qoplaydigan paketning so‘mdagi narxini ko‘rasiz. Shunda qancha Gold kelishini ham, kartangizdan qancha pul yechilishini ham to‘lovdan oldin bilasiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#standoff-2-gold-sotib-olish", label: "Standoff 2 Gold sotib olish uchun telefonda nimadan boshlash kerak?" },
          { href: "#qancha-gold-kerakligini-qanday-hisoblaysiz", label: "Qancha Gold kerakligini qanday hisoblaysiz?" },
          { href: "#oyinchi-id-nima-va-gold", label: "O‘yinchi ID nima va Gold kimning hisobiga tushadi?" },
          { href: "#starspaymee-botda-buyurtma-qanday-beriladi", label: "@StarsPaymee_bot’da buyurtma qanday beriladi: paketdan balansgacha" },
          { href: "#somda-qanday-tolanadi-va-narxni", label: "So‘mda qanday to‘lanadi va narxni qayerda ko‘rasiz?" },
          { href: "#gold-qachon-tushadi-va-kechiksa", label: "Gold qachon tushadi va kechiksa nima qilish kerak?" },
          { href: "#oyinning-rasmiy-shartlari-nima-deydi", label: "O‘yinning rasmiy shartlari nima deydi?" },
          { href: "#farzand-gold-sorasa-ota-ona", label: "Farzand Gold so‘rasa, ota-ona nimani tekshirishi kerak?" },
          { href: "#gold-xaridida-qaysi-sorovlar-aldov", label: "Gold xaridida qaysi so‘rovlar aldov belgisi?" },
        ]}
      />
      <p>@StarsPaymee_bot’da buyurtma avtomatik bajariladi: to‘lov tasdiqlangach, Gold odatda 5 daqiqa ichida o‘yin balansiga tushadi. To‘lashdan oldin to‘g‘ri profilga kirganingizni va hozirgi balansni tekshiring, keyin uni tanlagan paketingiz bilan solishtiring. Gold kechiksa, buyurtma raqami kerak bo‘ladi, shuning uchun uni saqlab qo‘ying.</p>
      <h2 id="standoff-2-gold-sotib-olish">Standoff 2 Gold sotib olish uchun telefonda nimadan boshlash kerak?</h2>
      <p>Botni ochishdan oldin telefonda uchta ishni bajaring. Ular ikki-uch daqiqa oladi, lekin keyingi xatolarning ko‘pini oldini oladi.</p>
      <ul>
        <li><b>Gold balansini yozib qo‘ying.</b> O‘yinga kirib, hozir hisobingizda qancha Gold borligini ko‘ring. Xariddan keyin aynan shu raqam bilan solishtirasiz.</li>
        <li><b>O‘yinchi ID’ni ko‘chirib oling.</b> Gold aynan shu raqamga tushadi. ID’ni qo‘lda yozmang, nusxa oling.</li>
        <li><b>Maqsadni aniqlang.</b> Nima olmoqchisiz va u o‘yinda necha Gold turadi? Skin va bozordagi narxlar tez-tez o‘zgaradi, shuning uchun narxni boshqa joydan emas, o‘yinning o‘zidan ko‘ring.</li>
      </ul>
      <p>Gold uchun faqat o‘yinchi ID kerak. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi. Kimdir «danat» tashlab berish uchun shularni so‘rasa, bu xavfli belgi. Bu haqda pastda batafsil yozilgan.</p>
      <h2 id="qancha-gold-kerakligini-qanday-hisoblaysiz">Qancha Gold kerakligini qanday hisoblaysiz?</h2>
      <p>Hisob oddiy: <b>kerakli Gold = buyumning Gold’dagi narxi − balansdagi Gold</b>. Natijani qoplaydigan eng kichik paketni tanlaysiz.</p>
      <p>Quyidagi raqamlarning hammasi shartli misol. Haqiqiy paketlar ro‘yxati botda turadi.</p>
      <CompareTable
        headers={["Buyum narxi (masalan)", "Balansda", "Yetishmaydi", "Qanday paket qidiriladi"]}
        rows={[
          ["250 G", "190 G", "60 G", "Kamida 60 G beradigan eng kichik paket"],
          ["500 G", "120 G", "380 G", "Kamida 380 G beradigan paket"],
          ["1 000 G", "0 G", "1 000 G", "1 000 G yoki undan kattaroq paket"],
        ]}
      />
      <p>Yetishmagan miqdordan sal kattaroq paket olish xato emas. Ortib qolgan Gold balansda qoladi va keyingi xaridda ishlatiladi. Masalan, 60 G yetmayotganda 100 G’lik paket olsangiz (bu ham shartli hajm), xariddan keyin hisobingizda 40 G qoladi.</p>
      <p>Standoff 2 Gold’ning so‘mdagi narxi bu maqolada yozilmagan: <b>narx botda ko‘rsatiladi</b>. Paketni tanlaganingizda yakuniy summa ham chiqadi. Boshqa sotuvchilarning narxiga emas, shu summaga qarab qaror qiling.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="oyinchi-id-nima-va-gold">O‘yinchi ID nima va Gold kimning hisobiga tushadi?</h2>
      <p>Gold buyurtmaga yozilgan o‘yinchi ID’ga tushadi. Bitta raqam xato bo‘lsa, Gold boshqa o‘yinchiga ketishi mumkin.</p>
      <p>Nik bilan ID’ni adashtirmang. Nikni o‘zgartirish mumkin, ID esa akkauntni aniqlaydi. ID’ni o‘yindagi profilingizdan ko‘chirib oling. Topa olmasangiz, @StarsPaymeeSupport’dan so‘rang. Taxmin bilan raqam yozmang.</p>
      <p>Ko‘p uchraydigan holatlar:</p>
      <ul>
        <li><b>Do‘st yoki uka uchun olyapsiz.</b> ID’ni undan yozma ravishda so‘rang: chatga yozib yuborsin, siz nusxa olasiz. To‘lashdan oldin raqamni u bilan yana bir bor solishtiring.</li>
        <li><b>Bitta telefonda ikki akkaunt bor.</b> O‘yinda hozir qaysi akkaunt ochiq ekanini tekshiring. Ikkinchi akkauntning ID’sini yozsangiz, Gold o‘sha yerga tushadi.</li>
        <li><b>ID’ni skrinshotdan ko‘chiryapsiz.</b> 1 bilan 7 yoki 0 bilan 8 oson adashadi. Imkon bo‘lsa, matn sifatida nusxa oling.</li>
      </ul>
      <h2 id="starspaymee-botda-buyurtma-qanday-beriladi">@StarsPaymee_bot’da buyurtma qanday beriladi: paketdan balansgacha</h2>
      <p>Quyida buyurtmaning butun yo‘li paket tanlashdan balansni tekshirishgacha ketma-ket berilgan. Botdagi tugmalar nomi o‘zgarib turishi mumkin, shuning uchun bo‘limlar umumiy nomi bilan yozilgan.</p>
      <Steps>
        <Step title={"Botni oching"}>Telegram’da <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> ni toping. Username’ni harfma-harf tekshiring: o‘xshash nomli botlar bo‘lishi mumkin.</Step>
        <Step title={"Standoff 2 bo‘limini tanlang"}>botdagi o‘yinlar ro‘yxatidan.</Step>
        <Step title={"O‘yinchi ID’ni qo‘ying"}>avval ko‘chirib olgan raqamingizni. Bu bosqichda parol yoki kod so‘ralmaydi.</Step>
        <Step title={"Paketni tanlang"}>yuqoridagi hisob bo‘yicha. So‘mdagi narx shu yerda ko‘rinadi.</Step>
        <Step title={"Buyurtmani tekshiring"}>ID, paket hajmi va summani yana bir bor ko‘zdan kechiring.</Step>
        <Step title={"So‘mda to‘lang"}>to‘lov oynasidagi usullardan birini tanlang.</Step>
        <Step title={"Buyurtma raqamini saqlang"}>skrinshot oling yoki yozib qo‘ying.</Step>
        <Step title={"O‘yinda balansni tekshiring"}>5 daqiqadan keyin o‘yinni oching. Yangi balans birinchi bosqichda yozib qo‘ygan raqamingizdan paket hajmicha ko‘p bo‘lishi kerak.</Step>
      </Steps>
      <p>Hisob tayyor bo‘lsa: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <p>Boshqa o‘yinlar hisobini to‘ldirishning umumiy tartibi <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida bor.</p>
      <h2 id="somda-qanday-tolanadi-va-narxni">So‘mda qanday to‘lanadi va narxni qayerda ko‘rasiz?</h2>
      <p>To‘lov so‘mda qilinadi. Xalqaro karta, kripto hamyon yoki VPN kerak emas. StarsPaymee to‘lov oynasida odatda quyidagi usullar bo‘ladi. Standoff 2 buyurtmasida aynan qaysilari chiqishini to‘lov oynasida ko‘rasiz.</p>
      <CompareTable
        headers={["To‘lov usuli", "Kimga qulay", "Nimaga e’tibor berish kerak"]}
        rows={[
          ["QR code bilan to‘lash", "UzCard yoki HUMO kartasi bor bank ilovasi foydalanuvchisiga", "Faqat UzCard/HUMO, usul haqisiz. QR rasmini saqlab, bank ilovasidagi QR skanerda «Galereya» orqali ochasiz. Aynan ko‘rsatilgan summani to‘lang. QR muddati tugasa, yangi buyurtma oching"],
          ["Click, Payme, Uzum Bank", "Shu ilovalardan birida to‘lashga o‘rganganlarga", "Usul haqi bo‘lsa, tasdiqlash oynasida alohida qatorda ko‘rinadi"],
          ["Paynet", "Naqd pul bilan to‘lamoqchi bo‘lganlarga", "Paynet ilovasida yoki terminalida to‘lanadi"],
          ["Bot balansi", "Botda oldindan balans to‘ldirganlarga", "Qo‘shimcha haq olinmaydi"],
        ]}
      />
      <p>Yakuniy summa to‘lovdan oldin ko‘rsatiladi. Usul haqi bo‘lsa, u shu summada alohida qatorda turadi. Bir xil paket uchun usullar orasidagi farqni shu qatorga qarab solishtirasiz.</p>
      <p>Do‘konda Gold’ni Telegram Stars bilan to‘lab bo‘lmaydi, Stars’ni Gold’ga almashtirish ham yo‘q. So‘mdagi usullardan birini tanlang.</p>
      <h2 id="gold-qachon-tushadi-va-kechiksa">Gold qachon tushadi va kechiksa nima qilish kerak?</h2>
      <p>StarsPaymee’da to‘lov tasdiqlangach, Gold odatda 5 daqiqa ichida avtomatik ravishda o‘yin balansiga tushadi. Vaqt to‘lov tasdiqlangan paytdan sanaladi: bankning «pul yechildi» xabari undan oldinroq kelishi mumkin. Kechiksa, shu tartibda harakat qiling:</p>
      <Steps>
        <Step title={"Bir necha daqiqa kuting"}>keyin o‘yinni to‘liq yopib, qayta ochib ko‘ring.</Step>
        <Step title={"Akkauntni tekshiring"}>o‘yindagi ID buyurtmadagi ID bilan bir xilmi?</Step>
        <Step title={"Buyurtma holatini ko‘ring"}>botda.</Step>
        <Step title={"Qayta to‘lamang"}>ikkinchi to‘lov birinchisini tezlashtirmaydi, faqat pul ikki marta yechiladi.</Step>
        <Step title={"Yordamga yozing"}><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> ga buyurtma raqami, o‘yinchi ID va to‘lov chekini yuboring.</Step>
      </Steps>
      <p>Murojaat qisqa va aniq bo‘lsin. Masalan: «Buyurtma raqami …, ID …, to‘lov … so‘m, Gold tushmadi». Shunda ma’lumotni qayta-qayta so‘rab o‘tirishmaydi.</p>
      <p>Ikki holatni farqlang. Agar o‘yindagi ID buyurtmadagidan farq qilsa, muammo kechikishda emas, xato ID’da. Buni murojaatda darhol ayting. Agar ID bir xil bo‘lsa-yu, balans o‘zgarmagan bo‘lsa, bu odatdagi kechikish yoki texnik nosozlik: chek va buyurtma raqami bilan kutib turing.</p>
      <h2 id="oyinning-rasmiy-shartlari-nima-deydi">O‘yinning rasmiy shartlari nima deydi?</h2>
      <Notice label={"Muhim"}>StarsPaymee — mustaqil servis, Standoff 2 ishlab chiquvchisi Axlebolt nomidan ish ko‘rmaydi.</Notice>
      <p>Standoff 2 foydalanish shartlarida to‘lovlarga oid bandlar bor (tekshirilgan: 2026-12-10):</p>
      <ul>
        <li>Qo‘shimcha imkoniyatlar (Additional Features) xaridi yakuniy hisoblanadi: puli qaytarilmaydi va boshqasiga almashtirilmaydi (5.6-band).</li>
        <li>Qonun talab qilgan holatlardan tashqari, barcha to‘lov va yig‘imlar qaytarilmaydi (10.3-band).</li>
      </ul>
      <p>Shartlarda xaridlarga oid boshqa bandlar ham bor. Xarid qilishdan oldin to‘liq matnni o‘zingiz o‘qib chiqing: <a href={"https://standoff2.com/en/eula.html"} target="_blank" rel="noopener noreferrer">Standoff 2 foydalanish shartlari</a>.</p>
      <p>Amalda bundan bitta xulosa chiqadi: to‘lovdan keyin pulni qaytarib olishga tayanmang. Shuning uchun ID va paketni to‘lovdan oldin tekshiring.</p>
      <h2 id="farzand-gold-sorasa-ota-ona">Farzand Gold so‘rasa, ota-ona nimani tekshirishi kerak?</h2>
      <p>Shartlarga ko‘ra, voyaga yetmagan o‘yinchi ota-onasi yoki vasiysini shartlarni o‘qib, rozilik berishga taklif qilishi kerak (1.1-band). Voyaga yetmagan bolaning barcha harakatlari uchun ota-ona yuridik va moliyaviy javobgar (1.3-band; tekshirilgan: 2026-12-10).</p>
      <p>Farzandingiz Gold so‘rasa, shularni bajaring:</p>
      <ul>
        <li><b>Buyumning o‘zini ko‘ring.</b> Bola nima olmoqchi va u o‘yinda necha Gold turishini birga tekshiring.</li>
        <li><b>ID’ni birga solishtiring.</b> Raqamni farzandingizning o‘yindagi profilidan oling.</li>
        <li><b>To‘lovni o‘zingiz qiling.</b> O‘zingizning bank ilovangiz yoki Paynet orqali to‘lang, kartangiz ma’lumotini bolaga bermang.</li>
        <li><b>Buyurtma raqamini saqlang.</b> Muammo chiqsa, yordamga siz yozasiz.</li>
        <li><b>Oylik chegara belgilang.</b> Oyiga qancha so‘m sarflash mumkinligini oldindan kelishib oling.</li>
      </ul>
      <p>Bola chatda «ID’ing bilan parolingni ber, Gold tashlab beraman» degan xabar olsa, bu aldov ekanini tushuntiring. Farzand Telegram Stars so‘raganda nima qilish kerakligi <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">ota-onalar uchun alohida maqolada</Link> yozilgan.</p>
      <h2 id="gold-xaridida-qaysi-sorovlar-aldov">Gold xaridida qaysi so‘rovlar aldov belgisi?</h2>
      <p>Gold uchun parol, SMS kod, 2FA kodi yoki Google, Apple, Facebook kirish ma’lumoti hech kimga kerak emas. Faqat o‘yinchi ID kerak. Shundan kelib chiqib, aldov belgilari:</p>
      <ul>
        <li>«Tekin Gold» generatori yoki «ID’ingni yoz, Gold yutib olasan» degan sayt.</li>
        <li>«Akkauntingga kirib, Gold’ni o‘zim tashlab beraman» degan taklif.</li>
        <li>Juda arzon narx va oldindan pulni shaxsiy kartaga o‘tkazish talabi.</li>
        <li>Nomi tanish botga o‘xshash, lekin bir-ikki harfi boshqacha bot yoki havola.</li>
        <li>O‘zini «admin» deb tanishtirib, shaxsiy xabarga birinchi bo‘lib yozgan odam.</li>
      </ul>
      <p>Xarid faqat @StarsPaymee_bot’da, yordam faqat @StarsPaymeeSupport’da beriladi. Boshqa joydan yozgan «admin»ga javob bermang.</p>
      <p>Roblox uchun birinchi xarid qanday boshlanishi <Link href="/blog/robux-sotib-olish-ozbekistonda">Robux sotib olish</Link> maqolasida, Free Fire olmosi haqida esa <Link href="/blog/free-fire-olmos-sotib-olish">Free Fire olmos sotib olish</Link> maqolasida yozilgan.</p>
      <p>Balans va ID’ni tekshirib, kerakli miqdorni hisoblagan bo‘lsangiz: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://standoff2.com/en/eula.html", label: "Terms of Use and the Rules of the Game" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Birinchi marta Gold olmoqchiman, telefonda nimadan boshlay?", answer: "O‘yinga kirib, hozirgi Gold balansingizni va o‘yinchi ID’ingizni yozib oling. Keyin olmoqchi bo‘lgan buyumingizga yana qancha Gold yetishmasligini hisoblang va shundan keyingina botda paket tanlang." },
  { question: "Standoff 2 Gold’ni so‘mda qayerdan sotib olsa bo‘ladi?", answer: "@StarsPaymee_bot’dagi Standoff 2 bo‘limida o‘yinchi ID bo‘yicha so‘mda olish mumkin. Paketlar va yakuniy summa to‘lovdan oldin botda ko‘rsatiladi." },
  { question: "Gold olish uchun parol yoki SMS kod berish kerakmi?", answer: "Yo‘q, faqat o‘yinchi ID kerak. Parol, SMS kod yoki Google va Apple kirish ma’lumotini so‘ragan odamga hech narsa bermang." },
  { question: "100 yoki 500 Gold necha so‘m turadi?", answer: "Standoff 2 Gold’ning so‘mdagi narxi botda, paket tanlaganingizda ko‘rinadi. To‘lov usuli uchun haq bo‘lsa, u tasdiqlash oynasida alohida qatorda chiqadi." },
  { question: "To‘lovdan keyin Gold qancha vaqtda tushadi?", answer: "To‘lov tasdiqlangach, Gold odatda 5 daqiqa ichida avtomatik tushadi. Balans o‘zgarmasa, o‘yinni yopib qayta ochib ko‘ring, keyin botda buyurtma holatini tekshiring." },
  { question: "ID’ni xato yozsam, Gold qaytariladimi?", answer: "Gold kiritilgan ID egasiga tushishi mumkin va uni qaytarishni va’da qilib bo‘lmaydi. Xatoni sezgan zahoti buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "Do‘stimga yoki ukamga Gold sovg‘a qilsam bo‘ladimi?", answer: "Ha, buyurtmaga uning o‘yinchi ID’sini yozasiz. Raqamni undan yozma ravishda so‘rang va to‘lashdan oldin u bilan yana bir bor solishtiring." },
  { question: "Xalqaro kartasiz, Click yoki Paynet bilan to‘lasa bo‘ladimi?", answer: "Ha, to‘lov so‘mda, xalqaro karta va VPN kerak emas. To‘lov oynasida odatda QR orqali UzCard/HUMO, Click, Payme, Uzum Bank, Paynet va bot balansi bo‘ladi. Standoff 2 buyurtmasida qaysilari chiqishini o‘sha oynada ko‘rasiz." },
  { question: "Gold tushmasa, qayta to‘lashim kerakmi?", answer: "Yo‘q, qayta to‘lov faqat pulni ikki marta yechadi. Bir necha daqiqa kuting, botda buyurtma holatini ko‘ring, keyin buyurtma raqami va chek bilan yordam xizmatiga yozing." },
  { question: "Standoff 2 Gold’ni Telegram Stars bilan olsa bo‘ladimi?", answer: "Yo‘q. Do‘konda Stars bilan to‘lash usuli yo‘q, Gold uchun so‘mda to‘laysiz." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Покупка Gold в Standoff 2 начинается с подсчёта недостающей суммы. Допустим, скин стоит 250 Gold, а на балансе у вас 190 G — значит, нужно ещё 60 G. Дальше вы смотрите цену в сумах на пакет, который закрывает эту разницу. Так ещё до оплаты понятно, сколько Gold придёт и сколько спишется с карты.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#standoff-2-gold-sotib-olish", label: "С чего начать покупку Gold в Standoff 2 на телефоне?" },
          { href: "#qancha-gold-kerakligini-qanday-hisoblaysiz", label: "Как посчитать, сколько Gold нужно?" },
          { href: "#oyinchi-id-nima-va-gold", label: "Что такое ID игрока и на чей счёт придёт Gold?" },
          { href: "#starspaymee-botda-buyurtma-qanday-beriladi", label: "Как оформить заказ в @StarsPaymee_bot: от пакета до баланса" },
          { href: "#somda-qanday-tolanadi-va-narxni", label: "Как оплатить в сумах и где посмотреть цену?" },
          { href: "#gold-qachon-tushadi-va-kechiksa", label: "Когда придёт Gold и что делать, если он задерживается?" },
          { href: "#oyinning-rasmiy-shartlari-nima-deydi", label: "Что говорят официальные условия игры?" },
          { href: "#farzand-gold-sorasa-ota-ona", label: "Ребёнок просит Gold: что проверить родителям?" },
          { href: "#gold-xaridida-qaysi-sorovlar-aldov", label: "Какие просьбы при покупке Gold — признак обмана?" },
        ]}
      />
      <p>В @StarsPaymee_bot заказ выполняется автоматически. После подтверждения оплаты Gold обычно поступает на игровой баланс в течение 5 минут. Перед оплатой проверьте, что в игре открыт нужный профиль, посмотрите текущий баланс и сравните его с выбранным пакетом. Если Gold задержится, понадобится номер заказа, так что сохраните его.</p>
      <h2 id="standoff-2-gold-sotib-olish">С чего начать покупку Gold в Standoff 2 на телефоне?</h2>
      <p>Прежде чем открывать бота, сделайте на телефоне три вещи. Это займёт две-три минуты и убережёт от большинства ошибок.</p>
      <ul>
        <li><b>Запишите баланс Gold.</b> Зайдите в игру и посмотрите, сколько Gold у вас сейчас. После покупки вы сравните баланс именно с этим числом.</li>
        <li><b>Скопируйте ID игрока.</b> Gold зачисляется именно на этот номер. Не перепечатывайте ID вручную, а копируйте его.</li>
        <li><b>Решите, что покупаете.</b> Какой предмет вам нужен и сколько он стоит в Gold? Цены на скины и на рынке часто меняются, поэтому смотрите их в самой игре, а не на сторонних ресурсах.</li>
      </ul>
      <p>Для Gold нужен только ID игрока. Пароль, SMS-код и данные для входа в аккаунт не нужны. Если кто-то просит их, чтобы «закинуть голду» или «задонатить», это тревожный знак. Подробнее об этом ниже.</p>
      <h2 id="qancha-gold-kerakligini-qanday-hisoblaysiz">Как посчитать, сколько Gold нужно?</h2>
      <p>Формула простая: <b>нужно Gold = цена предмета в Gold − Gold на балансе</b>. Выбирайте самый маленький пакет, который покрывает результат.</p>
      <p>Все цифры ниже — условный пример. Список пакетов, который действует сейчас, есть в боте.</p>
      <CompareTable
        headers={["Цена предмета (например)", "На балансе", "Не хватает", "Какой пакет искать"]}
        rows={[
          ["250 G", "190 G", "60 G", "Самый маленький пакет, в котором не меньше 60 G"],
          ["500 G", "120 G", "380 G", "Пакет, в котором не меньше 380 G"],
          ["1 000 G", "0 G", "1 000 G", "Пакет на 1 000 G или больше"],
        ]}
      />
      <p>Пакет чуть больше нужного — не ошибка. Остаток Gold сохранится на балансе и пойдёт на следующую покупку. Например, вам не хватает 60 G, а вы берёте пакет на 100 G (объём тоже условный) — после покупки останется 40 G.</p>
      <p>Цены Gold Standoff 2 в сумах в этой статье нет: <b>цена показывается в боте</b>. Когда вы выберете пакет, бот покажет итоговую сумму. Ориентируйтесь на неё, а не на цены других продавцов.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="oyinchi-id-nima-va-gold">Что такое ID игрока и на чей счёт придёт Gold?</h2>
      <p>Gold приходит на тот ID игрока, который указан в заказе. Если ошибиться хотя бы в одной цифре, Gold может уйти другому игроку.</p>
      <p>Не путайте ник и ID. Ник можно поменять, а по ID определяется аккаунт. Скопируйте ID из своего профиля в игре. Если не можете его найти, спросите в @StarsPaymeeSupport. Не вводите номер наугад.</p>
      <p>Частые ситуации:</p>
      <ul>
        <li><b>Покупаете другу или младшему брату.</b> Попросите ID письменно: пусть пришлёт его в чат, а вы скопируете. Перед оплатой сверьте номер с ним ещё раз.</li>
        <li><b>На одном телефоне два аккаунта.</b> Проверьте, какой из них сейчас открыт в игре. Если указать ID второго аккаунта, Gold придёт туда.</li>
        <li><b>Переписываете ID со скриншота.</b> Цифры 1 и 7, 0 и 8 легко перепутать. Если есть возможность, копируйте номер как текст.</li>
      </ul>
      <h2 id="starspaymee-botda-buyurtma-qanday-beriladi">Как оформить заказ в @StarsPaymee_bot: от пакета до баланса</h2>
      <p>Ниже весь путь заказа по шагам: от выбора пакета до проверки баланса. Названия кнопок в боте могут меняться, поэтому разделы названы в общем виде.</p>
      <Steps>
        <Step title={"Откройте бота"}>найдите в Telegram <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Сверьте username по буквам: бывают боты с похожими именами.</Step>
        <Step title={"Выберите раздел Standoff 2"}>он есть в списке игр в боте.</Step>
        <Step title={"Вставьте ID игрока"}>тот, что вы скопировали заранее. На этом шаге пароль и коды не запрашиваются.</Step>
        <Step title={"Выберите пакет"}>по расчёту выше. Здесь же видна цена в сумах.</Step>
        <Step title={"Проверьте заказ"}>ещё раз посмотрите ID, объём пакета и сумму.</Step>
        <Step title={"Оплатите в сумах"}>выберите один из способов в окне оплаты.</Step>
        <Step title={"Сохраните номер заказа"}>сделайте скриншот или запишите его.</Step>
        <Step title={"Проверьте баланс в игре"}>откройте игру минут через пять. Баланс должен вырасти по сравнению с записанным на первом шаге ровно на объём пакета.</Step>
      </Steps>
      <p>Если расчёт готов: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты Gold и цены в сумах</a>.</p>
      <p>Общий порядок пополнения других игр описан в статье <Link href="/blog/oyin-hisobini-toldirish">о пополнении игрового счёта</Link>.</p>
      <h2 id="somda-qanday-tolanadi-va-narxni">Как оплатить в сумах и где посмотреть цену?</h2>
      <p>Оплата проходит в сумах. Иностранная карта, криптокошелёк и VPN не нужны. Обычно в окне оплаты StarsPaymee есть способы, перечисленные ниже. Какие из них доступны для заказа Standoff 2, вы увидите в самом окне оплаты.</p>
      <CompareTable
        headers={["Способ оплаты", "Кому удобно", "На что обратить внимание"]}
        rows={[
          ["«QR code bilan to‘lash» (оплата по QR-коду)", "Тем, у кого есть банковское приложение с картой UzCard или HUMO", "Только UzCard/HUMO, без комиссии за способ. Сохраните картинку с QR и откройте её через «Галерею» в QR-сканере банковского приложения. Платите ровно ту сумму, которая указана. Если срок QR истёк, оформите новый заказ"],
          ["Click, Payme, Uzum Bank", "Тем, кто привык платить в одном из этих приложений", "Если за способ берётся комиссия, она показана отдельной строкой в окне подтверждения"],
          ["Paynet", "Тем, кто хочет заплатить наличными", "Оплата в приложении Paynet или в терминале"],
          ["Баланс бота", "Тем, кто заранее пополнил баланс в боте", "Без дополнительной комиссии"],
        ]}
      />
      <p>Итоговая сумма видна до оплаты. Если за способ берётся комиссия, она стоит в этой сумме отдельной строкой. По этой строке удобно сравнивать способы оплаты для одного и того же пакета.</p>
      <p>Оплатить Gold звёздами Telegram в магазине нельзя, обменять Stars на Gold тоже. Выберите один из способов оплаты в сумах.</p>
      <h2 id="gold-qachon-tushadi-va-kechiksa">Когда придёт Gold и что делать, если он задерживается?</h2>
      <p>В StarsPaymee после подтверждения оплаты Gold обычно автоматически поступает на игровой баланс в течение 5 минут. Время считайте с момента подтверждения оплаты: сообщение банка о списании может прийти раньше. Если Gold задерживается, действуйте по порядку:</p>
      <Steps>
        <Step title={"Подождите несколько минут"}>затем полностью закройте игру и откройте её снова.</Step>
        <Step title={"Проверьте аккаунт"}>совпадает ли ID в игре с ID в заказе?</Step>
        <Step title={"Посмотрите статус заказа"}>в боте.</Step>
        <Step title={"Не платите повторно"}>второй платёж не ускорит первый, а деньги спишутся дважды.</Step>
        <Step title={"Напишите в поддержку"}>отправьте в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа, ID игрока и чек об оплате.</Step>
      </Steps>
      <p>Пишите коротко и по делу. Например: «Номер заказа …, ID …, оплата … сум, Gold не пришёл». Тогда вам не придётся отвечать на уточняющие вопросы.</p>
      <p>Различайте две ситуации. Если ID в игре не совпадает с ID в заказе, дело не в задержке, а в ошибочном ID. Сразу укажите это в обращении. Если ID совпадает, но баланс не изменился, это обычная задержка или технический сбой: держите под рукой чек и номер заказа и ждите ответа.</p>
      <h2 id="oyinning-rasmiy-shartlari-nima-deydi">Что говорят официальные условия игры?</h2>
      <Notice label={"Важно"}>StarsPaymee — независимый сервис и не действует от имени Axlebolt, разработчика Standoff 2.</Notice>
      <p>В условиях использования Standoff 2 есть пункты о платежах (проверено: 2026-12-10):</p>
      <ul>
        <li>Покупка дополнительных возможностей (Additional Features) окончательна: деньги за неё не возвращаются, а обменять её на другую нельзя (п. 5.6).</li>
        <li>Все платежи и сборы не возвращаются, кроме случаев, когда возврат требует закон (п. 10.3).</li>
      </ul>
      <p>В условиях есть и другие пункты о покупках. Перед покупкой прочитайте полный текст сами: <a href={"https://standoff2.com/en/eula.html"} target="_blank" rel="noopener noreferrer">условия использования Standoff 2</a>.</p>
      <p>Практический вывод один: не рассчитывайте вернуть деньги после оплаты. Поэтому проверяйте ID и пакет до того, как платить.</p>
      <h2 id="farzand-gold-sorasa-ota-ona">Ребёнок просит Gold: что проверить родителям?</h2>
      <p>По условиям игры несовершеннолетний игрок должен предложить родителю или опекуну прочитать условия и дать согласие (п. 1.1). За все действия несовершеннолетнего ребёнка юридическую и финансовую ответственность несут родители (п. 1.3; проверено: 2026-12-10).</p>
      <p>Если ребёнок просит Gold, сделайте вот что:</p>
      <ul>
        <li><b>Посмотрите на сам предмет.</b> Вместе проверьте, что ребёнок хочет купить и сколько это стоит в Gold.</li>
        <li><b>Сверьте ID вместе.</b> Номер берите из игрового профиля ребёнка.</li>
        <li><b>Платите сами.</b> Оплачивайте через своё банковское приложение или Paynet и не давайте ребёнку данные карты.</li>
        <li><b>Сохраните номер заказа.</b> Если возникнет проблема, в поддержку напишете вы.</li>
        <li><b>Установите лимит на месяц.</b> Заранее договоритесь, сколько сумов можно тратить в месяц.</li>
      </ul>
      <p>Объясните ребёнку, что сообщение в чате вроде «Скинь ID и пароль, закину Gold» — это обман. О том, что делать, если ребёнок просит Telegram Stars, есть <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">отдельная статья для родителей</Link>.</p>
      <h2 id="gold-xaridida-qaysi-sorovlar-aldov">Какие просьбы при покупке Gold — признак обмана?</h2>
      <p>Для покупки Gold никому не нужны пароль, SMS-код, код 2FA или данные для входа через Google, Apple и Facebook. Нужен только ID игрока. Отсюда признаки обмана:</p>
      <ul>
        <li>Генератор «бесплатного Gold» или сайт с призывом «Введи ID и выиграй Gold».</li>
        <li>Предложение «Зайду в твой аккаунт и сам закину Gold».</li>
        <li>Подозрительно низкая цена и требование заранее перевести деньги на личную карту.</li>
        <li>Бот или ссылка, похожие на знакомые, но с одной-двумя другими буквами.</li>
        <li>Человек, который называет себя «админом» и первым пишет вам в личные сообщения.</li>
      </ul>
      <p>Покупки делаются только в @StarsPaymee_bot, поддержка отвечает только в @StarsPaymeeSupport. Если вам пишет «админ» откуда-то ещё, не отвечайте.</p>
      <p>О первой покупке в Roblox читайте в статье <Link href="/blog/robux-sotib-olish-ozbekistonda">о покупке Robux</Link>, об алмазах Free Fire — в статье <Link href="/blog/free-fire-olmos-sotib-olish">о покупке алмазов Free Fire</Link>.</p>
      <p>Если баланс и ID проверены, а нужное количество посчитано: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты Gold и цены в сумах</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://standoff2.com/en/eula.html", label: "Terms of Use and the Rules of the Game" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Хочу впервые купить Gold — с чего начать на телефоне?", answer: "Зайдите в игру и запишите текущий баланс Gold и свой ID игрока. Потом посчитайте, сколько Gold не хватает на нужный предмет, и только после этого выбирайте пакет в боте." },
  { question: "Где купить Gold Standoff 2 за сумы?", answer: "В разделе Standoff 2 в @StarsPaymee_bot — по ID игрока, с оплатой в сумах. Пакеты и итоговая сумма видны в боте до оплаты." },
  { question: "Нужно ли давать пароль или SMS-код, чтобы получить Gold?", answer: "Нет, нужен только ID игрока. Тем, кто просит пароль, SMS-код или данные для входа через Google и Apple, ничего не сообщайте." },
  { question: "Сколько сумов стоят 100 или 500 Gold?", answer: "Цену Gold Standoff 2 в сумах бот показывает при выборе пакета. Если за способ оплаты берётся комиссия, она выводится отдельной строкой в окне подтверждения." },
  { question: "Через сколько после оплаты придёт Gold?", answer: "После подтверждения оплаты Gold обычно зачисляется автоматически в течение 5 минут. Если баланс не изменился, перезапустите игру, а затем проверьте статус заказа в боте." },
  { question: "Если я ошибся в ID, Gold вернут?", answer: "Gold может уйти владельцу введённого ID, и вернуть его никто не обещает. Как только заметите ошибку, напишите в @StarsPaymeeSupport и укажите номер заказа." },
  { question: "Можно ли подарить Gold другу или младшему брату?", answer: "Да, для этого укажите в заказе его ID игрока. Попросите прислать номер в чат и перед оплатой ещё раз сверьте его с ним." },
  { question: "Можно ли заплатить без иностранной карты — через Click или Paynet?", answer: "Да, оплата в сумах, иностранная карта и VPN не нужны. Обычно в окне оплаты есть UzCard/HUMO по QR-коду, Click, Payme, Uzum Bank, Paynet и баланс бота. Какие способы доступны для заказа Standoff 2, видно в этом же окне." },
  { question: "Gold не пришёл — нужно заплатить ещё раз?", answer: "Нет, повторная оплата только спишет деньги дважды. Подождите несколько минут, проверьте статус заказа в боте, а потом напишите в поддержку и приложите номер заказа и чек." },
  { question: "Можно ли купить Gold Standoff 2 за Telegram Stars?", answer: "Нет. Оплаты звёздами в магазине нет, за Gold вы платите в сумах." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Buying Standoff 2 Gold starts with working out how much you’re short. Say the skin you want costs 250 Gold and you have 190 G. You need another 60 G. Next, check the price in soums of a package that covers that amount. This way you know how much Gold you’ll get and how much will come off your card before you pay.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#standoff-2-gold-sotib-olish", label: "Buying Standoff 2 Gold on your phone: what should you do first?" },
          { href: "#qancha-gold-kerakligini-qanday-hisoblaysiz", label: "How do you work out how much Gold you need?" },
          { href: "#oyinchi-id-nima-va-gold", label: "What is a player ID, and whose account does the Gold go to?" },
          { href: "#starspaymee-botda-buyurtma-qanday-beriladi", label: "How to order in @StarsPaymee_bot: from package to balance" },
          { href: "#somda-qanday-tolanadi-va-narxni", label: "How do you pay in soums, and where do you see the price?" },
          { href: "#gold-qachon-tushadi-va-kechiksa", label: "When does the Gold arrive, and what if it’s late?" },
          { href: "#oyinning-rasmiy-shartlari-nima-deydi", label: "What do the game’s official terms say?" },
          { href: "#farzand-gold-sorasa-ota-ona", label: "Your child wants Gold: what should a parent check?" },
          { href: "#gold-xaridida-qaysi-sorovlar-aldov", label: "Which requests are signs of a scam when buying Gold?" },
        ]}
      />
      <p>Orders in @StarsPaymee_bot are filled automatically. Once your payment is confirmed, Gold usually lands in your game balance within 5 minutes. Before you pay, check that you’re logged into the right profile and note your current balance so you can compare it with the package you picked afterwards. If the Gold is late, you’ll need the order number, so keep it somewhere safe.</p>
      <h2 id="standoff-2-gold-sotib-olish">Buying Standoff 2 Gold on your phone: what should you do first?</h2>
      <p>Do three things on your phone before you open the bot. They take two or three minutes and prevent most of the mistakes people make later.</p>
      <ul>
        <li><b>Write down your Gold balance.</b> Open the game and check how much Gold you have right now. After the purchase, you’ll compare against this exact number.</li>
        <li><b>Copy your player ID.</b> The Gold goes to this number. Don’t type the ID by hand. Copy it.</li>
        <li><b>Decide what you’re buying.</b> What do you want, and how much Gold does it cost in the game? Skin and market prices change often, so check the price in the game itself, not somewhere else.</li>
      </ul>
      <p>All you need for Gold is your player ID. Nobody will ask for your password, an SMS code or your login details. If someone asks for these to “drop you some Gold,” treat it as a warning sign. There’s more on this below.</p>
      <h2 id="qancha-gold-kerakligini-qanday-hisoblaysiz">How do you work out how much Gold you need?</h2>
      <p>The maths is simple: <b>Gold needed = item price in Gold − Gold in your balance</b>. Then pick the smallest package that covers the result.</p>
      <p>All the numbers below are made-up examples. The real list of packages is in the bot.</p>
      <CompareTable
        headers={["Item price (example)", "In your balance", "Short by", "Package to look for"]}
        rows={[
          ["250 G", "190 G", "60 G", "The smallest package that gives at least 60 G"],
          ["500 G", "120 G", "380 G", "A package that gives at least 380 G"],
          ["1 000 G", "0 G", "1 000 G", "A package of 1 000 G or more"],
        ]}
      />
      <p>Buying a package a bit bigger than what you need isn’t a mistake. The extra Gold stays in your balance for your next purchase. For example, if you’re 60 G short and buy a 100 G package (also a made-up size), you’ll have 40 G left over.</p>
      <p>This article doesn’t list a price for Standoff 2 Gold in soums: <b>the price is shown in the bot</b>. You’ll see the final total when you pick a package. Base your decision on that total, not on what other sellers charge.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="oyinchi-id-nima-va-gold">What is a player ID, and whose account does the Gold go to?</h2>
      <p>Gold goes to whatever player ID is written on the order. If even one digit is wrong, the Gold could end up with a different player.</p>
      <p>Don’t mix up your nickname and your ID. You can change your nickname, but the ID identifies your account. Copy the ID from your in-game profile. If you can’t find it, ask @StarsPaymeeSupport. Don’t guess the number.</p>
      <p>Common situations:</p>
      <ul>
        <li><b>You’re buying for a friend or a younger brother.</b> Ask them to send the ID in writing in a chat so you can copy it. Before you pay, check the number with them one more time.</li>
        <li><b>There are two accounts on one phone.</b> Check which account is open in the game right now. If you enter the second account’s ID, the Gold goes there.</li>
        <li><b>You’re copying the ID from a screenshot.</b> It’s easy to confuse 1 with 7 or 0 with 8. Copy it as text whenever you can.</li>
      </ul>
      <h2 id="starspaymee-botda-buyurtma-qanday-beriladi">How to order in @StarsPaymee_bot: from package to balance</h2>
      <p>Here’s the whole order in sequence, from picking a package to checking your balance. Button names in the bot can change, so the sections are described in general terms.</p>
      <Steps>
        <Step title={"Open the bot"}>find <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> in Telegram. Check the username letter by letter, because bots with similar names may exist.</Step>
        <Step title={"Choose the Standoff 2 section"}>from the list of games in the bot.</Step>
        <Step title={"Enter your player ID"}>the one you copied earlier. Nobody asks for a password or code at this step.</Step>
        <Step title={"Pick a package"}>based on the calculation above. The price in soums appears here.</Step>
        <Step title={"Review the order"}>look over the ID, package size and total one more time.</Step>
        <Step title={"Pay in soums"}>choose one of the methods in the payment window.</Step>
        <Step title={"Save the order number"}>take a screenshot or write it down.</Step>
        <Step title={"Check your balance in the game"}>open the game after about 5 minutes. Your new balance should be higher than the number you wrote down at the start by exactly the package size.</Step>
      </Steps>
      <p>If your numbers are ready: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <p>The general steps for topping up other games are in the article on <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <h2 id="somda-qanday-tolanadi-va-narxni">How do you pay in soums, and where do you see the price?</h2>
      <p>You pay in soums. You don’t need an international card, a crypto wallet or a VPN. The StarsPaymee payment window usually offers the methods below. You’ll see exactly which ones are available for a Standoff 2 order in the payment window.</p>
      <CompareTable
        headers={["Payment method", "Best for", "What to watch for"]}
        rows={[
          ["QR code bilan to‘lash (pay by QR code)", "People whose bank app has a UzCard or HUMO card", "UzCard/HUMO only, no method fee. Save the QR image, then open it from your bank app’s QR scanner via “Gallery”. Pay the exact amount shown. If the QR code expires, start a new order"],
          ["Click, Payme, Uzum Bank", "People used to paying in one of these apps", "Any method fee appears on its own line in the confirmation window"],
          ["Paynet", "People who want to pay in cash", "Pay in the Paynet app or at a Paynet terminal"],
          ["Bot balance", "People who topped up their bot balance in advance", "No extra fee"],
        ]}
      />
      <p>The final total is shown before you pay. If there’s a method fee, it sits on its own line in that total. That line is how you compare methods for the same package.</p>
      <p>You can’t pay for Gold with Telegram Stars in the store or exchange Stars for Gold. Choose one of the soum payment methods.</p>
      <h2 id="gold-qachon-tushadi-va-kechiksa">When does the Gold arrive, and what if it’s late?</h2>
      <p>With StarsPaymee, Gold usually lands in your game balance automatically within 5 minutes once the payment is confirmed. Count from that confirmation, because the bank’s “money withdrawn” message can arrive earlier. If the Gold is late, work through these steps:</p>
      <Steps>
        <Step title={"Wait a few minutes"}>then fully close the game and reopen it.</Step>
        <Step title={"Check the account"}>does the ID in the game match the ID on the order?</Step>
        <Step title={"Check the order status"}>in the bot.</Step>
        <Step title={"Don’t pay again"}>a second payment won’t speed up the first one. You’ll just be charged twice.</Step>
        <Step title={"Contact support"}>send <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> your order number, player ID and payment receipt.</Step>
      </Steps>
      <p>Keep your message short and clear. For example: “Order number …, ID …, paid … soums, Gold hasn’t arrived.” That way support won’t have to keep asking for details.</p>
      <p>Know which of two situations you’re in. If the ID in the game is different from the one on the order, the problem isn’t a delay. It’s the wrong ID. Say so straight away in your message. If the ID matches but your balance hasn’t changed, it’s a normal delay or a technical glitch. Wait with your receipt and order number to hand.</p>
      <h2 id="oyinning-rasmiy-shartlari-nima-deydi">What do the game’s official terms say?</h2>
      <Notice label={"Important"}>StarsPaymee is an independent service and doesn’t act on behalf of Axlebolt, the developer of Standoff 2.</Notice>
      <p>The Standoff 2 Terms of Use include clauses on payments (checked: 2026-12-10):</p>
      <ul>
        <li>Purchases of Additional Features are final: they can’t be refunded or exchanged (clause 5.6).</li>
        <li>Except where the law requires otherwise, no payments or fees are refunded (clause 10.3).</li>
      </ul>
      <p>The terms also have other clauses about purchases. Read the full text yourself before buying: <a href={"https://standoff2.com/en/eula.html"} target="_blank" rel="noopener noreferrer">Standoff 2 Terms of Use</a>.</p>
      <p>In practice, one thing follows from this: don’t count on getting your money back after you pay. That’s why you check the ID and package before paying.</p>
      <h2 id="farzand-gold-sorasa-ota-ona">Your child wants Gold: what should a parent check?</h2>
      <p>Under the terms, a player who is a minor must invite a parent or guardian to read the terms and give consent (clause 1.1). Parents are legally and financially responsible for everything their minor child does (clause 1.3; checked: 2026-12-10).</p>
      <p>If your child asks for Gold, do this:</p>
      <ul>
        <li><b>Look at the item itself.</b> Check together what your child wants and how much Gold it costs in the game.</li>
        <li><b>Check the ID together.</b> Take the number from your child’s in-game profile.</li>
        <li><b>Make the payment yourself.</b> Pay through your own bank app or Paynet, and don’t give your card details to your child.</li>
        <li><b>Keep the order number.</b> If anything goes wrong, you’re the one who contacts support.</li>
        <li><b>Set a monthly limit.</b> Agree in advance how many soums can be spent each month.</li>
      </ul>
      <p>If your child gets a chat message like “send me your ID and password and I’ll drop you some Gold,” explain that it’s a scam. What to do when your child asks for Telegram Stars is covered in <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">a separate article for parents</Link>.</p>
      <h2 id="gold-xaridida-qaysi-sorovlar-aldov">Which requests are signs of a scam when buying Gold?</h2>
      <p>Nobody needs your password, SMS code, 2FA code or Google, Apple or Facebook login details to send you Gold. Only your player ID is needed. So these are warning signs:</p>
      <ul>
        <li>A “free Gold” generator, or a site saying “enter your ID and win Gold.”</li>
        <li>An offer like “I’ll log into your account and add the Gold myself.”</li>
        <li>A price that’s far too low, plus a demand to pay upfront to a personal card.</li>
        <li>A bot or link that looks like one you know but has a letter or two changed.</li>
        <li>Someone who calls themselves an “admin” and messages you first in private.</li>
      </ul>
      <p>Purchases happen only in @StarsPaymee_bot, and support is only at @StarsPaymeeSupport. Don’t reply to an “admin” who writes to you from anywhere else.</p>
      <p>If you play other games, see <Link href="/blog/robux-sotib-olish-ozbekistonda">how to buy Robux</Link> for your first Roblox purchase, and <Link href="/blog/oyin-hisobini-toldirish#freefire_global">the Free Fire top-up guide</Link>.</p>
      <p>If you’ve checked your balance and ID and worked out how much you need: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://standoff2.com/en/eula.html", label: "Terms of Use and the Rules of the Game" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I want to buy Gold for the first time. What should I do first on my phone?", answer: "Open the game and write down your current Gold balance and player ID. Then work out how much more Gold you need for the item you want. Only after that should you pick a package in the bot." },
  { question: "Where can I buy Standoff 2 Gold in soums?", answer: "In the Standoff 2 section of @StarsPaymee_bot, using your player ID. The bot shows the packages and the final total before you pay." },
  { question: "Do I need to give a password or SMS code to get Gold?", answer: "No, only your player ID. Don’t give anything to someone who asks for your password, an SMS code or your Google or Apple login." },
  { question: "How many soums does 100 or 500 Gold cost?", answer: "The bot shows the price of Standoff 2 Gold in soums when you pick a package. If the payment method has a fee, it appears on its own line in the confirmation window." },
  { question: "How long does Gold take to arrive after I pay?", answer: "Once the payment is confirmed, Gold usually arrives automatically within 5 minutes. If your balance doesn’t change, close and reopen the game, then check the order status in the bot." },
  { question: "If I type the wrong ID, will I get the Gold back?", answer: "The Gold may go to whoever owns the ID you entered, and nobody can promise it will be returned. As soon as you notice the mistake, message @StarsPaymeeSupport with your order number." },
  { question: "Can I gift Gold to a friend or my younger brother?", answer: "Yes. Just put their player ID on the order. Ask them to send it in writing, and check it with them once more before you pay." },
  { question: "Can I pay without an international card, using Click or Paynet?", answer: "Yes. You pay in soums, and you don’t need an international card or a VPN. The payment window usually offers UzCard/HUMO by QR code, Click, Payme, Uzum Bank, Paynet and the bot balance. That same window shows which ones are available for a Standoff 2 order." },
  { question: "The Gold didn’t arrive. Should I pay again?", answer: "No. Paying again just charges you twice. Wait a few minutes and check the order status in the bot. Then contact support with your order number and receipt." },
  { question: "Can I buy Standoff 2 Gold with Telegram Stars?", answer: "No. The store does not take Stars as payment, so you pay for Gold in soums." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-10",
  dateModified: "2026-12-24",
  keywords: ["standoff 2 gold sotib olish","standoff 2 danat","standof 2 gold olish","standoff 2 gold so'mda","standoff 2 gold narxi","standoff 2 gold click payme","standoff 2 donat o'zbekistonda","купить голду standoff 2","голда стандофф 2 узбекистан","донат standoff 2 за сумы","standoff 2 gold по id"],
  howToSteps: [
    { name: "Botni oching", text: "Telegram’da @StarsPaymee_bot ni toping. Username’ni harfma-harf tekshiring: o‘xshash nomli botlar bo‘lishi mumkin." },
    { name: "Standoff 2 bo‘limini tanlang", text: "botdagi o‘yinlar ro‘yxatidan." },
    { name: "O‘yinchi ID’ni qo‘ying", text: "avval ko‘chirib olgan raqamingizni. Bu bosqichda parol yoki kod so‘ralmaydi." },
    { name: "Paketni tanlang", text: "yuqoridagi hisob bo‘yicha. So‘mdagi narx shu yerda ko‘rinadi." },
    { name: "Buyurtmani tekshiring", text: "ID, paket hajmi va summani yana bir bor ko‘zdan kechiring." },
    { name: "So‘mda to‘lang", text: "to‘lov oynasidagi usullardan birini tanlang." },
    { name: "Buyurtma raqamini saqlang", text: "skrinshot oling yoki yozib qo‘ying." },
    { name: "O‘yinda balansni tekshiring", text: "5 daqiqadan keyin o‘yinni oching. Yangi balans birinchi bosqichda yozib qo‘ygan raqamingizdan paket hajmicha ko‘p bo‘lishi kerak." },
  ],
  locales: {
    uz: {
      title: "Standoff 2 Gold sotib olish: telefonda birinchi xarid nimadan boshlanadi?",
      excerpt: "Avval kerakli Gold miqdorini hisoblang va o‘yinchi ID’ni ko‘chirib oling, keyin @StarsPaymee_bot’da paket tanlab so‘mda to‘lang. To‘lov tasdiqlangach, Gold odatda 5 daqiqa ichida tushadi.",
      metaTitle: "Standoff 2 Gold sotib olish",
      metaDescription: "Avval kerakli Gold miqdorini hisoblang va o‘yinchi ID’ni ko‘chirib oling, keyin @StarsPaymee_bot’da paket tanlab so‘mda to‘lang.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Как купить Gold в Standoff 2 с телефона: с чего начать первую покупку",
      excerpt: "Посчитайте, сколько Gold не хватает, и скопируйте ID игрока. Затем выберите пакет в @StarsPaymee_bot и оплатите в сумах. После подтверждения оплаты Gold обычно приходит в течение 5 минут.",
      metaTitle: "Как купить Gold в Standoff 2 с телефона",
      metaDescription: "Посчитайте, сколько Gold не хватает, и скопируйте ID игрока. Затем выберите пакет в @StarsPaymee_bot и оплатите в сумах.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How to buy Standoff 2 Gold on your phone: where does a first purchase start?",
      excerpt: "First work out how much Gold you need and copy your player ID, then pick a package in @StarsPaymee_bot and pay in soums. Once the payment is confirmed, Gold usually arrives within 5 minutes.",
      metaTitle: "How to buy Standoff 2 Gold on your phone",
      metaDescription: "First work out how much Gold you need and copy your player ID, then pick a package in @StarsPaymee_bot and pay in soums.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
