import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS, STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-restore-akkauntni-tiklash-sahifasi";

/**
 * Telegram akkauntni tiklash: telegram.org/restore, SMS yordami va Stars
 *
 * Avtoblogyoz yasagan maqola (2026-12-07): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram akkauntiga kira olmayotgan yoki akkaunti buzilgan foydalanuvchi «telegram akkauntni tiklash» deb qidiradi. U telegram.org/restore sahifasida murojaat yuborishni, SMS kod kelmasa qayerga yozishni va Stars hamda sovg'alarini qanday saqlab qolishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-07):
 *   https://telegram.org/faq
 *   https://core.telegram.org/method/account.resetPassword
 *   https://telegram.org/tos/stars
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
  return <p>Telegram akkauntiga kira olmasangiz, avval sababini aniqlang. SMS kod kelmasa, Telegram FAQ’da rasmiy deb ko‘rsatilgan, X tarmog‘idagi @SmsTelegram akkauntiga yozasiz. Akkaunt buzilgan yoki boshqa yo‘l qolmagan bo‘lsa, telegram.org/restore sahifasidan murojaat yuborasiz. Ishni cho‘zmang: Stars shartlariga ko‘ra, akkauntga kirish yo‘qolsa, qolgan balans yo‘qotilgan hisoblanadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#telegram-org-restore-nima-va", label: "telegram.org/restore nima va unga qachon murojaat qilinadi?" },
          { href: "#qaysi-vaziyatda-qaysi-yoldan-borasiz", label: "Qaysi vaziyatda qaysi yo‘ldan borasiz?" },
          { href: "#telegram-org-restore-orqali-murojaatni", label: "telegram.org/restore orqali murojaatni qanday yuborasiz?" },
          { href: "#sms-kod-kelmasa-rasmiy-yordam", label: "SMS kod kelmasa, rasmiy yordam qayerda?" },
          { href: "#pullik-ustuvor-yordam-va-gram", label: "Pullik ustuvor yordam va Gram bilan to‘lov rostmi?" },
          { href: "#kirish-yoqolganda-stars-va-sovgalar", label: "Kirish yo‘qolganda Stars va sovg‘alar bilan nima bo‘ladi?" },
          { href: "#tiklash-davrida-stars-premium-yoki", label: "Tiklash davrida Stars, Premium yoki sovg‘a xarid qilsa bo‘ladimi?" },
          { href: "#akkaunt-qaytgach-uni-qanday-mustahkamlaysiz", label: "Akkaunt qaytgach, uni qanday mustahkamlaysiz?" },
          { href: "#qachon-akkauntni-qaytarib-bolmaydi", label: "Qachon akkauntni qaytarib bo‘lmaydi?" },
        ]}
      />
      <h2 id="telegram-org-restore-nima-va">telegram.org/restore nima va unga qachon murojaat qilinadi?</h2>
      <p>Telegram kanallarida tarqalgan xabarga ko‘ra, akkauntga kirish yo‘qolgan yoki uni buzib kirishgan holatlar uchun alohida tiklash sahifasi ishga tushgan: <a href={"https://telegram.org/restore"} target="_blank" rel="noopener noreferrer">telegram.org/restore</a>. Sahifa Telegram’ning o‘z domenida joylashgan, shuning uchun manzilni bilib qo‘ygan foydali.</p>
      <p>Postlarda sahifa 7-dekabrda ishga tushgani aytilgan, lekin bu sana rasmiy e’londa topilmadi. Forma aynan qanday savollar berishi ham bu maqolada tasdiqlanmagan — ularni sahifaning o‘zida ko‘rasiz.</p>
      <p>Postda yozilishicha, foydalanuvchi vaziyatini bosqichma-bosqich tasvirlab, Telegram’ga murojaat yuboradi. Bu kanal postidagi tavsif, Telegram’ning e’loni emas.</p>
      <p>Sahifa oddiy yo‘llar ishlamay qolganda kerak bo‘ladi: akkauntga begona odam kirgan, kod bilan kira olmayapsiz, akkaunt ochiq turgan boshqa qurilma ham yo‘q.</p>
      <Notice label={"Muhim"}>Manzilni brauzerga qo‘lda yozing va domen aynan telegram.org ekanini tekshiring. Chatda yoki SMS’da kelgan «akkauntni tiklash» havolalarini ochmang — firibgarlar shunday vaziyatdan foydalanadi.</Notice>
      <h2 id="qaysi-vaziyatda-qaysi-yoldan-borasiz">Qaysi vaziyatda qaysi yo‘ldan borasiz?</h2>
      <p>«Kira olmayapman» degan gap ortida turli muammolar bo‘lishi mumkin. Har biriga boshqa yo‘l kerak, shuning uchun avval o‘z holatingizni toping.</p>
      <CompareTable
        headers={["Vaziyat", "Nima qilinadi", "Manba"]}
        rows={[
          ["SMS kod kelmayapti", "Raqamni xalqaro formatda (+998…) yozing, keyin X’dagi @SmsTelegram’ga murojaat qiling", "Telegram FAQ"],
          ["Ulangan raqam qo‘lingizda yo‘q (SIM yo‘qolgan yoki bloklangan)", "Avval raqamni aloqa operatori orqali qaytaring", "Telegram FAQ: raqamsiz kirishni yo‘qotish xavfi bor"],
          ["2FA paroli esdan chiqdi", "Zaxira email orqali tiklang; akkaunt ochiq turgan qurilma bo‘lsa, tiklashni undan boshlang", "Telegram FAQ, core.telegram.org"],
          ["Akkauntga begona odam kirgan", "Ochiq qurilma bo‘lsa, begona sessiyalarni yoping; bo‘lmasa telegram.org/restore orqali murojaat qiling", "Kanal posti (rasman tasdiqlanmagan)"],
          ["Passkey o‘rnatilgan", "SMS kodsiz — qurilma PIN kodi, barmoq izi yoki yuz orqali kiring", "Telegram FAQ"],
          ["Akkaunt o‘chirilgan yoki 18 oy kirilmagan", "Akkauntni qaytarib bo‘lmaydi", "Telegram FAQ"],
        ]}
      />
      <p>2FA bo‘yicha bir nozik jihat bor. Telegram API hujjatiga ko‘ra, 2FA parolini tiklashni faqat akkauntga allaqachon kirgan foydalanuvchi boshlay oladi (<a href={"https://core.telegram.org/method/account.resetPassword"} target="_blank" rel="noopener noreferrer">account.resetPassword</a>). Demak, telefonda yoki kompyuterda akkaunt hali ochiq tursa, o‘sha qurilmani o‘chirmang va undan chiqib ketmang. Tiklash qancha kutishni talab qilishi bu maqolada tasdiqlanmagan — muddatni ilova o‘zi ko‘rsatadi.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="telegram-org-restore-orqali-murojaatni">telegram.org/restore orqali murojaatni qanday yuborasiz?</h2>
      <p>Forma tuzilishi rasman tasdiqlanmagan, shuning uchun qadamlar to‘g‘ri tayyorgarlik ko‘rishga qaratilgan.</p>
      <Steps>
        <Step title={"Manzilni qo‘lda kiriting"}>brauzerga telegram.org/restore deb yozing. Qidiruv reklamasidagi yoki chatdagi havoladan kirmang.</Step>
        <Step title={"Raqamni tayyorlang"}>akkaunt ulangan raqamni xalqaro formatda, +998 bilan yozing. Telegram FAQ kirishda aynan shu formatni talab qiladi.</Step>
        <Step title={"Vaziyatni aniq yozing"}>nima bo‘ldi, kirish taxminan qachon yo‘qoldi, oxirgi marta qaysi qurilmadan kirgansiz. Qisqa, faqat faktlardan iborat matn yozing.</Step>
        <Step title={"Odatdagi qurilmadan foydalaning"}>postda formani odatda akkauntga kiradigan qurilma va internet ulanishidan to‘ldirish tavsiya qilingan. Bu rasman tasdiqlanmagan, lekin zarari yo‘q.</Step>
        <Step title={"Kod va parolni hech kimga bermang"}>kimdir o‘zini xodim deb tanishtirib, SMS kod yoki 2FA parolini so‘rasa, bu xavf belgisi.</Step>
        <Step title={"Javobni sabr bilan kuting"}>bir xil murojaatni qayta-qayta yubormang. Javob qachon kelishi bu maqolada tasdiqlanmagan.</Step>
      </Steps>
      <p>Murojaat matni taxminan shunday bo‘lishi mumkin: «Akkauntim +998… raqamga ulangan. Kecha kechqurun notanish qurilmadan kirish haqida xabar keldi, keyin seansim yopildi. Oxirgi marta Android telefondan kirganman. 2FA yoqilmagan edi.» Bunday matnda kerakli hamma narsa bor, ortiqcha his-hayajon yo‘q.</p>
      <p>Murojaat yuborgach, tasodifiy «yordamchilar»ga ishonmang. Bunday paytda ular faol bo‘ladi: ijtimoiy tarmoqda muammo haqida izoh qoldirsangiz, «tiklab beramiz» degan shaxsiy xabarlar kelishi mumkin.</p>
      <h2 id="sms-kod-kelmasa-rasmiy-yordam">SMS kod kelmasa, rasmiy yordam qayerda?</h2>
      <p>Telegram FAQ’ga ko‘ra, kirish muammolari bo‘yicha yordam beradigan maxsus akkaunt bor — X tarmog‘idagi @SmsTelegram. FAQ uni rasmiy deb ataydi. Batafsil: <a href={"https://telegram.org/faq#smstelegram-login-help-on-x"} target="_blank" rel="noopener noreferrer">Telegram FAQ — kirish bo‘yicha yordam</a>.</p>
      <p>Shu yerda FAQ yana bir ogohlantirish beradi: Telegram’ning ijtimoiy tarmoqlarda boshqa yordam akkauntlari yo‘q. Instagram, Facebook yoki boshqa joyda «Telegram Support» deb yozgan sahifa sizga yordam bermaydi.</p>
      <p>Yozishdan oldin oddiy narsalarni tekshiring:</p>
      <ul>
        <li>raqam xalqaro formatda kiritilganmi;</li>
        <li>SIM-karta telefonda ishlayaptimi, boshqa SMS’lar kelyaptimi;</li>
        <li>telefonda SMS’ni to‘sadigan dastur yoki filtr yo‘qmi.</li>
      </ul>
      <p>Murojaatda faqat raqamingiz va muammo tavsifini yozing. Parol, kod yoki kod ko‘ringan skrinshotni yubormang — rasmiy yordamga ular kerak emas.</p>
      <p>Kod kelmasligining sabablari va har biri bo‘yicha qadamlar alohida maqolada: <Link href="/blog/telegram-sms-kod-kelmayotganda">SMS kod kelmayotganda nima qilish</Link>.</p>
      <h2 id="pullik-ustuvor-yordam-va-gram">Pullik ustuvor yordam va Gram bilan to‘lov rostmi?</h2>
      <p>Ba’zi kanal postlarida Telegram pullik ustuvor texnik yordamni sinayotgani va to‘lov Gram yoki TON’da olinishi aytilgan.</p>
      <Notice label={"Muhim"}>Bu da’vo rasmiy manbalarda topilmadi: telegram.org, core.telegram.org yoki ton.org’da bunday e’lon yo‘q.</Notice>
      <p>Amalda bu shuni anglatadi: hozir hech kimga «akkauntni tez tiklab beramiz» degan va’daga ishonib Gram, TON yoki Stars yubormang. Rasmiy yordam akkauntlari ro‘yxati FAQ’da cheklangan, sizga birinchi bo‘lib yozgan «ustuvor yordam xodimi» esa unga kirmaydi.</p>
      <p>Bunday xizmat haqiqatan paydo bo‘lsa-yu, uning haqiqiyligini tekshirmoqchi bo‘lsangiz, telegram.org’dagi e’lonlarga qarang. Chatdagi hamyon manziliga o‘tkazilgan pulni qaytarish juda qiyin.</p>
      <h2 id="kirish-yoqolganda-stars-va-sovgalar">Kirish yo‘qolganda Stars va sovg‘alar bilan nima bo‘ladi?</h2>
      <p><a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars shartlariga</a> ko‘ra, akkaunt o‘chirilsa yoki unga kirish biror sabab bilan yo‘qolsa, qolgan Stars balansi yo‘qotilgan hisoblanadi. Telegram akkauntni bloklasa (terminated), balans butunlay yo‘qotiladi va kompensatsiya berilmaydi.</p>
      <p>Shuning uchun tiklashni «ertaga» deb qoldirmang. Muammo sezilgan kuniyoq murojaat yuboring.</p>
      <p>Sovg‘alar bo‘yicha aniq va’da berib bo‘lmaydi. Blokcheynga chiqarilgan kolleksion sovg‘alar kirish yo‘qolganda ham saqlanib qolishi bu maqolada tasdiqlanmagan. Akkauntni boshqa odam boshqargan bo‘lsa, kirish qaytgach sovg‘alar ro‘yxatini va Stars balansini birinchi navbatda tekshiring.</p>
      <p>Telefon, SIM yoki o‘g‘irlik bo‘yicha batafsil vaziyatlar va balansni kam saqlash usullari alohida yozilgan: <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">Akkaunt yo‘qolsa Stars balansi nima bo‘ladi</Link>.</p>
      <h2 id="tiklash-davrida-stars-premium-yoki">Tiklash davrida Stars, Premium yoki sovg‘a xarid qilsa bo‘ladimi?</h2>
      <p>Kirish tiklanmagan akkauntga Stars yoki sovg‘a olmang. Shartlarga ko‘ra kirish yo‘qolgan bo‘lsa, balans yo‘qotilgan hisoblanadi. Bundan tashqari, akkaunt buzg‘unchi qo‘lida bo‘lsa, xariddan ham u foydalanadi.</p>
      <p>To‘g‘ri tartib oddiy: avval kirishni qaytaring, keyin xarid qiling. Do‘stingizga sovg‘a qilmoqchi bo‘lsangiz, uning akkaunti joyida ekanini o‘zidan so‘rab bilib oling.</p>
      <p>Kirish qaytgach, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali xaridni so‘mda qilasiz. Bot faqat @username so‘raydi — parol, SMS kod yoki akkauntga kirish kerak emas. Kimdir xarid uchun kod so‘rasa, bu aldov. Tiklash davrida bu qoidani ayniqsa yodda tuting.</p>
      <ul>
        <li><b>Stars</b> — eng kam buyurtma 50 Stars. Bir dona narxi karta o‘tkazmasi (UzCard/HUMO) yoki bot balansidan {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Batafsil: <Link href="/stars">/stars</Link>.</li>
        <li><b>Premium</b> — username orqali, Telegram’ning sovg‘a mexanizmi bilan ulanadi. 3 oy {som(premium(3), "uz")}, 6 oy {som(premium(6), "uz")}, 12 oy {som(premium(12), "uz")}, hamma to‘lov usulida bir xil. Batafsil: <Link href="/premium">/premium</Link>.</li>
        <li><b>Sovg‘alar</b> — oddiy va kolleksion sovg‘alar: <Link href="/gifts">/gifts</Link>.</li>
      </ul>
      <p>Faol Premium obunasi bor akkauntga bot yangi Premium buyurtmasini ochmaydi — muddat faol obuna ustiga qo‘shilmaydi. Buyurtma odatda bir necha soniyada yetkaziladi. Savol bo‘lsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</p>
      <h2 id="akkaunt-qaytgach-uni-qanday-mustahkamlaysiz">Akkaunt qaytgach, uni qanday mustahkamlaysiz?</h2>
      <p>Kirish qaytdi — bu yarim ish. Keyingi bir necha daqiqa ichida eshiklarni yoping.</p>
      <Steps>
        <Step title={"Begona sessiyalarni yoping"}>sozlamalardagi qurilmalar (faol sessiyalar) bo‘limida o‘zingizga tegishli bo‘lmagan barcha sessiyalarni tugating.</Step>
        <Step title={"2FA yoqing"}>FAQ’ga ko‘ra, shundan keyin kirish uchun SMS kod ham, parol ham kerak bo‘ladi. Parolni boshqa joyda ishlatmang.</Step>
        <Step title={"Zaxira email qo‘shing"}>parol esdan chiqsa, kirishni qaytarishga yordam beradi. Emailning o‘zi ham himoyalangan bo‘lsin.</Step>
        <Step title={"Passkey o‘rnating"}>SMS kelmasa ham qurilma PIN kodi, barmoq izi yoki yuz orqali kirasiz.</Step>
        <Step title={"Raqamni nazorat qiling"}>ulangan raqam doim qo‘lingizda bo‘lsin, SIM almashtirsangiz, raqamni Telegram’da ham yangilang.</Step>
        <Step title={"O‘zgarishlarni tekshiring"}>username, kanallardagi admin huquqlari, Stars balansi va sovg‘alar ro‘yxatini ko‘zdan kechiring.</Step>
      </Steps>
      <p>2FA’ni sozlash bo‘yicha batafsil yo‘riqnoma: <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">akkauntni o‘g‘irlashdan himoya va 2FA</Link>. Agar tanishlaringiz nomingizdan g‘alati xabar olgan bo‘lsa, bu maqola foydali: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">nomimdan xabar yuborilyapti</Link>.</p>
      <h2 id="qachon-akkauntni-qaytarib-bolmaydi">Qachon akkauntni qaytarib bo‘lmaydi?</h2>
      <p>Ba’zi holatlarda hech qanday forma yordam bermaydi:</p>
      <ul>
        <li><b>Akkaunt o‘chirilgan</b> — FAQ’ga ko‘ra, barcha xabar va kontaktlar butunlay yo‘qoladi, o‘chirishni ortga qaytarib bo‘lmaydi.</li>
        <li><b>Uzoq vaqt kirilmagan</b> — kamida 18 oy onlayn bo‘lmagan akkaunt o‘chiriladi.</li>
        <li><b>Akkaunt bloklangan</b> — Stars balansi uchun kompensatsiya berilmaydi.</li>
        <li><b>Raqam yo‘qolgan, boshqa yo‘l sozlanmagan</b> — 2FA email, passkey yoki ochiq qurilma bo‘lmasa, FAQ ogohlantirganidek, kirishni yo‘qotish xavfi katta.</li>
      </ul>
      <p>Bunday holatda «o‘chirilgan akkauntni pulga qaytaramiz» degan takliflarga ishonmang. Rasmiy yo‘llar yuqorida sanalgan, ularning birortasi oldindan to‘lov so‘ramaydi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/account.resetPassword", label: "account.resetPassword" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "telegram.org/restore haqiqiy Telegram sahifasimi yoki soxta?", answer: "Manzil Telegram’ning o‘z domeni telegram.org’da turadi. Xavf unga o‘xshash domenlarda, shuning uchun manzilni brauzerga o‘zingiz yozing va chatdagi havolalardan kirmang." },
  { question: "Restore formasini boshqa telefondan to‘ldirsam bo‘ladimi?", answer: "Kanal postida odatdagi qurilma va internet ulanishidan foydalanish maslahat berilgan, ammo bu rasman tasdiqlanmagan. Imkon bo‘lsa, odatdagi qurilmadan to‘ldiring, bo‘lmasa sahifadagi ko‘rsatmalarga amal qiling." },
  { question: "SMS kod kelmasa Telegram supportiga Telegram ichida qanday yozaman?", answer: "Akkauntga kira olmasangiz, Telegram ichidan yozish imkoni ham bo‘lmaydi. Kirish muammolari uchun FAQ X tarmog‘idagi @SmsTelegram akkauntini ko‘rsatadi. Sizga o‘zi yozib, kod so‘ragan «support» esa aldov." },
  { question: "@SmsTelegram’ga Instagram yoki Telegram orqali yozsa bo‘ladimi?", answer: "FAQ’da rasmiy deb faqat X’dagi akkaunt ko‘rsatilgan. Telegram boshqa ijtimoiy tarmoqlarda yordam akkauntlari yo‘qligini alohida ta’kidlaydi, shuning uchun Instagramdagi o‘xshash sahifalar soxta." },
  { question: "2FA parolni unutdim, email ham yo‘q — nima qilaman?", answer: "Akkaunt ochiq turgan boshqa qurilma bo‘lsa, uni o‘chirmang: parolni tiklashni faqat tizimga kirgan foydalanuvchi boshlay oladi. Bunday qurilma ham bo‘lmasa, ilova ko‘rsatadigan variantlarga va telegram.org/restore sahifasiga murojaat qiling." },
  { question: "Telegram pullik ustuvor yordam uchun Gram so‘rasa to‘lash kerakmi?", answer: "Yo‘q. Bunday xizmat rasmiy manbalarda e’lon qilinmagan, chatdagi «tez tiklash» takliflari esa odatda pul undirish usuli. Hamyon manziliga yuborilgan Gram yoki TON’ni qaytarish juda qiyin." },
  { question: "Akkaunt tiklansa, Stars balansim qaytadimi?", answer: "Stars shartlarida kirish yo‘qolsa, qolgan balans yo‘qotilgan hisoblanishi yozilgan. Kirish tiklangach, balans saqlanib qolishi bu maqolada tasdiqlanmagan, shuning uchun kirgan zahoti uni tekshiring." },
  { question: "Buzilgan akkauntdagi kolleksion sovg‘alarim saqlanib qoladimi?", answer: "Buni oldindan aytib bo‘lmaydi: blokcheynga chiqarilgan sovg‘alar ham saqlanib qolishi tasdiqlanmagan. Kirish qaytgach, sovg‘alar ro‘yxatini birinchi navbatda ko‘zdan kechiring." },
  { question: "Eski SIM-karta bloklangan bo‘lsa akkauntni qaytarsa bo‘ladimi?", answer: "Avval raqamni aloqa operatori orqali qayta tiklashga urining, chunki kod shu raqamga keladi. Telegram FAQ ulangan raqamga kirish bo‘lmasa, akkauntni yo‘qotish xavfi borligini ochiq ogohlantiradi." },
  { question: "Do‘stimning akkaunti buzilgan bo‘lsa, unga Premium sovg‘a qilsam bo‘ladimi?", answer: "U akkauntni qaytarib olib, 2FA’ni yoqguncha kuting: aks holda sovg‘adan buzg‘unchi foydalanadi. Keyin Premium’ni @StarsPaymee_bot orqali faqat uning @username’i bilan so‘mda sovg‘a qilasiz." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если вы не можете войти в Telegram, сначала выясните причину. Не приходит SMS-код — пишите в X аккаунту @SmsTelegram, который Telegram FAQ называет официальным. Аккаунт взломан или других вариантов не осталось — отправьте обращение через страницу telegram.org/restore. Не откладывайте: по условиям Stars при потере доступа оставшийся баланс считается утраченным.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#telegram-org-restore-nima-va", label: "Что такое telegram.org/restore и когда туда обращаться?" },
          { href: "#qaysi-vaziyatda-qaysi-yoldan-borasiz", label: "Какой путь выбрать в вашей ситуации?" },
          { href: "#telegram-org-restore-orqali-murojaatni", label: "Как отправить обращение через telegram.org/restore?" },
          { href: "#sms-kod-kelmasa-rasmiy-yordam", label: "Где официальная помощь, если не приходит SMS-код?" },
          { href: "#pullik-ustuvor-yordam-va-gram", label: "Платная приоритетная поддержка и оплата в Gram — правда?" },
          { href: "#kirish-yoqolganda-stars-va-sovgalar", label: "Что будет со Stars и подарками при потере доступа?" },
          { href: "#tiklash-davrida-stars-premium-yoki", label: "Можно ли покупать Stars, Premium или подарки, пока идёт восстановление?" },
          { href: "#akkaunt-qaytgach-uni-qanday-mustahkamlaysiz", label: "Как укрепить аккаунт после возвращения доступа?" },
          { href: "#qachon-akkauntni-qaytarib-bolmaydi", label: "Когда аккаунт вернуть нельзя?" },
        ]}
      />
      <h2 id="telegram-org-restore-nima-va">Что такое telegram.org/restore и когда туда обращаться?</h2>
      <p>В Telegram-каналах распространилось сообщение о том, что для случаев потери доступа или взлома запустили отдельную страницу восстановления: <a href={"https://telegram.org/restore"} target="_blank" rel="noopener noreferrer">telegram.org/restore</a>. Она находится на собственном домене Telegram, так что адрес стоит запомнить.</p>
      <p>В постах говорится, что страница заработала 7 декабря, но в официальных анонсах эта дата не найдена. Какие именно вопросы задаёт форма, в этой статье тоже не подтверждено — их вы увидите на самой странице.</p>
      <p>По описанию из поста, пользователь пошагово рассказывает о своей ситуации и отправляет обращение в Telegram. Это пересказ из канала, а не объявление Telegram.</p>
      <p>Страница нужна, когда обычные способы не сработали: в аккаунт зашёл посторонний, по коду войти не получается, а другого устройства с открытой сессией нет.</p>
      <Notice label={"Важно"}>Вводите адрес в браузере вручную и проверяйте, что домен — именно telegram.org. Не открывайте ссылки «для восстановления аккаунта», присланные в чат или по SMS: мошенники пользуются как раз такими ситуациями.</Notice>
      <h2 id="qaysi-vaziyatda-qaysi-yoldan-borasiz">Какой путь выбрать в вашей ситуации?</h2>
      <p>За фразой «не могу войти» могут стоять разные проблемы. Для каждой нужен свой путь, поэтому сначала найдите свой случай.</p>
      <CompareTable
        headers={["Ситуация", "Что делать", "Источник"]}
        rows={[
          ["Не приходит SMS-код", "Введите номер в международном формате (+998…), затем напишите @SmsTelegram в X", "Telegram FAQ"],
          ["Привязанного номера нет под рукой (SIM потеряна или заблокирована)", "Сначала восстановите номер через оператора связи", "Telegram FAQ: без номера есть риск потерять доступ"],
          ["Забыт пароль 2FA", "Восстановите через резервный email; если есть устройство с открытым аккаунтом, начинайте сброс с него", "Telegram FAQ, core.telegram.org"],
          ["В аккаунт зашёл посторонний", "Если есть открытое устройство — завершите чужие сессии; если нет — обратитесь через telegram.org/restore", "Пост в канале (официально не подтверждено)"],
          ["Настроен passkey", "Входите без SMS-кода — через PIN устройства, отпечаток пальца или распознавание лица", "Telegram FAQ"],
          ["Аккаунт удалён или в него не заходили 18 месяцев", "Вернуть аккаунт нельзя", "Telegram FAQ"],
        ]}
      />
      <p>С 2FA есть тонкость. Согласно документации Telegram API, сброс пароля 2FA может начать только пользователь, который уже вошёл в аккаунт (<a href={"https://core.telegram.org/method/account.resetPassword"} target="_blank" rel="noopener noreferrer">account.resetPassword</a>). Значит, если аккаунт ещё открыт на телефоне или компьютере, не выключайте это устройство и не выходите из аккаунта. Сколько придётся ждать сброса, в этой статье не подтверждено — срок покажет само приложение.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="telegram-org-restore-orqali-murojaatni">Как отправить обращение через telegram.org/restore?</h2>
      <p>Структура формы официально не подтверждена, поэтому шаги ниже — о том, как правильно подготовиться.</p>
      <Steps>
        <Step title={"Введите адрес вручную"}>наберите в браузере telegram.org/restore. Не переходите по ссылкам из поисковой рекламы или из чатов.</Step>
        <Step title={"Подготовьте номер"}>запишите номер, к которому привязан аккаунт, в международном формате, с +998. Именно этот формат Telegram FAQ требует при входе.</Step>
        <Step title={"Чётко опишите ситуацию"}>что случилось, когда примерно пропал доступ, с какого устройства вы входили в последний раз. Пишите коротко и только факты.</Step>
        <Step title={"Используйте привычное устройство"}>в посте советуют заполнять форму с того устройства и интернет-подключения, с которых вы обычно заходите в аккаунт. Официально это не подтверждено, но и вреда не будет.</Step>
        <Step title={"Никому не сообщайте код и пароль"}>если кто-то представляется сотрудником и просит SMS-код или пароль 2FA, это тревожный знак.</Step>
        <Step title={"Терпеливо ждите ответа"}>не отправляйте одно и то же обращение снова и снова. Когда придёт ответ, в этой статье не подтверждено.</Step>
      </Steps>
      <p>Текст обращения может выглядеть примерно так: «Мой аккаунт привязан к номеру +998… Вчера вечером пришло уведомление о входе с незнакомого устройства, после чего мою сессию закрыли. В последний раз я входил с Android-телефона. 2FA не было включено». Здесь есть всё нужное и нет лишних эмоций.</p>
      <p>После отправки не доверяйте случайным «помощникам». В такие моменты они особенно активны: стоит оставить в соцсети комментарий о проблеме, и в личку могут посыпаться сообщения «восстановим за вас».</p>
      <h2 id="sms-kod-kelmasa-rasmiy-yordam">Где официальная помощь, если не приходит SMS-код?</h2>
      <p>Согласно Telegram FAQ, есть специальный аккаунт, который помогает с проблемами входа, — @SmsTelegram в X. FAQ называет его официальным. Подробнее: <a href={"https://telegram.org/faq#smstelegram-login-help-on-x"} target="_blank" rel="noopener noreferrer">Telegram FAQ — помощь со входом</a>.</p>
      <p>Там же FAQ предупреждает: других аккаунтов поддержки в соцсетях у Telegram нет. Страница «Telegram Support» в Instagram, Facebook или где-то ещё вам не поможет.</p>
      <p>Прежде чем писать, проверьте простые вещи:</p>
      <ul>
        <li>введён ли номер в международном формате;</li>
        <li>работает ли SIM-карта в телефоне, приходят ли другие SMS;</li>
        <li>нет ли на телефоне приложения или фильтра, которые блокируют SMS.</li>
      </ul>
      <p>В обращении указывайте только номер и описание проблемы. Не отправляйте пароль, код или скриншот, на котором виден код, — официальной поддержке они не нужны.</p>
      <p>Причины, по которым не приходит код, и шаги для каждой из них разобраны отдельно: <Link href="/blog/telegram-sms-kod-kelmayotganda">что делать, если не приходит SMS-код</Link>.</p>
      <h2 id="pullik-ustuvor-yordam-va-gram">Платная приоритетная поддержка и оплата в Gram — правда?</h2>
      <p>В некоторых постах в каналах утверждается, что Telegram тестирует платную приоритетную техподдержку с оплатой в Gram или TON.</p>
      <Notice label={"Важно"}>В официальных источниках это не найдено: на telegram.org, core.telegram.org и ton.org такого объявления нет.</Notice>
      <p>На практике это значит: сейчас не отправляйте никому Gram, TON или Stars, поверив обещанию «быстро восстановить аккаунт». Список официальных аккаунтов поддержки в FAQ ограничен, и «сотрудник приоритетной поддержки», написавший вам первым, в него не входит.</p>
      <p>Если такая услуга действительно появится и вы захотите убедиться в её подлинности, смотрите объявления на telegram.org. Деньги, переведённые на адрес кошелька из чата, вернуть очень сложно.</p>
      <h2 id="kirish-yoqolganda-stars-va-sovgalar">Что будет со Stars и подарками при потере доступа?</h2>
      <p>По <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условиям Telegram Stars</a>, если аккаунт удалён или доступ к нему потерян по любой причине, оставшийся баланс Stars считается утраченным. Если Telegram блокирует аккаунт (terminated), баланс теряется безвозвратно и компенсация не выплачивается.</p>
      <p>Поэтому не откладывайте восстановление «на завтра». Отправляйте обращение в тот же день, когда заметили проблему.</p>
      <p>С подарками точных обещаний дать нельзя. Что выведенные в блокчейн коллекционные подарки сохранятся и при потере доступа, в этой статье не подтверждено. Если аккаунтом управлял посторонний, после возвращения доступа первым делом проверьте список подарков и баланс Stars.</p>
      <p>Подробные сценарии с телефоном, SIM-картой и кражей, а также способы держать на балансе поменьше, описаны отдельно: <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">что будет с балансом Stars, если потерять аккаунт</Link>.</p>
      <h2 id="tiklash-davrida-stars-premium-yoki">Можно ли покупать Stars, Premium или подарки, пока идёт восстановление?</h2>
      <p>Не покупайте Stars и подарки на аккаунт, доступ к которому ещё не вернули. По условиям при потере доступа баланс считается утраченным. К тому же, если аккаунт в руках злоумышленника, покупкой воспользуется он.</p>
      <p>Порядок простой: сначала вернуть доступ, потом покупать. Если хотите сделать подарок другу, уточните у него самого, что с его аккаунтом всё в порядке.</p>
      <p>Когда доступ вернётся, покупайте в сумах через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Боту нужен только @username — ни пароль, ни SMS-код, ни вход в аккаунт не требуются. Если кто-то просит код для покупки, это обман. Во время восстановления помните об этом правиле особенно.</p>
      <ul>
        <li><b>Stars</b> — минимальный заказ 50 Stars. Цена за штуку при переводе на карту (UzCard/HUMO) или с баланса бота — {som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Подробнее: <Link href="/stars">/stars</Link>.</li>
        <li><b>Premium</b> — подключается по username через механизм подарков Telegram. 3 месяца — {som(premium(3), "ru")}, 6 месяцев — {som(premium(6), "ru")}, 12 месяцев — {som(premium(12), "ru")}, одинаково при любом способе оплаты. Подробнее: <Link href="/premium">/premium</Link>.</li>
        <li><b>Подарки</b> — обычные и коллекционные: <Link href="/gifts">/gifts</Link>.</li>
      </ul>
      <p>На аккаунт с активной подпиской Premium бот новый заказ Premium не оформит — срок поверх действующей подписки не добавляется. Заказ обычно доставляется за несколько секунд. Если есть вопросы, пишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="akkaunt-qaytgach-uni-qanday-mustahkamlaysiz">Как укрепить аккаунт после возвращения доступа?</h2>
      <p>Доступ вернулся — это только половина дела. В ближайшие минуты закройте все лазейки.</p>
      <Steps>
        <Step title={"Завершите чужие сессии"}>в настройках, в разделе устройств (активных сессий), завершите все сессии, которые вам не принадлежат.</Step>
        <Step title={"Включите 2FA"}>по FAQ после этого для входа понадобятся и SMS-код, и пароль. Не используйте этот пароль нигде больше.</Step>
        <Step title={"Добавьте резервный email"}>он поможет вернуть доступ, если забудете пароль. Сама почта тоже должна быть защищена.</Step>
        <Step title={"Настройте passkey"}>даже без SMS вы войдёте через PIN устройства, отпечаток пальца или лицо.</Step>
        <Step title={"Следите за номером"}>привязанный номер всегда должен быть под рукой; меняете SIM — обновите номер и в Telegram.</Step>
        <Step title={"Проверьте изменения"}>просмотрите username, права администратора в каналах, баланс Stars и список подарков.</Step>
      </Steps>
      <p>Подробная инструкция по настройке 2FA: <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">защита аккаунта от угона и 2FA</Link>. Если знакомые получили от вас странные сообщения, пригодится эта статья: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">от моего имени отправляются сообщения</Link>.</p>
      <h2 id="qachon-akkauntni-qaytarib-bolmaydi">Когда аккаунт вернуть нельзя?</h2>
      <p>В некоторых случаях никакая форма не поможет:</p>
      <ul>
        <li><b>Аккаунт удалён</b> — по FAQ все сообщения и контакты исчезают навсегда, удаление нельзя отменить.</li>
        <li><b>В аккаунт долго не заходили</b> — аккаунт, который не появлялся онлайн минимум 18 месяцев, удаляется.</li>
        <li><b>Аккаунт заблокирован</b> — компенсация за баланс Stars не выплачивается.</li>
        <li><b>Номер утерян, а других способов не настроено</b> — без email для 2FA, passkey или открытого устройства, как предупреждает FAQ, риск потерять доступ высок.</li>
      </ul>
      <p>В таких случаях не верьте предложениям «вернём удалённый аккаунт за деньги». Официальные пути перечислены выше, и ни один из них не требует предоплаты.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/account.resetPassword", label: "account.resetPassword" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "telegram.org/restore — настоящая страница Telegram или подделка?", answer: "Адрес находится на собственном домене Telegram — telegram.org. Опасность представляют похожие домены, поэтому вводите адрес в браузере сами и не переходите по ссылкам из чатов." },
  { question: "Можно ли заполнить форму восстановления с другого телефона?", answer: "В посте канала советуют использовать привычное устройство и подключение к интернету, но официально это не подтверждено. Если есть возможность, заполняйте с привычного устройства, если нет — следуйте указаниям на странице." },
  { question: "Как написать в поддержку Telegram внутри приложения, если не приходит SMS-код?", answer: "Если войти в аккаунт не получается, написать изнутри Telegram тоже не выйдет. Для проблем со входом FAQ указывает аккаунт @SmsTelegram в X. «Поддержка», которая пишет вам сама и просит код, — это обман." },
  { question: "Можно ли написать @SmsTelegram через Instagram или Telegram?", answer: "Официальным FAQ называет только аккаунт в X. Telegram отдельно подчёркивает, что аккаунтов поддержки в других соцсетях у него нет, так что похожие страницы в Instagram — фейк." },
  { question: "Забыл пароль 2FA, а email не привязан — что делать?", answer: "Если есть другое устройство с открытым аккаунтом, не выходите из него: начать сброс пароля может только пользователь, который уже вошёл. Если такого устройства нет, воспользуйтесь вариантами, которые предложит приложение, и страницей telegram.org/restore." },
  { question: "Нужно ли платить в Gram, если Telegram просит оплату за приоритетную поддержку?", answer: "Нет. Такая услуга в официальных источниках не объявлена, а предложения «быстрого восстановления» в чатах обычно служат для выманивания денег. Gram или TON, отправленные на адрес кошелька, вернуть очень сложно." },
  { question: "Вернётся ли баланс Stars, если аккаунт восстановят?", answer: "В условиях Stars сказано, что при потере доступа оставшийся баланс считается утраченным. Сохранится ли он после восстановления, в этой статье не подтверждено, поэтому проверьте его сразу после входа." },
  { question: "Сохранятся ли коллекционные подарки на взломанном аккаунте?", answer: "Заранее сказать нельзя: что подарки, выведенные в блокчейн, тоже сохранятся, не подтверждено. Когда доступ вернётся, первым делом просмотрите список подарков." },
  { question: "Можно ли вернуть аккаунт, если старая SIM-карта заблокирована?", answer: "Сначала попробуйте восстановить номер у оператора связи, ведь код приходит именно на него. Telegram FAQ прямо предупреждает: без доступа к привязанному номеру есть риск потерять аккаунт." },
  { question: "Можно ли подарить Premium другу, если его аккаунт взломали?", answer: "Подождите, пока он вернёт доступ и включит 2FA, иначе подарком воспользуется злоумышленник. После этого подарите Premium в сумах через @StarsPaymee_bot — нужен только его @username." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If you can’t get into your Telegram account, start by working out the cause. If the SMS code isn’t arriving, contact @SmsTelegram on X, the account the Telegram FAQ calls official. If the account was hacked or nothing else works, send a request through telegram.org/restore. Act quickly. Under the Stars terms, losing access means your remaining balance is forfeit.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#telegram-org-restore-nima-va", label: "What is telegram.org/restore and when do you need it?" },
          { href: "#qaysi-vaziyatda-qaysi-yoldan-borasiz", label: "Which route fits your situation?" },
          { href: "#telegram-org-restore-orqali-murojaatni", label: "How do you submit a request through telegram.org/restore?" },
          { href: "#sms-kod-kelmasa-rasmiy-yordam", label: "Where is the official help if the SMS code doesn’t arrive?" },
          { href: "#pullik-ustuvor-yordam-va-gram", label: "Is paid priority support with Gram payment real?" },
          { href: "#kirish-yoqolganda-stars-va-sovgalar", label: "What happens to your Stars and gifts if you lose access?" },
          { href: "#tiklash-davrida-stars-premium-yoki", label: "Can you buy Stars, Premium or gifts while recovery is in progress?" },
          { href: "#akkaunt-qaytgach-uni-qanday-mustahkamlaysiz", label: "How do you secure your account once you’re back in?" },
          { href: "#qachon-akkauntni-qaytarib-bolmaydi", label: "When can an account not be recovered?" },
        ]}
      />
      <h2 id="telegram-org-restore-nima-va">What is telegram.org/restore and when do you need it?</h2>
      <p>According to a message shared in Telegram channels, Telegram has launched a separate recovery page for people who lost access to their account or had it hacked: <a href={"https://telegram.org/restore"} target="_blank" rel="noopener noreferrer">telegram.org/restore</a>. The page is on Telegram’s own domain, so it’s a good address to remember.</p>
      <p>The posts say the page went live on December 7, but we couldn’t find that date in any official announcement. We also haven’t confirmed which questions the form asks. You’ll see them on the page itself.</p>
      <p>According to the post, you describe your situation step by step and send the request to Telegram. That description comes from a channel post, not from a Telegram announcement.</p>
      <p>You need the page when the usual routes have failed: someone else has logged in, the code doesn’t get you in, and you have no other device where the account is still open.</p>
      <Notice label={"Important"}>Type the address into your browser yourself and check that the domain is exactly telegram.org. Don’t open “account recovery” links sent to you in chats or by SMS. Scammers target people in exactly this situation.</Notice>
      <h2 id="qaysi-vaziyatda-qaysi-yoldan-borasiz">Which route fits your situation?</h2>
      <p>“I can’t log in” can mean several different problems, and each one has its own fix. Find your case first.</p>
      <CompareTable
        headers={["Situation", "What to do", "Source"]}
        rows={[
          ["The SMS code isn’t arriving", "Enter your number in international format (+998…), then contact @SmsTelegram on X", "Telegram FAQ"],
          ["You no longer have the linked number (SIM lost or blocked)", "Get the number back from your mobile carrier first", "Telegram FAQ: without the number you risk losing access"],
          ["You forgot your 2FA password", "Recover it through your recovery email. If the account is still open on a device, start the reset there", "Telegram FAQ, core.telegram.org"],
          ["Someone else has logged into your account", "If you have an open device, end the unknown sessions. If not, send a request via telegram.org/restore", "Channel post (not officially confirmed)"],
          ["You have a passkey set up", "Log in without an SMS code, using your device PIN, fingerprint or face scan", "Telegram FAQ"],
          ["The account was deleted or not used for 18 months", "It can’t be restored", "Telegram FAQ"],
        ]}
      />
      <p>There’s one catch with 2FA. Telegram’s API documentation says a 2FA password reset can only be started by a user who is already logged in (<a href={"https://core.telegram.org/method/account.resetPassword"} target="_blank" rel="noopener noreferrer">account.resetPassword</a>). So if your account is still open on a phone or computer, keep that device on and don’t log out. We haven’t confirmed how long the reset takes. The app shows you the waiting period.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="telegram-org-restore-orqali-murojaatni">How do you submit a request through telegram.org/restore?</h2>
      <p>The form’s structure hasn’t been officially confirmed, so these steps cover what to prepare before you start.</p>
      <Steps>
        <Step title={"Type the address yourself"}>enter telegram.org/restore in your browser. Don’t use links from search ads or chats.</Step>
        <Step title={"Have your number ready"}>write the number linked to the account in international format, with +998. The Telegram FAQ asks for this format at login.</Step>
        <Step title={"Describe what happened"}>say what happened, roughly when you lost access and which device you last used. Keep it short and stick to facts.</Step>
        <Step title={"Use your usual device"}>the post recommends filling in the form from the device and internet connection you normally use for the account. This isn’t officially confirmed, but it can’t hurt.</Step>
        <Step title={"Never share your code or password"}>if someone calls themselves a staff member and asks for your SMS code or 2FA password, that’s a warning sign.</Step>
        <Step title={"Wait for the reply"}>don’t send the same request over and over. We haven’t confirmed how long a reply takes.</Step>
      </Steps>
      <p>A request might read like this: “My account is linked to +998…. Yesterday evening I got a notification about a login from an unknown device, and then my session was closed. I last logged in from an Android phone. 2FA was not enabled.” That gives them everything they need and nothing they don’t.</p>
      <p>After you submit the request, don’t trust strangers offering help. They show up fast at times like this. If you post about your problem on social media, expect private messages promising to “recover it for you.”</p>
      <h2 id="sms-kod-kelmasa-rasmiy-yordam">Where is the official help if the SMS code doesn’t arrive?</h2>
      <p>The Telegram FAQ says there’s a special account that helps with login problems: @SmsTelegram on X. The FAQ calls it official. Details: <a href={"https://telegram.org/faq#smstelegram-login-help-on-x"} target="_blank" rel="noopener noreferrer">Telegram FAQ — login help</a>.</p>
      <p>The same section also warns that Telegram has no other support accounts on any social media platform. A page calling itself “Telegram Support” on Instagram, Facebook or anywhere else won’t help you.</p>
      <p>Before you write to them, check the basics:</p>
      <ul>
        <li>is your number entered in international format;</li>
        <li>is the SIM card working in your phone, and are other SMS messages coming through;</li>
        <li>is there an app or filter on your phone blocking SMS.</li>
      </ul>
      <p>Include only your number and a description of the problem. Don’t send your password, the code or a screenshot showing the code. Official support doesn’t need them.</p>
      <p>The reasons a code might not arrive, with steps for each, are in a separate article: <Link href="/blog/telegram-sms-kod-kelmayotganda">What to do when the SMS code doesn’t arrive</Link>.</p>
      <h2 id="pullik-ustuvor-yordam-va-gram">Is paid priority support with Gram payment real?</h2>
      <p>Some channel posts claim that Telegram is testing paid priority technical support, paid in Gram or TON.</p>
      <Notice label={"Important"}>We couldn’t find this claim in any official source. There’s no such announcement on telegram.org, core.telegram.org or ton.org.</Notice>
      <p>In practice, don’t send Gram, TON or Stars to anyone who promises to “restore your account fast.” The FAQ lists only a small number of official support accounts. A “priority support agent” who messages you first isn’t one of them.</p>
      <p>If a service like this does appear and you want to check that it’s real, look for an announcement on telegram.org. Money sent to a wallet address from a chat is very hard to get back.</p>
      <h2 id="kirish-yoqolganda-stars-va-sovgalar">What happens to your Stars and gifts if you lose access?</h2>
      <p>The <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars terms</a> say that if you delete your account or lose access to it for any reason, your remaining Stars balance is forfeit. If Telegram terminates the account, the balance is permanently forfeit and you get no compensation.</p>
      <p>So don’t put recovery off until tomorrow. Send your request the same day you notice the problem.</p>
      <p>We can’t make firm promises about gifts. We haven’t confirmed that collectible gifts moved to the blockchain stay safe when you lose access. If someone else controlled your account, check your gift list and Stars balance first when you get back in.</p>
      <p>Detailed scenarios for a lost phone, SIM change or theft, plus ways to keep a smaller balance, are covered separately: <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">What happens to your Stars balance if you lose your account</Link>.</p>
      <h2 id="tiklash-davrida-stars-premium-yoki">Can you buy Stars, Premium or gifts while recovery is in progress?</h2>
      <p>Don’t buy Stars or gifts for an account you haven’t recovered yet. Under the terms, a balance on an account you can’t access is forfeit. If an attacker still controls the account, they get whatever you buy.</p>
      <p>The order is simple: recover access first, then buy. If you want to send a gift to a friend, ask them directly whether their account is safe.</p>
      <p>Once you’re back in, you can buy in soums through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. The bot only needs a @username. It never asks for a password, an SMS code or access to your account. Anyone who asks for a code to complete a purchase is a scammer. Keep that in mind during recovery especially.</p>
      <ul>
        <li><b>Stars</b> — the minimum order is 50 Stars. One Star costs {som(STARS_PER_UNIT_UZS, "en")} by card transfer (UzCard/HUMO) or from your bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. Details: <Link href="/stars">/stars</Link>.</li>
        <li><b>Premium</b> — activated by username through Telegram’s gift mechanism. 3 months {som(premium(3), "en")}, 6 months {som(premium(6), "en")}, 12 months {som(premium(12), "en")}, the same with every payment method. Details: <Link href="/premium">/premium</Link>.</li>
        <li><b>Gifts</b> — regular and collectible gifts: <Link href="/gifts">/gifts</Link>.</li>
      </ul>
      <p>The bot won’t open a new Premium order for an account that already has an active Premium subscription. The new period isn’t added on top of the current one. Orders usually arrive within a few seconds. If you have questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="akkaunt-qaytgach-uni-qanday-mustahkamlaysiz">How do you secure your account once you’re back in?</h2>
      <p>Getting back in is only half the job. Use the next few minutes to close every way back in.</p>
      <Steps>
        <Step title={"End unknown sessions"}>under Devices (active sessions) in Settings, terminate every session that isn’t yours.</Step>
        <Step title={"Turn on 2FA"}>according to the FAQ, logging in will then require both an SMS code and a password. Don’t reuse that password anywhere else.</Step>
        <Step title={"Add a recovery email"}>it helps you get back in if you forget the password. Make sure the email account itself is well protected.</Step>
        <Step title={"Set up a passkey"}>you can log in with your device PIN, fingerprint or face scan even when no SMS arrives.</Step>
        <Step title={"Keep control of your number"}>always keep access to the linked number. If you switch SIMs, update the number in Telegram too.</Step>
        <Step title={"Check for changes"}>review your username, admin rights in your channels, your Stars balance and your gift list.</Step>
      </Steps>
      <p>Step-by-step 2FA setup: <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">Protecting your account from theft with 2FA</Link>. If friends got strange messages from you, read this: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">Messages are being sent from my account</Link>.</p>
      <h2 id="qachon-akkauntni-qaytarib-bolmaydi">When can an account not be recovered?</h2>
      <p>In some cases no form will help:</p>
      <ul>
        <li><b>The account was deleted</b> — according to the FAQ, all messages and contacts are permanently removed, and deletion can’t be undone.</li>
        <li><b>The account went unused for a long time</b> — an account that hasn’t been online for at least 18 months is deleted.</li>
        <li><b>The account was terminated</b> — there’s no compensation for the Stars balance.</li>
        <li><b>The number is gone and no backup was set up</b> — without a 2FA email, a passkey or an open device, you’re at high risk of losing access, as the FAQ warns.</li>
      </ul>
      <p>If this is your situation, ignore offers to “bring back a deleted account for a fee.” The official routes are listed above, and none of them ask for payment up front.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/method/account.resetPassword", label: "account.resetPassword" },
          { href: "https://telegram.org/tos/stars", label: "Terms of Service for Telegram Stars" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Is telegram.org/restore a real Telegram page or a fake?", answer: "The address is on Telegram’s own domain, telegram.org. The danger comes from lookalike domains, so type the address into your browser yourself and don’t follow links from chats." },
  { question: "Can I fill in the restore form from a different phone?", answer: "A channel post recommends using your usual device and internet connection, but this hasn’t been officially confirmed. Use your usual device if you can. If you can’t, follow the instructions on the page." },
  { question: "How do I contact Telegram support inside the app if the SMS code never arrives?", answer: "If you can’t log in, you can’t message anyone from inside Telegram either. For login problems, the FAQ points to @SmsTelegram on X. A “support agent” who contacts you first and asks for a code is a scammer." },
  { question: "Can I reach @SmsTelegram through Instagram or Telegram instead?", answer: "The FAQ names only the account on X as official. Telegram says plainly that it has no support accounts on other social networks, so similar pages on Instagram are fake." },
  { question: "I forgot my 2FA password and never set a recovery email. What now?", answer: "If the account is still open on another device, keep that device on, because only a logged-in user can start a password reset. If you have no such device, use the options the app offers and the telegram.org/restore page." },
  { question: "Should I pay in Gram if someone offers Telegram priority support?", answer: "No. No such service has been announced in official sources, and offers of “fast recovery” in chats are usually a way to take your money. Gram or TON sent to a wallet address is very hard to recover." },
  { question: "Will my Stars balance come back once the account is restored?", answer: "The Stars terms say the remaining balance is forfeit if you lose access. We haven’t confirmed whether the balance survives once access is restored, so check it as soon as you log in." },
  { question: "Will my collectible gifts survive if my account was hacked?", answer: "There’s no way to know in advance. We haven’t confirmed that gifts moved to the blockchain are safe either. Once you’re back in, check your gift list first." },
  { question: "Can I recover my account if my old SIM card is blocked?", answer: "First, try to get the number back from your mobile carrier, because the login code goes to that number. The Telegram FAQ warns plainly that without access to the linked number you risk losing the account." },
  { question: "My friend’s account was hacked. Can I gift them Premium?", answer: "Wait until they’ve recovered the account and turned on 2FA. Otherwise the attacker gets the gift. After that, you can gift Premium in soums via @StarsPaymee_bot using only their @username." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Xavfsizlik",
  type: "howto",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  keywords: ["telegram akkauntni tiklash","telegram.org/restore","telegram akkaunt buzildi nima qilish","telegramga kira olmayapman","telegram sms kod kelmayapti","smstelegram yordam","telegram 2fa parol unutdim","восстановить аккаунт телеграм","telegram restore страница","не приходит код телеграм","взломали телеграм что делать","потерял доступ к аккаунту telegram"],
  howToSteps: [
    { name: "Manzilni qo‘lda kiriting", text: "brauzerga telegram.org/restore deb yozing. Qidiruv reklamasidagi yoki chatdagi havoladan kirmang." },
    { name: "Raqamni tayyorlang", text: "akkaunt ulangan raqamni xalqaro formatda, +998 bilan yozing. Telegram FAQ kirishda aynan shu formatni talab qiladi." },
    { name: "Vaziyatni aniq yozing", text: "nima bo‘ldi, kirish taxminan qachon yo‘qoldi, oxirgi marta qaysi qurilmadan kirgansiz. Qisqa, faqat faktlardan iborat matn yozing." },
    { name: "Odatdagi qurilmadan foydalaning", text: "postda formani odatda akkauntga kiradigan qurilma va internet ulanishidan to‘ldirish tavsiya qilingan. Bu rasman tasdiqlanmagan, lekin zarari yo‘q." },
    { name: "Kod va parolni hech kimga bermang", text: "kimdir o‘zini xodim deb tanishtirib, SMS kod yoki 2FA parolini so‘rasa, bu xavf belgisi." },
    { name: "Javobni sabr bilan kuting", text: "bir xil murojaatni qayta-qayta yubormang. Javob qachon kelishi bu maqolada tasdiqlanmagan." },
  ],
  locales: {
    uz: {
      title: "Telegram akkauntni tiklash: telegram.org/restore, SMS yordami va Stars",
      excerpt: "Kirish yo‘qolsa, telegram.org/restore sahifasidan murojaat yuboriladi, SMS kod kelmasa esa X’dagi rasmiy @SmsTelegram’ga yoziladi. Maqolada vaziyatlar jadvali, 2FA va Stars hamda sovg‘alarni saqlash tartibi bor.",
      metaTitle: "Telegram akkauntni tiklash",
      metaDescription: "Kirish yo‘qolsa, telegram.org/restore sahifasidan murojaat yuboriladi, SMS kod kelmasa esa X’dagi rasmiy @SmsTelegram’ga yoziladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Как восстановить аккаунт Telegram: telegram.org/restore, SMS-код и Stars",
      excerpt: "Если доступ потерян, обращение отправляют через telegram.org/restore, а если не приходит SMS-код — пишут официальному @SmsTelegram в X. Внутри: таблица ситуаций, 2FA и как уберечь Stars и подарки.",
      metaTitle: "Как восстановить аккаунт Telegram",
      metaDescription: "Если доступ потерян, обращение отправляют через telegram.org/restore, а если не приходит SMS-код — пишут официальному @SmsTelegram в X.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How to Recover a Telegram Account: telegram.org/restore, SMS Help, Stars",
      excerpt: "How to choose the right recovery route: the restore page, the official @SmsTelegram help on X, and 2FA. Also covers what happens to your Stars and gifts, and how to secure the account once you’re back in.",
      metaTitle: "How to Recover a Telegram Account",
      metaDescription: "How to choose the right recovery route: the restore page, the official @SmsTelegram help on X, and 2FA.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
