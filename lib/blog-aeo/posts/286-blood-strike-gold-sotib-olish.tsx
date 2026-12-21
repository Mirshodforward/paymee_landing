import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "blood-strike-gold-sotib-olish";

/**
 * Blood Strike donat Uzbekistan — Gold olishning 7 qadami
 *
 * Avtoblogyoz yasagan maqola (2026-12-21): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Blood Strike o‘yinchisi birinchi marta Gold sotib olish tartibini «blood strike donat uzbekistan» so‘rovi bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-21):
 *   https://www.blood-strike.com/
 *   https://pay.neteasegames.com/BloodStrike/topup
 *   https://www.blood-strike.com/news/update/20241218/39377_1200721.html
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>«Blood Strike donat Uzbekistan» deb qidirayotgan bo‘lsangiz, birinchi xaridda avval o‘yin profilingizdagi UID va nikni tekshiring. Keyin kerakli Gold paketini tanlang va to‘lov usuli uchun haqni qo‘shgan holda jami summani ko‘ring. To‘lovdan so‘ng o‘yindagi yangi balansni oldingi qoldiq bilan solishtiring.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#blood-strike-donat-uzbekistan-xaridni", label: "Blood Strike donat Uzbekistan — xaridni nimadan boshlash kerak?" },
          { href: "#starspaymee-orqali-xarid-qilishda-qanday", label: "StarsPaymee orqali xarid qilishda qanday xavf bor?" },
          { href: "#blood-strike-gold-qanday-sotib", label: "Blood Strike Gold qanday sotib olinadi? 7 qadam" },
          { href: "#uid-kiritganda-nik-chiqmasa-nima", label: "UID kiritganda nik chiqmasa, nima qilish kerak?" },
          { href: "#qancha-gold-kerak-va-qaysi", label: "Qancha Gold kerak va qaysi paketni tanlash ma’qul?" },
          { href: "#click-payme-yoki-humo-orqali", label: "Click, Payme yoki HUMO orqali qancha to‘laysiz?" },
          { href: "#gold-balansga-tushganini-qanday-tekshirasiz", label: "Gold balansga tushganini qanday tekshirasiz?" },
          { href: "#pul-yechildi-lekin-blood-strike", label: "Pul yechildi, lekin Blood Strike Gold kelmadi — nima qilasiz?" },
        ]}
      />
      <h2 id="blood-strike-donat-uzbekistan-xaridni">Blood Strike donat Uzbekistan — xaridni nimadan boshlash kerak?</h2>
      <p>Blood Strike’ni oching va Gold tushishi kerak bo‘lgan akkauntga kirganingizni tekshiring. O‘yin profilingizdagi o‘yinchi ID’sini (UID), o‘yinchi nomini (nikni) va hozirgi Gold balansini yozib oling.</p>
      <p>UID buyurtmani kerakli akkauntga yuborish uchun ishlatiladi. Nik esa oluvchini tekshirishga yordam beradi. Boshlang‘ich balansni bilsangiz, xariddan keyin hisobingizga qancha Gold qo‘shilganini aniqlay olasiz.</p>
      <p>Masalan, telefoningizda o‘zingiz va ukangiz alohida akkauntlarda o‘ynasangiz, oldin saqlab qo‘yilgan UID ukangizga tegishli bo‘lishi mumkin. Shuning uchun raqamni aynan hozir Gold olmoqchi bo‘lgan profilingizdan ko‘chiring.</p>
      <p>Paket tanlashdan oldin yana uchta ma’lumotni aniqlang.</p>
      <ul>
        <li>O‘yinda olmoqchi bo‘lgan buyumingiz qancha Gold turadi?</li>
        <li>Hozirgi balansingizni hisobga olganda yana qancha Gold kerak?</li>
        <li>Xarid uchun ko‘pi bilan qancha so‘m sarflay olasiz?</li>
      </ul>
      <p>Turli o‘yinlarda hisobni to‘ldirish uchun kerak bo‘ladigan ma’lumotlar farq qiladi. <Link href="/blog/oyin-hisobini-toldirish">O‘yin hisobini to‘ldirish qo‘llanmasida</Link> umumiy tartib tushuntirilgan. Quyidagi qadamlar StarsPaymee Mini App’idagi Blood Strike bo‘limiga tegishli.</p>
      <h2 id="starspaymee-orqali-xarid-qilishda-qanday">StarsPaymee orqali xarid qilishda qanday xavf bor?</h2>
      <p>StarsPaymee mustaqil xizmat. U NetEase’ning rasmiy to‘ldirish kanali yoki hamkori hisoblanmaydi.</p>
      <Notice label={"Muhim"}>Blood Strike uchun rasmiy xarid yo‘llari o‘yin ichidagi do‘kon va <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">NetEase to‘ldirish markazi</a> bo‘lib, NetEase <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">2024-yil 18-dekabrdagi e’lonida</a> uchinchi tomon orqali ruxsatsiz deb gumon qilingan to‘ldirishlardan olingan barcha Gold yoki buyumlar olib qo‘yilishi, akkaunt vaqtincha yoki butunlay bloklanishi mumkinligini bildirgan.</Notice>
      <p><a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">Blood Strike rasmiy saytida</a> to‘ldirish markaziga olib boradigan «TOP UP» tugmasi mavjud. NetEase o‘yinchilarga faqat rasmiy kanallardan foydalanishni tavsiya qiladi.</p>
      <p>Quyidagi tugma nomlari, to‘lov usullari va yetkazish tartibi StarsPaymee taqdim etgan ma’lumotlarga asoslangan. Mini App shartlari bo‘yicha ma’lumotlar 2026-yil 9-dekabrda, NetEase manbalari 2026-yil 21-dekabrda tekshirilgan.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="blood-strike-gold-qanday-sotib">Blood Strike Gold qanday sotib olinadi? 7 qadam</h2>
      <p>StarsPaymee’da Blood Strike Gold Telegram ichidagi Mini App orqali sotiladi. Oluvchini ko‘rsatish uchun o‘yinchi UID’si yetarli. O‘yin paroli, SMS kodi yoki akkauntga kirish huquqi so‘ralmaydi.</p>
      <Steps>
        <Step title={"Blood Strike bo‘limini oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali Mini App’ga kiring. O‘yinlar ro‘yxatidan Blood Strike’ni tanlang. «Bu o‘yin hozircha mavjud emas» degan xabar chiqsa, to‘lov qilmang.</Step>
        <Step title={"Oluvchini tekshiring"}>o‘yin profilingizdagi UID’ni kiriting va «ID ni tekshirish» tugmasini bosing. Nik chiqsa, uni o‘yindagi nom bilan solishtiring. «Bu o‘yinda nik tekshirilmaydi» yozuvi chiqsa, UID’ni raqamma-raqam tekshiring.</Step>
        <Step title={"Gold paketini tanlang"}>«Paketni tanlang» oynasida mavjud Gold miqdorlari va so‘mdagi narxlarni ko‘ring. «Boshqa paketlar» tugmasi ko‘rinsa, qolgan variantlarni ham solishtiring.</Step>
        <Step title={"Buyurtmani tekshiring"}>«Buyurtmani tasdiqlang» oynasida paket miqdori, narxi va tanlangan usulga qarab «To‘lov haqi» qatorini ko‘ring. «Promokod (bo‘lsa)» maydoni StarsPaymee promokodi uchun ajratilgan.</Step>
        <Step title={"To‘lov usulini tanlang"}>«QR code bilan to‘lash», Click SuperApp, Payme, Uzum Bank, Paynet yoki bot balansidan foydalaning. QR uchun faqat UzCard yoki HUMO kartasi bilan aynan ko‘rsatilgan summani o‘tkazing.</Step>
        <Step title={"Buyurtma natijasini kuting"}>Mini App’da «To‘lov avtomatik aniqlanadi — paket darhol yuboriladi» degan yozuv chiqadi. Yetkazish vaqtini buyurtma oynasidan ko‘ring. Oynani yopsangiz ham buyurtma davom etadi va natija botga keladi.</Step>
        <Step title={"O‘yin balansini solishtiring"}>buyurtmada ko‘rsatgan UID’ga tegishli akkauntni oching. Oldingi qoldiqqa xarid qilingan Gold miqdorini qo‘shib, natijani o‘yindagi balans bilan taqqoslang.</Step>
      </Steps>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Blood Strike Gold paketlarini ko‘rish</a></p>
      <h2 id="uid-kiritganda-nik-chiqmasa-nima">UID kiritganda nik chiqmasa, nima qilish kerak?</h2>
      <p>«ID ni tekshirish» tugmasini bosganingizdan keyin Mini App’da chiqqan xabarga qarang. Nik ko‘rinmaganda qanday yo‘l tutish kerakligi aynan shu xabarga bog‘liq.</p>
      <CompareTable
        headers={["Mini App’dagi natija", "Nimani tekshirasiz?", "Keyingi amal"]}
        rows={[
          ["Kerakli o‘yinchining niki chiqdi", "Nik va UID o‘yin profiliga mosligini", "Mos bo‘lsa, paket tanlang"],
          ["Boshqa o‘yinchining niki chiqdi", "Kiritilgan UID va ochiq turgan akkauntni", "Sababini aniqlamaguncha to‘lamang"],
          ["«Bu o‘yinda nik tekshirilmaydi» yozuvi chiqdi", "UID’dagi barcha raqamlarni", "To‘liq mos kelsa, davom eting"],
          ["UID’da xato topdingiz", "Almashgan yoki tushib qolgan raqamni", "ID’ni tuzatib, qayta tekshiring"],
          ["Boshqa xato xabari chiqdi", "Xabarda ko‘rsatilgan sababni", "Muammo hal bo‘lguncha xaridni to‘xtating"],
        ]}
      />
      <p>UID’ni qo‘lda tekshirayotganda faqat boshidagi va oxiridagi raqamlarga qarash yetarli emas. O‘rtadagi ikkita raqamning o‘rni almashgan bo‘lishi mumkin.</p>
      <p>Telefoningizda o‘yin bilan Telegram orasida almashib, raqamlarni kichik guruhlarga bo‘lib solishtiring. Avval boshidagi, keyin o‘rtasidagi, so‘ng oxiridagi raqamlarni tekshiring.</p>
      <p>Do‘stingizga Gold olayotgan bo‘lsangiz, undan o‘z profilidagi UID’ni yuborishini so‘rang. Mini App’da nik chiqsa, do‘stingizga shu nomni aytib, tasdiqlatib oling. Nik chiqmasa, kiritilgan ID’ni birgalikda tekshiring.</p>
      <Notice label={"Muhim"}>StarsPaymee Mini App ogohlantirishiga ko‘ra, noto‘g‘ri ID’ga yuborilgan to‘ldirish qaytarilmaydi.</Notice>
      <p>UID to‘g‘ri ekaniga ishonchingiz komil bo‘lmasa, to‘lovni keyinga qoldiring. Akkauntni tekshirish uchun boshqa odamga parol yoki tasdiqlash kodini yubormang.</p>
      <h2 id="qancha-gold-kerak-va-qaysi">Qancha Gold kerak va qaysi paketni tanlash ma’qul?</h2>
      <p>Blood Strike Gold’ning so‘mdagi narxi botda ko‘rsatiladi. Amaldagi paketlar ro‘yxatini Mini App’dagi «Paketni tanlang» oynasidan ko‘rasiz.</p>
      <p>Paketlarni solishtirishdan oldin o‘yindagi buyum narxidan mavjud Gold balansingizni ayiring.</p>
      <p><b>Yetishmayotgan Gold = buyum narxi − hozirgi balans.</b></p>
      <p>Masalan, sizga kerakli buyum shartli ravishda 300 Gold turadi. Hisobingizda 80 Gold bor. Xarid uchun yana 300 − 80 = <b>220 Gold</b> kerak bo‘ladi.</p>
      <p>Quyidagi jadvaldagi miqdorlar hisoblashni tushuntirish uchun berilgan shartli misollardir.</p>
      <CompareTable
        headers={["Buyum narxi", "Hozirgi balans", "Yana qancha kerak?"]}
        rows={[
          ["300 Gold", "0 Gold", "300 Gold"],
          ["300 Gold", "80 Gold", "220 Gold"],
          ["300 Gold", "250 Gold", "50 Gold"],
          ["300 Gold", "300 Gold", "Qo‘shimcha xarid kerak emas"],
          ["300 Gold", "350 Gold", "Qo‘shimcha xarid kerak emas"],
        ]}
      />
      <p>Agar 220 Gold yetishmasa, Mini App’da shu ehtiyojni qoplaydigan paketlarni toping. Aynan 220 Gold paketi sotuvda bo‘lishi shart emas.</p>
      <p>Mos paketlarning har biri uchun ikkita qiymatni solishtiring — qancha so‘m to‘laysiz va buyumni olganingizdan keyin qancha Gold qoladi.</p>
      <p>Masalan, shartli ravishda 300 Gold olsangiz, oldingi 80 Gold bilan jami 380 Gold yig‘iladi. Buyumga 300 Gold sarflaganingizdan keyin hisobingizda 80 Gold qoladi. Bu misoldagi paket miqdori Mini App’da aynan shunday taklif borligini anglatmaydi.</p>
      <h3>Paket nomida BC yoki Level Up yozilgan bo‘lsa</h3>
      <p>BC mahalliy savdoda uchraydigan yozuv. O‘yindagi valyuta Gold deb ataladi. Paket nomidagi raqamlarni qanday solishtirish <Link href="/blog/blood-strike-bc-nima-gold">Blood Strike BC va Gold farqi</Link> maqolasida tushuntirilgan.</p>
      <p>Mini App ro‘yxatida <b>Level Up</b> paketi bo‘lsa, uning shartini o‘qing. StarsPaymee ma’lumotiga ko‘ra, har bir Level Up paketi akkauntga bir marta beriladi. Oldin shu paketni olgan bo‘lsangiz, qayta to‘lashdan avval buyurtma shartlarini aniqlashtiring.</p>
      <p>Strike Pass yoki boshqa mahsulotni qidirayotgan bo‘lsangiz, uning mavjudligini Mini App ro‘yxatidan tekshiring.</p>
      <h2 id="click-payme-yoki-humo-orqali">Click, Payme yoki HUMO orqali qancha to‘laysiz?</h2>
      <p>Kartangizda qancha mablag‘ bo‘lishi kerakligini «Buyurtmani tasdiqlang» oynasidagi jami summadan bilib olasiz. Paket narxiga tanlangan to‘lov usuli uchun haq qo‘shilishi mumkin.</p>
      <p>StarsPaymee Mini App’ining to‘lov shartlari 2026-yil 9-dekabrda tekshirilgan.</p>
      <CompareTable
        headers={["To‘lov usuli", "Usul uchun haq", "To‘lashdan oldin tekshiring"]}
        rows={[
          ["QR code bilan to‘lash", "Yo‘q", "UzCard yoki HUMO kartasi va aniq summa"],
          ["Click SuperApp", "Bor", "«To‘lov haqi» qatori va jami summa"],
          ["Payme", "Bor", "Tasdiqlash oynasidagi yakuniy summa"],
          ["Uzum Bank", "Bor", "Paket narxi va qo‘shilgan haq"],
          ["Paynet", "Bor", "Ilova yoki terminal orqali to‘lanadigan summa"],
          ["Balansdan to‘lash", "Yo‘q", "Bot balansidagi mablag‘ yetarliligi"],
        ]}
      />
      <p>Masalan, bir xil Gold paketini QR va Payme orqali olish variantlarini solishtiryapsiz. Payme tanlanganda «To‘lov haqi» qatorini ham hisobga oling. QR uchun esa usul haqi olinmaydi.</p>
      <p>Byudjetingiz cheklangan bo‘lsa, paket narxi unga mos kelgan taqdirda ham tasdiqlash oynasidagi jami summani tekshiring. Qo‘shimcha haq hisobiga xarajat rejangizdan oshib ketishi mumkin.</p>
      <p>«Promokod (bo‘lsa)» maydoniga StarsPaymee promokodi kiritiladi. Promokodingiz bo‘lmasa, chegirmani hisobga qo‘shmasdan xarajatni rejalashtiring.</p>
      <h3>UzCard yoki HUMO bilan QR orqali to‘lash</h3>
      <p>QR-kodni boshqa telefonga yuborishingiz shart emas. Uni o‘z telefoningizga saqlab, bank ilovasidagi QR skaneri orqali ochishingiz mumkin.</p>
      <Steps>
        <Step title={"QR-kodni saqlang"}>«QR code bilan to‘lash» usulini tanlab, buyurtma uchun chiqarilgan kodni telefoningizga saqlang.</Step>
        <Step title={"Bank ilovasini oching"}>QR skaneriga kirib, «Galereya» orqali saqlangan kodni tanlang.</Step>
        <Step title={"Kartani tekshiring"}>UzCard yoki HUMO kartasidan foydalanayotganingizga ishonch hosil qiling.</Step>
        <Step title={"Summani solishtiring"}>bank ilovasidagi summa Mini App ko‘rsatgan qiymatga aynan mos kelishi kerak.</Step>
        <Step title={"To‘lovni tasdiqlang"}>summa va buyurtma ma’lumotlari mos kelgach, pulni o‘tkazing.</Step>
      </Steps>
      <p><b>QR orqali to‘laganda summani yaxlitlamang.</b> Boshqa summa o‘tkazilsa, StarsPaymee tizimi to‘lovni avtomatik aniqlamaydi.</p>
      <p>QR-kod muddati tugagan va hali pul o‘tkazmagan bo‘lsangiz, yangi buyurtma oching. Eski QR-kod bilan to‘lamang. Pul allaqachon yechilgan bo‘lsa, avval mavjud buyurtma holatini aniqlang.</p>
      <p>StarsPaymee ma’lumotiga ko‘ra, xarid uchun xalqaro karta va VPN kerak emas. Kartangizdan foydalanayotganda <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lov xavfsizligi bo‘yicha tavsiyalar</Link> ham qo‘l keladi.</p>
      <h2 id="gold-balansga-tushganini-qanday-tekshirasiz">Gold balansga tushganini qanday tekshirasiz?</h2>
      <p>Mini App to‘lovni avtomatik aniqlagach, paketni yuborish boshlanadi. Taxminiy yetkazish vaqti buyurtma oynasida ko‘rsatiladi.</p>
      <p>Oynani ochiq saqlashingiz shart emas. Telegram’dagi boshqa suhbatga o‘tsangiz ham buyurtma davom etadi. Natija @StarsPaymee_bot orqali xabar sifatida keladi.</p>
      <p>Xabarni olgach, o‘yinga qayting. Balansni tekshirishda xarid va tekshiruv orasida sarflagan Gold’ingizni ham hisobga oling.</p>
      <p><b>Kutiladigan balans = oldingi Gold + xarid qilingan Gold − orada sarflangan Gold.</b></p>
      <p>Masalan, xariddan oldin hisobingizda 80 Gold bor edi. Shartli misolda hisobga yana 300 Gold qo‘shildi.</p>
      <CompareTable
        headers={["Xariddan keyingi holat", "Hisob", "Kutiladigan balans"]}
        rows={[
          ["Hech narsa sotib olmadingiz", "80 + 300", "380 Gold"],
          ["50 Gold sarfladingiz", "80 + 300 − 50", "330 Gold"],
          ["300 Gold sarfladingiz", "80 + 300 − 300", "80 Gold"],
        ]}
      />
      <p>Oxirgi holatda balans xariddan oldingi qiymatga qaytadi. Faqat eski va yangi qoldiqni solishtirsangiz, Gold kelmagandek tuyulishi mumkin. Orada sotib olgan buyumingizni ham hisobga kiriting.</p>
      <p>Birinchi xaridda Gold tushganini tekshirib olguncha uni sarflamay tursangiz, hisoblash osonroq bo‘ladi.</p>
      <p>Do‘stingiz uchun buyurtma bergan bo‘lsangiz, balansni u o‘z akkauntida tekshiradi. Buyurtmaga kiritilgan UID bilan do‘stingiz ochgan profilning UID’si bir xil ekanini tasdiqlang.</p>
      <h2 id="pul-yechildi-lekin-blood-strike">Pul yechildi, lekin Blood Strike Gold kelmadi — nima qilasiz?</h2>
      <p>Pul yechilgan bo‘lsa, buyurtma holati aniqlashguncha shu paket uchun takroran to‘lov qilmang. Avval to‘lov va oluvchi ma’lumotlarini tekshiring.</p>
      <Steps>
        <Step title={"Bot xabarlarini ko‘ring"}>buyurtma natijasi kelganini va yetkazish uchun qanday vaqt ko‘rsatilganini aniqlang.</Step>
        <Step title={"UID’ni solishtiring"}>buyurtmaga kiritilgan raqam bilan o‘yinda ochiq turgan profilning UID’sini taqqoslang.</Step>
        <Step title={"Paket miqdorini tekshiring"}>qancha Gold buyurtma qilganingizni va orada qancha sarflaganingizni hisoblang.</Step>
        <Step title={"Yechilgan summani tekshiring"}>bank ilovasidagi to‘lovni Mini App ko‘rsatgan jami summa bilan solishtiring. QR ishlatgan bo‘lsangiz, farq bor-yo‘qligiga qarang.</Step>
        <Step title={"Yordamga yozing"}>StarsPaymee Mini App ko‘rsatmasiga ko‘ra, Gold 5 daqiqa ichida yetkazilmasa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> manziliga murojaat qiling.</Step>
      </Steps>
      <p>Yordamga murojaat qilish uchun belgilangan 5 daqiqalik muddat 2026-yil 9-dekabrda tekshirilgan. Buyurtmangizning taxminiy yetkazish vaqtini esa o‘z oynasidan ko‘ring.</p>
      <p>Murojaatni quyidagi namunaga moslab yozishingiz mumkin.</p>
      <Notice label={"Muhim"}>Assalomu alaykum. Blood Strike Gold uchun to‘lov qildim. Buyurtma raqamim — [raqam]. Tanlagan paketim — [miqdor] Gold. Pul yechildi, lekin o‘yin balansim o‘zgarmadi. UID’ni qayta tekshirdim. Buyurtma holatini tekshirib bera olasizmi?</Notice>
      <p>QR orqali boshqa summa o‘tkazgan bo‘lsangiz yoki UID’da xato topgan bo‘lsangiz, buni ham xabarda ko‘rsating. O‘yin paroli, SMS tasdiqlash kodi va bank kartangizning maxfiy ma’lumotlarini yubormang.</p>
      <p>Birinchi buyurtmani hali boshlamagan bo‘lsangiz, paketlarni ko‘rishdan oldin UID va joriy Gold qoldig‘ini tayyorlab qo‘ying. To‘lovni tasdiqlashdan avval oluvchi, paket va jami summani yana bir bor solishtiring.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Blood Strike Gold paketlarini ko‘rish</a></p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://www.blood-strike.com/", label: "BloodStrike, NetEase Games’ fast-paced battle royale FPS is now on mobile!" },
          { href: "https://pay.neteasegames.com/BloodStrike/topup", label: "GamesClub - Secure Game Top Up & Online Game Recharge" },
          { href: "https://www.blood-strike.com/news/update/20241218/39377_1200721.html", label: "Crackdown on Unauthorized Third-Party Top-Up and Refund Abuse" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Birinchi marta donat qilaman. Qaysi tartibda paket, profil va summani tekshiraman?", answer: "Avval UID va nik orqali Gold oluvchini aniqlang. Keyin yetishmayotgan Gold miqdoriga mos paketni tanlab, to‘lov usuli haqi bilan birga qancha so‘m chiqishini tekshiring. Xariddan keyin o‘yindagi qoldiqni solishtiring." },
  { question: "Blood Strike Gold olish uchun faqat UID yetarlimi?", answer: "Ha, StarsPaymee’da oluvchini aniqlash uchun o‘yinchi ID’si yetadi. Parol, SMS kodi yoki akkauntingizga kirish huquqini berishingiz talab qilinmaydi." },
  { question: "«ID ni tekshirish» tugmasini bosdim, lekin nik chiqmadi. Nima qilaman?", answer: "«Bu o‘yinda nik tekshirilmaydi» degan yozuv ko‘rinsa, kiritgan UID’ingizni o‘yin profilidagi raqam bilan to‘liq solishtiring. Boshqa xato chiqsa, sababini aniqlamaguncha pul o‘tkazmang." },
  { question: "Do‘stimning Blood Strike akkauntiga Gold olib bersam bo‘ladimi?", answer: "Do‘stingizning UID’sini kiriting. Mini App’da ko‘ringan nikni do‘stingiz bilan tasdiqlang yoki nik tekshirilmasa, ID’dagi barcha raqamlarni birgalikda solishtiring." },
  { question: "Blood Strike Gold narxini so‘mda qayerdan bilaman?", answer: "@StarsPaymee_bot Mini App’idagi Blood Strike bo‘limida mavjud paketlarning narxlari ko‘rinadi. Tanlangan to‘lov usuli bo‘yicha yakuniy xarajatni «Buyurtmani tasdiqlang» oynasidan bilib olasiz." },
  { question: "HUMO kartam bilan QR orqali to‘lasam, summani yaxlitlash mumkinmi?", answer: "Yo‘q. Buyurtmada ko‘rsatilgan summadan farqli miqdor o‘tkazsangiz, to‘lov avtomatik aniqlanmaydi." },
  { question: "QR-kod muddati tugagan bo‘lsa, eski kod orqali to‘lasam bo‘ladimi?", answer: "Muddati o‘tgan QR-koddan foydalanmang. Hali pul o‘tkazmagan bo‘lsangiz, yangi buyurtma ochib, yangi QR-kodni oling." },
  { question: "To‘lovdan keyin Mini App’ni yopib yuborsam, buyurtma bekor bo‘ladimi?", answer: "Yo‘q, buyurtmaga ishlov berish davom etadi. Yakuniy natijani Telegram’dagi bot xabaridan bilib olasiz." },
  { question: "Noto‘g‘ri UID’ga tushgan Gold’ni qaytarib olish mumkinmi?", answer: "StarsPaymee qoidalariga ko‘ra, boshqa ID’ga yetkazilgan to‘ldirish qaytarilmaydi. Xatoni sezgan zahoti buyurtma raqamini ko‘rsatib, yordam xizmatiga vaziyatni tushuntiring." },
  { question: "StarsPaymee orqali Gold olsam, akkauntim bloklanishi mumkinmi?", answer: "Bunday xavf mavjud. NetEase ruxsatsiz uchinchi tomon orqali to‘ldirish uchun Gold yoki buyumlarni olib qo‘yish, akkauntni vaqtincha yoki butunlay bloklash choralarini nazarda tutgan. StarsPaymee mustaqil xizmat." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Чтобы пополнить баланс Blood Strike в Узбекистане, сначала проверьте UID и ник в игровом профиле. Затем выберите подходящий пакет Gold и посмотрите итоговую сумму в сумах с учётом комиссии за способ оплаты. После покупки сравните новый баланс в игре с предыдущим, чтобы убедиться, что получили нужное количество Gold.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#blood-strike-donat-uzbekistan-xaridni", label: "С чего начать покупку Gold в Blood Strike в Узбекистане?" },
          { href: "#starspaymee-orqali-xarid-qilishda-qanday", label: "Какие риски есть при покупке через StarsPaymee?" },
          { href: "#blood-strike-gold-qanday-sotib", label: "Как купить Blood Strike Gold за 7 шагов?" },
          { href: "#uid-kiritganda-nik-chiqmasa-nima", label: "Что делать, если после ввода UID не появился ник?" },
          { href: "#qancha-gold-kerak-va-qaysi", label: "Сколько Gold нужно купить и какой пакет выбрать?" },
          { href: "#click-payme-yoki-humo-orqali", label: "Сколько придётся заплатить через Click, Payme или HUMO?" },
          { href: "#gold-balansga-tushganini-qanday-tekshirasiz", label: "Как проверить, что Gold поступили на баланс?" },
          { href: "#pul-yechildi-lekin-blood-strike", label: "Деньги списались, но Gold в Blood Strike не пришли — что делать?" },
        ]}
      />
      <h2 id="blood-strike-donat-uzbekistan-xaridni">С чего начать покупку Gold в Blood Strike в Узбекистане?</h2>
      <p>Откройте Blood Strike и убедитесь, что вошли в аккаунт, на который хотите получить Gold. Запишите идентификатор игрока (UID), игровой ник и текущий баланс Gold.</p>
      <p>По UID сервис определяет, на какой аккаунт отправить покупку. Ник помогает проверить получателя. Если вы знаете первоначальный баланс, после оплаты будет проще подсчитать, сколько Gold поступило на счёт.</p>
      <p>Допустим, вы с младшим братом играете на одном телефоне с разных аккаунтов. Сохранённый ранее UID может принадлежать брату. Поэтому скопируйте идентификатор из того профиля, который собираетесь пополнить сейчас.</p>
      <p>Перед выбором пакета ответьте ещё на три вопроса.</p>
      <ul>
        <li>Сколько Gold стоит нужный вам предмет в игре?</li>
        <li>Сколько Gold не хватает с учётом текущего баланса?</li>
        <li>Какую максимальную сумму в сумах вы готовы потратить?</li>
      </ul>
      <p>Для пополнения разных игр нужны разные данные. Общий порядок описан в <Link href="/blog/oyin-hisobini-toldirish">руководстве по пополнению игровых аккаунтов</Link>. Дальнейшие шаги относятся к разделу Blood Strike в мини-приложении StarsPaymee.</p>
      <h2 id="starspaymee-orqali-xarid-qilishda-qanday">Какие риски есть при покупке через StarsPaymee?</h2>
      <p>StarsPaymee — независимый сервис. Он не входит в число официальных каналов пополнения NetEase и не является партнёром разработчика.</p>
      <Notice label={"Важно"}>Официальные способы покупки Gold в Blood Strike — внутриигровой магазин и <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">центр пополнения NetEase</a>. В <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">объявлении от 18 декабря 2024 года</a> NetEase предупредила, что при подозрении на несанкционированное пополнение через сторонний сервис компания может изъять все полученные таким способом Gold или предметы, а также временно или навсегда заблокировать аккаунт.</Notice>
      <p>На <a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">официальном сайте Blood Strike</a> есть кнопка «TOP UP», которая ведёт в центр пополнения. NetEase рекомендует игрокам пользоваться только официальными каналами.</p>
      <p>Названия кнопок, способы оплаты и порядок доставки ниже приведены по информации StarsPaymee. Условия мини-приложения проверены 9 декабря 2026 года, материалы NetEase — 21 декабря 2026 года.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="blood-strike-gold-qanday-sotib">Как купить Blood Strike Gold за 7 шагов?</h2>
      <p>В StarsPaymee покупка Gold для Blood Strike доступна через мини-приложение в Telegram. Для указания получателя достаточно UID игрока. Сервис не запрашивает пароль от игры, код из СМС или доступ к аккаунту.</p>
      <Steps>
        <Step title={"Откройте раздел Blood Strike"}>запустите мини-приложение через <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и выберите Blood Strike в списке игр. Если появится сообщение «Bu o‘yin hozircha mavjud emas» о временной недоступности игры, не оплачивайте заказ.</Step>
        <Step title={"Проверьте получателя"}>введите UID из игрового профиля и нажмите «ID ni tekshirish» (проверить ID). Если появится ник, сравните его с именем в игре. При сообщении «Bu o‘yinda nik tekshirilmaydi» проверьте каждую цифру UID самостоятельно.</Step>
        <Step title={"Выберите пакет Gold"}>в окне «Paketni tanlang» (выберите пакет) посмотрите доступные объёмы Gold и цены в сумах. Если видите кнопку «Boshqa paketlar» (другие пакеты), сравните и остальные варианты.</Step>
        <Step title={"Проверьте заказ"}>в окне «Buyurtmani tasdiqlang» (подтвердите заказ) сверьте количество Gold и стоимость. В зависимости от способа оплаты может появиться строка «To‘lov haqi» с комиссией. Поле «Promokod (bo‘lsa)» предназначено для промокода StarsPaymee.</Step>
        <Step title={"Выберите способ оплаты"}>доступны «QR code bilan to‘lash» (оплата по QR-коду), Click SuperApp, Payme, Uzum Bank, Paynet и баланс бота. По QR-коду переводите точную сумму с карты UzCard или HUMO.</Step>
        <Step title={"Дождитесь результата"}>мини-приложение сообщает, что после автоматического распознавания платежа начинается отправка пакета. Примерное время доставки указано в окне заказа. Даже если вы закроете окно, обработка продолжится, а результат придёт в бот.</Step>
        <Step title={"Сверьте игровой баланс"}>откройте аккаунт с тем UID, который указали при покупке. Прибавьте купленное количество Gold к прежнему остатку и сравните результат с балансом в игре.</Step>
      </Steps>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты Blood Strike Gold</a></p>
      <h2 id="uid-kiritganda-nik-chiqmasa-nima">Что делать, если после ввода UID не появился ник?</h2>
      <p>Обратите внимание на сообщение, которое мини-приложение показывает после нажатия «ID ni tekshirish». От его содержания зависит, можно ли продолжать оформление заказа.</p>
      <CompareTable
        headers={["Результат в мини-приложении", "Что проверить", "Как поступить"]}
        rows={[
          ["Появился ник нужного игрока", "Совпадают ли ник и UID с данными профиля", "Если всё совпадает, выбирайте пакет"],
          ["Появился ник другого игрока", "Введённый UID и открытый в игре аккаунт", "Отложите оплату до выяснения причины"],
          ["Появилось сообщение «Bu o‘yinda nik tekshirilmaydi»", "Все цифры UID", "Продолжайте при полном совпадении"],
          ["Обнаружили ошибку в UID", "Нет ли пропущенных или перепутанных цифр", "Исправьте ID и повторите проверку"],
          ["Появилось другое сообщение об ошибке", "Указанную в сообщении причину", "Приостановите покупку до решения проблемы"],
        ]}
      />
      <p>При ручной проверке UID недостаточно сверить первые и последние цифры. В середине номера две цифры могут оказаться переставлены местами.</p>
      <p>Переключайтесь между игрой и Telegram, сравнивая номер небольшими группами цифр. Сначала проверьте начало, затем середину и конец идентификатора.</p>
      <p>Если покупаете Gold другу, попросите его прислать UID из своего профиля. Когда мини-приложение покажет ник, уточните у друга, действительно ли это его имя в игре. Если проверка ника недоступна, вместе сверьте введённый ID.</p>
      <Notice label={"Важно"}>Согласно предупреждению в мини-приложении StarsPaymee, средства за пополнение, отправленное на ошибочно указанный ID, не возвращаются.</Notice>
      <p>Если сомневаетесь в правильности UID, отложите оплату. Никому не отправляйте пароль или код подтверждения для проверки игрового аккаунта.</p>
      <h2 id="qancha-gold-kerak-va-qaysi">Сколько Gold нужно купить и какой пакет выбрать?</h2>
      <p>Актуальные цены на Blood Strike Gold в сумах указаны в боте. Список доступных пакетов открывается в окне «Paketni tanlang» мини-приложения.</p>
      <p>Прежде чем сравнивать пакеты, вычтите текущий баланс Gold из стоимости нужного предмета в игре.</p>
      <p><b>Недостающее количество Gold = стоимость предмета − текущий баланс.</b></p>
      <p>Предположим, интересующий вас предмет стоит 300 Gold, а на счету уже есть 80 Gold. Для покупки нужно пополнить баланс ещё на 300 − 80 = <b>220 Gold</b>.</p>
      <p>В таблице приведены условные значения для примера расчёта.</p>
      <CompareTable
        headers={["Стоимость предмета", "Текущий баланс", "Сколько ещё нужно"]}
        rows={[
          ["300 Gold", "0 Gold", "300 Gold"],
          ["300 Gold", "80 Gold", "220 Gold"],
          ["300 Gold", "250 Gold", "50 Gold"],
          ["300 Gold", "300 Gold", "Пополнение не требуется"],
          ["300 Gold", "350 Gold", "Пополнение не требуется"],
        ]}
      />
      <p>Если вам не хватает 220 Gold, найдите в мини-приложении пакеты, которые покрывают эту потребность. Пакета ровно на 220 Gold в продаже может не оказаться.</p>
      <p>Для каждого подходящего варианта сравните два показателя — итоговую стоимость в сумах и остаток Gold после покупки предмета.</p>
      <p>Допустим, вы пополняете счёт на 300 Gold. Вместе с прежними 80 Gold на балансе окажется 380 Gold. После покупки предмета за 300 Gold у вас останется 80 Gold. Размер пакета в этом примере условный, его наличие в мини-приложении нужно проверить отдельно.</p>
      <h3>Если в названии пакета указано BC или Level Up</h3>
      <p>Обозначение BC встречается в предложениях местных продавцов. В самой игре валюта называется Gold. Как сопоставлять цифры в названиях пакетов, разобрано в статье <Link href="/blog/blood-strike-bc-nima-gold">«Чем отличаются BC и Gold в Blood Strike»</Link>.</p>
      <p>Если в списке мини-приложения есть пакет <b>Level Up</b>, прочитайте его условия. По информации StarsPaymee, каждый пакет Level Up можно получить на аккаунт только один раз. Если вы уже покупали такой пакет, уточните условия перед повторной оплатой.</p>
      <p>Если вас интересует Strike Pass или другой продукт, проверьте его наличие в списке мини-приложения.</p>
      <h2 id="click-payme-yoki-humo-orqali">Сколько придётся заплатить через Click, Payme или HUMO?</h2>
      <p>Чтобы понять, хватит ли денег на карте, посмотрите итоговую сумму в окне «Buyurtmani tasdiqlang». К стоимости пакета может добавляться комиссия за выбранный способ оплаты.</p>
      <p>Условия оплаты в мини-приложении StarsPaymee проверены 9 декабря 2026 года.</p>
      <CompareTable
        headers={["Способ оплаты", "Комиссия за способ оплаты", "Что проверить перед оплатой"]}
        rows={[
          ["QR code bilan to‘lash", "Нет", "Карту UzCard или HUMO и точную сумму"],
          ["Click SuperApp", "Есть", "Строку «To‘lov haqi» и итоговую сумму"],
          ["Payme", "Есть", "Окончательную сумму в окне подтверждения"],
          ["Uzum Bank", "Есть", "Стоимость пакета и добавленную комиссию"],
          ["Paynet", "Есть", "Сумму к оплате через приложение или терминал"],
          ["Balansdan to‘lash (с баланса бота)", "Нет", "Достаточно ли средств на балансе бота"],
        ]}
      />
      <p>Допустим, вы сравниваете покупку одного и того же пакета Gold через Payme и по QR-коду. При выборе Payme учитывайте сумму в строке «To‘lov haqi». При оплате по QR-коду комиссия за этот способ не взимается.</p>
      <p>Если бюджет ограничен, проверяйте итоговую сумму даже тогда, когда цена самого пакета вас устраивает. Из-за комиссии расходы могут превысить запланированную сумму.</p>
      <p>В поле «Promokod (bo‘lsa)» вводится промокод StarsPaymee. Если у вас его нет, рассчитывайте бюджет без скидки.</p>
      <h3>Как оплатить по QR-коду с карты UzCard или HUMO</h3>
      <p>Пересылать QR-код на другой телефон необязательно. Его можно сохранить на своём устройстве и открыть через сканер в банковском приложении.</p>
      <Steps>
        <Step title={"Сохраните QR-код"}>выберите «QR code bilan to‘lash» и сохраните на телефоне код, созданный для вашего заказа.</Step>
        <Step title={"Откройте банковское приложение"}>перейдите в сканер QR-кодов и выберите сохранённое изображение через «Галерею».</Step>
        <Step title={"Проверьте карту"}>убедитесь, что для списания выбрана UzCard или HUMO.</Step>
        <Step title={"Сверьте сумму"}>значение в банковском приложении должно в точности совпадать с суммой в мини-приложении.</Step>
        <Step title={"Подтвердите платёж"}>переведите деньги, когда убедитесь, что сумма и данные заказа совпадают.</Step>
      </Steps>
      <p><b>При оплате по QR-коду не округляйте сумму.</b> Если перевести другое количество денег, система StarsPaymee не распознает платёж автоматически.</p>
      <p>Если срок действия QR-кода истёк, а вы ещё не переводили деньги, создайте новый заказ. Не оплачивайте покупку по старому коду. Если деньги уже списались, сначала выясните статус существующего заказа.</p>
      <p>По информации StarsPaymee, для покупки не требуются международная карта и VPN. При оплате картой пригодятся <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">рекомендации по безопасности онлайн-платежей</Link>.</p>
      <h2 id="gold-balansga-tushganini-qanday-tekshirasiz">Как проверить, что Gold поступили на баланс?</h2>
      <p>После автоматического распознавания платежа мини-приложение начинает отправку пакета. Ориентировочное время доставки указано в окне заказа.</p>
      <p>Держать это окно открытым необязательно. Обработка продолжится, даже если вы переключитесь на другую переписку в Telegram. Результат придёт сообщением от @StarsPaymee_bot.</p>
      <p>Получив уведомление, вернитесь в игру. При проверке баланса учтите Gold, которые успели потратить между пополнением и проверкой.</p>
      <p><b>Ожидаемый баланс = прежний остаток Gold + купленные Gold − потраченные за это время Gold.</b></p>
      <p>Предположим, до покупки на счету было 80 Gold. В нашем условном примере на баланс поступило ещё 300 Gold.</p>
      <CompareTable
        headers={["Что произошло после пополнения", "Расчёт", "Ожидаемый баланс"]}
        rows={[
          ["Вы ничего не покупали", "80 + 300", "380 Gold"],
          ["Вы потратили 50 Gold", "80 + 300 − 50", "330 Gold"],
          ["Вы потратили 300 Gold", "80 + 300 − 300", "80 Gold"],
        ]}
      />
      <p>В последнем случае баланс вернулся к первоначальному значению. Если сравнить только прежний и новый остаток, может показаться, что Gold так и не поступили. Включите в расчёт стоимость купленного за это время предмета.</p>
      <p>При первом пополнении проще дождаться зачисления и проверить баланс, прежде чем тратить Gold.</p>
      <p>Если вы оплатили заказ для друга, проверить остаток должен он в своём аккаунте. Убедитесь, что UID открытого у него профиля совпадает с идентификатором получателя в заказе.</p>
      <h2 id="pul-yechildi-lekin-blood-strike">Деньги списались, но Gold в Blood Strike не пришли — что делать?</h2>
      <p>Если деньги уже списаны, не оплачивайте тот же пакет повторно, пока не выясните статус заказа. Сначала проверьте сведения о платеже и получателе.</p>
      <Steps>
        <Step title={"Проверьте сообщения бота"}>посмотрите, пришло ли уведомление о результате заказа и какое время доставки было указано при оформлении.</Step>
        <Step title={"Сверьте UID"}>сравните идентификатор в заказе с UID профиля, который сейчас открыт в игре.</Step>
        <Step title={"Проверьте размер пакета"}>уточните, сколько Gold вы заказали и сколько успели потратить после покупки.</Step>
        <Step title={"Сверьте списанную сумму"}>сравните платёж в банковском приложении с итоговой суммой в мини-приложении. Если платили по QR-коду, проверьте, нет ли расхождения.</Step>
        <Step title={"Обратитесь в поддержку"}>согласно инструкции мини-приложения StarsPaymee, если Gold не поступили в течение 5 минут, напишите <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</Step>
      </Steps>
      <p>Правило об обращении в поддержку через 5 минут проверено 9 декабря 2026 года. Ориентировочный срок доставки именно вашего пакета указан в окне заказа.</p>
      <p>Для обращения в поддержку можно воспользоваться таким шаблоном.</p>
      <Notice label={"Важно"}>Здравствуйте! Я оплатил покупку Gold в Blood Strike. Номер заказа — [номер]. Выбранный пакет — [количество] Gold. Деньги списались, но баланс в игре не изменился. UID перепроверил. Подскажите, пожалуйста, в каком статусе мой заказ?</Notice>
      <p>Если при оплате по QR-коду вы перевели другую сумму или обнаружили ошибку в UID, сообщите об этом в том же обращении. Не отправляйте пароль от игры, код подтверждения из СМС и конфиденциальные данные банковской карты.</p>
      <p>Если вы только готовитесь к первой покупке, запишите UID и текущий остаток Gold, прежде чем <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Blood Strike Gold</a>. Перед подтверждением платежа ещё раз сверьте получателя, выбранный пакет и итоговую сумму.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://www.blood-strike.com/", label: "BloodStrike, NetEase Games’ fast-paced battle royale FPS is now on mobile!" },
          { href: "https://pay.neteasegames.com/BloodStrike/topup", label: "GamesClub - Secure Game Top Up & Online Game Recharge" },
          { href: "https://www.blood-strike.com/news/update/20241218/39377_1200721.html", label: "Crackdown on Unauthorized Third-Party Top-Up and Refund Abuse" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Впервые покупаю Gold. В каком порядке проверять профиль, пакет и сумму?", answer: "Сначала убедитесь по UID и нику, что выбрали нужного получателя. Затем рассчитайте, сколько Gold вам не хватает, подберите пакет и проверьте стоимость с учётом комиссии. После пополнения сверьте остаток в игре." },
  { question: "Для покупки Gold в Blood Strike достаточно одного UID?", answer: "Да, StarsPaymee определяет получателя по идентификатору игрока. Передавать пароль, код из СМС или предоставлять доступ к игровому аккаунту не требуется." },
  { question: "Нажал «ID ni tekshirish», но ник не появился. Что делать?", answer: "Если появилось сообщение «Bu o‘yinda nik tekshirilmaydi», вручную сравните весь UID с идентификатором в игровом профиле. При другой ошибке отложите перевод денег, пока не выясните её причину." },
  { question: "Можно ли купить Gold на аккаунт друга в Blood Strike?", answer: "Укажите UID друга. Попросите его подтвердить ник, который показало мини-приложение. Если проверка ника недоступна, вместе сверьте все цифры ID." },
  { question: "Где посмотреть цену Blood Strike Gold в сумах?", answer: "Цены доступных пакетов указаны в разделе Blood Strike мини-приложения @StarsPaymee_bot. Полную стоимость с учётом выбранного способа оплаты можно увидеть в окне «Buyurtmani tasdiqlang»." },
  { question: "Можно ли округлить сумму при оплате по QR-коду с карты HUMO?", answer: "Нет. Даже если сумма перевода отличается от указанной в заказе совсем немного, система не сможет автоматически распознать платёж." },
  { question: "Можно ли оплатить заказ по QR-коду, если срок его действия истёк?", answer: "Просроченный QR-код использовать нельзя. Если вы ещё не переводили деньги, оформите новый заказ и получите новый код." },
  { question: "Заказ отменится, если закрыть мини-приложение после оплаты?", answer: "Нет, сервис продолжит обрабатывать заказ. Уведомление о результате вы получите от бота в Telegram." },
  { question: "Можно ли вернуть Gold, если я ошибся в UID?", answer: "По правилам StarsPaymee пополнение, уже доставленное на другой ID, возврату не подлежит. Как только заметите ошибку, сообщите о ней в поддержку и укажите номер заказа." },
  { question: "Могут ли заблокировать аккаунт за покупку Gold через StarsPaymee?", answer: "Такой риск существует. За несанкционированное пополнение через сторонние сервисы NetEase предусматривает изъятие Gold или предметов, временную или постоянную блокировку аккаунта. StarsPaymee работает как независимый сервис." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To buy Blood Strike Gold in Uzbekistan, start by checking your player ID (UID) and in-game name. Choose a Gold package and review the total cost, including any payment fees. Once your order arrives, compare your new Gold balance with the amount you had before the purchase.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#blood-strike-donat-uzbekistan-xaridni", label: "What do you need before your first Blood Strike top-up?" },
          { href: "#starspaymee-orqali-xarid-qilishda-qanday", label: "What are the risks of buying through StarsPaymee?" },
          { href: "#blood-strike-gold-qanday-sotib", label: "How to buy Blood Strike Gold in 7 steps" },
          { href: "#uid-kiritganda-nik-chiqmasa-nima", label: "What if your in-game name doesn’t appear after entering your UID?" },
          { href: "#qancha-gold-kerak-va-qaysi", label: "How much Gold do you need and which package should you choose?" },
          { href: "#click-payme-yoki-humo-orqali", label: "How much will you pay with Click, Payme or HUMO?" },
          { href: "#gold-balansga-tushganini-qanday-tekshirasiz", label: "How do you check whether your Gold has arrived?" },
          { href: "#pul-yechildi-lekin-blood-strike", label: "What if you’ve been charged but your Blood Strike Gold hasn’t arrived?" },
        ]}
      />
      <h2 id="blood-strike-donat-uzbekistan-xaridni">What do you need before your first Blood Strike top-up?</h2>
      <p>Open Blood Strike and make sure you’re signed in to the account you want to top up. Make a note of your player ID (UID), in-game name and current Gold balance.</p>
      <p>Your UID identifies the account that will receive the Gold. Your in-game name helps you confirm the recipient. Knowing your starting balance makes it easier to check how much Gold you received.</p>
      <p>For example, if you and your younger brother play on separate accounts on the same phone, a previously saved UID might belong to him. Copy the number directly from the profile you want to top up.</p>
      <p>Before choosing a package, work out three things.</p>
      <ul>
        <li>How much Gold does the item you want cost?</li>
        <li>How much more Gold do you need after accounting for your current balance?</li>
        <li>How much are you willing to spend in Uzbek soums?</li>
      </ul>
      <p>The account information required for a top-up varies between games. Our <Link href="/blog/oyin-hisobini-toldirish">guide to topping up a gaming account</Link> covers the general process. The instructions below apply specifically to the Blood Strike section of the StarsPaymee Mini App.</p>
      <h2 id="starspaymee-orqali-xarid-qilishda-qanday">What are the risks of buying through StarsPaymee?</h2>
      <p>StarsPaymee is an independent service. It’s neither an authorized NetEase top-up channel nor a NetEase partner.</p>
      <Notice label={"Important"}>The official ways to purchase Blood Strike Gold are the in-game store and the <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">NetEase top-up center</a>. In its <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">December 18, 2024 announcement</a>, NetEase warned that it may remove all Gold or items obtained through suspected unauthorized third-party top-ups and suspend accounts temporarily or permanently.</Notice>
      <p>The <a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">official Blood Strike website</a> has a “TOP UP” button that takes you to the top-up center. NetEase recommends using only official channels.</p>
      <p>The button labels, payment options and delivery process described below come from StarsPaymee. The Mini App’s terms were checked on December 9, 2026, and the NetEase sources were checked on December 21, 2026.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="blood-strike-gold-qanday-sotib">How to buy Blood Strike Gold in 7 steps</h2>
      <p>StarsPaymee offers Blood Strike Gold through its Telegram Mini App. You only need the recipient’s UID to identify the account. The service doesn’t ask for your game password, an SMS verification code or access to your account.</p>
      <Steps>
        <Step title={"Open the Blood Strike section"}>Launch the Mini App through <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> and select Blood Strike from the games list. If you see “Bu o‘yin hozircha mavjud emas” (This game is currently unavailable), don’t make a payment.</Step>
        <Step title={"Check the recipient"}>Enter the UID from your game profile and tap “ID ni tekshirish” (Check ID). Compare the displayed name with your in-game name. If the app says “Bu o‘yinda nik tekshirilmaydi” (Name verification is unavailable for this game), check every digit of the UID.</Step>
        <Step title={"Choose a Gold package"}>On the “Paketni tanlang” (Choose a package) screen, review the available Gold amounts and prices in soums. If you see “Boshqa paketlar” (More packages), check the additional options too.</Step>
        <Step title={"Review your order"}>On the “Buyurtmani tasdiqlang” (Confirm your order) screen, check the Gold amount, package price and any “To‘lov haqi” (Payment fee). The “Promokod (bo‘lsa)” field is for a StarsPaymee promo code, if you have one.</Step>
        <Step title={"Choose a payment method"}>Select “QR code bilan to‘lash” (Pay by QR code), Click SuperApp, Payme, Uzum Bank, Paynet or your bot balance. QR payments require an UzCard or HUMO card and the exact amount shown.</Step>
        <Step title={"Wait for the order update"}>The Mini App says it automatically detects payment and sends the package immediately. Check the order screen for the estimated delivery time. Processing continues if you close the window, and the bot sends you the result.</Step>
        <Step title={"Check your Gold balance"}>Open the account associated with the UID you entered. Add the purchased Gold to your previous balance and compare the result with the balance shown in the game.</Step>
      </Steps>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Blood Strike Gold packages</a></p>
      <h2 id="uid-kiritganda-nik-chiqmasa-nima">What if your in-game name doesn’t appear after entering your UID?</h2>
      <p>Read the message displayed after you tap “ID ni tekshirish”. What you should do next depends on whether the Mini App supports name verification or has encountered an error.</p>
      <CompareTable
        headers={["Mini App result", "What to check", "What to do next"]}
        rows={[
          ["The correct player name appears", "The name and UID match the game profile", "Choose a package if both match"],
          ["Another player’s name appears", "The UID you entered and the account currently open", "Wait until you’ve resolved the mismatch before paying"],
          ["“Bu o‘yinda nik tekshirilmaydi” appears", "Every digit of the UID", "Continue only if the entire number matches"],
          ["You spot a mistake in the UID", "Any missing or transposed digits", "Correct the ID and check it again"],
          ["Another error message appears", "The reason given in the message", "Pause the purchase until the issue is resolved"],
        ]}
      />
      <p>When checking a UID manually, look beyond the first and last few digits. You could have accidentally swapped two digits in the middle.</p>
      <p>Switch between Blood Strike and Telegram and compare the number in small groups. Work through the beginning, middle and end in order.</p>
      <p>If you’re buying Gold for a friend, ask them to send the UID from their game profile. If the Mini App displays a player name, ask your friend to confirm it. If name verification is unavailable, check the full ID together.</p>
      <Notice label={"Important"}>The StarsPaymee Mini App warns that top-ups delivered to an incorrect player ID are nonrefundable.</Notice>
      <p>If you’re unsure about the UID, wait before paying. Never send someone your password or verification code to help them check an account.</p>
      <h2 id="qancha-gold-kerak-va-qaysi">How much Gold do you need and which package should you choose?</h2>
      <p>The bot displays Blood Strike Gold prices in Uzbek soums. You can find the current package selection on the Mini App’s “Paketni tanlang” screen.</p>
      <p>Before comparing packages, subtract your existing Gold balance from the in-game price of the item you want.</p>
      <p><b>Gold needed = item price − current Gold balance.</b></p>
      <p>Suppose an item costs 300 Gold and you already have 80 Gold. You’ll need another 300 − 80 = <b>220 Gold</b> to buy it.</p>
      <p>The amounts below are hypothetical examples to illustrate the calculation.</p>
      <CompareTable
        headers={["Item price", "Current balance", "Additional Gold needed"]}
        rows={[
          ["300 Gold", "0 Gold", "300 Gold"],
          ["300 Gold", "80 Gold", "220 Gold"],
          ["300 Gold", "250 Gold", "50 Gold"],
          ["300 Gold", "300 Gold", "No top-up needed"],
          ["300 Gold", "350 Gold", "No top-up needed"],
        ]}
      />
      <p>If you’re 220 Gold short, look for packages in the Mini App that cover that amount. There may be no package containing exactly 220 Gold.</p>
      <p>For each suitable package, compare the total cost in soums and how much Gold you’ll have left after buying the item.</p>
      <p>For example, if you bought a hypothetical 300 Gold package, your existing 80 Gold would bring your balance to 380 Gold. After spending 300 Gold on the item, you’d have 80 Gold left. This calculation doesn’t imply that the Mini App currently offers a 300 Gold package.</p>
      <h3>What BC and Level Up mean in package names</h3>
      <p>BC is a label used by some local sellers. The in-game currency is called Gold. Our guide to <Link href="/blog/blood-strike-bc-nima-gold">Blood Strike BC and Gold</Link> explains how to compare the amounts shown in package names.</p>
      <p>If the Mini App lists a <b>Level Up</b> package, read its conditions carefully. According to StarsPaymee, each Level Up package can be credited to an account only once. If you’ve already received that package, clarify the terms before paying again.</p>
      <p>If you’re looking for a Strike Pass or another product, check whether it’s currently listed in the Mini App.</p>
      <h2 id="click-payme-yoki-humo-orqali">How much will you pay with Click, Payme or HUMO?</h2>
      <p>The total on the “Buyurtmani tasdiqlang” screen tells you how much money you need on your card. Some payment methods add a fee to the package price.</p>
      <p>StarsPaymee’s Mini App payment terms were checked on December 9, 2026.</p>
      <CompareTable
        headers={["Payment method", "Payment fee", "What to check before paying"]}
        rows={[
          ["QR code payment", "None", "UzCard or HUMO card and exact payment amount"],
          ["Click SuperApp", "Yes", "The “To‘lov haqi” line and order total"],
          ["Payme", "Yes", "The final amount on the confirmation screen"],
          ["Uzum Bank", "Yes", "The package price and additional fee"],
          ["Paynet", "Yes", "The amount payable through the app or terminal"],
          ["Bot balance", "None", "Whether your bot balance covers the purchase"],
        ]}
      />
      <p>Suppose you’re comparing QR and Payme payments for the same Gold package. Include the amount shown under “To‘lov haqi” when calculating the cost with Payme. QR payments have no payment method fee.</p>
      <p>If you’re working with a fixed budget, check the final total even when the listed package price looks affordable. An additional fee could put the purchase over your spending limit.</p>
      <p>Enter a StarsPaymee promo code in the “Promokod (bo‘lsa)” field if you have one. Otherwise, calculate your budget without assuming a discount.</p>
      <h3>Paying by QR code with UzCard or HUMO</h3>
      <p>You can complete a QR payment on a single phone. Save the code to your device and open it through the QR scanner in your banking app.</p>
      <Steps>
        <Step title={"Save the QR code"}>Select “QR code bilan to‘lash” and save the code generated for your order to your phone.</Step>
        <Step title={"Open your banking app"}>Launch the QR scanner and select the saved image through “Galereya” (Gallery).</Step>
        <Step title={"Check your card"}>Make sure you’re using an UzCard or HUMO card.</Step>
        <Step title={"Compare the amounts"}>The amount displayed in your banking app must match the Mini App’s payment amount exactly.</Step>
        <Step title={"Confirm the payment"}>Once the amount and order details match, complete the transfer.</Step>
      </Steps>
      <p><b>Don’t round the amount when paying by QR code.</b> StarsPaymee’s system won’t automatically recognize a transfer for a different amount.</p>
      <p>If the QR code expires before you’ve paid, create a new order. Don’t use the expired code. If the money has already left your account, check the existing order’s status first.</p>
      <p>According to StarsPaymee, you don’t need an international payment card or a VPN to make a purchase. Our <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">online card payment safety guide</Link> also covers precautions to take when paying online.</p>
      <h2 id="gold-balansga-tushganini-qanday-tekshirasiz">How do you check whether your Gold has arrived?</h2>
      <p>Once the Mini App detects your payment, it starts processing the delivery. The order screen shows an estimated delivery time.</p>
      <p>You can close the window or switch to another Telegram conversation while the order is being processed. You’ll receive an update from @StarsPaymee_bot.</p>
      <p>When the message arrives, return to Blood Strike. Remember to account for any Gold you spent between placing the order and checking your balance.</p>
      <p><b>Expected balance = starting Gold + purchased Gold − Gold spent since the purchase.</b></p>
      <p>Suppose you had 80 Gold before the top-up. In this hypothetical example, another 300 Gold was credited to your account.</p>
      <CompareTable
        headers={["What happened after the top-up", "Calculation", "Expected balance"]}
        rows={[
          ["You bought nothing", "80 + 300", "380 Gold"],
          ["You spent 50 Gold", "80 + 300 − 50", "330 Gold"],
          ["You spent 300 Gold", "80 + 300 − 300", "80 Gold"],
        ]}
      />
      <p>In the last example, your balance returns to its original amount. Comparing the old and new balances alone could make it look like the Gold never arrived. Include the item you purchased in your calculation.</p>
      <p>For your first top-up, it’s easier to verify delivery if you wait until you’ve checked your balance before spending any Gold.</p>
      <p>If you placed an order for a friend, they’ll need to check the balance on their own account. Confirm that the UID on your order matches the profile they’re checking.</p>
      <h2 id="pul-yechildi-lekin-blood-strike">What if you’ve been charged but your Blood Strike Gold hasn’t arrived?</h2>
      <p>If the money has left your account, don’t pay for the same package again until you know what happened to the original order. Start by checking the payment and recipient details.</p>
      <Steps>
        <Step title={"Read the bot’s messages"}>Look for an order update and check the estimated delivery time shown for your purchase.</Step>
        <Step title={"Compare the UIDs"}>Match the number on your order against the UID of the game profile you currently have open.</Step>
        <Step title={"Check the package amount"}>Confirm how much Gold you ordered and calculate how much you’ve spent since then.</Step>
        <Step title={"Check the charge"}>Compare the transaction in your banking app with the Mini App’s order total. If you paid by QR code, look for any difference in the amounts.</Step>
        <Step title={"Contact support"}>The StarsPaymee Mini App advises contacting <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number if your Gold hasn’t arrived within 5 minutes.</Step>
      </Steps>
      <p>The 5-minute threshold for contacting support was checked on December 9, 2026. Your individual order screen provides the estimated delivery time for your purchase.</p>
      <p>You can adapt this message when contacting support.</p>
      <Notice label={"Important"}>Hello, I paid for a Blood Strike Gold top-up. My order number is [order number], and I selected the [amount] Gold package. The payment went through, but my in-game balance hasn’t changed. I’ve double-checked my UID. Could you please check the status of my order?</Notice>
      <p>If you transferred a different amount by QR code or discovered a mistake in the UID, mention that in your message. Keep your game password, SMS verification codes and confidential card details private.</p>
      <p>If you haven’t placed your first order yet, have your UID and current Gold balance ready before browsing packages. Check the recipient, Gold amount and total cost once more before confirming payment.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Blood Strike Gold packages</a></p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://www.blood-strike.com/", label: "BloodStrike, NetEase Games’ fast-paced battle royale FPS is now on mobile!" },
          { href: "https://pay.neteasegames.com/BloodStrike/topup", label: "GamesClub - Secure Game Top Up & Online Game Recharge" },
          { href: "https://www.blood-strike.com/news/update/20241218/39377_1200721.html", label: "Crackdown on Unauthorized Third-Party Top-Up and Refund Abuse" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I’m buying Blood Strike Gold for the first time. What should I check first?", answer: "Start with the recipient’s UID and in-game name. Choose a package that covers your Gold shortfall, then check the total price in soums, including any payment fee. Verify your balance after delivery." },
  { question: "Is my UID enough to buy Blood Strike Gold?", answer: "Yes. StarsPaymee uses your player ID to identify the recipient. You don’t need to provide a password, SMS code or access to your game account." },
  { question: "I tapped “ID ni tekshirish”, but no player name appeared. What should I do?", answer: "If you see “Bu o‘yinda nik tekshirilmaydi”, compare the entire UID with the number in your game profile. If a different error appears, resolve it before sending money." },
  { question: "Can I buy Blood Strike Gold for a friend?", answer: "Enter your friend’s UID and ask them to confirm the player name shown in the Mini App. If the app can’t verify names, check every digit of the ID together." },
  { question: "Where can I find Blood Strike Gold prices in Uzbek soums?", answer: "Open the Blood Strike section of the @StarsPaymee_bot Mini App to see current package prices. The “Buyurtmani tasdiqlang” screen shows the final amount for your chosen payment method." },
  { question: "Can I round the amount when paying by QR code with HUMO?", answer: "No. If the transfer amount differs from the amount requested for your order, the system won’t detect the payment automatically." },
  { question: "Can I still pay using an expired QR code?", answer: "Don’t use an expired code. If you haven’t transferred any money yet, create a new order to generate a fresh QR code." },
  { question: "Will closing the Mini App after payment cancel my order?", answer: "No. StarsPaymee continues processing the order after you close the window. The Telegram bot will send you the result." },
  { question: "Can I get a refund if the Gold went to the wrong UID?", answer: "StarsPaymee’s terms state that top-ups delivered to an incorrect ID are nonrefundable. If you discover a mistake, contact support promptly with your order number and explain what happened." },
  { question: "Could my Blood Strike account get banned for buying Gold through StarsPaymee?", answer: "Yes, there’s a risk. NetEase may remove Gold or items obtained through suspected unauthorized third-party top-ups and suspend an account temporarily or permanently. StarsPaymee is an independent service." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 286,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  keywords: ["blood strike donat uzbekistan","blood strike gold sotib olish","blad strik gold olish","blood strike donat qilish","blood strike gold narxi so‘mda","blood strike UID orqali gold olish","blood strike gold humo orqali to‘lash","донат blood strike узбекистан","купить голду blood strike за сумы","как пополнить blood strike по ID","донат блад страйк через телеграм","blood strike не пришла голда"],
  howToSteps: [
    { name: "Blood Strike bo‘limini oching", text: "@StarsPaymee_bot orqali Mini App’ga kiring. O‘yinlar ro‘yxatidan Blood Strike’ni tanlang. «Bu o‘yin hozircha mavjud emas» degan xabar chiqsa, to‘lov qilmang." },
    { name: "Oluvchini tekshiring", text: "o‘yin profilingizdagi UID’ni kiriting va «ID ni tekshirish» tugmasini bosing. Nik chiqsa, uni o‘yindagi nom bilan solishtiring. «Bu o‘yinda nik tekshirilmaydi» yozuvi chiqsa, UID’ni raqamma-raqam tekshiring." },
    { name: "Gold paketini tanlang", text: "«Paketni tanlang» oynasida mavjud Gold miqdorlari va so‘mdagi narxlarni ko‘ring. «Boshqa paketlar» tugmasi ko‘rinsa, qolgan variantlarni ham solishtiring." },
    { name: "Buyurtmani tekshiring", text: "«Buyurtmani tasdiqlang» oynasida paket miqdori, narxi va tanlangan usulga qarab «To‘lov haqi» qatorini ko‘ring. «Promokod (bo‘lsa)» maydoni StarsPaymee promokodi uchun ajratilgan." },
    { name: "To‘lov usulini tanlang", text: "«QR code bilan to‘lash», Click SuperApp, Payme, Uzum Bank, Paynet yoki bot balansidan foydalaning. QR uchun faqat UzCard yoki HUMO kartasi bilan aynan ko‘rsatilgan summani o‘tkazing." },
    { name: "Buyurtma natijasini kuting", text: "Mini App’da «To‘lov avtomatik aniqlanadi — paket darhol yuboriladi» degan yozuv chiqadi. Yetkazish vaqtini buyurtma oynasidan ko‘ring. Oynani yopsangiz ham buyurtma davom etadi va natija botga keladi." },
    { name: "O‘yin balansini solishtiring", text: "buyurtmada ko‘rsatgan UID’ga tegishli akkauntni oching. Oldingi qoldiqqa xarid qilingan Gold miqdorini qo‘shib, natijani o‘yindagi balans bilan taqqoslang." },
  ],
  locales: {
    uz: {
      title: "Blood Strike donat Uzbekistan — Gold olishning 7 qadami",
      excerpt: "Blood Strike Gold olish uchun avval UID va nikni, keyin paket va jami to‘lovni tekshiring. O‘zbekistonda so‘mda xarid qilishning 7 qadami, QR orqali to‘lash va balans hisobi bilan tanishing.",
      metaTitle: "Blood Strike donat Uzbekistan — Gold olishning 7 qadami",
      metaDescription: "Blood Strike Gold olish uchun avval UID va nikni, keyin paket va jami to‘lovni tekshiring. O‘zbekistonda so‘mda xarid qilishning 7 qadami, QR orqali to‘lash…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Как купить Gold в Blood Strike в Узбекистане за 7 шагов?",
      excerpt: "Купить Gold в Blood Strike за сумы можно по UID игрока через StarsPaymee. Разбираем 7 шагов покупки, проверку ника, оплату по QR-коду и расчёт игрового баланса.",
      metaTitle: "Как купить Gold в Blood Strike в Узбекистане за 7 шагов?",
      metaDescription: "Купить Gold в Blood Strike за сумы можно по UID игрока через StarsPaymee. Разбираем 7 шагов покупки, проверку ника, оплату по QR-коду и расчёт игрового баланса.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "How to Buy Blood Strike Gold in Uzbekistan in 7 Steps",
      excerpt: "Check your UID and in-game name before buying Blood Strike Gold. Follow 7 steps to compare prices in Uzbek soums, pay by QR code and verify your new balance.",
      metaTitle: "How to Buy Blood Strike Gold in Uzbekistan in 7 Steps",
      metaDescription: "Check your UID and in-game name before buying Blood Strike Gold. Follow 7 steps to compare prices in Uzbek soums, pay by QR code and verify your new balance.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
