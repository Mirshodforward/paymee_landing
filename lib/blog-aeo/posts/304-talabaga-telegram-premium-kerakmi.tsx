import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, KeyFacts, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS } from "@/lib/products";
import type { AeoPost, AeoUiLocale, HowToStep } from "@/lib/blog-aeo/types";
import { uzsText } from "./_gampay-shared";

const SLUG = "talabaga-telegram-premium-kerakmi";

/**
 * Talabaga Premium kerakmi. Qo‘lda yozilgan (2026-12-28), egasining 50 ta g‘oyasidan 42-si.
 *
 * Niyat: «ha, oling» deyish emas — o‘quvchi bir hafta ichida o‘zi qaror qilsin. Shuning uchun
 * maqolaning asosi sinov rejasi va «olmang» deyiladigan holatlar. Raqobat yo‘q: №36 (4 GB fayl)
 * faqat fayl yuborishni, №08 (arziydimi) esa umumiy foydani yozadi, talaba holati ikkalasida yo‘q.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-28, telegram.org/faq_premium va telegram.org/blog/700-million-and-premium):
 * Blog: «Any user can upload large files and media, each up to 2 GB in size ... With Telegram Premium,
 * subscribers will now be able to send 4 GB files – enough space for 4 hours of 1080p video, or
 * 18 days of high-quality audio.» va «All Telegram users can download these extra-large documents».
 * FAQ (Features ro‘yxati): Doubled Limits, 4 GB File Uploads, Faster Download Speed, Voice-to-Text
 * Conversion, Voice-to-Text for Video Messages, Real-time Chat and Channel Translation.
 * FAQ: «Is it guaranteed that my download speed will increase after subscribing?» — «Subscribing lifts
 * any media download speed limits from your account on Telegram’s side», qolgan cheklovlar qurilma va
 * provayderga bog‘liq.
 * FAQ (Premium Features for Groups): 6-daraja — «Unlimited Voice-to-Text Conversion»; guruh darajasi
 * Premium a’zolarning boostlari bilan ko‘tariladi; admin sovg‘a qilsa har sovg‘a uchun 3 boost oladi.
 * FAQ (Cancellation): obuna tugagach birinchi 10 papka va 5 qadalgan chat qoladi, 200 dan ortiq GIF
 * yashiriladi, bio’ning birinchi 70 belgisi ko‘rinadi, yuklash oddiy tezlikka qaytadi.
 *
 * TEKSHIRILMAGAN, shuning uchun yozilmadi: Premium’siz akkauntga ovozli xabarni matnga aylantirish
 * necha marta beriladi (Telegram raqam e’lon qilmagan).
 */
const FAQ_URL = "https://telegram.org/faq_premium";
const BLOG_URL = "https://telegram.org/blog/700-million-and-premium";

const price = (months: number) => {
  const plan = PREMIUM_PLANS.find((p) => p.months === months);
  if (!plan) throw new Error("Premium tarifi topilmadi: " + months);
  return plan.priceUzs;
};
const P3 = price(3);
const P6 = price(6);
const P12 = price(12);

/** Oyiga to‘g‘ri keladigan narx, yuzlikka yaxlitlangan — faqat taqqoslash uchun. */
const perMonth = (total: number, months: number) => Math.round(total / months / 100) * 100;

const sum = (value: number, l: AeoUiLocale) => uzsText(value, l).replace(/(\d) (?=\d)/g, "$1\u00a0");
const num = (value: number, l: AeoUiLocale) => sum(value, l).replace(/ \D+$/, "").replace(/\u00a0UZS$/, "");
const termRows = (month: string, l: AeoUiLocale) =>
  ([[3, P3], [6, P6], [12, P12]] as const).map(([m, p]) => [
    `${m} ${month}`,
    num(p, l),
    num(perMonth(p, m), l),
  ]);

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Bitta fan tanlang", text: "Eng og‘ir fanni emas, Telegram eng ko‘p ishlatiladiganini tanlang: guruhida katta fayl tashlanadigan, ovozli izoh yuboriladigan fanni." },
  { name: "Bir hafta davomida uchta narsani sanang", text: "Yubora olmagan katta fayllaringiz, oxirigacha eshita olmagan ovozli xabarlar va tarjimon kerak bo‘lgan matnlar — har birini daftaringizga belgilab boring." },
  { name: "Qaysi to‘siq takrorlanishini ko‘ring", text: "Bir haftada uch martadan kam uchragan to‘siq uchun obuna olishning hojati yo‘q: u sessiyada ham xuddi shunday kam uchraydi." },
  { name: "Guruhdagilar bilan gaplashing", text: "Agar to‘siq butun kursga tegishli bo‘lsa, pastdagi guruh yo‘li shaxsiy obunadan arzonroq chiqishi mumkin." },
  { name: "Qisqa muddat bilan boshlang", text: "Birinchi marta 3 oylik oling. Sessiya tugagach, daftardagi belgilarga qarab uzaytirishni hal qilasiz." },
];

