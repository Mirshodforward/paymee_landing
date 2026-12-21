import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "esim-nima-qanday-ishlaydi";

/**
 * eSIM nima va plastik SIM kartasiz internet qanday ishlaydi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-21): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Xorijga safar qilayotgan foydalanuvchi «esim nima» deb qidirib, plastik SIM kartasiz telefon operator tarmog‘iga qanday ulanishini va internet qanday ishlashini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-21):
 *   https://support.apple.com/en-us/118669
 *   https://support.apple.com/en-us/118227
 *   https://support.apple.com/en-us/109323
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Telefoningiz plastik SIM kartasiz ham ichiga o‘rnatilgan raqamli SIM orqali operator tarmog‘iga ulanadi. <b>eSIM nima va u qanday ishlaydi?</b> Safardan oldin telefonga operator profilini o‘rnatasiz. Xorijga yetib borgach, yangi liniyani yoqasiz va mobil internet uchun tanlaysiz. Wi-Fi bo‘lmaganda ilovalar shu liniya orqali internetga chiqadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#esim-nima-va-oddiy-sim", label: "eSIM nima va oddiy SIM kartadan qanday farq qiladi?" },
          { href: "#safardan-oldin-telefon-va-paketni", label: "Safardan oldin telefon va paketni qanday tekshirish kerak?" },
          { href: "#buyurtmadan-keyin-esim-qanday-tayyorlanadi", label: "Buyurtmadan keyin eSIM qanday tayyorlanadi?" },
          { href: "#qr-kod-orqali-esim-qanday", label: "QR kod orqali eSIM qanday ishlaydi?" },
          { href: "#esimni-iphonega-qanday-ornatish-mumkin", label: "eSIM’ni iPhone’ga qanday o‘rnatish mumkin?" },
          { href: "#xorijga-yetib-borgach-mobil-internetni", label: "Xorijga yetib borgach mobil internetni qanday yoqaman?" },
          { href: "#esim-orqali-internet-ishlaganda-trafik", label: "eSIM orqali internet ishlaganda trafik qanday sarflanadi?" },
          { href: "#esim-ornatildi-lekin-internet-ishlamasa", label: "eSIM o‘rnatildi, lekin internet ishlamasa nima qilish kerak?" },
        ]}
      />
      <h2 id="esim-nima-va-oddiy-sim">eSIM nima va oddiy SIM kartadan qanday farq qiladi?</h2>
      <p>Oddiy SIM kartani telefonning maxsus joyiga solasiz. eSIM esa qurilmaning o‘ziga o‘rnatilgan. Yangi mobil aloqa xizmatidan foydalanish uchun kerakli ma’lumotlarni elektron shaklda o‘rnatasiz.</p>
      <p><a href={"https://support.apple.com/en-us/118669"} target="_blank" rel="noopener noreferrer">Apple’ning eSIM o‘rnatish bo‘yicha qo‘llanmasida</a> eSIM iPhone ichiga o‘rnatilgan raqamli SIM deb ta’riflangan. Uni sozlashda QR koddan foydalanish yoki ma’lumotlarni qo‘lda kiritish mumkin.</p>
      <CompareTable
        headers={["Xususiyat", "Oddiy SIM karta", "eSIM"]}
        rows={[
          ["Telefonga joylash", "Alohida karta solinadi", "Raqamli SIM qurilmaga o‘rnatilgan"],
          ["Yangi SIM ulash", "Jismoniy kartani telefonga joylaysiz", "Operator profilini elektron shaklda o‘rnatasiz"],
          ["Safarga tayyorgarlik", "Kerakli kartani oldindan yoki manzilda olasiz", "Mos tarifni safardan oldin olib, o‘rnatishingiz mumkin"],
          ["Qurilma talabi", "SIM karta uchun joy kerak", "Telefon eSIM’ni qo‘llab-quvvatlashi kerak"],
        ]}
      />
      <p>Telefonni sozlashda ikkita atama uchraydi.</p>
      <ul>
        <li><b>eSIM profili</b> — mobil aloqa xizmatidan foydalanish uchun telefonga o‘rnatiladigan ma’lumotlar.</li>
        <li><b>Liniya</b> — telefonning uyali aloqa sozlamalarida ko‘rinadigan va mobil internet uchun tanlanadigan ulanish.</li>
      </ul>
      <p>Masalan, O‘zbekistonda ishlatadigan SIM kartangiz bor. Safar uchun eSIM profilini o‘rnatganingizdan keyin telefon sozlamalarida yangi liniyani topib, xorijda internet uchun tanlaysiz.</p>
      <p>StarsPaymee Mini App’idagi <Link href="/blog/telegram-raqam-sotib-olish">virtual raqam</Link> faqat Telegram akkaunti uchun mo‘ljallangan. U mobil aloqa yoki internet bermaydi. Safarda xarita, messenjer va brauzerdan foydalanish uchun internet paketi kerak bo‘ladi.</p>
      <h2 id="safardan-oldin-telefon-va-paketni">Safardan oldin telefon va paketni qanday tekshirish kerak?</h2>
      <p><a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple’ning xorijga safar bo‘yicha qo‘llanmasiga</a> ko‘ra, oldindan to‘lanadigan tarifni safarga chiqishdan avval operator sayti yoki ilovasidan olish mumkin. Bu eSIM’ni uyda, Wi-Fi bor joyda o‘rnatib olishga imkon beradi.</p>
      <p>Paket tanlashdan oldin telefoningiz eSIM’ni qo‘llab-quvvatlashiga va operator tomonidan bloklanmaganiga ishonch hosil qiling. Keyin safar rejangizga mos shartlarni tekshiring.</p>
      <CompareTable
        headers={["Tekshiriladigan ma’lumot", "Qayerdan ko‘riladi?"]}
        rows={[
          ["Safar qiladigan mamlakat", "Mini App’dagi «Davlatlar» bo‘limidan"],
          ["Bir nechta mamlakat qamrovi", "«Mintaqalar va global» bo‘limidagi paket kartasidan"],
          ["Internet hajmi", "GB miqdori yoki «Cheksiz» yozuvidan"],
          ["Tezlik pasayishi", "Paketdagi «… GB dan keyin tezlik pasayadi» shartidan"],
          ["Amal qilish muddati", "Paket kartasida ko‘rsatilgan kunlar sonidan"],
          ["Raqam va SMS mavjudligi", "«qo‘ng‘iroq + SMS» belgisidan"],
        ]}
      />
      <p>Masalan, Toshkentdan Istanbulga uchib, keyin boshqa mamlakatga o‘tmoqchisiz. Mintaqaviy paketni tanlayotganda ikkala mamlakat ham uning qamroviga kirishini tekshiring. Paket nomining o‘zi bilan cheklanmang.</p>
      <p>Mehmonxonaga oddiy telefon qo‘ng‘irog‘i qilishni rejalashtirsangiz, «qo‘ng‘iroq + SMS» belgisi bor paketni qidiring. Belgisiz paket faqat internet beradi. <Link href="/blog/turkiya-esim-raqam-beradimi">Turkiya eSIM’ida raqam berilishi</Link> haqidagi qo‘llanmada bu farq safar misollarida tushuntirilgan.</p>
      <Notice label={"Muhim"}>Paket necha kun ishlashi va muddat qachondan hisoblanishi alohida shartlar. Muddatning boshlanish vaqti ko‘rsatilmagan bo‘lsa, buyurtmadan oldin yordam xizmatidan aniqlang.</Notice>
      <InlineCta text={"Telegram xizmatlarini ko‘ring"} />
      <h2 id="buyurtmadan-keyin-esim-qanday-tayyorlanadi">Buyurtmadan keyin eSIM qanday tayyorlanadi?</h2>
      <p>StarsPaymee Mini App’ida to‘lovdan keyin «eSIM tayyorlanmoqda…» yozuvi chiqadi. Odatda bu jarayon bir necha soniya davom etadi. eSIM tayyor bo‘lgach, buyurtma sahifasida natija ko‘rinadi va botga xabar keladi.</p>
      <p>Xizmatdagi holatlar va tayyorlash vaqti tekshirilgan sana — 2026-12-09.</p>
      <CompareTable
        headers={["Buyurtma holati", "Keyingi qadam"]}
        rows={[
          ["«To‘lov kutilmoqda»", "Buyurtma uchun to‘lov holatini tekshiring"],
          ["«eSIM tayyorlanmoqda…»", "eSIM tayyor bo‘lishini kuting"],
          ["«Tayyor»", "O‘rnatish usulini tanlang"],
          ["«Buyurtma tekshirilmoqda»", "Provayder javobi kechikkan, buyurtmani operator tekshiradi"],
          ["«Pul balansingizga qaytarildi»", "eSIM rasmiylashtirilmagan, mablag‘ balansga qaytarilgan"],
          ["«To‘lanmagan»", "Buyurtma uchun to‘lov amalga oshmagan"],
        ]}
      />
      <p><b>«Tayyor» yozuvi eSIM’ni telefoningizga o‘rnatishingiz mumkinligini bildiradi.</b> Mobil internetdan foydalanish uchun hali profilni qo‘shish va kerakli liniyani tanlash kerak.</p>
      <p>Masalan, Toshkentda buyurtma berdingiz va botga eSIM tayyorligi haqida xabar keldi. Shu paytda uy Wi-Fi’iga ulanib, o‘rnatishni yakunlashingiz mumkin. Safar liniyasini esa manzilga yetib borgach internet uchun tanlaysiz.</p>
      <h2 id="qr-kod-orqali-esim-qanday">QR kod orqali eSIM qanday ishlaydi?</h2>
      <p>QR kod yordamida telefon eSIM profilini o‘rnatish jarayonini boshlaydi. Siz kodni skanerlaysiz va telefonda ko‘rsatilgan amallarni bajarasiz. O‘rnatish tugagach, uyali aloqa sozlamalarida yangi liniyani tekshirishingiz mumkin.</p>
      <p>Buyurtmadan internet ishlashigacha bo‘lgan jarayon quyidagi bosqichlardan iborat.</p>
      <Steps>
        <Step title={"Buyurtma tayyorlanadi"}>to‘lovdan keyin Mini App’da eSIM’ni o‘rnatish ma’lumotlari chiqadi.</Step>
        <Step title={"QR kod skanerlanadi"}>telefon yangi eSIM qo‘shish jarayonini boshlaydi.</Step>
        <Step title={"Operator profili o‘rnatiladi"}>ekrandagi ko‘rsatmalarni bajarib, profilni telefonga qo‘shasiz.</Step>
        <Step title={"Yangi liniya yoqiladi"}>manzilga yetgach, safar eSIM’ini mobil internet uchun tanlaysiz.</Step>
        <Step title={"Telefon mobil tarmoqqa ulanadi"}>paket shartlariga muvofiq roumingni sozlaysiz.</Step>
        <Step title={"Mobil internet ishlatiladi"}>Wi-Fi bo‘lmagan joylarda ilovalar tanlangan liniya orqali internetga chiqadi.</Step>
      </Steps>
      <p>QR kodni skanerlaganingiz zahoti xorij uchun olingan internet O‘zbekistonda ishlay boshlashi shart emas. Paket qaysi mamlakatlarda amal qilishini uning kartasidan tekshiring.</p>
      <p>QR kodni va aktivatsiya ma’lumotlarini boshqa odamlarga yubormang. Ularni faqat eSIM o‘rnatayotgan qurilmangizda ishlating.</p>
      <h2 id="esimni-iphonega-qanday-ornatish-mumkin">eSIM’ni iPhone’ga qanday o‘rnatish mumkin?</h2>
      <p>Mini App’da «Shu telefon», «QR-kod» va «Qo‘lda» usullari mavjud. Buyurtmani qaysi qurilmada ochganingizga qarab qulay usulni tanlang.</p>
      <h3>Buyurtma o‘sha iPhone’da ochilgan bo‘lsa</h3>
      <Steps>
        <Step title={"Buyurtmani oching"}>eSIM «Tayyor» holatiga o‘tganini tekshiring.</Step>
        <Step title={"«Shu telefon»ni tanlang"}>Mini App taqdim etgan o‘rnatish havolasini oching.</Step>
        <Step title={"Profilni qo‘shing"}>telefon eSIM qo‘shish oynasini ko‘rsatgach, ekrandagi ko‘rsatmalarni bajaring.</Step>
      </Steps>
      <p>Bu usul yoningizda boshqa qurilma bo‘lmaganda qulay. QR kodni boshqa ekranga chiqarishga hojat qolmaydi.</p>
      <h3>QR kod boshqa telefon yoki kompyuterda ochilgan bo‘lsa</h3>
      <Steps>
        <Step title={"Kodni tayyorlang"}>Mini App’dagi «QR-kod» usulini tanlab, kodni boshqa qurilma ekranida oching.</Step>
        <Step title={"Sozlamalarga kiring"}>iPhone’da «Sozlamalar» (Settings) → «Uyali aloqa» (Cellular) → «eSIM qo‘shish» (Add eSIM) yo‘lidan boring.</Step>
        <Step title={"QR orqali o‘rnatishni tanlang"}>«QR koddan foydalanish» (Use QR Code) bandini oching.</Step>
        <Step title={"Kodni skanerlang"}>kamerani boshqa ekrandagi kodga qarating va telefon ko‘rsatgan amallarni bajaring.</Step>
        <Step title={"Liniyani tekshiring"}>«Uyali aloqa» (Cellular) bo‘limida yangi eSIM ko‘rinayotganiga ishonch hosil qiling.</Step>
      </Steps>
      <h3>Ma’lumotlarni qo‘lda kiritish kerak bo‘lsa</h3>
      <p>Mini App’da «Qo‘lda» usulini tanlasangiz, SM-DP+ manzili va aktivatsiya kodi beriladi. Bu ma’lumotlar eSIM’ni qo‘lda o‘rnatish uchun kerak.</p>
      <p>Apple qo‘llanmasida ma’lumotlarni qo‘lda kiritish imkoniyati «Enter Details Manually» deb ko‘rsatilgan. Shu bandni tanlab, telefon so‘ragan ma’lumotlarni buyurtma oynasidan ko‘chiring.</p>
      <p>Manzil yoki koddagi belgilarni o‘zgartirmang. Qaysi ma’lumotni kiritish tushunarsiz bo‘lsa, yordam xizmatidan aniqlang.</p>
      <h2 id="xorijga-yetib-borgach-mobil-internetni">Xorijga yetib borgach mobil internetni qanday yoqaman?</h2>
      <p>Manzilga yetgach, safar eSIM’ini yoqing va uni mobil internet uchun tanlang. Telefonda O‘zbekiston SIM kartasi ham bo‘lsa, aynan qaysi liniya internet uchun belgilanganini tekshirishga alohida e’tibor bering.</p>
      <Steps>
        <Step title={"Safar liniyasini yoqing"}>iPhone tegishli taklifni ko‘rsatsa, «Safar eSIM’ini yoqish» (Turn On Travel eSIM) tugmasini bosing.</Step>
        <Step title={"Internet sozlamalarini oching"}>«Sozlamalar» (Settings) → «Uyali aloqa» (Cellular) → «Mobil internet» (Cellular Data) bo‘limiga kiring.</Step>
        <Step title={"Safar eSIM’ini tanlang"}>mobil internet uchun xorijga mo‘ljallangan liniyani belgilang.</Step>
        <Step title={"Roumingni sozlang"}>StarsPaymee tavsiyasiga ko‘ra, manzilda safar eSIM’i uchun «Ma’lumotlar roumingi» (Data Roaming) sozlamasini yoqing.</Step>
        <Step title={"Ulanishni tekshiring"}>Wi-Fi’ni vaqtincha o‘chirib, brauzerda yangi sahifa ochib ko‘ring.</Step>
      </Steps>
      <p><a href={"https://support.apple.com/en-us/109323"} target="_blank" rel="noopener noreferrer">Apple’ning mobil internet bo‘yicha qo‘llanmasida</a> ayrim xalqaro internet paketlari uchun roumingni yoqilgan holda saqlash talab qilinishi mumkinligi aytilgan. Aniq talab tanlangan paketga bog‘liq.</p>
      <p>Safar eSIM’i qaysi mahalliy hamkor operator tarmog‘ida ishlashini bilmoqchi bo‘lsangiz, paket kartasini tekshiring. Operator nomi ko‘rsatilmagan bo‘lsa, buyurtmadan oldin yordam xizmatidan so‘rang.</p>
      <h2 id="esim-orqali-internet-ishlaganda-trafik">eSIM orqali internet ishlaganda trafik qanday sarflanadi?</h2>
      <p>Mobil internet yoqilgan va safar eSIM’i tanlangan bo‘lsa, Wi-Fi mavjud bo‘lmagan joylarda ilovalar uyali aloqa orqali internetdan foydalanadi.</p>
      <p>Masalan, aeroportda Wi-Fi’ga ulanib, mehmonxona manzilini qidirdingiz. Taksiga chiqqach, aeroport Wi-Fi’i uzildi. Xaritada boshqa manzilni qidirganingizda telefon mobil internetdan foydalanishi mumkin.</p>
      <CompareTable
        headers={["Vaziyat", "Internet uchun ishlatiladigan ulanish"]}
        rows={[
          ["Aeroport Wi-Fi’iga ulangansiz", "Wi-Fi orqali internetga chiqishingiz mumkin"],
          ["Wi-Fi yo‘q, safar eSIM’i faol va internet uchun tanlangan", "Safar eSIM’i orqali mobil internet"],
          ["eSIM o‘rnatilgan, internet uchun O‘zbekiston SIM kartasi tanlangan", "Sozlamada tanlangan O‘zbekiston liniyasi"],
          ["Wi-Fi yo‘q, safar liniyasi o‘chirilgan", "Safar eSIM’i orqali internet ishlamaydi"],
        ]}
      />
      <h3>Internet qoldig‘ini hisoblash misoli</h3>
      <p>Shartli misolda safar boshida paketingizda 5 GB internet bor edi. Keyin Mini App’da 3 GB qolganini ko‘rdingiz.</p>
      <p><b>5 GB − 3 GB = 2 GB.</b></p>
      <p>Boshlang‘ich hajm bilan hozirgi qoldiq orasidagi farq 2 GB. Bu shartli hisob bo‘lib, sotuvdagi muayyan paket hajmini anglatmaydi.</p>
      <p>Haqiqiy qoldiqni ko‘rish uchun Mini App’da «Mening eSIM’larim» bo‘limini oching. Kerakli paketni tanlang va «Internet qoldig‘i» → «Tekshirish» tugmasini bosing.</p>
      <p>«Cheksiz» paketda ham tezlik pasayishi mumkin. Paket kartasidagi «… GB dan keyin tezlik pasayadi» yozuvini tekshiring. Ayniqsa safarda videoqo‘ng‘iroq qilish yoki katta fayllar yuborish rejangiz bo‘lsa, bu shartni oldindan bilgan ma’qul.</p>
      <h2 id="esim-ornatildi-lekin-internet-ishlamasa">eSIM o‘rnatildi, lekin internet ishlamasa nima qilish kerak?</h2>
      <p>Avval Wi-Fi’ni vaqtincha o‘chirib, mobil internetni alohida tekshiring. Mehmonxona Wi-Fi’iga ulangan paytda Telegram ishlayotgani safar liniyasi ham ishlayotganini tasdiqlamaydi.</p>
      <p>Muammo qaysi bosqichda yuz berganiga qarab quyidagi sozlamalarni tekshiring.</p>
      <CompareTable
        headers={["Muammo", "Nima qilish kerak?"]}
        rows={[
          ["O‘rnatish ma’lumotlari chiqmayapti", "Buyurtma «Tayyor» holatiga o‘tganini tekshiring"],
          ["Buyurtma tayyor, telefonda yangi liniya yo‘q", "Profilni o‘rnatish jarayonini yakunlang"],
          ["Yangi liniya bor, internet ishlamayapti", "Safar eSIM’i yoqilganini tekshiring"],
          ["Internet boshqa SIM orqali ishlayapti", "«Mobil internet» (Cellular Data) bo‘limida safar liniyasini tanlang"],
          ["Xorijda mobil internetga ulana olmayapsiz", "Paket qamrovi va safar liniyasining rouming sozlamasini tekshiring"],
          ["Avval ishlagan internet to‘xtadi", "Paket muddati va trafik qoldig‘ini tekshiring"],
          ["Internet sezilarli sekinlashdi", "Paketdagi tezlik pasayishi shartini o‘qing"],
        ]}
      />
      <p><b>Nosozlikni tuzatish uchun eSIM profilini o‘chirib yubormang.</b> Uni qayta o‘rnatish imkoni bo‘lmasligi mumkin.</p>
      <p>Muammo davom etsa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing. Qaysi mamlakatda ekaningizni, buyurtma holatini va qaysi bosqichda muammo chiqqanini bildiring. Aktivatsiya kodini yubormang.</p>
      <p>Safar yo‘nalishingizga mos paketlarni <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’idagi «eSIM — xorijda internet» bo‘limida ko‘rishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://support.apple.com/en-us/118669", label: "Set up eSIM on iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/109323", label: "Use cellular data on your iPhone or iPad - Apple Support" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Plastik SIM olmasam, telefon operator tarmog‘iga qanday ulanadi?", answer: "eSIM’ni qo‘llaydigan telefonda raqamli SIM qurilmaning o‘ziga o‘rnatilgan. Operator profilini qo‘shib, yangi liniyani yoqqaningizdan keyin mobil aloqa xizmatidan foydalanishingiz mumkin." },
  { question: "eSIM ishlashi uchun doim Wi-Fi kerakmi?", answer: "Yo‘q. Profilni o‘rnatishda Wi-Fi’dan foydalanish tavsiya etiladi. Safar liniyasi ishlay boshlagach, Wi-Fi bo‘lmagan joylarda mobil internetdan foydalanasiz." },
  { question: "QR kod o‘z telefonimda bo‘lsa, uni qanday skanerlayman?", answer: "Mini App’dagi «Shu telefon» usuli orqali o‘rnatish havolasini oching. QR usulidan foydalanmoqchi bo‘lsangiz, kodni boshqa telefon yoki kompyuter ekranida ko‘rsating." },
  { question: "eSIM’ni O‘zbekistonda o‘rnatib, xorijda yoqsam bo‘ladimi?", answer: "Ha, safardan oldin Wi-Fi bor joyda o‘rnatib olish tavsiya etiladi. Paketning amal qilish muddati qachondan hisoblanishini avval aniqlang." },
  { question: "QR kodni skanerlash bilan paket muddati boshlanadimi?", answer: "Bu paket shartlariga bog‘liq. Boshlanish vaqti paket kartasida ko‘rsatilmagan bo‘lsa, buyurtma berishdan oldin yordam xizmatidan so‘rang." },
  { question: "eSIM olsam, chet el telefon raqami ham beriladimi?", answer: "Raqam «qo‘ng‘iroq + SMS» belgisi bor paketda beriladi. Belgisiz paket faqat internet uchun mo‘ljallangan. Raqamning mamlakat kodini alohida aniqlashtiring." },
  { question: "Safar eSIM’i uchun roumingni yoqish shartmi?", answer: "Ayrim xalqaro internet paketlari roumingni talab qiladi. StarsPaymee manzilga yetgach aynan safar liniyasida roumingni yoqishni tavsiya qiladi." },
  { question: "iPhone’da internet qaysi SIM orqali ishlayotganini qanday bilaman?", answer: "«Uyali aloqa» (Cellular) sozlamalaridan «Mobil internet» (Cellular Data) bandini oching. Internet uchun tanlangan liniyani shu yerda ko‘rasiz." },
  { question: "eSIM’ni tasodifan o‘chirib yuborsam, qayta o‘rnata olamanmi?", answer: "Qayta o‘rnatish har doim ham mumkin bo‘lmaydi. Yangi paket olishga shoshilmasdan, avvalgi buyurtma raqami bilan yordam xizmatiga murojaat qiling." },
  { question: "Paketimda qancha internet qolganini qayerdan bilaman?", answer: "Mini App’dagi «Mening eSIM’larim» bo‘limidan safarda ishlatayotgan paketingizni oching. «Internet qoldig‘i» bo‘limida «Tekshirish» tugmasini bosing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Телефон может подключаться к сети оператора через встроенную цифровую SIM-карту — <b>eSIM</b>. Перед поездкой вы устанавливаете на телефон профиль оператора. По прибытии за границу включаете новую линию и выбираете её для мобильного интернета. Когда поблизости нет Wi-Fi, приложения выходят в интернет через эту линию.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#esim-nima-va-oddiy-sim", label: "Что такое eSIM и чем она отличается от обычной SIM-карты?" },
          { href: "#safardan-oldin-telefon-va-paketni", label: "Как проверить телефон и выбрать пакет перед поездкой?" },
          { href: "#buyurtmadan-keyin-esim-qanday-tayyorlanadi", label: "Что происходит после оформления заказа на eSIM?" },
          { href: "#qr-kod-orqali-esim-qanday", label: "Как работает установка eSIM через QR-код?" },
          { href: "#esimni-iphonega-qanday-ornatish-mumkin", label: "Как установить eSIM на iPhone?" },
          { href: "#xorijga-yetib-borgach-mobil-internetni", label: "Как включить мобильный интернет по прибытии за границу?" },
          { href: "#esim-orqali-internet-ishlaganda-trafik", label: "Как расходуется интернет-трафик на eSIM?" },
          { href: "#esim-ornatildi-lekin-internet-ishlamasa", label: "Что делать, если eSIM установлена, а интернет не работает?" },
        ]}
      />
      <h2 id="esim-nima-va-oddiy-sim">Что такое eSIM и чем она отличается от обычной SIM-карты?</h2>
      <p>Обычную SIM-карту вы вставляете в специальный лоток телефона. Цифровая SIM уже встроена в устройство. Чтобы подключить новый тариф, достаточно установить необходимые данные в электронном виде.</p>
      <p>В <a href={"https://support.apple.com/en-us/118669"} target="_blank" rel="noopener noreferrer">инструкции Apple по настройке eSIM</a> технология описана как цифровая SIM-карта, встроенная в iPhone. Для её настройки можно отсканировать QR-код или ввести данные вручную.</p>
      <CompareTable
        headers={["Характеристика", "Обычная SIM-карта", "eSIM"]}
        rows={[
          ["Где находится", "В лотке телефона", "Встроена в устройство"],
          ["Подключение нового тарифа", "Вставляете полученную SIM-карту", "Устанавливаете цифровой профиль оператора"],
          ["Подготовка к поездке", "Получаете карту заранее или по прибытии", "Можете выбрать тариф и установить профиль до вылета"],
          ["Требования к телефону", "Нужен слот для SIM-карты", "Устройство должно поддерживать eSIM"],
        ]}
      />
      <p>При настройке телефона вам встретятся два понятия.</p>
      <ul>
        <li><b>Профиль eSIM</b> — данные, которые устанавливаются на телефон для подключения к услугам мобильного оператора.</li>
        <li><b>Линия</b> — подключение, которое отображается в настройках сотовой связи. Его можно выбрать для передачи мобильных данных.</li>
      </ul>
      <p>Допустим, вы пользуетесь SIM-картой узбекского оператора. После установки туристической eSIM в настройках телефона появится ещё одна линия. За границей вы сможете выбрать её для доступа в интернет.</p>
      <p>В мини-приложении StarsPaymee также есть <Link href="/blog/telegram-raqam-sotib-olish">виртуальный номер</Link>. Он предназначен исключительно для регистрации аккаунта Telegram и не предоставляет мобильную связь или интернет. Для работы с картами, мессенджерами и браузером в поездке нужен пакет мобильного интернета.</p>
      <h2 id="safardan-oldin-telefon-va-paketni">Как проверить телефон и выбрать пакет перед поездкой?</h2>
      <p>Согласно <a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">рекомендациям Apple для поездок за границу</a>, предоплаченный тариф можно приобрести на сайте оператора или в его приложении ещё до путешествия. Это позволяет установить eSIM дома, где есть доступ к Wi-Fi.</p>
      <p>Сначала убедитесь, что ваш телефон поддерживает eSIM и не заблокирован для работы с другими операторами. Затем проверьте условия пакета с учётом маршрута поездки.</p>
      <CompareTable
        headers={["Что проверить", "Где посмотреть"]}
        rows={[
          ["Страна назначения", "Раздел «Davlatlar» (страны) в мини-приложении"],
          ["Покрытие в нескольких странах", "Карточка пакета в разделе «Mintaqalar va global» (регионы и глобальные пакеты)"],
          ["Объём интернета", "Количество ГБ или отметка «Cheksiz» (безлимитный)"],
          ["Ограничение скорости", "Условие «… GB dan keyin tezlik pasayadi» — после указанного объёма скорость снижается"],
          ["Срок действия", "Количество дней в карточке пакета"],
          ["Наличие номера и SMS", "Отметка «qo‘ng‘iroq + SMS» (звонки и SMS)"],
        ]}
      />
      <p>Представьте, что вы летите из Ташкента в Стамбул, а затем отправляетесь в другую страну. При выборе регионального пакета откройте список стран и убедитесь, что в него входят оба пункта назначения. Одного названия региона для такой проверки недостаточно.</p>
      <p>Если собираетесь звонить в отель по обычному телефону, ищите пакет с отметкой «qo‘ng‘iroq + SMS». Пакеты без неё предоставляют только интернет. Подробнее об этой разнице можно прочитать в статье о том, <Link href="/blog/turkiya-esim-raqam-beradimi">дают ли номер вместе с eSIM для Турции</Link>.</p>
      <Notice label={"Важно"}>Продолжительность действия пакета и момент начала отсчёта — два отдельных условия. Если в карточке не указано, когда начнётся отсчёт, уточните это у поддержки до оформления заказа.</Notice>
      <InlineCta text={"Услуги для Telegram"} />
      <h2 id="buyurtmadan-keyin-esim-qanday-tayyorlanadi">Что происходит после оформления заказа на eSIM?</h2>
      <p>После оплаты в мини-приложении StarsPaymee появляется надпись «eSIM tayyorlanmoqda…» — идёт подготовка eSIM. Обычно она занимает несколько секунд. Когда всё будет готово, результат появится на странице заказа, а в чат с ботом придёт уведомление.</p>
      <p>Статусы заказов и время подготовки eSIM проверены 9 декабря 2026 года.</p>
      <CompareTable
        headers={["Статус заказа", "Что делать дальше"]}
        rows={[
          ["«To‘lov kutilmoqda» — ожидается оплата", "Проверьте, прошёл ли платёж"],
          ["«eSIM tayyorlanmoqda…» — eSIM готовится", "Дождитесь завершения подготовки"],
          ["«Tayyor» — готово", "Выберите способ установки"],
          ["«Buyurtma tekshirilmoqda» — заказ проверяется", "Ответ поставщика задерживается, заказ проверит оператор сервиса"],
          ["«Pul balansingizga qaytarildi» — деньги возвращены на баланс", "Оформить eSIM не удалось, средства вернулись на баланс"],
          ["«To‘lanmagan» — не оплачено", "Оплата заказа не состоялась"],
        ]}
      />
      <p><b>Статус «Tayyor» означает, что eSIM готова к установке на телефон.</b> Для выхода в интернет ещё предстоит добавить профиль и выбрать нужную линию в настройках.</p>
      <p>Например, вы оформили заказ в Ташкенте и получили сообщение о готовности eSIM. Уже сейчас можно подключиться к домашнему Wi-Fi и завершить установку. Выбрать туристическую линию для мобильного интернета можно по прибытии в страну назначения.</p>
      <h2 id="qr-kod-orqali-esim-qanday">Как работает установка eSIM через QR-код?</h2>
      <p>Сканирование QR-кода запускает на телефоне процесс добавления eSIM. Дальше вы выполняете инструкции на экране. После завершения установки новую линию можно найти в настройках сотовой связи.</p>
      <p>От оформления заказа до первого выхода в интернет вы проходите несколько этапов.</p>
      <Steps>
        <Step title={"Подготовка заказа"}>после оплаты в мини-приложении появляются данные для установки eSIM.</Step>
        <Step title={"Сканирование QR-кода"}>телефон запускает процедуру добавления новой eSIM.</Step>
        <Step title={"Установка профиля оператора"}>вы выполняете подсказки на экране и добавляете профиль на устройство.</Step>
        <Step title={"Включение новой линии"}>по прибытии выбираете туристическую eSIM для мобильного интернета.</Step>
        <Step title={"Подключение к мобильной сети"}>настраиваете роуминг в соответствии с условиями пакета.</Step>
        <Step title={"Использование интернета"}>в местах без Wi-Fi приложения выходят в сеть через выбранную линию.</Step>
      </Steps>
      <p>После сканирования QR-кода интернет по зарубежному тарифу может ещё не работать в Узбекистане. Проверьте в карточке пакета, на территории каких стран он действует.</p>
      <p>Не пересылайте QR-код и данные активации другим людям. Используйте их только для установки eSIM на своё устройство.</p>
      <h2 id="esimni-iphonega-qanday-ornatish-mumkin">Как установить eSIM на iPhone?</h2>
      <p>В мини-приложении предусмотрены три способа установки — «Shu telefon» (этот телефон), «QR-kod» (QR-код) и «Qo‘lda» (вручную). Выбор зависит от того, на каком устройстве вы открыли заказ.</p>
      <h3>Если заказ открыт на том же iPhone</h3>
      <Steps>
        <Step title={"Откройте заказ"}>убедитесь, что его статус изменился на «Tayyor».</Step>
        <Step title={"Выберите «Shu telefon»"}>откройте ссылку для установки, которую предоставило мини-приложение.</Step>
        <Step title={"Добавьте профиль"}>когда iPhone покажет окно добавления eSIM, следуйте инструкциям на экране.</Step>
      </Steps>
      <p>Этот вариант удобен, если в поездку вы берёте только один телефон. Выводить QR-код на другой экран не потребуется.</p>
      <h3>Если QR-код открыт на другом телефоне или компьютере</h3>
      <Steps>
        <Step title={"Подготовьте код"}>выберите способ «QR-kod» в мини-приложении и откройте код на экране другого устройства.</Step>
        <Step title={"Откройте настройки iPhone"}>перейдите в «Настройки» (Settings) → «Сотовая связь» (Cellular) → «Добавить eSIM» (Add eSIM).</Step>
        <Step title={"Выберите установку по QR-коду"}>нажмите «Использовать QR-код» (Use QR Code).</Step>
        <Step title={"Отсканируйте код"}>наведите камеру на экран другого устройства и выполните указания телефона.</Step>
        <Step title={"Проверьте новую линию"}>откройте раздел «Сотовая связь» (Cellular) и убедитесь, что добавленная eSIM отображается в списке.</Step>
      </Steps>
      <h3>Если данные нужно ввести вручную</h3>
      <p>При выборе способа «Qo‘lda» мини-приложение покажет адрес SM-DP+ и код активации. Эти данные понадобятся для ручной установки eSIM.</p>
      <p>В инструкции Apple соответствующий пункт называется «Ввести данные вручную» (Enter Details Manually). Выберите его и скопируйте из окна заказа те данные, которые запросит телефон.</p>
      <p>Сохраняйте все символы в адресе и коде без изменений. Если непонятно, какие данные требуется указать, уточните порядок действий у поддержки.</p>
      <h2 id="xorijga-yetib-borgach-mobil-internetni">Как включить мобильный интернет по прибытии за границу?</h2>
      <p>Включите туристическую eSIM и выберите её для передачи мобильных данных. Если в телефоне установлена также SIM-карта узбекского оператора, внимательно проверьте, какая линия выбрана для выхода в интернет.</p>
      <Steps>
        <Step title={"Включите туристическую линию"}>если iPhone покажет соответствующее предложение, нажмите «Включить eSIM для путешествий» (Turn On Travel eSIM).</Step>
        <Step title={"Откройте настройки интернета"}>перейдите в «Настройки» (Settings) → «Сотовая связь» (Cellular) → «Сотовые данные» (Cellular Data).</Step>
        <Step title={"Выберите туристическую eSIM"}>укажите линию, которую приобрели для поездки за границу.</Step>
        <Step title={"Настройте роуминг"}>по рекомендации StarsPaymee включите «Роуминг данных» (Data Roaming) именно для туристической eSIM по прибытии в страну назначения.</Step>
        <Step title={"Проверьте подключение"}>временно отключите Wi-Fi и попробуйте открыть новую страницу в браузере.</Step>
      </Steps>
      <p>В <a href={"https://support.apple.com/en-us/109323"} target="_blank" rel="noopener noreferrer">инструкции Apple по использованию мобильных данных</a> указано, что для некоторых международных интернет-тарифов может потребоваться постоянно включённый роуминг данных. Точное требование зависит от выбранного пакета.</p>
      <p>Если вам важно знать, в сети какого местного оператора будет работать eSIM, изучите карточку пакета. Когда название оператора не указано, уточните его у поддержки перед оформлением заказа.</p>
      <h2 id="esim-orqali-internet-ishlaganda-trafik">Как расходуется интернет-трафик на eSIM?</h2>
      <p>Если мобильная передача данных включена и для неё выбрана туристическая eSIM, приложения используют сотовую сеть там, где нет доступа к Wi-Fi.</p>
      <p>Например, в аэропорту вы подключились к Wi-Fi и нашли адрес гостиницы на карте. Когда вы сели в такси и отъехали от терминала, соединение с аэропортовой сетью прервалось. При поиске следующего адреса телефон уже может использовать мобильный интернет.</p>
      <CompareTable
        headers={["Ситуация", "Через какое подключение работает интернет"]}
        rows={[
          ["Телефон подключён к Wi-Fi аэропорта", "Можно пользоваться интернетом через Wi-Fi"],
          ["Wi-Fi нет, туристическая eSIM включена и выбрана для передачи данных", "Через мобильный интернет туристической eSIM"],
          ["eSIM установлена, но для передачи данных выбрана узбекская SIM-карта", "Через выбранную в настройках линию узбекского оператора"],
          ["Wi-Fi нет, туристическая линия выключена", "Интернет через туристическую eSIM недоступен"],
        ]}
      />
      <h3>Пример расчёта израсходованного трафика</h3>
      <p>Предположим, в начале поездки у вас было 5 ГБ интернета. Через некоторое время вы открыли мини-приложение и увидели, что осталось 3 ГБ.</p>
      <p><b>5 ГБ − 3 ГБ = 2 ГБ.</b></p>
      <p>Разница между первоначальным объёмом и текущим остатком составляет 2 ГБ. Цифры в примере условные и не описывают конкретный пакет из каталога.</p>
      <p>Чтобы узнать фактический остаток, откройте в мини-приложении раздел «Mening eSIM’larim» (мои eSIM). Выберите нужный пакет, затем перейдите в «Internet qoldig‘i» (остаток интернета) и нажмите «Tekshirish» (проверить).</p>
      <p>На безлимитном тарифе с отметкой «Cheksiz» скорость тоже может снижаться. Найдите в карточке условие «… GB dan keyin tezlik pasayadi» и посмотрите, после какого объёма трафика оно вступает в силу. Это особенно полезно знать заранее, если в поездке вы планируете общаться по видеосвязи или отправлять большие файлы.</p>
      <h2 id="esim-ornatildi-lekin-internet-ishlamasa">Что делать, если eSIM установлена, а интернет не работает?</h2>
      <p>Для начала временно отключите Wi-Fi и проверьте мобильное подключение отдельно. Если Telegram открывается через гостиничный Wi-Fi, это ещё не подтверждает, что туристическая линия работает.</p>
      <p>Дальнейшие действия зависят от того, на каком этапе возникла проблема.</p>
      <CompareTable
        headers={["Проблема", "Что проверить"]}
        rows={[
          ["Данные для установки не появляются", "Убедитесь, что заказ перешёл в статус «Tayyor»"],
          ["Заказ готов, но новой линии в телефоне нет", "Завершите установку профиля eSIM"],
          ["Новая линия появилась, но интернета нет", "Проверьте, включена ли туристическая eSIM"],
          ["Интернет работает через другую SIM-карту", "Выберите туристическую линию в разделе «Сотовые данные» (Cellular Data)"],
          ["За границей не удаётся подключиться к мобильному интернету", "Проверьте территорию действия пакета и настройки роуминга туристической линии"],
          ["Интернет работал, но подключение пропало", "Проверьте срок действия пакета и остаток трафика"],
          ["Скорость заметно снизилась", "Посмотрите, при каком расходе трафика тариф предусматривает снижение скорости"],
        ]}
      />
      <p><b>Не удаляйте профиль eSIM в попытке восстановить подключение.</b> Повторная установка может оказаться недоступной.</p>
      <p>Если проблема сохраняется, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа. Сообщите, в какой стране вы находитесь, какой статус отображается в мини-приложении и на каком этапе возникла ошибка. Код активации отправлять не нужно.</p>
      <p>Пакеты для вашего маршрута доступны в разделе «eSIM — xorijda internet» (интернет за границей) мини-приложения <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://support.apple.com/en-us/118669", label: "Set up eSIM on iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/109323", label: "Use cellular data on your iPhone or iPad - Apple Support" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Как телефон подключается к оператору без пластиковой SIM-карты?", answer: "В телефоне с поддержкой eSIM уже есть встроенная цифровая SIM. Для подключения к мобильной сети достаточно добавить профиль оператора и включить соответствующую линию." },
  { question: "Нужен ли постоянный Wi-Fi для работы eSIM?", answer: "Нет. Wi-Fi пригодится при установке профиля. После подключения туристической линии вы сможете пользоваться мобильным интернетом за пределами зоны Wi-Fi." },
  { question: "Как отсканировать QR-код, если он открыт на моём телефоне?", answer: "Воспользуйтесь пунктом «Shu telefon» в мини-приложении и откройте ссылку для установки. Если предпочитаете сканирование, выведите QR-код на экран компьютера или другого телефона." },
  { question: "Можно ли установить eSIM в Узбекистане, а включить за границей?", answer: "Да, установить профиль лучше заранее, пока есть доступ к Wi-Fi. Перед этим выясните, с какого момента начнёт отсчитываться срок действия вашего пакета." },
  { question: "Срок действия пакета начинается сразу после сканирования QR-кода?", answer: "Это зависит от условий конкретного тарифа. Если момент начала отсчёта не указан в карточке пакета, уточните его у поддержки до покупки." },
  { question: "Получу ли я иностранный номер телефона вместе с eSIM?", answer: "Номер предусмотрен в пакетах с отметкой «qo‘ng‘iroq + SMS». Остальные пакеты предназначены только для доступа в интернет. Код страны телефонного номера нужно уточнять отдельно." },
  { question: "Обязательно ли включать роуминг для туристической eSIM?", answer: "Некоторые международные тарифы требуют включённого роуминга данных. StarsPaymee рекомендует по прибытии включить его именно на линии, приобретённой для поездки." },
  { question: "Как узнать, через какую SIM-карту работает интернет на iPhone?", answer: "В настройках откройте «Сотовая связь» (Cellular) и перейдите в «Сотовые данные» (Cellular Data). Там отображается линия, выбранная для мобильного интернета." },
  { question: "Можно ли восстановить eSIM, если я её случайно удалил?", answer: "Повторная установка возможна не всегда. Прежде чем покупать новый пакет, обратитесь в поддержку и сообщите номер предыдущего заказа." },
  { question: "Где посмотреть, сколько гигабайтов осталось на eSIM?", answer: "В разделе «Mening eSIM’larim» мини-приложения откройте пакет, которым пользуетесь в поездке. Найдите пункт «Internet qoldig‘i» и нажмите «Tekshirish», чтобы проверить остаток." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>An eSIM lets your phone connect to a mobile network without inserting a physical SIM card. Before you travel, you install a carrier profile on your phone. Once you arrive at your destination, you turn on the new line and select it for mobile data. Your apps can then get online wherever Wi-Fi is unavailable.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#esim-nima-va-oddiy-sim", label: "What is an eSIM and how does it differ from a physical SIM?" },
          { href: "#safardan-oldin-telefon-va-paketni", label: "What should you check before buying a travel eSIM?" },
          { href: "#buyurtmadan-keyin-esim-qanday-tayyorlanadi", label: "What happens after you order an eSIM?" },
          { href: "#qr-kod-orqali-esim-qanday", label: "How does an eSIM QR code work?" },
          { href: "#esimni-iphonega-qanday-ornatish-mumkin", label: "How do you install an eSIM on an iPhone?" },
          { href: "#xorijga-yetib-borgach-mobil-internetni", label: "How do you turn on mobile data when you arrive abroad?" },
          { href: "#esim-orqali-internet-ishlaganda-trafik", label: "How does your eSIM use mobile data?" },
          { href: "#esim-ornatildi-lekin-internet-ishlamasa", label: "What if your eSIM is installed but mobile data isn’t working?" },
        ]}
      />
      <h2 id="esim-nima-va-oddiy-sim">What is an eSIM and how does it differ from a physical SIM?</h2>
      <p>A traditional SIM card goes into a dedicated slot on your phone. An eSIM is already built into the device. When you sign up for a new mobile plan, you install the information needed to use the service electronically.</p>
      <p><a href={"https://support.apple.com/en-us/118669"} target="_blank" rel="noopener noreferrer">Apple’s eSIM setup guide</a> describes an eSIM as a digital SIM built into your iPhone. You can set it up by scanning a QR code or entering the details manually.</p>
      <CompareTable
        headers={["Feature", "Physical SIM card", "eSIM"]}
        rows={[
          ["Where it goes", "You insert a separate card", "The digital SIM is built into the phone"],
          ["Setting up a new plan", "Insert the carrier’s SIM card", "Install the carrier profile electronically"],
          ["Preparing for a trip", "Get a SIM card before departure or on arrival", "You can buy and install a suitable plan before traveling"],
          ["Device requirements", "A physical SIM card slot", "A phone that supports eSIM"],
        ]}
      />
      <p>You’ll come across two terms when setting up your phone.</p>
      <ul>
        <li><b>eSIM profile</b> — the information you install on your phone to use a carrier’s mobile service.</li>
        <li><b>Line</b> — the connection that appears in your phone’s cellular settings and can be selected for mobile data.</li>
      </ul>
      <p>Suppose you already have a SIM card that you use in Uzbekistan. After installing a travel eSIM profile, you’ll see a new line in your phone’s settings. You can select that line for internet access abroad.</p>
      <p>The virtual number available in the StarsPaymee Mini App is designed exclusively for a Telegram account. It doesn’t provide cellular service or internet access. You’ll need a data plan to use maps, messaging apps and a browser while traveling.</p>
      <h2 id="safardan-oldin-telefon-va-paketni">What should you check before buying a travel eSIM?</h2>
      <p>According to <a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple’s guide to using an eSIM abroad</a>, you can purchase a prepaid plan through a carrier’s website or app before your trip. This gives you time to install the eSIM at home while connected to Wi-Fi.</p>
      <p>First, make sure your phone supports eSIM and is unlocked for use with other carriers. Then check whether the plan suits your itinerary.</p>
      <CompareTable
        headers={["What to check", "Where to find it"]}
        rows={[
          ["Your destination country", "The “Davlatlar” (Countries) section in the Mini App"],
          ["Coverage across several countries", "Plan details under “Mintaqalar va global” (Regional and global)"],
          ["Data allowance", "The number of GB or the “Cheksiz” (Unlimited) label"],
          ["Speed restrictions", "The condition stating that speeds drop after a specified number of GB"],
          ["Validity period", "The number of days shown on the plan card"],
          ["Phone number and SMS availability", "The “qo‘ng‘iroq + SMS” (Calls + SMS) label"],
        ]}
      />
      <p>Imagine you’re flying from Tashkent to Istanbul and continuing to another country. If you’re considering a regional plan, check that its coverage includes both destinations. The plan name alone may leave that unclear.</p>
      <p>If you plan to call your hotel using a regular phone call, look for the “qo‘ng‘iroq + SMS” label. Plans without this label provide data only. Our guide to <Link href="/blog/turkiya-esim-raqam-beradimi">whether a Turkey eSIM includes a phone number</Link> explains the difference using common travel situations.</p>
      <Notice label={"Important"}>A plan’s duration and the date its validity begins are separate details. If the plan card doesn’t specify when the clock starts, ask support before placing your order.</Notice>
      <InlineCta text={"Explore Telegram services"} />
      <h2 id="buyurtmadan-keyin-esim-qanday-tayyorlanadi">What happens after you order an eSIM?</h2>
      <p>After payment, the StarsPaymee Mini App displays “eSIM tayyorlanmoqda…” (Preparing your eSIM). This usually takes a few seconds. Once the eSIM is ready, the order page updates and the bot sends you a notification.</p>
      <p>The order statuses and preparation time were checked on December 9, 2026.</p>
      <CompareTable
        headers={["Order status", "What to do next"]}
        rows={[
          ["“To‘lov kutilmoqda” (Awaiting payment)", "Check whether your payment has gone through"],
          ["“eSIM tayyorlanmoqda…” (Preparing your eSIM)", "Wait for preparation to finish"],
          ["“Tayyor” (Ready)", "Choose an installation method"],
          ["“Buyurtma tekshirilmoqda” (Order under review)", "The provider’s response is delayed and a support agent will review the order"],
          ["“Pul balansingizga qaytarildi” (Refunded to your balance)", "The eSIM couldn’t be issued and the funds have been returned to your balance"],
          ["“To‘lanmagan” (Unpaid)", "Payment for the order hasn’t been completed"],
        ]}
      />
      <p><b>“Tayyor” means your eSIM is ready to install.</b> You still need to add the profile to your phone and select the appropriate line before you can use mobile data.</p>
      <p>For example, you might place your order in Tashkent and receive the notification while you’re still at home. You can finish installing the eSIM over your home Wi-Fi, then select the travel line for mobile data when you arrive abroad.</p>
      <h2 id="qr-kod-orqali-esim-qanday">How does an eSIM QR code work?</h2>
      <p>Scanning the QR code starts the eSIM setup process on your phone. Follow the instructions on the screen. Once installation is complete, you can check that the new line appears in your cellular settings.</p>
      <p>Here’s how you get from placing an order to using mobile data abroad.</p>
      <Steps>
        <Step title={"Your order is prepared"}>after payment, the Mini App provides the information you need to install your eSIM.</Step>
        <Step title={"You scan the QR code"}>your phone starts the process of adding a new eSIM.</Step>
        <Step title={"You install the carrier profile"}>follow the prompts to add the profile to your phone.</Step>
        <Step title={"You turn on the new line"}>once you arrive, select your travel eSIM for mobile data.</Step>
        <Step title={"Your phone connects to a mobile network"}>adjust the roaming settings according to your plan’s requirements.</Step>
        <Step title={"You start using mobile data"}>when Wi-Fi is unavailable, your apps can access the internet through the selected line.</Step>
      </Steps>
      <p>Scanning the QR code in Uzbekistan doesn’t necessarily mean your international data plan will work there. Check the plan card to see which countries it covers.</p>
      <p>Keep your QR code and activation details private. Use them only to set up the eSIM on the intended device.</p>
      <h2 id="esimni-iphonega-qanday-ornatish-mumkin">How do you install an eSIM on an iPhone?</h2>
      <p>The Mini App offers three installation options, “Shu telefon” (This phone), “QR-kod” (QR code) and “Qo‘lda” (Manual). The most convenient option depends on which device you’re using to view your order.</p>
      <h3>If you opened the order on the same iPhone</h3>
      <Steps>
        <Step title={"Open your order"}>make sure its status has changed to “Tayyor” (Ready).</Step>
        <Step title={"Select “Shu telefon”"}>open the installation link provided by the Mini App.</Step>
        <Step title={"Add the profile"}>when your iPhone displays the eSIM setup screen, follow the instructions.</Step>
      </Steps>
      <p>This option is convenient when you’re traveling with just your phone. You won’t need another screen to display the QR code.</p>
      <h3>If the QR code is on another phone or computer</h3>
      <Steps>
        <Step title={"Display the code"}>select “QR-kod” in the Mini App and open the code on another device.</Step>
        <Step title={"Open your iPhone settings"}>go to Settings → Cellular → Add eSIM.</Step>
        <Step title={"Choose the QR option"}>tap “Use QR Code.”</Step>
        <Step title={"Scan the code"}>point your camera at the QR code on the other screen and follow the prompts.</Step>
        <Step title={"Check the new line"}>return to Cellular and make sure the new eSIM appears there.</Step>
      </Steps>
      <h3>If you need to enter the details manually</h3>
      <p>Selecting “Qo‘lda” in the Mini App gives you an SM-DP+ address and an activation code. You’ll need these details for manual installation.</p>
      <p>Apple’s setup guide lists this option as “Enter Details Manually.” Select it and copy the information your iPhone requests from the order screen.</p>
      <p>Copy the address and code exactly as shown. If you’re unsure which information to enter, ask support for clarification.</p>
      <h2 id="xorijga-yetib-borgach-mobil-internetni">How do you turn on mobile data when you arrive abroad?</h2>
      <p>Once you reach your destination, turn on your travel eSIM and select it for mobile data. If your SIM from Uzbekistan is also in the phone, pay particular attention to which line is selected.</p>
      <Steps>
        <Step title={"Turn on the travel line"}>if your iPhone displays the prompt, tap “Turn On Travel eSIM.”</Step>
        <Step title={"Open the mobile data settings"}>go to Settings → Cellular → Cellular Data.</Step>
        <Step title={"Select your travel eSIM"}>choose the line associated with your international data plan.</Step>
        <Step title={"Set up roaming"}>StarsPaymee recommends enabling “Data Roaming” on the travel eSIM once you arrive.</Step>
        <Step title={"Test the connection"}>temporarily turn off Wi-Fi and try opening a new page in your browser.</Step>
      </Steps>
      <p><a href={"https://support.apple.com/en-us/109323"} target="_blank" rel="noopener noreferrer">Apple’s cellular data guide</a> explains that some international data plans may require you to keep Data Roaming enabled. The exact requirement depends on your plan.</p>
      <p>If you want to know which local carrier’s network your travel eSIM will use, check the plan details. If the carrier’s name isn’t listed, ask support before ordering.</p>
      <h2 id="esim-orqali-internet-ishlaganda-trafik">How does your eSIM use mobile data?</h2>
      <p>When mobile data is enabled and your travel eSIM is selected, apps can use the cellular connection whenever Wi-Fi is unavailable.</p>
      <p>For example, you might look up your hotel address using the airport’s Wi-Fi. Once you leave the airport in a taxi, your phone loses that connection. Searching for another address in your maps app may then use mobile data.</p>
      <CompareTable
        headers={["Situation", "Internet connection available"]}
        rows={[
          ["You’re connected to airport Wi-Fi", "You can access the internet over Wi-Fi"],
          ["Wi-Fi is unavailable and your travel eSIM is active and selected for data", "Mobile data through your travel eSIM"],
          ["Your eSIM is installed but your SIM from Uzbekistan is selected for data", "The line from Uzbekistan selected in your settings"],
          ["Wi-Fi is unavailable and the travel line is turned off", "No internet access through the travel eSIM"],
        ]}
      />
      <h3>Example of calculating your remaining data</h3>
      <p>Suppose you started your trip with 5 GB of data. Later, you check the Mini App and see that you have 3 GB left.</p>
      <p><b>5 GB − 3 GB = 2 GB.</b></p>
      <p>The difference between your original allowance and your remaining balance is 2 GB. These figures are an example and don’t represent a specific plan currently on sale.</p>
      <p>To check your actual balance, open “Mening eSIM’larim” (My eSIMs) in the Mini App. Select the plan you’re using, then tap “Internet qoldig‘i” (Remaining data) → “Tekshirish” (Check).</p>
      <p>Even a plan labeled “Cheksiz” (Unlimited) may have a speed restriction. Look for wording such as “... GB dan keyin tezlik pasayadi,” which means speeds drop after a specified amount of data. Check this condition in advance if you expect to make video calls or send large files during your trip.</p>
      <h2 id="esim-ornatildi-lekin-internet-ishlamasa">What if your eSIM is installed but mobile data isn’t working?</h2>
      <p>Temporarily turn off Wi-Fi to test your cellular connection on its own. If Telegram works while you’re connected to hotel Wi-Fi, you still need to check whether the travel line can get online.</p>
      <p>Use the table below to narrow down the problem based on where you got stuck.</p>
      <CompareTable
        headers={["Problem", "What to check"]}
        rows={[
          ["Installation details aren’t appearing", "Check whether the order status has changed to “Tayyor”"],
          ["The order is ready but there’s no new line on your phone", "Finish installing the eSIM profile"],
          ["The new line appears but mobile data doesn’t work", "Make sure the travel eSIM is turned on"],
          ["Your phone is using the other SIM for data", "Select the travel line under Cellular Data"],
          ["You can’t connect to mobile data abroad", "Check the plan’s coverage and the travel line’s roaming settings"],
          ["Your connection worked earlier but has stopped", "Check the plan’s validity period and remaining data"],
          ["Your connection has become noticeably slower", "Review the plan’s speed restriction conditions"],
        ]}
      />
      <p><b>Don’t delete your eSIM profile while troubleshooting.</b> You may be unable to install it again.</p>
      <p>If the problem continues, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number. Include the country you’re in, the current order status and the step where the problem occurred. Keep your activation code private.</p>
      <p>You can find plans for your destination in the “eSIM — xorijda internet” (eSIM — Internet abroad) section of the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://support.apple.com/en-us/118669", label: "Set up eSIM on iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone - Apple Support" },
          { href: "https://support.apple.com/en-us/109323", label: "Use cellular data on your iPhone or iPad - Apple Support" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "How does my phone connect to a carrier without a physical SIM card?", answer: "An eSIM-compatible phone has a digital SIM built into the device. Installing the carrier profile and turning on the new line lets you access the mobile service included in your plan." },
  { question: "Does an eSIM need Wi-Fi all the time?", answer: "No. A Wi-Fi connection is recommended during installation. Once your travel line is working, you can use mobile data away from Wi-Fi." },
  { question: "How do I scan an eSIM QR code displayed on my own phone?", answer: "Choose “Shu telefon” in the Mini App to use the installation link directly. If you prefer to scan the QR code, display it on another phone or computer." },
  { question: "Can I install my eSIM in Uzbekistan and turn it on abroad?", answer: "Yes. Installing it over Wi-Fi before departure is recommended. Check when your plan’s validity period begins before you install it." },
  { question: "Does scanning the QR code start my plan’s validity period?", answer: "That depends on the individual plan. If the plan details don’t specify when validity begins, contact support before ordering." },
  { question: "Will my travel eSIM come with a foreign phone number?", answer: "Plans labeled “qo‘ng‘iroq + SMS” include a phone number. Plans without that label are data-only. Confirm the number’s country code separately." },
  { question: "Do I have to enable roaming on my travel eSIM?", answer: "Some international data plans require roaming. StarsPaymee recommends turning it on specifically for your travel line after you arrive at your destination." },
  { question: "How can I tell which SIM my iPhone is using for mobile data?", answer: "Open Settings → Cellular → Cellular Data. You’ll see which line is currently selected for internet access." },
  { question: "Can I reinstall my eSIM if I accidentally delete it?", answer: "Reinstallation isn’t always possible. Contact support with your original order number before purchasing another plan." },
  { question: "Where can I see how much data I have left?", answer: "Open “Mening eSIM’larim” in the Mini App and select your current travel plan. Under “Internet qoldig‘i,” tap “Tekshirish” to check your remaining allowance." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 285,
  slug: SLUG,
  category: "Telegram",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  keywords: ["esim nima","elektron sim karta qanday ishlaydi","esim internet qayerdan keladi","esim qanday ulanadi","esim qr kod orqali o‘rnatish","iphone esim sozlash","xorijda esim internet","plastik sim kartasiz internet","что такое esim","как работает электронная сим карта","откуда интернет на esim","как подключить esim за границей"],
  howToSteps: [
    { name: "Buyurtma tayyorlanadi", text: "to‘lovdan keyin Mini App’da eSIM’ni o‘rnatish ma’lumotlari chiqadi." },
    { name: "QR kod skanerlanadi", text: "telefon yangi eSIM qo‘shish jarayonini boshlaydi." },
    { name: "Operator profili o‘rnatiladi", text: "ekrandagi ko‘rsatmalarni bajarib, profilni telefonga qo‘shasiz." },
    { name: "Yangi liniya yoqiladi", text: "manzilga yetgach, safar eSIM’ini mobil internet uchun tanlaysiz." },
    { name: "Telefon mobil tarmoqqa ulanadi", text: "paket shartlariga muvofiq roumingni sozlaysiz." },
    { name: "Mobil internet ishlatiladi", text: "Wi-Fi bo‘lmagan joylarda ilovalar tanlangan liniya orqali internetga chiqadi." },
  ],
  locales: {
    uz: {
      title: "eSIM nima va plastik SIM kartasiz internet qanday ishlaydi?",
      excerpt: "eSIM — telefon ichiga o‘rnatilgan raqamli SIM. U plastik kartasiz mobil tarmoqqa ulanish imkonini beradi. iPhone’da eSIM o‘rnatish, xorijda internetni yoqish va trafikni tekshirish tartibi.",
      metaTitle: "eSIM nima va plastik SIM kartasiz internet qanday ishlaydi?",
      metaDescription: "eSIM — telefon ichiga o‘rnatilgan raqamli SIM. U plastik kartasiz mobil tarmoqqa ulanish imkonini beradi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram xizmatlarini ko‘ring",
      ctaBody: "Botda kerakli bo‘limni oching va buyurtma shartlarini tekshiring.",
      faq: faqUz,
    },
    ru: {
      title: "Что такое eSIM и как работает интернет без SIM-карты?",
      excerpt: "eSIM — встроенная в телефон цифровая SIM-карта, которая позволяет подключаться к мобильной сети без пластиковой карты. Как установить eSIM на iPhone, включить интернет за границей и проверить остаток трафика.",
      metaTitle: "Что такое eSIM и как работает интернет без SIM-карты?",
      metaDescription: "eSIM — встроенная в телефон цифровая SIM-карта, которая позволяет подключаться к мобильной сети без пластиковой карты.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Услуги для Telegram",
      ctaBody: "Откройте нужный раздел бота и проверьте условия заказа.",
      faq: faqRu,
    },
    en: {
      title: "What is an eSIM and how does it work without a SIM card?",
      excerpt: "An eSIM is a digital SIM built into your phone that lets you connect to a mobile network without a physical card. Learn how to install one on an iPhone, use data abroad and check your balance.",
      metaTitle: "What is an eSIM and how does it work without a SIM card?",
      metaDescription: "An eSIM is a digital SIM built into your phone that lets you connect to a mobile network without a physical card.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Explore Telegram services",
      ctaBody: "Open the relevant section in the bot and check the order details.",
      faq: faqEn,
    },
  },
};
