import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "robux-sotib-olish-ozbekistonda";

/**
 * Robux sotib olish O‘zbekistonda: birinchi xarid nimadan boshlanadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-09): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistonda birinchi marta Robux olmoqchi bo‘lgan o‘yinchi yoki ota-ona xarid qayerdan boshlanishini va Robux qanday olinishini bilmoqchi. U «robux sotib olish uzbekistan», «robuks olish» yoki «робукс сотиб олиш» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-09):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>O‘zbekistonda Robux sotib olishdan oldin Roblox akkauntingizga o‘zingiz kira olishingizni tekshiring. Keyin ikki yo‘ldan birini tanlaysiz. Birinchisi — Roblox’ning rasmiy Robux sahifasi yoki ilovasi orqali to‘g‘ridan-to‘g‘ri xarid. Ikkinchisi — @StarsPaymee_bot’da Roblox Gift Card’ni so‘mda olib, kodini <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida kiritish. Ikkala yo‘l ham Robux balansini tekshirish bilan tugaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#robux-sotib-olish-ozbekistonda-qaysi", label: "Robux sotib olish O‘zbekistonda: qaysi yo‘ldan boshlash kerak?" },
          { href: "#rasmiy-xarid-va-somdagi-gift", label: "Rasmiy xarid va so‘mdagi Gift Card nimasi bilan farq qiladi?" },
          { href: "#xariddan-oldin-nimani-tayyorlab-qoyish", label: "Xariddan oldin nimani tayyorlab qo‘yish kerak?" },
          { href: "#rasmiy-yol-telefonda-robuxni-roblox", label: "Rasmiy yo‘l: telefonda Robux’ni Roblox orqali qanday olasiz?" },
          { href: "#somda-yol-starspaymee-botda-roblox", label: "So‘mda yo‘l: @StarsPaymee_bot’da Roblox Gift Card qanday olinadi?" },
          { href: "#gift-card-kodini-roblox-akkauntga", label: "Gift Card kodini Roblox akkauntga qanday kiritasiz?" },
          { href: "#robux-balansini-qanday-tekshirasiz", label: "Robux balansini qanday tekshirasiz?" },
          { href: "#xariddan-keyin-nimalarni-saqlab-qoyish", label: "Xariddan keyin nimalarni saqlab qo‘yish kerak?" },
          { href: "#birinchi-xaridda-qanday-xatolar-va", label: "Birinchi xaridda qanday xatolar va aldovlar uchraydi?" },
          { href: "#qaysi-yol-sizga-mos-keladi", label: "Qaysi yo‘l sizga mos keladi?" },
        ]}
      />
      <h2 id="robux-sotib-olish-ozbekistonda-qaysi">Robux sotib olish O‘zbekistonda: qaysi yo‘ldan boshlash kerak?</h2>
      <p>Robux — Roblox ichidagi valyuta. Uni akkauntga ikki xil usulda qo‘shish mumkin:</p>
      <ul>
        <li><b>Rasmiy xarid.</b> Roblox’ning o‘zida to‘lab, Robux paketini olasiz. Bu ilovada yoki brauzerdagi <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux sahifasida</a> qilinadi.</li>
        <li><b>Gift Card.</b> Avval kod sotib olasiz, keyin uni Roblox’ning rasmiy sahifasida akkauntingizga kiritasiz. O‘zbekistonda bunday kartani @StarsPaymee_bot’da so‘mda olsa bo‘ladi.</li>
      </ul>
      <p>Tanlov asosan bitta savolga bog‘liq: Roblox’ning to‘lov oynasi qabul qiladigan to‘lov usulingiz bormi? Bo‘lsa, rasmiy yo‘l oddiyroq. Bo‘lmasa yoki faqat so‘mda to‘lamoqchi bo‘lsangiz, Gift Card qulayroq.</p>
      <p>Ikkala yo‘lda ham ikki narsa o‘zgarmaydi. Akkaunt sizniki va unga o‘zingiz kirasiz. Parol esa hech kimga berilmaydi. Internetda «robuks olish» deb qidirsangiz, parol so‘raydigan «sotuvchilar» chiqib qolishi mumkin. Ularga parol bermang: Gift Card olish ham, kodni kiritish ham parolsiz bajariladi.</p>
      <h2 id="rasmiy-xarid-va-somdagi-gift">Rasmiy xarid va so‘mdagi Gift Card nimasi bilan farq qiladi?</h2>
      <p>Quyidagi jadval yo‘l tanlashga yordam beradi. Narx ustunida raqam yo‘q: rasmiy sahifadagi paketlar va narxlar bu maqolada 2026-12-09 holatiga tasdiqlanmagan, botdagi narx esa o‘zgarishi mumkin.</p>
      <CompareTable
        headers={["Mezon", "Rasmiy xarid (ilova yoki roblox.com)", "Roblox Gift Card (@StarsPaymee_bot)"]}
        rows={[
          ["Qayerda olinadi", <span key="r0c1"><a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux sahifasi</a> yoki Roblox ilovasi</span>, "@StarsPaymee_bot’dagi Roblox Gift Card bo‘limi"],
          ["Narx", "Paket va narx Roblox sahifasida ko‘rsatiladi", "Nominallar va so‘mdagi narx botda ko‘rsatiladi"],
          ["To‘lov", "Usullar Roblox’ning to‘lov oynasida ko‘rinadi; UzCard va HUMO qabul qilinishi tasdiqlanmagan", "So‘mda, usullar botning to‘lov oynasida; xalqaro karta, kripto hamyon yoki VPN kerak emas"],
          ["Nima qilasiz", "Akkauntga kirib, paketni tanlaysiz", <span key="r3c2">Kodni olib, uni <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">rasmiy redeem sahifasida</a> kiritasiz</span>],
          ["Kimga qulay", "Roblox’da ishlaydigan to‘lov usuli bor odamga", "So‘mda to‘lamoqchi bo‘lgan o‘yinchiga va farzandiga sovg‘a qiladigan ota-onaga"],
        ]}
      />
      <Notice label={"Muhim"}>StarsPaymee — mustaqil xizmat, Roblox kompaniyasining hamkori emas. Kod esa Roblox’ning o‘z sahifasida kiritiladi.</Notice>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="xariddan-oldin-nimani-tayyorlab-qoyish">Xariddan oldin nimani tayyorlab qo‘yish kerak?</h2>
      <p>Birinchi xarid ko‘pincha mayda tayyorgarlik yetishmagani uchun chalkashadi. Boshlashdan oldin quyidagilarni tekshiring:</p>
      <ul>
        <li><b>Akkaunt ochilgan va unga kira olasiz.</b> Login va parol faqat akkaunt egasida turadi. Farzandingiz uchun olayotgan bo‘lsangiz, kirishni u bilan birga qiling.</li>
        <li><b>Akkaunt nomini aniq bilasiz.</b> Robux qaysi akkauntga tushishi shunga bog‘liq. Oilada bir nechta akkaunt bo‘lsa, ilovada qaysi biri ochiq turganini oldindan tekshiring.</li>
        <li><b>Brauzer ochiladigan qurilma bor.</b> Gift Card kodi <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida kiritiladi. Buning uchun telefon brauzeri ham yetadi.</li>
        <li><b>To‘lov usuli tayyor.</b> Rasmiy yo‘lda — Roblox’ning to‘lov oynasida ko‘rinadigan usul. Bot yo‘lida — so‘mda to‘lov. Kartani onlayn ishlatishdan oldin <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link> haqidagi maqolani o‘qib chiqing.</li>
        <li><b>Akkaunt himoyalangan.</b> Qo‘shimcha himoya yoqilgan akkauntni o‘g‘irlash qiyinroq. Umumiy tamoyil <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">Telegram akkauntini 2FA bilan himoyalash</Link> maqolasida tushuntirilgan. Roblox’dagi sozlamaning aniq nomi bu maqolada tasdiqlanmagan — uni akkaunt sozlamalaridan qidiring.</li>
      </ul>
      <h2 id="rasmiy-yol-telefonda-robuxni-roblox">Rasmiy yo‘l: telefonda Robux’ni Roblox orqali qanday olasiz?</h2>
      <p>Bu yo‘l to‘liq Roblox’ning o‘zida bajariladi. Tugmalar nomi ilova versiyasi va qurilmaga qarab farq qilishi mumkin. Shuning uchun quyida umumiy qadamlar berilgan — ekrandagi yozuvga qarab harakat qiling.</p>
      <Steps>
        <Step title={"Akkauntga kiring"}>Roblox ilovasida yoki telefon brauzerida roblox.com saytida.</Step>
        <Step title={"Robux sahifasini oching"}>brauzerda <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">roblox.com/upgrades/robux</a> manzilini yozing. Ilovada Robux belgisi yoki do‘kon bo‘limini qidiring.</Step>
        <Step title={"Paketni tanlang"}>miqdor va narxni sahifaning o‘zidan o‘qing. Bu maqolada paketlar va narxlar tasdiqlanmagan, shuning uchun raqam berilmagan.</Step>
        <Step title={"To‘lov usulini tanlang"}>qaysi usullar mavjudligini to‘lov oynasining o‘zi ko‘rsatadi. Yakuniy summani o‘qimasdan tasdiqlamang.</Step>
        <Step title={"Tasdiqlang va balansni tekshiring"}>tekshirish tartibi pastda, alohida bo‘limda berilgan.</Step>
      </Steps>
      <Notice label={"Muhim"}>UzCard va HUMO kartalari Roblox’da qabul qilinishi haqida rasmiy ma’lumot topilmadi. Karta rad etilsa, uni qayta-qayta urinmang — so‘mdagi Gift Card yo‘liga o‘ting.</Notice>
      <h2 id="somda-yol-starspaymee-botda-roblox">So‘mda yo‘l: @StarsPaymee_bot’da Roblox Gift Card qanday olinadi?</h2>
      <p>Bu yo‘lda Robux’ni bevosita emas, Roblox Gift Card kodini olasiz. Kodni keyin rasmiy sahifada o‘zingiz kiritasiz. Bot Roblox parolini, SMS kodni yoki akkauntga kirish ma’lumotini so‘ramaydi.</p>
      <Steps>
        <Step title={"Botni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Starstg.uz saytidagi «Roblox Gift card» menyu havolasi ham shu botni ochadi.</Step>
        <Step title={"Roblox Gift Card bo‘limini tanlang"}>bo‘limlar ro‘yxatidan Roblox Gift Card’ni toping.</Step>
        <Step title={"Nominalni tanlang"}>mavjud nominallar va so‘mdagi narx botda ko‘rsatiladi. Narxni to‘lovdan oldin ko‘rasiz.</Step>
        <Step title={"So‘mda to‘lang"}>to‘lov usulini botning to‘lov oynasidan tanlaysiz. Chet el kartasi yoki kripto hamyon kerak emas.</Step>
        <Step title={"Kodni oling"}>kodni olish tartibini bot ko‘rsatadi. Kodni hech kimga yubormang, skrinshotini guruh yoki ijtimoiy tarmoqqa qo‘ymang: uni boshqa odam o‘z akkauntiga kiritib yuborishi mumkin.</Step>
      </Steps>
      <p>Roblox Gift Card nominallari va so‘mdagi narxlarini <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da ko‘ring. Narx botda ko‘rsatiladi — to‘lashdan oldin uni yana bir bor tekshiring.</p>
      <h2 id="gift-card-kodini-roblox-akkauntga">Gift Card kodini Roblox akkauntga qanday kiritasiz?</h2>
      <p>Kod faqat Roblox’ning rasmiy sahifasida kiritiladi. Bu bosqichda ham parol, SMS kod yoki kirish ma’lumoti hech kimga berilmaydi — kodni akkauntingizga o‘zingiz kirib kiritasiz.</p>
      <Steps>
        <Step title={"Rasmiy sahifani oching"}><a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Manzilni brauzerda qo‘lda yozing, chatda kimdir yuborgan havolani bosmang.</Step>
        <Step title={"Kerakli akkauntda turganingizni tekshiring"}>ayniqsa telefon bir nechta oila a’zosiga umumiy bo‘lsa. Kod noto‘g‘ri akkauntga kiritilsa, Robux o‘sha akkauntga ketadi.</Step>
        <Step title={"Kodni maydonga kiriting va tasdiqlang"}>tasdiqlash tugmasining aniq nomi bu maqolada tasdiqlanmagan, sahifadagi yozuvga qarang. Kodni qo‘lda terish o‘rniga nusxalab qo‘ysangiz, belgi adashmaydi.</Step>
        <Step title={"Sahifa javobini o‘qing"}>akkauntga nima qo‘shilganini sahifa ko‘rsatadi. Xato chiqsa, kodni belgima-belgi qayta solishtiring, bosh va oxiridagi ortiqcha bo‘shliqni olib tashlang.</Step>
      </Steps>
      <p>Kod kiritilmasa ham, shu zahoti yangi karta sotib olmang. Avval pastdagi tekshiruvni bajaring, kerak bo‘lsa yordamga yozing.</p>
      <h2 id="robux-balansini-qanday-tekshirasiz">Robux balansini qanday tekshirasiz?</h2>
      <p>Bu — har qanday xaridning oxirgi qadami. Rasmiy yo‘lda ham, Gift Card yo‘lida ham balans tekshirilmaguncha xarid tugagan hisoblanmaydi.</p>
      <Steps>
        <Step title={"Sahifani yangilang"}>brauzerda sahifani qayta yuklang, ilovani esa to‘liq yopib, qayta oching.</Step>
        <Step title={"Robux ko‘rsatkichiga qarang"}>u ilova va sayt versiyasiga qarab turli joyda bo‘lishi mumkin. Aniq menyu nomi bu maqolada tasdiqlanmagan; Robux belgisini qidiring.</Step>
        <Step title={"Xaridlar tarixini oching"}>akkaunt sozlamalarida tranzaksiyalar yoki xaridlar bilan bog‘liq bo‘limni toping (bo‘limning aniq nomi tasdiqlanmagan).</Step>
        <Step title={"Akkaunt nomini solishtiring"}>ochiq turgan akkaunt aynan siz Robux qo‘shmoqchi bo‘lgan akkaunt ekaniga ishonch hosil qiling.</Step>
      </Steps>
      <p>Balans o‘zgarmasa, shoshib qayta xarid qilmang. Rasmiy yo‘lda to‘lov kvitansiyasini saqlab qo‘ying. Bot yo‘lida kod yoki xarid bilan muammo bo‘lsa, buyurtma raqamini yozib, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga murojaat qiling.</p>
      <h2 id="xariddan-keyin-nimalarni-saqlab-qoyish">Xariddan keyin nimalarni saqlab qo‘yish kerak?</h2>
      <p>Muammo chiqsa, yordam tez bo‘lishi uchun bir nechta ma’lumot qo‘l ostida bo‘lishi kerak. Ularni xarid kunining o‘zida bir joyga yig‘ib qo‘ying.</p>
      <CompareTable
        headers={["Nima saqlanadi", "Rasmiy yo‘l", "Gift Card yo‘li"]}
        rows={[
          ["To‘lov isboti", "To‘lov oynasidagi kvitansiya yoki bank xabari", "Botdagi buyurtma raqami va to‘lov cheki"],
          ["Akkaunt", "Xarid qilingan akkaunt nomi", "Kod kiritilgan akkaunt nomi"],
          ["Vaqt", "To‘lov sanasi va vaqti", "Kod olingan va kiritilgan vaqt"],
          ["Kod", "—", "Kiritilguncha faqat o‘zingizda, maxfiy"],
        ]}
      />
      <p>Kod kiritib bo‘lingach, uning skrinshotini tarqatishning hojati yo‘q. Ishlatilmagan kod esa xuddi naqd pulday saqlanadi: uni yozib qo‘ygan qog‘oz yoki xabar begona qo‘liga tushmasin.</p>
      <h2 id="birinchi-xaridda-qanday-xatolar-va">Birinchi xaridda qanday xatolar va aldovlar uchraydi?</h2>
      <p>Yangi o‘yinchi ko‘pincha texnik nosozlikka emas, odatiy xatolarga duch keladi:</p>
      <ul>
        <li><b>Kod boshqa akkauntga kiritildi.</b> Masalan, telefonda akaning akkaunti ochiq qolgan va kod o‘sha yerga kiritilgan. Kiritishdan oldin akkaunt nomini tekshirsangiz, bu sodir bo‘lmaydi.</li>
        <li><b>Soxta redeem sahifasi.</b> Ko‘rinishi Roblox’ga o‘xshaydi, lekin manzili boshqa. Kodni faqat roblox.com domenidagi sahifaga kiriting.</li>
        <li><b>«Bepul Robux» generatorlari va «kod beramiz» xabarlari.</b> Bunday va’dalar odatda akkauntni, kodni yoki pulni nishonga oladi. Shunga o‘xshash sxemalar <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">bepul Telegram Stars haqidagi afsonalar</Link> maqolasida tahlil qilingan.</li>
        <li><b>Parol yoki kod so‘raydigan «sotuvchi».</b> Gift Card olish va kiritish uchun parol, SMS kod yoki ikki bosqichli tasdiqlash kodi kerak emas. Shuni so‘ragan odam — firibgar.</li>
        <li><b>Kod skrinshoti tarqalib ketdi.</b> Do‘stlarga «qarang, oldim» deb kod rasmini yuborish kodni berib yuborish bilan barobar.</li>
      </ul>
      <h3>Ota-onalar uchun</h3>
      <p>Farzand Robux so‘rasa, xaridni birga qiling va kodni o‘zingiz kiriting. Shunda pul to‘g‘ri akkauntga tushganini ko‘rasiz, kod ham begona chatga chiqmaydi. Farzandga oldindan tushuntiring: Robux «tekinga» berilayotganini aytib, parol yoki kod so‘ragan har qanday odam — firibgar. Yondosh tavsiyalar <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">farzandingiz Stars so‘rasa</Link> maqolasida bor. Boshqa o‘yinlar balansini to‘ldirish haqida umumiy ma’lumot <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida.</p>
      <h2 id="qaysi-yol-sizga-mos-keladi">Qaysi yo‘l sizga mos keladi?</h2>
      <p>Qisqa tanlov:</p>
      <ul>
        <li>To‘lov usulingiz Roblox’da ishlaydi — rasmiy <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux sahifasi</a> yoki ilova.</li>
        <li>So‘mda to‘lamoqchisiz, kartangiz rad etildi yoki Robux’ni farzandingizga sovg‘a qilmoqchisiz — Roblox Gift Card.</li>
      </ul>
      <p>Qaysi yo‘lni tanlamang, narx va paketni har safar to‘lashdan oldin rasmiy sahifada yoki botda tekshiring. Xariddan keyin esa albatta balansni ko‘ring.</p>
      <p>Roblox Gift Card’ni <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da so‘mda oling va kodni <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida o‘zingiz kiriting.</p>
    </>
  );
}

const faqUz = [
  { question: "O‘zbekistonda birinchi marta Robux olmoqchiman. Nimadan boshlay?", answer: "Akkauntga o‘zingiz kira olishingizni va uning nomini tekshirib oling. So‘ng to‘lov usulingizga qarab yo‘l tanlang: Roblox’ning rasmiy sahifasi yoki @StarsPaymee_bot’da so‘mda Gift Card." },
  { question: "UzCard yoki HUMO kartasi bilan Roblox’da to‘g‘ridan-to‘g‘ri to‘lasa bo‘ladimi?", answer: "Bu kartalar Roblox’da qabul qilinishi haqida rasmiy ma’lumot topilmadi. Karta o‘tmasa, so‘mda Gift Card olib, kodini rasmiy sahifada kiritish mumkin." },
  { question: "Roblox Gift Card’ni so‘mda qayerdan olsa bo‘ladi?", answer: "@StarsPaymee_bot’dagi Roblox Gift Card bo‘limidan. Starstg.uz menyusidagi «Roblox Gift card» havolasi ham aynan shu botga olib boradi." },
  { question: "Gift Card olish uchun Roblox parolimni berishim kerakmi?", answer: "Yo‘q, bot parol, SMS kod yoki kirish ma’lumotini so‘ramaydi. Kodni akkauntingizga o‘zingiz kirib kiritasiz." },
  { question: "Gift Card kodini qayerga kiritaman?", answer: "Faqat roblox.com/redeem sahifasiga. Manzilni o‘zingiz yozing, chatda yuborilgan havoladan foydalanmang." },
  { question: "Kodni kiritdim, lekin Robux ko‘rinmayapti. Nima qilay?", answer: "Ilovani qayta oching va kod kerakli akkauntga kiritilganini tekshiring. Muammo bot xaridiga tegishli bo‘lsa, buyurtma raqamini yozib @StarsPaymeeSupport’ga murojaat qiling." },
  { question: "Robux’ni boshqa odamga yoki farzandimga sovg‘a qilsam bo‘ladimi?", answer: "Buning eng qulay yo‘li — Gift Card. Kod oluvchining akkauntida kiritiladi. Farzandingiz uchun olsangiz, kodni u bilan birga kiriting." },
  { question: "Gift Card’ning so‘mdagi narxi qancha?", answer: "Nominallar va narxlar botda ko‘rsatiladi va o‘zgarishi mumkin, shuning uchun bu yerda raqam yozilmagan. To‘lashdan oldin narxni botda tekshiring." },
  { question: "Gift Card kodini yo‘qotib qo‘ysam yoki birovga ko‘rsatib qo‘ysam nima bo‘ladi?", answer: "Kodni boshqa odam o‘z akkauntiga kiritib yuborishi mumkin, shuning uchun uni pul kabi saqlang. Bot xaridi bo‘yicha savol bo‘lsa, buyurtma raqami bilan yordamga yozing." },
  { question: "Bepul Robux beradigan saytlar va botlar ishlaydimi?", answer: "Bunday va’dalarga ishonmang. Ular odatda akkauntingizni, kodingizni yoki pulingizni qo‘lga kiritishga urinadi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Прежде чем покупать Robux в Узбекистане, убедитесь, что можете сами войти в свой аккаунт Roblox. Дальше выберите один из двух путей. Первый — купить напрямую на официальной странице Robux или в приложении Roblox. Второй — купить Roblox Gift Card за сумы в @StarsPaymee_bot и ввести код на странице <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Оба пути заканчиваются проверкой баланса Robux.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#robux-sotib-olish-ozbekistonda-qaysi", label: "Как купить Robux в Узбекистане: с какого пути начать?" },
          { href: "#rasmiy-xarid-va-somdagi-gift", label: "Чем официальная покупка отличается от Gift Card за сумы?" },
          { href: "#xariddan-oldin-nimani-tayyorlab-qoyish", label: "Что подготовить перед покупкой?" },
          { href: "#rasmiy-yol-telefonda-robuxni-roblox", label: "Официальный путь: как купить Robux в Roblox с телефона?" },
          { href: "#somda-yol-starspaymee-botda-roblox", label: "Путь в сумах: как купить Roblox Gift Card в @StarsPaymee_bot?" },
          { href: "#gift-card-kodini-roblox-akkauntga", label: "Как ввести код Gift Card в аккаунт Roblox?" },
          { href: "#robux-balansini-qanday-tekshirasiz", label: "Как проверить баланс Robux?" },
          { href: "#xariddan-keyin-nimalarni-saqlab-qoyish", label: "Что сохранить после покупки?" },
          { href: "#birinchi-xaridda-qanday-xatolar-va", label: "Какие ошибки и обманы встречаются при первой покупке?" },
          { href: "#qaysi-yol-sizga-mos-keladi", label: "Какой путь подходит вам?" },
        ]}
      />
      <h2 id="robux-sotib-olish-ozbekistonda-qaysi">Как купить Robux в Узбекистане: с какого пути начать?</h2>
      <p>Robux — внутренняя валюта Roblox. Пополнить её на аккаунте можно двумя способами:</p>
      <ul>
        <li><b>Официальная покупка.</b> Вы платите в самом Roblox и получаете пакет Robux. Это можно сделать в приложении или на <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">странице Robux</a> в браузере.</li>
        <li><b>Gift Card.</b> Сначала вы покупаете код, потом вводите его на официальной странице Roblox, и Robux зачисляются на ваш аккаунт. В Узбекистане такую карту можно купить за сумы в @StarsPaymee_bot.</li>
      </ul>
      <p>Выбор зависит в основном от одного: есть ли у вас способ оплаты, который принимает платёжное окно Roblox. Если есть, официальный путь проще. Если нет или вы хотите платить только в сумах, удобнее Gift Card.</p>
      <p>Две вещи не зависят от выбранного пути. Аккаунт принадлежит вам, и входите в него только вы. Пароль никому не сообщается. По запросу «робуксы купить» в интернете попадаются «продавцы», которые просят пароль. Не давайте его: ни для покупки Gift Card, ни для ввода кода пароль не нужен.</p>
      <h2 id="rasmiy-xarid-va-somdagi-gift">Чем официальная покупка отличается от Gift Card за сумы?</h2>
      <p>Таблица ниже поможет выбрать путь. Цифр в колонке с ценой нет: на 9 декабря 2026 года пакеты и цены на официальной странице в этой статье не подтверждены, а цена в боте может меняться.</p>
      <CompareTable
        headers={["Критерий", "Официальная покупка (приложение или roblox.com)", "Roblox Gift Card (@StarsPaymee_bot)"]}
        rows={[
          ["Где купить", <span key="r0c1"><a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Страница Robux</a> или приложение Roblox</span>, "Раздел Roblox Gift Card в @StarsPaymee_bot"],
          ["Цена", "Пакеты и цены указаны на странице Roblox", "Номиналы и цена в сумах указаны в боте"],
          ["Оплата", "Способы видны в платёжном окне Roblox; приём UzCard и HUMO не подтверждён", "В сумах, способы — в платёжном окне бота; международная карта, криптокошелёк или VPN не нужны"],
          ["Что вы делаете", "Входите в аккаунт и выбираете пакет", <span key="r3c2">Получаете код и вводите его на <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">официальной странице redeem</a></span>],
          ["Кому удобно", "Тем, у кого есть способ оплаты, который работает в Roblox", "Тем, кто хочет платить в сумах, и родителям, которые дарят Robux ребёнку"],
        ]}
      />
      <Notice label={"Важно"}>StarsPaymee — независимый сервис и не является партнёром компании Roblox. Код вводится на собственной странице Roblox.</Notice>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="xariddan-oldin-nimani-tayyorlab-qoyish">Что подготовить перед покупкой?</h2>
      <p>Первая покупка чаще всего срывается из-за мелочей, которые не проверили заранее. До начала убедитесь в следующем:</p>
      <ul>
        <li><b>Аккаунт создан, и вы можете в него войти.</b> Логин и пароль хранит только владелец аккаунта. Если покупаете для ребёнка, входите в аккаунт вместе с ним.</li>
        <li><b>Вы точно знаете имя аккаунта.</b> От него зависит, куда попадут Robux. Если в семье несколько аккаунтов, заранее посмотрите, какой из них открыт в приложении.</li>
        <li><b>Есть устройство с браузером.</b> Код Gift Card вводится на странице <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>, для этого подойдёт и браузер телефона.</li>
        <li><b>Способ оплаты готов.</b> Для официального пути нужен способ, который виден в платёжном окне Roblox. Для пути через бот — оплата в сумах. Перед тем как платить картой онлайн, прочитайте статью о <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">безопасности карты при онлайн-оплате</Link>.</li>
        <li><b>Аккаунт защищён.</b> Аккаунт с дополнительной защитой украсть сложнее. Общий принцип объяснён в статье о <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">защите аккаунта Telegram с помощью 2FA</Link>. Точное название этой настройки в Roblox в статье не подтверждено — поищите её в настройках аккаунта.</li>
      </ul>
      <h2 id="rasmiy-yol-telefonda-robuxni-roblox">Официальный путь: как купить Robux в Roblox с телефона?</h2>
      <p>На этом пути всё происходит внутри Roblox. Названия кнопок зависят от версии приложения и устройства, поэтому ниже даны общие шаги. Ориентируйтесь на надписи на экране.</p>
      <Steps>
        <Step title={"Войдите в аккаунт"}>в приложении Roblox или на сайте roblox.com через браузер телефона.</Step>
        <Step title={"Откройте страницу Robux"}>в браузере введите адрес <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">roblox.com/upgrades/robux</a>. В приложении найдите значок Robux или раздел магазина.</Step>
        <Step title={"Выберите пакет"}>количество и цену смотрите на самой странице. В этой статье пакеты и цены не подтверждены, поэтому цифр здесь нет.</Step>
        <Step title={"Выберите способ оплаты"}>доступные способы покажет само платёжное окно. Не подтверждайте оплату, пока не проверите итоговую сумму.</Step>
        <Step title={"Подтвердите и проверьте баланс"}>как это сделать, описано ниже в отдельном разделе.</Step>
      </Steps>
      <Notice label={"Важно"}>Официальных сведений о том, принимает ли Roblox карты UzCard и HUMO, не найдено. Если карту отклонили, не пробуйте снова и снова — перейдите на путь с Gift Card за сумы.</Notice>
      <h2 id="somda-yol-starspaymee-botda-roblox">Путь в сумах: как купить Roblox Gift Card в @StarsPaymee_bot?</h2>
      <p>Здесь вы получаете не сами Robux, а код Roblox Gift Card. Потом вы сами вводите его на официальной странице. Бот не спрашивает пароль от Roblox, SMS-код или данные для входа в аккаунт.</p>
      <Steps>
        <Step title={"Откройте бот"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Ссылка «Roblox Gift card» в меню сайта Starstg.uz открывает этот же бот.</Step>
        <Step title={"Выберите раздел Roblox Gift Card"}>найдите его в списке разделов.</Step>
        <Step title={"Выберите номинал"}>доступные номиналы и цена в сумах указаны в боте. Цену вы видите до оплаты.</Step>
        <Step title={"Оплатите в сумах"}>способ оплаты выбирается в платёжном окне бота. Зарубежная карта или криптокошелёк не нужны.</Step>
        <Step title={"Получите код"}>как его получить, подскажет бот. Никому не пересылайте код и не выкладывайте его скриншот в группы или соцсети: другой человек может ввести его на своём аккаунте.</Step>
      </Steps>
      <p>Номиналы Roblox Gift Card и цены в сумах смотрите в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Цена указана в боте — перед оплатой проверьте её ещё раз.</p>
      <h2 id="gift-card-kodini-roblox-akkauntga">Как ввести код Gift Card в аккаунт Roblox?</h2>
      <p>Код вводится только на официальной странице Roblox. Пароль, SMS-код и данные для входа на этом шаге тоже никому не передаются: вы сами входите в аккаунт и вводите код.</p>
      <Steps>
        <Step title={"Откройте официальную страницу"}><a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Наберите адрес в браузере вручную и не переходите по ссылкам, которые вам прислали в чате.</Step>
        <Step title={"Проверьте, что открыт нужный аккаунт"}>особенно если телефоном пользуется вся семья. Если ввести код на чужом аккаунте, Robux уйдут туда.</Step>
        <Step title={"Введите код и подтвердите"}>точное название кнопки подтверждения в статье не подтверждено, смотрите на надпись на странице. Лучше скопировать и вставить код, чем набирать вручную: так символы не перепутаются.</Step>
        <Step title={"Прочитайте ответ страницы"}>она покажет, что было зачислено на аккаунт. Если появилась ошибка, сверьте код посимвольно и уберите лишние пробелы в начале и конце.</Step>
      </Steps>
      <p>Даже если код не вводится, не покупайте сразу новую карту. Сначала выполните проверку из следующего раздела, а при необходимости напишите в поддержку.</p>
      <h2 id="robux-balansini-qanday-tekshirasiz">Как проверить баланс Robux?</h2>
      <p>Это последний шаг любой покупки. И на официальном пути, и с Gift Card покупка не закончена, пока вы не проверили баланс.</p>
      <Steps>
        <Step title={"Обновите страницу"}>в браузере перезагрузите её, а приложение полностью закройте и откройте заново.</Step>
        <Step title={"Посмотрите на счётчик Robux"}>в зависимости от версии приложения и сайта он может находиться в разных местах. Точное название меню в статье не подтверждено, ищите значок Robux.</Step>
        <Step title={"Откройте историю покупок"}>в настройках аккаунта найдите раздел, связанный с транзакциями или покупками (его точное название не подтверждено).</Step>
        <Step title={"Сверьте имя аккаунта"}>убедитесь, что открыт именно тот аккаунт, на который вы хотели зачислить Robux.</Step>
      </Steps>
      <p>Если баланс не изменился, не торопитесь покупать повторно. На официальном пути сохраните квитанцию об оплате. Если на пути через бот возникла проблема с кодом или покупкой, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</p>
      <h2 id="xariddan-keyin-nimalarni-saqlab-qoyish">Что сохранить после покупки?</h2>
      <p>Чтобы при проблеме вам быстро помогли, несколько данных должны быть под рукой. Соберите их в одном месте в день покупки.</p>
      <CompareTable
        headers={["Что сохранить", "Официальный путь", "Путь с Gift Card"]}
        rows={[
          ["Подтверждение оплаты", "Квитанция из платёжного окна или сообщение банка", "Номер заказа в боте и чек об оплате"],
          ["Аккаунт", "Имя аккаунта, для которого сделана покупка", "Имя аккаунта, на котором введён код"],
          ["Время", "Дата и время оплаты", "Время получения и ввода кода"],
          ["Код", "—", "До ввода хранится только у вас, в секрете"],
        ]}
      />
      <p>Когда код уже введён, его скриншот никому показывать не нужно. Неиспользованный код берегите как наличные: бумажка или сообщение, где он записан, не должны попасть в чужие руки.</p>
      <h2 id="birinchi-xaridda-qanday-xatolar-va">Какие ошибки и обманы встречаются при первой покупке?</h2>
      <p>Новички чаще сталкиваются не с техническими сбоями, а с типичными ошибками:</p>
      <ul>
        <li><b>Код введён на другом аккаунте.</b> Например, на телефоне остался открытым аккаунт старшего брата, и код ушёл туда. Если перед вводом проверить имя аккаунта, такого не случится.</li>
        <li><b>Поддельная страница redeem.</b> Выглядит как Roblox, но адрес другой. Вводите код только на странице домена roblox.com.</li>
        <li><b>«Генераторы бесплатных Robux» и сообщения «раздаём коды».</b> Такие обещания обычно нацелены на ваш аккаунт, код или деньги. Похожие схемы разобраны в статье о <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">мифах про бесплатные Telegram Stars</Link>.</li>
        <li><b>«Продавец», который просит пароль или код.</b> Для покупки и ввода Gift Card не нужны ни пароль, ни SMS-код, ни код двухэтапной проверки. Кто их просит — мошенник.</li>
        <li><b>Скриншот кода разошёлся по чатам.</b> Отправить друзьям фото кода со словами «смотрите, купил» — всё равно что отдать сам код.</li>
      </ul>
      <h3>Родителям</h3>
      <p>Если ребёнок просит Robux, сделайте покупку вместе и введите код сами. Так вы увидите, что деньги ушли на нужный аккаунт, а код не попадёт в чужой чат. Заранее объясните ребёнку: любой, кто обещает Robux «бесплатно» и просит пароль или код, — мошенник. Похожие советы есть в статье <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">«Если ребёнок просит Stars»</Link>. Общие сведения о пополнении баланса в других играх — в статье <Link href="/blog/oyin-hisobini-toldirish">о пополнении игрового счёта</Link>.</p>
      <h2 id="qaysi-yol-sizga-mos-keladi">Какой путь подходит вам?</h2>
      <p>Коротко:</p>
      <ul>
        <li>Ваш способ оплаты работает в Roblox — официальная <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">страница Robux</a> или приложение.</li>
        <li>Вы хотите платить в сумах, вашу карту отклонили или вы хотите подарить Robux ребёнку — Roblox Gift Card.</li>
      </ul>
      <p>Какой бы путь вы ни выбрали, перед каждой оплатой проверяйте цену и пакет на официальной странице или в боте. А после покупки обязательно загляните в баланс.</p>
      <p>Купите Roblox Gift Card за сумы в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и сами введите код на странице <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "Хочу впервые купить Robux в Узбекистане. С чего начать?", answer: "Проверьте, что можете сами войти в аккаунт, и запомните его имя. Затем выберите путь в зависимости от способа оплаты: официальная страница Roblox или Gift Card за сумы в @StarsPaymee_bot." },
  { question: "Можно ли платить в Roblox напрямую картой UzCard или HUMO?", answer: "Официальных сведений о том, что Roblox принимает эти карты, не найдено. Если оплата не проходит, можно купить Gift Card за сумы и ввести код на официальной странице." },
  { question: "Где купить Roblox Gift Card за сумы?", answer: "В разделе Roblox Gift Card бота @StarsPaymee_bot. Ссылка «Roblox Gift card» в меню Starstg.uz ведёт в этот же бот." },
  { question: "Нужно ли сообщать пароль от Roblox, чтобы купить Gift Card?", answer: "Нет: бот не спрашивает пароль, SMS-код или данные для входа. Вы сами входите в аккаунт и вводите код." },
  { question: "Куда вводить код Gift Card?", answer: "Только на странице roblox.com/redeem. Наберите адрес сами, а не переходите по ссылке из чата." },
  { question: "Я ввёл код, но Robux не видно. Что делать?", answer: "Перезапустите приложение и проверьте, что код ввели на нужном аккаунте. Если проблема связана с покупкой в боте, напишите в @StarsPaymeeSupport и укажите номер заказа." },
  { question: "Можно ли подарить Robux другому человеку или ребёнку?", answer: "Удобнее всего сделать это через Gift Card: код вводится на аккаунте получателя. Если покупаете для ребёнка, вводите код вместе с ним." },
  { question: "Сколько стоит Gift Card в сумах?", answer: "Номиналы и цены указаны в боте и могут меняться, поэтому цифр здесь нет. Проверьте цену в боте перед оплатой." },
  { question: "Что будет, если я потеряю код Gift Card или кому-то его покажу?", answer: "Другой человек может ввести код на своём аккаунте, поэтому храните его как деньги. Если есть вопрос по покупке в боте, напишите в поддержку и укажите номер заказа." },
  { question: "Работают ли сайты и боты, которые раздают бесплатные Robux?", answer: "Не верьте таким обещаниям. Обычно их цель — ваш аккаунт, код или деньги." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Before you buy Robux in Uzbekistan, make sure you can sign in to your Roblox account. Then choose a route. You can buy directly through Roblox’s official Robux page or app. Or you can get a Roblox Gift Card in soums from @StarsPaymee_bot and redeem the code at <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Both routes end the same way: you check your Robux balance.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#robux-sotib-olish-ozbekistonda-qaysi", label: "Buying Robux in Uzbekistan: which route should you start with?" },
          { href: "#rasmiy-xarid-va-somdagi-gift", label: "Official purchase vs. a Gift Card paid in soums: what’s the difference?" },
          { href: "#xariddan-oldin-nimani-tayyorlab-qoyish", label: "What should you have ready before buying?" },
          { href: "#rasmiy-yol-telefonda-robuxni-roblox", label: "Official route: how do you buy Robux through Roblox on your phone?" },
          { href: "#somda-yol-starspaymee-botda-roblox", label: "Paying in soums: how do you get a Roblox Gift Card from @StarsPaymee_bot?" },
          { href: "#gift-card-kodini-roblox-akkauntga", label: "How do you redeem a Gift Card code on your Roblox account?" },
          { href: "#robux-balansini-qanday-tekshirasiz", label: "How do you check your Robux balance?" },
          { href: "#xariddan-keyin-nimalarni-saqlab-qoyish", label: "What should you keep after buying?" },
          { href: "#birinchi-xaridda-qanday-xatolar-va", label: "What mistakes and scams come up on a first purchase?" },
          { href: "#qaysi-yol-sizga-mos-keladi", label: "Which route is right for you?" },
        ]}
      />
      <h2 id="robux-sotib-olish-ozbekistonda-qaysi">Buying Robux in Uzbekistan: which route should you start with?</h2>
      <p>Robux is the currency used inside Roblox. There are two ways to add it to an account:</p>
      <ul>
        <li><b>Official purchase.</b> You pay on Roblox itself and get a Robux package. You can do this in the app or on the <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux page</a> in a browser.</li>
        <li><b>Gift Card.</b> You buy a code first, then redeem it on your account through Roblox’s official page. In Uzbekistan, you can buy one in soums from @StarsPaymee_bot.</li>
      </ul>
      <p>The choice mostly depends on one question: do you have a payment method that Roblox’s checkout accepts? If you do, the official route is simpler. If you don’t, or you’d rather pay in soums, a Gift Card is easier.</p>
      <p>Two things are the same on both routes. The account is yours, and only you sign in to it. And you never give anyone your password. If you search online for cheap Robux, you may find “sellers” who ask for your password. Don’t give it to them. You don’t need a password to buy a Gift Card or to redeem the code.</p>
      <h2 id="rasmiy-xarid-va-somdagi-gift">Official purchase vs. a Gift Card paid in soums: what’s the difference?</h2>
      <p>The table below will help you choose. The price column has no numbers on purpose. The packages and prices on the official page couldn’t be confirmed for this article as of 2026-12-09, and the bot’s prices can change.</p>
      <CompareTable
        headers={["Criterion", "Official purchase (app or roblox.com)", "Roblox Gift Card (@StarsPaymee_bot)"]}
        rows={[
          ["Where to buy", <span key="r0c1">The <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux page</a> or the Roblox app</span>, "The Roblox Gift Card section in @StarsPaymee_bot"],
          ["Price", "Packages and prices are shown on Roblox’s page", "Denominations and soum prices are shown in the bot"],
          ["Payment", "Methods appear at Roblox’s checkout. It’s not confirmed that UzCard and HUMO are accepted", "In soums, with methods shown on the bot’s payment screen. No international card, crypto wallet or VPN needed"],
          ["What you do", "Sign in and choose a package", <span key="r3c2">Get the code and redeem it on the <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">official redeem page</a></span>],
          ["Best for", "People whose payment method works on Roblox", "Players who want to pay in soums, and parents buying a gift for their child"],
        ]}
      />
      <Notice label={"Important"}>StarsPaymee is an independent service and not a partner of Roblox. You redeem the code on Roblox’s own page.</Notice>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="xariddan-oldin-nimani-tayyorlab-qoyish">What should you have ready before buying?</h2>
      <p>First purchases often go wrong because of small things people didn’t prepare. Check these before you start:</p>
      <ul>
        <li><b>The account exists and you can sign in.</b> Only the account owner should know the login and password. If you’re buying for your child, do the sign-in together.</li>
        <li><b>You know the exact account name.</b> The Robux goes to whichever account is open. If your family has several accounts, check which one is open in the app first.</li>
        <li><b>You have a device with a browser.</b> Gift Card codes are redeemed at <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. A phone browser works fine.</li>
        <li><b>Your payment method is ready.</b> On the official route, you need a method that Roblox’s checkout shows. On the bot route, you pay in soums. Before using a card online, read our guide to <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety when paying online</Link>.</li>
        <li><b>The account is protected.</b> An account with extra protection turned on is harder to steal. The general idea is explained in <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">protecting your Telegram account with 2FA</Link>. We couldn’t confirm the exact name of this setting in Roblox, so look for it in your account settings.</li>
      </ul>
      <h2 id="rasmiy-yol-telefonda-robuxni-roblox">Official route: how do you buy Robux through Roblox on your phone?</h2>
      <p>This route happens entirely on Roblox. Button names can differ between app versions and devices. So these are general steps, and you should follow what your screen actually says.</p>
      <Steps>
        <Step title={"Sign in to your account"}>in the Roblox app or at roblox.com in your phone’s browser.</Step>
        <Step title={"Open the Robux page"}>type <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">roblox.com/upgrades/robux</a> into the browser. In the app, look for the Robux icon or the store section.</Step>
        <Step title={"Choose a package"}>check the amount and price on the page itself. Packages and prices couldn’t be confirmed for this article, so no figures are given here.</Step>
        <Step title={"Choose a payment method"}>the checkout screen shows which methods you can use. Read the final total before you confirm.</Step>
        <Step title={"Confirm and check your balance"}>the steps for checking are in their own section below.</Step>
      </Steps>
      <Notice label={"Important"}>We found no official information on whether Roblox accepts UzCard or HUMO cards. If your card is declined, stop trying again and again. Switch to the Gift Card route and pay in soums.</Notice>
      <h2 id="somda-yol-starspaymee-botda-roblox">Paying in soums: how do you get a Roblox Gift Card from @StarsPaymee_bot?</h2>
      <p>On this route you don’t get Robux directly. You get a Roblox Gift Card code, and then you redeem it yourself on the official page. The bot never asks for your Roblox password, an SMS code or your sign-in details.</p>
      <Steps>
        <Step title={"Open the bot"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. The “Roblox Gift card” menu link on Starstg.uz opens the same bot.</Step>
        <Step title={"Pick the Roblox Gift Card section"}>find Roblox Gift Card in the list of sections.</Step>
        <Step title={"Choose a denomination"}>the bot shows the available denominations and their prices in soums. You see the price before you pay.</Step>
        <Step title={"Pay in soums"}>choose a payment method on the bot’s payment screen. You don’t need a foreign card or a crypto wallet.</Step>
        <Step title={"Get your code"}>the bot tells you how to collect it. Don’t send the code to anyone, and don’t post a screenshot of it in a group or on social media. Someone else could redeem it on their own account.</Step>
      </Steps>
      <p>You can check Roblox Gift Card denominations and soum prices in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. The bot shows the price, so check it once more before you pay.</p>
      <h2 id="gift-card-kodini-roblox-akkauntga">How do you redeem a Gift Card code on your Roblox account?</h2>
      <p>You redeem the code only on Roblox’s official page. At this step too, no one gets your password, SMS code or sign-in details. You sign in to your own account and enter the code yourself.</p>
      <Steps>
        <Step title={"Open the official page"}><a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Type the address into your browser yourself. Don’t tap a link someone sent you in a chat.</Step>
        <Step title={"Check that you’re in the right account"}>this matters most when several family members share one phone. A code redeemed on the wrong account sends the Robux to that account.</Step>
        <Step title={"Enter the code and confirm"}>we couldn’t confirm the exact name of the confirm button, so follow the label on the page. Copying and pasting the code instead of typing it helps you avoid mixing up characters.</Step>
        <Step title={"Read what the page tells you"}>it shows what was added to the account. If you get an error, compare the code character by character. Also remove any extra spaces at the start or end.</Step>
      </Steps>
      <p>If the code won’t redeem, don’t buy a new card straight away. Do the checks below first, and contact support if you need to.</p>
      <h2 id="robux-balansini-qanday-tekshirasiz">How do you check your Robux balance?</h2>
      <p>This is the last step of every purchase. Whichever route you took, don’t count the purchase as finished until you’ve checked the balance.</p>
      <Steps>
        <Step title={"Refresh"}>reload the page in your browser, or fully close the app and open it again.</Step>
        <Step title={"Find the Robux counter"}>where it appears can depend on the app or site version. We couldn’t confirm the exact menu name, so look for the Robux icon.</Step>
        <Step title={"Open your purchase history"}>in your account settings, find the section for transactions or purchases. We couldn’t confirm its exact name either.</Step>
        <Step title={"Compare the account name"}>make sure the open account is the one you meant to add Robux to.</Step>
      </Steps>
      <p>If the balance doesn’t change, don’t rush to buy again. On the official route, keep your payment receipt. On the bot route, if something is wrong with the code or the purchase, write down your order number and contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="xariddan-keyin-nimalarni-saqlab-qoyish">What should you keep after buying?</h2>
      <p>If something goes wrong, support can help faster when you have a few details on hand. Put them together on the day you buy.</p>
      <CompareTable
        headers={["What to keep", "Official route", "Gift Card route"]}
        rows={[
          ["Proof of payment", "The checkout receipt or your bank notification", "Your order number in the bot and the payment receipt"],
          ["Account", "The name of the account you bought for", "The name of the account you redeemed the code on"],
          ["Time", "Date and time of payment", "When you received the code and when you redeemed it"],
          ["Code", "—", "Keep it private and to yourself until you redeem it"],
        ]}
      />
      <p>Once the code is redeemed, you don’t need to share a screenshot of it. Treat an unused code like cash. Make sure any note or message with the code on it stays out of other people’s hands.</p>
      <h2 id="birinchi-xaridda-qanday-xatolar-va">What mistakes and scams come up on a first purchase?</h2>
      <p>New players are more likely to run into simple mistakes than technical problems:</p>
      <ul>
        <li><b>The code went to the wrong account.</b> For example, an older brother’s account was still open on the phone, and the code was redeemed there. You can avoid this by checking the account name before you redeem.</li>
        <li><b>A fake redeem page.</b> It looks like Roblox, but the address is different. Only enter your code on a page at the roblox.com domain.</li>
        <li><b>“Free Robux” generators and “we’ll give you a code” messages.</b> Offers like these usually target your account, your code or your money. Similar schemes are covered in our article on <Link href="/blog/bepul-telegram-stars-firibgarlik-afsonalar">myths about free Telegram Stars</Link>.</li>
        <li><b>A “seller” who asks for your password or a code.</b> You don’t need a password, SMS code or two-step verification code to buy or redeem a Gift Card. Anyone who asks for one is a scammer.</li>
        <li><b>A screenshot of the code got shared.</b> Sending friends a photo of the code to show it off is the same as giving the code away.</li>
      </ul>
      <h3>For parents</h3>
      <p>If your child asks for Robux, buy it together and redeem the code yourself. That way you see the money reach the right account, and the code never ends up in a stranger’s chat. Explain to your child ahead of time that anyone who promises “free” Robux and asks for a password or code is a scammer. You’ll find related tips in <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">if your child asks for Stars</Link>. For general information on topping up other games, see <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <h2 id="qaysi-yol-sizga-mos-keladi">Which route is right for you?</h2>
      <p>The quick version:</p>
      <ul>
        <li>If your payment method works on Roblox, use the official <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux page</a> or the app.</li>
        <li>If you want to pay in soums, your card was declined, or you want to give Robux to your child, get a Roblox Gift Card.</li>
      </ul>
      <p>Whichever route you choose, check the price and package on the official page or in the bot every time before you pay. After buying, always check your balance.</p>
      <p>Get a Roblox Gift Card in soums from <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, then redeem the code yourself at <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>.</p>
    </>
  );
}

const faqEn = [
  { question: "I want to buy Robux for the first time in Uzbekistan. Where do I start?", answer: "Make sure you can sign in to your account and know its exact name. Then choose a route based on how you can pay: Roblox’s official page, or a Gift Card paid in soums from @StarsPaymee_bot." },
  { question: "Can I pay on Roblox directly with an UzCard or HUMO card?", answer: "We found no official information confirming that Roblox accepts these cards. If your card doesn’t work, you can buy a Gift Card in soums and redeem the code on the official page." },
  { question: "Where can I buy a Roblox Gift Card in soums?", answer: "In the Roblox Gift Card section of @StarsPaymee_bot. The “Roblox Gift card” link in the Starstg.uz menu takes you to the same bot." },
  { question: "Do I have to give my Roblox password to get a Gift Card?", answer: "No. The bot never asks for a password, SMS code or sign-in details. You sign in to your own account and redeem the code yourself." },
  { question: "Where do I enter the Gift Card code?", answer: "Only on roblox.com/redeem. Type the address yourself rather than tapping a link someone sent you in a chat." },
  { question: "I redeemed the code, but I can’t see the Robux. What should I do?", answer: "Restart the app and make sure the code went to the right account. If the problem is with a purchase from the bot, contact @StarsPaymeeSupport with your order number." },
  { question: "Can I give Robux to someone else or to my child?", answer: "A Gift Card is the easiest way to do it, because the code is redeemed on the recipient’s account. If it’s for your child, redeem it together." },
  { question: "How much does a Gift Card cost in soums?", answer: "The bot shows the denominations and prices, and they can change, so no figures are given here. Check the price in the bot before you pay." },
  { question: "What happens if I lose my Gift Card code or show it to someone?", answer: "Another person could redeem it on their own account, so look after it like cash. For questions about a purchase from the bot, contact support with your order number." },
  { question: "Do websites and bots that give away free Robux actually work?", answer: "Don’t trust promises like these. They’re usually trying to get hold of your account, your code or your money." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  keywords: ["robux sotib olish uzbekistan","robux sotib olish","robuks olish","robux so‘mda","roblox gift card sotib olish","roblox gift card o‘zbekistonda","robux qanday olinadi","roblox redeem kod kiritish","купить робуксы в Узбекистане","робукс сотиб олиш","Roblox gift card купить в Узбекистане","как купить Robux в Узбекистане"],
  howToSteps: [
    { name: "Akkauntga kiring", text: "Roblox ilovasida yoki telefon brauzerida roblox.com saytida." },
    { name: "Robux sahifasini oching", text: "brauzerda roblox.com/upgrades/robux manzilini yozing. Ilovada Robux belgisi yoki do‘kon bo‘limini qidiring." },
    { name: "Paketni tanlang", text: "miqdor va narxni sahifaning o‘zidan o‘qing. Bu maqolada paketlar va narxlar tasdiqlanmagan, shuning uchun raqam berilmagan." },
    { name: "To‘lov usulini tanlang", text: "qaysi usullar mavjudligini to‘lov oynasining o‘zi ko‘rsatadi. Yakuniy summani o‘qimasdan tasdiqlamang." },
    { name: "Tasdiqlang va balansni tekshiring", text: "tekshirish tartibi pastda, alohida bo‘limda berilgan." },
  ],
  locales: {
    uz: {
      title: "Robux sotib olish O‘zbekistonda: birinchi xarid nimadan boshlanadi?",
      excerpt: "Robux sotib olish O‘zbekistonda ikki yo‘l bilan boshlanadi: Roblox’ning rasmiy sahifasi yoki @StarsPaymee_bot’da so‘mda olinadigan Gift Card. Maqolada tayyorgarlik, kodni kiritish va balansni tekshirish qadamlari bor.",
      metaTitle: "Robux sotib olish O‘zbekistonda",
      metaDescription: "Robux sotib olish O‘zbekistonda ikki yo‘l bilan boshlanadi: Roblox’ning rasmiy sahifasi yoki @StarsPaymee_bot’da so‘mda olinadigan Gift Card.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Как купить Robux в Узбекистане: с чего начать первую покупку?",
      excerpt: "Купить Robux в Узбекистане можно двумя путями: на официальной странице Roblox или через Gift Card за сумы в @StarsPaymee_bot. В статье — подготовка, ввод кода и проверка баланса.",
      metaTitle: "Как купить Robux в Узбекистане",
      metaDescription: "Купить Robux в Узбекистане можно двумя путями: на официальной странице Roblox или через Gift Card за сумы в @StarsPaymee_bot.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How to Buy Robux in Uzbekistan: Where to Start Your First Purchase",
      excerpt: "There are two ways to buy Robux in Uzbekistan: Roblox’s official page, or a Roblox Gift Card paid in soums via @StarsPaymee_bot. This guide covers preparation, redeeming the code and checking your balance.",
      metaTitle: "How to Buy Robux in Uzbekistan",
      metaDescription: "There are two ways to buy Robux in Uzbekistan: Roblox’s official page, or a Roblox Gift Card paid in soums via @StarsPaymee_bot.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