function UzAnswer() {
  return <p><b>Hammaga emas. Premium talabaga uchta holatda real yordam beradi: o‘zingiz 2 GB dan katta fayl <i>yuborsangiz</i>, ovozli ma’ruzalarni matnga aylantirsangiz va chet tilidagi kanallarni o‘qisangiz. Faqat yuklab olish uchun kerak emas — katta faylni Premium’siz ham yuklab olasiz.</b> Qaror qilishning eng oson yo‘li — bitta fanni tanlab, bir hafta sanab ko‘rish. Keyin 3 oylik {sum(P3, "uz")} dan boshlang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#test", label: "Bitta fan bilan bir haftalik sinov" },
          { href: "#fayl", label: "Katta dars fayllari: 2 GB va 4 GB" },
          { href: "#ovoz", label: "Ovozli ma’ruzani matnga aylantirish" },
          { href: "#tarjima", label: "Chet tilidagi manbalar" },
          { href: "#guruh", label: "Kurs guruhi: shaxsiy obunaga muqobil" },
          { href: "#muddat", label: "Qaysi muddat arzonroq tushadi" },
          { href: "#tugasa", label: "Obuna tugaganda nima qoladi" },
        ]}
      />

      <h2 id="test">Bitta fan bilan bir haftalik sinov</h2>
      <p>«Sessiyaga Premium olaymi?» degan savolga umumiy javob yo‘q, chunki har bir talabaning Telegram bilan ishlashi boshqacha. Biror kishi kuniga bitta ovozli xabar eshitadi, boshqasi ustozdan kelgan ikki soatlik yozuvlarni tinglaydi. Shuning uchun eng to‘g‘ri yo‘l — taxmin qilmaslik va bir hafta sanash.</p>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Bu sinov bejiz emas: quyidagi uch bo‘limda har bir to‘siqning rasmiy chegarasi yozilgan, siz esa o‘z hisobingizni shu chegaralarga solishtirasiz.</p>

      <h2 id="fayl">Katta dars fayllari: 2 GB va 4 GB</h2>
      <p>Telegram e’lonida raqam aniq berilgan: istalgan foydalanuvchi har biri <b>2 GB</b> gacha bo‘lgan fayl yuklay oladi, Premium obunachisi esa <b>4 GB</b> fayl yuboradi — e’londa bu «1080p sifatidagi to‘rt soatlik video» deb izohlangan.</p>
      <p>Bu yerda talabalar ko‘p adashadigan bitta joy bor, shuning uchun uni alohida ajratamiz.</p>
      <CompareTable
        headers={["Vaziyat", "Premium’siz", "Premium bilan"]}
        rows={[
          ["Ustoz yuborgan 3 GB li video darsni yuklab olish", "Mumkin", "Mumkin"],
          ["O‘zingiz 3 GB li kurs ishini yuborish", "Mumkin emas", "Mumkin"],
          ["1,5 GB li taqdimotni guruhga tashlash", "Mumkin", "Mumkin"],
          ["Yuklab olish tezligi", "Cheklangan", "Telegram tomonidagi cheklov olib tashlanadi"],
        ]}
      />
      <Notice label={"Faqat yuklab olish uchun Premium olmang"}>Telegram e’lonida aniq yozilgan: katta hujjatlarni barcha foydalanuvchilar yuklab ola oladi. Ya’ni ustozdan kelgan og‘ir faylni ochish uchun obuna kerak emas. Chegaralar <Link href="/blog/telegramda-4gb-fayl-yuborish">4 GB haqidagi maqolada</Link> batafsil yozilgan.</Notice>
      <p>Tezlik haqida ham ortiqcha umid qilmaslik kerak. Rasmiy savol-javobda shunday deyilgan: obuna Telegram tomonidagi tezlik cheklovini olib tashlaydi, lekin internet tezligingiz baribir qurilmangiz va provayderingizga bog‘liq qoladi.</p>

      <h2 id="ovoz">Ovozli ma’ruzani matnga aylantirish</h2>
      <p>Premium imkoniyatlari ro‘yxatida ovozli xabarni matnga aylantirish va video xabarlar uchun ham shu funksiya alohida ko‘rsatilgan. Talaba uchun bu eng amaliy band: ustozning 12 daqiqalik ovozli izohini tinglash o‘rniga matnini o‘qib, kerakli joyini qidirib topasiz.</p>
      <p>Rostini aytganda, Telegram Premium’siz akkauntga bu funksiya necha marta berilishini e’lon qilmagan. Shuning uchun biz bu yerda raqam yozmaymiz — buni o‘zingiz sinovning birinchi kunida ko‘rasiz: aylantirish tugmasi ishlamay qolgan kunni daftaringizga belgilang.</p>
      <KeyFacts label={"Sinovda nimaga qarash kerak"}>
        <li>Haftada nechta ovozli xabar keladi va ularning o‘rtacha uzunligi qancha.</li>
        <li>Ularning qanchasini matn ko‘rinishida o‘qisangiz, vaqtingiz tejaladi.</li>
        <li>Aylantirish limiti tugab qolgan kunlar soni.</li>
      </KeyFacts>

      <h2 id="tarjima">Chet tilidagi manbalar</h2>
      <p>Premium ro‘yxatida chat va kanallarni real vaqtda tarjima qilish ham bor. Chet tilidagi ilmiy kanallarga obuna bo‘lgan talaba uchun bu har safar matnni nusxalab, boshqa ilovaga tashlash zaruratini olib tashlaydi.</p>
      <p>Bu band sinovda eng oson tekshiriladi: bir hafta davomida necha marta tarjimonga murojaat qilganingizni sanang. Uch martadan kam bo‘lsa, bu band siz uchun qaror qiluvchi emas.</p>

      <h2 id="guruh">Kurs guruhi: shaxsiy obunaga muqobil</h2>
      <p>Mana bu yo‘lni ko‘pchilik bilmaydi. Telegram guruhlarga daraja beradi va daraja Premium a’zolarning «boost»lari bilan ko‘tariladi. Rasmiy savol-javobdagi guruh darajalari ro‘yxatida <b>6-darajada barcha a’zolar uchun cheksiz ovoz-matn aylantirish</b> ochilishi yozilgan.</p>
      <p>Ya’ni kurs guruhingizda bir nechta Premium obunachisi bo‘lsa va ular guruhni ko‘tarsa, ovozli ma’ruzalarni matnga aylantirish butun guruhga ishlaydi — har bir talaba alohida obuna olishi shart emas.</p>
      <KeyFacts label={"Guruh yo‘li haqida"}>
        <li>Daraja uchun kerakli boost soni guruh a’zolari soniga qarab o‘zgaradi — kichik guruhga kamroq kerak.</li>
        <li>Boostni faqat Premium obunachisi bera oladi, boost havolasi guruh profilidan olinadi.</li>
        <li>Guruh admini kimgadir Premium sovg‘a qilsa, har bir sovg‘a uchun 3 ta boost oladi.</li>
        <li>Boshqa Premium imkoniyatlari (4 GB fayl, tarjima) shaxsiy obunada qoladi, ular guruhga o‘tmaydi.</li>
      </KeyFacts>
      <InlineCta text={`Guruhni ko‘tarish uchun 3 oylik Premium — ${sum(P3, "uz")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="muddat">Qaysi muddat arzonroq tushadi</h2>
      <p>Sinovdan keyin «ha» degan javob chiqsa, keyingi savol — qancha muddatga. Uchinchi ustun taqqoslashni osonlashtiradi.</p>
      <CompareTable
        headers={["Muddat", "Jami, so‘m", "Oyiga to‘g‘ri keladi, so‘m"]}
        rows={termRows("oy", "uz")}
      />
      <p>Uzoq muddat oyiga arzonroq tushadi, lekin birinchi marta 3 oylikni olish mantiqiyroq: sessiya tugaguncha yetadi va daftardagi belgilaringiz haqiqatan to‘g‘ri chiqqanini ko‘rasiz. Tariflarning to‘liq jadvali <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">narx sahifasida</Link>.</p>

      <h2 id="tugasa">Obuna tugaganda nima qoladi</h2>
      <p>Sessiya o‘tib, obunani uzaytirmasangiz nima bo‘ladi — buni oldindan bilgan ma’qul. Rasmiy savol-javobda ro‘yxat bor.</p>
      <CompareTable
        headers={["Nima edi", "Obuna tugagach"]}
        rows={[
          ["Papkalar", "Birinchi 10 tasi ishlaydi, qolganlari qulflanadi"],
          ["Qadalgan chatlar", "Birinchi 5 tasi qoladi, qolganlari yechiladi"],
          ["Bio", "Birinchi 70 belgisi ko‘rinadi, qolgani yashiriladi"],
          ["GIF to‘plami", "200 tadan ortig‘i yashiriladi"],
          ["Yuklab olish tezligi", "Oddiy tezlikka qaytadi"],
          ["Yuborilgan katta fayllar", "Joyida qoladi — eski xabarlar o‘chmaydi"],
        ]}
      />
      <p>Muhimi: hech narsa o‘chirilmaydi, faqat qulflanadi. Shuning uchun sessiya davrida obuna olib, keyin to‘xtatish xavfsiz yo‘l. Premium umuman arziydimi degan umumiy hisob <Link href="/blog/telegram-premium-arziydimi-foydalari">alohida maqolada</Link> ko‘rib chiqilgan.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: FAQ_URL, label: "Telegram: Premium bo‘yicha rasmiy savol-javob", note: "Features, Groups va Cancellation bo‘limlari, 2026-12-28 da tekshirilgan" },
          { href: BLOG_URL, label: "Telegram Blog: 700 million users and Telegram Premium", note: "2 GB va 4 GB chegaralari, 2022-yil 19-iyun" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Talabaga Telegram Premium kerakmi?", answer: "Hammaga emas. U o‘zingiz 2 GB dan katta fayl yuborsangiz, ovozli ma’ruzalarni matnga aylantirsangiz yoki chet tilidagi kanallarni o‘qisangiz foyda beradi. Bir hafta sanab ko‘rish eng ishonchli yo‘l." },
  { question: "Katta faylni yuklab olish uchun Premium kerakmi?", answer: "Yo‘q. Telegram e’lonida barcha foydalanuvchilar katta hujjatlarni yuklab ola olishi yozilgan. Chegara faqat yuboruvchiga tegishli: oddiy akkaunt 2 GB, Premium 4 GB." },
  { question: "Ovozli xabarni matnga aylantirish bepul akkauntda bormi?", answer: "Telegram bu funksiya Premium’siz necha marta berilishini e’lon qilmagan, shuning uchun aniq raqam yo‘q. Amalda sinab ko‘rish kerak — limit tugaganda tugma ishlamay qoladi." },
  { question: "Butun kurs uchun arzonroq yo‘l bormi?", answer: "Bor. Guruh Premium a’zolarning boostlari bilan 6-darajaga chiqsa, ovoz-matn aylantirish barcha a’zolar uchun cheksiz bo‘ladi. 4 GB fayl va tarjima esa shaxsiy obunada qoladi." },
  { question: "Qaysi muddatni olgan ma’qul?", answer: `Birinchi marta 3 oylik — ${uzsText(P3, "uz")}. Sessiya tugaguncha yetadi va sinov natijangizni tekshirib ko‘rasiz. Uzoq muddat oyiga arzonroq tushadi, lekin oldindan ko‘proq to‘lanadi.` },
  { question: "Obuna tugasa fayllarim o‘chadimi?", answer: "Yo‘q. Rasmiy savol-javobga ko‘ra birinchi 10 papka va 5 qadalgan chat ishlashda qoladi, qolgani qulflanadi. Yuborilgan fayllar va eski xabarlar o‘chmaydi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Выберите один предмет", text: "Не самый сложный, а тот, где Telegram используется больше всего: где в группе кидают большие файлы и присылают голосовые пояснения." },
  { name: "Неделю считайте три вещи", text: "Большие файлы, которые вы не смогли отправить; голосовые, которые не дослушали; тексты, для которых понадобился переводчик. Отмечайте каждый случай." },
  { name: "Посмотрите, что повторяется", text: "Препятствие, которое встретилось меньше трёх раз за неделю, не стоит подписки: в сессию оно будет встречаться так же редко." },
  { name: "Поговорите с группой", text: "Если препятствие касается всего курса, вариант с группой ниже может выйти дешевле личной подписки." },
  { name: "Начните с короткого срока", text: "В первый раз берите 3 месяца. После сессии по своим отметкам решите, продлевать ли." },
];

function RuAnswer() {
  return <p><b>Не всем. Premium реально помогает студенту в трёх случаях: когда вы сами <i>отправляете</i> файлы больше 2 ГБ, расшифровываете голосовые лекции и читаете каналы на иностранном языке. Ради скачивания подписка не нужна — большой файл скачивается и без неё.</b> Самый простой способ решить — взять один предмет и неделю считать. Потом начните с 3 месяцев за {sum(P3, "ru")}.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#test", label: "Недельная проверка на одном предмете" },
          { href: "#fayl", label: "Большие учебные файлы: 2 ГБ и 4 ГБ" },
          { href: "#ovoz", label: "Расшифровка голосовой лекции" },
          { href: "#tarjima", label: "Источники на иностранном языке" },
          { href: "#guruh", label: "Группа курса: альтернатива личной подписке" },
          { href: "#muddat", label: "Какой срок выходит дешевле" },
          { href: "#tugasa", label: "Что останется, когда подписка закончится" },
        ]}
      />

      <h2 id="test">Недельная проверка на одном предмете</h2>
      <p>На вопрос «брать ли Premium на сессию» нет общего ответа: у каждого студента Telegram используется по-разному. Кто-то слушает одно голосовое в день, кто-то — двухчасовые записи от преподавателя. Поэтому правильнее не гадать, а посчитать за неделю.</p>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Проверка не случайна: в трёх разделах ниже приведены официальные пределы по каждому препятствию, а вы сравните с ними собственный счёт.</p>

      <h2 id="fayl">Большие учебные файлы: 2 ГБ и 4 ГБ</h2>
      <p>В анонсе Telegram цифры названы прямо: любой пользователь может загружать файлы размером до <b>2 ГБ</b> каждый, а подписчик Premium отправляет файлы до <b>4 ГБ</b> — в анонсе это описано как «четыре часа видео в 1080p».</p>
      <p>Здесь есть место, где студенты чаще всего ошибаются, поэтому выделим его отдельно.</p>
      <CompareTable
        headers={["Ситуация", "Без Premium", "С Premium"]}
        rows={[
          ["Скачать видеолекцию на 3 ГБ от преподавателя", "Можно", "Можно"],
          ["Самому отправить курсовую на 3 ГБ", "Нельзя", "Можно"],
          ["Скинуть презентацию на 1,5 ГБ в группу", "Можно", "Можно"],
          ["Скорость скачивания", "Ограничена", "Ограничение на стороне Telegram снимается"],
        ]}
      />
      <Notice label={"Не берите Premium только ради скачивания"}>В анонсе Telegram сказано прямо: скачивать большие документы могут все пользователи. То есть, чтобы открыть тяжёлый файл от преподавателя, подписка не нужна. Пределы подробно разобраны <Link href="/blog/telegramda-4gb-fayl-yuborish">в статье про 4 ГБ</Link>.</Notice>
      <p>И не стоит слишком надеяться на скорость. В официальном FAQ сказано так: подписка снимает ограничение скорости на стороне Telegram, но сама скорость по-прежнему зависит от вашего устройства и провайдера.</p>

      <h2 id="ovoz">Расшифровка голосовой лекции</h2>
      <p>В списке возможностей Premium отдельно указаны расшифровка голосовых сообщений и то же самое для видеосообщений. Для студента это самый практичный пункт: вместо того чтобы слушать 12-минутное пояснение преподавателя, вы читаете текст и находите нужное место поиском.</p>
      <p>Честно говоря, Telegram не публиковал, сколько раз эта функция доступна аккаунту без Premium. Поэтому цифру мы здесь не пишем — вы увидите её сами в первый день проверки: отметьте день, когда кнопка расшифровки перестала работать.</p>
      <KeyFacts label={"На что смотреть во время проверки"}>
        <li>Сколько голосовых приходит за неделю и какой они длины.</li>
        <li>Для скольких из них текст действительно сэкономил бы время.</li>
        <li>Сколько дней лимит расшифровки заканчивался.</li>
      </KeyFacts>

      <h2 id="tarjima">Источники на иностранном языке</h2>
      <p>В списке Premium есть и перевод чатов и каналов в реальном времени. Студенту, подписанному на научные каналы на другом языке, это убирает необходимость каждый раз копировать текст в другое приложение.</p>
      <p>Этот пункт проверяется проще всего: посчитайте за неделю, сколько раз вы обращались к переводчику. Меньше трёх — значит, для вас он не решающий.</p>

      <h2 id="guruh">Группа курса: альтернатива личной подписке</h2>
      <p>Об этом пути знают немногие. У групп в Telegram есть уровни, и уровень поднимается «бустами» от участников с Premium. В официальном списке уровней для групп указано, что на <b>6-м уровне открывается неограниченная расшифровка голоса в текст для всех участников</b>.</p>
      <p>То есть если в вашей группе курса есть несколько подписчиков Premium и они поднимут группу, расшифровка лекций заработает для всех — личная подписка каждому не понадобится.</p>
      <KeyFacts label={"О пути через группу"}>
        <li>Нужное количество бустов зависит от числа участников — маленькой группе нужно меньше.</li>
        <li>Буст может дать только подписчик Premium, ссылка на буст берётся в профиле группы.</li>
        <li>Если админ дарит кому-то Premium, за каждый подарок он получает 3 буста.</li>
        <li>Остальные возможности (файлы 4 ГБ, перевод) остаются личными и на группу не переходят.</li>
      </KeyFacts>
      <InlineCta text={`Premium на 3 месяца, чтобы поднять группу — ${sum(P3, "ru")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="muddat">Какой срок выходит дешевле</h2>
      <p>Если после проверки ответ «да», следующий вопрос — на какой срок. Третий столбец упрощает сравнение.</p>
      <CompareTable
        headers={["Срок", "Всего, сум", "В пересчёте на месяц, сум"]}
        rows={termRows("мес.", "ru")}
      />
      <p>Длинный срок дешевле в пересчёте на месяц, но в первый раз логичнее взять 3 месяца: их хватает до конца сессии, и вы проверите, насколько ваши отметки оказались верными. Полная таблица тарифов — <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">на странице цен</Link>.</p>

      <h2 id="tugasa">Что останется, когда подписка закончится</h2>
      <p>Что будет, если после сессии не продлевать, лучше знать заранее. В официальном FAQ есть список.</p>
      <CompareTable
        headers={["Что было", "После окончания подписки"]}
        rows={[
          ["Папки", "Первые 10 работают, остальные блокируются"],
          ["Закреплённые чаты", "Первые 5 остаются, остальные открепляются"],
          ["Био", "Видны первые 70 символов, остальное скрывается"],
          ["Коллекция GIF", "Всё, что сверх 200, скрывается"],
          ["Скорость скачивания", "Возвращается к обычной"],
          ["Отправленные большие файлы", "Остаются на месте — старые сообщения не удаляются"],
        ]}
      />
      <p>Главное: ничего не удаляется, только блокируется. Поэтому взять подписку на время сессии и затем остановить — безопасный путь. Общий расчёт, стоит ли Premium вообще, разобран <Link href="/blog/telegram-premium-arziydimi-foydalari">в отдельной статье</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: FAQ_URL, label: "Telegram: официальный FAQ о Premium", note: "разделы Features, Groups и Cancellation, проверено 28.12.2026" },
          { href: BLOG_URL, label: "Telegram Blog: 700 million users and Telegram Premium", note: "пределы 2 ГБ и 4 ГБ, 19 июня 2022" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Нужен ли студенту Telegram Premium?", answer: "Не всем. Он полезен, если вы сами отправляете файлы больше 2 ГБ, расшифровываете голосовые лекции или читаете каналы на иностранном языке. Надёжнее всего посчитать за неделю." },
  { question: "Нужен ли Premium, чтобы скачать большой файл?", answer: "Нет. В анонсе Telegram сказано, что скачивать большие документы могут все пользователи. Ограничение касается только отправителя: обычный аккаунт — 2 ГБ, Premium — 4 ГБ." },
  { question: "Есть ли расшифровка голосовых на бесплатном аккаунте?", answer: "Telegram не публиковал, сколько раз эта функция доступна без Premium, поэтому точной цифры нет. Это проверяется на практике: при исчерпании лимита кнопка перестаёт работать." },
  { question: "Есть ли способ дешевле для всего курса?", answer: "Есть. Если группа поднимется до 6-го уровня бустами от участников с Premium, расшифровка голоса в текст станет безлимитной для всех. Файлы 4 ГБ и перевод остаются личными." },
  { question: "Какой срок лучше взять?", answer: `В первый раз — 3 месяца за ${uzsText(P3, "ru")}. Их хватает до конца сессии, и вы проверите результат своей недельной проверки. Длинный срок дешевле в пересчёте на месяц, но платится сразу.` },
  { question: "Удалятся ли файлы, когда подписка закончится?", answer: "Нет. По официальному FAQ первые 10 папок и 5 закреплённых чатов продолжат работать, остальное заблокируется. Отправленные файлы и старые сообщения не удаляются." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Pick one subject", text: "Not the hardest one, but the one where Telegram does the most work: where big files land in the group chat and the lecturer sends voice notes." },
  { name: "Count three things for a week", text: "Large files you could not send, voice messages you never finished, and texts that needed a translator. Mark each one down." },
  { name: "See which obstacle repeats", text: "An obstacle that came up fewer than three times in a week does not justify a subscription: during exams it will be just as rare." },
  { name: "Talk to your group", text: "If the obstacle affects the whole course, the group route below may work out cheaper than individual subscriptions." },
  { name: "Start with a short term", text: "Take three months the first time. Once exams are over, your notes tell you whether to renew." },
];

function EnAnswer() {
  return <p><b>Not for everyone. Premium genuinely helps a student in three cases: when you <i>send</i> files over 2 GB yourself, when you turn recorded lectures into text, and when you read channels in another language. It is not needed for downloading — a large file downloads without it.</b> The simplest way to decide is to take one subject and count for a week. Then start with three months at {sum(P3, "en")}.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#test", label: "A one-week test on a single subject" },
          { href: "#fayl", label: "Large course files: 2 GB and 4 GB" },
          { href: "#ovoz", label: "Turning a recorded lecture into text" },
          { href: "#tarjima", label: "Sources in another language" },
          { href: "#guruh", label: "The course group: an alternative to paying each" },
          { href: "#muddat", label: "Which term works out cheaper" },
          { href: "#tugasa", label: "What remains when the subscription ends" },
        ]}
      />

      <h2 id="test">A one-week test on a single subject</h2>
      <p>There is no general answer to “should I get Premium for exams”, because every student uses Telegram differently. One person hears a single voice note a day; another works through two-hour recordings from a lecturer. So rather than guessing, count for a week.</p>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>The test is not arbitrary: the three sections below give the official limit behind each obstacle, and you compare your own tally against them.</p>

      <h2 id="fayl">Large course files: 2 GB and 4 GB</h2>
      <p>Telegram’s announcement puts the figures plainly: any user can upload files of up to <b>2 GB</b> each, while a Premium subscriber sends files of up to <b>4 GB</b> — described there as four hours of 1080p video.</p>
      <p>There is one point students get wrong more than any other, so it is worth setting apart.</p>
      <CompareTable
        headers={["Situation", "Without Premium", "With Premium"]}
        rows={[
          ["Downloading a 3 GB lecture video from a teacher", "Possible", "Possible"],
          ["Sending your own 3 GB coursework", "Not possible", "Possible"],
          ["Dropping a 1.5 GB presentation into the group", "Possible", "Possible"],
          ["Download speed", "Limited", "Telegram’s own limit is lifted"],
        ]}
      />
      <Notice label={"Do not buy Premium just to download"}>Telegram’s announcement says it directly: all users can download these extra-large documents. Opening a heavy file from a lecturer needs no subscription. The sending limit is what the subscription changes, and only that.</Notice>
      <p>Nor should you expect too much from speed. The official FAQ puts it this way: subscribing lifts the speed limit on Telegram’s side, while your actual speed still depends on your hardware and your internet provider.</p>

      <h2 id="ovoz">Turning a recorded lecture into text</h2>
      <p>The Premium feature list names voice-to-text conversion, and the same for video messages, as separate items. For a student this is the most practical entry: instead of listening to a twelve-minute explanation, you read the text and search it for the part you need.</p>
      <p>To be straight about it, Telegram has not published how many conversions a non-Premium account gets. So we print no number here — you will see it on the first day of the test: note the day the conversion button stops working.</p>
      <KeyFacts label={"What to watch during the test"}>
        <li>How many voice messages arrive in a week, and how long they run.</li>
        <li>How many of them would genuinely have saved you time as text.</li>
        <li>How many days the conversion limit ran out.</li>
      </KeyFacts>

      <h2 id="tarjima">Sources in another language</h2>
      <p>The Premium list also includes real-time chat and channel translation. For a student following academic channels in another language, it removes the step of copying text into a separate app every time.</p>
      <p>This is the easiest item to test: count how often you reached for a translator in a week. Fewer than three times means it is not the deciding factor for you.</p>

      <h2 id="guruh">The course group: an alternative to paying each</h2>
      <p>Few people know this route. Telegram groups have levels, and a level rises on boosts from members who hold Premium. The official list of group levels states that <b>level 6 unlocks unlimited voice-to-text conversion for everyone in the group</b>.</p>
      <p>So if your course group has a few Premium subscribers and they boost it, lecture transcription works for the whole group — nobody needs their own subscription for that.</p>
      <KeyFacts label={"About the group route"}>
        <li>The number of boosts a level needs depends on how many members the group has — a small group needs fewer.</li>
        <li>Only a Premium subscriber can give a boost; the boost link comes from the group profile.</li>
        <li>A group admin who gifts Premium receives 3 boosts for each gift.</li>
        <li>Other Premium features — 4 GB uploads, translation — stay personal and do not pass to the group.</li>
      </KeyFacts>
      <InlineCta text={`Three months of Premium to boost the group — ${sum(P3, "en")}`} product={{ kind: "premium", months: 3 }} />

      <h2 id="muddat">Which term works out cheaper</h2>
      <p>If the test says yes, the next question is how long for. The third column makes the comparison easy.</p>
      <CompareTable
        headers={["Term", "Total, UZS", "Per month, UZS"]}
        rows={termRows("months", "en")}
      />
      <p>A longer term is cheaper per month, but three months makes more sense the first time: it lasts to the end of the exam period and shows whether your notes were right. The full price table is <Link href="/blog/telegram-premium-narxi-ozbekistonda-2026">on the pricing page</Link>.</p>

      <h2 id="tugasa">What remains when the subscription ends</h2>
      <p>It is worth knowing in advance what happens if you do not renew after exams. The official FAQ lists it.</p>
      <CompareTable
        headers={["What you had", "After the subscription ends"]}
        rows={[
          ["Folders", "The first 10 keep working, the rest are locked"],
          ["Pinned chats", "The first 5 remain, the rest are unpinned"],
          ["Bio", "The first 70 characters stay visible, the rest is hidden"],
          ["GIF collection", "Anything past 200 is hidden"],
          ["Download speed", "Returns to standard"],
          ["Large files you sent", "Stay where they are — old messages are not deleted"],
        ]}
      />
      <p>The important part: nothing is deleted, only locked. Subscribing for the exam period and then stopping is therefore a safe route. The broader question of whether Premium is worth it is worked through <Link href="/blog/telegram-premium-arziydimi-foydalari">in a separate article</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: FAQ_URL, label: "Telegram: official Premium FAQ", note: "Features, Groups and Cancellation sections, checked 2026-12-28" },
          { href: BLOG_URL, label: "Telegram Blog: 700 million users and Telegram Premium", note: "the 2 GB and 4 GB limits, 19 June 2022" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Does a student need Telegram Premium?", answer: "Not everyone does. It helps if you send files over 2 GB yourself, transcribe recorded lectures, or read channels in another language. Counting for a week is the most reliable way to tell." },
  { question: "Do I need Premium to download a large file?", answer: "No. Telegram’s announcement says all users can download these extra-large documents. The limit applies to the sender only: 2 GB on a normal account, 4 GB with Premium." },
  { question: "Is voice-to-text available on a free account?", answer: "Telegram has not published how many conversions a non-Premium account gets, so there is no exact figure. You find out in practice: once the limit runs out, the button stops working." },
  { question: "Is there a cheaper route for a whole course?", answer: "Yes. If the group reaches level 6 on boosts from members with Premium, voice-to-text becomes unlimited for everyone in it. The 4 GB uploads and translation stay personal." },
  { question: "Which term should I take?", answer: `Three months the first time, at ${uzsText(P3, "en")}. It lasts to the end of the exam period and lets you check your week of notes. Longer terms cost less per month but more up front.` },
  { question: "Will my files be deleted when the subscription ends?", answer: "No. According to the official FAQ the first 10 folders and 5 pinned chats keep working and the rest are locked. Files you sent and old messages are not deleted." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 304,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Stol ustida ochiq daftar, ruchka, noutbuk va telefon",
      ru: "\u041d\u0430 \u0441\u0442\u043e\u043b\u0435 \u043e\u0442\u043a\u0440\u044b\u0442\u0430\u044f \u0442\u0435\u0442\u0440\u0430\u0434\u044c, \u0440\u0443\u0447\u043a\u0430, \u043d\u043e\u0443\u0442\u0431\u0443\u043a \u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d",
      en: "An open notebook, a pen, a laptop and a phone on a desk",
    },
    credit: { label: "Avelino Calvar Martinez / Burst", href: "https://www.shopify.com/stock-photos/photos/flatlay-of-a-notebook-pen-laptop-and-cellphone" },
  },
  category: "Premium",
  type: "howto",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  keywords: ["talabaga telegram premium kerakmi","sessiya uchun telegram premium","telegramda 2 gb dan katta fayl yuborish","ovozli xabarni matnga aylantirish telegram","telegram guruh 6-daraja ovoz matn","нужен ли студенту telegram premium","премиум на сессию","расшифровка голосовых телеграм","telegram premium for students","telegram group level 6 voice to text"],
  locales: {
    uz: {
      title: "Talabaga Telegram Premium kerakmi? Bitta fan bilan tekshiring",
      excerpt: `Sessiyaga Premium olish yoki olmaslikni bir hafta ichida hal qilish: uchta rasmiy chegara, kurs guruhi orqali arzon yo‘l va 3 oylik ${uzsText(P3, "uz")}.`,
      metaTitle: { absolute: "Talabaga Telegram Premium kerakmi? Bir haftalik sinov" },
      metaDescription: `Sessiya uchun Telegram Premium kerakmi: 2 GB va 4 GB chegarasi, ovozli ma’ruzani matnga aylantirish, guruh 6-darajasi. 3 oylik ${uzsText(P3, "uz")} dan.`,
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Sinovdan keyin 3 oylikdan boshlang",
      ctaBody: "Tugma botni ochadi. 3 oylik sessiyaga yetadi, muddat tugagach avtomatik yangilanish bo‘lmaydi.",
      faq: faqUz,
    },
    ru: {
      title: "Нужен ли студенту Telegram Premium? Проверьте на одном предмете",
      excerpt: `Решить за неделю, брать ли Premium на сессию: три официальных предела, дешёвый путь через группу курса и 3 месяца за ${uzsText(P3, "ru")}.`,
      metaTitle: { absolute: "Нужен ли студенту Telegram Premium: проверка за неделю" },
      metaDescription: `Нужен ли Telegram Premium на сессию: пределы 2 ГБ и 4 ГБ, расшифровка голосовых лекций, 6-й уровень группы. 3 месяца — от ${uzsText(P3, "ru")}.`,
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "После проверки начните с 3 месяцев",
      ctaBody: "Кнопка откроет бота. Трёх месяцев хватает на сессию, автопродления после окончания срока нет.",
      faq: faqRu,
    },
    en: {
      title: "Does a student need Telegram Premium? Test it on one subject",
      excerpt: `Decide in a week whether Premium is worth it for exams: three official limits, a cheaper route through the course group, and three months at ${uzsText(P3, "en")}.`,
      metaTitle: { absolute: "Does a student need Telegram Premium? A one-week test" },
      metaDescription: `Is Telegram Premium worth it for exams: the 2 GB and 4 GB limits, lecture transcription, group level 6. Three months from ${uzsText(P3, "en")}.`,
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Start with three months after the test",
      ctaBody: "The button opens the bot. Three months covers the exam period, and nothing renews automatically afterwards.",
      faq: faqEn,
    },
  },
};
