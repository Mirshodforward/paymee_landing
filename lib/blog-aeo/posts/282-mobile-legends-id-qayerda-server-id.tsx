import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "mobile-legends-id-qayerda-server-id";

/**
 * Mobile Legends ID qayerda? 2 ta maydonga nima yozaman?
 *
 * Avtoblogyoz yasagan maqola (2026-12-20): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Mobile Legends o'yinchisi «mobile legends id qayerda» deb qidiradi: profilidagi 12345678(1234) yozuvidan qaysi raqam User ID, qaysi biri Server (Zone) ID ekanini va olmos olishda ularni botning qaysi maydoniga yozishni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-20):
 *   https://activity.mobilelegends.com/en/acclinking/
 *   https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=26910
 *   https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=67439
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Mobile Legends ID qayerda ekanini bilish uchun o‘yinning bosh sahifasida chap yuqoridagi avataringizni bosib, profilni oching. Profilingizda <b>12345678(1234)</b> yozilgan bo‘lsa, botdagi <b>User ID</b> maydoniga <b>12345678</b>, <b>Server (Zone) ID</b> maydoniga esa <b>1234</b> kiriting. Ikkala maydonga ham raqamlarni qavssiz va bo‘shliqsiz yozing.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#mobile-legends-id-qayerda-turadi", label: "Mobile Legends ID qayerda turadi?" },
          { href: "#12345678-1234-yozuvida-qaysi-raqam", label: "12345678(1234) yozuvida qaysi raqam User ID?" },
          { href: "#server-id-va-zone-id", label: "Server ID va Zone ID uchun qaysi raqam kerak?" },
          { href: "#olmos-olish-uchun-idni-botga", label: "Olmos olish uchun ID’ni botga qanday kiritaman?" },
          { href: "#id-kiritishda-qanday-xatolar-uchraydi", label: "ID kiritishda qanday xatolar uchraydi?" },
          { href: "#bot-begona-nik-korsatsa-nima", label: "Bot begona nik ko‘rsatsa nima qilaman?" },
          { href: "#dostimga-olmos-olsam-kimning-idsini", label: "Do‘stimga olmos olsam, kimning ID’sini yozaman?" },
          { href: "#nik-yoki-qurilma-almashsa-qaysi", label: "Nik yoki qurilma almashsa, qaysi ID ishlatiladi?" },
          { href: "#id-togri-lekin-olmos-kelmasa", label: "ID to‘g‘ri, lekin olmos kelmasa nima qilish kerak?" },
        ]}
      />
      <h2 id="mobile-legends-id-qayerda-turadi">Mobile Legends ID qayerda turadi?</h2>
      <p>Mobile Legends: Bang Bang o‘yinida olmos buyurtma qilish uchun kerakli ikkala raqamni ham o‘yin profilingizdan qidiring. Akkauntingizga bog‘langan elektron pochta manzilini yoki telefon raqamini izlashga hojat yo‘q.</p>
      <Steps>
        <Step title={"O‘yinni oching"}>bosh sahifaga, ya’ni lobbiga chiqing. Olmos tushishi kerak bo‘lgan akkaunt ochilganini tekshiring.</Step>
        <Step title={"Avatarni bosing"}>ekranning chap yuqori burchagidagi profil rasmingizni tanlang.</Step>
        <Step title={"Profilni tekshiring"}>ochilgan profil (Profile) oynasida nik yonida yoki ostida ID yozuvini qidiring.</Step>
        <Step title={"Ikkala raqamni toping"}>uzun raqam va uning yonidagi qavs ichiga olingan qisqa raqamga e’tibor bering.</Step>
        <Step title={"ID qatorini saqlab oling"}>raqamlarni botga kiritguningizcha qavslarni saqlang. Shunda birinchi raqam qayerda tugashini adashtirmaysiz.</Step>
      </Steps>
      <p>ID yozuvi ustiga bosib, nusxa olish imkoniyati borligini tekshirib ko‘ring. Bu funksiya barcha qurilmalarda ishlashi tasdiqlanmagan. Nusxa olish imkoni bo‘lmasa, raqamlarni qo‘lda ko‘chiring.</p>
      <p>O‘yin haqidagi ma’lumotlar <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">Mobile Legends rasmiy saytida</a> berilgan. ID Number va Server Number atamalarini <a href={"https://activity.mobilelegends.com/en/acclinking/"} target="_blank" rel="noopener noreferrer">akkauntni bog‘lash sahifasida</a> ham uchratishingiz mumkin.</p>
      <h2 id="12345678-1234-yozuvida-qaysi-raqam">12345678(1234) yozuvida qaysi raqam User ID?</h2>
      <p>ID qatorini ajratishning eng oson yo‘li — ochiluvchi qavsni topish. Ungacha yozilgan uzun raqam o‘yinchining User ID’si, qavs ichidagi qism esa server raqamidir.</p>
      <p><b>Shartli profil namunasi — 12345678(1234)</b></p>
      <CompareTable
        headers={["Profildagi qism", "Ma’nosi", "Botdagi maydon", "Kiritiladigan raqam"]}
        rows={[
          [<span key="r0c0"><b>12345678</b></span>, "O‘yinchi identifikatori", "User ID", "12345678"],
          [<span key="r1c0"><b>(1234)</b></span>, "Server raqami", "Server (Zone) ID", "1234"],
          ["( va )", "Ikki qismni ajratuvchi belgilar", "Hech qaysi maydon", "Kiritilmaydi"],
        ]}
      />
      <p>GemPay’da Mobile Legends olmosini buyurtma qilish uchun User ID maydoniga 8–9 xonali raqam, server maydoniga esa 4 xonali raqam kiritiladi.</p>
      <p>Jadvaldagi raqamlar faqat misol uchun berilgan. Haqiqiy buyurtmada o‘zingizning yoki olmosni oladigan odamning profilidagi ma’lumotlardan foydalaning.</p>
      <h3>User ID 9 xonali bo‘lsa</h3>
      <p>Aytaylik, profilingizda <b>987654321(5678)</b> yozilgan. Bu safar qavsgacha to‘qqizta raqam turibdi. Ularni quyidagicha ajratasiz.</p>
      <ul>
        <li><b>User ID</b> maydoniga 987654321 yozasiz.</li>
        <li><b>Server (Zone) ID</b> maydoniga 5678 yozasiz.</li>
      </ul>
      <p>Birinchi misolga moslashtirish uchun User ID’ning oxirgi raqamini olib tashlamang. Qavs qayerdan boshlansa, User ID o‘sha yerda tugaydi.</p>
      <p>Agar profil yozuvini ko‘chirganingizdan keyin raqamlar soni bot talabiga mos kelmasa, o‘yinga qaytib, ID qatorini yana tekshiring. Yetishmayotgan raqam o‘rniga o‘zingizcha nol qo‘shmang.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="server-id-va-zone-id">Server ID va Zone ID uchun qaysi raqam kerak?</h2>
      <p>GemPay’dagi Mobile Legends buyurtmasida server raqami uchun <b>Server (Zone) ID</b> maydoni ajratilgan. Shu maydonga profilingizdagi qavs ichida turgan to‘rtta raqamni yozasiz.</p>
      <p>Masalan, 12345678(1234) yozuvida server raqami 1234 bo‘ladi. Buyurtmani to‘ldirish uchun Zone ID nomi bilan yana boshqa raqam qidirishingiz shart emas.</p>
      <h3>Server raqami va mamlakat nomi</h3>
      <p>O‘zbekistonda yashayotgan bo‘lsangiz ham, server maydoniga «O‘zbekiston», «UZ» yoki telefon raqamingizning mamlakat kodini kiritmaysiz. Olmos buyurtmasi uchun kerakli server raqamini profilning o‘zidan olasiz.</p>
      <p>Do‘stingiz bilan bir shaharda yashashingiz ham uning server raqamini taxmin qilish uchun asos bo‘lmaydi. U sizga faqat uzun raqamni yuborgan bo‘lsa, qavs ichidagi qismini ham so‘rang.</p>
      <Notice label={"Muhim"}>User ID va Server ID bir akkauntning profilidan olinishi kerak. Turli profillardan olingan raqamlarni bitta buyurtmada ishlatmang.</Notice>
      <p>Raqamlarni topish bo‘yicha qo‘shimcha ko‘rsatmalar <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">GemPay’ning User ID va Server ID qo‘llanmasida</a> berilgan.</p>
      <h2 id="olmos-olish-uchun-idni-botga">Olmos olish uchun ID’ni botga qanday kiritaman?</h2>
      <p>Starstg.uz saytidagi «Mobile Legends Olmos» menyusi GemPay’ning Mobile Legends sahifasini ochadi. Buyurtmani Telegram botidan ham boshlashingiz mumkin.</p>
      <Steps>
        <Step title={"O‘yin bo‘limini oching"}><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali Mobile Legends olmosi buyurtmasiga o‘ting.</Step>
        <Step title={"User ID’ni kiriting"}>birinchi maydonga profildagi qavsgacha bo‘lgan raqamni yozing. Namunamizda bu 12345678.</Step>
        <Step title={"Server raqamini kiriting"}>Server (Zone) ID maydoniga qavs ichidagi 1234 raqamini yozing.</Step>
        <Step title={"Nikni solishtiring"}>bot kiritilgan ma’lumotlar bo‘yicha o‘yinchining nikini bepul ko‘rsatadi. Uni o‘yindagi hozirgi nik bilan taqqoslang.</Step>
        <Step title={"Paketni tanlang"}>nik mos kelsa, kerakli olmos miqdorini belgilang va so‘mdagi summani tekshiring.</Step>
        <Step title={"To‘lovni tasdiqlang"}>oluvchi, olmos soni va yakuniy summa to‘g‘ri ekaniga ishonch hosil qiling.</Step>
      </Steps>
      <p>Olmosning joriy narxi botda ko‘rsatiladi. To‘lov uchun UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalanish mumkin. Mobile Legends buyurtmalarida Payme, Paynet, Visa va Mastercard qabul qilinmaydi.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
      <p>Birinchi marta xarid qilayotgan bo‘lsangiz, <Link href="/blog/mobile-legends-olmos-sotib-olish">O‘zbekistonda Mobile Legends olmosini sotib olish tartibi</Link> bilan ham tanishishingiz mumkin.</p>
      <h3>ID’ni tekshirish uchun parol kerakmi?</h3>
      <p>Oluvchini aniqlash uchun User ID va server raqami yetarli. Olmos yuborish uchun hech kim o‘yin akkauntingizga kirmaydi.</p>
      <p>Quyidagi ma’lumotlarni boshqa odamga bermang.</p>
      <ul>
        <li>Moonton akkauntingiz paroli.</li>
        <li>SMS yoki elektron pochta orqali kelgan kirish kodi.</li>
        <li>Google, Apple yoki Facebook hisobingizga kirish ma’lumotlari.</li>
        <li>Ikki bosqichli himoyaning tasdiqlash kodi.</li>
      </ul>
      <p>Kimdir ID’ni tekshirish bahonasida akkauntingizga kirishni so‘rasa, buyurtmani davom ettirmang.</p>
      <h2 id="id-kiritishda-qanday-xatolar-uchraydi">ID kiritishda qanday xatolar uchraydi?</h2>
      <p>Profildan ID qatorini to‘liq ko‘chirganingizda ikkala raqam ham bitta yozuvda qolishi mumkin. Botga joylashdan oldin qavsning o‘rniga qarab ularni ajrating.</p>
      <p>Quyidagi jadvalda 12345678(1234) namunasi asosida xatolar ko‘rsatilgan.</p>
      <CompareTable
        headers={["Noto‘g‘ri yozuv yoki amal", "Xato sababi", "Qanday tuzatiladi"]}
        rows={[
          ["User ID maydonida 12345678(1234)", "Ikkala raqam bitta maydonda", "Faqat 12345678 yozing"],
          ["User ID maydonida 123456781234", "Server raqami ham qo‘shilib ketgan", "1234 qismini server maydoniga ajrating"],
          ["Server maydonida (1234)", "Qavslar ko‘chib qolgan", "1234 yozing"],
          ["User ID maydonida 1234 5678", "O‘rtada bo‘shliq bor", "12345678 yozing"],
          ["User ID o‘rnida o‘yinchi niki", "O‘yinchi raqami kiritilmagan", "Profildagi uzun raqamni oling"],
          ["Server maydonida 1243", "Oxirgi raqamlar almashgan", "Profildagi 1234 bilan solishtiring"],
          ["Do‘stingizning User ID’si va o‘zingizning server raqamingiz", "Ma’lumotlar turli akkauntlardan olingan", "Ikkala raqamni ham do‘stingizdan so‘rang"],
        ]}
      />
      <h3>Nusxa olinganda qavslar yo‘qolgan bo‘lsa</h3>
      <p>Masalan, saqlab qo‘ygan yozuvingizda faqat 123456781234 qolgan. Oldingi namunaga qarab uni ajratish mumkin, lekin haqiqiy buyurtmada raqamlarni taxminan bo‘lish xatoga olib kelishi mumkin.</p>
      <p>Profilni yana oching. Qavs aynan qayerdan boshlanganini tekshiring va har bir qismni alohida ko‘chiring. Ayniqsa, bir nechta akkauntning ID’sini bir joyda saqlayotgan bo‘lsangiz, har bir yozuv yoniga tegishli nikni yozib qo‘yish foydali.</p>
      <h2 id="bot-begona-nik-korsatsa-nima">Bot begona nik ko‘rsatsa nima qilaman?</h2>
      <p><b>To‘lovni tasdiqlamang.</b> Bot ko‘rsatgan nik siz kutgan nikka mos kelmasa, ikkala maydonni ham tekshiring.</p>
      <p>Aytaylik, profilingizda 12345678(1234) yozilgan. Botga esa User ID sifatida 12345678, server raqami sifatida 1243 kiritdingiz. Birinchi maydon to‘g‘ri to‘ldirilgan, lekin ikkinchisida oxirgi ikkita raqam o‘rin almashgan.</p>
      <p>Xatoni topish uchun quyidagi tartibdan foydalaning.</p>
      <Steps>
        <Step title={"Profilni qayta oching"}>aynan qaysi akkauntga olmos kerakligini aniqlang.</Step>
        <Step title={"User ID’ni tekshiring"}>birinchi raqamdan oxirgisigacha profil bilan solishtiring.</Step>
        <Step title={"Server raqamini tekshiring"}>qavs ichidagi to‘rtta raqamning ketma-ketligini ko‘ring.</Step>
        <Step title={"Nikni qayta solishtiring"}>tuzatilgan ma’lumotlar bo‘yicha bot ko‘rsatgan nikni tekshiring.</Step>
      </Steps>
      <p>Raqamlar profilingizga mos bo‘lsa-yu, begona nik chiqaversa yoki bot akkauntni topa olmasa, to‘lovdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> bilan bog‘laning.</p>
      <p>Hisobga tushgan olmos boshqa akkauntga o‘tkazilmaydi va qaytarilmaydi. Shu sababli nikni to‘lovdan oldin tekshirish zarur.</p>
      <h2 id="dostimga-olmos-olsam-kimning-idsini">Do‘stimga olmos olsam, kimning ID’sini yozaman?</h2>
      <p>Olmos kimning o‘yin balansiga tushishi kerak bo‘lsa, o‘sha odamning User ID va server raqamini kiriting. To‘lovni o‘z kartangizdan amalga oshirishingiz mumkin.</p>
      <p>Do‘stingizga quyidagicha yozishingiz mumkin.</p>
      <Notice label={"Muhim"}>Mobile Legends profilingdagi ID qatorini qavs ichidagi raqam bilan birga yubora olasanmi? Hozirgi nikingni ham yozib yubor, to‘lashdan oldin tekshiraman.</Notice>
      <p>Masalan, do‘stingiz 987654321(5678) yozuvini yubordi. Birinchi maydonga 987654321, ikkinchisiga 5678 kiritasiz. Bot ko‘rsatgan nikni do‘stingiz aytgan nik bilan solishtirasiz.</p>
      <p>Agar do‘stingiz bir nechta akkauntda o‘ynasa, qaysi profiliga olmos kerakligini oldindan aniqlashtiring. Avvalgi buyurtmada ishlatgan raqamlaringiz uning boshqa akkauntiga tegishli bo‘lishi mumkin.</p>
      <p>Sovg‘a uchun do‘stingizning telefoniga yoki elektron pochtasiga kirishingizga hojat yo‘q. Botdagi nikni tekshirish uchun uning hozirgi nikini bilsangiz kifoya.</p>
      <h2 id="nik-yoki-qurilma-almashsa-qaysi">Nik yoki qurilma almashsa, qaysi ID ishlatiladi?</h2>
      <h3>Nikni o‘zgartirgan bo‘lsangiz</h3>
      <p>Nik o‘zgarganda ID saqlanishi haqidagi qoida mavjud rasmiy ma’lumotlarda tasdiqlanmagan. Buyurtma oldidan profilingizni ochib, undagi joriy raqamlarni tekshiring.</p>
      <p>Eski buyurtmada avvalgi nikingiz yozilgan bo‘lsa, yangi buyurtmani hozirgi profilingiz bilan solishtiring. Bot eski yoki sizga tanish bo‘lmagan nikni ko‘rsatsa, sababini aniqlamaguncha pul to‘lamang.</p>
      <h3>Kompyuter yoki emulyatorda o‘ynasangiz</h3>
      <p>Bir xil Mobile Legends akkauntidan foydalansangiz, kompyuter yoki emulyatorda ham o‘sha ID ishlatiladi. Telefon va kompyuterda turli profillar ochilgan bo‘lsa, kerakli hisobni tanlashga e’tibor bering.</p>
      <h3>Advance Server’da o‘ynasangiz</h3>
      <p>Advance Server uchun alohida akkaunt va boshqa ID ishlatiladi. Asosiy akkauntga tushgan olmos Advance Server hisobiga o‘tmaydi.</p>
      <p>Bunday buyurtmani boshlashdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> orqali to‘ldirish imkoniyatini aniqlashtiring.</p>
      <h2 id="id-togri-lekin-olmos-kelmasa">ID to‘g‘ri, lekin olmos kelmasa nima qilish kerak?</h2>
      <p>GemPay’da Mobile Legends olmosi to‘lov tasdiqlangach odatda taxminan 1 daqiqada o‘yin balansiga tushadi. Balans darhol yangilanmasa, takroriy buyurtma berishga shoshilmang.</p>
      <Steps>
        <Step title={"To‘lovni tekshiring"}>pul yechilganini va buyurtma to‘lovi tasdiqlanganini ko‘ring.</Step>
        <Step title={"Oluvchini tekshiring"}>buyurtmadagi User ID va server raqamini o‘yinda ochilgan profil bilan taqqoslang.</Step>
        <Step title={"Balansni qayta ko‘ring"}>aynan kerakli akkauntdagi olmos miqdorini tekshiring.</Step>
        <Step title={"Buyurtma raqamini toping"}>yordam xizmatiga murojaat qilish uchun uni saqlab oling.</Step>
        <Step title={"Yordamga yozing"}><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> manziliga buyurtma raqami va muammoning qisqa tavsifini yuboring.</Step>
      </Steps>
      <p>GemPay qoidalariga ko‘ra, buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan olmos qaytarilmaydi. Yetkazish va qaytarish muddatlari bo‘yicha ma’lumotlar 2026-yil 17-dekabrda tekshirilgan.</p>
      <p>Noto‘g‘ri ID sababli boshqa akkauntga tushgan olmos bilan bajarilmagan buyurtmaning holati farq qiladi. Birinchi buyurtma bo‘yicha javob olmaguningizcha yana pul to‘lamang.</p>
      <p>Qo‘shimcha tekshiruvlar <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">Mobile Legends olmosi kelmaganda nima qilish kerakligi haqidagi qo‘llanmada</a> berilgan.</p>
      <p>Yangi buyurtma berishda avval profildagi uzun raqamni User ID maydoniga, qavs ichidagi to‘rtta raqamni server maydoniga kiriting. Bot ko‘rsatgan nik oluvchiga tegishli ekanini tekshirgach, paket tanlashga o‘ting.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://activity.mobilelegends.com/en/acclinking/", label: "LOG IN – Mobile Legends: Bang Bang" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=26910", label: "[Tutorial] Top Up Dipermudah, Bisa Lewat Website!" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=67439", label: "How to Top-up Using Codashop!" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Profilimda 12345678(1234) turibdi. Qaysi raqamni qaysi maydonga yozaman?", answer: "User ID uchun 12345678, Server (Zone) ID uchun 1234 kiriting. Har bir maydonda faqat tegishli raqamlar bo‘lsin." },
  { question: "Mobile Legends’da Zone ID qayerda yozilgan?", answer: "O‘yin profilingizdagi ID qatorini toping. GemPay buyurtmasida Zone ID so‘ralganda shu qatordagi qavs ichiga olingan server raqamidan foydalanasiz." },
  { question: "User ID necha xonali bo‘lishi kerak?", answer: "GemPay’dagi Mobile Legends buyurtmasi uchun 8 yoki 9 xonali User ID kerak. Server raqami uchun alohida 4 xonali maydon ajratilgan." },
  { question: "Server raqamini qavs bilan yozsam bo‘ladimi?", answer: "Qavslarni olib tashlang. Masalan, profilda (5678) ko‘rinsa, botga 5678 deb yozing." },
  { question: "ID ustiga bossam, nusxa olinmayapti. Nima qilaman?", answer: "Profilni ochiq qoldirib, ikkala raqamni qo‘lda ko‘chiring. Keyin botga yozgan raqamlaringizni o‘yindagi yozuv bilan boshidan oxirigacha solishtiring." },
  { question: "Nikimni o‘zgartirsam, yangi ID kerak bo‘ladimi?", answer: "Nik almashganda ID qanday o‘zgarishi haqida tasdiqlangan qoida topilmadi. Hozirgi profilingizdagi ID’ni ishlating va bot ko‘rsatgan nikni yangi nikingiz bilan solishtiring." },
  { question: "Do‘stim faqat User ID yubordi. Shu yetarlimi?", answer: "GemPay orqali olmos yuborish uchun server raqami ham kerak. Do‘stingizdan ID qatorini qavs ichidagi qismi bilan to‘liq yuborishini so‘rang." },
  { question: "Bot boshqa odamning nikini ko‘rsatdi, to‘lasam bo‘ladimi?", answer: "To‘lovni to‘xtating va ikkala maydonni qayta tekshiring. Raqamlar to‘g‘ri bo‘lsa ham nik mos kelmasa, @StarsPaymeeSupport orqali aniqlashtiring." },
  { question: "Olmos olish uchun Moonton paroli yoki SMS kodi kerakmi?", answer: "Oluvchini topish uchun o‘yinchi ID’si va server raqami kifoya. Parol, SMS kodi yoki boshqa hisoblaringizga kirish ma’lumotlarini hech kimga bermang." },
  { question: "Telefonda va kompyuterda o‘ynasam, qaysi ID’ni yozaman?", answer: "Ikkala qurilmada ham bir akkaunt ochilgan bo‘lsa, bir xil ID’dan foydalanasiz. Turli akkauntlarda o‘ynasangiz, olmos tushishi kerak bo‘lgan profilning raqamlarini oling." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Чтобы найти ID в Mobile Legends, нажмите на аватар в левом верхнем углу главного экрана и откройте профиль. Если в строке ID указано <b>12345678(1234)</b>, введите <b>12345678</b> в поле <b>User ID</b>, а <b>1234</b> — в поле <b>Server (Zone) ID</b>. Оба поля заполняйте без скобок и пробелов.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#mobile-legends-id-qayerda-turadi", label: "Где посмотреть свой ID в Mobile Legends?" },
          { href: "#12345678-1234-yozuvida-qaysi-raqam", label: "Какая часть записи 12345678(1234) относится к User ID?" },
          { href: "#server-id-va-zone-id", label: "Какой номер вводить в поле Server (Zone) ID?" },
          { href: "#olmos-olish-uchun-idni-botga", label: "Как ввести ID в боте для покупки алмазов?" },
          { href: "#id-kiritishda-qanday-xatolar-uchraydi", label: "Какие ошибки встречаются при вводе ID?" },
          { href: "#bot-begona-nik-korsatsa-nima", label: "Что делать, если бот показывает чужой ник?" },
          { href: "#dostimga-olmos-olsam-kimning-idsini", label: "Чей ID указывать, если покупаю алмазы другу?" },
          { href: "#nik-yoki-qurilma-almashsa-qaysi", label: "Какой ID использовать после смены ника или устройства?" },
          { href: "#id-togri-lekin-olmos-kelmasa", label: "Что делать, если ID верный, а алмазы не пришли?" },
        ]}
      />
      <h2 id="mobile-legends-id-qayerda-turadi">Где посмотреть свой ID в Mobile Legends?</h2>
      <p>Оба номера, которые понадобятся для покупки алмазов в Mobile Legends: Bang Bang, можно найти в игровом профиле. Искать адрес электронной почты или номер телефона, привязанный к аккаунту, не нужно.</p>
      <Steps>
        <Step title={"Запустите игру"}>перейдите на главный экран, в лобби. Убедитесь, что вошли в аккаунт, на который хотите зачислить алмазы.</Step>
        <Step title={"Нажмите на аватар"}>выберите изображение своего профиля в левом верхнем углу экрана.</Step>
        <Step title={"Найдите строку ID"}>в открывшемся профиле (Profile) посмотрите рядом с ником или под ним.</Step>
        <Step title={"Найдите оба номера"}>в одной строке должны быть длинный номер и короткий номер в скобках рядом с ним.</Step>
        <Step title={"Сохраните строку целиком"}>пока не перешли к оформлению заказа, оставьте скобки на месте. Так вы точно будете знать, где заканчивается первый номер.</Step>
      </Steps>
      <p>Попробуйте нажать на строку ID и посмотреть, доступно ли копирование. Работа этой функции на всех устройствах не подтверждена. Если скопировать ID не получается, перепишите цифры вручную.</p>
      <p>Информация об игре доступна на <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">официальном сайте Mobile Legends</a>. Обозначения ID Number и Server Number также можно встретить на <a href={"https://activity.mobilelegends.com/en/acclinking/"} target="_blank" rel="noopener noreferrer">странице привязки аккаунта</a>.</p>
      <h2 id="12345678-1234-yozuvida-qaysi-raqam">Какая часть записи 12345678(1234) относится к User ID?</h2>
      <p>Проще всего разделить запись на две части по открывающей скобке. Длинный номер перед ней — это User ID игрока. Внутри скобок указан номер сервера.</p>
      <p><b>Условный пример из профиля — 12345678(1234)</b></p>
      <CompareTable
        headers={["Часть записи в профиле", "Что означает", "Поле в боте", "Что вводить"]}
        rows={[
          [<span key="r0c0"><b>12345678</b></span>, "Идентификатор игрока", "User ID", "12345678"],
          [<span key="r1c0"><b>(1234)</b></span>, "Номер сервера", "Server (Zone) ID", "1234"],
          ["( и )", "Знаки, разделяющие два номера", "Ни одно из полей", "Оставить за пределами полей"],
        ]}
      />
      <p>При оформлении заказа на алмазы Mobile Legends в GemPay для User ID предусмотрено 8–9 цифр, для номера сервера — 4 цифры.</p>
      <p>Числа в таблице приведены для примера. При покупке используйте данные из своего профиля или профиля человека, которому предназначены алмазы.</p>
      <h3>Если в User ID девять цифр</h3>
      <p>Допустим, в вашем профиле указано <b>987654321(5678)</b>. Перед открывающей скобкой стоят девять цифр. При заполнении заказа сохраните их все.</p>
      <ul>
        <li>В поле <b>User ID</b> введите 987654321.</li>
        <li>В поле <b>Server (Zone) ID</b> введите 5678.</li>
      </ul>
      <p>Не отбрасывайте последнюю цифру User ID, чтобы получить восемь цифр, как в первом примере. Ориентируйтесь на положение открывающей скобки.</p>
      <p>Если после копирования количество цифр не совпадает с требованиями бота, вернитесь в игру и ещё раз проверьте строку ID. Не дописывайте ноль вместо недостающей цифры.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="server-id-va-zone-id">Какой номер вводить в поле Server (Zone) ID?</h2>
      <p>В форме заказа алмазов Mobile Legends в GemPay для номера сервера есть поле <b>Server (Zone) ID</b>. В него нужно ввести четыре цифры, которые в игровом профиле стоят в скобках.</p>
      <p>Например, в записи 12345678(1234) номер сервера — 1234. Искать ещё один номер с названием Zone ID для этого заказа не требуется.</p>
      <h3>Номер сервера и страна проживания</h3>
      <p>Даже если вы играете из Узбекистана, в поле сервера не нужно указывать «Узбекистан», «UZ» или телефонный код страны. Нужные цифры берутся из профиля в игре.</p>
      <p>Если вы с другом живёте в одном городе, по своему номеру сервера вы всё равно не сможете определить его номер. Если друг прислал только длинный ID, попросите его отправить и цифры в скобках.</p>
      <Notice label={"Важно"}>User ID и номер сервера должны относиться к одному аккаунту. Не объединяйте в одном заказе данные из разных профилей.</Notice>
      <p>Дополнительные подсказки по поиску номеров есть в <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">инструкции GemPay по User ID и Server ID</a>.</p>
      <h2 id="olmos-olish-uchun-idni-botga">Как ввести ID в боте для покупки алмазов?</h2>
      <p>На сайте Starstg.uz пункт меню «Mobile Legends Olmos» открывает страницу Mobile Legends в GemPay. Начать оформление заказа можно и сразу в Telegram.</p>
      <Steps>
        <Step title={"Откройте раздел игры"}>перейдите к заказу алмазов Mobile Legends в <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Введите User ID"}>в первое поле перенесите цифры перед открывающей скобкой. В нашем примере это 12345678.</Step>
        <Step title={"Укажите номер сервера"}>в поле Server (Zone) ID введите цифры из скобок. В примере это 1234.</Step>
        <Step title={"Сверьте ник"}>бот бесплатно покажет ник игрока по введённым данным. Сравните его с текущим ником в игре.</Step>
        <Step title={"Выберите пакет"}>если ник совпадает, укажите нужное количество алмазов и проверьте стоимость в сумах.</Step>
        <Step title={"Подтвердите оплату"}>перед списанием ещё раз проверьте получателя, количество алмазов и итоговую сумму.</Step>
      </Steps>
      <p>Актуальная цена алмазов отображается в боте. Оплатить заказ можно картой UzCard или HUMO, через Click, Uzum Bank либо с баланса бота GemPay. Для заказов Mobile Legends не принимаются Payme, Paynet, Visa и Mastercard.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends и цены</a></p>
      <p>Если вы впервые пополняете игровой баланс, вам также пригодится <Link href="/blog/mobile-legends-olmos-sotib-olish">инструкция по покупке алмазов Mobile Legends в Узбекистане</Link>.</p>
      <h3>Нужен ли пароль для проверки ID?</h3>
      <p>Для поиска получателя достаточно User ID и номера сервера. Чтобы зачислить алмазы, сотрудникам сервиса не требуется входить в ваш игровой аккаунт.</p>
      <p>Никому не передавайте следующие данные.</p>
      <ul>
        <li>Пароль от аккаунта Moonton.</li>
        <li>Код входа из SMS или письма на электронной почте.</li>
        <li>Данные для входа в Google, Apple или Facebook.</li>
        <li>Код двухфакторной аутентификации.</li>
      </ul>
      <p>Если кто-то под предлогом проверки ID просит предоставить доступ к аккаунту, прервите оформление заказа.</p>
      <h2 id="id-kiritishda-qanday-xatolar-uchraydi">Какие ошибки встречаются при вводе ID?</h2>
      <p>При копировании строки из профиля оба номера могут сохраниться вместе. Прежде чем вставлять данные в поля бота, найдите скобки и разделите запись на две части.</p>
      <p>В таблице разобраны ошибки на примере профиля с записью 12345678(1234).</p>
      <CompareTable
        headers={["Ошибка при заполнении", "В чём проблема", "Как исправить"]}
        rows={[
          ["В поле User ID указано 12345678(1234)", "Оба номера попали в одно поле", "Оставьте только 12345678"],
          ["В поле User ID указано 123456781234", "К ID игрока добавился номер сервера", "Перенесите 1234 в поле сервера"],
          ["В поле сервера указано (1234)", "Вместе с цифрами скопировались скобки", "Введите 1234"],
          ["В поле User ID указано 1234 5678", "Между цифрами остался пробел", "Введите 12345678"],
          ["Вместо User ID указан ник", "Отсутствует числовой идентификатор игрока", "Найдите длинный номер в профиле"],
          ["В поле сервера указано 1243", "Последние две цифры поменялись местами", "Сверьте запись с номером 1234 в профиле"],
          ["Введены User ID друга и ваш номер сервера", "Данные взяты из разных аккаунтов", "Попросите друга прислать оба номера"],
        ]}
      />
      <h3>Если при копировании пропали скобки</h3>
      <p>Допустим, в заметках у вас сохранилась только строка 123456781234. По предыдущему примеру легко понять, где её разделить. Но при оформлении реального заказа лучше не угадывать границу между номерами.</p>
      <p>Откройте профиль ещё раз. Посмотрите, где именно начинается скобка, и перепишите каждую часть отдельно. Если вы храните в одной заметке ID нескольких аккаунтов, рядом с каждой записью укажите соответствующий ник.</p>
      <h2 id="bot-begona-nik-korsatsa-nima">Что делать, если бот показывает чужой ник?</h2>
      <p><b>Не подтверждайте оплату.</b> Если бот нашёл игрока с другим ником, проверьте содержимое обоих полей.</p>
      <p>Предположим, в профиле указано 12345678(1234). В поле User ID вы ввели 12345678, а в поле сервера — 1243. Первый номер указан верно, зато во втором последние две цифры поменялись местами.</p>
      <p>Чтобы найти ошибку, выполните четыре проверки.</p>
      <Steps>
        <Step title={"Вернитесь в профиль"}>убедитесь, что открыли именно тот аккаунт, на который должны поступить алмазы.</Step>
        <Step title={"Проверьте User ID"}>сравните с профилем каждую цифру от первой до последней.</Step>
        <Step title={"Проверьте номер сервера"}>обратите внимание на порядок четырёх цифр в скобках.</Step>
        <Step title={"Снова сверьте ник"}>после исправления данных посмотрите, какого игрока нашёл бот.</Step>
      </Steps>
      <p>Если оба номера совпадают с профилем, но бот по-прежнему показывает чужой ник или не находит аккаунт, до оплаты обратитесь в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p>Уже зачисленные алмазы нельзя вернуть или перенести на другой аккаунт. Поэтому получателя стоит проверить, пока деньги ещё не списаны.</p>
      <h2 id="dostimga-olmos-olsam-kimning-idsini">Чей ID указывать, если покупаю алмазы другу?</h2>
      <p>Введите User ID и номер сервера того человека, на игровой баланс которого должны поступить алмазы. Оплатить покупку можно со своей карты.</p>
      <p>Вот как можно попросить друга прислать нужные данные.</p>
      <Notice label={"Важно"}>Пришли, пожалуйста, всю строку ID из профиля Mobile Legends вместе с цифрами в скобках. И напиши свой нынешний ник, чтобы я мог сверить его перед оплатой.</Notice>
      <p>Допустим, друг прислал запись 987654321(5678). В первое поле введите 987654321, во второе — 5678. Затем сравните ник, который покажет бот, с ником из сообщения друга.</p>
      <p>Если друг играет на нескольких аккаунтах, заранее уточните, какой именно он хочет пополнить. Сохранённые данные от предыдущей покупки могут относиться к другому его профилю.</p>
      <p>Для такого подарка вам не понадобится доступ к телефону или электронной почте друга. Чтобы проверить результат поиска в боте, достаточно знать его текущий игровой ник.</p>
      <h2 id="nik-yoki-qurilma-almashsa-qaysi">Какой ID использовать после смены ника или устройства?</h2>
      <h3>Если вы сменили ник</h3>
      <p>В доступных официальных материалах не удалось подтвердить, сохраняется ли ID при смене ника. Перед покупкой откройте игровой профиль и сверьте указанные в нём номера.</p>
      <p>Даже если в предыдущем заказе остался старый ник, ориентируйтесь на данные текущего профиля. Если бот показывает прежний или незнакомый ник, отложите оплату до выяснения причины.</p>
      <h3>Если вы играете на компьютере или в эмуляторе</h3>
      <p>При входе в один и тот же аккаунт Mobile Legends на телефоне и компьютере используется один ID. Это относится и к игре через эмулятор. Если на устройствах открыты разные профили, проверьте, какой из них вы собираетесь пополнить.</p>
      <h3>Если вы играете на Advance Server</h3>
      <p>Для Advance Server используется отдельный аккаунт с другим ID. Алмазы, зачисленные на основной аккаунт, на баланс Advance Server не переходят.</p>
      <p>Перед оформлением такого заказа уточните возможность пополнения через <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <h2 id="id-togri-lekin-olmos-kelmasa">Что делать, если ID верный, а алмазы не пришли?</h2>
      <p>При покупке через GemPay алмазы Mobile Legends обычно поступают на игровой баланс примерно через 1 минуту после подтверждения оплаты. Если баланс не обновился сразу, не спешите оформлять повторный заказ.</p>
      <Steps>
        <Step title={"Проверьте оплату"}>убедитесь, что деньги списаны и оплата заказа подтверждена.</Step>
        <Step title={"Сверьте получателя"}>сравните User ID и номер сервера в заказе с данными открытого в игре профиля.</Step>
        <Step title={"Ещё раз посмотрите баланс"}>проверьте количество алмазов именно на нужном аккаунте.</Step>
        <Step title={"Найдите номер заказа"}>сохраните его для обращения в службу поддержки.</Step>
        <Step title={"Напишите в поддержку"}>отправьте в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа и краткое описание проблемы.</Step>
      </Steps>
      <p>По правилам GemPay, если заказ не выполнен, деньги возвращаются в полном объёме в течение 3 рабочих дней. Алмазы, уже поступившие на игровой баланс, возврату не подлежат. Сроки зачисления и возврата проверены 17 декабря 2026 года.</p>
      <p>Если из-за ошибки в ID алмазы поступили на чужой аккаунт, правила возврата за невыполненный заказ на такую ситуацию не распространяются. Дождитесь ответа по первой покупке, прежде чем снова платить.</p>
      <p>Дополнительные способы проверки описаны в <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">инструкции на случай, если алмазы Mobile Legends не пришли</a>.</p>
      <p>При следующем пополнении перенесите длинный номер из профиля в поле User ID, а четыре цифры из скобок — в поле сервера. К выбору пакета переходите после того, как убедитесь, что бот нашёл нужного игрока.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends и цены</a></p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://activity.mobilelegends.com/en/acclinking/", label: "LOG IN – Mobile Legends: Bang Bang" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=26910", label: "[Tutorial] Top Up Dipermudah, Bisa Lewat Website!" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=67439", label: "How to Top-up Using Codashop!" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "В профиле написано 12345678(1234). Что вводить в каждое поле?", answer: "В User ID укажите 12345678, а в Server (Zone) ID — 1234. В каждом поле должны остаться только соответствующие цифры." },
  { question: "Где найти Zone ID в Mobile Legends?", answer: "Откройте профиль игрока и найдите строку ID. Для заполнения поля Zone ID в GemPay используйте номер сервера, который указан в скобках." },
  { question: "Сколько цифр должно быть в User ID?", answer: "Для заказа алмазов Mobile Legends в GemPay нужен User ID из 8 или 9 цифр. Четырёхзначный номер сервера вводится отдельно." },
  { question: "Можно ли вводить номер сервера вместе со скобками?", answer: "Скобки нужно убрать. Если в профиле вы видите (5678), в боте достаточно написать 5678." },
  { question: "Нажимаю на ID, но он не копируется. Что делать?", answer: "Оставьте профиль открытым и перепишите оба номера вручную. После ввода последовательно сверьте все цифры в боте с записью в игре." },
  { question: "Понадобится ли новый ID, если я поменяю ник?", answer: "Подтверждённого правила о том, меняется ли ID вместе с ником, найти не удалось. Возьмите номера из текущего профиля и убедитесь, что бот показывает ваш новый ник." },
  { question: "Друг прислал только User ID. Этого хватит для покупки?", answer: "Для пополнения через GemPay понадобится ещё и номер сервера. Попросите друга прислать строку ID целиком, включая часть в скобках." },
  { question: "Бот показывает ник другого игрока. Можно оплачивать заказ?", answer: "Отложите оплату и заново сверьте оба номера. Если ошибок в цифрах нет, а ник всё равно чужой, обратитесь в @StarsPaymeeSupport." },
  { question: "Нужен ли пароль Moonton или код из SMS для покупки алмазов?", answer: "Получателя можно найти по ID игрока и номеру сервера. Никому не сообщайте пароль, коды из SMS и данные для входа в другие аккаунты." },
  { question: "Какой ID указывать, если я играю и на телефоне, и на компьютере?", answer: "Если на обоих устройствах вы вошли в один аккаунт, ID будет одинаковым. Если аккаунты разные, используйте данные профиля, на который хотите получить алмазы." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To find your Mobile Legends ID, tap your avatar in the top-left corner of the game’s home screen to open your profile. If your ID reads <b>12345678(1234)</b>, enter <b>12345678</b> in the <b>User ID</b> field and <b>1234</b> in the <b>Server (Zone) ID</b> field. Leave out the parentheses and spaces.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#mobile-legends-id-qayerda-turadi", label: "Where is my Mobile Legends ID?" },
          { href: "#12345678-1234-yozuvida-qaysi-raqam", label: "Which part of 12345678(1234) is my User ID?" },
          { href: "#server-id-va-zone-id", label: "Which number goes in the Server ID or Zone ID field?" },
          { href: "#olmos-olish-uchun-idni-botga", label: "How do I enter my ID when buying diamonds?" },
          { href: "#id-kiritishda-qanday-xatolar-uchraydi", label: "What are the most common mistakes when entering an ID?" },
          { href: "#bot-begona-nik-korsatsa-nima", label: "What if the bot shows someone else’s nickname?" },
          { href: "#dostimga-olmos-olsam-kimning-idsini", label: "Whose ID should I use when buying diamonds for a friend?" },
          { href: "#nik-yoki-qurilma-almashsa-qaysi", label: "Which ID should I use after changing my nickname or device?" },
          { href: "#id-togri-lekin-olmos-kelmasa", label: "What if my ID is correct but my diamonds haven’t arrived?" },
        ]}
      />
      <h2 id="mobile-legends-id-qayerda-turadi">Where is my Mobile Legends ID?</h2>
      <p>You’ll find both numbers you need to buy Mobile Legends: Bang Bang diamonds in your in-game profile. You won’t need to look up the email address or phone number linked to your account.</p>
      <Steps>
        <Step title={"Open the game"}>go to the main screen, also known as the lobby. Make sure you’re signed in to the account that should receive the diamonds.</Step>
        <Step title={"Tap your avatar"}>select your profile picture in the top-left corner of the screen.</Step>
        <Step title={"Check your profile"}>look for the ID next to or below your in-game nickname on the Profile screen.</Step>
        <Step title={"Find both numbers"}>look for a long number followed by a shorter number in parentheses.</Step>
        <Step title={"Save the full ID"}>keep the parentheses when copying the numbers into your notes. They’ll help you see where the first number ends when you fill out the order.</Step>
      </Steps>
      <p>Try tapping the ID to see whether your device lets you copy it. This feature hasn’t been confirmed for every device. If tapping doesn’t work, write down both numbers manually.</p>
      <p>You can find general information about the game on the <a href={"https://www.mobilelegends.com"} target="_blank" rel="noopener noreferrer">official Mobile Legends website</a>. You may also come across the terms “ID Number” and “Server Number” on the <a href={"https://activity.mobilelegends.com/en/acclinking/"} target="_blank" rel="noopener noreferrer">account linking page</a>.</p>
      <h2 id="12345678-1234-yozuvida-qaysi-raqam">Which part of 12345678(1234) is my User ID?</h2>
      <p>The easiest way to separate the two numbers is to find the opening parenthesis. The long number before it is your User ID. The digits inside the parentheses are your server number.</p>
      <p><b>Example profile ID — 12345678(1234)</b></p>
      <CompareTable
        headers={["Part of the profile ID", "What it means", "Field in the bot", "What to enter"]}
        rows={[
          [<span key="r0c0"><b>12345678</b></span>, "Player identifier", "User ID", "12345678"],
          [<span key="r1c0"><b>(1234)</b></span>, "Server number", "Server (Zone) ID", "1234"],
          ["( and )", "Separate the two numbers", "Neither field", "Leave these out"],
        ]}
      />
      <p>GemPay’s Mobile Legends diamond order form requires an 8- or 9-digit User ID and a 4-digit server number.</p>
      <p>The numbers in the table are examples. For an actual order, use the details from your own profile or the profile of the person receiving the diamonds.</p>
      <h3>What if my User ID has 9 digits?</h3>
      <p>Suppose your profile shows <b>987654321(5678)</b>. This time, there are nine digits before the opening parenthesis. Enter them as follows.</p>
      <ul>
        <li>Enter 987654321 in the <b>User ID</b> field.</li>
        <li>Enter 5678 in the <b>Server (Zone) ID</b> field.</li>
      </ul>
      <p>Keep all nine digits of your User ID. There’s no need to remove the last digit to match the first example. Your User ID ends where the opening parenthesis begins.</p>
      <p>If the numbers you copied don’t match the lengths required by the bot, return to your profile and check the ID again. Never add a zero to make up for a missing digit.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="server-id-va-zone-id">Which number goes in the Server ID or Zone ID field?</h2>
      <p>GemPay’s Mobile Legends order form has a field labeled <b>Server (Zone) ID</b>. Enter the four digits shown inside the parentheses on your profile.</p>
      <p>For example, if your profile displays 12345678(1234), your server number is 1234. You don’t need to find another number labeled “Zone ID” to complete this order.</p>
      <h3>Server numbers and country codes</h3>
      <p>If you live in Uzbekistan, leave “Uzbekistan,” “UZ” and your telephone country code out of the server field. Your in-game profile provides the server number you need for a diamond purchase.</p>
      <p>Living in the same city as a friend doesn’t tell you which server number to use for their account, either. If they’ve sent you only the long number, ask for the digits in parentheses as well.</p>
      <Notice label={"Important"}>Both the User ID and Server ID must come from the same account. Never combine numbers from two different profiles in a single order.</Notice>
      <p>For more help locating the numbers, see <a href={"https://www.gempay.uz/blog/mobile-legends-user-id-server-id-qayerda"} target="_blank" rel="noopener noreferrer">GemPay’s guide to finding your User ID and Server ID</a>.</p>
      <h2 id="olmos-olish-uchun-idni-botga">How do I enter my ID when buying diamonds?</h2>
      <p>The “Mobile Legends Olmos” menu item on Starstg.uz opens GemPay’s Mobile Legends page. You can also start your order directly in Telegram.</p>
      <Steps>
        <Step title={"Open the game’s order form"}>go to the Mobile Legends diamond section in <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Enter your User ID"}>type the number that appears before the opening parenthesis in your profile. In our example, that’s 12345678.</Step>
        <Step title={"Enter your server number"}>type 1234, the number inside the parentheses, in the Server (Zone) ID field.</Step>
        <Step title={"Check the nickname"}>the bot displays the player’s nickname at no charge. Compare it with the current nickname shown in the game.</Step>
        <Step title={"Choose a diamond package"}>once the nickname matches, select the number of diamonds you want and check the price in Uzbek soums.</Step>
        <Step title={"Confirm your payment"}>make sure the recipient, diamond quantity and final amount are correct.</Step>
      </Steps>
      <p>The bot displays current diamond prices. You can pay using UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Mobile Legends orders don’t accept Payme, Paynet, Visa or Mastercard.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">View Mobile Legends diamond packages</a></p>
      <p>If this is your first purchase, take a moment to review the payment options available in Uzbekistan before placing your order.</p>
      <h3>Do I need a password to verify my ID?</h3>
      <p>Your User ID and server number are enough to identify the recipient. Nobody needs to sign in to your game account to deliver diamonds.</p>
      <p>Keep the following information private.</p>
      <ul>
        <li>Your Moonton account password.</li>
        <li>Login codes received by text message or email.</li>
        <li>Your Google, Apple or Facebook login details.</li>
        <li>Two-factor authentication codes.</li>
      </ul>
      <p>If someone asks to sign in to your account to “verify your ID,” stop the transaction.</p>
      <h2 id="id-kiritishda-qanday-xatolar-uchraydi">What are the most common mistakes when entering an ID?</h2>
      <p>Copying the entire ID from your profile may leave you with both numbers in a single line. Before pasting anything into the bot, use the parentheses to separate the two parts.</p>
      <p>The table below shows common mistakes using the example 12345678(1234).</p>
      <CompareTable
        headers={["Incorrect entry or action", "What went wrong", "How to fix it"]}
        rows={[
          ["12345678(1234) in the User ID field", "Both numbers are in one field", "Enter only 12345678"],
          ["123456781234 in the User ID field", "The server number is attached to the User ID", "Move 1234 to the server field"],
          ["(1234) in the server field", "The parentheses were copied too", "Enter 1234"],
          ["1234 5678 in the User ID field", "There’s a space between the digits", "Enter 12345678"],
          ["A nickname in the User ID field", "The player’s numeric ID is missing", "Find the long number on the profile"],
          ["1243 in the server field", "The last two digits are reversed", "Check against 1234 on the profile"],
          ["Your friend’s User ID and your own server number", "The numbers come from different accounts", "Ask your friend for both numbers"],
        ]}
      />
      <h3>What if the parentheses disappeared when I copied my ID?</h3>
      <p>Suppose your saved note contains only 123456781234. You can work out where to split it from our earlier example, but guessing where to divide an actual player’s ID could lead to a mistake.</p>
      <p>Open the profile again and check exactly where the opening parenthesis appears. Copy each number separately. If you keep several players’ IDs in the same note, write the corresponding nickname beside each entry so you can tell them apart.</p>
      <h2 id="bot-begona-nik-korsatsa-nima">What if the bot shows someone else’s nickname?</h2>
      <p><b>Don’t confirm the payment.</b> If the nickname displayed by the bot is different from the one you expected, check both fields again.</p>
      <p>Imagine your profile shows 12345678(1234). You entered 12345678 as your User ID and 1243 as your server number. The first field is correct, but the last two digits in the second field are reversed.</p>
      <p>Work through these checks to find the mistake.</p>
      <Steps>
        <Step title={"Reopen the profile"}>confirm which account should receive the diamonds.</Step>
        <Step title={"Check the User ID"}>compare every digit with the number on the profile, from beginning to end.</Step>
        <Step title={"Check the server number"}>make sure the four digits inside the parentheses are in the correct order.</Step>
        <Step title={"Compare the nickname again"}>check the name the bot displays after you correct the numbers.</Step>
      </Steps>
      <p>If both numbers match the profile but the bot still displays an unfamiliar nickname or can’t find the account, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before paying.</p>
      <p>Once diamonds have been credited to an account, they can’t be transferred to another account or refunded. That’s why checking the nickname before payment matters.</p>
      <h2 id="dostimga-olmos-olsam-kimning-idsini">Whose ID should I use when buying diamonds for a friend?</h2>
      <p>Enter the User ID and server number of the person whose game balance should receive the diamonds. You can pay with your own card.</p>
      <p>Here’s a message you can send your friend.</p>
      <Notice label={"Important"}>Can you send me the full ID from your Mobile Legends profile, including the number in parentheses? Please send your current in-game nickname too, so I can check it before paying.</Notice>
      <p>Suppose your friend sends you 987654321(5678). Enter 987654321 in the first field and 5678 in the second. Compare the nickname displayed by the bot with the one your friend sent you.</p>
      <p>If your friend plays on several accounts, ask which profile they want the diamonds delivered to. The numbers you saved from an earlier purchase might belong to another one of their accounts.</p>
      <p>You don’t need access to your friend’s phone or email to send diamonds as a gift. Knowing their current nickname is enough to check the name returned by the bot.</p>
      <h2 id="nik-yoki-qurilma-almashsa-qaysi">Which ID should I use after changing my nickname or device?</h2>
      <h3>If you’ve changed your nickname</h3>
      <p>The available official information doesn’t confirm whether your ID stays the same after a nickname change. Open your profile and check the numbers currently displayed before placing an order.</p>
      <p>If an earlier order shows your old nickname, use your current in-game profile to verify the new order. If the bot displays your old nickname or a name you don’t recognize, wait until you’ve found out why before paying.</p>
      <h3>If you play on a computer or emulator</h3>
      <p>You use the same ID on a computer or emulator when you’re signed in to the same Mobile Legends account. If your phone and computer have different profiles open, make sure you select the account you want to top up.</p>
      <h3>If you play on the Advance Server</h3>
      <p>The Advance Server uses a separate account with a different ID. Diamonds credited to your main account won’t carry over to your Advance Server account.</p>
      <p>Before starting an order for that account, check with <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> whether a top-up is available.</p>
      <h2 id="id-togri-lekin-olmos-kelmasa">What if my ID is correct but my diamonds haven’t arrived?</h2>
      <p>GemPay usually delivers Mobile Legends diamonds to your game balance about 1 minute after payment is confirmed. If your balance doesn’t update immediately, hold off on placing another order.</p>
      <Steps>
        <Step title={"Check your payment"}>verify that the money was deducted and that the order payment was confirmed.</Step>
        <Step title={"Check the recipient"}>compare the User ID and server number on the order with the profile currently open in your game.</Step>
        <Step title={"Check your balance again"}>look at the diamond count on the intended account.</Step>
        <Step title={"Find your order number"}>save it so you can provide it to support.</Step>
        <Step title={"Contact support"}>send your order number and a brief description of the problem to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
      </Steps>
      <p>Under GemPay’s refund policy, an unfulfilled order is refunded in full within 3 business days. Diamonds already credited to an account are non-refundable. Delivery and refund times were checked on December 17, 2026.</p>
      <p>An order delivered to the wrong account because of an incorrect ID is different from an unfulfilled order. Wait for a response about the original transaction before paying again.</p>
      <p>You’ll find additional troubleshooting steps in the <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">guide to missing Mobile Legends diamonds</a>.</p>
      <p>For your next order, enter the long number from the profile in the User ID field and the four digits in parentheses in the server field. Once you’ve confirmed that the displayed nickname belongs to the recipient, you can choose a package.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">View Mobile Legends diamond packages</a></p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://activity.mobilelegends.com/en/acclinking/", label: "LOG IN – Mobile Legends: Bang Bang" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=26910", label: "[Tutorial] Top Up Dipermudah, Bisa Lewat Website!" },
          { href: "https://forum.mobilelegends.com/forum.php?mod=viewthread&tid=67439", label: "How to Top-up Using Codashop!" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "My profile shows 12345678(1234). Which number goes in each field?", answer: "Use 12345678 for User ID and 1234 for Server (Zone) ID. Each field should contain only its corresponding digits." },
  { question: "Where can I find my Zone ID in Mobile Legends?", answer: "Look for the ID on your in-game profile. When GemPay asks for your Zone ID, use the server number enclosed in parentheses on that line." },
  { question: "How many digits should my User ID have?", answer: "GemPay requires an 8- or 9-digit User ID for Mobile Legends orders. There’s a separate field for the 4-digit server number." },
  { question: "Should I include the parentheses when entering my server number?", answer: "Leave the parentheses out. If your profile shows (5678), type 5678 into the bot." },
  { question: "Tapping my ID doesn’t copy it. What should I do?", answer: "Keep your profile open and write down both numbers manually. Compare everything you entered in the bot with the original ID, digit by digit." },
  { question: "Do I need a new ID after changing my nickname?", answer: "There’s no confirmed rule in the available information about what happens to your ID when you change your nickname. Use the numbers currently shown on your profile and check that the bot displays your new nickname." },
  { question: "My friend only sent me their User ID. Is that enough?", answer: "You’ll also need their server number to send diamonds through GemPay. Ask them to share the complete ID, including the part in parentheses." },
  { question: "The bot shows another player’s nickname. Can I still pay?", answer: "Pause the payment and double-check both numbers. If the nickname still doesn’t match despite the numbers being correct, contact @StarsPaymeeSupport first." },
  { question: "Do I need my Moonton password or an SMS code to buy diamonds?", answer: "The player’s ID and server number are sufficient to identify the recipient. Keep your password, SMS codes and other account login details private." },
  { question: "Which ID should I enter if I play on both my phone and computer?", answer: "If you use the same account on both devices, the ID is the same. If you play on different accounts, take both numbers from the profile that should receive the diamonds." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 282,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  keywords: ["mobile legends id qayerda","mlbb server id topish","zone id nima","mobile legends user id qayerda","mobile legends server id qayerda","mlbb id qanday topiladi","mobile legends olmos uchun id","где найти id mobile legends","zone id mobile legends что это","как узнать server id mlbb","айди и сервер мобайл легенд"],
  howToSteps: [
    { name: "O‘yinni oching", text: "bosh sahifaga, ya’ni lobbiga chiqing. Olmos tushishi kerak bo‘lgan akkaunt ochilganini tekshiring." },
    { name: "Avatarni bosing", text: "ekranning chap yuqori burchagidagi profil rasmingizni tanlang." },
    { name: "Profilni tekshiring", text: "ochilgan profil (Profile) oynasida nik yonida yoki ostida ID yozuvini qidiring." },
    { name: "Ikkala raqamni toping", text: "uzun raqam va uning yonidagi qavs ichiga olingan qisqa raqamga e’tibor bering." },
    { name: "ID qatorini saqlab oling", text: "raqamlarni botga kiritguningizcha qavslarni saqlang. Shunda birinchi raqam qayerda tugashini adashtirmaysiz." },
  ],
  locales: {
    uz: {
      title: "Mobile Legends ID qayerda? 2 ta maydonga nima yozaman?",
      excerpt: "Mobile Legends ID o‘yin profilingizda ko‘rinadi. 12345678(1234) yozuvida User ID — 12345678, server raqami — 1234. Ularni botga alohida kiritish va nikni tekshirish tartibini bilib oling.",
      metaTitle: "Mobile Legends ID qayerda? 2 ta maydonga nima yozaman?",
      metaDescription: "Mobile Legends ID o‘yin profilingizda ko‘rinadi. 12345678(1234) yozuvida User ID — 12345678, server raqami — 1234.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Где найти ID в Mobile Legends и как заполнить 2 поля?",
      excerpt: "ID игрока и номер сервера указаны в профиле Mobile Legends. На примере 12345678(1234) разберём, что вводить в поля User ID и Server (Zone) ID и как сверить ник до оплаты.",
      metaTitle: "Где найти ID в Mobile Legends и как заполнить 2 поля?",
      metaDescription: "ID игрока и номер сервера указаны в профиле Mobile Legends. На примере 12345678(1234) разберём, что вводить в поля User ID и Server (Zone) ID и как сверить…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "Where Do I Find My Mobile Legends User ID and Server ID?",
      excerpt: "Your Mobile Legends profile shows both numbers. If you see 12345678(1234), enter 12345678 as your User ID and 1234 as your Server (Zone) ID. Check the nickname before paying.",
      metaTitle: "Where Do I Find My Mobile Legends User ID and Server ID?",
      metaDescription: "Your Mobile Legends profile shows both numbers. If you see 12345678(1234), enter 12345678 as your User ID and 1234 as your Server (Zone) ID.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
