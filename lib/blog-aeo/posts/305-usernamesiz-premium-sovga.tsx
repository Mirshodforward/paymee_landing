import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "usernamesiz-premium-sovga";

/**
 * Username’siz odamga Telegram Premium sovg‘a qilish
 *
 * Avtoblogyoz yasagan maqola (2026-12-31): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O'zbekistonlik Telegram foydalanuvchisi do'sti uchun Telegram Premium sovg'a qilmoqchi, lekin do'stining username'i yo'q. Username'siz qanday qilib Premium olish mumkinligini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-31):
 *   https://telegram.org/faq_premium
 *   https://telegram.org/faq
 *   https://translations.telegram.org/en/android/settings/UsernameHelp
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
  return <p>Do‘stingizda username yo‘q. Unga Telegram Premium’ni qanday sovg‘a qilaman? Telegram Premium’ni sovg‘a qilishning ikki asosiy yo‘li bor:</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#botda-faqat-username-orqali", label: "Botda faqat @username orqali" },
          { href: "#username-nima-va-uni-qanday", label: "Username nima va uni qanday o‘rnataman?" },
          { href: "#dostimda-username-yoq-uni-qanday", label: "Do‘stimda username yo‘q, uni qanday so‘rayman?" },
          { href: "#botda-username-orqali-premium-sovga", label: "Botda username orqali Premium sovg‘a qilish qadamlari" },
          { href: "#telefon-raqami-yoki-ism-bilan", label: "Telefon raqami yoki ism bilan Premium olish mumkinmi?" },
          { href: "#premium-sovgasining-narxi-va-muddati", label: "Premium sovg‘asining narxi va muddati" },
          { href: "#xato-va-ogohlantirishlar", label: "Xato va ogohlantirishlar" },
          { href: "#usernamesiz-odamga-premium-berishning-alternativasi", label: "Username’siz odamga Premium berishning alternativasi" },
          { href: "#tez-tez-beriladigan-maslahatlar", label: "Tez-tez beriladigan maslahatlar" },
        ]}
      />
      <Steps>
        <Step title={"Bot orqali"}>Agar do‘stingizda @username bo‘lsa, siz <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">StarsPaymee</a> botida uning @nom’ini kiritib, so‘mda to‘lab buyurtma berasiz.</Step>
        <Step title={"Telegram ilovasi orqali"}>Agar do‘stingizda username bo‘lmasa, siz Telegram ilovasining o‘zida do‘stingiz bilan suhbat ochib, uning profiliga o‘tib, uchta nuqta (More) tugmasini bosing va «Gift Premium» variantini tanlang; to‘lov Telegram ko‘rsatgan usul (masalan, bank karta, ilova do‘koni yoki Stars) orqali amalga oshiriladi – shu ekranda narxni va kartangiz qabul qilinishini tekshiring.</Step>
      </Steps>
      <h2 id="botda-faqat-username-orqali">Botda faqat @username orqali</h2>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">StarsPaymee</a> boti orqali Telegram Premium’ni sovg‘a qilish uchun oluvchining <b>@ bilan boshlanuvchi username</b>’i talab qilinadi. Agar mavjud bo‘lmagan username yozilsa, buyurtma ochilmaydi.</p>
      <CompareTable
        headers={["Nima kerak?", "Nima uchun kerak?"]}
        rows={[
          [<span key="r0c0"><b>Oluvchining @username’i</b></span>, "Botda Premium buyurtmasini ochish uchun. Botda telefon raqami yoki ism bilan ochib bo‘lmaydi."],
          [<span key="r1c0"><b>To‘g‘ri username</b></span>, "Kiritilgan @nom profil surati va ismi bilan to‘g‘ri ekanligini tekshirish. Noto‘g‘ri yozilsa Premium boshqa akkauntga tushib, pul qaytarilmaydi."],
          [<span key="r2c0"><b>Oluvchida faol Premium yo‘qlik</b></span>, "Agar do‘stingizda allaqachon Premium obunasi bo‘lsa, bot yangi buyurtma ochilmasligini bildiradi."],
        ]}
      />
      <h2 id="username-nima-va-uni-qanday">Username nima va uni qanday o‘rnataman?</h2>
      <p><b>Username (foydalanuvchi nomi)</b> — Telegram’dagi ochiq manzilingiz, masalan, @malika_sh. U <b>bepul</b> o‘rnatiladi va o‘zgartiriladi (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>).</p>
      <p>Username majburiy emas — siz hech qanday @nom o‘rnatmasdan Telegram’dan foydalana olasiz (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Lekin, <b>Bot orqali Premium sovg‘asini qabul qilish uchun</b> oluvchida username bo‘lishi shart.</p>
      <Steps>
        <Step title={"Username o‘rnatish —"}>Telegram’dagi *Sozlamalar → Username* bo‘limiga kirib, istalgan nomni yozing. U faqat <b>a–z harflari, 0–9 raqamlari va pastgi chiziq (_)</b> dan iborat bo‘lishi, kamida <b>5 belgi</b> uzunlikda bo‘lishi kerak (<a href={"https://translations.telegram.org/en/android/settings/UsernameHelp"} target="_blank" rel="noopener noreferrer">Username Help</a>).</Step>
        <Step title={"Username tekshirish —"}>O‘rnatilgan @nom’ni Telegram qidiruviga yozib, profil ochilishini va u to‘g‘ri ekanligini tekshiring.</Step>
      </Steps>
      <InlineCta text={"Telegram Premium muddatini tanlang"} product={{ kind: "premium", months: 3 }} />
      <h2 id="dostimda-username-yoq-uni-qanday">Do‘stimda username yo‘q, uni qanday so‘rayman?</h2>
      <p>Agar do‘stingizda username yo‘q bo‘lsa va siz bot orqali sovg‘a qilmoqchi bo‘lsangiz, unga bitta muloyim xabar yozishingiz mumkin:</p>
      <Notice label={"Muhim"}>Salom! Senga Telegram Premium sovg‘a qilmoqchi edim. Buning uchun profilingizda @ nom (username) bo‘lishi kerak. Sozlamalar → Username’ga kirib, kamida 5 belgidan iborat ochiq manzil o‘rnatib bersang bo‘ladi. Keyin menga @nom’ingni yubor, men sovg‘ani yuboraman.</Notice>
      <p><b>Diqqat:</b> username telefon raqamini ko‘rsatmaydi, lekin uni bilgan har kim profilni topib, xabar yozishi mumkin. Do‘stingiz buni istamasa, Premium kelgach username’ni olib tashlaydi, Premium akkauntda qoladi.</p>
      <p>Do‘stingiz username o‘rnatgach, siz uning to‘liq @nom’ini (masalan, @bobur_2025) aniq ko‘chirib, buyurtma ochishda kiritasiz.</p>
      <h2 id="botda-username-orqali-premium-sovga">Botda username orqali Premium sovg‘a qilish qadamlari</h2>
      <Steps>
        <Step title={"Username’ni to‘g‘ri tekshirish"}>Do‘stingizning @nom’ini oling va uni Telegram’da qidirib ko‘ring. Chiqqan profil surati va ismi to‘g‘ri ekanligini solishtiring.</Step>
        <Step title={"Botda buyurtma ochish"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’ga kirib, «Premium» bo‘limini tanlang. Keyin oluvchi qismiga do‘stingizning @username’ini aniq yozing (masalan, @sevara_07).</Step>
        <Step title={"Muddat va to‘lov"}>3 oy, 6 oy yoki 12 oylik Premium’ni tanlang. Narx botda ko‘rsatiladi: {som(premium(3), "uz")}, {som(premium(6), "uz")} yoki {som(premium(12), "uz")}. To‘lov usuli sifatida QR, kartaga o‘tkazma, Click, Payme, Uzum Bank yoki Paynet’ni tanlang. <b>Eslatma:</b> Click, Payme, Uzum va Paynet usullarida 12% qo‘shiladi (100 so‘mgacha yaxlitlanadi). Yakuniy summani to‘lov oynasida ko‘rganingizdan keyin tasdiqlang.</Step>
        <Step title={"Yetkazilishini kuzatish"}>To‘lov tasdiqlangach, bot Premium’ni tanlangan @username’ga yuboradi. Agar oluvchida allaqachon faol Premium obunasi bo‘lsa, bot buni bildiradi va yangi buyurtma ochilmaydi.</Step>
      </Steps>
      <h2 id="telefon-raqami-yoki-ism-bilan">Telefon raqami yoki ism bilan Premium olish mumkinmi?</h2>
      <p><b>Botda — yo‘q, mumkin emas.</b> Bot orqali Premium sovg‘a qilish faqat <b>public username (@nom)</b> orqali amalga oshiriladi.</p>
      <p><b>Telegram ilovasining o‘zida —</b> Agar sizda do‘stingiz bilan suhbatingiz bo‘lsa, uning profiliga o‘tib, u yerda «Gift Premium» tugmasini bosing. Bunda username ham, telefon raqami ham yozilmaydi, chunki sovg‘a ochiq turgan profilga yuboriladi.</p>
      <p>Agar siz o‘zingizga Premium sotib olayotgan bo‘lsangiz, botdan foydalanish uchun username kerak; agar username bo‘lmasa, Telegram ilovasining o‘zidan sotib olishingiz mumkin.</p>
      <h2 id="premium-sovgasining-narxi-va-muddati">Premium sovg‘asining narxi va muddati</h2>
      <p>StarsPaymee orqali Telegram Premium’ni faqat <b>3 oy</b>, <b>6 oy</b> va <b>12 oy</b> muddatga sovg‘a qilish mumkin. 1 oylik tarif hozircha sotuvda mavjud emas.</p>
      <CompareTable
        headers={["Muddat", "Bazaviy narx (QR, UzCard/HUMO o‘tkazma, balans)", "Eslatma"]}
        rows={[
          [<span key="r0c0"><b>3 oy</b></span>, `${som(premium(3), "uz")}`, "Click, Payme, Uzum, Paynet’da +12% (100 so‘mgacha yaxlitlanadi)."],
          [<span key="r1c0"><b>6 oy</b></span>, `${som(premium(6), "uz")}`, "Yakuniy summa to‘lov oynasida ko‘rsatiladi."],
          [<span key="r2c0"><b>12 oy</b></span>, `${som(premium(12), "uz")}`, "To‘lashdan oldin summani tekshiring."],
        ]}
      />
      <p>Oluvchi qaysi davlatda yashashining ahamiyati yo‘q, StarsPaymee’dagi narx o‘zgarmaydi. To‘lov usuliga qarab yakuniy summa o‘zgarishi mumkinligini unutmang.</p>
      <h2 id="xato-va-ogohlantirishlar">Xato va ogohlantirishlar</h2>
      <ul>
        <li><b>Noto‘g‘ri username kiritish:</b> Agar siz xato @nom yozsangiz va buyurtma amalga oshirilsa, Premium boshqa (noto‘g‘ri) akkauntga tushadi. Pul qaytarilmaydi. Shu sababli, oluvchining profil surati va ismini to‘lovdan oldin solishtiring.</li>
        <li><b>Oluvchida allaqachon Premium bor:</b> Agar do‘stingizda faol Premium obunasi bo‘lsa, bot sizga «Bu akkauntda Premium allaqachon bor» degan xabar ko‘rsatadi va yangi buyurtma ochilmaydi. Bu holat haqida batafsil ma’lumotni <Link href="/blog/premium-bor-odamga-premium-sovga">Premium bor odamga Premium sovga</Link> maqolasida o‘qishingiz mumkin.</li>
        <li><b>Username o‘zgartirilganda:</b> Premium sovg‘asi akkauntga biriktiriladi, username’ga emas. Agar oluvchi Premium olgach o‘z username’ini o‘zgartirsa, Premium yo‘qolmaydi — u hali ham shu akkauntda qoladi.</li>
        <li><b>To‘lov muammolari:</b> Agar to‘lovda muammo bo‘lsa yoki Premium 10 daqiqadan keyin ham yetkazilmagan bo‘lsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami va chek bilan murojaat qiling. Operatorlar Toshkent vaqti bilan 08:00–24:00 oralig‘ida ishlaydi.</li>
        <li><b>Muddat tanlashda ehtiyot bo‘ling.</b> Agar do‘stingizga 3 oylik Premium sovg‘a qilsangiz, u 3 oydan keyin avtomatik uzaymaydi. U obunasini uzaytirish uchun o‘zi harakat qilishi kerak.</li>
      </ul>
      <h2 id="usernamesiz-odamga-premium-berishning-alternativasi">Username’siz odamga Premium berishning alternativasi</h2>
      <p>Agar do‘stingiz username o‘rnatishni istamasa, ikkinchi yo‘ldan foydalanishingiz mumkin: <b>Telegram ilovasining o‘zida uning profiliga o‘tib, «Gift Premium» tugmasini bosing.</b></p>
      <p>Oxirgi chora sifatida, agar ikkala usul ham mos kelmasa, <b>unga pul yuborib, u o‘zi Premium sotib olishini so‘rashingiz</b> mumkin. Do‘stingiz o‘z akkauntiga kirib, Telegram’dagi *Sozlamalar → Telegram Premium* bo‘limidan yoki <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali (agar u o‘zi uchun botdan foydalansa, unga username kerak bo‘ladi) o‘zi uchun Premium sotib olishi mumkin.</p>
      <h2 id="tez-tez-beriladigan-maslahatlar">Tez-tez beriladigan maslahatlar</h2>
      <ul>
        <li><b>Katta sovg‘a rejalaringiz bormi?</b> Bir nechta odamga Premium sovg‘a qilishni rejalashtiryapsizmi? <Link href="/blog/yangi-yilga-telegram-premium-sovga">Yangi yilga 3 kishiga Telegram Premium</Link> maqolasidagi guruhli xarid va oldindan sozlash maslahatlariga qarang.</li>
        <li><b>Chet eldagi do‘stingiz bormi?</b> Oluvchi qaysi davlatda yashashining ahamiyati yo‘q: sovg‘a chet eldagi do‘stingizga ham yetib boradi. Bu haqda <Link href="/blog/chet-elga-telegram-premium-sovga">Chet eldagi do‘stga Telegram Premium sovg‘a qilish mumkinmi?</Link> maqolasida batafsil yozilgan.</li>
        <li><b>Byudjetingiz cheklanganmi?</b> 3 oylik va 6 oylik Premium o‘rtasida qanday tanlash kerakligi haqida fikr yuritmoqchimisiz? <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">Telegram Premium: 3 oylikmi, 6 oylikmi? Farqi 56 100 so‘m</Link> maqolasida hisob-kitob va solishtirishlar mavjud.</li>
      </ul>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://translations.telegram.org/en/android/settings/UsernameHelp", label: "Translations – UsernameHelp" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Do‘stimda username yo‘q. Unga Telegram Premiumni qanday sovg‘a qilaman?", answer: "Ikki yo‘li bor: 1) Do‘stingiz Telegram ilovasida Sozlamalar → Username bo‘limiga kirib, kamida 5 belgidan iborat bepul @nom o‘rnatsin, keyin siz uning to‘liq @username’ini @StarsPaymee_bot da Premium buyurtmasi ochishda kiritasiz. 2) Agar username o‘rnatish istamasangiz, Telegram ilovasining o‘zida do‘stingiz bilan suhbat ochib, uning profiliga o‘tib, uchta nuqta (More) tugmasini bosing va «Gift Premium» variantini tanlang." },
  { question: "Telefon raqami orqali Telegram Premium sotib olsam bo‘ladimi?", answer: "Botda — yo‘q, mumkin emas. Bot orqali Premium sovg‘a qilish faqat @username orqali amalga oshiriladi. Telegram ilovasining o‘zida esa, agar sizda do‘stingiz bilan suhbatingiz bo‘lsa, uning profiliga o‘tib, u yerda «Gift Premium» tugmasini bosish orqali amalga oshirish mumkin." },
  { question: "Username qanday o‘rnatiladi va u bepulmi?", answer: "Username bepul o‘rnatiladi. Telegram’dagi Sozlamalar → Username bo‘limiga kirib, a–z harflari, 0–9 raqamlari va pastgi chiziq (_) dan iborat, kamida 5 belgili istalgan nomni yozib saqlashingiz mumkin. Uni keyin istalgan vaqt o‘zgartirish yoki olib tashlash mumkin." },
  { question: "Noto‘g‘ri username kiritib qo‘ysam, pulim qaytariladimi?", answer: "Agar xato @nom kiritilsa va buyurtma bajarilsa (ya’ni, Premium boshqa akkauntga tushsa), pul qaytarilmaydi. Shu sababli to‘lovdan oldin oluvchining @username’ini Telegram qidiruvida tekshirib, profil surati va ismini solishtirish juda muhim." },
  { question: "Oluvchida allaqachon Premium bo‘lsa, yangi sovg‘a qilish mumkinmi?", answer: "Mumkin emas. Agar oluvchida faol Premium obunasi bo‘lsa, bot yangi buyurtma ochilmasligini bildiradi. Premium muddati tugagachgina yangi sovg‘a qilish mumkin. Batafsil ma’lumot uchun premium bor odamga premium sovga maqolasiga qarang." },
  { question: "3 oylik Premium narxi qancha?", answer: `3 oylik Telegram Premium’ning bazaviy narxi ${som(premium(3), "uz")}. Bu narx QR to‘lov, UzCard/HUMO kartaga o‘tkazma yoki bot balansidan to‘lashda amal qiladi. Agar Click, Payme, Uzum Bank yoki Paynet orqali to‘lasangiz, yakuniy summa 12% ga oshadi (100 so‘mgacha yaxlitlanadi). To‘lov oynasidagi yakuniy summani har doim tekshiring.` },
  { question: "Click orqali to‘lasam, narx o‘shib ketadimi?", answer: "Ha, Click, shuningdek Payme, Uzum Bank va Paynet orqali to‘lashda bazaviy narxga 12% qo‘shimcha qo‘shiladi (100 so‘mgacha yaxlitlanadi). QR to‘lov, kartaga o‘tkazma yoki bot balansidan to‘lashda esa bazaviy narx o‘zgarishsiz qoladi." },
  { question: "Premium sovg‘asini chet eldagi do‘stga yubora olamanmi?", answer: "Ha, oluvchi qaysi davlatda yashashining ahamiyati yo‘q. Muhimi, agar siz bot orqali sovg‘a qilsangiz, oluvchida @username bo‘lishi kerak." },
  { question: "Premium olgach do‘stim username’ini o‘zgartirsa, Premium yo‘qoladimi?", answer: "Yo‘q, Premium akkauntga biriktiriladi, username’ga emas. Shuning uchun oluvchi Premium olgach username’ini o‘zgartirsa yoki butunlay olib tashlasa ham, Premium obunasi muddati tuggunicha akkauntda qoladi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>У друга нет username. Как ему подарить Telegram Premium?</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#botda-faqat-username-orqali", label: "Почему в боте нужен username?" },
          { href: "#username-nima-va-uni-qanday", label: "Что такое username и как его установить?" },
          { href: "#dostimda-username-yoq-uni-qanday", label: "Как попросить друга установить username?" },
          { href: "#botda-username-orqali-premium-sovga", label: "Шаги для отправки подарка через бот" },
          { href: "#telefon-raqami-yoki-ism-bilan", label: "Можно ли купить Premium по номеру телефона?" },
          { href: "#premium-sovgasining-narxi-va-muddati", label: "Цена и срок подарка" },
          { href: "#xato-va-ogohlantirishlar", label: "Ошибки и предупреждения" },
          { href: "#usernamesiz-odamga-premium-berishning-alternativasi", label: "Альтернатива для человека без username" },
          { href: "#tez-tez-beriladigan-maslahatlar", label: "Полезные ссылки" },
        ]}
      />
      <p>Есть два официальных способа подарить Telegram Premium:</p>
      <Steps>
        <Step title={"Через бот (например, StarsPaymee)"}>обязательно нужен @username получателя.</Step>
        <Step title={"Через приложение Telegram"}>откройте чат с другом, его профиль, выберите «Подарить Premium» — username не требуется.</Step>
      </Steps>
      <p>Если у друга нет username и вы хотите заказать через бот, сначала попросите его бесплатно установить его в Telegram, а затем в боте введите полное @имя для оформления заказа.</p>
      <h2 id="botda-faqat-username-orqali">Почему в боте нужен username?</h2>
      <p>В боте <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">StarsPaymee</a> для открытия заказа обязательно нужно указать <b>username, начинающийся с @</b>. Это требование системы бота.</p>
      <CompareTable
        headers={["Что нужно?", "Зачем нужно?"]}
        rows={[
          [<span key="r0c0"><b>@username получателя</b></span>, "Без него заказ в боте не откроется. В приложении Telegram можно подарить через профиль друга."],
          [<span key="r1c0"><b>Правильный username</b></span>, "Если ввести ошибку в боте, Premium попадёт на другой аккаунт, деньги не вернутся."],
          [<span key="r2c0"><b>Отсутствие активного Premium у получателя</b></span>, "Если у друга уже есть Premium, бот сообщит, что новый заказ открыть нельзя."],
        ]}
      />
      <h2 id="username-nima-va-uni-qanday">Что такое username и как его установить?</h2>
      <p><b>Username (имя пользователя)</b> — ваш публичный адрес в Telegram, например, @malika_sh. Он устанавливается <b>бесплатно</b> и может быть изменён (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>).</p>
      <p>Username не обязателен, но <b>для получения подарка Premium через бот</b> он нужен.</p>
      <Steps>
        <Step title={"Установка"}>В Telegram зайдите в *Настройки → Username* и введите любое имя. Оно должно состоять только из <b>букв a–z, цифр 0–9 и нижнего подчёркивания (_)</b>, длина — не менее <b>5 символов</b> (<a href={"https://translations.telegram.org/en/android/settings/UsernameHelp"} target="_blank" rel="noopener noreferrer">Username Help</a>).</Step>
        <Step title={"Проверка"}>Введите установленное @имя в поиск Telegram, убедитесь, что открывается правильный профиль.</Step>
      </Steps>
      <InlineCta text={"Выберите срок Telegram Premium"} product={{ kind: "premium", months: 3 }} />
      <h2 id="dostimda-username-yoq-uni-qanday">Как попросить друга установить username?</h2>
      <p>Напишите ему простое сообщение:</p>
      <Notice label={"Важно"}>Привет! Хочу подарить тебе Telegram Premium через бот. Для этого в твоём профиле должен быть @ник (username). Зайди в Настройки → Username и установи любой публичный адрес из не менее 5 символов. Потом отправь мне свой @ник, и я подарю Premium.</Notice>
      <p><b>Важно:</b> username не показывает номер телефона, но любой, кто его знает, может найти профиль и написать. Его можно удалить после получения Premium, и Premium останется на аккаунте.</p>
      <p>Когда друг установит username, точно скопируйте его полное @имя (например, @bobur_2025) для оформления заказа в боте.</p>
      <h2 id="botda-username-orqali-premium-sovga">Шаги для отправки подарка через бот</h2>
      <Steps>
        <Step title={"Проверить username"}>Найдите @имя друга в Telegram. Сравните фото профиля и имя.</Step>
        <Step title={"Открыть заказ"}>Зайдите в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, выберите «Premium». В поле получателя точно введите @username друга.</Step>
        <Step title={"Выбрать срок и оплатить"}>Выберите Premium на 3, 6 или 12 месяцев. Цена будет показана: {som(premium(3), "ru")}, {som(premium(6), "ru")} или {som(premium(12), "ru")}. Выберите способ оплаты: QR, перевод на карту, Click, Payme, Uzum Bank или Paynet. <b>Важно:</b> При оплате через Click, Payme, Uzum и Paynet добавляется 12% (округляется до 100 сум). Подтверждайте итоговую сумму только после того, как увидите её в окне оплаты.</Step>
        <Step title={"Отследить доставку"}>После оплаты бот отправит Premium. Если у получателя уже есть активная подписка, бот сообщит об этом.</Step>
      </Steps>
      <h2 id="telefon-raqami-yoki-ism-bilan">Можно ли купить Premium по номеру телефона?</h2>
      <p><b>Через бот — нет.</b> Система бота работает только через <b>публичный username (@имя)</b>.</p>
      <p>Если покупаете Premium для себя через бот, username тоже нужен. Без него можно купить Premium для себя напрямую через приложение Telegram.</p>
      <h2 id="premium-sovgasining-narxi-va-muddati">Цена и срок подарка</h2>
      <p>Через StarsPaymee можно подарить Premium только на <b>3 месяца</b>, <b>6 месяцев</b> и <b>12 месяцев</b>. Тариф на 1 месяц недоступен.</p>
      <CompareTable
        headers={["Срок", "Базовая цена (QR, перевод UzCard/HUMO, баланс)", "Примечание"]}
        rows={[
          [<span key="r0c0"><b>3 месяца</b></span>, `${som(premium(3), "ru")}`, "В Click, Payme, Uzum, Paynet +12% (округляется до 100 сум)."],
          [<span key="r1c0"><b>6 месяцев</b></span>, `${som(premium(6), "ru")}`, "Итоговая сумма указывается в окне оплаты."],
          [<span key="r2c0"><b>12 месяцев</b></span>, `${som(premium(12), "ru")}`, "Проверяйте сумму перед оплатой."],
        ]}
      />
      <p>Подаренный Premium не зависит от страны получателя.</p>
      <h2 id="xato-va-ogohlantirishlar">Ошибки и предупреждения</h2>
      <ul>
        <li><b>Неправильный username:</b> Если ввести неверный @ник в боте и заказ выполнится, Premium попадёт на другой аккаунт. Деньги не вернутся.</li>
        <li><b>У получателя уже есть Premium:</b> Бот покажет сообщение «В этом аккаунте уже есть Premium», и новый заказ не откроется. Подробнее: <Link href="/blog/premium-bor-odamga-premium-sovga">Премиум есть — можно ли подарить ещё?</Link>.</li>
        <li><b>Username изменяется:</b> Подарок Premium привязывается к аккаунту, а не к username. Если получатель изменит username после получения Premium, он не пропадёт.</li>
        <li><b>Проблемы с оплатой:</b> Обратитесь в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, указав номер заказа.</li>
      </ul>
      <h2 id="usernamesiz-odamga-premium-berishning-alternativasi">Альтернатива для человека без username</h2>
      <p>Если друг не хочет устанавливать username, есть два варианта:</p>
      <Steps>
        <Step title={"Подарить Premium через приложение Telegram"}>откройте чат с другом, его профиль, нажмите «Ещё» и выберите «Подарить Premium». Оплата пройдёт способом, который предложит Telegram (например, банковской картой).</Step>
        <Step title={"Отправить деньги,"}>чтобы друг купил Premium для себя через *Настройки → Telegram Premium* в приложении или через бота (для бота ему тоже понадобится username).</Step>
      </Steps>
      <p>Подробнее о процессе дарения: <Link href="/blog/telegram-premium-sovga-username-orqali">Как подарить Telegram Premium по username?</Link>.</p>
      <h2 id="tez-tez-beriladigan-maslahatlar">Полезные ссылки</h2>
      <ul>
        <li><b>Подарок нескольким людям:</b> Советы по групповой покупке в статье <Link href="/blog/yangi-yilga-telegram-premium-sovga">Подарок на Новый год: 3 человекам Telegram Premium</Link>.</li>
        <li><b>Друг за границей:</b> Подробнее о международных подарках: <Link href="/blog/chet-elga-telegram-premium-sovga">Можно ли подарить Telegram Premium другу за границей?</Link>.</li>
        <li><b>Выбор срока:</b> Сравнение 3 и 6 месяцев: <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">Telegram Premium: на 3 месяца или на 6? Разница 56 100 сум</Link>.</li>
      </ul>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://translations.telegram.org/en/android/settings/UsernameHelp", label: "Translations – UsernameHelp" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "У друга нет username. Как ему подарить Telegram Premium?", answer: "Есть два пути. 1) Попросите друга бесплатно установить username в Telegram (Настройки → Username, имя не менее 5 символов), затем введите его @username в @StarsPaymee_bot. 2) Подарите Premium через приложение Telegram: откройте чат с другом, его профиль, выберите «Подарить Premium» — username не нужен." },
  { question: "Можно ли купить Telegram Premium по номеру телефона?", answer: "Через бот — нет, там требуется @username. Но в самом приложении Telegram можно подарить Premium через профиль друга, если у вас есть с ним чат. В этом случае номер телефона или имя не используются напрямую для поиска." },
  { question: "Как установить username и он бесплатный?", answer: "Username устанавливается бесплатно. Зайдите в Telegram в Настройки → Username и введите любое имя, состоящее из букв a–z, цифр 0–9 и нижнего подчёркивания (_), длиной не менее 5 символов. Его можно в любой момент изменить или удалить." },
  { question: "Если я введу неправильный username, мне вернут деньги?", answer: "Если введён неправильный @ник в боте и заказ выполнится (то есть Premium попадёт на другой аккаунт), деньги не вернутся. Поэтому перед оплатой очень важно проверить @username друга в поиске Telegram, сверив фото профиля и имя." },
  { question: "Можно ли подарить новый Premium, если у получателя он уже есть?", answer: "Нет, нельзя. Если у получателя уже есть активная подписка Premium, бот сообщит, что новый заказ открыть нельзя. Подарить можно будет только после окончания срока текущей подписки. Подробнее читайте в статье Премиум есть — можно ли подарить ещё?." },
  { question: "Сколько стоит Premium на 3 месяца?", answer: `Базовая цена Telegram Premium на 3 месяца — ${som(premium(3), "ru")}. Эта цена действует при оплате через QR, перевод на карту UzCard/HUMO или с баланса бота. Если платить через Click, Payme, Uzum Bank или Paynet, итоговая сумма увеличивается на 12% (округляется до 100 сум). Всегда проверяйте итоговую сумму в окне оплаты.` },
  { question: "Если я оплачу через Click, цена увеличится?", answer: "Да, при оплате через Click, а также через Payme, Uzum Bank и Paynet к базовой цене добавляется 12% (округляется до 100 сум). При оплате QR, переводом на карту или с баланса бота базовая цена остаётся без изменений." },
  { question: "Могу ли я отправить подарок Premium другу за границу?", answer: "Да, подарок Telegram Premium не зависит от страны получателя. Главное для заказа через бот — наличие у получателя @username." },
  { question: "Если друг изменит username после получения Premium, он исчезнет?", answer: "Нет, Premium привязывается к аккаунту, а не к username. Поэтому если получатель изменит свой username после получения Premium или даже полностью удалит его, подписка Premium останется на аккаунте до окончания её срока." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Your friend doesn’t have a username. How do you gift them Telegram Premium? There are two main ways. The first way is through a bot like StarsPaymee, which requires the recipient’s @username. The second way is directly in the Telegram app, where you can gift from a friend’s profile without needing their username.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#botda-faqat-username-orqali", label: "How to gift Telegram Premium" },
          { href: "#username-nima-va-uni-qanday", label: "What is a username and how do I set it up?" },
          { href: "#dostimda-username-yoq-uni-qanday", label: "My friend doesn’t have a username, how do I ask them?" },
          { href: "#botda-username-orqali-premium-sovga", label: "Steps to gift Premium using a username in the bot" },
          { href: "#telefon-raqami-yoki-ism-bilan", label: "Can I get Premium with a phone number or name?" },
          { href: "#premium-sovgasining-narxi-va-muddati", label: "Price and duration of a Premium gift" },
          { href: "#xato-va-ogohlantirishlar", label: "Errors and warnings" },
          { href: "#usernamesiz-odamga-premium-berishning-alternativasi", label: "Alternative for gifting Premium to someone without a username" },
          { href: "#tez-tez-beriladigan-maslahatlar", label: "Frequently offered advice" },
        ]}
      />
      <h2 id="botda-faqat-username-orqali">How to gift Telegram Premium</h2>
      <p>You can gift Telegram Premium in two different ways:</p>
      <Steps>
        <Step title={"Through a bot (requires a @username)"}>Services like the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">StarsPaymee</a> bot require you to enter the recipient’s <b>public @username</b> to create an order. If they don’t have one, you cannot use this method.</Step>
        <Step title={"Through the Telegram app (does not require a username)"}>Open your chat with the friend, open their profile, tap the three dots (More), and choose “Gift Premium”. Payment is handled through the methods Telegram shows (like a bank card). This method does not require the friend to have a username.</Step>
      </Steps>
      <p>If you are using the bot, the process works exclusively with a public username (@handle). In the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">StarsPaymee</a> bot, placing an order requires entering a <b>username starting with @</b> in the recipient field. If a non-existent username is entered, the order cannot be created.</p>
      <CompareTable
        headers={["What’s needed for the bot?", "Why is it needed?"]}
        rows={[
          [<span key="r0c0"><b>Recipient’s @username</b></span>, "To create the Premium order in the bot. It cannot be opened with a phone number or name."],
          [<span key="r1c0"><b>Correct username</b></span>, "To verify the entered @handle matches the profile picture and name. If entered incorrectly, Premium will go to another account and payment will not be refunded."],
          [<span key="r2c0"><b>Recipient has no active Premium</b></span>, "If your friend already has an active Premium subscription, the bot will indicate that a new order cannot be created."],
        ]}
      />
      <h2 id="username-nima-va-uni-qanday">What is a username and how do I set it up?</h2>
      <p><b>A username</b> is your public address on Telegram, for example, @malika_sh. It can be set <b>for free</b> and changed later (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>).</p>
      <p>A username is not mandatory—you can use Telegram without setting any @handle (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). However, to <b>receive a Premium gift through a bot</b>, the recipient *must* have a username.</p>
      <Steps>
        <Step title={"Setting a username"}>Go to *Settings → Username* in Telegram and type any name. It must consist only of <b>a–z letters, 0–9 digits, and underscores (_)</b>, and be at least <b>5 characters</b> long (<a href={"https://translations.telegram.org/en/android/settings/UsernameHelp"} target="_blank" rel="noopener noreferrer">Username Help</a>).</Step>
        <Step title={"Verifying the username"}>Type the set @username into Telegram’s search to ensure the profile opens and is the correct one.</Step>
      </Steps>
      <InlineCta text={"Choose a Telegram Premium plan"} product={{ kind: "premium", months: 3 }} />
      <h2 id="dostimda-username-yoq-uni-qanday">My friend doesn’t have a username, how do I ask them?</h2>
      <p>If you want to use a bot and your friend doesn’t have a username, you can send them a polite message like this:</p>
      <Notice label={"Important"}>Hi! I wanted to gift you Telegram Premium through a bot. For this, your profile needs to have an @ handle (username). You can go to Settings → Username and set up a public address with at least 5 characters. Then send me your @username, and I’ll send the gift.</Notice>
      <p><b>Important:</b> Creating a username does not show their phone number, but anyone who knows it can find their profile and write. They can remove the username after Premium arrives, and the Premium stays on the account.</p>
      <p>Once your friend sets a username, you need to accurately copy their full @handle (e.g., @bobur_2025) and enter it when creating the order in the bot.</p>
      <h2 id="botda-username-orqali-premium-sovga">Steps to gift Premium using a username in the bot</h2>
      <Steps>
        <Step title={"Verify the username correctly"}>Get your friend’s @handle and search for it on Telegram. Compare the profile picture and name that appear to confirm it’s the right person.</Step>
        <Step title={"Create the order in the bot"}>Go to <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, select the “Premium” section. Then, in the recipient field, accurately enter your friend’s @username (e.g., @sevara_07).</Step>
        <Step title={"Choose duration and pay"}>Select Premium for 3 months, 6 months, or 12 months. The price will be shown in the bot: {som(premium(3), "en")}, {som(premium(6), "en")}, or {som(premium(12), "en")}. Choose a payment method like QR, bank transfer, Click, Payme, Uzum Bank, or Paynet. <b>Note:</b> The Click, Payme, Uzum, and Paynet methods add a 12% fee (rounded to 100 UZS). Confirm the final amount shown on the payment screen.</Step>
        <Step title={"Track delivery"}>Once payment is confirmed, the bot will send Premium to the chosen @username. If the recipient already has an active Premium subscription, the bot will notify you and a new order will not be created.</Step>
      </Steps>
      <h2 id="telefon-raqami-yoki-ism-bilan">Can I get Premium with a phone number or name?</h2>
      <p><b>Through a bot, no.</b> The bot requires a <b>public username (@handle)</b>. There is no option to purchase Premium using a phone number or name in the bot.</p>
      <p><b>In the Telegram app, yes, if you have a chat.</b> You can gift Premium from a friend’s profile inside the Telegram app without needing their username, as long as you have a chat with them.</p>
      <p>If you are purchasing Premium for yourself through a bot, a username is needed too. Without one, you can buy it inside the Telegram app.</p>
      <h2 id="premium-sovgasining-narxi-va-muddati">Price and duration of a Premium gift</h2>
      <p>Via StarsPaymee, Telegram Premium can only be gifted for <b>3 months</b>, <b>6 months</b>, and <b>12 months</b>. A 1-month tariff is not currently available for purchase.</p>
      <CompareTable
        headers={["Duration", "Base Price (QR, UzCard/HUMO transfer, balance)", "Note"]}
        rows={[
          [<span key="r0c0"><b>3 months</b></span>, `${som(premium(3), "en")}`, "+12% for Click, Payme, Uzum, Paynet (rounded to 100 UZS)."],
          [<span key="r1c0"><b>6 months</b></span>, `${som(premium(6), "en")}`, "The final amount is shown on the payment screen."],
          [<span key="r2c0"><b>12 months</b></span>, `${som(premium(12), "en")}`, "Check the amount before paying."],
        ]}
      />
      <p>It does not matter which country the recipient lives in: you can send Premium from Uzbekistan to a friend abroad. Remember that the final amount may vary depending on the payment method.</p>
      <h2 id="xato-va-ogohlantirishlar">Errors and warnings</h2>
      <ul>
        <li><b>Entering the wrong username:</b> If you enter an incorrect @handle and the order is processed, Premium will go to another (wrong) account. Payment will not be refunded. Therefore, always verify the recipient’s profile picture and name before paying.</li>
        <li><b>Recipient already has Premium:</b> If your friend already has an active Premium subscription, the bot will show you a message like “This account already has Premium” and a new order will not be created. You can read more about this situation in the <Link href="/blog/premium-bor-odamga-premium-sovga">Gifting Premium to someone who already has it</Link> article.</li>
        <li><b>If the username is changed later:</b> The Premium gift is tied to the account, not the username. If the recipient changes their username after receiving Premium, it does not get lost—it remains on that account.</li>
        <li><b>Payment issues:</b> If there’s a problem with the payment or Premium is not delivered, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</li>
        <li><b>Be careful when choosing the duration.</b> If you gift your friend 3 months of Premium, it will not auto-renew after 3 months. They will need to take action to extend their subscription.</li>
      </ul>
      <h2 id="usernamesiz-odamga-premium-berishning-alternativasi">Alternative for gifting Premium to someone without a username</h2>
      <p>If your friend doesn’t want to set up a username, you have two options:</p>
      <Steps>
        <Step title={"Gift from their profile in the Telegram app"}>Open your chat, open their profile, tap the three dots, and choose “Gift Premium”.</Step>
        <Step title={"As a last resort, send them money"}>so they can purchase Premium themselves in the Telegram app (Settings → Telegram Premium), or through a bot, which again needs a username.</Step>
      </Steps>
      <h2 id="tez-tez-beriladigan-maslahatlar">Frequently offered advice</h2>
      <ul>
        <li><b>Have big gifting plans?</b> Planning to gift Premium to several people? Check out the group purchase and pre-scheduling tips in the <Link href="/blog/yangi-yilga-telegram-premium-sovga">Gifting Telegram Premium to 3 People for New Year</Link> article.</li>
        <li><b>Have a friend abroad?</b> Since it does not matter which country the recipient is in, gifts will reach your friend abroad as well. Read more about this in <Link href="/blog/chet-elga-telegram-premium-sovga">Can I gift Telegram Premium to a friend abroad?</Link>.</li>
        <li><b>On a tight budget?</b> Trying to decide between 3-month and 6-month Premium? Check out the calculations and comparisons in <Link href="/blog/telegram-premium-3-oylik-yoki-6-oylik">Telegram Premium: 3-month or 6-month? The difference is 56,100 UZS</Link>.</li>
      </ul>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://translations.telegram.org/en/android/settings/UsernameHelp", label: "Translations – UsernameHelp" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "My friend doesn’t have a username. How can I gift them Telegram Premium?", answer: "You have two ways. First, ask your friend to set a free username in Telegram (Settings → Username, at least 5 characters), then enter it in the @StarsPaymee_bot. Second, you can gift it directly from their profile in the Telegram app without a username by opening your chat, their profile, and choosing “Gift Premium”." },
  { question: "Can I buy Telegram Premium using a phone number?", answer: "No, when using a bot like StarsPaymee, you cannot. The bot requires a @username. However, in the Telegram app itself, you can gift Premium from a friend’s profile if you have a chat with them, without needing their username." },
  { question: "How do I set up a username and is it free?", answer: "Setting a username is free. Go to Settings → Username in Telegram, and you can save any name consisting of a–z letters, 0–9 digits, and underscores (_), with a minimum length of 5 characters. You can change or remove it at any time." },
  { question: "If I enter the wrong username, will I get a refund?", answer: "If an incorrect @handle is entered in the bot and the order is processed (meaning Premium goes to another account), payment is not refunded. That’s why it’s crucial to verify the recipient’s @username in Telegram search before paying, checking the profile picture and name." },
  { question: "Can I gift Premium if the recipient already has it?", answer: "No, you cannot. If the recipient has an active Premium subscription, the bot will indicate that a new order cannot be created. You can only gift a new subscription after the current one expires. For more details, see the article on gifting Premium to someone who already has it." },
  { question: "How much does 3 months of Premium cost?", answer: `The base price for 3 months of Telegram Premium is ${som(premium(3), "en")}. This price applies when paying via QR, UzCard/HUMO bank transfer, or from the bot balance. If you pay via Click, Payme, Uzum Bank, or Paynet, the final amount increases by 12% (rounded to 100 UZS). Always check the final amount on the payment screen.` },
  { question: "If I pay via Click, will the price increase?", answer: "Yes, paying via Click, as well as Payme, Uzum Bank, and Paynet, adds a 12% fee to the base price (rounded to 100 UZS). Paying via QR, bank transfer, or from the bot balance leaves the base price unchanged." },
  { question: "Can I gift Premium to a friend abroad?", answer: "Yes, it does not matter which country the recipient is in. You can send Premium to users in any country. The important thing for using a bot is that the recipient must have an @username." },
  { question: "If my friend changes their username after receiving Premium, will they lose it?", answer: "No, Premium is tied to the account, not the username. Therefore, if the recipient changes or even removes their username after getting Premium, the subscription remains active on that account until it expires." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 305,
  slug: SLUG,
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  keywords: ["usernamesiz telegram premium","telefon raqam orqali premium sovga","premium uchun username qo‘yish","username yo‘q odamga premium","telegram premium sovga qilish","telegram premium bot","starspaymee premium","подарить Telegram Premium без username","купить премиум по номеру телефона","как указать ник для подарка Telegram","премиум без юзернейма","StarsPaymee премиум"],
  howToSteps: [
    { name: "Bot orqali", text: "Agar do‘stingizda @username bo‘lsa, siz StarsPaymee botida uning @nom’ini kiritib, so‘mda to‘lab buyurtma berasiz." },
    { name: "Telegram ilovasi orqali", text: "Agar do‘stingizda username bo‘lmasa, siz Telegram ilovasining o‘zida do‘stingiz bilan suhbat ochib, uning profiliga o‘tib, uchta nuqta (More) tugmasini bosing va «Gift Premium» variantini tanlang; to‘lov Telegram ko‘rsatgan usul (masalan, bank karta, ilova do‘koni yoki Stars) orqali amalga oshiriladi – shu ekranda narxni va kartangiz qabul qilinishini tekshiring." },
  ],
  locales: {
    uz: {
      title: "Username’siz odamga Telegram Premium sovg‘a qilish",
      excerpt: "Telegram Premium’ni sovg‘a qilishning ikki yo‘li bor: 1) Agar do‘stingizda @username bo‘lsa, siz @StarsPaymee_bot orqali so‘mda to‘lab buyurtma berasiz. 2) Agar username bo‘lmasa, siz Telegram ilovasining o‘zida do‘stingizning profiliga o‘tib, u yerda «Gift Premium» tugmasini bosasiz; to‘lov Telegram ko‘rsatgan usul (masalan, bank karta, ilova do‘koni yoki Stars) orqali amalga oshiriladi.",
      metaTitle: "Username’siz odamga Telegram Premium sovg‘a qilish",
      metaDescription: "Telegram Premium’ni sovg‘a qilishning ikki yo‘li bor: 1) Agar do‘stingizda @username bo‘lsa, siz @StarsPaymee_bot orqali so‘mda to‘lab buyurtma berasiz.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram Premium muddatini tanlang",
      ctaBody: "StarsPaymee’da 1 oylik Premium hozircha sotuvda yo‘q. 3, 6 yoki 12 oylik obuna uchun oluvchining @username’ini kiriting.",
      faq: faqUz,
    },
    ru: {
      title: "Как подарить Telegram Premium человеку без юзернейма?",
      excerpt: "Telegram Premium можно подарить через бот только по @username. Если у друга его нет, есть два пути: он бесплатно установит публичное имя, или вы подарите Premium через его профиль в приложении Telegram.",
      metaTitle: "Как подарить Telegram Premium человеку без юзернейма?",
      metaDescription: "Telegram Premium можно подарить через бот только по @username. Если у друга его нет, есть два пути: он бесплатно установит публичное имя, или вы подарите…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Выберите срок Telegram Premium",
      ctaBody: "В StarsPaymee подписка на 1 месяц пока недоступна. Для подписки на 3, 6 или 12 месяцев укажите @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "Can I gift Telegram Premium without a username?",
      excerpt: "To gift Telegram Premium through a bot like StarsPaymee, the recipient must have a public @username. You cannot use a phone number. However, you can also gift it directly in the Telegram app from a friend’s profile without needing their username.",
      metaTitle: "Can I gift Telegram Premium without a username?",
      metaDescription: "To gift Telegram Premium through a bot like StarsPaymee, the recipient must have a public @username. You cannot use a phone number.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Choose a Telegram Premium plan",
      ctaBody: "The one-month plan is currently unavailable at StarsPaymee. Enter the recipient’s @username to buy Premium for 3, 6 or 12 months.",
      faq: faqEn,
    },
  },
};
