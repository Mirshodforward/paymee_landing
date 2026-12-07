import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS, STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-ovozli-xabar-zaiflik-yangilash";

/**
 * Telegram ovozli xabar zaifligi: ovozli xabar telefonni buza oladimi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-07): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram foydalanuvchisi ovozli xabar orqali telefonini buzish mumkinligi haqidagi xabarni o'qib, bu rostmi, xavfli ovozli xabarni ochish mumkinmi va ilovani qanday yangilash kerakligini «telegram ovozli xabar zaiflik» kabi so'zlar bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-07):
 *   https://core.telegram.org/bug-bounty
 *   https://telegram.org/apps
 *   https://core.telegram.org/reproducible-builds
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
  return <p>Ovozli xabarni tinglash orqali telefonni buzish mumkinligi haqidagi xabar hozircha rasmiy manbalarda tasdiqlanmagan. telegram.org va core.telegram.org saytlarida FFmpeg zaifligi haqida e’lon topilmadi. Shunday bo‘lsa-da, Telegram’ni rasmiy do‘kondan eng so‘nggi versiyaga yangilang. Notanish akkauntdan kelgan kutilmagan ovozli xabarni esa yangilashdan keyin oching.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#ovozli-xabar-orqali-telefonni-buzish", label: "Ovozli xabar orqali telefonni buzish haqidagi xabar rostmi?" },
          { href: "#postda-nima-deyilgan-va-rasmiy", label: "Postda nima deyilgan va rasmiy manbalarda nima bor?" },
          { href: "#ffmpeg-nima-va-nega-media", label: "FFmpeg nima va nega media fayllar alohida e’tibor talab qiladi?" },
          { href: "#notanish-odamdan-kelgan-ovozli-xabarni", label: "Notanish odamdan kelgan ovozli xabarni ochsam bo‘ladimi?" },
          { href: "#telegramni-qanday-qilib-togri-yangilash", label: "Telegram’ni qanday qilib to‘g‘ri yangilash mumkin?" },
          { href: "#ornatgan-telegram-haqiqiy-ekanini-qanday", label: "O‘rnatgan Telegram haqiqiy ekanini qanday bilaman?" },
          { href: "#telegram-zaifliklarni-qanday-aniqlaydi-va", label: "Telegram zaifliklarni qanday aniqlaydi va tuzatadi?" },
          { href: "#shunga-oxshash-xavfsizlik-xabarlarini-qanday", label: "Shunga o‘xshash xavfsizlik xabarlarini qanday tekshirasiz?" },
          { href: "#shubhali-ovozli-xabarni-ochib-qoygan", label: "Shubhali ovozli xabarni ochib qo‘ygan bo‘lsam, nima qilaman?" },
          { href: "#stars-premium-yoki-sovga-olayotganda", label: "Stars, Premium yoki sovg‘a olayotganda qanday xavfsiz qolasiz?" },
        ]}
      />
      <h2 id="ovozli-xabar-orqali-telefonni-buzish">Ovozli xabar orqali telefonni buzish haqidagi xabar rostmi?</h2>
      <p>Telegram kanallarida bir post tarqaldi. Unda Telegram’ning barcha rasmiy ilovalarida FFmpeg kutubxonasi bilan bog‘liq jiddiy zaiflik tuzatilgani aytiladi. Gap RCE, ya’ni masofadan kod bajarish haqida. Postga ko‘ra, hujumchi maxsus tayyorlangan ovozli xabar yuborgan, foydalanuvchi uni ijro etsa, qurilmada istalgan kodni ishga tushira olgan.</p>
      <p>Biz bu da’voni rasmiy manbalardan qidirdik. Telegram saytida, core.telegram.org’da va bug bounty sahifasida bunday e’lon topilmadi. Zaiflik qaysi versiyada tuzatilgani, uning CVE raqami va sanasi ham ma’lum emas.</p>
      <p>Demak, bu da’vo <b>bu maqolada tasdiqlanmagan</b>. Lekin uni «yolg‘on» deb ham bo‘lmaydi: rasmiy tasdiq yo‘q, xolos.</p>
      <p>Telefoningiz «buzildi» deb o‘ylash uchun hozircha dalil yo‘q. Shu bilan birga, ilovani yangilashni kechiktirmang: yangi versiya o‘rnatish har qanday holatda foydali odat.</p>
      <h2 id="postda-nima-deyilgan-va-rasmiy">Postda nima deyilgan va rasmiy manbalarda nima bor?</h2>
      <p>Quyidagi jadvalda postdagi da’volar rasmiy sahifalar bilan solishtirilgan.</p>
      <CompareTable
        headers={["Da’vo", "Rasmiy tasdiq", "Siz uchun ma’nosi"]}
        rows={[
          ["Barcha rasmiy ilovalarda zaiflik tuzatilgan", "Rasmiy e’lon topilmadi", "Fakt sifatida qabul qilmang"],
          ["Maxsus ovozli xabar ijro etilsa, qurilmada kod ishga tushadi", "Rasmiy tavsif topilmadi", "Vahima qilmang, lekin ehtiyot bo‘ling"],
          ["Telegram’ni so‘nggi versiyaga yangilang", "Telegram’ning bu borada rasmiy tavsiyasi topilmadi", "Baribir yangilang — zarari yo‘q"],
          ["Rasmiy ilovalar: Android, iPhone va iPad, macOS, Windows/Mac/Linux, WebA va WebK", <span key="r3c1">Tasdiqlangan (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Har bir qurilmangizni alohida yangilang"],
          ["Telegram ilovalarining kodi ochiq", <span key="r4c1">Tasdiqlangan (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Kodni mustaqil tadqiqotchilar tekshira oladi"],
        ]}
      />
      <Notice label={"Muhim"}>Telegram’ning xatolar platformasidagi yozuvlar rasmiy xavfsizlik e’loni emas. U yerda biz ovozli xabar yoki FFmpeg bilan bog‘liq zaiflik topmadik. Video dekodlash haqidagi yozuvlar oddiy texnik xato bo‘lishi mumkin. Ularni zaiflik isboti deb olmang.</Notice>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="ffmpeg-nima-va-nega-media">FFmpeg nima va nega media fayllar alohida e’tibor talab qiladi?</h2>
      <p>Ilovalar ovoz va videoni ochish uchun tayyor kutubxonalardan foydalanadi. Postda FFmpeg shunday kutubxonalardan biri sifatida tilga olingan. U ochiq kodli bo‘lib, ko‘plab dasturlarda media fayllarni o‘qish uchun ishlatiladi.</p>
      <p>Media fayl ijro etilganda ilova uning ichidagi ma’lumotni o‘qib, tahlil qiladi. Shuning uchun xavfsizlik mutaxassislari media qayta ishlashga alohida e’tibor beradi: g‘ayrioddiy tuzilgan fayl dasturdagi xatoni ishga tushirishi mumkin. Bu umumiy tamoyil, Telegram’ga oid tasdiqlangan holat emas.</p>
      <p>Telegram ilovalarining kodi ochiq, shuning uchun tadqiqotchilar uni o‘zlari tekshira oladi (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">manba</a>). Bug bounty qoidalarida tashqi kutubxonalar masalasi alohida ko‘rilgan. Ochiq kodli dasturning eskirgan yoki nuqsonli deb xabar qilingan versiyalaridan kelib chiqqan, qayta takrorlab bo‘lmaydigan zaifliklar dasturga kirmaydi (<a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">manba</a>).</p>
      <p>Telegram FFmpeg’ning qaysi versiyasini ishlatishi yoki u zaif bo‘lgani bu maqolada tasdiqlanmagan. Biz bu haqda taxmin qilmaymiz.</p>
      <h2 id="notanish-odamdan-kelgan-ovozli-xabarni">Notanish odamdan kelgan ovozli xabarni ochsam bo‘ladimi?</h2>
      <p>Oddiy ehtiyot choralari yetarli:</p>
      <ul>
        <li><b>Avval yangilang.</b> Notanish akkauntdan kelgan kutilmagan ovozli yoki video xabarni ilova yangilanmaguncha ochmagan ma’qul.</li>
        <li><b>Keyin tinglang.</b> Yangilangandan keyin, kerak bo‘lsa, xabarni ochavering.</li>
        <li><b>Kim yozishini cheklang.</b> Maxfiylik sozlamalarida sizga kim yozishi va kim ovozli xabar yuborishi mumkinligini ko‘rib chiqing. Ba’zi cheklovlar akkaunt turiga bog‘liq bo‘lishi mumkin — ilovangizda tekshiring.</li>
        <li><b>Media avtomatik yuklanishini ko‘rib chiqing.</b> Sozlamalarda notanish chatlardagi media fayllar o‘zi yuklanmasligini tanlash mumkin. Bu himoya kafolati emas, lekin nima ochilishini o‘zingiz nazorat qilasiz.</li>
        <li><b>Qo‘shimcha so‘rovlarga ishonmang.</b> Ovozli xabar bilan birga havola, fayl yoki «tinglash uchun ushbu ilovani o‘rnating» degan so‘rov kelsa, hech narsa bosmang.</li>
        <li><b>Tanishdan g‘alati xabar kelsa,</b> uning akkaunti o‘g‘irlangan bo‘lishi mumkin. Telefon qilib yoki boshqa yo‘l bilan so‘rang. Bu holat haqida batafsil: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">nomimdan xabar yuborilyapti — nima qilish kerak</Link>.</li>
      </ul>
      <p>Misol: kechqurun notanish akkauntdan «Shu ovozni eshiting, siz haqingizda» degan matn va 10 soniyalik ovozli xabar keldi. To‘g‘ri tartib — avval ilovani yangilash, keyin yuboruvchi profilini ko‘rish. Profil bo‘sh, umumiy guruh yo‘q bo‘lsa, xabarni ochmasdan bloklash ham to‘liq normal qaror.</p>
      <h2 id="telegramni-qanday-qilib-togri-yangilash">Telegram’ni qanday qilib to‘g‘ri yangilash mumkin?</h2>
      <p>Har bir qurilmani alohida yangilash kerak: telefondagi yangi versiya kompyuterdagisini yangilamaydi.</p>
      <Steps>
        <Step title={"Qurilmangizni aniqlang"}>Android, iPhone/iPad, macOS, Windows/Mac/Linux yoki brauzerdagi WebA va WebK. Barcha rasmiy ilovalar <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a> sahifasida.</Step>
        <Step title={"Android"}>Google Play’da Telegram sahifasini oching va yangilash tugmasini bosing. Yoki ilovani telegram.org’dagi rasmiy havoladan oling.</Step>
        <Step title={"iPhone va iPad"}>App Store’da profilingizni bosing, yangilanishlar ro‘yxatidan Telegram’ni toping va yangilang.</Step>
        <Step title={"Kompyuter"}>Telegram Desktop sozlamalarida versiya va yangilanish bandini tekshiring. Yangilanish ko‘rinmasa, ilovani rasmiy sahifadan qayta yuklab oling.</Step>
        <Step title={"Web"}>WebA va WebK brauzerda ishlaydi: sahifani qayta yuklang va brauzerning o‘zi ham yangilanganini tekshiring.</Step>
        <Step title={"Tekshiring"}>sozlamalarda ko‘rsatilgan versiya raqamini do‘kondagi oxirgi versiya bilan solishtiring.</Step>
      </Steps>
      <p>Har safar qo‘lda yangilamaslik uchun Google Play va App Store sozlamalarida avtoyangilashni yoqib qo‘ying.</p>
      <Notice label={"Muhim"}>Tuzatish aynan qaysi versiyada chiqqani rasman tasdiqlanmagan. Shuning uchun «yetarli versiya»ni taxmin qilmang — eng so‘nggisini o‘rnating.</Notice>
      <h2 id="ornatgan-telegram-haqiqiy-ekanini-qanday">O‘rnatgan Telegram haqiqiy ekanini qanday bilaman?</h2>
      <p>Telegram’ni faqat uchta joydan oling: App Store, Google Play va Telegram’ning o‘z sayti. Rasmiy ro‘yxat <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a> sahifasida.</p>
      <p>Telegram ilovalari takrorlanadigan yig‘ishni (reproducible builds) qo‘llab-quvvatlaydi. Bu do‘kondagi ilova ochiq kodning aynan o‘zidan yig‘ilganini tekshirish imkonini beradi. Buni qanday bajarish <a href={"https://core.telegram.org/reproducible-builds"} target="_blank" rel="noopener noreferrer">rasmiy sahifada</a> yozilgan. Oddiy foydalanuvchiga bu shart emas, lekin bunday tekshiruv borligi ilovaga ishonchni oshiradi.</p>
      <p>Eng katta xavf zaiflikning o‘zida emas, uning atrofidagi shov-shuvda bo‘lishi mumkin. Chat yoki kanalda «yangilangan Telegram», «zaiflik tuzatilgan versiya» degan APK fayl tarqalsa, uni o‘rnatmang. Firibgarlar aynan shunday mavzulardan soxta ilova tarqatish uchun foydalanishi mumkin.</p>
      <p>«Premium ochilgan» yoki «qo‘shimcha funksiyali» norasmiy ilovalarga ham shu qoida tegishli. Ular akkauntingizga to‘liq kirish huquqini oladi.</p>
      <h2 id="telegram-zaifliklarni-qanday-aniqlaydi-va">Telegram zaifliklarni qanday aniqlaydi va tuzatadi?</h2>
      <p>Telegram dasturchilar va xavfsizlik tadqiqotchilarini xizmatlari, kodi va protokolini tekshirishga taklif qiladi. Tadqiqotchilar topgan muammolarini Telegram’ga yuborishi mumkin. Bu <a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">bug bounty dasturi</a> sahifasida yozilgan.</p>
      <p>Mukofotlar ham shu yerda ko‘rsatilgan:</p>
      <ul>
        <li>ilova darajasidagi o‘zgarishlar uchun odatda 100 dan 10 000 dollargacha;</li>
        <li>protokol darajasidagi muammolar uchun 100 000 dollargacha yoki undan ko‘p.</li>
      </ul>
      <p>Foydalanuvchi uchun amaliy ma’nosi: tuzatishlar yangi versiyalar orqali keladi. Avtoyangilash yoqilgan bo‘lsa, ko‘pincha qo‘shimcha ish talab qilinmaydi.</p>
      <p>Xavfsizlik e’lonlarini telegram.org va core.telegram.org’dan qidiring. Kanal posti — faqat «tekshirib ko‘rish kerak» degan ishora.</p>
      <h2 id="shunga-oxshash-xavfsizlik-xabarlarini-qanday">Shunga o‘xshash xavfsizlik xabarlarini qanday tekshirasiz?</h2>
      <p>Bunday postlar vaqti-vaqti bilan takrorlanadi: bugun ovozli xabar, ertaga stiker yoki video. Har safar bir xil savollarni bering:</p>
      <ul>
        <li><b>Manba bormi?</b> Post telegram.org yoki core.telegram.org sahifasiga havola beradimi? Havola bo‘lmasa yoki boshqa saytga olib borsa, da’vo tasdiqlanmagan.</li>
        <li><b>Aniq detallar bormi?</b> Versiya raqami, sana, CVE kabi tekshirib bo‘ladigan ma’lumot yo‘q bo‘lsa, ehtiyot bo‘ling.</li>
        <li><b>Post sizdan nima so‘rayapti?</b> «Ilovani yangilang» — zararsiz maslahat. «Mana bu faylni o‘rnating», «botga kodingizni yuboring» — aldov belgisi.</li>
        <li><b>Shoshiltiryaptimi?</b> «1 soat ichida qilmasangiz, akkaunt yo‘qoladi» degan bosim ko‘pincha firibgarlikka xos.</li>
      </ul>
      <p>Firibgarlar qo‘llaydigan boshqa usullar haqida: <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">«bepul Stars» afsonalari va balansni himoyalash</Link>.</p>
      <h2 id="shubhali-ovozli-xabarni-ochib-qoygan">Shubhali ovozli xabarni ochib qo‘ygan bo‘lsam, nima qilaman?</h2>
      <p>Ovozli xabarni tinglashning o‘zi qurilmani buzgani tasdiqlanmagan. Quyidagi qadamlar umumiy gigiyena — ular har qanday shubhali holatda foydali.</p>
      <Steps>
        <Step title={"Ilovani yangilang"}>rasmiy do‘kon yoki telegram.org orqali.</Step>
        <Step title={"Faol seanslarni tekshiring"}>sozlamalardagi qurilmalar bo‘limida tanimagan seanslarni yakunlang.</Step>
        <Step title={"Ikki bosqichli parolni yoqing yoki almashtiring"}>qanday qilish <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA bo‘yicha qo‘llanmada</Link> bor.</Step>
        <Step title={"Stars balansi va sovg‘alarni ko‘ring"}>tranzaksiyalar tarixida siz qilmagan sarf bormi, tekshiring. Akkauntga xavf tug‘ilsa balans bilan nima bo‘lishi haqida: <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">akkaunt yo‘qolsa Stars balansi</Link>.</Step>
        <Step title={"Qurilmani tekshiring"}>tanimagan ilova yoki g‘alati ruxsatlar bo‘lsa, ularni o‘chiring va telefonning xavfsizlik vositalari bilan tekshiring.</Step>
        <Step title={"Yuboruvchini bloklang va shikoyat qiling"}>Telegram ichidagi shikoyat funksiyasi orqali.</Step>
      </Steps>
      <p>Agar akkauntingizdan siz yozmagan xabarlar ketayotgan bo‘lsa, bu boshqa masala: avval seanslarni yoping va parolni almashtiring.</p>
      <h2 id="stars-premium-yoki-sovga-olayotganda">Stars, Premium yoki sovg‘a olayotganda qanday xavfsiz qolasiz?</h2>
      <p>Xavfsizlik haqidagi vahimali xabarlar ko‘pincha firibgarlikka ulanadi: «akkauntingizni tekshiring», «kodni yuboring» kabi so‘rovlar keladi. Shunga o‘xshash holat <Link href="/blog/telegram-stiker-xatosi-stars-akkaunt-himoyasi">stiker xatosi haqidagi maqolada</Link> ko‘rib chiqilgan.</p>
      <p>Asosiy qoida: hech bir xizmatga parol, SMS kod yoki ikki bosqichli parolni bermang.</p>
      <Notice label={"Muhim"}>StarsPaymee boti <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> faqat @username so‘raydi. Parol, SMS kod yoki akkauntga kirish kerak emas. Premium Telegram’ning sovg‘a mexanizmi bilan ulanadi.</Notice>
      <p>To‘lov so‘mda: Click, Payme, Uzum, Paynet, UzCard/HUMO kartaga o‘tkazma yoki bot balansi. Xalqaro karta, kripto hamyon yoki VPN kerak emas. Buyurtma odatda bir necha soniyada avtomatik yetkaziladi.</p>
      <CompareTable
        headers={["Xizmat", "Narx"]}
        rows={[
          ["1 ta Stars — karta o‘tkazmasi yoki bot balansidan", `${som(STARS_PER_UNIT_UZS, "uz")}`],
          ["1 ta Stars — Click, Payme, Uzum yoki Paynet orqali", `${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}`],
          ["Premium 3 oy", `${som(premium(3), "uz")}`],
          ["Premium 6 oy", `${som(premium(6), "uz")}`],
          ["Premium 12 oy", `${som(premium(12), "uz")}`],
        ]}
      />
      <p>Eng kam Stars buyurtmasi — 50 dona. Batafsil: <Link href="/stars">Stars</Link>, <Link href="/premium">Premium</Link> va <Link href="/gifts">sovg‘alar</Link> sahifalari.</p>
      <p>Savol tug‘ilsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing. StarsPaymee mustaqil xizmat, Telegram bilan hamkorlik da’vo qilinmaydi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/bug-bounty", label: "Telegram Bug Bounty Program" },
          { href: "https://telegram.org/apps", label: "Telegram Applications" },
          { href: "https://core.telegram.org/reproducible-builds", label: "Reproducible Builds for iOS and Android" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Telegram’da ovozli xabarni tinglashning o‘zi telefonni buzishi mumkinmi?", answer: "Bunday holat rasmiy manbalarda tasdiqlanmagan: Telegram saytlarida ovozli xabar orqali kod bajarish haqida e’lon yo‘q. Baribir ilovani yangilab turish va notanish xabarlarga ehtiyot bo‘lish foydali." },
  { question: "FFmpeg zaifligi Telegram’ning qaysi versiyasida tuzatilgan?", answer: "Bu ma’lum emas: versiya raqami, CVE va sana rasmiy manbalarda topilmadi. Ma’lum bir versiyani nishonga olmang, do‘kondagi eng so‘nggisini o‘rnating." },
  { question: "Telegram bu zaiflik haqida rasmiy e’lon berganmi?", answer: "telegram.org, core.telegram.org va bug bounty sahifasida bunday e’lon topilmadi. Shuning uchun postni tasdiqlangan yangilik deb qabul qilmang." },
  { question: "Telegram Web (WebA, WebK) foydalanuvchilari ham yangilashi kerakmi?", answer: "Web versiyalar brauzerda ishlaydi, shuning uchun sahifani qayta yuklab, brauzerni ham yangi versiyada saqlang. Telefon va kompyuterdagi ilovalarni esa alohida yangilang." },
  { question: "Chatda kelgan «yangilangan Telegram» APK faylini o‘rnatsam bo‘ladimi?", answer: "Yo‘q. Ilovani faqat App Store, Google Play yoki telegram.org’dan oling. Chatda tarqalgan fayl soxta ilova bo‘lishi va akkauntingizni o‘g‘irlashi mumkin." },
  { question: "Telegram versiyamni qayerdan ko‘raman?", answer: "Versiya raqami odatda Telegram sozlamalarida ko‘rsatiladi. Uni App Store yoki Google Play’dagi oxirgi versiya bilan solishtiring." },
  { question: "Avtoyangilashni qanday yoqaman, shunda har safar qo‘lda yangilamayman?", answer: "Android’da Google Play sozlamalarida, iPhone’da App Store sozlamalarida ilovalarni avtomatik yangilash bandini yoqing. Kompyuterda Telegram Desktop sozlamalaridagi yangilanish bandini tekshirib turing." },
  { question: "Notanish odamlar menga ovozli xabar yubora olmasligi uchun nima qilsam bo‘ladi?", answer: "Maxfiylik va xavfsizlik sozlamalarida kim yozishi va kim ovozli xabar yuborishi mumkinligini cheklang. Ba’zi bandlar akkaunt turiga bog‘liq bo‘lishi mumkin, ilovangizda nima borligini ko‘ring." },
  { question: "Zaiflik sababli Stars balansim yoki sovg‘alarim yo‘qolishi mumkinmi?", answer: "Bunday holat tasdiqlanmagan. Balans va sovg‘alar uchun asosiy xavf — akkaunt o‘g‘irlanishi, shuning uchun ikki bosqichli parolni yoqing va faol seanslarni tekshirib turing." },
  { question: "Telegram’dagi xavfsizlik xatosini topsam, qayerga xabar beraman?", answer: "core.telegram.org’dagi bug bounty sahifasida muammoni yuborish tartibi va mukofot shartlari yozilgan. Ilova darajasidagi topilmalar uchun odatda 100 dan 10 000 dollargacha mukofot ko‘rsatilgan." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Сообщения о том, что телефон можно взломать через прослушивание голосового, официальные источники пока не подтверждают. На telegram.org и core.telegram.org нет объявления об уязвимости в FFmpeg. Тем не менее обновите Telegram до последней версии из официального магазина. А неожиданное голосовое от незнакомого аккаунта лучше открывать уже после обновления.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#ovozli-xabar-orqali-telefonni-buzish", label: "Правда ли, что телефон можно взломать через голосовое сообщение?" },
          { href: "#postda-nima-deyilgan-va-rasmiy", label: "Что сказано в посте и что есть в официальных источниках?" },
          { href: "#ffmpeg-nima-va-nega-media", label: "Что такое FFmpeg и почему к медиафайлам особое внимание?" },
          { href: "#notanish-odamdan-kelgan-ovozli-xabarni", label: "Можно ли открыть голосовое от незнакомца?" },
          { href: "#telegramni-qanday-qilib-togri-yangilash", label: "Как правильно обновить Telegram?" },
          { href: "#ornatgan-telegram-haqiqiy-ekanini-qanday", label: "Как убедиться, что установленный Telegram настоящий?" },
          { href: "#telegram-zaifliklarni-qanday-aniqlaydi-va", label: "Как Telegram находит и исправляет уязвимости?" },
          { href: "#shunga-oxshash-xavfsizlik-xabarlarini-qanday", label: "Как проверять похожие новости о безопасности?" },
          { href: "#shubhali-ovozli-xabarni-ochib-qoygan", label: "Что делать, если я уже открыл подозрительное голосовое?" },
          { href: "#stars-premium-yoki-sovga-olayotganda", label: "Как не рисковать при покупке Stars, Premium или подарков?" },
        ]}
      />
      <h2 id="ovozli-xabar-orqali-telefonni-buzish">Правда ли, что телефон можно взломать через голосовое сообщение?</h2>
      <p>В Telegram-каналах разошёлся пост. В нём говорится, что во всех официальных приложениях Telegram исправили серьёзную уязвимость, связанную с библиотекой FFmpeg. Речь об RCE, то есть об удалённом выполнении кода. По словам автора поста, злоумышленник присылал специально подготовленное голосовое сообщение. Если пользователь его воспроизводил, на устройстве можно было запустить любой код.</p>
      <p>Мы проверили это утверждение по официальным источникам. Ни на сайте Telegram, ни на core.telegram.org, ни на странице bug bounty такого объявления нет. Неизвестно и то, в какой версии исправили уязвимость, какой у неё номер CVE и когда это произошло.</p>
      <p>Поэтому <b>в этой статье утверждение считается неподтверждённым</b>. Но и ложью его назвать нельзя: просто официального подтверждения нет.</p>
      <p>Пока нет оснований считать, что ваш телефон «взломан». При этом не откладывайте обновление приложения: ставить новую версию полезно в любом случае.</p>
      <h2 id="postda-nima-deyilgan-va-rasmiy">Что сказано в посте и что есть в официальных источниках?</h2>
      <p>В таблице утверждения из поста сравниваются с официальными страницами.</p>
      <CompareTable
        headers={["Утверждение", "Официальное подтверждение", "Что это значит для вас"]}
        rows={[
          ["Уязвимость исправлена во всех официальных приложениях", "Официального объявления нет", "Не принимайте это как факт"],
          ["При воспроизведении особого голосового на устройстве запускается код", "Официального описания нет", "Не паникуйте, но будьте осторожны"],
          ["Обновите Telegram до последней версии", "Официальной рекомендации Telegram на этот счёт нет", "Всё равно обновите — вреда не будет"],
          ["Официальные приложения: Android, iPhone и iPad, macOS, Windows/Mac/Linux, WebA и WebK", <span key="r3c1">Подтверждено (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Обновите каждое своё устройство отдельно"],
          ["Код приложений Telegram открыт", <span key="r4c1">Подтверждено (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Код могут проверять независимые исследователи"],
        ]}
      />
      <Notice label={"Важно"}>Записи на платформе, где Telegram собирает сообщения об ошибках, — это не официальные объявления о безопасности. Уязвимостей, связанных с голосовыми сообщениями или FFmpeg, мы там не нашли. Записи о декодировании видео могут оказаться обычными техническими ошибками. Не считайте их доказательством уязвимости.</Notice>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="ffmpeg-nima-va-nega-media">Что такое FFmpeg и почему к медиафайлам особое внимание?</h2>
      <p>Чтобы открывать звук и видео, приложения используют готовые библиотеки. В посте как раз упоминается одна из них — FFmpeg. Это библиотека с открытым кодом, многие программы читают с её помощью медиафайлы.</p>
      <p>При воспроизведении медиафайла приложение читает и разбирает его содержимое. Поэтому специалисты по безопасности уделяют обработке медиа отдельное внимание: файл необычной структуры может задеть ошибку в программе. Это общий принцип, а не подтверждённый случай с Telegram.</p>
      <p>Код приложений Telegram открыт, поэтому исследователи могут проверять его сами (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">источник</a>). Сторонним библиотекам в правилах bug bounty отведён отдельный пункт. Невоспроизводимые уязвимости, которые происходят из устаревших версий открытого ПО или версий, где уже сообщалось о дефектах, в программу не входят (<a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">источник</a>).</p>
      <p>Какую версию FFmpeg использует Telegram и была ли она уязвима, в этой статье не подтверждено. Гадать на эту тему мы не будем.</p>
      <h2 id="notanish-odamdan-kelgan-ovozli-xabarni">Можно ли открыть голосовое от незнакомца?</h2>
      <p>Хватит обычных мер предосторожности:</p>
      <ul>
        <li><b>Сначала обновитесь.</b> Неожиданное голосовое или видеосообщение от незнакомого аккаунта лучше не открывать, пока не обновите приложение.</li>
        <li><b>Потом слушайте.</b> После обновления голосовое можно открыть, если оно вам нужно.</li>
        <li><b>Ограничьте, кто может писать.</b> В настройках конфиденциальности посмотрите, кто может вам писать и присылать голосовые. Некоторые ограничения могут зависеть от типа аккаунта — проверьте в своём приложении.</li>
        <li><b>Настройте автозагрузку медиа.</b> В настройках можно запретить автоматически загружать медиафайлы из незнакомых чатов. Гарантии защиты это не даёт, зато вы сами решаете, что откроется.</li>
        <li><b>Не ведитесь на дополнительные просьбы.</b> Если вместе с голосовым пришли ссылка, файл или просьба «установите это приложение, чтобы прослушать», ничего не нажимайте.</li>
        <li><b>Если странное сообщение пришло от знакомого,</b> его аккаунт могли угнать. Позвоните ему или спросите другим способом. Подробнее об этой ситуации: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">от моего имени отправляются сообщения — что делать</Link>.</li>
      </ul>
      <p>Пример: вечером с незнакомого аккаунта приходит текст «Послушай, это про тебя» и голосовое на 10 секунд. Правильный порядок такой: сначала обновить приложение, потом посмотреть профиль отправителя. Если профиль пустой, а общих групп нет, заблокировать отправителя, не открывая сообщение, — вполне нормальное решение.</p>
      <h2 id="telegramni-qanday-qilib-togri-yangilash">Как правильно обновить Telegram?</h2>
      <p>Каждое устройство обновляется отдельно: новая версия на телефоне не обновит приложение на компьютере.</p>
      <Steps>
        <Step title={"Определите устройство"}>Android, iPhone/iPad, macOS, Windows/Mac/Linux или WebA и WebK в браузере. Все официальные приложения собраны на странице <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>.</Step>
        <Step title={"Android"}>откройте страницу Telegram в Google Play и нажмите «Обновить». Или скачайте приложение по официальной ссылке с telegram.org.</Step>
        <Step title={"iPhone и iPad"}>в App Store нажмите на свой профиль, найдите Telegram в списке обновлений и обновите его.</Step>
        <Step title={"Компьютер"}>в настройках Telegram Desktop проверьте версию и пункт обновлений. Если обновление не появляется, скачайте приложение заново с официальной страницы.</Step>
        <Step title={"Web"}>WebA и WebK работают в браузере: перезагрузите страницу и проверьте, обновлён ли сам браузер.</Step>
        <Step title={"Проверьте"}>сравните номер версии в настройках с последней версией в магазине.</Step>
      </Steps>
      <p>Чтобы не обновлять вручную каждый раз, включите автообновление в настройках Google Play и App Store.</p>
      <Notice label={"Важно"}>В какой именно версии вышло исправление, официально не подтверждено. Поэтому не гадайте, какой версии «достаточно», — ставьте самую свежую.</Notice>
      <h2 id="ornatgan-telegram-haqiqiy-ekanini-qanday">Как убедиться, что установленный Telegram настоящий?</h2>
      <p>Скачивайте Telegram только из трёх мест: App Store, Google Play и официального сайта Telegram. Официальный список — на странице <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>.</p>
      <p>Приложения Telegram поддерживают воспроизводимые сборки (reproducible builds). Так можно проверить, что приложение в магазине собрано ровно из того же открытого кода. Как это сделать, описано на <a href={"https://core.telegram.org/reproducible-builds"} target="_blank" rel="noopener noreferrer">официальной странице</a>. Обычному пользователю делать это не обязательно, но сама возможность такой проверки добавляет приложению доверия.</p>
      <p>Главная опасность может быть не в самой уязвимости, а в шумихе вокруг неё. Если в чате или канале распространяется APK-файл «обновлённого Telegram» или «версии с исправленной уязвимостью», не устанавливайте его. Мошенники вполне могут использовать такие темы, чтобы распространять поддельные приложения.</p>
      <p>То же правило касается неофициальных приложений «с разблокированным Premium» или «с дополнительными функциями». Они получают полный доступ к вашему аккаунту.</p>
      <h2 id="telegram-zaifliklarni-qanday-aniqlaydi-va">Как Telegram находит и исправляет уязвимости?</h2>
      <p>Telegram приглашает разработчиков и исследователей безопасности проверять свои сервисы, код и протокол. Найденные проблемы исследователи могут отправлять в Telegram. Это описано на странице <a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">программы bug bounty</a>.</p>
      <p>Там же указаны вознаграждения:</p>
      <ul>
        <li>за изменения на уровне приложения — обычно от 100 до 10 000 долларов;</li>
        <li>за проблемы на уровне протокола — до 100 000 долларов или больше.</li>
      </ul>
      <p>Что это значит на практике для пользователя: исправления приходят с новыми версиями. Если автообновление включено, чаще всего делать ничего дополнительно не нужно.</p>
      <p>Объявления о безопасности ищите на telegram.org и core.telegram.org. Пост в канале — лишь повод проверить информацию.</p>
      <h2 id="shunga-oxshash-xavfsizlik-xabarlarini-qanday">Как проверять похожие новости о безопасности?</h2>
      <p>Такие посты появляются регулярно: сегодня голосовое, завтра стикер или видео. Каждый раз задавайте одни и те же вопросы:</p>
      <ul>
        <li><b>Есть ли источник?</b> Даёт ли пост ссылку на telegram.org или core.telegram.org? Если ссылки нет или она ведёт на другой сайт, утверждение не подтверждено.</li>
        <li><b>Есть ли конкретика?</b> Если нет проверяемых данных — номера версии, даты, CVE, — будьте осторожны.</li>
        <li><b>Чего пост хочет от вас?</b> «Обновите приложение» — безобидный совет. «Установите вот этот файл», «отправьте боту код» — признак обмана.</li>
        <li><b>Вас торопят?</b> Давление в духе «не сделаете в течение часа — потеряете аккаунт» обычно выдаёт мошенников.</li>
      </ul>
      <p>О других приёмах мошенников: <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">мифы о «бесплатных Stars» и защита баланса</Link>.</p>
      <h2 id="shubhali-ovozli-xabarni-ochib-qoygan">Что делать, если я уже открыл подозрительное голосовое?</h2>
      <p>Что само прослушивание голосового взламывает устройство, не подтверждено. Шаги ниже — обычная цифровая гигиена, они полезны в любой подозрительной ситуации.</p>
      <Steps>
        <Step title={"Обновите приложение"}>через официальный магазин или telegram.org.</Step>
        <Step title={"Проверьте активные сеансы"}>в разделе устройств в настройках завершите сеансы, которые вы не узнаёте.</Step>
        <Step title={"Включите или смените облачный пароль"}>как это сделать, описано в <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">инструкции по двухэтапной аутентификации</Link>.</Step>
        <Step title={"Проверьте баланс Stars и подарки"}>посмотрите в истории транзакций, нет ли трат, которых вы не делали. Что происходит с балансом, если аккаунт под угрозой: <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">что будет с балансом Stars, если потерять аккаунт</Link>.</Step>
        <Step title={"Проверьте устройство"}>если увидите незнакомые приложения или странные разрешения, удалите их и проверьте телефон встроенными средствами безопасности.</Step>
        <Step title={"Заблокируйте отправителя и пожалуйтесь"}>через функцию жалобы внутри Telegram.</Step>
      </Steps>
      <p>Если с вашего аккаунта уходят сообщения, которых вы не писали, это уже другая ситуация: сначала закройте сеансы и смените пароль.</p>
      <h2 id="stars-premium-yoki-sovga-olayotganda">Как не рисковать при покупке Stars, Premium или подарков?</h2>
      <p>Тревожные новости о безопасности часто ведут к мошенничеству: приходят просьбы «проверить аккаунт», «прислать код». Похожий случай разобран в <Link href="/blog/telegram-stiker-xatosi-stars-akkaunt-himoyasi">статье об ошибке со стикерами</Link>.</p>
      <p>Главное правило: не сообщайте никакому сервису пароль, код из SMS или облачный пароль.</p>
      <Notice label={"Важно"}>Бот StarsPaymee <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> запрашивает только @username. Пароль, код из SMS или вход в аккаунт не нужны. Premium подключается через механизм подарков Telegram.</Notice>
      <p>Оплата в сумах: Click, Payme, Uzum, Paynet, перевод на карту UzCard/HUMO или баланс бота. Зарубежная карта, криптокошелёк или VPN не нужны. Заказ обычно доставляется автоматически за несколько секунд.</p>
      <CompareTable
        headers={["Услуга", "Цена"]}
        rows={[
          ["1 Stars — переводом на карту или с баланса бота", `${som(STARS_PER_UNIT_UZS, "ru")}`],
          ["1 Stars — через Click, Payme, Uzum или Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}`],
          ["Premium на 3 месяца", `${som(premium(3), "ru")}`],
          ["Premium на 6 месяцев", `${som(premium(6), "ru")}`],
          ["Premium на 12 месяцев", `${som(premium(12), "ru")}`],
        ]}
      />
      <p>Минимальный заказ Stars — 50 штук. Подробнее — на страницах <Link href="/stars">Stars</Link>, <Link href="/premium">Premium</Link> и <Link href="/gifts">подарков</Link>.</p>
      <p>Если остались вопросы, пишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. StarsPaymee — независимый сервис и не заявляет о партнёрстве с Telegram.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/bug-bounty", label: "Telegram Bug Bounty Program" },
          { href: "https://telegram.org/apps", label: "Telegram Applications" },
          { href: "https://core.telegram.org/reproducible-builds", label: "Reproducible Builds for iOS and Android" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Может ли простое прослушивание голосового в Telegram взломать телефон?", answer: "Официальные источники такого не подтверждают: на сайтах Telegram нет объявлений о выполнении кода через голосовые сообщения. Тем не менее обновлять приложение и осторожно относиться к сообщениям от незнакомцев полезно." },
  { question: "В какой версии Telegram исправили уязвимость FFmpeg?", answer: "Это неизвестно: ни номера версии, ни CVE, ни даты в официальных источниках нет. Не ориентируйтесь на конкретную версию — ставьте самую свежую из магазина." },
  { question: "Telegram официально сообщал об этой уязвимости?", answer: "На telegram.org, core.telegram.org и странице bug bounty такого объявления нет. Поэтому не считайте пост подтверждённой новостью." },
  { question: "Нужно ли что-то обновлять тем, кто пользуется Telegram Web (WebA, WebK)?", answer: "Веб-версии работают в браузере, поэтому перезагрузите страницу и следите, чтобы браузер был обновлён. Приложения на телефоне и компьютере обновляются отдельно." },
  { question: "Можно ли установить APK «обновлённого Telegram», который прислали в чат?", answer: "Нет. Устанавливайте приложение только из App Store, Google Play или с telegram.org. Файл из чата может оказаться поддельным приложением, которое угонит ваш аккаунт." },
  { question: "Где посмотреть, какая у меня версия Telegram?", answer: "Номер версии обычно указан в настройках Telegram. Сверьте его с последней версией в App Store или Google Play." },
  { question: "Как включить автообновление, чтобы не обновлять Telegram вручную?", answer: "На Android включите автообновление приложений в настройках Google Play, на iPhone — в настройках App Store. На компьютере время от времени заглядывайте в пункт обновлений в настройках Telegram Desktop." },
  { question: "Как сделать, чтобы незнакомцы не могли присылать мне голосовые?", answer: "В настройках конфиденциальности ограничьте, кто может вам писать и отправлять голосовые сообщения. Часть пунктов может зависеть от типа аккаунта, поэтому посмотрите, что доступно в вашем приложении." },
  { question: "Могу ли я потерять баланс Stars или подарки из-за этой уязвимости?", answer: "Это не подтверждено. Главная угроза для баланса и подарков — угон аккаунта, поэтому включите облачный пароль и регулярно проверяйте активные сеансы." },
  { question: "Куда сообщить, если я нашёл уязвимость в Telegram?", answer: "Порядок отправки и условия вознаграждения описаны на странице bug bounty на core.telegram.org. За находки на уровне приложения там указаны выплаты обычно от 100 до 10 000 долларов." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Official sources have not confirmed the claim that playing a voice message can hack your phone. We found no announcement about an FFmpeg vulnerability on telegram.org or core.telegram.org. Even so, update Telegram to the latest version from an official store. If an unknown account sends you a voice message out of nowhere, open it only after you update.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#ovozli-xabar-orqali-telefonni-buzish", label: "Is it true that a voice message can hack your phone?" },
          { href: "#postda-nima-deyilgan-va-rasmiy", label: "What does the post claim, and what do official sources say?" },
          { href: "#ffmpeg-nima-va-nega-media", label: "What is FFmpeg, and why do media files need extra attention?" },
          { href: "#notanish-odamdan-kelgan-ovozli-xabarni", label: "Should I open a voice message from a stranger?" },
          { href: "#telegramni-qanday-qilib-togri-yangilash", label: "How do I update Telegram properly?" },
          { href: "#ornatgan-telegram-haqiqiy-ekanini-qanday", label: "How do I know the Telegram app I installed is genuine?" },
          { href: "#telegram-zaifliklarni-qanday-aniqlaydi-va", label: "How does Telegram find and fix vulnerabilities?" },
          { href: "#shunga-oxshash-xavfsizlik-xabarlarini-qanday", label: "How do you check security news like this?" },
          { href: "#shubhali-ovozli-xabarni-ochib-qoygan", label: "What should I do if I already opened a suspicious voice message?" },
          { href: "#stars-premium-yoki-sovga-olayotganda", label: "How do you stay safe when buying Stars, Premium or gifts?" },
        ]}
      />
      <h2 id="ovozli-xabar-orqali-telefonni-buzish">Is it true that a voice message can hack your phone?</h2>
      <p>A post has been circulating on Telegram channels. It says Telegram fixed a serious vulnerability linked to the FFmpeg library in all its official apps. The flaw it describes is an RCE, or remote code execution. According to the post, an attacker could send a specially crafted voice message, and if the recipient played it, the attacker could run any code they wanted on the device.</p>
      <p>We looked for this claim in official sources. We found no such announcement on the Telegram website, on core.telegram.org or on the bug bounty page. We also couldn’t find which version contains the fix, a CVE number or a date.</p>
      <p>So the claim is <b>not confirmed in this article</b>. That doesn’t make it “fake” either. There just isn’t any official confirmation.</p>
      <p>For now, there’s no evidence that your phone has been “hacked.” Still, update the app soon. Installing new versions is a good habit no matter what.</p>
      <h2 id="postda-nima-deyilgan-va-rasmiy">What does the post claim, and what do official sources say?</h2>
      <p>The table below compares the post’s claims with official pages.</p>
      <CompareTable
        headers={["Claim", "Official confirmation", "What it means for you"]}
        rows={[
          ["The vulnerability has been fixed in all official apps", "No official announcement found", "Don’t treat it as fact"],
          ["Playing a crafted voice message runs code on the device", "No official description found", "Don’t panic, but stay careful"],
          ["Update Telegram to the latest version", "No official Telegram recommendation on this found", "Update anyway, it can’t hurt"],
          ["Official apps: Android, iPhone and iPad, macOS, Windows/Mac/Linux, WebA and WebK", <span key="r3c1">Confirmed (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Update each of your devices separately"],
          ["Telegram apps are open source", <span key="r4c1">Confirmed (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>)</span>, "Independent researchers can review the code"],
        ]}
      />
      <Notice label={"Important"}>Entries on Telegram’s bug tracking platform are not official security announcements. We found nothing there about a vulnerability involving voice messages or FFmpeg. Entries about video decoding may just be ordinary technical bugs, so don’t read them as proof of a vulnerability.</Notice>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="ffmpeg-nima-va-nega-media">What is FFmpeg, and why do media files need extra attention?</h2>
      <p>Apps rely on ready-made libraries to open audio and video. The post names FFmpeg as one of these libraries. It’s open source, and lots of programs use it to read media files.</p>
      <p>When you play a media file, the app reads and parses the data inside it. That’s why security experts pay close attention to media processing: an unusually structured file can trigger a bug in a program. This is a general principle, not a confirmed case involving Telegram.</p>
      <p>Telegram apps are open source, so researchers can check the code themselves (<a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">source</a>). The bug bounty rules have a separate note on third-party libraries. They exclude non-reproducible vulnerabilities that come from outdated or reportedly flawed versions of open-source software (<a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">source</a>).</p>
      <p>This article does not confirm which FFmpeg version Telegram uses or whether it was vulnerable. We won’t guess about that.</p>
      <h2 id="notanish-odamdan-kelgan-ovozli-xabarni">Should I open a voice message from a stranger?</h2>
      <p>Basic precautions are enough:</p>
      <ul>
        <li><b>Update first.</b> If an unknown account sends you a voice or video message out of nowhere, it’s best to leave it unopened until your app is updated.</li>
        <li><b>Then listen.</b> Once you’ve updated, go ahead and open the message if you need to.</li>
        <li><b>Limit who can message you.</b> In your privacy settings, check who can message you and who can send you voice messages. Some restrictions may depend on your account type, so check what your app offers.</li>
        <li><b>Check media auto-download.</b> In settings you can stop media in chats with strangers from downloading automatically. This won’t guarantee protection, but you decide what gets opened.</li>
        <li><b>Ignore follow-up requests.</b> If a voice message comes with a link, a file or a request like “install this app to listen,” don’t tap anything.</li>
        <li><b>If a friend sends something strange,</b> their account may have been stolen. Call them or ask in some other way. More on this: <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">messages are being sent from my account. What should I do?</Link></li>
      </ul>
      <p>Example: one evening an unknown account sends you “Listen to this, it’s about you” along with a 10-second voice message. Update the app first, then look at the sender’s profile. If the profile is empty and you have no groups in common, blocking without opening the message is a perfectly normal choice.</p>
      <h2 id="telegramni-qanday-qilib-togri-yangilash">How do I update Telegram properly?</h2>
      <p>Each device needs its own update. Updating Telegram on your phone doesn’t update it on your computer.</p>
      <Steps>
        <Step title={"Identify your device"}>Android, iPhone/iPad, macOS, Windows/Mac/Linux, or WebA and WebK in a browser. All official apps are listed on <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>.</Step>
        <Step title={"Android"}>open Telegram’s page in Google Play and tap the update button. You can also get the app from the official link on telegram.org.</Step>
        <Step title={"iPhone and iPad"}>in the App Store, tap your profile, find Telegram in the list of updates and update it.</Step>
        <Step title={"Computer"}>in Telegram Desktop settings, check the version and the update option. If no update appears, download the app again from the official page.</Step>
        <Step title={"Web"}>WebA and WebK run in your browser. Reload the page and make sure the browser itself is up to date.</Step>
        <Step title={"Verify"}>compare the version number in settings with the latest version in the store.</Step>
      </Steps>
      <p>Turn on auto-updates in Google Play and App Store settings so you don’t have to update by hand every time.</p>
      <Notice label={"Important"}>There’s no official confirmation of which version contains the fix. So don’t try to guess which version is “new enough.” Install the latest one.</Notice>
      <h2 id="ornatgan-telegram-haqiqiy-ekanini-qanday">How do I know the Telegram app I installed is genuine?</h2>
      <p>Only get Telegram from three places: the App Store, Google Play and Telegram’s own website. The official list is on <a href={"https://telegram.org/apps"} target="_blank" rel="noopener noreferrer">telegram.org/apps</a>.</p>
      <p>Telegram apps support reproducible builds. This lets you check that the app in the store was built from exactly the same open source code. The <a href={"https://core.telegram.org/reproducible-builds"} target="_blank" rel="noopener noreferrer">official page</a> explains how to do it. Regular users don’t need to, but the fact that such a check exists is a good reason to trust the app.</p>
      <p>The biggest risk may not be the vulnerability at all, but the buzz around it. If an APK labeled “updated Telegram” or “patched version” is going around in a chat or channel, don’t install it. Scammers can use topics like this to spread fake apps.</p>
      <p>The same rule applies to unofficial apps that promise “Premium unlocked” or “extra features.” They get full access to your account.</p>
      <h2 id="telegram-zaifliklarni-qanday-aniqlaydi-va">How does Telegram find and fix vulnerabilities?</h2>
      <p>Telegram invites developers and security researchers to audit its services, code and protocol. Researchers can submit any issues they find to Telegram. This is described on the <a href={"https://core.telegram.org/bug-bounty"} target="_blank" rel="noopener noreferrer">bug bounty program</a> page.</p>
      <p>The same page lists the rewards:</p>
      <ul>
        <li>app-level changes typically earn from $100 to $10 000;</li>
        <li>protocol-level issues may earn up to $100 000 or more.</li>
      </ul>
      <p>What this means for you: fixes arrive through new versions. With auto-updates on, you usually don’t have to do anything extra.</p>
      <p>Look for security announcements on telegram.org and core.telegram.org. A channel post is only a hint that something needs checking.</p>
      <h2 id="shunga-oxshash-xavfsizlik-xabarlarini-qanday">How do you check security news like this?</h2>
      <p>Posts like this come up again and again: today it’s voice messages, tomorrow stickers or video. Ask the same questions every time:</p>
      <ul>
        <li><b>Is there a source?</b> Does the post link to telegram.org or core.telegram.org? If there’s no link, or it points to another site, the claim is unconfirmed.</li>
        <li><b>Are there specific details?</b> If there’s nothing you can verify, like a version number, a date or a CVE, be careful.</li>
        <li><b>What does the post want from you?</b> “Update the app” is harmless advice. “Install this file” or “send your code to this bot” are signs of a scam.</li>
        <li><b>Is it rushing you?</b> Pressure like “do this within an hour or you’ll lose your account” is often a sign of a scam.</li>
      </ul>
      <p>More tricks scammers use: <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">“free Stars” myths and how to protect your balance</Link>.</p>
      <h2 id="shubhali-ovozli-xabarni-ochib-qoygan">What should I do if I already opened a suspicious voice message?</h2>
      <p>There’s no confirmation that simply listening to a voice message compromises a device. The steps below are general good practice, useful in any suspicious situation.</p>
      <Steps>
        <Step title={"Update the app"}>through an official store or telegram.org.</Step>
        <Step title={"Check active sessions"}>in the devices section of settings, end any sessions you don’t recognize.</Step>
        <Step title={"Turn on or change two-step verification"}>see how in the <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">2FA guide</Link>.</Step>
        <Step title={"Check your Stars balance and gifts"}>look through the transaction history for any spending you didn’t make. For what happens to your balance if your account is at risk, see <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">what happens to your Stars balance if you lose your account</Link>.</Step>
        <Step title={"Check your device"}>if you see apps you don’t recognize or odd permissions, remove them and scan the phone with its security tools.</Step>
        <Step title={"Block and report the sender"}>using Telegram’s built-in report option.</Step>
      </Steps>
      <p>If messages you didn’t write are going out from your account, that’s a different problem. First end the sessions and change your password.</p>
      <h2 id="stars-premium-yoki-sovga-olayotganda">How do you stay safe when buying Stars, Premium or gifts?</h2>
      <p>Alarming security news often turns into a scam, with requests like “verify your account” or “send us the code.” Our <Link href="/blog/telegram-stiker-xatosi-stars-akkaunt-himoyasi">article on the sticker bug</Link> looks at a similar case.</p>
      <p>The main rule: never give your password, SMS code or two-step verification password to any service.</p>
      <Notice label={"Important"}>The StarsPaymee bot <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> only asks for your @username. It never needs your password, an SMS code or access to your account. Premium is activated through Telegram’s gift mechanism.</Notice>
      <p>You pay in so‘m with Click, Payme, Uzum, Paynet, a transfer to an UzCard/HUMO card or your bot balance. You don’t need an international card, a crypto wallet or a VPN. Orders are usually delivered automatically within a few seconds.</p>
      <CompareTable
        headers={["Service", "Price"]}
        rows={[
          ["1 Star — card transfer or bot balance", `${som(STARS_PER_UNIT_UZS, "en")}`],
          ["1 Star — via Click, Payme, Uzum or Paynet", `${som(STARS_PER_UNIT_GATEWAY_UZS, "en")}`],
          ["Premium 3 months", `${som(premium(3), "en")}`],
          ["Premium 6 months", `${som(premium(6), "en")}`],
          ["Premium 12 months", `${som(premium(12), "en")}`],
        ]}
      />
      <p>The minimum Stars order is 50. Details: the <Link href="/stars">Stars</Link>, <Link href="/premium">Premium</Link> and <Link href="/gifts">gifts</Link> pages.</p>
      <p>Questions? Message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. StarsPaymee is an independent service and doesn’t claim any partnership with Telegram.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/bug-bounty", label: "Telegram Bug Bounty Program" },
          { href: "https://telegram.org/apps", label: "Telegram Applications" },
          { href: "https://core.telegram.org/reproducible-builds", label: "Reproducible Builds for iOS and Android" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can just listening to a voice message on Telegram hack my phone?", answer: "Official sources haven’t confirmed this, and Telegram’s websites have no announcement about voice messages being used to run code. It still makes sense to keep the app updated and be careful with messages from strangers." },
  { question: "Which Telegram version fixed the FFmpeg vulnerability?", answer: "Nobody knows. We found no version number, CVE or date in official sources. Don’t aim for a particular version, just install the newest one in the store." },
  { question: "Has Telegram made an official announcement about this vulnerability?", answer: "We found no such announcement on telegram.org, core.telegram.org or the bug bounty page. So don’t treat the post as confirmed news." },
  { question: "Do Telegram Web (WebA, WebK) users need to update too?", answer: "The web versions run in your browser, so reload the page and keep your browser up to date. The apps on your phone and computer need their own updates." },
  { question: "Can I install an “updated Telegram” APK someone shared in a chat?", answer: "No. Only get the app from the App Store, Google Play or telegram.org. A file passed around in a chat could be a fake app that steals your account." },
  { question: "Where can I see my Telegram version?", answer: "You can usually find the version number in Telegram’s settings. Compare it with the latest version in the App Store or Google Play." },
  { question: "How do I turn on auto-updates so I don’t have to update manually every time?", answer: "On Android, turn on automatic app updates in Google Play settings. On iPhone, do the same in App Store settings. On a computer, keep an eye on the update option in Telegram Desktop settings." },
  { question: "How can I stop strangers from sending me voice messages?", answer: "In Privacy and Security settings, limit who can message you and who can send you voice messages. Some options may depend on your account type, so see what your app has." },
  { question: "Could this vulnerability make me lose my Stars balance or gifts?", answer: "Nothing like that has been confirmed. The main risk to your balance and gifts is account theft, so turn on two-step verification and check your active sessions now and then." },
  { question: "Where do I report a security bug I find in Telegram?", answer: "The bug bounty page on core.telegram.org explains how to submit an issue and what the reward terms are. App-level findings typically earn between $100 and $10 000." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Xavfsizlik",
  type: "howto",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  keywords: ["telegram ovozli xabar zaiflik","telegram ovozli xabar xavfli","telegram ffmpeg zaiflik","telegramni yangilash","telegram yangi versiya o'rnatish","ovozli xabar orqali telefon buzish","telegram xavfsizlik yangilanishi","уязвимость telegram голосовое сообщение","telegram ffmpeg уязвимость","как обновить телеграм","взлом через голосовое сообщение telegram"],
  howToSteps: [
    { name: "Qurilmangizni aniqlang", text: "Android, iPhone/iPad, macOS, Windows/Mac/Linux yoki brauzerdagi WebA va WebK. Barcha rasmiy ilovalar telegram.org/apps sahifasida." },
    { name: "Android", text: "Google Play’da Telegram sahifasini oching va yangilash tugmasini bosing. Yoki ilovani telegram.org’dagi rasmiy havoladan oling." },
    { name: "iPhone va iPad", text: "App Store’da profilingizni bosing, yangilanishlar ro‘yxatidan Telegram’ni toping va yangilang." },
    { name: "Kompyuter", text: "Telegram Desktop sozlamalarida versiya va yangilanish bandini tekshiring. Yangilanish ko‘rinmasa, ilovani rasmiy sahifadan qayta yuklab oling." },
    { name: "Web", text: "WebA va WebK brauzerda ishlaydi: sahifani qayta yuklang va brauzerning o‘zi ham yangilanganini tekshiring." },
    { name: "Tekshiring", text: "sozlamalarda ko‘rsatilgan versiya raqamini do‘kondagi oxirgi versiya bilan solishtiring." },
  ],
  locales: {
    uz: {
      title: "Telegram ovozli xabar zaifligi: ovozli xabar telefonni buza oladimi?",
      excerpt: "Ovozli xabar orqali telefon buzilishi haqidagi da’vo rasmiy manbalarda tasdiqlanmagan, lekin Telegram’ni yangilash baribir foydali. Maqolada post tekshiruvi, yangilash va akkauntni tekshirish qadamlari bor.",
      metaTitle: "Telegram ovozli xabar zaifligi",
      metaDescription: "Ovozli xabar orqali telefon buzilishi haqidagi da’vo rasmiy manbalarda tasdiqlanmagan, lekin Telegram’ni yangilash baribir foydali.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Уязвимость голосовых в Telegram: может ли голосовое взломать телефон?",
      excerpt: "Официальные источники не подтверждают, что голосовое сообщение может взломать телефон, но обновить Telegram всё равно стоит. В статье — разбор поста, обновление приложения и проверка аккаунта.",
      metaTitle: "Уязвимость голосовых в Telegram",
      metaDescription: "Официальные источники не подтверждают, что голосовое сообщение может взломать телефон, но обновить Telegram всё равно стоит.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Telegram voice message vulnerability: can a voice message hack your phone?",
      excerpt: "Official sources haven’t confirmed that a voice message can hack a phone, but updating Telegram is still worth it. This article checks the post’s claims and covers update steps and account checks.",
      metaTitle: "Telegram voice message vulnerability",
      metaDescription: "Official sources haven’t confirmed that a voice message can hack a phone, but updating Telegram is still worth it.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
