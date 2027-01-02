import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "standoff-2-id-qayerda-nik-farqi";

/**
 * Standoff 2 ID qayerda? Nikdan ajratishning 5 qadami
 *
 * Avtoblogyoz yasagan maqola (2027-01-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Standoff 2 o'yinchisi (ko'pincha o'smir yoki ota-ona) Gold buyurtma qilishdan oldin profildagi o'yinchi ID raqamini nikdan ajratib, botga aynan qaysi qiymatni nusxalash kerakligini qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2027-01-02):
 *   https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes
 *   https://help.standoff2.com/en/articles/16191709-privacy-policy
 *   https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one
 *   https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold
 *   https://store.standoff2.com/ru-RU
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Profilda akkaunt ma’lumotlari ko‘rinadi. Gold buyurtmasi uchun kerak bo‘ladigani — raqamli o‘yinchi ID, nik emas. Nik matnli, bir xil nik boshqa o‘yinchida ham uchraydi, ID esa har bir akkauntga alohida beriladi va o‘zgarmaydi. Quyida ID ni qayerdan topish, ikkinchi akkaunt ochiq qolganda qaysi birini olish va botga aynan nimani kiritish ko‘rsatilgan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#standoff-2-id-qayerda-profil", label: "Standoff 2 ID qayerda? Profil ekranida qanday topiladi?" },
          { href: "#raqamli-id-va-nik-farqi", label: "Raqamli ID va nik farqi: qaysi birini nusxalash kerak?" },
          { href: "#nega-standoff-2-id-kerak", label: "Nega Standoff 2 ID kerak bo‘ladi?" },
          { href: "#ikkinchi-akkaunt-ochiq-qolgan-bolsa", label: "Ikkinchi akkaunt ochiq qolgan bo‘lsa, ID qaysi biri?" },
          { href: "#id-ni-nusxalashda-uchraydigan-5", label: "ID ni nusxalashda uchraydigan 5 ta xato" },
          { href: "#standoff-2-gold-olishda-id", label: "Standoff 2 Gold olishda ID qanday kiritiladi?" },
          { href: "#notogri-id-kiritilsa-nima-qilinadi", label: "Noto‘g‘ri ID kiritilsa nima qilinadi?" },
          { href: "#standoff-2-id-ozgartirilishi-mumkinmi", label: "Standoff 2 ID o‘zgartirilishi mumkinmi?" },
          { href: "#gold-paketlari-va-narxni-qayerdan", label: "Gold paketlari va narxni qayerdan ko‘rish mumkin?" },
          { href: "#standoff-2-gold-uchun-id", label: "Standoff 2 Gold uchun ID: asosiy qoida" },
        ]}
      />
      <h2 id="standoff-2-id-qayerda-profil">Standoff 2 ID qayerda? Profil ekranida qanday topiladi?</h2>
      <p>Rasmiy do‘kon sahifasida ID ni topish bo‘yicha ko‘rsatma ekranlari joylangan, ya’ni u o‘yin interfeysida ko‘rinadigan joyda. Quyidagi qadamlar ID ni topishga qaratilgan.</p>
      <Steps>
        <Step title={"O‘yinni ochib, profil bo‘limiga o‘ting"}>akkaunt ma’lumotlari profil bo‘limida ko‘rinadi.</Step>
        <Step title={"O‘z profilingizni oching"}>bu yerda nik, avatar va akkaunt ma’lumotlari ko‘rinadi.</Step>
        <Step title={"Profil ekranida raqamli ID qatorini toping"}>ID akkauntni aniqlash uchun ishlatiladi.</Step>
        <Step title={"Raqamni qo‘lda ko‘chirib oling yoki ekrandan nusxa oling"}>bitta raqamni xato yozish buyurtmani boshqa akkauntga yuboradi.</Step>
        <Step title={"Ikkinchi marta solishtiring"}>o‘yindagi raqam bilan yozib olganingiz bir xilligini tekshiring.</Step>
      </Steps>
      <p>Raqamli yozuv topilmasa, rasmiy do‘kon sahifasidagi ko‘rsatma ekranlari bilan solishtiring: <a href={"https://store.standoff2.com/ru-RU"} target="_blank" rel="noopener noreferrer">store.standoff2.com</a>. O‘yin valyutasi, level va statistikadagi sonlar ID emas.</p>
      <h2 id="raqamli-id-va-nik-farqi">Raqamli ID va nik farqi: qaysi birini nusxalash kerak?</h2>
      <CompareTable
        headers={["Belgisi", "O‘yinchi ID", "Nik (taxallus)"]}
        rows={[
          ["Ko‘rinishi", "Akkauntga biriktirilgan identifikator", "Matn ko‘rinishidagi taxallus"],
          ["Qayerda saqlanadi", "Account and Login Data tarkibida", "Profile Data tarkibida, avatar va email bilan"],
          ["Akkauntni aniqlaydimi", "Ha, asosiy identifikator", "Yo‘q"],
          ["Takrorlanishi", "Har bir akkauntda unikal", "Boshqa o‘yinchida o‘xshashi mumkin"],
          ["O‘zgartirilishi", "Mumkin emas", "Akkaunt identifikatori emas"],
          ["Gold buyurtmasi uchun", "Aynan shu kiritiladi", "Kiritilmaydi"],
        ]}
      />
      <p>Jadvaldagi eng muhim qator — oxirgisi. Botga nik yozilsa, akkauntni aniqlab bo‘lmaydi, chunki akkaunt raqamli ID orqali aniqlanadi. Shu sababli faqat raqamli ID ishlatiladi.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="nega-standoff-2-id-kerak">Nega Standoff 2 ID kerak bo‘ladi?</h2>
      <p>ID — akkauntni aniqlashning ishonchli yo‘li. Rasmiy hujjatlarda u bir necha joyda uchraydi:</p>
      <ul>
        <li>Promo-kodni faollashtirishda akkaunt ID si kiritiladi, so‘ngra qidiruv tugmasi bosilib, aynan shu ID li akkaunt tanlanadi (<a href={"https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes"} target="_blank" rel="noopener noreferrer">promo-kod qo‘llanmasi</a>).</li>
        <li>Xarid yoki to‘lov bilan bog‘liq muammoda qo‘llab-quvvatlash xizmati o‘yinchi ID si va to‘lov chekining skrinshotini so‘raydi (<a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">xarid muammosi</a>).</li>
        <li>Maxfiylik siyosatida akkaunt yaratilganda unga unikal ID tayinlanishi va akkaunt shu ID orqali aniqlanishi yozilgan (<a href={"https://help.standoff2.com/en/articles/16191709-privacy-policy"} target="_blank" rel="noopener noreferrer">maxfiylik siyosati</a>).</li>
      </ul>
      <p>Ko‘rinib turibdiki, ID — o‘yin ichidagi texnik ma’lumot, nik esa o‘yinchi tanlagan ko‘rinish. Ikkisi bir vazifani bajarmaydi.</p>
      <h2 id="ikkinchi-akkaunt-ochiq-qolgan-bolsa">Ikkinchi akkaunt ochiq qolgan bo‘lsa, ID qaysi biri?</h2>
      <p>Qoida oddiy: Gold qaysi akkauntga tushishini istasangiz, o‘sha akkauntga kirib olingan ID ni kiritasiz.</p>
      <p>Amalda ko‘p uchraydigan holat: telefonda bitta akkaunt, planshetda yoki eski qurilmada ikkinchisi ochiq qolgan. Bot akkauntni kiritilgan ID bo‘yicha aniqlaydi va u qaysi qurilmadan yuborilganini bilmaydi. Shuning uchun ekranda ochiq turgan akkaunt emas, Gold kerak bo‘lgan akkaunt ID si yozilishi kerak.</p>
      <p>Tekshirish tartibi:</p>
      <ol>
        <li>Gold olishni rejalashtirgan akkauntga kiring.</li>
        <li>Profilni ochib, ID ni ko‘chirib oling.</li>
        <li>Boshqa akkauntga o‘tib, u yerda boshqa raqam turganiga ishonch hosil qiling.</li>
        <li>Botga birinchi akkauntning raqamini kiriting.</li>
      </ol>
      <p>Ikkala akkauntning ID si ham yodda qolmagan bo‘lsa, buyurtmadan oldin ikkalasini alohida yozib oling. Keyin adashtirmaysiz.</p>
      <h2 id="id-ni-nusxalashda-uchraydigan-5">ID ni nusxalashda uchraydigan 5 ta xato</h2>
      <ul>
        <li><b>Nusxalashda bo‘sh joy yoki chiziqcha qo‘shilib ketishi</b> — bot faqat raqam kutadi, ortiqcha belgi xatoga olib keladi.</li>
        <li><b>Raqamni yarim yo‘lda kesish</b> — ekranda ko‘ringan qator to‘liq nusxalanmasa, ID boshqa akkauntga to‘g‘ri kelmaydi.</li>
        <li><b>Boshqa akkauntning ID sini yozib qo‘yish</b> — planshetda ochilgan akkaunt bilan telefonda o‘ynayotgan akkaunt boshqa bo‘ladi.</li>
        <li><b>Nik bilan almashtirib yuborish</b> — ba’zi o‘yinlarda nik ham raqamli bo‘ladi, ammo Standoff 2 da ID alohida raqamli qator.</li>
        <li><b>Yozib olgandan keyin o‘zgartirish haqida o‘ylamaslik</b> — ID o‘zgarmaydi, shuning uchun eski yozuv ham ishlayveradi.</li>
      </ul>
      <h2 id="standoff-2-gold-olishda-id">Standoff 2 Gold olishda ID qanday kiritiladi?</h2>
      <p>Standoff 2 Gold <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali, faqat o‘yinchi ID bo‘yicha olinadi. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi.</p>
      <Steps>
        <Step title={"Botni oching va Standoff 2 Gold bo‘limini tanlang"}>bo‘lim nomi bot menyusida ko‘rinadi.</Step>
        <Step title={"O‘yinchi ID ni kiriting"}>faqat raqam, nik emas.</Step>
        <Step title={"ID ni ikki marta tekshiring"}>raqamlarni o‘yindagi ekran bilan birma-bir solishtiring.</Step>
        <Step title={"Paketni tanlang"}>paketlar va so‘mdagi narx botda ko‘rsatiladi.</Step>
        <Step title={"To‘lovni tasdiqlang"}>to‘lov tasdiqlangach Gold odatda taxminan 5 daqiqada o‘yin balansiga tushadi.</Step>
      </Steps>
      <p>To‘lovdan oldin paket nomi va summani bir marta qayta o‘qib chiqing. To‘lov so‘mda amalga oshiriladi.</p>
      <h2 id="notogri-id-kiritilsa-nima-qilinadi">Noto‘g‘ri ID kiritilsa nima qilinadi?</h2>
      <p>Bu yerda natija ID ning holatiga bog‘liq:</p>
      <CompareTable
        headers={["Holat", "Nima bo‘ladi"]}
        rows={[
          ["ID xato, bunday akkaunt yo‘q", "Mahsulot yetib bormaydi; to‘g‘ri ID bilan qayta yuboriladi"],
          ["ID mavjud, lekin boshqa odamniki", "Gold o‘sha akkauntga tushadi va qaytarib bo‘lmaydi"],
          ["Buyurtma umuman bajarilmadi", "Yordam xizmatiga buyurtma raqami bilan murojaat qilinadi"],
        ]}
      />
      <p>Shubha tug‘ilsa, to‘lovdan oldin to‘xtang va ID ni qayta tekshiring. Yordam kerak bo‘lsa — <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, buyurtma raqami bilan.</p>
      <h2 id="standoff-2-id-ozgartirilishi-mumkinmi">Standoff 2 ID o‘zgartirilishi mumkinmi?</h2>
      <p>Yo‘q. Rasmiy bilimlar bazasida o‘yindagi ID ni o‘zgartirish mumkin emasligi yozilgan (<a href={"https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one"} target="_blank" rel="noopener noreferrer">ID haqidagi maqola</a>). Bu ID akkauntga bir marta biriktirilishini bildiradi.</p>
      <p>Nik boshqa masala: u matnli va o‘yinchi uni o‘zi tanlaydi. Shu sababli ID ni yozib olayotganda nikdagi harflarga emas, faqat raqamlarga qarang.</p>
      <h2 id="gold-paketlari-va-narxni-qayerdan">Gold paketlari va narxni qayerdan ko‘rish mumkin?</h2>
      <p>Standoff 2 Gold paketlari va so‘mdagi narxlar botdagi buyurtma oynasida ko‘rsatiladi.</p>
      <p>Narxlar bo‘yicha umumiy ma’lumot <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold narxi</Link> maqolasida, xarid tartibi esa <Link href="/blog/standoff-2-gold-sotib-olish">Gold sotib olish</Link> qo‘llanmasida yoritilgan. Boshqa o‘yinda ID va server maydoni qanday kiritilishi <Link href="/blog/mobile-legends-id-qayerda-server-id">Mobile Legends ID qo‘llanmasi</Link> da, o‘yin hisobini to‘ldirishning umumiy tartibi <Link href="/blog/oyin-hisobini-toldirish">hisobni to‘ldirish</Link> maqolasida ko‘rsatilgan.</p>
      <p><b>Buyurtma:</b> <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. To‘lashdan oldin tanlangan paket, ID va summani tekshiring.</p>
      <h2 id="standoff-2-gold-uchun-id">Standoff 2 Gold uchun ID: asosiy qoida</h2>
      <p>ID — akkauntning raqamli belgisi: u o‘zgarmaydi va takrorlanmaydi. Nik esa shunchaki ko‘rinish. Buyurtmadan oldin Gold kerak bo‘lgan akkauntga kirib, raqamni ko‘chirib oling va botga nikni emas, aynan shu raqamni kiriting. Shunda Gold to‘g‘ri akkauntga tushadi.</p>
      <p>Agar ID ni topishda shubha bo‘lsa, rasmiy do‘kon ko‘rsatmalaridan foydalaning yoki buyurtmadan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> bilan aniqlashtiring.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes", label: "How to Activate Promo Codes | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/16191709-privacy-policy", label: "Privacy Policy | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one", label: "I want a cool-looking ID! How can I get one? | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://store.standoff2.com/ru-RU", label: "Магазин | Standoff 2" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Standoff 2 da ID qayerda turadi?", answer: "Profil bilan bog‘liq ekranda; aniq joyi versiyaga qarab farq qilishi mumkin." },
  { question: "ID bilan nikni qanday ajrataman?", answer: "Akkaunt identifikatorini nik matnidan ajratish kerak. Botga kiritish uchun o‘yinchi ID ishlatiladi." },
  { question: "Standoff 2 ID nechta raqamdan iborat?", answer: "ID ning uzunligi o‘yin profilida ko‘rinadi. Botga raqamli qatorning hammasini to‘liq yozing." },
  { question: "ID ni o‘zgartirish mumkinmi?", answer: "Yo‘q, o‘yindagi ID o‘zgartirilmaydi. Shuning uchun uni ko‘chirishda xato qilmaslik muhim." },
  { question: "Ikkinchi akkauntim ochiq, qaysi ID ni kiritaman?", answer: "Gold tushishini istagan akkauntga kirib olingan ID ni. Ekranda ochiq turgan akkaunt emas, Gold kerak bo‘lgan akkaunt hisobga olinadi." },
  { question: "Gold olish uchun ID yetarlimi?", answer: "Ha, Standoff 2 Gold uchun faqat o‘yinchi ID kerak. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi." },
  { question: "Botga ID ni qanday kiritaman?", answer: "@StarsPaymee_bot da Standoff 2 Gold bo‘limini tanlab, ID maydoniga raqamni yozasiz, keyin paketni tanlaysiz." },
  { question: "Xato ID kiritilsa Gold qaytariladimi?", answer: "Buyurtma boshqa akkauntga yetib borgan bo‘lsa, qaytarilmaydi. Mahsulot umuman yetib bormagan bo‘lsa, to‘g‘ri ID bilan qayta yuboriladi." },
  { question: "Standoff 2 ID ni qayerdan nusxalash mumkin?", answer: "Faqat o‘yin profilidan: raqamni qo‘lda ko‘chirib oling yoki ekrandan nusxa oling. Uchinchi tomon ro‘yxatlaridagi raqamga tayanmang." },
  { question: "Narx qayerda ko‘rinadi?", answer: "Paketlar va so‘mdagi summa botdagi buyurtma oynasida ko‘rsatiladi. To‘lashdan oldin uni tekshirib chiqing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>В профиле видны данные аккаунта. Для заказа Gold нужен цифровой ID игрока, а не ник. Ник текстовый, такой же может встретиться у другого игрока, а ID выдаётся каждому аккаунту отдельно и не меняется. Ниже — где найти ID, какой выбрать, если открыт второй аккаунт, и что именно вводить в боте.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#standoff-2-id-qayerda-profil", label: "Где находится ID в Standoff 2? Как найти на экране профиля?" },
          { href: "#raqamli-id-va-nik-farqi", label: "Разница между цифровым ID и ником: что копировать?" },
          { href: "#nega-standoff-2-id-kerak", label: "Зачем вообще нужен ID в Standoff 2?" },
          { href: "#ikkinchi-akkaunt-ochiq-qolgan-bolsa", label: "Если открыт второй аккаунт, какой ID вводить?" },
          { href: "#id-ni-nusxalashda-uchraydigan-5", label: "5 ошибок при копировании ID" },
          { href: "#standoff-2-gold-olishda-id", label: "Как вводится ID при покупке Gold в Standoff 2?" },
          { href: "#notogri-id-kiritilsa-nima-qilinadi", label: "Что делать, если ID введён неправильно?" },
          { href: "#standoff-2-id-ozgartirilishi-mumkinmi", label: "Можно ли изменить ID в Standoff 2?" },
          { href: "#gold-paketlari-va-narxni-qayerdan", label: "Где посмотреть пакеты Gold и цены?" },
          { href: "#standoff-2-gold-uchun-id", label: "ID для Standoff 2 Gold: главное правило" },
        ]}
      />
      <h2 id="standoff-2-id-qayerda-profil">Где находится ID в Standoff 2? Как найти на экране профиля?</h2>
      <p>На официальной странице магазина размещены экраны-подсказки о том, где искать ID, — значит, он отображается в интерфейсе игры. Шаги ниже помогают его найти.</p>
      <Steps>
        <Step title={"Откройте игру и перейдите в раздел профиля"}>данные аккаунта показываются именно там.</Step>
        <Step title={"Откройте свой профиль"}>здесь видны ник, аватар и сведения об аккаунте.</Step>
        <Step title={"Найдите на экране профиля строку с цифровым ID"}>он используется для определения аккаунта.</Step>
        <Step title={"Скопируйте цифры вручную или прямо с экрана"}>одна неверная цифра отправит заказ на чужой аккаунт.</Step>
        <Step title={"Сверьте ещё раз"}>проверьте, что записанное совпадает с числом в игре.</Step>
      </Steps>
      <p>Если цифровая строка не находится, сверьтесь с экранами-подсказками на официальной странице магазина: <a href={"https://store.standoff2.com/ru-RU"} target="_blank" rel="noopener noreferrer">store.standoff2.com</a>. Числа в игровой валюте, уровне и статистике — это не ID.</p>
      <h2 id="raqamli-id-va-nik-farqi">Разница между цифровым ID и ником: что копировать?</h2>
      <CompareTable
        headers={["Признак", "ID игрока", "Ник (псевдоним)"]}
        rows={[
          ["Как выглядит", "Идентификатор, закреплённый за аккаунтом", "Псевдоним в виде текста"],
          ["Где хранится", "В составе Account and Login Data", "В составе Profile Data, вместе с аватаром и email"],
          ["Определяет аккаунт", "Да, это основной идентификатор", "Нет"],
          ["Повторяется ли", "У каждого аккаунта уникален", "У другого игрока может быть похожий"],
          ["Можно ли изменить", "Нет", "Это не идентификатор аккаунта"],
          ["Для заказа Gold", "Вводится именно он", "Не вводится"],
        ]}
      />
      <p>Самая важная строка в таблице — последняя. Если в бота вписать ник, определить аккаунт не получится: аккаунт распознаётся по цифровому ID. Поэтому используется только цифровой ID.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="nega-standoff-2-id-kerak">Зачем вообще нужен ID в Standoff 2?</h2>
      <p>ID — надёжный способ определить аккаунт. В официальных документах он встречается в нескольких местах:</p>
      <ul>
        <li>При активации промокода вводится ID аккаунта, после чего нажимается кнопка поиска и выбирается аккаунт именно с этим ID (<a href={"https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes"} target="_blank" rel="noopener noreferrer">инструкция по промокодам</a>).</li>
        <li>При проблеме с покупкой или оплатой поддержка просит указать ID игрока и приложить скриншот чека об оплате (<a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">проблема с покупкой</a>).</li>
        <li>В политике конфиденциальности сказано, что при создании аккаунта ему присваивается уникальный ID и аккаунт определяется по этому ID (<a href={"https://help.standoff2.com/en/articles/16191709-privacy-policy"} target="_blank" rel="noopener noreferrer">политика конфиденциальности</a>).</li>
      </ul>
      <p>Получается, ID — техническая информация внутри игры, а ник — то, как игрок выглядит для других. Эти две вещи не заменяют друг друга.</p>
      <h2 id="ikkinchi-akkaunt-ochiq-qolgan-bolsa">Если открыт второй аккаунт, какой ID вводить?</h2>
      <p>Правило простое: вводите ID того аккаунта, на который должен прийти Gold.</p>
      <p>Частая ситуация на практике: на телефоне один аккаунт, на планшете или старом устройстве остался открытым второй. Бот определяет аккаунт по введённому ID и не знает, с какого устройства его отправили. Поэтому нужно писать ID того аккаунта, куда нужен Gold, а не того, что открыт на экране.</p>
      <p>Порядок проверки:</p>
      <ol>
        <li>Зайдите в аккаунт, куда планируете получить Gold.</li>
        <li>Откройте профиль и скопируйте ID.</li>
        <li>Переключитесь на другой аккаунт и убедитесь, что там другое число.</li>
        <li>Введите в бота номер первого аккаунта.</li>
      </ol>
      <p>Если ID обоих аккаунтов не остались в памяти, запишите оба заранее, до заказа. Тогда точно не перепутаете.</p>
      <h2 id="id-ni-nusxalashda-uchraydigan-5">5 ошибок при копировании ID</h2>
      <ul>
        <li><b>Лишний пробел или дефис при копировании</b> — бот ждёт только цифры, лишний знак приведёт к ошибке.</li>
        <li><b>Обрезанное число</b> — если строка скопировалась не полностью, ID не совпадёт с другим аккаунтом.</li>
        <li><b>ID другого аккаунта</b> — аккаунт на планшете и аккаунт, в который вы играете с телефона, — это разные аккаунты.</li>
        <li><b>Путаница с ником</b> — в некоторых играх ник тоже бывает цифровым, но в Standoff 2 ID — отдельная цифровая строка.</li>
        <li><b>Не думать об изменении после того, как записали</b> — ID не меняется, поэтому старая запись останется рабочей.</li>
      </ul>
      <h2 id="standoff-2-gold-olishda-id">Как вводится ID при покупке Gold в Standoff 2?</h2>
      <p>Standoff 2 Gold выдаётся через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и только по ID игрока. Пароль, SMS-код или данные для входа в аккаунт не запрашиваются.</p>
      <Steps>
        <Step title={"Откройте бота и выберите раздел Standoff 2 Gold"}>название раздела видно в меню бота.</Step>
        <Step title={"Введите ID игрока"}>только цифры, не ник.</Step>
        <Step title={"Проверьте ID дважды"}>сравните цифры с экраном в игре одну за другой.</Step>
        <Step title={"Выберите пакет"}>пакеты и цена в сумах указаны в боте.</Step>
        <Step title={"Подтвердите оплату"}>после подтверждения Gold обычно зачисляется на игровой баланс примерно за 5 минут.</Step>
      </Steps>
      <p>Перед оплатой ещё раз прочитайте название пакета и сумму. Оплата проходит в сумах.</p>
      <h2 id="notogri-id-kiritilsa-nima-qilinadi">Что делать, если ID введён неправильно?</h2>
      <p>Здесь результат зависит от состояния ID:</p>
      <CompareTable
        headers={["Ситуация", "Что произойдёт"]}
        rows={[
          ["ID неверный, такого аккаунта нет", "Товар не дойдёт; отправка повторяется с верным ID"],
          ["ID существует, но принадлежит другому человеку", "Gold зачислится на тот аккаунт и вернуть его нельзя"],
          ["Заказ вообще не выполнен", "Нужно обратиться в поддержку с номером заказа"],
        ]}
      />
      <p>Если появились сомнения, остановитесь до оплаты и перепроверьте ID. Нужна помощь — <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, с номером заказа.</p>
      <h2 id="standoff-2-id-ozgartirilishi-mumkinmi">Можно ли изменить ID в Standoff 2?</h2>
      <p>Нет. В официальной базе знаний сказано, что игровой ID изменить невозможно (<a href={"https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one"} target="_blank" rel="noopener noreferrer">статья об ID</a>). Это значит, что ID привязывается к аккаунту один раз.</p>
      <p>С ником иначе: он текстовый, и игрок выбирает его сам. Поэтому, переписывая ID, смотрите только на цифры, а не на буквы в нике.</p>
      <h2 id="gold-paketlari-va-narxni-qayerdan">Где посмотреть пакеты Gold и цены?</h2>
      <p>Пакеты Standoff 2 Gold и цены в сумах показываются в окне заказа в боте.</p>
      <p>Общая информация о ценах собрана в статье <Link href="/blog/standoff-2-gold-narxi-somda">Цена Standoff 2 Gold</Link>, а порядок покупки — в руководстве <Link href="/blog/standoff-2-gold-sotib-olish">Покупка Gold</Link>. О том, как вводить ID и поле сервера в другой игре, рассказано в <Link href="/blog/mobile-legends-id-qayerda-server-id">руководстве по ID в Mobile Legends</Link>, а общий порядок пополнения игрового счёта — в статье <Link href="/blog/oyin-hisobini-toldirish">Пополнение счёта</Link>.</p>
      <p><b>Заказ:</b> <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Перед оплатой проверьте выбранный пакет, ID и сумму.</p>
      <h2 id="standoff-2-gold-uchun-id">ID для Standoff 2 Gold: главное правило</h2>
      <p>ID — цифровой признак аккаунта: он не меняется и не повторяется. Ник — всего лишь отображение. Перед заказом зайдите в аккаунт, куда нужен Gold, скопируйте число и введите в бота именно его, а не ник. Тогда Gold придёт на правильный аккаунт.</p>
      <p>Если при поиске ID возникнут сомнения, воспользуйтесь подсказками официального магазина или уточните детали до заказа в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes", label: "How to Activate Promo Codes | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/16191709-privacy-policy", label: "Privacy Policy | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one", label: "I want a cool-looking ID! How can I get one? | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://store.standoff2.com/ru-RU", label: "Магазин | Standoff 2" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Где в Standoff 2 находится ID?", answer: "На экране, связанном с профилем; точное место может отличаться в зависимости от версии игры." },
  { question: "Как отличить ID от ника?", answer: "Идентификатор аккаунта нужно отделять от текстового ника. Для ввода в бота используется именно ID игрока." },
  { question: "Сколько цифр в ID Standoff 2?", answer: "Длина ID видна в игровом профиле. В бота вписывайте цифровую строку целиком." },
  { question: "Можно ли изменить ID?", answer: "Нет, игровой ID не меняется. Поэтому при копировании важно не ошибиться." },
  { question: "У меня открыт второй аккаунт, какой ID вводить?", answer: "Тот, который взят в аккаунте, куда должен прийти Gold. Учитывается не открытый на экране аккаунт, а тот, куда нужна валюта." },
  { question: "Достаточно ли одного ID для покупки Gold?", answer: "Да, для Standoff 2 Gold нужен только ID игрока. Пароль, SMS-код или данные для входа не запрашиваются." },
  { question: "Как ввести ID в бота?", answer: "В @StarsPaymee_bot выберите раздел Standoff 2 Gold, впишите число в поле ID, затем выберите пакет." },
  { question: "Вернут ли Gold, если ID введён с ошибкой?", answer: "Если заказ дошёл до другого аккаунта, возврат невозможен. Если товар вообще не доставлен, отправка повторяется с правильным ID." },
  { question: "Откуда можно скопировать ID Standoff 2?", answer: "Только из игрового профиля: перепишите цифры вручную или скопируйте с экрана. Не полагайтесь на числа из сторонних списков." },
  { question: "Где видна цена?", answer: "Пакеты и сумма в сумах отображаются в окне заказа в боте. Проверьте её перед оплатой." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Your profile shows account details. What a Gold order needs is the numeric player ID, not the nickname. A nickname is text, and the same one can appear on another player; the ID is issued to each account separately and never changes. Below: where to find the ID, which one to pick when a second account is still open, and exactly what to type into the bot.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#standoff-2-id-qayerda-profil", label: "Where is the Standoff 2 ID and how do you find it on the profile screen?" },
          { href: "#raqamli-id-va-nik-farqi", label: "Numeric ID vs nickname: which one do you copy?" },
          { href: "#nega-standoff-2-id-kerak", label: "Why do you need the Standoff 2 ID at all?" },
          { href: "#ikkinchi-akkaunt-ochiq-qolgan-bolsa", label: "A second account is still open — which ID do I use?" },
          { href: "#id-ni-nusxalashda-uchraydigan-5", label: "5 mistakes people make when copying the ID" },
          { href: "#standoff-2-gold-olishda-id", label: "How do you enter the ID when buying Standoff 2 Gold?" },
          { href: "#notogri-id-kiritilsa-nima-qilinadi", label: "What happens if you enter the wrong ID?" },
          { href: "#standoff-2-id-ozgartirilishi-mumkinmi", label: "Can you change your Standoff 2 ID?" },
          { href: "#gold-paketlari-va-narxni-qayerdan", label: "Where can you see Gold packages and prices?" },
          { href: "#standoff-2-gold-uchun-id", label: "Standoff 2 Gold ID: the main rule" },
        ]}
      />
      <h2 id="standoff-2-id-qayerda-profil">Where is the Standoff 2 ID and how do you find it on the profile screen?</h2>
      <p>The official store page carries instruction screens for locating the ID, which means it sits somewhere visible in the game interface. The steps below are about finding it.</p>
      <Steps>
        <Step title={"Open the game and go to the profile section"}>account details live in the profile section.</Step>
        <Step title={"Open your own profile"}>this is where the nickname, avatar and account details appear.</Step>
        <Step title={"Find the numeric ID line on the profile screen"}>the ID is what the game uses to identify the account.</Step>
        <Step title={"Copy the number by hand or from the screen"}>a single wrong digit sends the order to a different account.</Step>
        <Step title={"Compare it a second time"}>check that what you wrote matches the number in the game.</Step>
      </Steps>
      <p>If you cannot find the numeric string, compare it with the instruction screens on the official store page: <a href={"https://store.standoff2.com/ru-RU"} target="_blank" rel="noopener noreferrer">store.standoff2.com</a>. The numbers in game currency, level and stats are not the ID.</p>
      <h2 id="raqamli-id-va-nik-farqi">Numeric ID vs nickname: which one do you copy?</h2>
      <CompareTable
        headers={["Trait", "Player ID", "Nickname"]}
        rows={[
          ["What it looks like", "An identifier assigned to the account", "A nickname in text form"],
          ["Where it is stored", "Under Account and Login Data", "Under Profile Data, alongside the avatar and email"],
          ["Does it identify the account", "Yes, it is the primary identifier", "No"],
          ["Can it repeat", "Unique to each account", "May look similar on another player"],
          ["Can it be changed", "No", "It is not an account identifier"],
          ["For a Gold order", "This is what you enter", "Not entered"],
        ]}
      />
      <p>The most important row in that table is the last one. If you type a nickname into the bot, the account cannot be identified, because accounts are matched by their numeric ID. That is why only the numeric ID is used.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="nega-standoff-2-id-kerak">Why do you need the Standoff 2 ID at all?</h2>
      <p>The ID is the reliable way to identify an account. Official documentation mentions it in several places:</p>
      <ul>
        <li>Activating a promo code requires the account ID, and after that you tap Search and select the account with exactly that ID (<a href={"https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes"} target="_blank" rel="noopener noreferrer">promo code guide</a>).</li>
        <li>For a purchase or payment problem, support asks for your in-game ID and a screenshot of the payment receipt (<a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">purchase issue</a>).</li>
        <li>The privacy policy states that a unique ID is assigned when an account is created and that the account is identified by that ID (<a href={"https://help.standoff2.com/en/articles/16191709-privacy-policy"} target="_blank" rel="noopener noreferrer">privacy policy</a>).</li>
      </ul>
      <p>So the ID is technical data inside the game, while the nickname is the look a player chooses. The two do not do the same job.</p>
      <h2 id="ikkinchi-akkaunt-ochiq-qolgan-bolsa">A second account is still open — which ID do I use?</h2>
      <p>The rule is simple: you enter the ID taken from the account you want the Gold to land on.</p>
      <p>A common situation in practice: one account on the phone, another one left open on a tablet or an old device. The bot identifies the account from the ID you typed and has no idea which device you sent it from. So the ID that goes in is the one belonging to the account that needs the Gold, not the account currently on screen.</p>
      <p>How to check:</p>
      <ol>
        <li>Sign in to the account you plan to buy Gold for.</li>
        <li>Open the profile and copy the ID.</li>
        <li>Switch to the other account and make sure a different number is shown there.</li>
        <li>Enter the first account’s number into the bot.</li>
      </ol>
      <p>If you do not remember either ID, write both down before ordering. That way you will not mix them up.</p>
      <h2 id="id-ni-nusxalashda-uchraydigan-5">5 mistakes people make when copying the ID</h2>
      <ul>
        <li><b>A space or a dash sneaks into the copy</b> — the bot expects digits only, and any extra character causes an error.</li>
        <li><b>The number gets cut off halfway</b> — if the line on screen is not copied in full, the ID will not match any account.</li>
        <li><b>You write down the other account’s ID</b> — the account open on the tablet and the one you play on the phone are different accounts.</li>
        <li><b>You swap it for the nickname</b> — in some games the nickname is numeric too, but in Standoff 2 the ID is a separate numeric line.</li>
        <li><b>You do not think about changing it after writing it down</b> — the ID does not change, so an old note keeps working just fine.</li>
      </ul>
      <h2 id="standoff-2-gold-olishda-id">How do you enter the ID when buying Standoff 2 Gold?</h2>
      <p>Standoff 2 Gold is available through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> and is issued by player ID only. No password, SMS code or account access details are requested.</p>
      <Steps>
        <Step title={"Open the bot and pick the Standoff 2 Gold section"}>the section name is visible in the bot menu.</Step>
        <Step title={"Enter your player ID"}>digits only, not the nickname.</Step>
        <Step title={"Check the ID twice"}>compare the digits one by one with the screen in the game.</Step>
        <Step title={"Choose a package"}>packages and prices in soum are shown in the bot.</Step>
        <Step title={"Confirm the payment"}>once the payment is confirmed, Gold usually reaches the game balance in about 5 minutes.</Step>
      </Steps>
      <p>Before paying, read the package name and the amount one more time. Payment is made in soum.</p>
      <h2 id="notogri-id-kiritilsa-nima-qilinadi">What happens if you enter the wrong ID?</h2>
      <p>The outcome depends on the state of the ID you entered:</p>
      <CompareTable
        headers={["Situation", "What happens"]}
        rows={[
          ["The ID is wrong, no such account exists", "The product never arrives; it is resent with the correct ID"],
          ["The ID exists but belongs to someone else", "The Gold lands on that account and cannot be refunded"],
          ["The order was not completed at all", "Contact support with the order number"],
        ]}
      />
      <p>If anything feels uncertain, stop before paying and recheck the ID. If you need help — <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, with the order number.</p>
      <h2 id="standoff-2-id-ozgartirilishi-mumkinmi">Can you change your Standoff 2 ID?</h2>
      <p>No. The official knowledge base states that the in-game ID cannot be changed (<a href={"https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one"} target="_blank" rel="noopener noreferrer">article about IDs</a>). That means the ID is assigned to the account once and stays there.</p>
      <p>The nickname is a different matter: it is text, and the player picks it. So when you write the ID down, look at the digits only, not at the letters in the nickname.</p>
      <h2 id="gold-paketlari-va-narxni-qayerdan">Where can you see Gold packages and prices?</h2>
      <p>Standoff 2 Gold packages and the prices in soum are shown in the order window inside the bot.</p>
      <p>General information about pricing is covered in <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold price</Link>, and the buying procedure is described in the <Link href="/blog/standoff-2-gold-sotib-olish">Gold buying guide</Link>. How the ID and server field are entered in another game is explained in the <Link href="/blog/mobile-legends-id-qayerda-server-id">Mobile Legends ID guide</Link>, and the general procedure for topping up a game account is in <Link href="/blog/oyin-hisobini-toldirish">topping up an account</Link>.</p>
      <p><b>Order:</b> <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Before paying, check the selected package, the ID and the amount.</p>
      <h2 id="standoff-2-gold-uchun-id">Standoff 2 Gold ID: the main rule</h2>
      <p>The ID is an account’s numeric marker: it never changes and never repeats. The nickname is just a look. Before ordering, sign in to the account that needs the Gold, copy the number, and enter exactly that number into the bot rather than the nickname. That way the Gold lands on the right account.</p>
      <p>If you are unsure about finding the ID, use the instructions on the official store page, or ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before placing the order.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://help.standoff2.com/en/articles/12703974-how-to-activate-promo-codes", label: "How to Activate Promo Codes | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/16191709-privacy-policy", label: "Privacy Policy | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5323912-i-want-a-cool-looking-id-how-can-i-get-one", label: "I want a cool-looking ID! How can I get one? | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://store.standoff2.com/ru-RU", label: "Магазин | Standoff 2" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Where is the ID in Standoff 2?", answer: "On the screen tied to your profile; the exact spot can differ between versions." },
  { question: "How do I tell the ID apart from the nickname?", answer: "Separate the account identifier from the nickname text. The player ID is what goes into the bot." },
  { question: "How many digits does a Standoff 2 ID have?", answer: "The length is visible in your game profile. Enter the whole numeric string into the bot." },
  { question: "Can I change the ID?", answer: "No, the in-game ID cannot be changed. That is why copying it accurately matters." },
  { question: "My second account is still open — which ID do I enter?", answer: "The one from the account you want the Gold on. What counts is the account that needs the Gold, not the one currently on screen." },
  { question: "Is the ID enough to buy Gold?", answer: "Yes, Standoff 2 Gold needs only the player ID. No password, SMS code or account access details are requested." },
  { question: "How do I enter the ID in the bot?", answer: "In @StarsPaymee_bot choose the Standoff 2 Gold section, type the number into the ID field, then pick a package." },
  { question: "If I enter the wrong ID, is the Gold refunded?", answer: "If the order reached another account, it is not refunded. If the product never arrived, it is resent with the correct ID." },
  { question: "Where can I copy the Standoff 2 ID from?", answer: "Only from your game profile: copy the number by hand or from the screen. Do not rely on numbers in third-party lists." },
  { question: "Where is the price shown?", answer: "Packages and the amount in soum are shown in the order window inside the bot. Check it before paying." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 315,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  keywords: ["standoff 2 id qayerda","standof id topish","standoff 2 id qanaqa olinadi","standoff 2 id va nik farqi","standoff 2 o‘yinchi id","standoff 2 gold uchun id","standoff 2 id qayerda ko‘rinadi","standoff 2 id nusxalash","standoff 2 id raqami","standoff 2 найти id","standoff 2 где найти id","standoff 2 id и ник"],
  howToSteps: [
    { name: "O‘yinni ochib, profil bo‘limiga o‘ting", text: "akkaunt ma’lumotlari profil bo‘limida ko‘rinadi." },
    { name: "O‘z profilingizni oching", text: "bu yerda nik, avatar va akkaunt ma’lumotlari ko‘rinadi." },
    { name: "Profil ekranida raqamli ID qatorini toping", text: "ID akkauntni aniqlash uchun ishlatiladi." },
    { name: "Raqamni qo‘lda ko‘chirib oling yoki ekrandan nusxa oling", text: "bitta raqamni xato yozish buyurtmani boshqa akkauntga yuboradi." },
    { name: "Ikkinchi marta solishtiring", text: "o‘yindagi raqam bilan yozib olganingiz bir xilligini tekshiring." },
  ],
  locales: {
    uz: {
      title: "Standoff 2 ID qayerda? Nikdan ajratishning 5 qadami",
      excerpt: "Gold buyurtmasi uchun profildagi nik emas, raqamli o‘yinchi ID nusxalanadi — u akkauntga biriktirilgan va o‘zgarmaydi. ID ni qayerdan topish va ikkinchi akkaunt ochiq qolganda to‘g‘ri tanlash yo‘li.",
      metaTitle: "Standoff 2 ID qayerda? Nikdan ajratishning 5 qadami",
      metaDescription: "Gold buyurtmasi uchun profildagi nik emas, raqamli o‘yinchi ID nusxalanadi — u akkauntga biriktirilgan va o‘zgarmaydi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Где найти ID в Standoff 2? 5 шагов, чтобы не спутать с ником",
      excerpt: "Для заказа Gold копируют не ник из профиля, а цифровой ID игрока — он привязан к аккаунту и не меняется. Разбираем, где найти ID и как правильно выбрать, если открыт второй аккаунт.",
      metaTitle: "Где найти ID в Standoff 2? 5 шагов, чтобы не спутать с ником",
      metaDescription: "Для заказа Gold копируют не ник из профиля, а цифровой ID игрока — он привязан к аккаунту и не меняется.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "Standoff 2 ID: 5 steps to separate it from your nickname",
      excerpt: "For a Gold order you copy the numeric player ID, not the nickname — it is tied to the account and never changes. Where to find the ID, and how to pick the right one when a second account is still open.",
      metaTitle: "Standoff 2 ID: 5 steps to separate it from your nickname",
      metaDescription: "For a Gold order you copy the numeric player ID, not the nickname — it is tied to the account and never changes.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
