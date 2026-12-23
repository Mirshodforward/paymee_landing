import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { PREMIUM_PLANS, STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "telegram-stars-maxfiylik-kim-nimani-koradi";

/**
 * Telegram Stars maxfiyligi: to‘lasangiz bot, kanal va do‘st nimani ko‘radi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-01): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Stars ishlatadigan O'zbekistondagi Telegram foydalanuvchisi «Stars bilan to'lasam bot nimani biladi», «star reaksiya qilsam ismim chiqadimi», «sovg'ani anonim yuborsa bo'ladimi» deb qidiradi. U botga to'lashda, reaksiya qo'yishda, obunada va sovg'a yuborishda kim nimani ko'rishini va buni qanday yashirishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-01):
 *   https://telegram.org/faq
 *   https://telegram.org/blog/new-saved-messages-and-9-more
 *   https://core.telegram.org/api/privacy
 *   https://telegram.org/faq_premium
 *   https://telegram.org/blog/star-messages-gateway-2-0-and-more
 *   https://telegram.org/tour/stories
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
  return <p>Stars bilan to‘lov anonim emas. To‘lovni olgan bot yoki kanal sizni Telegram akkauntingiz orqali taniydi, reaksiya va sovg‘alar esa boshqa odamlarga ham ko‘rinishi mumkin. Stars balansidan to‘laganda karta ma’lumotini botga kiritmaysiz. Ismni yashirish imkoni bor-yo‘qligini har safar yuborish oynasida tekshiring: ilova yangilanganda bu sozlamalar o‘zgarishi mumkin.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#stars-ishlatganda-malumotingiz-kimga-boradi", label: "Stars ishlatganda ma’lumotingiz kimga boradi: qisqacha xarita" },
          { href: "#botga-yoki-mini-ilovaga-stars", label: "Botga yoki mini ilovaga Stars bilan to‘lasam, bot nimani biladi?" },
          { href: "#kanal-postiga-star-reaksiya-qoysam", label: "Kanal postiga star reaksiya qo‘ysam, ismim boshqalarga chiqadimi?" },
          { href: "#pullik-post-yoki-kanal-obunasini", label: "Pullik post yoki kanal obunasini Stars bilan olsam, kanal egasi meni ko‘radimi?" },
          { href: "#sovgani-anonim-yuborsa-boladimi-va", label: "Sovg‘ani anonim yuborsa bo‘ladimi va profildagi sovg‘alarni kim ko‘radi?" },
          { href: "#stars-tolab-birovga-xabar-yozsam", label: "Stars to‘lab birovga xabar yozsam, u nimani ko‘radi?" },
          { href: "#stars-tarixim-va-balansimni-boshqalar", label: "Stars tarixim va balansimni boshqalar ko‘ra oladimi?" },
          { href: "#ishlangan-starsni-yechsam-nima-ochiq", label: "Ishlangan Stars’ni yechsam, nima ochiq bo‘lib qoladi?" },
          { href: "#starspaymee-orqali-stars-yoki-premium", label: "StarsPaymee orqali Stars yoki Premium olsam, qanday ma’lumot beraman?" },
          { href: "#stars-ishlatganda-maxfiylikni-qanday-oshirsa", label: "Stars ishlatganda maxfiylikni qanday oshirsa bo‘ladi: 5 qadam" },
        ]}
      />
      <h2 id="stars-ishlatganda-malumotingiz-kimga-boradi">Stars ishlatganda ma’lumotingiz kimga boradi: qisqacha xarita</h2>
      <p>Bir kunda Stars’ni bir necha joyda ishlatish mumkin: botdan xizmat olasiz, kanal postiga yulduz qo‘yasiz, do‘stingizga sovg‘a yuborasiz. Har bir holatda ma’lumotingiz boshqa tomonga boradi. Rasmiy manbada aniq ko‘rsatilmagan kataklarda taxmin yozilmagan, bu ochiq belgilab qo‘yilgan.</p>
      <CompareTable
        headers={["Holat", "Kim ko‘rishi mumkin", "Yashirsa bo‘ladimi", "Qayerdan tekshirasiz"]}
        rows={[
          ["Botga yoki mini ilovaga to‘lov", "Bot egasi: to‘lov qaysi akkauntdan kelgani", "To‘lov akkauntingizdan ketadi, ortiqcha ma’lumot bermaslik mumkin", "To‘lov oynasi"],
          ["Kanal postiga star reaksiya", "Kanal egasi, ehtimol post o‘quvchilari ham", "Rasmiy manbada aniq ko‘rsatilmagan", "Star yuborish oynasi"],
          ["Pullik media yoki kanal obunasi", "Kanal egasi", "Rasmiy manbada aniq ko‘rsatilmagan", "Kanal sahifasi, Stars shartlari"],
          ["Sovg‘a va profildagi sovg‘alar", "Oluvchi, profil ochiq bo‘lsa boshqalar ham", "Ilovada tekshiring", "Sovg‘a yuborish oynasi, profil"],
          ["Stars bilan pullik xabar", "Oluvchi: kim yozgani", "Yo‘q, xabar o‘z akkauntingizdan ketadi", "Chat oynasi"],
          ["Stars tarixi va balans", "Siz", "Boshqalarga ko‘rinishi rasmiy manbada aniq ko‘rsatilmagan", "Ilovadagi Stars bo‘limi"],
          ["Ishlangan Stars’ni yechish", "Hamyon manzilini bilgan odam", "Manzilni ochiq joyda e’lon qilmaslik mumkin", "Blokcheyn eksplorer"],
        ]}
      />
      <h2 id="botga-yoki-mini-ilovaga-stars">Botga yoki mini ilovaga Stars bilan to‘lasam, bot nimani biladi?</h2>
      <p>Bot bilan chat ochganingizda u sizni Telegram akkaunti sifatida ko‘radi. Stars bilan to‘laganingizda bot to‘lov aynan shu akkauntdan kelganini biladi, aks holda xizmatni kimga berishni bilmagan bo‘lardi. Bot qaysi texnik maydonlarni olishini bu yerda sanab o‘tirmaymiz. Dasturchilar uchun <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Telegram Stars to‘lovlari hujjati</a> bor, aniq tafsilotni o‘sha yerdan ko‘ring.</p>
      <p>Karta masalasi oddiy. Stars balansidan to‘laganda karta raqamini botga kiritmaysiz, summa ilova ichidagi Stars hisobingizdan yechiladi. Karta faqat Stars’ni sotib olgan joyingizda ishlatiladi. Masalan, Stars’ni so‘mda Click orqali olgan bo‘lsangiz, karta ma’lumoti o‘sha xaridda ishlatilgan. Keyin boshqa botga to‘laganingizda uni qayta kiritmaysiz.</p>
      <p>Bot alohida so‘raydigan ma’lumotlar boshqa masala: telefon raqami, yetkazish manzili, ism-familiya, e-mail. Ularni o‘zingiz yozasiz yoki ulashasiz. Har safar o‘zingizdan so‘rang: bu ma’lumot xizmatga rostdan kerakmi? Stiker to‘plami yoki sun’iy intellekt javobi uchun uy manzili kerak emas.</p>
      <p>Bot parol, SMS kod yoki kirish kodini so‘rasa, to‘xtang. Bunday so‘rovning to‘lovga aloqasi yo‘q, bu akkauntingizni egallashga urinish belgisi. Notanish botga to‘lashdan oldin nimalarni ko‘rish kerakligi <Link href="/blog/botga-stars-bilan-tolashdan-oldin-tekshiruv">to‘lovdan oldingi tekshiruv ro‘yxatida</Link> jamlangan.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="kanal-postiga-star-reaksiya-qoysam">Kanal postiga star reaksiya qo‘ysam, ismim boshqalarga chiqadimi?</h2>
      <p>Star reaksiya oddiy emoji reaksiyadan farq qiladi: u pullik, yulduzlar balansingizdan yechiladi. Shuning uchun kim qancha yuborgani alohida hisobga olinishi mumkin.</p>
      <p>Eng faol yuboruvchilar ro‘yxati qanday ko‘rinishi va ismni yashirib yuborish hozir qanday ishlashi rasmiy manbada aniq ko‘rsatilmagan. Ishonchli tekshiruv uchun ikki joyga qarang: <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blogidagi</a> star reaksiyalar haqidagi e’lon va ilovadagi star yuborish oynasining o‘zi.</p>
      <p>Amalda bunday qiling. Yulduz yuborish oynasini ochganingizda ism ko‘rinishini boshqaradigan belgi yoki almashtirgich bor-yo‘qligiga qarang. Ishonchingiz komil bo‘lmasa, avval kam miqdorda yuboring va post ostida nima chiqqanini kuzating. Star reaksiyalarning o‘zi qanday ishlashi <Link href="/blog/telegram-star-reaksiyalari">alohida maqolada</Link> tushuntirilgan.</p>
      <Notice label={"Muhim"}>Ismni ko‘rsatish yoki yashirish sozlamasi ilova versiyasiga qarab o‘zgarishi mumkin. Bir marta tekshirib qo‘yish yetmaydi, har safar yuborish oynasiga qarang.</Notice>
      <h2 id="pullik-post-yoki-kanal-obunasini">Pullik post yoki kanal obunasini Stars bilan olsam, kanal egasi meni ko‘radimi?</h2>
      <p>Pullik media ochganingizda yoki kanalga Stars bilan obuna bo‘lganingizda to‘lov o‘z akkauntingizdan ketadi. Kanal egasi to‘lovchilarni ism bilan ko‘radimi yoki faqat ularning sonini ko‘radimi, rasmiy manbada aniq ko‘rsatilmagan. Shuning uchun bunday to‘lovni anonim deb hisoblamang.</p>
      <p>Yana bir jihat: obuna sizga yopiq kanalga kirish huquqini beradi, ya’ni o‘sha kanal a’zosiga aylanasiz. A’zolar ro‘yxatini kim ko‘ra olishi bo‘yicha rasmiy iqtibos yo‘q, shuning uchun bu yerda aniq bir gap aytilmaydi.</p>
      <p>Ismingiz va rasmingiz kimga ko‘rinishi siz uchun muhim bo‘lsa:</p>
      <ul>
        <li>obunadan oldin profil nomingiz va rasmingiz begona odamga nima aytishini o‘ylab ko‘ring;</li>
        <li>bot yoki kanal va’dalarini <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars foydalanish shartlari</a> bilan solishtiring;</li>
        <li>obuna qachon yangilanishini va uni qanday to‘xtatishni oldindan bilib oling.</li>
      </ul>
      <p>Pullik kanallar qanday ishlashi va obunani qanday boshqarish <Link href="/blog/telegram-pullik-kanal-stars-obuna">Stars obunali kanallar haqidagi maqolada</Link> yozilgan.</p>
      <h2 id="sovgani-anonim-yuborsa-boladimi-va">Sovg‘ani anonim yuborsa bo‘ladimi va profildagi sovg‘alarni kim ko‘radi?</h2>
      <p>Bu savolda ikki xil masala aralashib ketadi:</p>
      <ul>
        <li>oluvchi sovg‘a kimdan kelganini biladimi;</li>
        <li>oluvchi profilidagi sovg‘ani boshqa odamlar ko‘radimi.</li>
      </ul>
      <p>Ikkalasi bo‘yicha ham biz tekshirgan rasmiy manbalarda aniq iqtibos topilmadi. Telegram kanallarida tarqalgan xabarlarda sovg‘alar maxfiyligi yaqinda o‘zgargani aytilmoqda, lekin o‘zgarishning mazmuni tasdiqlanmagan. Hozirgi holatni <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blogidan</a> va ilovaning o‘zidan tekshiring.</p>
      <p>Yuborishdan oldin oynada uch narsaga qarang:</p>
      <ul>
        <li><b>Ism ko‘rinishi</b> — ismingiz oluvchiga va uning profilini ochganlarga chiqadimi, yashirish belgisi bormi.</li>
        <li><b>Qo‘shilgan matn</b> — tabrik so‘zlari sovg‘a bilan birga ko‘rinishi mumkin, shuning uchun u yerga shaxsiy gap yozmang.</li>
        <li><b>Profildagi joyi</b> — oluvchi sovg‘ani profilida ko‘rsatsa, uni kim ko‘rishi oluvchining sozlamalariga bog‘liq bo‘lishi mumkin.</li>
      </ul>
      <p>Atamaga ham e’tibor bering. «Yashirilgan sovg‘a» deganda ko‘pincha Telegram do‘kondan olib tashlagan, endi sotilmaydigan sovg‘a tushuniladi. Uning maxfiylikka aloqasi yo‘q. Bunday sovg‘alar haqida <Link href="/blog/yashirilgan-telegram-sovgani-sotib-olish">alohida maqola</Link> bor.</p>
      <p>Sovg‘ani <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali so‘mda yuborsangiz, oluvchi yuboruvchini qanday ko‘rishini buyurtmadan oldin botda tekshiring yoki <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’dan so‘rang. Sovg‘a turlari <Link href="/gifts">Sovg‘alar</Link> sahifasida.</p>
      <h2 id="stars-tolab-birovga-xabar-yozsam">Stars to‘lab birovga xabar yozsam, u nimani ko‘radi?</h2>
      <p>Ba’zi foydalanuvchilar va guruhlar xabar uchun Stars oladi. Bu sozlama yoqilgan bo‘lsa, yozmoqchi bo‘lgan har kim belgilangan miqdorda Stars to‘lashi kerak (<a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">texnik hujjat</a>). Shaxsiy akkauntda buni faqat Premium egasi yoqa oladi (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>), guruhda esa ega ruxsatlar bo‘limidagi «Charge Stars for Messages» bandini yoqadi.</p>
      <p>To‘lovchi uchun asosiy gap: xabar o‘z akkauntingizdan yuboriladi, ya’ni oluvchi kim yozganini ko‘radi. Pullik xabar anonim yozish usuli emas, u notanish odamning e’tiborini to‘lov evaziga olish yo‘li.</p>
      <p>Misol: blogerga hamkorlik taklifi bilan yozmoqchisiz, u esa xabar uchun Stars oladi. To‘lagan bo‘lsangiz ham, xabaringiz odatdagi profilingiz nomidan boradi, ismingiz va rasmingiz unga ko‘rinadi. Shuning uchun bunday xabardan oldin profil nomi va rasmingiz ishga mosmi, qarab chiqing.</p>
      <p>Yana ikki holatni bilib qo‘ying. Oluvchi Stars’ni bir bosishda darhol qaytarishi mumkin. Ba’zi odamlar yoki tanlangan guruh a’zolari esa Stars to‘lamasdan yoza olishi mumkin (<a href={"https://telegram.org/blog/star-messages-gateway-2-0-and-more"} target="_blank" rel="noopener noreferrer">Telegram blogidagi e’lon</a>). Xabar narxining eng kam va eng ko‘p chegarasi hamda oluvchiga tushadigan ulush bu yerda yozilmagan: ular rasmiy manbada aniq ko‘rsatilmagan yoki manbalar bir-biriga mos kelmaydi.</p>
      <h2 id="stars-tarixim-va-balansimni-boshqalar">Stars tarixim va balansimni boshqalar ko‘ra oladimi?</h2>
      <p>Stars balansi va tranzaksiyalar tarixi akkauntingizning Stars bo‘limida turadi. Ular boshqa foydalanuvchilarga yopiq ekani haqida rasmiy iqtibos olinmagan, shuning uchun qat’iy javob bermaymiz. Texnik tafsilotlar <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">Stars API hujjatida</a>.</p>
      <p>Balans boshqalarga ko‘rinmasa ham, qilgan amallaringiz boshqa tomonda qisman ko‘rinadi:</p>
      <ul>
        <li>star reaksiya — kanal egasida, ehtimol post ostida ham;</li>
        <li>sovg‘a — oluvchida va uning profilida;</li>
        <li>obuna — kanal egasida;</li>
        <li>pullik xabar — oluvchining chatida.</li>
      </ul>
      <p>Premium nishoni ham yashirin emas: u barcha Premium obunachilarning ismi yonida ko‘rinadi (<a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Premium FAQ</a>). Demak Premium’ni sovg‘a sifatida olgan bo‘lsangiz ham, obunangiz borligini boshqalar ko‘radi.</p>
      <p>Balans va tarixni qayerdan ochish <Link href="/blog/telegram-stars-balansini-tekshirish">Stars balansini tekshirish</Link> maqolasida ko‘rsatilgan. Tarixda o‘zingiz qilmagan to‘lovni ko‘rsangiz, darhol akkaunt xavfsizligini tekshiring.</p>
      <h2 id="ishlangan-starsni-yechsam-nima-ochiq">Ishlangan Stars’ni yechsam, nima ochiq bo‘lib qoladi?</h2>
      <p>Bu bo‘lim kanal va bot egalari uchun. Ishlangan Stars <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a> orqali yechiladi va shu bosqichda qiymat Telegram ichidan kripto hamyonga o‘tadi.</p>
      <p>Farqi shunda: Stars tarixi akkauntingiz ichida turadi, ochiq blokcheyndagi o‘tkazmalarni esa odatda eksplorerda manzil bo‘yicha ko‘rish mumkin. Aynan qaysi ma’lumotlar ko‘rinishi rasmiy manbada aniq ko‘rsatilmagan. Tarmoq haqida <a href={"https://ton.org"} target="_blank" rel="noopener noreferrer">ton.org</a> saytida o‘qing va o‘z o‘tkazmangizni eksplorerda ko‘rib chiqing.</p>
      <p>Misol: kanal egasi hamyon manzilini «donat uchun» deb postga qo‘ydi. Endi istalgan o‘quvchi shu manzil bo‘yicha kirim-chiqimni, jumladan Stars yechimlarini va keyingi o‘tkazmalarni kuzatishi mumkin.</p>
      <p>Nima qilish kerak:</p>
      <ul>
        <li>shaxsiy hamyon manzilini kanalda yoki ochiq chatda e’lon qilmang;</li>
        <li>daromad uchun alohida hamyon ochishni o‘ylab ko‘ring;</li>
        <li>yechim tushganini qanday tekshirish <Link href="/blog/stars-yechish-gram-eksplorerda-tekshirish">eksplorer bo‘yicha maqolada</Link> yozilgan.</li>
      </ul>
      <h2 id="starspaymee-orqali-stars-yoki-premium">StarsPaymee orqali Stars yoki Premium olsam, qanday ma’lumot beraman?</h2>
      <p>StarsPaymee’da Stars @username orqali yetkaziladi: xarid paytida parol ham, kod ham so‘ralmaydi.</p>
      <CompareTable
        headers={["Ma’lumot", "Beriladimi", "Izoh"]}
        rows={[
          ["Oluvchining @username’i", "Ha", "Stars va Premium shu orqali yetkaziladi"],
          ["To‘lov usuli", "Ha", "Click, Payme, Uzum, Paynet, UzCard/HUMO kartaga o‘tkazma yoki bot balansi"],
          ["Akkaunt paroli", "Yo‘q", "Akkauntga kirish so‘ralmaydi"],
          ["SMS yoki kirish kodi", "Yo‘q", "Kod so‘ralmaydi"],
          ["Ikki bosqichli himoya paroli", "Yo‘q", "Uni hech kimga bermang"],
          ["Xalqaro karta, kripto hamyon, VPN", "Kerak emas", "To‘lov so‘mda"],
        ]}
      />
      <p>Premium Telegram’ning sovg‘a mexanizmi bilan, username orqali ulanadi. Akkauntda Premium faol bo‘lsa, bot yangi Premium buyurtmasini ochmaydi, chunki yangi muddat faol obuna ustiga qo‘shilmaydi.</p>
      <p>Xarid uchun telefon raqamingiz kerak emas. Telegram’da raqamingizni odatda faqat sizni kontaktga saqlagan odamlar ko‘radi. Raqamingizni oldindan bilib, kontaktga yozib qo‘yganlar esa uni baribir ko‘radi (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Shuning uchun raqamingizni notanish botlarga yozmang.</p>
      <p>Narxlar: 1 ta Stars karta o‘tkazmasi (UzCard/HUMO) yoki bot balansidan {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Eng kam buyurtma — 50 Stars. Premium narxi tanlangan to‘lov usuliga bog‘liq. Bazaviy tariflar: 3 oy — {som(premium(3), "uz")}, 6 oy — {som(premium(6), "uz")}, 12 oy — {som(premium(12), "uz")}. Batafsil ma’lumot <Link href="/stars">Stars</Link> va <Link href="/premium">Premium</Link> sahifalarida. Buyurtma <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da beriladi va odatda bir necha soniyada avtomatik yetkaziladi. StarsPaymee mustaqil xizmat, Telegram nomidan ish olib bormaydi.</p>
      <h2 id="stars-ishlatganda-maxfiylikni-qanday-oshirsa">Stars ishlatganda maxfiylikni qanday oshirsa bo‘ladi: 5 qadam</h2>
      <Steps>
        <Step title={"Profilingizni ko‘zdan kechiring"}>reaksiya, sovg‘a yoki pullik xabar yuborganingizda oluvchiga ko‘rinadigan nom va rasm sizga ma’qulmi, tekshiring.</Step>
        <Step title={"Yuborish oynasini o‘qing"}>star reaksiya yoki sovg‘a yuborishdan oldin ismni yashirish belgisi bor-yo‘qligiga qarang. Bu sozlama yangilanishlar bilan o‘zgarishi mumkin.</Step>
        <Step title={"Botga ortiqcha ma’lumot bermang"}>xizmatga kerak bo‘lmagan telefon raqami, manzil va hujjatlarni yubormang. Parol va kodni umuman bermang.</Step>
        <Step title={"Stars tarixini vaqti-vaqti bilan ko‘rib chiqing"}>o‘zingiz qilmagan to‘lovni ko‘rsangiz, faol seanslarni va ikki bosqichli himoyani tekshiring.</Step>
        <Step title={"Hamyonlarni ajratib qo‘ying"}>Stars’ni yechadigan bo‘lsangiz, daromad hamyonini shaxsiy hamyondan alohida tuting va uning manzilini ochiq joyga qo‘ymang.</Step>
      </Steps>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/blog/new-saved-messages-and-9-more", label: "Saved Messages 2.0, One-Time Voice Messages and 8 More Features" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (core)" },
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/star-messages-gateway-2-0-and-more", label: "Star Messages, Pinned Gifts, Verification Platform 2.0, and More" },
          { href: "https://telegram.org/tour/stories", label: "Telegram Stories" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Stars bilan to‘lasam, bot telefon raqamimni ko‘radimi?", answer: "To‘lovning o‘zi uchun raqam kerak emas. Bot raqamni alohida so‘rasa, berish-bermaslikni o‘zingiz hal qilasiz: nima uchun kerakligini so‘rang, xizmatga aloqasi bo‘lmasa, rad eting." },
  { question: "Mini ilovada Stars bilan to‘lasam, karta raqamimni kiritamanmi?", answer: "Yo‘q, Stars balansidan to‘lovda karta ma’lumoti so‘ralmaydi, summa Stars hisobingizdan yechiladi. Karta faqat Stars’ning o‘zini sotib olganingizda ishlatiladi." },
  { question: "Kanalga star yuborsam, kanal egasi kimligimni biladimi?", answer: "Ehtimoli bor, chunki star reaksiya pullik va hisobga olinadi. Ismni yashirish hozir qanday ishlashi rasmiy manbada aniq ko‘rsatilmagan, shuning uchun yuborishdan oldin oynadagi sozlamaga qarang." },
  { question: "Do‘stimga sovg‘a yuborsam, u boshqalarga kimdan kelganini ko‘rsata oladimi?", answer: "Oluvchi sovg‘ani profilida ko‘rsatsa, yuboruvchi ham ko‘rinishi mumkin. Bu yuborishdagi tanlovingiz va oluvchining sozlamalariga bog‘liq, aniq holatni yuborish oynasida ko‘ring." },
  { question: "Profilimdagi sovg‘alarni hammadan yashirsa bo‘ladimi?", answer: "Sovg‘alar ko‘rinishini boshqarish bo‘yicha rasmiy iqtibos topilmadi, sozlamalar yaqinda o‘zgargani haqidagi gaplar ham tasdiqlanmagan. Ilovada profilingizdagi sovg‘alar bo‘limi va maxfiylik sozlamalarini ko‘rib chiqing." },
  { question: "Pullik xabar uchun to‘lagan Stars’imni qaytarib olsam bo‘ladimi?", answer: "Qaytarish oluvchining qo‘lida: u Stars’ni bir bosishda qaytarishi mumkin. To‘lovchi o‘zi qaytarib olishi mumkinligi rasmiy manbada ko‘rsatilmagan." },
  { question: "Boshqa odam mening Stars balansimni ko‘ra oladimi?", answer: "Balans va tarix Stars bo‘limingizda turadi, ularning begonaga ko‘rinishi haqida rasmiy iqtibos yo‘q. Lekin reaksiya, sovg‘a va obunalaringiz oluvchi tomonda ko‘rinadi." },
  { question: "StarsPaymee’dan do‘stimga Stars olsam, u kim to‘laganini ko‘radimi?", answer: "Buyurtma berishdan oldin buni @StarsPaymeeSupport’dan so‘rang. Shunda do‘stingiz nimani ko‘rishini oldindan bilasiz." },
  { question: "Ishlangan Stars’ni yechganimda hamyon manzilimni kim ko‘radi?", answer: "Manzilni bilgan odam odatda undagi o‘tkazmalarni eksplorerda ko‘ra oladi. Shuning uchun daromad hamyoni manzilini kanal yoki ochiq chatga qo‘ymang." },
  { question: "Bot Stars to‘lovi uchun SMS kod so‘rasa, nima qilish kerak?", answer: "Kodni bermang va botdan chiqing: to‘lovga kod kerak emas, bu akkauntni egallashga urinish belgisi. StarsPaymee esa faqat @username so‘raydi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Оплата звёздами не анонимна. Бот или канал, получивший Stars, видит, с какого аккаунта Telegram пришла оплата. Реакции и подарки могут увидеть и другие люди. Если платить с баланса Stars, данные карты боту вводить не нужно. Можно ли скрыть имя, проверяйте каждый раз в окне отправки: после обновлений приложения эти настройки могут меняться.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#stars-ishlatganda-malumotingiz-kimga-boradi", label: "Куда уходят ваши данные, когда вы тратите Stars: краткая карта" },
          { href: "#botga-yoki-mini-ilovaga-stars", label: "Что узнаёт бот или мини-приложение, если я плачу звёздами?" },
          { href: "#kanal-postiga-star-reaksiya-qoysam", label: "Если я поставлю звёздную реакцию под постом, увидят ли другие моё имя?" },
          { href: "#pullik-post-yoki-kanal-obunasini", label: "Если я куплю платный пост или подписку на канал за Stars, увидит ли меня владелец?" },
          { href: "#sovgani-anonim-yuborsa-boladimi-va", label: "Можно ли отправить подарок анонимно и кто видит подарки в профиле?" },
          { href: "#stars-tolab-birovga-xabar-yozsam", label: "Что видит человек, если я пишу ему, заплатив Stars?" },
          { href: "#stars-tarixim-va-balansimni-boshqalar", label: "Видят ли другие мою историю и баланс Stars?" },
          { href: "#ishlangan-starsni-yechsam-nima-ochiq", label: "Что становится публичным при выводе заработанных Stars?" },
          { href: "#starspaymee-orqali-stars-yoki-premium", label: "Какие данные я передаю, если покупаю Stars или Premium через StarsPaymee?" },
          { href: "#stars-ishlatganda-maxfiylikni-qanday-oshirsa", label: "Как повысить приватность при использовании Stars: 5 шагов" },
        ]}
      />
      <h2 id="stars-ishlatganda-malumotingiz-kimga-boradi">Куда уходят ваши данные, когда вы тратите Stars: краткая карта</h2>
      <p>За один день Stars можно потратить в нескольких местах: оплатить услугу в боте, поставить звезду под постом канала, отправить другу подарок. В каждом случае данные попадают к разным людям. Там, где официальный источник не даёт чёткого ответа, мы не стали гадать и прямо это отметили.</p>
      <CompareTable
        headers={["Ситуация", "Кто может видеть", "Можно ли скрыть", "Где проверить"]}
        rows={[
          ["Оплата боту или мини-приложению", "Владелец бота: с какого аккаунта пришла оплата", "Оплата уходит с вашего аккаунта, но лишних данных можно не давать", "Окно оплаты"],
          ["Звёздная реакция под постом канала", "Владелец канала, возможно, и читатели поста", "В официальных источниках прямо не сказано", "Окно отправки звёзд"],
          ["Платный контент или подписка на канал", "Владелец канала", "В официальных источниках прямо не сказано", "Страница канала, условия Stars"],
          ["Подарок и подарки в профиле", "Получатель, а при открытом профиле и другие", "Проверьте в приложении", "Окно отправки подарка, профиль"],
          ["Платное сообщение за Stars", "Получатель: кто написал", "Нет, сообщение уходит с вашего аккаунта", "Окно чата"],
          ["История и баланс Stars", "Вы", "Видны ли они другим, официальные источники прямо не говорят", "Раздел Stars в приложении"],
          ["Вывод заработанных Stars", "Тот, кто знает адрес кошелька", "Адрес можно не публиковать в открытом доступе", "Блокчейн-эксплорер"],
        ]}
      />
      <h2 id="botga-yoki-mini-ilovaga-stars">Что узнаёт бот или мини-приложение, если я плачу звёздами?</h2>
      <p>Когда вы открываете чат с ботом, он видит вас как аккаунт Telegram. При оплате звёздами бот знает, что платёж пришёл именно с этого аккаунта, иначе он не понял бы, кому оказывать услугу. Какие именно технические поля получает бот, перечислять здесь не будем. Для разработчиков есть <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">документация по платежам в Telegram Stars</a>, точные подробности — там.</p>
      <p>С картой всё просто. При оплате с баланса Stars номер карты боту не вводится: сумма списывается с вашего счёта звёзд внутри приложения. Карта используется только там, где вы покупали сами Stars. Например, если вы взяли звёзды за сумы через Click, данные карты пошли в эту покупку. Когда потом платите другому боту, вводить их снова не нужно.</p>
      <p>Отдельный вопрос — данные, которые бот запрашивает сам: номер телефона, адрес доставки, имя и фамилия, e-mail. Их вы вписываете или передаёте сами. Каждый раз спрашивайте себя: действительно ли это нужно для услуги? Для набора стикеров или ответа нейросети домашний адрес не нужен.</p>
      <p>Если бот просит пароль, SMS или код входа — остановитесь. К оплате такой запрос отношения не имеет: это признак попытки захватить ваш аккаунт. Что проверить перед оплатой незнакомому боту, собрано в <Link href="/blog/botga-stars-bilan-tolashdan-oldin-tekshiruv">чек-листе перед оплатой</Link>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="kanal-postiga-star-reaksiya-qoysam">Если я поставлю звёздную реакцию под постом, увидят ли другие моё имя?</h2>
      <p>Звёздная реакция отличается от обычной эмодзи-реакции: она платная, звёзды списываются с вашего баланса. Поэтому кто сколько отправил, может учитываться отдельно.</p>
      <p>Как выглядит список самых активных отправителей и как сейчас работает отправка со скрытым именем, официальные источники прямо не описывают. Для надёжной проверки смотрите в два места: объявление о звёздных реакциях в <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">блоге Telegram</a> и само окно отправки звёзд в приложении.</p>
      <p>На практике делайте так. Открыв окно отправки звёзд, посмотрите, есть ли там отметка или переключатель, отвечающий за показ имени. Если не уверены, сначала отправьте немного и посмотрите, что появилось под постом. Как работают сами звёздные реакции, объясняется в <Link href="/blog/telegram-star-reaksiyalari">отдельной статье</Link>.</p>
      <Notice label={"Важно"}>Настройка показа или скрытия имени может меняться в зависимости от версии приложения. Одной проверки мало — смотрите в окно отправки каждый раз.</Notice>
      <h2 id="pullik-post-yoki-kanal-obunasini">Если я куплю платный пост или подписку на канал за Stars, увидит ли меня владелец?</h2>
      <p>Когда вы открываете платный контент или оформляете подписку на канал за звёзды, оплата уходит с вашего аккаунта. Видит ли владелец канала плательщиков по именам или только их количество, официальные источники прямо не говорят. Поэтому не считайте такую оплату анонимной.</p>
      <p>Ещё один момент: подписка даёт доступ к закрытому каналу, то есть вы становитесь его участником. Официальной цитаты о том, кто может видеть список участников, нет, поэтому точного утверждения здесь не будет.</p>
      <p>Если вам важно, кому видны ваше имя и фото:</p>
      <ul>
        <li>перед подпиской подумайте, что имя и аватар вашего профиля скажут постороннему человеку;</li>
        <li>сверяйте обещания бота или канала с <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">условиями использования Telegram Stars</a>;</li>
        <li>заранее узнайте, когда продлевается подписка и как её остановить.</li>
      </ul>
      <p>Как устроены платные каналы и как управлять подпиской, написано в <Link href="/blog/telegram-pullik-kanal-stars-obuna">статье о каналах с подпиской за Stars</Link>.</p>
      <h2 id="sovgani-anonim-yuborsa-boladimi-va">Можно ли отправить подарок анонимно и кто видит подарки в профиле?</h2>
      <p>В этом вопросе смешиваются две разные вещи:</p>
      <ul>
        <li>знает ли получатель, от кого подарок;</li>
        <li>видят ли другие люди подарок в профиле получателя.</li>
      </ul>
      <p>Ни по одной из них в проверенных нами официальных источниках точной цитаты не нашлось. В сообщениях, которые расходятся по Telegram-каналам, говорится, что приватность подарков недавно изменилась, но суть изменений не подтверждена. Актуальное положение проверяйте в <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">блоге Telegram</a> и в самом приложении.</p>
      <p>Перед отправкой посмотрите в окне на три вещи:</p>
      <ul>
        <li><b>Показ имени</b> — увидят ли ваше имя получатель и те, кто откроет его профиль, есть ли отметка для скрытия.</li>
        <li><b>Подпись к подарку</b> — текст поздравления может отображаться вместе с подарком, поэтому не пишите туда ничего личного.</li>
        <li><b>Место в профиле</b> — если получатель выставит подарок в профиле, кто его увидит, может зависеть от настроек получателя.</li>
      </ul>
      <p>Обратите внимание и на термин. Под «скрытым подарком» часто понимают подарок, который Telegram убрал из магазина и который больше не продаётся. К приватности это отношения не имеет. О таких подарках есть <Link href="/blog/yashirilgan-telegram-sovgani-sotib-olish">отдельная статья</Link>.</p>
      <p>Если отправляете подарок за сумы через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, до заказа уточните в боте или у <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, как получатель увидит отправителя. Виды подарков — на странице <Link href="/gifts">Подарки</Link>.</p>
      <h2 id="stars-tolab-birovga-xabar-yozsam">Что видит человек, если я пишу ему, заплатив Stars?</h2>
      <p>Некоторые пользователи и группы берут звёзды за сообщения. Если такая настройка включена, каждый, кто хочет написать, должен заплатить указанное количество Stars (<a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">техническая документация</a>). В личном аккаунте включить её может только владелец Premium (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>), а в группе владелец включает пункт «Charge Stars for Messages» в разделе разрешений.</p>
      <p>Главное для плательщика: сообщение уходит с вашего аккаунта, то есть получатель видит, кто написал. Платное сообщение — не способ написать анонимно, а способ за плату получить внимание незнакомого человека.</p>
      <p>Пример: вы хотите написать блогеру с предложением о сотрудничестве, а он берёт звёзды за сообщения. Даже после оплаты сообщение придёт от вашего обычного профиля, и блогер увидит ваше имя и фото. Поэтому перед таким сообщением проверьте, подходят ли имя и аватар для рабочего контакта.</p>
      <p>Ещё два момента. Получатель может мгновенно вернуть Stars в одно касание. А некоторые люди или участники выбранных групп могут писать без оплаты звёздами (<a href={"https://telegram.org/blog/star-messages-gateway-2-0-and-more"} target="_blank" rel="noopener noreferrer">объявление в блоге Telegram</a>). Минимальную и максимальную цену сообщения, а также долю, которая достаётся получателю, мы здесь не указываем: в официальных источниках их нет в явном виде или источники расходятся.</p>
      <h2 id="stars-tarixim-va-balansimni-boshqalar">Видят ли другие мою историю и баланс Stars?</h2>
      <p>Баланс Stars и история транзакций хранятся в разделе Stars вашего аккаунта. Официальной цитаты о том, что они закрыты для других пользователей, мы не получили, поэтому категоричного ответа не даём. Технические подробности — в <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">документации Stars API</a>.</p>
      <p>Даже если баланс другим не виден, ваши действия частично видны на другой стороне:</p>
      <ul>
        <li>звёздная реакция — у владельца канала, возможно, и под постом;</li>
        <li>подарок — у получателя и в его профиле;</li>
        <li>подписка — у владельца канала;</li>
        <li>платное сообщение — в чате получателя.</li>
      </ul>
      <p>Значок Premium тоже не скрыт: он отображается рядом с именем всех подписчиков Premium (<a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Premium FAQ</a>). Значит, даже если Premium вам подарили, другие увидят, что подписка у вас есть.</p>
      <p>Где открыть баланс и историю, показано в статье <Link href="/blog/telegram-stars-balansini-tekshirish">о проверке баланса Stars</Link>. Если в истории есть платёж, которого вы не совершали, сразу проверьте безопасность аккаунта.</p>
      <h2 id="ishlangan-starsni-yechsam-nima-ochiq">Что становится публичным при выводе заработанных Stars?</h2>
      <p>Этот раздел — для владельцев каналов и ботов. Заработанные Stars выводятся через <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a>, и на этом этапе ценность переходит из Telegram в криптокошелёк.</p>
      <p>Разница в том, что история Stars хранится внутри аккаунта, а переводы в открытом блокчейне обычно можно посмотреть в эксплорере по адресу. Какие именно данные при этом видны, официальные источники прямо не описывают. О сети читайте на сайте <a href={"https://ton.org"} target="_blank" rel="noopener noreferrer">ton.org</a> и посмотрите свой перевод в эксплорере.</p>
      <p>Пример: владелец канала опубликовал адрес кошелька в посте «для донатов». Теперь любой читатель может по этому адресу следить за поступлениями и списаниями, включая выводы Stars и последующие переводы.</p>
      <p>Что делать:</p>
      <ul>
        <li>не публикуйте адрес личного кошелька в канале или открытом чате;</li>
        <li>подумайте об отдельном кошельке для дохода;</li>
        <li>как проверить, что вывод дошёл, описано в <Link href="/blog/stars-yechish-gram-eksplorerda-tekshirish">статье об эксплорере</Link>.</li>
      </ul>
      <h2 id="starspaymee-orqali-stars-yoki-premium">Какие данные я передаю, если покупаю Stars или Premium через StarsPaymee?</h2>
      <p>В StarsPaymee звёзды доставляются по @username: при покупке не спрашивают ни пароль, ни код.</p>
      <CompareTable
        headers={["Данные", "Передаются ли", "Комментарий"]}
        rows={[
          ["@username получателя", "Да", "По нему доставляются Stars и Premium"],
          ["Способ оплаты", "Да", "Click, Payme, Uzum, Paynet, перевод на карту UzCard/HUMO или баланс бота"],
          ["Пароль от аккаунта", "Нет", "Вход в аккаунт не требуется"],
          ["SMS или код входа", "Нет", "Код не запрашивается"],
          ["Пароль двухэтапной защиты", "Нет", "Никому его не сообщайте"],
          ["Зарубежная карта, криптокошелёк, VPN", "Не нужны", "Оплата в сумах"],
        ]}
      />
      <p>Premium подключается по username через механизм подарков Telegram. Если на аккаунте уже активен Premium, бот не откроет новый заказ Premium: новый срок не добавляется поверх действующей подписки.</p>
      <p>Номер телефона для покупки не нужен. В Telegram ваш номер по умолчанию видят только те, кого вы сами сохранили в контактах. Но люди, которые уже знают номер и записали его в контакты, увидят его в любом случае (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). Поэтому не вписывайте номер в незнакомые боты.</p>
      <p>Цены: 1 Stars при переводе на карту (UzCard/HUMO) или с баланса бота — {som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Минимальный заказ — 50 Stars. Цена Premium зависит от способа оплаты. Базовые тарифы: 3 месяца — {som(premium(3), "ru")}, 6 месяцев — {som(premium(6), "ru")}, 12 месяцев — {som(premium(12), "ru")}. Подробнее — на страницах <Link href="/stars">Stars</Link> и <Link href="/premium">Premium</Link>. Заказ оформляется в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и обычно доставляется автоматически за несколько секунд. StarsPaymee — независимый сервис и не действует от имени Telegram.</p>
      <h2 id="stars-ishlatganda-maxfiylikni-qanday-oshirsa">Как повысить приватность при использовании Stars: 5 шагов</h2>
      <Steps>
        <Step title={"Проверьте свой профиль"}>устраивают ли вас имя и фото, которые увидит получатель реакции, подарка или платного сообщения.</Step>
        <Step title={"Читайте окно отправки"}>перед звёздной реакцией или подарком посмотрите, есть ли отметка для скрытия имени. С обновлениями эта настройка может меняться.</Step>
        <Step title={"Не давайте боту лишнего"}>не отправляйте номер телефона, адрес и документы, если услуге они не нужны. Пароль и коды не сообщайте вообще.</Step>
        <Step title={"Время от времени просматривайте историю Stars"}>если увидели платёж, которого не совершали, проверьте активные сеансы и двухэтапную защиту.</Step>
        <Step title={"Разделите кошельки"}>если выводите Stars, держите кошелёк для дохода отдельно от личного и не публикуйте его адрес.</Step>
      </Steps>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/blog/new-saved-messages-and-9-more", label: "Saved Messages 2.0, One-Time Voice Messages and 8 More Features" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (core)" },
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/star-messages-gateway-2-0-and-more", label: "Star Messages, Pinned Gifts, Verification Platform 2.0, and More" },
          { href: "https://telegram.org/tour/stories", label: "Telegram Stories" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Если я плачу звёздами, бот увидит мой номер телефона?", answer: "Для самой оплаты номер не нужен. Если бот просит его отдельно, решать вам: спросите, зачем он нужен, и откажите, если к услуге это не относится." },
  { question: "Нужно ли вводить номер карты при оплате Stars в мини-приложении?", answer: "Нет, при оплате с баланса Stars данные карты не запрашиваются — сумма списывается со счёта звёзд. Карта нужна только при покупке самих Stars." },
  { question: "Узнает ли владелец канала, кто я, если я отправлю звёзды?", answer: "Вероятно, да: звёздная реакция платная и учитывается. Как сейчас работает скрытие имени, официальные источники прямо не описывают, поэтому перед отправкой смотрите на настройку в окне." },
  { question: "Может ли друг показать другим, от кого пришёл мой подарок?", answer: "Если получатель выставит подарок в профиле, отправитель тоже может быть виден. Это зависит от вашего выбора при отправке и от настроек получателя — точную картину покажет окно отправки." },
  { question: "Можно ли скрыть подарки в профиле от всех?", answer: "Официальной цитаты об управлении видимостью подарков мы не нашли, а слухи о недавних изменениях не подтверждены. Загляните в раздел подарков своего профиля и в настройки конфиденциальности в приложении." },
  { question: "Можно ли вернуть звёзды, потраченные на платное сообщение?", answer: "Возврат в руках получателя: он может вернуть Stars одним касанием. Возможность вернуть их самому плательщику в официальных источниках не указана." },
  { question: "Может ли посторонний увидеть мой баланс Stars?", answer: "Баланс и история лежат в вашем разделе Stars, и официальной цитаты о их видимости для других нет. А вот ваши реакции, подарки и подписки видны на стороне получателя." },
  { question: "Если я куплю Stars другу через StarsPaymee, он увидит, кто заплатил?", answer: "Уточните это у @StarsPaymeeSupport до оформления заказа. Так вы заранее будете знать, что увидит друг." },
  { question: "Кто увидит адрес моего кошелька при выводе заработанных Stars?", answer: "Тот, кто знает адрес, обычно может посмотреть переводы по нему в эксплорере. Поэтому не размещайте адрес кошелька для дохода в канале или открытом чате." },
  { question: "Что делать, если бот просит SMS-код для оплаты Stars?", answer: "Не сообщайте код и выйдите из бота: для оплаты код не нужен, это признак попытки захватить аккаунт. StarsPaymee спрашивает только @username." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Paying with Stars is not anonymous. The bot or channel that gets your payment knows it came from your Telegram account, and other people may also see your reactions and gifts. When you pay from your Stars balance, you don’t type card details into the bot. Check the sending window every time to see whether you can hide your name. App updates can change these settings.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#stars-ishlatganda-malumotingiz-kimga-boradi", label: "Who gets your data when you use Stars: a quick map" },
          { href: "#botga-yoki-mini-ilovaga-stars", label: "What does a bot or mini app learn when I pay with Stars?" },
          { href: "#kanal-postiga-star-reaksiya-qoysam", label: "If I send a star reaction to a channel post, will others see my name?" },
          { href: "#pullik-post-yoki-kanal-obunasini", label: "If I buy a paid post or channel subscription with Stars, does the owner see me?" },
          { href: "#sovgani-anonim-yuborsa-boladimi-va", label: "Can I send a gift anonymously, and who sees the gifts on a profile?" },
          { href: "#stars-tolab-birovga-xabar-yozsam", label: "If I pay Stars to message someone, what do they see?" },
          { href: "#stars-tarixim-va-balansimni-boshqalar", label: "Can others see my Stars history and balance?" },
          { href: "#ishlangan-starsni-yechsam-nima-ochiq", label: "What becomes public when I withdraw earned Stars?" },
          { href: "#starspaymee-orqali-stars-yoki-premium", label: "What do I share when I buy Stars or Premium through StarsPaymee?" },
          { href: "#stars-ishlatganda-maxfiylikni-qanday-oshirsa", label: "How to keep Stars use more private: 5 steps" },
        ]}
      />
      <h2 id="stars-ishlatganda-malumotingiz-kimga-boradi">Who gets your data when you use Stars: a quick map</h2>
      <p>You can spend Stars in several places on the same day. You might pay a bot for a service, send a star reaction to a channel post and send a friend a gift. In each case, your data goes to someone different. Where official sources don’t give a clear answer, the table says so and doesn’t guess.</p>
      <CompareTable
        headers={["Situation", "Who may see it", "Can you hide it?", "Where to check"]}
        rows={[
          ["Payment to a bot or mini app", "The bot owner sees which account paid", "The payment comes from your account. You can avoid sharing extra data", "The payment window"],
          ["Star reaction on a channel post", "The channel owner, and possibly the post’s readers", "Official sources don’t say clearly", "The star sending window"],
          ["Paid media or channel subscription", "The channel owner", "Official sources don’t say clearly", "The channel page and Stars terms"],
          ["Gifts and gifts shown on a profile", "The recipient, and others if the profile is public", "Check in the app", "The gift sending window and the profile"],
          ["Paid message with Stars", "The recipient sees who wrote", "No. The message comes from your own account", "The chat window"],
          ["Stars history and balance", "You", "Official sources don’t say clearly whether others can see them", "The Stars section in the app"],
          ["Withdrawing earned Stars", "Anyone who knows the wallet address", "You can keep the address out of public places", "A blockchain explorer"],
        ]}
      />
      <h2 id="botga-yoki-mini-ilovaga-stars">What does a bot or mini app learn when I pay with Stars?</h2>
      <p>When you open a chat with a bot, it sees you as a Telegram account. When you pay with Stars, the bot knows the payment came from that account. Without that, it couldn’t tell who to deliver the service to. We won’t list the technical fields a bot receives here. Developers can find the exact details in the <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Telegram Stars payments documentation</a>.</p>
      <p>Cards work in a simple way. When you pay from your Stars balance, you don’t give the bot your card number. The amount comes out of the Stars balance inside the app. Your card is used only where you bought the Stars. For example, if you bought Stars for soums through Click, your card details were used for that purchase. You don’t enter them again when you pay another bot later.</p>
      <p>Data a bot asks for separately is a different matter. This includes your phone number, delivery address, full name or email. You type or share these yourself. Each time, ask yourself whether the service really needs this. A sticker pack or an AI answer doesn’t need your home address.</p>
      <p>If a bot asks for your password, SMS code or login code, stop. A request like that has nothing to do with payment. It’s a sign that someone is trying to take over your account. The <Link href="/blog/botga-stars-bilan-tolashdan-oldin-tekshiruv">pre-payment checklist</Link> covers what to check before you pay a bot you don’t know.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} product={{ kind: "stars", amount: 100 }} />
      <h2 id="kanal-postiga-star-reaksiya-qoysam">If I send a star reaction to a channel post, will others see my name?</h2>
      <p>A star reaction isn’t like a regular emoji reaction. It’s paid, and the Stars come out of your balance. That means Telegram may track who sent how many.</p>
      <p>Official sources don’t clearly describe how the top senders list looks or how sending without your name works right now. You can check two places: the star reactions announcement on the <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blog</a> and the star sending window in the app.</p>
      <p>Here’s what to do in practice. When you open the star sending window, look for a checkbox or toggle that controls whether your name shows. If you’re not sure, send a small amount first and see what appears under the post. How star reactions work in general is covered in <Link href="/blog/telegram-star-reaksiyalari">a separate article</Link>.</p>
      <Notice label={"Important"}>The option to show or hide your name can change between app versions. Checking once isn’t enough. Look at the sending window every time.</Notice>
      <h2 id="pullik-post-yoki-kanal-obunasini">If I buy a paid post or channel subscription with Stars, does the owner see me?</h2>
      <p>When you unlock paid media or subscribe to a channel with Stars, the payment comes from your own account. Official sources don’t say clearly whether the channel owner sees payers by name or only sees how many there are. So don’t treat this kind of payment as anonymous.</p>
      <p>There’s one more thing to know. A subscription gives you access to a private channel, which makes you a member of it. There’s no official quote on who can see the member list, so we won’t make a firm claim here.</p>
      <p>If it matters to you who can see your name and photo:</p>
      <ul>
        <li>before you subscribe, think about what your profile name and photo tell a stranger about you;</li>
        <li>compare what the bot or channel promises with the <a href={"https://telegram.org/tos/stars"} target="_blank" rel="noopener noreferrer">Telegram Stars Terms of Service</a>;</li>
        <li>find out in advance when the subscription renews and how to cancel it.</li>
      </ul>
      <p>The article on <Link href="/blog/telegram-pullik-kanal-stars-obuna">Stars-subscription channels</Link> explains how paid channels work and how to manage a subscription.</p>
      <h2 id="sovgani-anonim-yuborsa-boladimi-va">Can I send a gift anonymously, and who sees the gifts on a profile?</h2>
      <p>People often mix up two separate questions here:</p>
      <ul>
        <li>does the recipient know who the gift came from;</li>
        <li>can other people see the gift on the recipient’s profile.</li>
      </ul>
      <p>We didn’t find a clear quote on either one in the official sources we checked. Posts circulating in Telegram channels say gift privacy changed recently, but what exactly changed hasn’t been confirmed. Check the current rules on the <a href={"https://telegram.org/blog"} target="_blank" rel="noopener noreferrer">Telegram blog</a> and in the app itself.</p>
      <p>Before you send, check three things in the gift window:</p>
      <ul>
        <li><b>Name visibility</b>: does your name show to the recipient and to anyone who opens their profile, and is there an option to hide it?</li>
        <li><b>Attached text</b>: your message may appear together with the gift, so don’t write anything private there.</li>
        <li><b>Place on the profile</b>: if the recipient shows the gift on their profile, who can see it may depend on their settings.</li>
      </ul>
      <p>Watch out for the term too. A “hidden gift” usually means a gift Telegram has taken out of its store and no longer sells. That has nothing to do with privacy. There’s <Link href="/blog/yashirilgan-telegram-sovgani-sotib-olish">a separate article</Link> about these gifts.</p>
      <p>If you send a gift for soums through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, check in the bot before ordering how the recipient will see the sender, or ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. You can see the gift types on the <Link href="/gifts">Gifts</Link> page.</p>
      <h2 id="stars-tolab-birovga-xabar-yozsam">If I pay Stars to message someone, what do they see?</h2>
      <p>Some users and groups charge Stars for messages. When this setting is on, anyone who wants to write to them has to pay the set number of Stars (<a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">technical documentation</a>). On a personal account, only Premium users can turn this on (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). In a group, the owner turns on “Charge Stars for Messages” in the Permissions section.</p>
      <p>The key point for the sender is that the message goes out from your own account, so the recipient sees who wrote. A paid message isn’t a way to write anonymously. You’re paying to get a stranger’s attention.</p>
      <p>For example, say you want to pitch a collaboration to a blogger who charges Stars for messages. Even though you paid, your message comes from your usual profile, and the blogger sees your name and photo. So before sending a message like this, make sure your profile name and photo look right for business.</p>
      <p>Two more things are worth knowing. The recipient can instantly refund the Stars with a single tap. Some people or members of chosen groups may be able to write for free (<a href={"https://telegram.org/blog/star-messages-gateway-2-0-and-more"} target="_blank" rel="noopener noreferrer">Telegram blog announcement</a>). This article doesn’t give the minimum or maximum message price or the share the recipient receives. Official sources either don’t state them clearly or don’t agree.</p>
      <h2 id="stars-tarixim-va-balansimni-boshqalar">Can others see my Stars history and balance?</h2>
      <p>Your Stars balance and transaction history are in your account’s Stars section. We didn’t find an official quote confirming that other users can’t see them, so we won’t give a firm answer. The technical details are in the <a href={"https://core.telegram.org/api/stars"} target="_blank" rel="noopener noreferrer">Stars API documentation</a>.</p>
      <p>Even if other people can’t see your balance, some of what you do shows up on the other side:</p>
      <ul>
        <li>star reaction: seen by the channel owner, and possibly under the post;</li>
        <li>gift: seen by the recipient and on their profile;</li>
        <li>subscription: seen by the channel owner;</li>
        <li>paid message: in the recipient’s chat.</li>
      </ul>
      <p>The Premium badge isn’t hidden either. It appears next to the names of all Premium subscribers (<a href={"https://telegram.org/faq_premium"} target="_blank" rel="noopener noreferrer">Premium FAQ</a>). So even if you got Premium as a gift, other people can see that you have it.</p>
      <p>The article on <Link href="/blog/telegram-stars-balansini-tekshirish">checking your Stars balance</Link> shows where to find your balance and history. If you see a payment in your history that you didn’t make, check your account security right away.</p>
      <h2 id="ishlangan-starsni-yechsam-nima-ochiq">What becomes public when I withdraw earned Stars?</h2>
      <p>This section is for channel and bot owners. You withdraw earned Stars through <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a>. At that step, the value leaves Telegram and goes to a crypto wallet.</p>
      <p>Here’s the difference. Your Stars history stays inside your account. On a public blockchain, anyone can usually look up transfers by address in an explorer. Official sources don’t say exactly which data is visible. You can read about the network on <a href={"https://ton.org"} target="_blank" rel="noopener noreferrer">ton.org</a> and look up your own transfer in an explorer.</p>
      <p>For example, say a channel owner posted their wallet address “for donations.” Now any reader can follow the money going in and out of that address. That includes Stars withdrawals and any transfers after them.</p>
      <p>What to do:</p>
      <ul>
        <li>don’t post your personal wallet address in a channel or an open chat;</li>
        <li>consider opening a separate wallet for your earnings;</li>
        <li>see the <Link href="/blog/stars-yechish-gram-eksplorerda-tekshirish">explorer article</Link> for how to check that a withdrawal arrived.</li>
      </ul>
      <h2 id="starspaymee-orqali-stars-yoki-premium">What do I share when I buy Stars or Premium through StarsPaymee?</h2>
      <p>StarsPaymee delivers Stars by @username. The purchase never asks for a password or a code.</p>
      <CompareTable
        headers={["Data", "Shared?", "Note"]}
        rows={[
          ["Recipient’s @username", "Yes", "Stars and Premium are delivered to this username"],
          ["Payment method", "Yes", "Click, Payme, Uzum, Paynet, UzCard/HUMO card transfer or bot balance"],
          ["Account password", "No", "No access to your account is required"],
          ["SMS or login code", "No", "No code is requested"],
          ["Two-step verification password", "No", "Never give it to anyone"],
          ["International card, crypto wallet, VPN", "Not needed", "You pay in soums"],
        ]}
      />
      <p>Premium is activated by username through Telegram’s gift mechanism. If an account already has active Premium, the bot won’t open a new Premium order, because a new term isn’t added on top of an active subscription.</p>
      <p>You don’t need your phone number to buy. On Telegram, by default only people who have saved you as a contact see your number. People who already know your number and have it saved in their contacts will see it anyway (<a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>). So don’t type your number into bots you don’t know.</p>
      <p>Prices: 1 Star costs {som(STARS_PER_UNIT_UZS, "en")} by card transfer (UzCard/HUMO) or from the bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} via Click, Payme, Uzum or Paynet. The minimum order is 50 Stars. The total for Premium depends on the payment method. Base prices: 3 months for {som(premium(3), "en")}, 6 months for {som(premium(6), "en")}, 12 months for {som(premium(12), "en")}. See the <Link href="/stars">Stars</Link> and <Link href="/premium">Premium</Link> pages for details. You order in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, and delivery is usually automatic within a few seconds. StarsPaymee is an independent service and doesn’t act on Telegram’s behalf.</p>
      <h2 id="stars-ishlatganda-maxfiylikni-qanday-oshirsa">How to keep Stars use more private: 5 steps</h2>
      <Steps>
        <Step title={"Review your profile"}>check that you’re happy with the name and photo the other person will see when you send a reaction, gift or paid message.</Step>
        <Step title={"Read the sending window"}>before you send a star reaction or gift, look for an option to hide your name. This setting may change with updates.</Step>
        <Step title={"Don’t give bots extra data"}>don’t send a phone number, address or documents the service doesn’t need. Never share passwords or codes.</Step>
        <Step title={"Review your Stars history now and then"}>if you see a payment you didn’t make, check your active sessions and two-step verification.</Step>
        <Step title={"Keep your wallets separate"}>if you withdraw Stars, keep your earnings wallet apart from your personal one and don’t post its address in public.</Step>
      </Steps>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://telegram.org/blog/new-saved-messages-and-9-more", label: "Saved Messages 2.0, One-Time Voice Messages and 8 More Features" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (core)" },
          { href: "https://telegram.org/faq_premium", label: "Telegram Premium FAQ" },
          { href: "https://telegram.org/blog/star-messages-gateway-2-0-and-more", label: "Star Messages, Pinned Gifts, Verification Platform 2.0, and More" },
          { href: "https://telegram.org/tour/stories", label: "Telegram Stories" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "If I pay with Stars, can the bot see my phone number?", answer: "The payment itself doesn’t need your number. If a bot asks for it separately, it’s up to you. Ask why it’s needed, and say no if it has nothing to do with the service." },
  { question: "Do I enter my card number when I pay with Stars in a mini app?", answer: "No. Paying from your Stars balance doesn’t ask for card details, because the amount comes out of your Stars. You use your card only when you buy the Stars themselves." },
  { question: "If I send stars to a channel, will the owner know who I am?", answer: "Quite possibly, since star reactions are paid and tracked. Official sources don’t clearly explain how hiding your name works right now, so check the option in the sending window before you send." },
  { question: "If I send a friend a gift, can they show others who it came from?", answer: "If the recipient shows the gift on their profile, the sender may be visible too. It depends on what you choose when sending and on the recipient’s settings. Check the sending window to see how it works." },
  { question: "Can I hide the gifts on my profile from everyone?", answer: "We found no official quote on controlling gift visibility, and claims that the settings changed recently aren’t confirmed. Look at the gifts section of your profile and your privacy settings in the app." },
  { question: "Can I get back the Stars I paid for a paid message?", answer: "That’s up to the recipient, who can refund the Stars with a single tap. Official sources don’t say the sender can take them back." },
  { question: "Can another person see my Stars balance?", answer: "Your balance and history are in your Stars section, and we found no official statement on whether strangers can see them. Your reactions, gifts and subscriptions do show up for the people who receive them." },
  { question: "If I buy Stars for a friend through StarsPaymee, will they see who paid?", answer: "Ask @StarsPaymeeSupport before you order. That way you’ll know in advance what your friend will see." },
  { question: "Who sees my wallet address when I withdraw earned Stars?", answer: "Anyone who knows the address can usually see its transfers in an explorer. Keep your earnings wallet address out of channels and open chats." },
  { question: "A bot asks for an SMS code to pay with Stars. What should I do?", answer: "Don’t give the code, and leave the bot. Payments don’t need a code, so the request is a sign someone is trying to take over your account. StarsPaymee only asks for your @username." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Stars",
  type: "howto",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  keywords: ["telegram stars maxfiylik","stars bilan to'lasam bot nimani ko'radi","star reaksiya anonim","telegram sovg'ani anonim yuborish","telegram sovg'alarni profilda yashirish","stars tarixi kimga ko'rinadi","pullik xabar stars kim ko'radi","telegram stars xavfsizlik ma'lumotlar","telegram stars конфиденциальность","анонимная звездная реакция telegram","анонимный подарок telegram","что видит бот при оплате звездами"],
  howToSteps: [
    { name: "Profilingizni ko‘zdan kechiring", text: "reaksiya, sovg‘a yoki pullik xabar yuborganingizda oluvchiga ko‘rinadigan nom va rasm sizga ma’qulmi, tekshiring." },
    { name: "Yuborish oynasini o‘qing", text: "star reaksiya yoki sovg‘a yuborishdan oldin ismni yashirish belgisi bor-yo‘qligiga qarang. Bu sozlama yangilanishlar bilan o‘zgarishi mumkin." },
    { name: "Botga ortiqcha ma’lumot bermang", text: "xizmatga kerak bo‘lmagan telefon raqami, manzil va hujjatlarni yubormang. Parol va kodni umuman bermang." },
    { name: "Stars tarixini vaqti-vaqti bilan ko‘rib chiqing", text: "o‘zingiz qilmagan to‘lovni ko‘rsangiz, faol seanslarni va ikki bosqichli himoyani tekshiring." },
    { name: "Hamyonlarni ajratib qo‘ying", text: "Stars’ni yechadigan bo‘lsangiz, daromad hamyonini shaxsiy hamyondan alohida tuting va uning manzilini ochiq joyga qo‘ymang." },
  ],
  locales: {
    uz: {
      title: "Telegram Stars maxfiyligi: to‘lasangiz bot, kanal va do‘st nimani ko‘radi?",
      excerpt: "Stars bilan to‘lovni olgan bot yoki kanal sizni akkauntingiz orqali taniydi, anonimlik esa har holatda alohida. Botga to‘lov, star reaksiya, obuna, sovg‘a, pullik xabar va Stars yechish ko‘rib chiqilgan.",
      metaTitle: "Telegram Stars maxfiyligi",
      metaDescription: "Stars bilan to‘lovni olgan bot yoki kanal sizni akkauntingiz orqali taniydi, anonimlik esa har holatda alohida.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Приватность Telegram Stars: что видят бот, канал и друг после оплаты?",
      excerpt: "Бот или канал, получивший оплату в Stars, узнаёт вас по аккаунту, а анонимность зависит от ситуации. Разбираем оплату ботам, звёздные реакции, подписки, подарки, платные сообщения и вывод Stars.",
      metaTitle: "Приватность Telegram Stars",
      metaDescription: "Бот или канал, получивший оплату в Stars, узнаёт вас по аккаунту, а анонимность зависит от ситуации.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Telegram Stars Privacy: What Bots, Channels and Friends See When You Pay",
      excerpt: "A bot or channel that receives your Stars knows which account paid, and how anonymous you are depends on the case. Covers bot payments, star reactions, subscriptions, gifts, paid messages and withdrawals.",
      metaTitle: "Telegram Stars Privacy: What Bots, Channels",
      metaDescription: "A bot or channel that receives your Stars knows which account paid, and how anonymous you are depends on the case.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
