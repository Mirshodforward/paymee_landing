import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "xorijiy-raqam-sotib-olish-esim";

/**
 * Xorijiy raqam sotib olish eSIM orqali 6 qadamda mumkinmi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-23): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi foydalanuvchi «xorijiy raqam sotib olish» deb qidirib, eSIM orqali tanlagan davlatining telefon raqamini masofadan olish mumkinligini va buning shartlarini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-23):
 *   https://support.apple.com/en-us/118227
 *   https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/
 *   https://support.apple.com/en-us/101569
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>O‘zbekistonda turib xorijiy raqam sotib olish mumkin, ammo eSIM katalogida mamlakatni tanlasangiz, aynan o‘sha davlat kodi bilan raqam berilishi kafolatlanmaydi. StarsPaymee’da telefon raqami faqat «qo‘ng‘iroq + SMS» belgili paketga kiradi. To‘lashdan oldin raqamning xalqaro kodi, hujjat talabi va qayerda faollashishini aniqlang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#xorijiy-raqam-sotib-olish-uchun", label: "Xorijiy raqam sotib olish uchun davlatni tanlash yetarlimi?" },
          { href: "#qamrov-mamlakati-va-raqam-kodi", label: "Qamrov mamlakati va raqam kodi qanday farqlanadi?" },
          { href: "#ozbekistonda-turib-raqamni-faollashtirish-mumkinmi", label: "O‘zbekistonda turib raqamni faollashtirish mumkinmi?" },
          { href: "#chet-el-raqamini-olish-uchun", label: "Chet el raqamini olish uchun pasport kerakmi?" },
          { href: "#telefon-raqami-berilsa-qanday-sms", label: "Telefon raqami berilsa, qanday SMS va qo‘ng‘iroqlar ishlaydi?" },
          { href: "#telefon-xorijiy-esimga-mosligini-qanday", label: "Telefon xorijiy eSIM’ga mosligini qanday tekshirish mumkin?" },
          { href: "#starspaymeeda-telefon-raqami-bor-paketni", label: "StarsPaymee’da telefon raqami bor paketni tanlashning 6 qadami" },
          { href: "#xorijiy-raqam-beradigan-esim-narxini", label: "Xorijiy raqam beradigan eSIM narxini qanday solishtirish mumkin?" },
          { href: "#tolovdan-keyin-esimni-qanday-ornatish", label: "To‘lovdan keyin eSIM’ni qanday o‘rnatish kerak?" },
        ]}
      />
      <h2 id="xorijiy-raqam-sotib-olish-uchun">Xorijiy raqam sotib olish uchun davlatni tanlash yetarlimi?</h2>
      <p>StarsPaymee Mini App’idagi <b>200+ davlat</b> ko‘rsatkichi internet qamrovini bildiradi. Katalogda kerakli mamlakatni topishingiz o‘sha mamlakatning mahalliy telefon raqamini ham olishingiz mumkinligini anglatmaydi.</p>
      <p>Masalan, xorijdagi mijozlaringiz sizga mahalliy raqam orqali qo‘ng‘iroq qilishini xohlaysiz. Katalogdan ular yashaydigan davlatni tanladingiz. Paket kartasida internet hajmi, muddati va narxi ko‘rsatilgan. Endi telefon raqami paketga kirishini tekshirishingiz kerak.</p>
      <p>StarsPaymee’da buning uchun paket kartasidagi belgiga qarang.</p>
      <ul>
        <li><b>«Qo‘ng‘iroq + SMS» belgisi bor</b> — paket bilan telefon raqami beriladi. Raqamning xalqaro kodi va qo‘ng‘iroq shartlarini alohida aniqlang.</li>
        <li><b>Belgi yo‘q</b> — paket faqat internet beradi. Unga telefon raqami, mobil qo‘ng‘iroq va SMS kirmaydi.</li>
      </ul>
      <p><a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple’ning xorijda eSIM ishlatish bo‘yicha qo‘llanmasida</a> ham faqat internet beradigan tariflar mavjudligi qayd etilgan. Mahalliy operatorlarning sayohatchilarga mo‘ljallangan ko‘plab tariflariga esa mahalliy telefon raqami kiradi.</p>
      <p>Telefoningizga raqamli SIM qanday o‘rnatilishini <Link href="/blog/esim-nima-qanday-ishlaydi">eSIM qanday ishlashi haqidagi qo‘llanmada</Link> o‘qishingiz mumkin.</p>
      <h2 id="qamrov-mamlakati-va-raqam-kodi">Qamrov mamlakati va raqam kodi qanday farqlanadi?</h2>
      <p><b>Qamrov mamlakati</b> paketdagi mobil internetdan qayerda foydalanishingiz mumkinligini ko‘rsatadi. <b>Raqam kodi</b> esa sizga ajratiladigan telefon raqamining xalqaro kodidir.</p>
      <p>Ayniqsa, bir nechta davlatni qamrab oladigan paket tanlayotganda bu farqni hisobga oling. Kartadagi «… ta davlatda» yozuvi internet ishlaydigan mamlakatlar sonini bildiradi. Bundan har bir davlat uchun alohida raqam beriladi degan xulosa chiqmaydi.</p>
      <CompareTable
        headers={["Qamrov mamlakati", "Raqam beriladimi?", "Raqam kodi", "Hujjat talabi", "Qayerda faollashadi?"]}
        rows={[
          ["StarsPaymee, faqat internet paketi — kartadagi davlat yoki mintaqa", "Yo‘q", "Raqam ajratilmaydi", "Paket bo‘yicha aniqlang", "Paket bo‘yicha aniqlang"],
          ["StarsPaymee, «qo‘ng‘iroq + SMS» belgili paket — kartadagi davlat yoki mintaqa", "Ha", "Kartadan yoki yordam xizmatidan aniqlang", "Paket bo‘yicha aniqlang", "Paket bo‘yicha aniqlang"],
          ["Mahalliy operator xizmat ko‘rsatadigan mamlakat", "Sayohatchilar uchun ko‘plab tariflarda beriladi", "Tarifdan tekshiring", "Mahalliy qoidalarga bog‘liq", "Operator ko‘rsatmasidan tekshiring"],
          ["Xitoy materigi — mahalliy operatorning iPhone uchun eSIM’i", "Tarifdan aniqlang", "Tarifdan aniqlang", "Shaxsni tasdiqlash kerak", "Xitoy materigidagi operator ofisida"],
        ]}
      />
      <p>Jadvaldagi ma’lumotlar 2026-yil 23-dekabrda tekshirilgan. Muayyan xorijiy tarif bo‘yicha barcha ustunlarni birgalikda tasdiqlovchi ma’lumot mavjud emas. Shu bois aniq mamlakat kodi yoki hujjatsiz faollashtirish imkoniyatini paket shartlaridan tekshirish kerak.</p>
      <p>Agar yo‘nalishingiz Turkiya bo‘lsa, <Link href="/blog/turkiya-esim-raqam-beradimi">Turkiya eSIM’i bilan telefon raqami olish shartlari</Link> haqidagi maqolada shu mamlakat misolida paket tanlash tushuntirilgan.</p>
      <InlineCta text={"Telegram xizmatlarini ko‘ring"} />
      <h2 id="ozbekistonda-turib-raqamni-faollashtirish-mumkinmi">O‘zbekistonda turib raqamni faollashtirish mumkinmi?</h2>
      <p>Ayrim oldindan to‘lovli eSIM tariflarini safarga chiqishdan avval operator sayti yoki ilovasi orqali sotib olish mumkin. Apple ma’lumotiga ko‘ra, operator QR-kod yoki o‘z ilovasi orqali faollashtirish bo‘yicha ko‘rsatma berishi ham mumkin.</p>
      <p>Masofadan raqam olayotganda xarid, o‘rnatish va faollashuvni alohida tekshiring.</p>
      <Steps>
        <Step title={"Xarid qilish"}>kerakli tarifni O‘zbekistonda turib rasmiylashtirish mumkinligini aniqlang. Hujjat talab qilinsa, uni masofadan taqdim etish mumkinligini so‘rang.</Step>
        <Step title={"Telefonga o‘rnatish"}>tayyor eSIM profilini qurilmangizga qo‘shasiz. StarsPaymee safardan oldin Wi-Fi bor joyda o‘rnatishni tavsiya qiladi.</Step>
        <Step title={"Faollashtirish"}>raqam qaysi mamlakatda ishlay boshlashini tekshiring. O‘zbekistonda turib qo‘ng‘iroq yoki SMS qabul qilishingiz kerak bo‘lsa, aynan shu imkoniyatni aniqlang.</Step>
      </Steps>
      <p>Masalan, safaringiz kelasi oyga rejalashtirilgan, lekin xorijdagi mijozingiz sizga bugunoq telefon qilmoqchi. eSIM’ni hozir xarid qilib, telefoningizga o‘rnata olishingiz hali qo‘ng‘iroqni qabul qila olishingizni tasdiqlamaydi.</p>
      <p>Yordam xizmatidan raqam O‘zbekistonda faollashishi va shu yerda kiruvchi qo‘ng‘iroqlar ishlashini so‘rang. Agar raqam faqat manzilga yetgach ishlasa, u bugungi ehtiyojingizga mos kelmaydi.</p>
      <p>Paket muddati qachondan hisoblanishini ham aniqlang. Safargacha vaqt ko‘p bo‘lsa, bu ma’lumot xarid va o‘rnatish sanasini tanlashga yordam beradi.</p>
      <h2 id="chet-el-raqamini-olish-uchun">Chet el raqamini olish uchun pasport kerakmi?</h2>
      <p>Hujjat talabi mamlakat, operator va tarifga bog‘liq. Apple qo‘llanmasiga ko‘ra, mahalliy qoidalar sababli eSIM sotib olayotganda pasport yoki shaxsni tasdiqlovchi boshqa hujjat so‘ralishi mumkin.</p>
      <p>Ayrim mamlakatlarda xizmatdan foydalangandan keyin haq to‘lanadigan tarifni rasmiylashtirish uchun qo‘shimcha talablar ham bo‘lishi mumkin.</p>
      <ul>
        <li>Mahalliy yashash manzilini tasdiqlovchi hujjat.</li>
        <li>Mavjud bank hisobvarag‘i.</li>
        <li>Kredit karta.</li>
      </ul>
      <p>Bu talablarni barcha oldindan to‘lovli sayohat paketlariga tatbiq etib bo‘lmaydi. Tanlagan paketingizda hujjat haqida ma’lumot ko‘rinmasa, uning talab qilinmasligini taxmin qilmang.</p>
      <h3>Xitoy materigida mahalliy eSIM olish</h3>
      <p><a href={"https://support.apple.com/en-us/101569"} target="_blank" rel="noopener noreferrer">Apple’ning operatorlar bo‘yicha ma’lumotida</a> Xitoy materigida China Mobile, China Telecom yoki China Unicom eSIM’ini iPhone’da faollashtirish uchun operator ofisiga borish kerakligi ko‘rsatilgan. Shaxsni tekshirish va faollashtirish ofisda amalga oshiriladi.</p>
      <p>Telefon qayerdan sotib olingani ham hisobga olinadi. Apple ma’lumotiga ko‘ra, Xitoy materigidan tashqarida xarid qilingan iPhone’da Xitoy materigi operatorining eSIM’idan foydalanib bo‘lmaydi.</p>
      <Notice label={"Muhim"}>Bu cheklov Xitoy materigidagi mahalliy operatorlarning eSIM’iga tegishli. Xitoyda internet beradigan xalqaro sayohat paketining mosligini alohida tekshiring.</Notice>
      <p>Xitoy materigiga oid talablar 2026-yil 23-dekabrda tekshirilgan. Boshqa mamlakat uchun mahalliy operatorning o‘z shartlarini aniqlash kerak.</p>
      <h2 id="telefon-raqami-berilsa-qanday-sms">Telefon raqami berilsa, qanday SMS va qo‘ng‘iroqlar ishlaydi?</h2>
      <p>Paketni tanlashda raqamdan nima maqsadda foydalanishingizni hisobga oling. Sizga oddiy telefon qo‘ng‘irog‘i, bankdan tasdiqlash kodi yoki faqat internet kerak bo‘lishi mumkin. Har bir holatda tekshiriladigan shartlar farq qiladi.</p>
      <h3>Safarda xarita va messenjerlardan foydalanish</h3>
      <p>Yo‘l topish, internet orqali yozishish va safar ma’lumotlarini ko‘rish uchun faqat internet beradigan paket yetarli bo‘lishi mumkin. Bunda qamrov hududi, trafik hajmi va paket muddatini safaringizga moslab tanlaysiz.</p>
      <h3>Mehmonxona yoki haydovchidan qo‘ng‘iroq kutish</h3>
      <p>Siz bilan telefon orqali bog‘lanishlari kerak bo‘lsa, beriladigan raqam kodini va kiruvchi qo‘ng‘iroq shartlarini aniqlang. O‘zingiz ham telefon qilmoqchi bo‘lsangiz, chiquvchi qo‘ng‘iroqlar qaysi yo‘nalishlarga va qanday shartlarda ishlashini so‘rang.</p>
      <h3>Bank yoki boshqa xizmatdan tasdiqlash kodi olish</h3>
      <p><b>«Qo‘ng‘iroq + SMS» belgisi bank kodi kelishini kafolatlamaydi.</b> Paketda kiruvchi SMS qanday ishlashini, bank esa aynan shu turdagi xorijiy raqamni qabul qilishini tekshiring.</p>
      <p>Agar kodni O‘zbekistonda turib olmoqchi bo‘lsangiz, kiruvchi SMS shu hududda ham ishlashini aniqlashingiz kerak.</p>
      <p>StarsPaymee’dagi <Link href="/blog/telegram-raqam-sotib-olish">«Virtual raqam»</Link> faqat Telegram akkaunti uchun mo‘ljallangan alohida mahsulot. U eSIM hisoblanmaydi va mobil aloqa bermaydi.</p>
      <h2 id="telefon-xorijiy-esimga-mosligini-qanday">Telefon xorijiy eSIM’ga mosligini qanday tekshirish mumkin?</h2>
      <p>Xariddan oldin telefoningiz eSIM’ni qo‘llab-quvvatlashini va muayyan operatorga qulflanmaganini tekshiring. Model nomini aniq bilsangiz, tanlangan paketning qurilmangizga mosligini aniqlash osonroq bo‘ladi.</p>
      <h3>iPhone’da operator cheklovi</h3>
      <p>Apple ko‘rsatmasiga ko‘ra, boshqa operator xizmatidan foydalanish uchun iPhone operatorga qulflanmagan bo‘lishi kerak. Operator cheklovi (Carrier Lock) maydoni yonidagi <b>«No SIM Restrictions»</b> yozuvi bunday cheklov yo‘qligini bildiradi.</p>
      <p>Bu yozuvni ko‘rganingizdan keyin ham tanlagan mamlakatingizdagi operator talablarini tekshiring. Xitoy materigi misolida qurilma sotib olingan hudud ham hisobga olinadi.</p>
      <h3>Samsung Galaxy’da eSIM sozlamalari</h3>
      <p><a href={"https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/"} target="_blank" rel="noopener noreferrer">Samsung’ning eSIM bo‘yicha qo‘llanmasiga</a> ko‘ra, Sozlamalar (Settings) → Ulanishlar (Connections) → SIM boshqaruvchisi (SIM manager) bo‘limiga kiring.</p>
      <p>Samsung eSIM xizmati mamlakat va operatorga qarab farqlanishi mumkinligini qayd etadi. Agar moslikka shubhangiz bo‘lsa, yordam xizmatiga telefoningizning aniq modelini va tanlagan paketingizni yozing.</p>
      <p>Apple va Samsung qurilmalariga oid ma’lumotlar 2026-yil 23-dekabrda tekshirilgan.</p>
      <h2 id="starspaymeeda-telefon-raqami-bor-paketni">StarsPaymee’da telefon raqami bor paketni tanlashning 6 qadami</h2>
      <p>Avval qaysi davlat kodi kerakligini va raqamdan qayerda foydalanishingizni belgilab oling. Masalan, safarda mahalliy qo‘ng‘iroqlarni qabul qilish bilan O‘zbekistonda turib xorijiy raqamga SMS olish uchun turli shartlarni tekshirishingizga to‘g‘ri keladi.</p>
      <Steps>
        <Step title={"Mini App’ni oching"}>@StarsPaymee_bot ichidagi «eSIM — xorijda internet» bo‘limiga kiring.</Step>
        <Step title={"Qamrov hududini tanlang"}>bitta mamlakat uchun «Davlatlar», bir nechta mamlakat uchun «Mintaqalar va global» bo‘limini oching. «Mashhur yo‘nalishlar» ro‘yxatini ham ko‘rishingiz mumkin.</Step>
        <Step title={"Paket kartasini o‘qing"}>davlat yoki mintaqa, internet hajmi va kunlarda ko‘rsatilgan muddatni tekshiring. «Cheksiz» paketda «… GB dan keyin tezlik pasayadi» yozuviga qarang.</Step>
        <Step title={"Telefon raqami borligini tekshiring"}>«qo‘ng‘iroq + SMS» belgisini toping. Sizga yangi telefon raqami kerak bo‘lsa, belgisiz paket mos kelmaydi.</Step>
        <Step title={"Yetishmayotgan ma’lumotlarni aniqlang"}>xalqaro kod, hujjat talabi va faollashuv joyini tekshiring. Operator yoki hamkor tarmoq, muddat boshlanishi, qayta to‘ldirish (top-up) va internet ulashish (hotspot) shartlarini buyurtmadan oldin paket kartasidan yoki <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatidan aniqlang.</Step>
        <Step title={"Yakuniy summani solishtiring"}>«Sotib olish · … so‘m» yozuvidagi narxni to‘lovni tasdiqlash oynasidagi jami summa bilan solishtiring. Tanlangan paket va to‘lov usulini qayta tekshiring.</Step>
      </Steps>
      <p>Yordam xizmatiga yozayotganda yo‘nalish, paket hajmi va muddatini ko‘rsating. Savolingizni quyidagicha yozishingiz mumkin.</p>
      <Notice label={"Muhim"}>Men O‘zbekistondaman. Shu paket bilan qaysi davlat kodi beriladi? Raqamni O‘zbekistonda faollashtirib, kiruvchi SMS va qo‘ng‘iroqlarni qabul qila olamanmi? Pasport kerakmi? Operator ofisiga borishim shartmi? Paket muddati qachondan boshlanadi?</Notice>
      <p>Agar aynan bir mamlakatning raqami kerak bo‘lsa, javobda o‘sha xalqaro kod tasdiqlanganiga e’tibor bering.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">eSIM paketlarini ko‘rish</a></p>
      <h2 id="xorijiy-raqam-beradigan-esim-narxini">Xorijiy raqam beradigan eSIM narxini qanday solishtirish mumkin?</h2>
      <p>So‘mdagi joriy narx Mini App’dagi paket kartasida ko‘rsatiladi. Avval kerakli raqam kodi, faollashuv joyi va aloqa shartlari sizga mos keladigan paketlarni ajrating. Shundan keyin internet hajmi va yakuniy to‘lovni solishtiring.</p>
      <p>Internet hajmi cheklangan paketlarda bir GB qancha tushishini hisoblash mumkin.</p>
      <p><b>Bir GB xarajati = yakuniy to‘lov summasi ÷ paketdagi GB.</b></p>
      <p>Shartli misol uchun qamrovi, telefon raqami imkoniyatlari va foydalanish muddati bir xil ikkita paketni olaylik. A va B harflari Mini App’da ko‘rgan yakuniy summalaringizni bildiradi. Jadvaldagi hajmlar amaldagi tarif sifatida keltirilmagan.</p>
      <CompareTable
        headers={["Shartli paket", "Yakuniy summa", "Bir GB xarajati"]}
        rows={[
          ["5 GB", "A", "A ÷ 5"],
          ["10 GB", "B", "B ÷ 10"],
        ]}
      />
      <p>Agar B summasi 2 × A dan kichik bo‘lsa, 10 GB paketdagi har bir GB arzonroq tushadi. Lekin safar davomida 5 GB yetarli bo‘lsa, kichik paket bilan jami kamroq pul sarflashingiz mumkin.</p>
      <p>«Cheksiz» paket uchun tezlik qancha trafikdan keyin pasayishini tekshiring. Raqamdan asosan qo‘ng‘iroqlar uchun foydalanmoqchi bo‘lsangiz, qo‘shimcha internet hajmi uchun qancha to‘layotganingizni ham hisobga oling.</p>
      <h3>To‘lov usuli va yakuniy summa</h3>
      <ul>
        <li><b>«QR code bilan to‘lash»</b> — UzCard yoki HUMO kartasidan to‘lanadi. Usul uchun haq olinmaydi. Aynan ko‘rsatilgan summani o‘tkazing.</li>
        <li><b>«Balansdan to‘lash»</b> — bot balansidan to‘laganda usul haqi olinmaydi.</li>
        <li><b>Click SuperApp, Payme, Uzum Bank va Paynet</b> — to‘lov usuli uchun haq tasdiqlash oynasida alohida qatorda ko‘rsatiladi.</li>
      </ul>
      <p>QR-kodni saqlab, bank ilovasidagi QR skanerning «Galereya» bo‘limidan ochishingiz mumkin. Boshqa summa o‘tkazilsa, to‘lov avtomatik aniqlanmaydi. QR muddati tugagan bo‘lsa, eski kod bilan to‘lamang, yangi buyurtma yarating.</p>
      <h2 id="tolovdan-keyin-esimni-qanday-ornatish">To‘lovdan keyin eSIM’ni qanday o‘rnatish kerak?</h2>
      <p>Mini App’dagi «Mening eSIM’larim» bo‘limidan buyurtmangizni toping. «eSIM tayyorlanmoqda…» holatidan keyin «Tayyor» yozuvi chiqqach, o‘rnatishga o‘ting. eSIM tayyor bo‘lganda botga ham xabar keladi.</p>
      <p>Qurilmangizga qulay usulni tanlang.</p>
      <ul>
        <li><b>«Shu telefon»</b> — eSIM’ni buyurtma bergan telefoningizga o‘rnatsangiz, havolani oching. Telefon «eSIM qo‘shish» oynasini ko‘rsatadi.</li>
        <li><b>«QR-kod»</b> — kodni boshqa telefon yoki kompyuter ekranida oching. Uni eSIM o‘rnatiladigan telefon kamerasi bilan skanerlang.</li>
        <li><b>«Qo‘lda»</b> — buyurtmada berilgan SM-DP+ manzili va aktivatsiya kodini kiriting.</li>
      </ul>
      <p>Safar uchun olingan eSIM’ni Wi-Fi bor joyda o‘rnating. Manzilga yetgach, shu eSIM liniyasi uchun mobil internet va roumingni yoqing. Qolgan trafikni «Internet qoldig‘i» → «Tekshirish» orqali bilishingiz mumkin.</p>
      <p>Aktivatsiya kodini hech kimga bermang. O‘rnatilgan eSIM’ni o‘chirib yubormang, chunki uni qayta o‘rnatish imkoni bo‘lmasligi mumkin.</p>
      <h3>Buyurtma hali tayyor bo‘lmasa</h3>
      <p>«Buyurtma tekshirilmoqda» yozuvi provayder javobi kechikkanini va operator buyurtmani tekshirishini bildiradi. «Pul balansingizga qaytarildi» holatida eSIM’ni rasmiylashtirib bo‘lmagan va mablag‘ bot balansiga qaytarilgan.</p>
      <p>Muammo yuz bersa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga murojaat qiling.</p>
      <p>Aynan xorijiy telefon raqami kerak bo‘lsa, xalqaro kod, hujjat talabi va faollashuv joyi tasdiqlangach, @StarsPaymee_bot Mini App’idagi «eSIM — xorijda internet» bo‘limidan mos paketni tanlang.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">eSIM paketlarini ko‘rish</a></p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/", label: "Galaxy eSIM and supported network carriers | Samsung UK" },
          { href: "https://support.apple.com/en-us/101569", label: "Find wireless carriers and worldwide service providers that offer eSIM service on iPhone - Apple Support" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Men O‘zbekistonda turib mamlakat kodini tanlasam, haqiqatan o‘sha davlat raqami beriladimi?", answer: "Davlatni tanlashning o‘zi bunga yetmaydi. «Qo‘ng‘iroq + SMS» belgili paketni topib, sizga ajratiladigan raqamning xalqaro kodini va O‘zbekistonda faollashish imkoniyatini aniqlang." },
  { question: "200+ davlat uchun eSIM borligi shuncha davlatning raqamini olish mumkinligini anglatadimi?", answer: "Yo‘q. Bu ko‘rsatkich StarsPaymee katalogidagi internet qamroviga tegishli. Qaysi paket bilan telefon raqami berilishini alohida tekshirasiz." },
  { question: "Bir nechta davlatda ishlaydigan eSIM’ga qaysi mamlakat kodi beriladi?", answer: "Qamrov ro‘yxatiga qarab xalqaro kodni aniqlab bo‘lmaydi. Raqam beriladigan paketning kodini kartadan yoki yordam xizmatidan bilib oling." },
  { question: "Chet elga chiqmasdan xorijiy raqamni faollashtirsam bo‘ladimi?", answer: "Bu tarif shartlariga bog‘liq. Masofadan xarid qilish mumkin bo‘lgan eSIM uchun ham raqamning O‘zbekistonda ishlay boshlashini oldindan tasdiqlatish kerak." },
  { question: "Pasportsiz xorijiy eSIM raqamini onlayn olish mumkinmi?", answer: "Mamlakat va operatorga qarab pasport yoki boshqa hujjat talab qilinishi mumkin. Hujjatni masofadan tekshirtirish mumkinligini ham xariddan oldin so‘rang." },
  { question: "«Qo‘ng‘iroq + SMS» belgili eSIM’ga bank tasdiqlash kodi keladimi?", answer: "Bank kodi kelishi kafolatlanmaydi. Tarifdagi kiruvchi SMS shartlarini va bankingiz xorijiy raqamni qabul qilishini tekshiring." },
  { question: "Internet uchun eSIM olsam, Telegram ochishga yangi raqam beriladimi?", answer: "Faqat internet beradigan paketga yangi telefon raqami kirmaydi. StarsPaymee’dagi «Virtual raqam» esa Telegram akkaunti uchun mo‘ljallangan va mobil aloqa bermaydi." },
  { question: "O‘zbekistonda sotib olingan iPhone’da Xitoy mahalliy operatorining eSIM’i ishlaydimi?", answer: "Apple ma’lumotiga ko‘ra, Xitoy materigidan tashqarida sotib olingan iPhone Xitoy materigi operatorining eSIM’ini ishlata olmaydi. Xalqaro sayohat paketi uchun qurilma mosligini alohida aniqlang." },
  { question: "eSIM’ni safardan oldin o‘rnatsam, paket muddati darhol boshlanadimi?", answer: "Muddat qaysi paytdan hisoblanishi paketga bog‘liq. Oldindan o‘rnatishni rejalashtirsangiz, bu shartni xarid qilishdan avval aniqlang." },
  { question: "Paket kartasida raqam kodi ko‘rsatilmagan bo‘lsa, kimdan so‘rayman?", answer: "@StarsPaymeeSupport xizmatiga tanlagan davlat yoki mintaqa, internet hajmi va paket muddatini yozing. Kerakli mamlakat kodini aytib, aynan shu kod bilan raqam berilishini tasdiqlashlarini so‘rang." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Купить иностранный номер через eSIM можно, находясь в Узбекистане. Однако выбор страны в каталоге ещё не гарантирует, что вы получите номер с её кодом. В StarsPaymee телефонный номер входит только в пакеты с отметкой «qo‘ng‘iroq + SMS». Перед оплатой уточните международный код, требования к документам и место активации.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#xorijiy-raqam-sotib-olish-uchun", label: "Достаточно ли выбрать страну, чтобы получить иностранный номер?" },
          { href: "#qamrov-mamlakati-va-raqam-kodi", label: "Чем страна покрытия отличается от кода номера?" },
          { href: "#ozbekistonda-turib-raqamni-faollashtirish-mumkinmi", label: "Можно ли активировать иностранный номер в Узбекистане?" },
          { href: "#chet-el-raqamini-olish-uchun", label: "Нужен ли паспорт для покупки иностранной eSIM с номером?" },
          { href: "#telefon-raqami-berilsa-qanday-sms", label: "Какие звонки и SMS будут доступны на иностранном номере?" },
          { href: "#telefon-xorijiy-esimga-mosligini-qanday", label: "Как проверить, подходит ли телефон для зарубежной eSIM?" },
          { href: "#starspaymeeda-telefon-raqami-bor-paketni", label: "Как выбрать eSIM с номером в StarsPaymee за 6 шагов" },
          { href: "#xorijiy-raqam-beradigan-esim-narxini", label: "Как сравнить цены на eSIM с иностранным номером?" },
          { href: "#tolovdan-keyin-esimni-qanday-ornatish", label: "Как установить eSIM после оплаты?" },
        ]}
      />
      <h2 id="xorijiy-raqam-sotib-olish-uchun">Достаточно ли выбрать страну, чтобы получить иностранный номер?</h2>
      <p>Указанные в Mini App StarsPaymee <b>200+ стран</b> относятся к покрытию мобильного интернета. Наличие страны в каталоге само по себе не означает, что вам доступен местный телефонный номер.</p>
      <p>Допустим, вы хотите, чтобы зарубежные клиенты могли звонить вам на местный номер. Вы выбрали в каталоге страну, где они живут. В карточке пакета указаны объём интернета, срок действия и цена. Теперь нужно выяснить, входит ли в пакет телефонный номер.</p>
      <p>В StarsPaymee ориентируйтесь на отметку в карточке пакета.</p>
      <ul>
        <li><b>Есть отметка «qo‘ng‘iroq + SMS»</b> — вместе с пакетом вы получите телефонный номер. Его международный код и условия звонков уточните отдельно.</li>
        <li><b>Отметки нет</b> — пакет предоставляет только доступ к интернету. Телефонный номер, обычные мобильные звонки и SMS в него не входят.</li>
      </ul>
      <p>В <a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">руководстве Apple по использованию eSIM за границей</a> также упоминаются тарифы только с интернетом. При этом многие тарифы местных операторов для путешественников включают местный телефонный номер.</p>
      <p>Если вы впервые пользуетесь цифровой SIM-картой, в <Link href="/blog/esim-nima-qanday-ishlaydi">руководстве о том, как работает eSIM</Link>, описан порядок её установки на телефон.</p>
      <h2 id="qamrov-mamlakati-va-raqam-kodi">Чем страна покрытия отличается от кода номера?</h2>
      <p><b>Страна покрытия</b> показывает, где вы сможете пользоваться мобильным интернетом из пакета. <b>Код номера</b> — международный телефонный код, с которого начинается выделенный вам номер.</p>
      <p>Особенно важно учитывать эту разницу при выборе пакета для нескольких стран. Надпись «… ta davlatda» в карточке показывает, в скольких странах доступен интернет. Она не означает, что для каждой из них вам выдадут отдельный номер.</p>
      <CompareTable
        headers={["Страна покрытия", "Выдают ли номер?", "Код номера", "Требования к документам", "Где проходит активация?"]}
        rows={[
          ["StarsPaymee, пакет только с интернетом — страна или регион из карточки", "Нет", "Номер не предоставляется", "Уточните для выбранного пакета", "Уточните для выбранного пакета"],
          ["StarsPaymee, пакет с отметкой «qo‘ng‘iroq + SMS» — страна или регион из карточки", "Да", "Проверьте в карточке или уточните у поддержки", "Уточните для выбранного пакета", "Уточните для выбранного пакета"],
          ["Страна, в которой работает местный оператор", "Входит во многие тарифы для путешественников", "Проверьте условия тарифа", "Зависят от местных правил", "Сверьтесь с инструкцией оператора"],
          ["Материковый Китай — eSIM местного оператора для iPhone", "Уточните условия тарифа", "Уточните условия тарифа", "Нужно подтвердить личность", "В офисе оператора в материковом Китае"],
        ]}
      />
      <p>Данные в таблице проверены 23 декабря 2026 года. Для конкретного зарубежного тарифа подтвердить одновременно все перечисленные условия не удалось. Поэтому возможность получить определённый код или пройти активацию без документов нужно проверять для каждого пакета отдельно.</p>
      <p>Если вы собираетесь в Турцию, в статье об <Link href="/blog/turkiya-esim-raqam-beradimi">условиях получения телефонного номера с турецкой eSIM</Link> разобран выбор пакета на примере этой страны.</p>
      <InlineCta text={"Услуги для Telegram"} />
      <h2 id="ozbekistonda-turib-raqamni-faollashtirish-mumkinmi">Можно ли активировать иностранный номер в Узбекистане?</h2>
      <p>Некоторые предоплаченные тарифы eSIM можно оформить ещё до поездки на сайте или в приложении оператора. По информации Apple, оператор также может предоставить инструкцию по активации через QR-код или собственное приложение.</p>
      <p>Если вы хотите получить номер дистанционно, заранее уточните условия каждого этапа.</p>
      <Steps>
        <Step title={"Покупка"}>узнайте, можно ли оформить выбранный тариф из Узбекистана. Если нужны документы, спросите, получится ли предоставить их дистанционно.</Step>
        <Step title={"Установка на телефон"}>добавьте готовый профиль eSIM на устройство. StarsPaymee рекомендует сделать это до поездки там, где есть Wi-Fi.</Step>
        <Step title={"Активация"}>выясните, в какой стране номер начнёт работать. Если вам нужно принимать звонки или SMS в Узбекистане, уточните доступность этих услуг именно здесь.</Step>
      </Steps>
      <p>Предположим, поездка запланирована на следующий месяц, а зарубежный клиент хочет позвонить вам уже сегодня. Даже если вы сможете сразу купить и установить eSIM, возможность принять звонок сегодня остаётся под вопросом.</p>
      <p>Уточните у поддержки, активируется ли номер в Узбекистане и будут ли здесь доступны входящие звонки. Если номер заработает только после прибытия в страну назначения, для сегодняшнего разговора он не подойдёт.</p>
      <p>Заодно выясните, с какого момента отсчитывается срок действия пакета. Если до поездки ещё много времени, это поможет выбрать дату покупки и установки.</p>
      <h2 id="chet-el-raqamini-olish-uchun">Нужен ли паспорт для покупки иностранной eSIM с номером?</h2>
      <p>Требования к документам зависят от страны, оператора и тарифа. Согласно руководству Apple, местные правила могут предусматривать предъявление паспорта или другого удостоверения личности при покупке eSIM.</p>
      <p>В некоторых странах для оформления тарифа с оплатой после использования услуг могут потребоваться дополнительные документы или банковские реквизиты.</p>
      <ul>
        <li>Документ, подтверждающий проживание в стране.</li>
        <li>Действующий банковский счёт.</li>
        <li>Кредитная карта.</li>
      </ul>
      <p>Эти требования не распространяются автоматически на все предоплаченные туристические пакеты. Если в карточке выбранного предложения ничего не сказано о документах, уточните этот вопрос до оплаты.</p>
      <h3>Получение местной eSIM в материковом Китае</h3>
      <p>В <a href={"https://support.apple.com/en-us/101569"} target="_blank" rel="noopener noreferrer">справочнике Apple по мобильным операторам</a> указано, что для активации eSIM China Mobile, China Telecom или China Unicom на iPhone нужно посетить офис оператора в материковом Китае. Там проверят личность владельца и проведут активацию.</p>
      <p>Имеет значение и место покупки телефона. По данным Apple, на iPhone, приобретённом за пределами материкового Китая, нельзя использовать eSIM местного оператора материкового Китая.</p>
      <Notice label={"Важно"}>Ограничение касается eSIM местных операторов материкового Китая. Совместимость международного туристического пакета с доступом к интернету в Китае нужно проверять отдельно.</Notice>
      <p>Условия для материкового Китая проверены 23 декабря 2026 года. Если вам нужен номер другой страны, уточните требования соответствующего местного оператора.</p>
      <h2 id="telefon-raqami-berilsa-qanday-sms">Какие звонки и SMS будут доступны на иностранном номере?</h2>
      <p>При выборе пакета учитывайте, для чего вам нужен номер. Возможно, вы ждёте обычного телефонного звонка, хотите получить код подтверждения от банка или собираетесь пользоваться только интернетом. В каждом случае стоит проверить разные условия.</p>
      <h3>Карты и мессенджеры в поездке</h3>
      <p>Для навигации, переписки через интернет и просмотра информации о поездке может хватить пакета только с интернетом. Выберите подходящую зону покрытия, объём трафика и срок действия с учётом маршрута и продолжительности путешествия.</p>
      <h3>Входящий звонок из отеля или от водителя</h3>
      <p>Если с вами должны связаться по телефону, выясните код выделяемого номера и условия приёма входящих звонков. Если вы сами собираетесь звонить, уточните, по каким направлениям разрешены исходящие вызовы и на каких условиях.</p>
      <h3>Код подтверждения от банка или другого сервиса</h3>
      <p><b>Отметка «qo‘ng‘iroq + SMS» не гарантирует получение банковского кода.</b> Проверьте условия приёма входящих SMS по выбранному тарифу и узнайте в банке, принимает ли он иностранные номера такого типа.</p>
      <p>Если вы собираетесь получать коды, находясь в Узбекистане, отдельно уточните, доступны ли здесь входящие SMS.</p>
      <p>В StarsPaymee есть отдельный продукт <Link href="/blog/telegram-raqam-sotib-olish">«Virtual raqam»</Link> для создания аккаунта Telegram. Это виртуальный номер без мобильной связи, который не выполняет функции eSIM.</p>
      <h2 id="telefon-xorijiy-esimga-mosligini-qanday">Как проверить, подходит ли телефон для зарубежной eSIM?</h2>
      <p>Перед покупкой убедитесь, что телефон поддерживает eSIM и у него нет привязки к определённому оператору. Зная точную модель устройства, будет проще выяснить, совместимо ли оно с выбранным пакетом.</p>
      <h3>Ограничения оператора на iPhone</h3>
      <p>Согласно инструкции Apple, для использования услуг другого оператора iPhone должен быть разблокирован для работы с другими сетями. Надпись <b>«No SIM Restrictions»</b> рядом с полем «Блокировка оператором» (Carrier Lock) означает, что такого ограничения нет.</p>
      <p>Даже если вы видите эту надпись, проверьте требования оператора в нужной стране. Например, в материковом Китае учитывается ещё и регион покупки устройства.</p>
      <h3>Настройки eSIM на Samsung Galaxy</h3>
      <p>Согласно <a href={"https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/"} target="_blank" rel="noopener noreferrer">руководству Samsung по eSIM</a>, откройте «Настройки» (Settings) → «Подключения» (Connections) → «Диспетчер SIM-карт» (SIM manager).</p>
      <p>Samsung отмечает, что доступность услуг eSIM может различаться в зависимости от страны и оператора. Если сомневаетесь в совместимости, сообщите поддержке точную модель телефона и название выбранного пакета.</p>
      <p>Информация об устройствах Apple и Samsung проверена 23 декабря 2026 года.</p>
      <h2 id="starspaymeeda-telefon-raqami-bor-paketni">Как выбрать eSIM с номером в StarsPaymee за 6 шагов</h2>
      <p>Сначала определите, какой код страны вам нужен и где вы планируете пользоваться номером. Для приёма местных звонков в поездке и получения SMS на иностранный номер в Узбекистане придётся проверить разные условия.</p>
      <Steps>
        <Step title={"Откройте Mini App"}>в @StarsPaymee_bot перейдите в раздел «eSIM — xorijda internet» с пакетами интернета для зарубежных поездок.</Step>
        <Step title={"Выберите территорию покрытия"}>для одной страны откройте «Davlatlar», для нескольких стран — «Mintaqalar va global». Популярные направления собраны в списке «Mashhur yo‘nalishlar».</Step>
        <Step title={"Изучите карточку пакета"}>проверьте страну или регион, объём интернета и срок действия в днях. Для безлимитного пакета «Cheksiz» найдите надпись «… GB dan keyin tezlik pasayadi», указывающую, после какого объёма трафика снизится скорость.</Step>
        <Step title={"Проверьте наличие номера"}>найдите отметку «qo‘ng‘iroq + SMS». Если вам нужен новый телефонный номер, пакет без этой отметки не подойдёт.</Step>
        <Step title={"Уточните недостающие условия"}>выясните международный код, требования к документам и место активации. Информацию об операторе или партнёрской сети, начале срока действия, пополнении пакета (top-up) и раздаче интернета (hotspot) проверьте в карточке или запросите у <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> до оформления заказа.</Step>
        <Step title={"Сверьте итоговую сумму"}>сравните цену в строке «Sotib olish · … so‘m» с суммой в окне подтверждения оплаты. Ещё раз проверьте выбранный пакет и способ платежа.</Step>
      </Steps>
      <p>В сообщении поддержке укажите направление, объём интернета и срок действия пакета. Можно воспользоваться таким текстом.</p>
      <Notice label={"Важно"}>Я нахожусь в Узбекистане. С каким кодом страны выдаётся номер по этому пакету? Смогу ли я активировать его в Узбекистане и принимать здесь SMS и звонки? Нужен ли паспорт? Обязательно ли посещать офис оператора? С какого момента отсчитывается срок действия пакета?</Notice>
      <p>Если вам нужен номер конкретной страны, убедитесь, что в ответе подтвердили именно её международный код.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты eSIM</a></p>
      <h2 id="xorijiy-raqam-beradigan-esim-narxini">Как сравнить цены на eSIM с иностранным номером?</h2>
      <p>Актуальная цена в сумах указана в карточке пакета в Mini App. Сначала отберите варианты, которые подходят вам по коду номера, месту активации и условиям связи. Затем сравните объём интернета и итоговую стоимость.</p>
      <p>Для пакетов с ограниченным объёмом трафика можно рассчитать стоимость одного гигабайта.</p>
      <p><b>Стоимость 1 ГБ = итоговая сумма к оплате ÷ количество ГБ в пакете.</b></p>
      <p>Возьмём условный пример с двумя пакетами, у которых совпадают покрытие, возможности телефонного номера и срок действия. Буквы A и B обозначают итоговые суммы, которые вы видите в Mini App. Объёмы в таблице приведены для расчёта и не обозначают действующие тарифы.</p>
      <CompareTable
        headers={["Условный пакет", "Итоговая сумма", "Стоимость 1 ГБ"]}
        rows={[
          ["5 ГБ", "A", "A ÷ 5"],
          ["10 ГБ", "B", "B ÷ 10"],
        ]}
      />
      <p>Если сумма B меньше 2 × A, каждый гигабайт в пакете на 10 ГБ обходится дешевле. Однако если на всю поездку вам хватит 5 ГБ, с меньшим пакетом общие расходы могут оказаться ниже.</p>
      <p>Для безлимитного пакета проверьте, после какого объёма трафика снижается скорость. Если номер нужен в основном для звонков, посчитайте, сколько вы доплачиваете за дополнительный интернет.</p>
      <h3>Способ оплаты и итоговая сумма</h3>
      <ul>
        <li><b>«QR code bilan to‘lash»</b> — оплата по QR-коду с карты UzCard или HUMO без комиссии за способ платежа. Переведите точно указанную сумму.</li>
        <li><b>«Balansdan to‘lash»</b> — при оплате с баланса бота комиссия за способ платежа не взимается.</li>
        <li><b>Click SuperApp, Payme, Uzum Bank и Paynet</b> — комиссия отображается отдельной строкой в окне подтверждения.</li>
      </ul>
      <p>QR-код можно сохранить и открыть через раздел «Галерея» в QR-сканере банковского приложения. Если перевести другую сумму, система не распознает платёж автоматически. Когда срок действия QR-кода истёк, создайте новый заказ и не платите по старому коду.</p>
      <h2 id="tolovdan-keyin-esimni-qanday-ornatish">Как установить eSIM после оплаты?</h2>
      <p>Найдите свой заказ в разделе «Mening eSIM’larim» в Mini App. Когда статус «eSIM tayyorlanmoqda…» сменится на «Tayyor», можно приступать к установке. Бот также пришлёт уведомление о готовности eSIM.</p>
      <p>Выберите удобный способ установки.</p>
      <ul>
        <li><b>«Shu telefon»</b> — если устанавливаете eSIM на телефон, с которого оформили заказ, откройте ссылку. На устройстве появится окно добавления eSIM.</li>
        <li><b>«QR-kod»</b> — откройте код на экране другого телефона или компьютера. Отсканируйте его камерой устройства, на которое устанавливаете eSIM.</li>
        <li><b>«Qo‘lda»</b> — для ручной установки введите адрес SM-DP+ и код активации из заказа.</li>
      </ul>
      <p>Установите туристическую eSIM до поездки там, где есть Wi-Fi. По прибытии включите мобильный интернет и роуминг для этой линии eSIM. Остаток трафика можно проверить через «Internet qoldig‘i» → «Tekshirish».</p>
      <p>Никому не сообщайте код активации. Не удаляйте установленную eSIM с телефона, поскольку повторная установка может оказаться недоступной.</p>
      <h3>Если заказ ещё не готов</h3>
      <p>Статус «Buyurtma tekshirilmoqda» означает, что ответ провайдера задерживается и оператор проверит заказ. Если появилась надпись «Pul balansingizga qaytarildi», оформить eSIM не удалось и деньги вернулись на баланс бота.</p>
      <p>При возникновении проблемы обратитесь в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</p>
      <p>Если вам нужен именно иностранный телефонный номер, при выборе <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">пакета eSIM</a> в разделе «eSIM — xorijda internet» ориентируйтесь на подтверждённые условия получения номера, требования к документам и место активации.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/", label: "Galaxy eSIM and supported network carriers | Samsung UK" },
          { href: "https://support.apple.com/en-us/101569", label: "Find wireless carriers and worldwide service providers that offer eSIM service on iPhone - Apple Support" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Если я выберу страну из Узбекистана, мне выдадут номер с её кодом?", answer: "Одного выбора страны недостаточно. Найдите пакет с отметкой «qo‘ng‘iroq + SMS» и уточните, какой международный код получит ваш номер и возможна ли активация в Узбекистане." },
  { question: "Если eSIM доступна для 200+ стран, можно получить номер любой из них?", answer: "Нет. Этот показатель в каталоге StarsPaymee отражает географию доступа к интернету. Наличие телефонного номера проверяется для каждого пакета отдельно." },
  { question: "Какой код будет у номера eSIM, которая работает в нескольких странах?", answer: "Определить международный код по списку стран покрытия нельзя. Если пакет включает номер, проверьте его код в карточке предложения или уточните у поддержки." },
  { question: "Можно ли активировать иностранный номер, не выезжая из Узбекистана?", answer: "Это зависит от тарифа. Даже при дистанционной покупке eSIM нужно заранее получить подтверждение, что номер начнёт работать в Узбекистане." },
  { question: "Можно ли купить иностранную eSIM с номером онлайн без паспорта?", answer: "В зависимости от страны и оператора может понадобиться паспорт или другой документ. До покупки выясните, разрешена ли дистанционная проверка личности." },
  { question: "Придёт ли банковский код на eSIM с отметкой «qo‘ng‘iroq + SMS»?", answer: "Получение кода от банка не гарантировано. Уточните условия приёма SMS по тарифу и узнайте, подходит ли вашему банку такой иностранный номер." },
  { question: "Если я куплю eSIM для интернета, получу ли новый номер для Telegram?", answer: "В пакет только с интернетом телефонный номер не входит. В StarsPaymee для аккаунта Telegram предусмотрен отдельный продукт «Virtual raqam», который не предоставляет мобильную связь." },
  { question: "Будет ли работать eSIM китайского оператора на iPhone, купленном в Узбекистане?", answer: "По информации Apple, iPhone, приобретённый за пределами материкового Китая, не поддерживает eSIM операторов материкового Китая. Совместимость международного туристического пакета нужно уточнять отдельно." },
  { question: "Если установить eSIM до поездки, срок действия начнётся сразу?", answer: "Момент начала отсчёта определяется условиями пакета. Если планируете установить eSIM заранее, выясните этот момент до оплаты." },
  { question: "Куда обратиться, если в карточке eSIM не указан код номера?", answer: "Напишите в @StarsPaymeeSupport, указав страну или регион, объём интернета и срок действия пакета. Сообщите, какой международный код вам нужен, и попросите подтвердить выдачу номера именно с этим кодом." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>You can buy a foreign phone number from Uzbekistan, but choosing a country in an eSIM catalog doesn’t guarantee a number with that country’s calling code. On StarsPaymee, only plans marked “qo‘ng‘iroq + SMS” include a phone number. Check the calling code, ID requirements and activation location before paying.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#xorijiy-raqam-sotib-olish-uchun", label: "Is choosing a country enough to get a foreign phone number?" },
          { href: "#qamrov-mamlakati-va-raqam-kodi", label: "What’s the difference between coverage and a country calling code?" },
          { href: "#ozbekistonda-turib-raqamni-faollashtirish-mumkinmi", label: "Can I activate a foreign number while I’m in Uzbekistan?" },
          { href: "#chet-el-raqamini-olish-uchun", label: "Do I need a passport to get a foreign phone number?" },
          { href: "#telefon-raqami-berilsa-qanday-sms", label: "Which calls and text messages will work with my eSIM?" },
          { href: "#telefon-xorijiy-esimga-mosligini-qanday", label: "How do I check whether my phone supports a foreign eSIM?" },
          { href: "#starspaymeeda-telefon-raqami-bor-paketni", label: "How to choose a StarsPaymee eSIM with a phone number in 6 steps" },
          { href: "#xorijiy-raqam-beradigan-esim-narxini", label: "How do I compare prices for eSIMs with foreign numbers?" },
          { href: "#tolovdan-keyin-esimni-qanday-ornatish", label: "How do I install my eSIM after payment?" },
        ]}
      />
      <h2 id="xorijiy-raqam-sotib-olish-uchun">Is choosing a country enough to get a foreign phone number?</h2>
      <p>The <b>200+ countries</b> listed in the StarsPaymee Mini App refer to mobile data coverage. Finding your destination in the catalog doesn’t automatically mean you can get a local phone number there.</p>
      <p>Suppose you want overseas clients to reach you on a local number. You select their country and find a plan showing the data allowance, validity period and price. Your next step is to check whether the plan includes a phone number.</p>
      <p>Look for the following label on the StarsPaymee plan card.</p>
      <ul>
        <li><b>“Qo‘ng‘iroq + SMS” (calls and texts)</b> — the plan includes a phone number. Confirm the international calling code and calling conditions separately.</li>
        <li><b>No calls and texts label</b> — the plan provides mobile data only. It doesn’t include a phone number, cellular calls or SMS.</li>
      </ul>
      <p><a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple’s guide to using an eSIM abroad</a> also explains that data-only plans are available. Many travel plans offered by local carriers include a local phone number.</p>
      <p>If you’re new to digital SIM cards, our <Link href="/blog/esim-nima-qanday-ishlaydi">guide to how eSIMs work</Link> explains how to install one on your phone.</p>
      <h2 id="qamrov-mamlakati-va-raqam-kodi">What’s the difference between coverage and a country calling code?</h2>
      <p><b>Coverage</b> tells you where you can use the mobile data included in your plan. The <b>country calling code</b> is the international prefix of the phone number assigned to you.</p>
      <p>This distinction matters when choosing a regional eSIM. A plan card showing coverage in several countries tells you where the data service works. It doesn’t mean you’ll receive a separate local number for each country.</p>
      <CompareTable
        headers={["Coverage area", "Phone number included?", "Country calling code", "ID requirements", "Activation location"]}
        rows={[
          ["StarsPaymee data-only plan covering the listed country or region", "No", "No number assigned", "Check the plan", "Check the plan"],
          ["StarsPaymee plan marked “qo‘ng‘iroq + SMS” covering the listed country or region", "Yes", "Check the plan card or ask support", "Check the plan", "Check the plan"],
          ["Country served by a local carrier", "Included in many travel plans", "Check the plan", "Depends on local regulations", "Check the carrier’s instructions"],
          ["Mainland China, local carrier eSIM for iPhone", "Check the plan", "Check the plan", "Identity verification required", "At a carrier store in mainland China"],
        ]}
      />
      <p>The information in this table was checked on December 23, 2026. No specific foreign plan was verified across all five columns. Check the individual plan’s terms before assuming you’ll receive a particular calling code or can activate the number without ID.</p>
      <p>If you’re traveling to Turkey, our guide to <Link href="/blog/turkiya-esim-raqam-beradimi">getting a phone number with a Turkey eSIM</Link> explains how to compare plans for that destination.</p>
      <InlineCta text={"Explore Telegram services"} />
      <h2 id="ozbekistonda-turib-raqamni-faollashtirish-mumkinmi">Can I activate a foreign number while I’m in Uzbekistan?</h2>
      <p>Some prepaid eSIM plans are available for purchase through a carrier’s website or app before you travel. According to Apple, carriers may also provide activation instructions using a QR code or their own app.</p>
      <p>When getting a foreign number remotely, check each stage separately.</p>
      <Steps>
        <Step title={"Purchase"}>confirm that you can buy the plan while in Uzbekistan. If identification is required, ask whether you can complete verification remotely.</Step>
        <Step title={"Installation"}>add the eSIM profile to your phone once it’s ready. StarsPaymee recommends installing it before departure while connected to Wi-Fi.</Step>
        <Step title={"Activation"}>find out where the number starts working. If you need to receive calls or texts in Uzbekistan, confirm that the plan supports those services here.</Step>
      </Steps>
      <p>Imagine your trip is next month, but an overseas client wants to call you today. Being able to purchase and install the eSIM now doesn’t establish whether you can receive that call.</p>
      <p>Ask support whether the number can be activated in Uzbekistan and whether incoming calls work here. A number that becomes usable only upon arrival won’t meet your immediate needs.</p>
      <p>Also check when the plan’s validity period begins. If your departure is still weeks away, this information can help you decide when to buy and install the eSIM.</p>
      <h2 id="chet-el-raqamini-olish-uchun">Do I need a passport to get a foreign phone number?</h2>
      <p>Identification requirements depend on the country, carrier and plan. Apple explains that local regulations may require you to provide a passport or another form of identification when purchasing an eSIM.</p>
      <p>Some countries have additional requirements for postpaid plans, where you pay after using the service. These may include the following documents or financial arrangements.</p>
      <ul>
        <li>Proof of local residency.</li>
        <li>An established bank account.</li>
        <li>A credit card.</li>
      </ul>
      <p>These requirements don’t necessarily apply to every prepaid travel plan. If a plan card says nothing about identification, ask for clarification before assuming you can purchase it without documents.</p>
      <h3>Getting a local eSIM in mainland China</h3>
      <p><a href={"https://support.apple.com/en-us/101569"} target="_blank" rel="noopener noreferrer">Apple’s carrier information</a> states that activating a China Mobile, China Telecom or China Unicom eSIM on an iPhone requires a visit to a carrier store in mainland China. Identity verification and activation take place there.</p>
      <p>Where you purchased your phone also matters. According to Apple, an iPhone purchased outside mainland China cannot use an eSIM issued by a mainland Chinese carrier.</p>
      <Notice label={"Important"}>This restriction applies to eSIMs issued by local carriers in mainland China. Check compatibility separately for international travel plans that provide data coverage in China.</Notice>
      <p>The mainland China requirements were checked on December 23, 2026. For other destinations, consult the relevant carrier’s conditions.</p>
      <h2 id="telefon-raqami-berilsa-qanday-sms">Which calls and text messages will work with my eSIM?</h2>
      <p>Start with what you need the number for. Receiving a call from a hotel, getting a bank verification code and accessing the internet each involve different plan requirements.</p>
      <h3>Using maps and messaging apps while traveling</h3>
      <p>A data-only plan may be enough for navigation, online messaging and checking travel information. Choose the coverage area, data allowance and validity period that suit your trip.</p>
      <h3>Receiving calls from a hotel or driver</h3>
      <p>If someone needs to reach you by phone, confirm the country calling code and incoming call conditions. If you also plan to make calls, ask which destinations you can call and what terms apply.</p>
      <h3>Receiving verification codes from a bank or another service</h3>
      <p><b>The “qo‘ng‘iroq + SMS” label doesn’t guarantee delivery of bank verification codes.</b> Check the plan’s incoming SMS conditions and ask your bank whether it accepts that type of foreign number.</p>
      <p>If you need the code while you’re still in Uzbekistan, confirm that incoming texts work here as well.</p>
      <p>StarsPaymee also offers a separate product called “Virtual raqam” (virtual number), intended exclusively for a Telegram account. It doesn’t provide an eSIM or cellular service.</p>
      <h2 id="telefon-xorijiy-esimga-mosligini-qanday">How do I check whether my phone supports a foreign eSIM?</h2>
      <p>Before buying a plan, make sure your phone supports eSIM technology and is unlocked for use with other carriers. Knowing your exact phone model will help you check compatibility with your chosen plan.</p>
      <h3>Checking carrier restrictions on an iPhone</h3>
      <p>Apple says your iPhone must be unlocked to use another carrier’s service abroad. If you see <b>“No SIM Restrictions”</b> next to Carrier Lock, your iPhone is unlocked.</p>
      <p>You’ll still need to check the requirements of the carrier at your destination. As the mainland China example shows, the region where you purchased your device can also affect eligibility.</p>
      <h3>Finding eSIM settings on a Samsung Galaxy</h3>
      <p>According to <a href={"https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/"} target="_blank" rel="noopener noreferrer">Samsung’s eSIM guide</a>, open Settings → Connections → SIM manager.</p>
      <p>Samsung notes that eSIM service may vary by country and carrier. If you’re unsure about compatibility, send support your exact phone model and the details of the plan you’re considering.</p>
      <p>The Apple and Samsung device information was checked on December 23, 2026.</p>
      <h2 id="starspaymeeda-telefon-raqami-bor-paketni">How to choose a StarsPaymee eSIM with a phone number in 6 steps</h2>
      <p>Decide which country calling code you need and where you’ll use the number. Receiving local calls during a trip and getting texts on a foreign number while in Uzbekistan require different checks.</p>
      <Steps>
        <Step title={"Open the Mini App"}>go to “eSIM — xorijda internet” (internet abroad) inside @StarsPaymee_bot.</Step>
        <Step title={"Choose your coverage area"}>open “Davlatlar” (countries) for a single destination or “Mintaqalar va global” (regional and global) for multiple countries. You can also browse “Mashhur yo‘nalishlar” (popular destinations).</Step>
        <Step title={"Read the plan card"}>check the country or region, data allowance and validity in days. For a “Cheksiz” (unlimited) plan, look for “... GB dan keyin tezlik pasayadi,” which tells you when speeds will decrease.</Step>
        <Step title={"Check for a phone number"}>look for the “qo‘ng‘iroq + SMS” label. Skip plans without this label if you need a new number.</Step>
        <Step title={"Confirm any missing details"}>check the calling code, ID requirements and activation location. Before ordering, confirm the carrier or partner network, validity start date, top-up options and hotspot support on the plan card or with <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
        <Step title={"Compare the final amounts"}>check the price shown under “Sotib olish · … so‘m” against the total on the payment confirmation screen. Review the selected plan and payment method.</Step>
      </Steps>
      <p>When contacting support, include the destination, data allowance and validity period of your chosen plan. You can use this sample message.</p>
      <Notice label={"Important"}>I’m currently in Uzbekistan. Which country calling code comes with this plan? Can I activate the number in Uzbekistan and receive calls and texts here? Do I need a passport or a visit to a carrier store? When does the plan’s validity period begin?</Notice>
      <p>If you need a number from a particular country, make sure the reply confirms the exact calling code you requested.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View eSIM plans</a></p>
      <h2 id="xorijiy-raqam-beradigan-esim-narxini">How do I compare prices for eSIMs with foreign numbers?</h2>
      <p>The Mini App displays current prices in Uzbek soums on each plan card. First, narrow your choices to plans that meet your calling code, activation and communication requirements. Then compare data allowances and final payment amounts.</p>
      <p>For plans with a fixed data allowance, you can calculate the cost per gigabyte.</p>
      <p><b>Cost per GB = final payment amount ÷ included GB.</b></p>
      <p>Consider two hypothetical plans with identical coverage, phone number features and validity periods. A and B represent the final prices you see in the Mini App. The data allowances below are examples, not confirmed offers.</p>
      <CompareTable
        headers={["Example plan", "Final payment", "Cost per GB"]}
        rows={[
          ["5 GB", "A", "A ÷ 5"],
          ["10 GB", "B", "B ÷ 10"],
        ]}
      />
      <p>If B is less than 2 × A, the 10 GB plan costs less per gigabyte. However, if 5 GB will cover your entire trip, the smaller plan may still cost less overall.</p>
      <p>For unlimited plans, check how much data you can use before speeds decrease. If you mainly need the number for calls, consider how much extra you’re paying for additional mobile data.</p>
      <h3>Payment methods and the final amount</h3>
      <ul>
        <li><b>“QR code bilan to‘lash” (pay by QR code)</b> — use an UzCard or HUMO card. There’s no payment method fee. Transfer the exact amount displayed.</li>
        <li><b>“Balansdan to‘lash” (pay from balance)</b> — payments from your bot balance carry no payment method fee.</li>
        <li><b>Click SuperApp, Payme, Uzum Bank and Paynet</b> — the payment method fee appears on a separate line on the confirmation screen.</li>
      </ul>
      <p>You can save the payment QR code and open it through “Galereya” (gallery) in your banking app’s QR scanner. A payment for a different amount won’t be detected automatically. If the QR code has expired, create a new order instead of using the old code.</p>
      <h2 id="tolovdan-keyin-esimni-qanday-ornatish">How do I install my eSIM after payment?</h2>
      <p>Find your order under “Mening eSIM’larim” (my eSIMs) in the Mini App. Once the status changes from “eSIM tayyorlanmoqda…” (preparing your eSIM) to “Tayyor” (ready), you can begin installation. The bot will also notify you when your eSIM is ready.</p>
      <p>Choose the installation method that suits your device.</p>
      <ul>
        <li><b>“Shu telefon” (this phone)</b> — open the link if you’re installing the eSIM on the phone you used to place the order. Your phone will display the Add eSIM screen.</li>
        <li><b>“QR-kod” (QR code)</b> — display the code on another phone or computer and scan it with the phone that will use the eSIM.</li>
        <li><b>“Qo‘lda” (manual)</b> — enter the SM-DP+ address and activation code provided with your order.</li>
      </ul>
      <p>Install your travel eSIM while connected to Wi-Fi. Once you arrive at your destination, enable mobile data and roaming for that eSIM line. To check your remaining data, open “Internet qoldig‘i” (remaining data) → “Tekshirish” (check).</p>
      <p>Keep your activation code private. Avoid deleting the installed eSIM because you might be unable to reinstall it.</p>
      <h3>If your order isn’t ready yet</h3>
      <p>“Buyurtma tekshirilmoqda” (order under review) means the provider’s response is delayed and an operator will review the order. If you see “Pul balansingizga qaytarildi” (money returned to your balance), the eSIM couldn’t be issued and the funds have been returned to your bot balance.</p>
      <p>If you encounter a problem, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</p>
      <p>If you specifically need a foreign phone number, confirm the calling code, ID requirements and activation location before choosing a plan in the “eSIM — xorijda internet” section of the @StarsPaymee_bot Mini App.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View eSIM plans</a></p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://www.samsung.com/uk/support/mobile-devices/galaxy-esim-and-supported-network-carriers/", label: "Galaxy eSIM and supported network carriers | Samsung UK" },
          { href: "https://support.apple.com/en-us/101569", label: "Find wireless carriers and worldwide service providers that offer eSIM service on iPhone - Apple Support" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "If I select a country while I’m in Uzbekistan, will I get a number from that country?", answer: "Selecting a destination alone doesn’t guarantee a local number. Find a plan marked “qo‘ng‘iroq + SMS” and confirm both the assigned country calling code and whether you can activate the number in Uzbekistan." },
  { question: "Does eSIM coverage in 200+ countries mean I can get a phone number from each one?", answer: "No. The figure describes mobile data coverage across the StarsPaymee catalog. Phone number availability depends on the individual plan." },
  { question: "Which country calling code comes with a multi-country eSIM?", answer: "You can’t determine the calling code from the list of covered countries. If the plan includes a number, check its details or ask support which international prefix you’ll receive." },
  { question: "Can I activate a foreign phone number without leaving Uzbekistan?", answer: "That depends on the plan. Even if you can purchase the eSIM remotely, confirm that the number can become active while you’re still in Uzbekistan." },
  { question: "Can I buy a foreign eSIM number online without a passport?", answer: "Depending on the country and carrier, you may need a passport or another form of identification. Ask whether you can complete any required identity verification remotely before purchasing." },
  { question: "Will an eSIM marked “qo‘ng‘iroq + SMS” receive bank verification codes?", answer: "Delivery of bank codes isn’t guaranteed. Check whether the plan supports incoming texts where you’ll be using it and whether your bank accepts the foreign number." },
  { question: "Will a data-only eSIM give me a new number to register on Telegram?", answer: "A data-only eSIM doesn’t include a new phone number. StarsPaymee’s separate “Virtual raqam” product is intended for Telegram accounts and doesn’t provide cellular service." },
  { question: "Can I use a mainland Chinese carrier’s eSIM on an iPhone purchased in Uzbekistan?", answer: "According to Apple, iPhones purchased outside mainland China cannot use an eSIM issued by a mainland Chinese carrier. Check device compatibility separately if you’re considering an international travel eSIM." },
  { question: "Does my plan’s validity period start as soon as I install the eSIM before traveling?", answer: "The start time depends on the plan’s terms. If you intend to install your eSIM well before departure, confirm when the validity period begins before purchasing." },
  { question: "Who can confirm the country calling code if it’s missing from the plan card?", answer: "Send @StarsPaymeeSupport the destination or region, data allowance and validity period of your chosen plan. Specify the calling code you need and ask whether that exact code is included." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 292,
  slug: SLUG,
  category: "Telegram",
  type: "howto",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  keywords: ["xorijiy raqam sotib olish","chet el nomer olish","istalgan davlat esim raqami","xorijiy telefon raqamini onlayn olish","O‘zbekistonda turib chet el raqami olish","eSIM raqam beradimi","SMS va qo‘ng‘iroqli eSIM","купить иностранный номер в Узбекистане","получить зарубежный номер онлайн","eSIM с номером телефона и SMS","можно ли выбрать код страны eSIM","купить eSIM с местным номером"],
  howToSteps: [
    { name: "Xarid qilish", text: "kerakli tarifni O‘zbekistonda turib rasmiylashtirish mumkinligini aniqlang. Hujjat talab qilinsa, uni masofadan taqdim etish mumkinligini so‘rang." },
    { name: "Telefonga o‘rnatish", text: "tayyor eSIM profilini qurilmangizga qo‘shasiz. StarsPaymee safardan oldin Wi-Fi bor joyda o‘rnatishni tavsiya qiladi." },
    { name: "Faollashtirish", text: "raqam qaysi mamlakatda ishlay boshlashini tekshiring. O‘zbekistonda turib qo‘ng‘iroq yoki SMS qabul qilishingiz kerak bo‘lsa, aynan shu imkoniyatni aniqlang." },
  ],
  locales: {
    uz: {
      title: "Xorijiy raqam sotib olish eSIM orqali 6 qadamda mumkinmi?",
      excerpt: "eSIM orqali xorijiy raqam olish mumkin, ammo davlatni tanlashning o‘zi yetmaydi. Paketdagi raqam kodi, hujjat talabi va O‘zbekistonda faollashtirish imkoniyatini tekshirish tartibi.",
      metaTitle: "Xorijiy raqam sotib olish eSIM orqali 6 qadamda mumkinmi?",
      metaDescription: "eSIM orqali xorijiy raqam olish mumkin, ammo davlatni tanlashning o‘zi yetmaydi. Paketdagi raqam kodi, hujjat talabi va O‘zbekistonda faollashtirish…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram xizmatlarini ko‘ring",
      ctaBody: "Botda kerakli bo‘limni oching va buyurtma shartlarini tekshiring.",
      faq: faqUz,
    },
    ru: {
      title: "Как купить eSIM с иностранным номером за 6 шагов?",
      excerpt: "Купить eSIM с иностранным номером можно из Узбекистана, но выбор страны не гарантирует нужный код. Как проверить условия активации, требования к документам и доступность SMS.",
      metaTitle: "Как купить eSIM с иностранным номером за 6 шагов?",
      metaDescription: "Купить eSIM с иностранным номером можно из Узбекистана, но выбор страны не гарантирует нужный код.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Услуги для Telegram",
      ctaBody: "Откройте нужный раздел бота и проверьте условия заказа.",
      faq: faqRu,
    },
    en: {
      title: "Can I Buy a Foreign Phone Number With an eSIM? 6 Steps",
      excerpt: "Yes, some eSIM plans include a foreign phone number. Learn how to check the country calling code, ID requirements and whether you can activate the number in Uzbekistan.",
      metaTitle: "Can I Buy a Foreign Phone Number With an eSIM? 6 Steps",
      metaDescription: "Yes, some eSIM plans include a foreign phone number. Learn how to check the country calling code, ID requirements and whether you can activate the number in…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Explore Telegram services",
      ctaBody: "Open the relevant section in the bot and check the order details.",
      faq: faqEn,
    },
  },
};
