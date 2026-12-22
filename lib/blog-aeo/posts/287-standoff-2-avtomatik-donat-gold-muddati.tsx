import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "standoff-2-avtomatik-donat-gold-muddati";

/**
 * Standoff 2 avtomatik donat — 1 daqiqa qachondan sanaladi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-22): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: To‘lovni amalga oshirgan Standoff 2 o‘yinchisi «standoff 2 avtomatik donat» yoki «1 daqiqada gold» deb qidirib, yetkazish vaqti qaysi paytdan hisoblanishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-22):
 *   https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold
 *   https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Standoff 2 avtomatik donat xizmatida bir daqiqani StarsPaymee buyurtmangiz uchun to‘lovni tasdiqlagan paytdan boshlab hisoblang. Gold odatda taxminan 1 daqiqada o‘yin balansiga tushadi. Kartangizdan pul yechilgani haqida xabar oldinroq kelgan bo‘lsa, yetkazish vaqtini hisoblash uchun botdagi to‘lov tasdig‘iga qarang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#standoff-2-avtomatik-donat-uchun", label: "Standoff 2 avtomatik donat uchun 1 daqiqa qachondan boshlanadi?" },
          { href: "#tolov-tasdigidan-balans-yangilanishigacha-nima", label: "To‘lov tasdig‘idan balans yangilanishigacha nima bo‘ladi?" },
          { href: "#soat-18-30-da-tolasam", label: "Soat 18:30 da to‘lasam, Gold qachon tushadi?" },
          { href: "#avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish", label: "Avtomatik Gold buyurtmasini qanday rasmiylashtirish kerak?" },
          { href: "#kartadan-pul-yechildi-lekin-tasdiq", label: "Kartadan pul yechildi, lekin tasdiq ko‘rinmayapti" },
          { href: "#bir-daqiqa-otdi-gold-korinmasa", label: "Bir daqiqa o‘tdi, Gold ko‘rinmasa nima qilaman?" },
          { href: "#xaridlarni-tiklash-tugmasi-bot-orqali", label: "«Xaridlarni tiklash» tugmasi bot orqali olingan Gold uchun ishlaydimi?" },
          { href: "#gold-kechiksa-yordam-xizmatiga-qanday", label: "Gold kechiksa, yordam xizmatiga qanday yozish kerak?" },
        ]}
      />
      <h2 id="standoff-2-avtomatik-donat-uchun">Standoff 2 avtomatik donat uchun 1 daqiqa qachondan boshlanadi?</h2>
      <p>Bank ilovasida to‘lovni yakunladingiz. Kartadan pul yechildi. Telegram’ga qaytganingizda esa buyurtma uchun to‘lov tasdiqlangani hali ko‘rinmayapti. Bunday vaziyatda Gold yetkazish uchun qancha vaqt o‘tganini aniq hisoblashga erta.</p>
      <p>Bank xabari kartangizdagi operatsiya haqida ma’lumot beradi. StarsPaymee’dagi to‘lov tasdig‘i esa xizmat buyurtmangiz uchun pulni qabul qilganini bildiradi. Bu ikki hodisa orasida vaqt o‘tishi mumkin.</p>
      <p><b>StarsPaymee’da Standoff 2 Gold odatda to‘lov tasdiqlanganidan keyin taxminan 1 daqiqada avtomatik yetkaziladi.</b></p>
      <p>Xizmatga oid ma’lumot tekshirilgan: 2026-12-22.</p>
      <p><a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">Standoff 2 yordam markazi</a> xaridlar odatda darhol yetkazilishini, ammo ayrim hollarda ko‘proq vaqt talab qilinishini bildiradi. Xaridlarni qayta ishlash avtomatik amalga oshiriladi va ishlab chiquvchilar bu jarayonni boshqara olmaydi.</p>
      <p>O‘yin yordam markazi barcha xaridlar uchun bir daqiqalik muddat belgilamagan. Shu sababli «1 daqiqada Gold» deganda StarsPaymee’dagi odatiy yetkazish vaqtini tushuning. Ayrim buyurtmalar kechikishi mumkin.</p>
      <h2 id="tolov-tasdigidan-balans-yangilanishigacha-nima">To‘lov tasdig‘idan balans yangilanishigacha nima bo‘ladi?</h2>
      <p>Gold buyurtmasini kuzatishda uchta bosqichni ajratish foydali. Har birida tekshiriladigan ma’lumot boshqacha.</p>
      <CompareTable
        headers={["Bosqich", "Nima sodir bo‘ladi?", "Nimani tekshirasiz?"]}
        rows={[
          ["To‘lov tasdig‘i", "Xizmat buyurtma uchun to‘lovni tasdiqlaydi", "Tasdiq kelgan vaqtni"],
          ["Buyurtma bajarilishi", "Gold ko‘rsatilgan o‘yinchi ID’si bo‘yicha avtomatik yuboriladi", "Buyurtma ma’lumotlari va oluvchining ID’sini"],
          ["Balansda ko‘rinishi", "O‘yinda yangilangan Gold miqdorini ko‘rasiz", "Xariddan oldingi va keyingi balansni"],
        ]}
      />
      <p>To‘lov tasdiqlangani haqidagi xabarni ko‘rishingiz bilan Gold balansda ham ko‘rinishi shart degan qoida yo‘q. Buyurtmaning bajarilishi va balansni tekshirishingiz orasida ham vaqt o‘tishi mumkin.</p>
      <p>Masalan, to‘lovdan keyin boshqa ilovaga o‘tdingiz. Standoff 2’ga qaytganingizda Gold allaqachon balansda turibdi. Bunday holatda siz Gold’ni qachon ko‘rganingizni bilasiz. Akkauntga aynan qaysi soniyada tushganini esa shu kuzatuvning o‘zidan aniqlab bo‘lmaydi.</p>
      <p>Har bir bosqich uchun alohida vaqt me’yori tasdiqlanmagan. Bir daqiqalik taxminiy muddatni bosqichlar o‘rtasida teng taqsimlab hisoblashga asos yo‘q.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="soat-18-30-da-tolasam">Soat 18:30 da to‘lasam, Gold qachon tushadi?</h2>
      <p>O‘yinchi soat 18:30 da Gold uchun to‘lovni yakunladi, deb olaylik. Xizmat to‘lovni biroz keyinroq tasdiqladi. O‘yinchi buyurtma bajarilgach, Standoff 2’ga qaytib balansini tekshirdi.</p>
      <p><b>Jadvaldagi barcha vaqtlar shartli.</b> Ular hisoblash tartibini tushuntirish uchun tanlangan. Haqiqiy buyurtma bo‘yicha o‘lchov o‘tkazilmagan.</p>
      <CompareTable
        headers={["Vaqt", "Hodisa", "To‘lov tasdig‘idan o‘tgan vaqt"]}
        rows={[
          ["18:30:00", "O‘yinchi to‘lovni yakunladi", "Tasdiq hali kelmagan"],
          ["18:30:20", "Xizmat to‘lovni tasdiqladi", "Hisob boshlandi"],
          ["18:31:05", "Buyurtma bajarildi", "45 soniya"],
          ["18:31:20", "O‘yinchi balansida Gold’ni ko‘rdi", "60 soniya"],
        ]}
      />
      <p>Bankdagi operatsiya vaqtidan hisoblasangiz, 18:30:00 dan 18:31:20 gacha 80 soniya o‘tgan. Bu 1 daqiqa 20 soniya degani.</p>
      <p>StarsPaymee’dagi to‘lov tasdig‘idan hisoblasangiz, 18:30:20 dan 18:31:20 gacha roppa-rosa 1 daqiqa o‘tgan.</p>
      <p>Farq dastlabki 20 soniyadan kelib chiqadi. Bu vaqt ichida o‘yinchi to‘lovni yakunlagan, xizmat esa hali uni tasdiqlamagan.</p>
      <h3>Bir daqiqa to‘lganini qanday bilaman?</h3>
      <p>Shartli misolda soat 18:31:00 bo‘lganida bankdagi operatsiyadan bir daqiqa o‘tadi. Xizmat to‘lovni tasdiqlaganidan esa atigi 40 soniya o‘tgan bo‘ladi.</p>
      <p>O‘zingiz ham tasdiq vaqtiga bir daqiqa qo‘shib, balansni qachon tekshirishni mo‘ljallashingiz mumkin. Masalan, tasdiq 19:45:35 da kelgan bo‘lsa, bir daqiqa 19:46:35 da to‘ladi.</p>
      <p>Agar buyurtma ma’lumotlarida faqat soat va daqiqa ko‘rinsa, soniyasigacha aniq hisob qilolmaysiz. Bunday vaziyatda ko‘rinib turgan vaqtni qayd etish yetarli.</p>
      <h3>Buyurtma bajarilgan vaqt bilan Gold ko‘ringan vaqt nega farq qiladi?</h3>
      <p>Jadvalda buyurtma 18:31:05 da bajarilgan. O‘yinchi esa balansga 18:31:20 da qaragan. Ikki hodisa orasida 15 soniya bor.</p>
      <p>O‘yinchi shu vaqt ichida balansini kuzatmagan bo‘lsa, Gold qachon qo‘shilganini bilmaydi. Bu 15 soniyaning hammasi yetkazishga ketgan deb hisoblash noto‘g‘ri bo‘ladi.</p>
      <h2 id="avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish">Avtomatik Gold buyurtmasini qanday rasmiylashtirish kerak?</h2>
      <p>StarsPaymee orqali Standoff 2 Gold olish uchun <b>o‘yinchi ID’si yetarli</b>. Gold qaysi akkauntga tushishini buyurtmada ko‘rsatilgan ID belgilaydi.</p>
      <p>Birinchi marta xarid qilayotgan bo‘lsangiz, to‘lovdan oldin o‘yindagi joriy Gold miqdorini ham yozib oling. Keyin paket to‘liq tushganini hisoblash osonlashadi.</p>
      <Steps>
        <Step title={"O‘yinchi ID’sini ko‘chirib oling"}>Standoff 2’da Gold kerak bo‘lgan akkauntni oching. Bir nechta akkauntingiz bo‘lsa, qaysi biriga kirganingizni tekshiring.</Step>
        <Step title={"Buyurtma botini oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> orqali Standoff 2 Gold bo‘limiga o‘ting.</Step>
        <Step title={"Oluvchini tekshiring"}>buyurtmaga kiritgan ID’ni o‘yindagi raqam bilan boshidan oxirigacha solishtiring.</Step>
        <Step title={"Gold paketini tanlang"}>kerakli miqdorni belgilang. So‘mdagi narx botda ko‘rsatiladi.</Step>
        <Step title={"To‘lovni yakunlang"}>o‘yinchi ID’si, paket miqdori va yakuniy summani yana bir marta tekshiring. To‘lov chekini saqlang.</Step>
        <Step title={"Tasdiq vaqtini qayd eting"}>xizmat buyurtmangiz uchun to‘lovni tasdiqlagan vaqtni yozib oling. Yetkazish muddatini shu paytdan hisoblang.</Step>
      </Steps>
      <p>Paketlarni solishtirish tartibi <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold narxlari haqidagi maqolada</Link> tushuntirilgan. Buyurtmani ilk bor rasmiylashtirayotganlar uchun <Link href="/blog/standoff-2-gold-sotib-olish">Standoff 2 Gold sotib olish qo‘llanmasi</Link> ham bor.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a></p>
      <Notice label={"Muhim"}>Gold yetkazish uchun o‘yin akkauntingizga kirish talab qilinmaydi. Parol, SMS kodi, ikki bosqichli tasdiqlash kodi yoki Google, Apple va Facebook akkauntlaringizga kirish ma’lumotlarini hech kimga bermang.</Notice>
      <h2 id="kartadan-pul-yechildi-lekin-tasdiq">Kartadan pul yechildi, lekin tasdiq ko‘rinmayapti</h2>
      <p>Avval bank chekini saqlang. Keyin Telegram’dagi buyurtma ma’lumotlariga qayting. Hozir qaysi bosqichda ekaningizni aniqlash keyingi harakatingizni tanlashga yordam beradi.</p>
      <CompareTable
        headers={["Siz ko‘rayotgan holat", "Vaqtni qanday hisoblaysiz?", "Keyingi qadam"]}
        rows={[
          ["Pul yechildi, tasdiq ko‘rinmayapti", "Yetkazish boshlangan vaqt noma’lum", "Chekni saqlang va buyurtma holatini aniqlang"],
          ["To‘lov tasdiqlandi, Gold ko‘rinmayapti", "Tasdiq vaqtidan hisoblang", "O‘yinchi ID’si va balansni tekshiring"],
          ["Buyurtma bajarilgan, balans o‘zgarmagan", "Tasdiq va bajarilish vaqtini alohida qayd eting", "Kerakli akkauntni ochib, balansga qayta qarang"],
          ["Gold balansda ko‘rinib turibdi", "Yetkazilgan miqdorni tekshiring", "Oldingi balansga paket miqdorini qo‘shib solishtiring"],
        ]}
      />
      <p>Bank chekida operatsiya muvaffaqiyatli yakunlangani ko‘rsatilgan bo‘lsa-yu, botdagi tasdiqni topa olmasangiz, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing. Chekdagi vaqtni ham ko‘rsating.</p>
      <p><b>Birinchi buyurtma holatini aniqlamaguningizcha qayta pul o‘tkazmang.</b> Bir daqiqa o‘tganining o‘zi buyurtma bekor qilinganini anglatmaydi.</p>
      <p>To‘lov ma’lumotlarini yuborishda <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovlarda karta xavfsizligi qoidalariga</Link> amal qiling. Bankdan kelgan tasdiqlash kodini yordamga murojaat matniga qo‘shmang.</p>
      <h2 id="bir-daqiqa-otdi-gold-korinmasa">Bir daqiqa o‘tdi, Gold ko‘rinmasa nima qilaman?</h2>
      <p>To‘lov tasdiqlanganiga bir daqiqadan oshgan bo‘lsa, buyurtma ma’lumotlari bilan o‘yindagi balansni solishtiring. Tekshiruvni quyidagi tartibda bajaring.</p>
      <Steps>
        <Step title={"Tasdiq vaqtiga qayting"}>hisobni bank xabari kelgan paytdan boshlab yubormaganingizni tekshiring.</Step>
        <Step title={"O‘yinchi ID’sini solishtiring"}>buyurtmadagi raqam hozir ochib turgan Standoff 2 akkauntingizdagi ID bilan bir xil bo‘lishi kerak.</Step>
        <Step title={"Kutilayotgan balansni hisoblang"}>xariddan oldingi Gold miqdoriga tanlangan paketni qo‘shing.</Step>
        <Step title={"O‘yinni qayta ochib ko‘ring"}>Standoff 2’ni yopib, yana ishga tushiring va balansga qarang. Bu ixtiyoriy tekshiruv. O‘yinni qayta ochish majburiyligi tasdiqlanmagan.</Step>
        <Step title={"Yordamga yozing"}>Gold hamon ko‘rinmasa, buyurtma raqami va to‘lov ma’lumotlari bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga murojaat qiling.</Step>
      </Steps>
      <h3>Balans to‘liq oshganini qanday hisoblayman?</h3>
      <p>Masalan, xariddan oldin balansingizda 75 G bor edi. Shartli ravishda 250 G olgan bo‘lsangiz, xariddan keyin qancha Gold ko‘rinishi kerakligini hisoblaymiz.</p>
      <p><b>75 G + 250 G = 325 G.</b></p>
      <CompareTable
        headers={["Hisob uchun ma’lumot", "Shartli miqdor"]}
        rows={[
          ["Xariddan oldingi balans", "75 G"],
          ["Buyurtma miqdori", "250 G"],
          ["Kutilayotgan balans", "325 G"],
        ]}
      />
      <p>Bu misolda xarid bilan balansni tekshirish orasida boshqa Gold sarflanmagan va qo‘shilmagan deb olindi. Agar shu orada o‘yinda 25 G sarflagan bo‘lsangiz, kutilayotgan qoldiq 300 G bo‘ladi.</p>
      <p>Eski balansni eslamasangiz, yordam xizmatiga hozir ko‘rinib turgan miqdorni va xarid qilgan paketingizni yozing. Avvalgi balansni taxmin qilib ko‘rsatishingiz shart emas.</p>
      <h2 id="xaridlarni-tiklash-tugmasi-bot-orqali">«Xaridlarni tiklash» tugmasi bot orqali olingan Gold uchun ishlaydimi?</h2>
      <p>Standoff 2 yordam markazi to‘lov muvaffaqiyatli o‘tgan, ammo xarid qilingan mahsulot o‘yinda ko‘rinmagan vaziyat uchun tavsiya bergan.</p>
      <p><a href={"https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C"} target="_blank" rel="noopener noreferrer">O‘yin yordam markazining rus tilidagi yo‘riqnomasida</a> o‘yin sozlamalaridagi «Xaridlarni tiklash» tugmasini bosib ko‘rish tavsiya etilgan.</p>
      <p><b>Bu tavsiyaning uchinchi tomon botlari orqali berilgan buyurtmalarga ham tegishli ekani tasdiqlanmagan.</b> StarsPaymee orqali olgan Gold’ingiz shu tugma yordamida tiklanishini oldindan aytib bo‘lmaydi.</p>
      <p>Bot orqali to‘lagan bo‘lsangiz, mavjud buyurtmani xizmat yordamiga tekshirtiring. O‘yindagi tiklash tugmasini bosib ko‘rgan bo‘lsangiz, natijasini murojaatda aytishingiz mumkin.</p>
      <h2 id="gold-kechiksa-yordam-xizmatiga-qanday">Gold kechiksa, yordam xizmatiga qanday yozish kerak?</h2>
      <p>Murojaatda to‘lov qachon amalga oshirilgani, xizmat uni qachon tasdiqlagani va o‘yinda nimani ko‘rayotganingizni yozing. Shu ma’lumotlar qaysi bosqichni tekshirish kerakligini tushuntiradi.</p>
      <p>Quyidagilarni tayyorlab qo‘ying.</p>
      <ul>
        <li>Buyurtma raqami.</li>
        <li>Buyurtmaga kiritilgan o‘yinchi ID’si.</li>
        <li>Tanlangan Gold miqdori.</li>
        <li>Bank chekidagi operatsiya vaqti.</li>
        <li>Ma’lum bo‘lsa, xizmat to‘lovni tasdiqlagan vaqt.</li>
        <li>Balansni tekshirganingizdagi natija.</li>
      </ul>
      <p>Masalan, yuqoridagi shartli vaqtlar asosida quyidagicha murojaat qilish mumkin.</p>
      <Notice label={"Muhim"}>Standoff 2 Gold uchun soat 18:30 da to‘lov qildim. To‘lov 18:30:20 da tasdiqlandi. Buyurtma bajarilgani ko‘rinmoqda, lekin o‘yindagi balansim o‘zgarmagan. O‘yinchi ID’sini solishtirdim va o‘yinni qayta ochib ko‘rdim. Buyurtma raqami va chekni yuboryapman. Holatini tekshirib bera olasizmi?</Notice>
      <p>Agar faqat bank xabari kelgan bo‘lsa, murojaatda «Kartamdan pul yechildi, buyurtma uchun to‘lov tasdig‘ini topa olmadim» deb yozing. Tasdiq vaqtini taxmin qilishga hojat yo‘q.</p>
      <p>Gold xaridini endi rejalashtirayotgan bo‘lsangiz, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a> uchun botni ochishingiz mumkin. To‘lovni allaqachon yakunlagan bo‘lsangiz, avval mavjud buyurtmangizni tekshiring. StarsPaymee’dagi taxminiy bir daqiqa xizmat to‘lovni tasdiqlagan paytdan boshlanadi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C", label: "Я совершил покупку за реальные деньги. Платеж прошел, но я не вижу товар в игре? Что делать? | База знаний Standoff 2" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "To‘lovni tugatdim. Bir daqiqa qaysi paytdan hisoblanadi?", answer: "StarsPaymee buyurtmangiz uchun to‘lovni tasdiqlagan paytdan hisoblanadi. Masalan, tasdiq 18:30:20 da kelgan bo‘lsa, bir daqiqa 18:31:20 da to‘ladi." },
  { question: "Standoff 2 Gold aynan 60 soniyada tushishi kafolatlanganmi?", answer: "Yo‘q. StarsPaymee’da bir daqiqa odatiy yetkazish muddatini bildiradi. Standoff 2 yordam markazi ham xaridlar ba’zan kechikishini qayd etgan." },
  { question: "Kartadan pul yechildi, lekin botda tasdiq yo‘q. Nima qilaman?", answer: "Bank chekini saqlab, Telegram’dagi buyurtmangizni tekshiring. Tasdiq topilmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing va takroran pul o‘tkazmang." },
  { question: "Avtomatik donat paytida o‘yinda bo‘lishim shartmi?", answer: "Gold buyurtmasi o‘yinchi ID’si orqali bajariladi. Yetkazish davomida Standoff 2 ochiq turishi kerakligi haqida tasdiqlangan talab yo‘q." },
  { question: "Gold tushganini bilish uchun o‘yinni qayta ochish kerakmi?", answer: "Dastlab joriy balansingizni ko‘ring. Miqdor o‘zgarmagan bo‘lsa, o‘yinni qayta ishga tushirib tekshirishingiz mumkin. Bu majburiy qadam sifatida belgilanmagan." },
  { question: "Buyurtma bajarildi, lekin balansim o‘zgarmadi. Sababi nima?", answer: "Avval buyurtmaga kiritilgan ID bilan o‘yindagi akkauntingiz ID’sini solishtiring. Raqamlar mos bo‘lsa-yu, Gold ko‘rinmasa, aniq sababni bilish uchun buyurtmani yordam xizmatiga tekshirtiring." },
  { question: "Bir daqiqadan keyin yana to‘lov qilsam bo‘ladimi?", answer: "Avvalgi buyurtmangiz holatini aniqlab oling. Taxminiy yetkazish muddati o‘tishi birinchi to‘lov bekor bo‘lganini bildirmaydi." },
  { question: "Gold olish uchun Telegram username’im yetarlimi?", answer: "Standoff 2 uchun o‘yindagi ID kerak. Telegram username’ingiz orqali Gold oluvchi akkauntni belgilab bo‘lmaydi. Parol va SMS kodi so‘ralmaydi." },
  { question: "Botdan olgan Gold uchun «Xaridlarni tiklash» tugmasi yordam beradimi?", answer: "O‘yin yordam markazida xaridlarni tiklash tavsiyasi bor. Uning bot orqali berilgan buyurtmalarda ishlashi tasdiqlanmagan, shuning uchun StarsPaymee buyurtmasini xizmat yordamiga tekshirtiring." },
  { question: "Gold kechiksa, yordamga yozish uchun chek yetarlimi?", answer: "Chekka qo‘shimcha ravishda buyurtma raqami, o‘yinchi ID’si va tanlangan paketni ham tayyorlang. To‘lov tasdiqlangan vaqtni bilsangiz, murojaatingizda ko‘rsating." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>При автоматическом пополнении баланса Standoff 2 отсчитывайте минуту с момента, когда StarsPaymee подтвердит оплату вашего заказа. Обычно Gold зачисляется на игровой баланс примерно за 1 минуту. Уведомление о списании денег с карты может прийти раньше, поэтому ориентируйтесь на время подтверждения оплаты в боте.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#standoff-2-avtomatik-donat-uchun", label: "С какого момента начинается отсчёт минуты при автодонате в Standoff 2?" },
          { href: "#tolov-tasdigidan-balans-yangilanishigacha-nima", label: "Что происходит между подтверждением оплаты и обновлением баланса?" },
          { href: "#soat-18-30-da-tolasam", label: "Если оплатить заказ в 18:30, когда придёт Gold?" },
          { href: "#avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish", label: "Как оформить заказ с автоматическим зачислением Gold?" },
          { href: "#kartadan-pul-yechildi-lekin-tasdiq", label: "Деньги с карты списались, а подтверждения оплаты нет" },
          { href: "#bir-daqiqa-otdi-gold-korinmasa", label: "Прошла минута, а Gold не пришёл. Что делать?" },
          { href: "#xaridlarni-tiklash-tugmasi-bot-orqali", label: "Поможет ли кнопка «Восстановить покупки», если Gold куплен через бот?" },
          { href: "#gold-kechiksa-yordam-xizmatiga-qanday", label: "Что написать в поддержку, если Gold задерживается?" },
        ]}
      />
      <h2 id="standoff-2-avtomatik-donat-uchun">С какого момента начинается отсчёт минуты при автодонате в Standoff 2?</h2>
      <p>Вы завершили оплату в банковском приложении. Деньги с карты списались. Возвращаетесь в Telegram, а подтверждения оплаты заказа пока нет. В такой ситуации ещё рано судить о том, сколько времени занимает доставка Gold.</p>
      <p>Уведомление банка сообщает об операции по карте. Подтверждение в StarsPaymee означает, что сервис принял оплату за ваш заказ. Между этими событиями может пройти некоторое время.</p>
      <p><b>В StarsPaymee Gold для Standoff 2 обычно зачисляется автоматически примерно за 1 минуту после подтверждения оплаты.</b></p>
      <p>Сведения об условиях доставки в StarsPaymee проверены 22 декабря 2026 года.</p>
      <p>По информации <a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">службы поддержки Standoff 2</a>, покупки обычно доставляются мгновенно, хотя иногда обработка занимает больше времени. Она проходит полностью автоматически, и разработчики игры не могут управлять этим процессом.</p>
      <p>В справочном центре игры нет единого срока в одну минуту для всех покупок. Когда речь идёт о доставке Gold за минуту, имеется в виду обычное время выполнения заказа в StarsPaymee. Возможны задержки.</p>
      <h2 id="tolov-tasdigidan-balans-yangilanishigacha-nima">Что происходит между подтверждением оплаты и обновлением баланса?</h2>
      <p>При проверке заказа Gold удобно выделить три этапа. На каждом из них вам понадобятся разные сведения.</p>
      <CompareTable
        headers={["Этап", "Что происходит", "Что проверить"]}
        rows={[
          ["Подтверждение оплаты", "Сервис подтверждает получение денег за заказ", "Время подтверждения"],
          ["Выполнение заказа", "Gold автоматически отправляется по указанному ID игрока", "Данные заказа и ID получателя"],
          ["Отображение на балансе", "В игре вы видите обновлённое количество Gold", "Баланс до покупки и после неё"],
        ]}
      />
      <p>Gold может ещё не отображаться на балансе, когда вы получите подтверждение оплаты. Между выполнением заказа и моментом, когда вы проверите баланс, тоже может пройти время.</p>
      <p>Допустим, после оплаты вы переключились на другое приложение. Когда вернулись в Standoff 2, Gold уже был на балансе. В этом случае вы знаете, во сколько увидели пополнение. Определить по такому наблюдению точную секунду зачисления невозможно.</p>
      <p>Для каждого из трёх этапов отдельные сроки не установлены в доступных справочных материалах. Поэтому делить минуту поровну между ними при расчёте времени доставки оснований нет.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="soat-18-30-da-tolasam">Если оплатить заказ в 18:30, когда придёт Gold?</h2>
      <p>Предположим, игрок завершил оплату Gold в 18:30. Сервис подтвердил получение денег чуть позже. После выполнения заказа игрок вернулся в Standoff 2 и проверил баланс.</p>
      <p><b>Всё время в таблице указано для примера.</b> Оно помогает разобраться в расчёте. Замеры на реальном заказе не проводились.</p>
      <CompareTable
        headers={["Время", "Событие", "Сколько прошло после подтверждения оплаты"]}
        rows={[
          ["18:30:00", "Игрок завершил оплату", "Подтверждения ещё нет"],
          ["18:30:20", "Сервис подтвердил оплату", "Начало отсчёта"],
          ["18:31:05", "Заказ выполнен", "45 секунд"],
          ["18:31:20", "Игрок увидел Gold на балансе", "60 секунд"],
        ]}
      />
      <p>Если считать с момента операции в банке, с 18:30:00 до 18:31:20 прошло 80 секунд. Получается 1 минута 20 секунд.</p>
      <p>Если считать с момента подтверждения оплаты в StarsPaymee, с 18:30:20 до 18:31:20 прошла ровно 1 минута.</p>
      <p>Разница возникла из-за первых 20 секунд. Игрок уже закончил оплату, а сервис в это время ещё не подтвердил получение денег.</p>
      <h3>Как понять, что минута уже прошла?</h3>
      <p>В нашем примере в 18:31:00 с момента банковской операции проходит минута. С момента подтверждения оплаты сервисом к этому времени прошло всего 40 секунд.</p>
      <p>Чтобы понять, когда стоит проверить баланс, прибавьте одну минуту ко времени подтверждения. Например, если подтверждение пришло в 19:45:35, минута истечёт в 19:46:35.</p>
      <p>Если в сведениях о заказе видны только часы и минуты, вычислить время с точностью до секунды не получится. Достаточно записать то время, которое вы видите в боте.</p>
      <h3>Почему время выполнения заказа и появления Gold на экране различается?</h3>
      <p>В таблице заказ выполнен в 18:31:05. Игрок посмотрел на баланс в 18:31:20. Между этими событиями прошло 15 секунд.</p>
      <p>Если в течение этого времени игрок не следил за балансом, он не знает, в какой именно момент прибавился Gold. Поэтому нельзя считать, что все 15 секунд ушли на доставку.</p>
      <h2 id="avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish">Как оформить заказ с автоматическим зачислением Gold?</h2>
      <p>Для покупки Gold в Standoff 2 через StarsPaymee <b>достаточно ID игрока</b>. От указанного в заказе ID зависит, на какой игровой аккаунт поступит Gold.</p>
      <p>Если вы покупаете Gold впервые, перед оплатой запишите текущий баланс в игре. Позже будет проще проверить, зачислили ли вам весь пакет.</p>
      <Steps>
        <Step title={"Скопируйте ID игрока"}>откройте в Standoff 2 аккаунт, который хотите пополнить. Если у вас несколько аккаунтов, проверьте, в какой из них вы вошли.</Step>
        <Step title={"Откройте бот для заказов"}>в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> перейдите в раздел Standoff 2 Gold.</Step>
        <Step title={"Проверьте получателя"}>сверьте все цифры введённого ID с номером в игровом профиле.</Step>
        <Step title={"Выберите пакет Gold"}>укажите нужное количество. Стоимость в сумах появится в боте.</Step>
        <Step title={"Завершите оплату"}>ещё раз проверьте ID игрока, количество Gold и итоговую сумму. Сохраните чек об оплате.</Step>
        <Step title={"Запишите время подтверждения"}>посмотрите, когда сервис подтвердил оплату вашего заказа. С этого момента отсчитывайте время доставки.</Step>
      </Steps>
      <p>Как сравнить стоимость разных пакетов, объясняем в <Link href="/blog/standoff-2-gold-narxi-somda">статье о ценах на Gold в Standoff 2</Link>. Для тех, кто впервые оформляет заказ, есть <Link href="/blog/standoff-2-gold-sotib-olish">пошаговая инструкция по покупке Gold в Standoff 2</Link>.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты Gold и цены в сумах</a></p>
      <Notice label={"Важно"}>Для зачисления Gold сервису не нужен доступ к вашему игровому аккаунту. Никому не сообщайте пароль, коды из СМС, коды двухфакторной аутентификации и данные для входа в аккаунты Google, Apple или Facebook.</Notice>
      <h2 id="kartadan-pul-yechildi-lekin-tasdiq">Деньги с карты списались, а подтверждения оплаты нет</h2>
      <p>Сначала сохраните банковский чек. Затем вернитесь к сведениям о заказе в Telegram. Дальнейшие действия зависят от того, на каком этапе сейчас находится заказ.</p>
      <CompareTable
        headers={["Что вы видите", "Как считать время", "Что делать дальше"]}
        rows={[
          ["Деньги списаны, подтверждения нет", "Время начала доставки пока неизвестно", "Сохраните чек и уточните статус заказа"],
          ["Оплата подтверждена, Gold ещё не виден", "Считайте с момента подтверждения", "Проверьте ID игрока и баланс"],
          ["Заказ выполнен, баланс прежний", "Отдельно запишите время подтверждения и выполнения заказа", "Откройте нужный аккаунт и ещё раз проверьте баланс"],
          ["Gold появился на балансе", "Можно проверить сумму пополнения", "Прибавьте размер пакета к прежнему балансу и сравните результат"],
        ]}
      />
      <p>Если в банковском чеке указано, что операция прошла успешно, а подтверждение в боте найти не удаётся, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Укажите номер заказа и время операции из чека.</p>
      <p><b>Не переводите деньги повторно, пока не выясните статус первого заказа.</b> Даже если минута уже прошла, это само по себе не означает, что заказ отменён.</p>
      <p>При отправке сведений об оплате соблюдайте <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">правила безопасности при онлайн-платежах</Link>. Не указывайте в сообщении для поддержки код подтверждения, который прислал банк.</p>
      <h2 id="bir-daqiqa-otdi-gold-korinmasa">Прошла минута, а Gold не пришёл. Что делать?</h2>
      <p>Если после подтверждения оплаты прошло больше минуты, сверьте сведения о заказе с данными в игре. Начните с проверки времени и аккаунта получателя.</p>
      <Steps>
        <Step title={"Уточните время подтверждения"}>убедитесь, что вы случайно не начали отсчёт с момента получения уведомления от банка.</Step>
        <Step title={"Сверьте ID игрока"}>номер в заказе должен совпадать с ID открытого сейчас аккаунта Standoff 2.</Step>
        <Step title={"Рассчитайте ожидаемый баланс"}>прибавьте количество Gold в выбранном пакете к остатку перед покупкой.</Step>
        <Step title={"Попробуйте перезапустить игру"}>закройте Standoff 2, откройте её снова и посмотрите на баланс. Это дополнительная проверка. Подтверждённого требования перезапускать игру нет.</Step>
        <Step title={"Обратитесь в поддержку"}>если Gold по-прежнему не отображается, отправьте номер заказа и сведения об оплате в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
      </Steps>
      <h3>Как проверить, что зачислили весь пакет?</h3>
      <p>Допустим, перед покупкой на вашем балансе было 75 G. Для примера возьмём заказ на 250 G и посчитаем, сколько Gold должно оказаться на балансе после пополнения.</p>
      <p><b>75 G + 250 G = 325 G.</b></p>
      <CompareTable
        headers={["Данные для расчёта", "Количество в нашем примере"]}
        rows={[
          ["Баланс перед покупкой", "75 G"],
          ["Размер заказа", "250 G"],
          ["Ожидаемый баланс", "325 G"],
        ]}
      />
      <p>В этом примере мы предполагаем, что между покупкой и проверкой баланса вы не тратили Gold и не получали других пополнений. Если за это время вы успели потратить в игре 25 G, ожидаемый остаток составит 300 G.</p>
      <p>Если вы не помните прежний баланс, сообщите поддержке, сколько Gold видите сейчас и какой пакет покупали. Указывать приблизительный остаток до покупки не нужно.</p>
      <h2 id="xaridlarni-tiklash-tugmasi-bot-orqali">Поможет ли кнопка «Восстановить покупки», если Gold куплен через бот?</h2>
      <p>У службы поддержки Standoff 2 есть рекомендация на случай, когда оплата прошла успешно, но купленный товар в игре так и не появился.</p>
      <p>В <a href={"https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C"} target="_blank" rel="noopener noreferrer">русскоязычной инструкции службы поддержки игры</a> советуют открыть настройки игры и попробовать нажать кнопку «Восстановить покупки».</p>
      <p><b>Применимость этой рекомендации к заказам через сторонние боты не подтверждена.</b> Заранее сказать, поможет ли эта кнопка получить Gold, оплаченный через StarsPaymee, нельзя.</p>
      <p>Если вы платили через бот, попросите поддержку сервиса проверить ваш заказ. Если уже пробовали восстановить покупки в игре, укажите в обращении, каким был результат.</p>
      <h2 id="gold-kechiksa-yordam-xizmatiga-qanday">Что написать в поддержку, если Gold задерживается?</h2>
      <p>Укажите, когда вы оплатили заказ, во сколько сервис подтвердил оплату и что сейчас отображается в игре. По этим сведениям будет понятнее, какой этап заказа нужно проверить.</p>
      <p>Перед обращением подготовьте следующие данные.</p>
      <ul>
        <li>Номер заказа.</li>
        <li>ID игрока, который вы указали при оформлении.</li>
        <li>Количество заказанного Gold.</li>
        <li>Время операции из банковского чека.</li>
        <li>Время подтверждения оплаты сервисом, если оно известно.</li>
        <li>Результат проверки игрового баланса.</li>
      </ul>
      <p>Если взять условное время из примера выше, обращение может выглядеть так.</p>
      <Notice label={"Важно"}>В 18:30 я оплатил заказ Standoff 2 Gold. Подтверждение оплаты пришло в 18:30:20. Вижу, что заказ выполнен, но баланс в игре не изменился. ID игрока сверил, игру перезапустил. Отправляю номер заказа и чек. Можете проверить, что с заказом?</Notice>
      <p>Если пришло только уведомление банка, так и напишите в обращении: «Деньги с карты списались, но я не нашёл подтверждения оплаты заказа в боте». Угадывать время подтверждения не нужно.</p>
      <p>Если вы пока только планируете покупку, в боте можно <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Gold и цены в сумах</a>. Если вы уже заплатили, сначала проверьте текущий заказ. Ориентир для StarsPaymee — примерно одна минута с момента подтверждения оплаты сервисом.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C", label: "Я совершил покупку за реальные деньги. Платеж прошел, но я не вижу товар в игре? Что делать? | База знаний Standoff 2" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Я уже оплатил заказ. С какого момента отсчитывать минуту?", answer: "Посмотрите, во сколько StarsPaymee подтвердил получение оплаты. Если подтверждение пришло в 18:30:20, минута пройдёт в 18:31:20." },
  { question: "Есть ли гарантия, что Gold в Standoff 2 придёт ровно за 60 секунд?", answer: "Нет. Одна минута — ориентировочный срок доставки в StarsPaymee. Служба поддержки Standoff 2 также предупреждает, что иногда покупки задерживаются." },
  { question: "Деньги с карты списались, но бот не подтвердил оплату. Что делать?", answer: "Сохраните банковский чек и проверьте сведения о заказе в Telegram. Если подтверждения нет, сообщите номер заказа в @StarsPaymeeSupport и не оплачивайте заказ повторно." },
  { question: "Нужно ли оставаться в игре во время автодоната?", answer: "Gold отправляется по ID игрока. Подтверждённого требования держать Standoff 2 открытой до завершения доставки нет." },
  { question: "Обязательно ли перезапускать Standoff 2, чтобы увидеть пополнение?", answer: "Сначала посмотрите на текущий баланс. Если количество Gold не изменилось, можно попробовать перезапустить игру и проверить ещё раз. Это необязательный шаг." },
  { question: "Заказ выполнен, а баланс не изменился. В чём причина?", answer: "Для начала сравните ID получателя в заказе с ID своего игрового аккаунта. Если они совпадают, а пополнения нет, выяснить причину поможет проверка заказа в службе поддержки." },
  { question: "Можно ли заплатить ещё раз, если минута уже прошла?", answer: "Сначала выясните, что произошло с первым заказом. Истечение ориентировочного срока доставки не означает отмену предыдущего платежа." },
  { question: "Для получения Gold достаточно моего имени пользователя в Telegram?", answer: "Для пополнения Standoff 2 нужен ID игрока. По имени пользователя в Telegram определить игровой аккаунт получателя нельзя. Пароль и код из СМС для заказа не требуются." },
  { question: "Поможет ли «Восстановить покупки», если я купил Gold через бот?", answer: "Такая рекомендация есть в справочном центре игры. Для заказов через боты её эффективность не подтверждена, поэтому попросите поддержку StarsPaymee проверить вашу покупку." },
  { question: "Достаточно ли отправить чек в поддержку, если Gold не пришёл?", answer: "Вместе с чеком подготовьте номер заказа, ID игрока и сведения о выбранном пакете. Если знаете время подтверждения оплаты, тоже укажите его в сообщении." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>For an automatic Standoff 2 Gold top-up, start counting from the moment StarsPaymee confirms your payment. Gold usually reaches your in-game balance within about 1 minute. If your bank sent a charge notification earlier, use the payment confirmation time shown in the bot to estimate delivery.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#standoff-2-avtomatik-donat-uchun", label: "When does the 1-minute delivery time start?" },
          { href: "#tolov-tasdigidan-balans-yangilanishigacha-nima", label: "What happens between payment confirmation and the balance update?" },
          { href: "#soat-18-30-da-tolasam", label: "If I pay at 18:30, when should my Gold arrive?" },
          { href: "#avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish", label: "How do I place an automatic Standoff 2 Gold order?" },
          { href: "#kartadan-pul-yechildi-lekin-tasdiq", label: "My card was charged, but I can’t see a payment confirmation" },
          { href: "#bir-daqiqa-otdi-gold-korinmasa", label: "What should I do if my Gold hasn’t arrived after 1 minute?" },
          { href: "#xaridlarni-tiklash-tugmasi-bot-orqali", label: "Does “Restore Purchases” work for Gold bought through a bot?" },
          { href: "#gold-kechiksa-yordam-xizmatiga-qanday", label: "How do I contact support about delayed Gold?" },
        ]}
      />
      <h2 id="standoff-2-avtomatik-donat-uchun">When does the 1-minute delivery time start?</h2>
      <p>You’ve completed the payment in your banking app. The money has left your card. You return to Telegram, but your order still doesn’t show a payment confirmation. At this point, it’s too early to calculate how long Gold delivery has taken.</p>
      <p>Your bank notification tells you when the transaction went through on your card. The StarsPaymee confirmation tells you when the service received payment for your order. There may be a delay between these events.</p>
      <p><b>StarsPaymee usually delivers Standoff 2 Gold automatically about 1 minute after confirming payment.</b></p>
      <p>Service information was checked on December 22, 2026.</p>
      <p>The <a href={"https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold"} target="_blank" rel="noopener noreferrer">Standoff 2 Help Center</a> says that purchases usually arrive instantly, although some may take longer. The entire process is automatic, and the developers have no control over it.</p>
      <p>The game’s Help Center doesn’t specify a universal 1-minute delivery time. The estimate applies to typical StarsPaymee orders. Some orders may take longer to arrive.</p>
      <h2 id="tolov-tasdigidan-balans-yangilanishigacha-nima">What happens between payment confirmation and the balance update?</h2>
      <p>When tracking a Gold order, it helps to distinguish between three stages. Each gives you different information about your purchase.</p>
      <CompareTable
        headers={["Stage", "What happens?", "What should you check?"]}
        rows={[
          ["Payment confirmation", "The service confirms payment for your order", "The time you received confirmation"],
          ["Order fulfillment", "Gold is automatically sent to the specified player ID", "The order details and recipient’s player ID"],
          ["Balance update", "You see your updated Gold balance in the game", "Your balance before and after the purchase"],
        ]}
      />
      <p>There’s no requirement for Gold to appear in your balance the instant you receive payment confirmation. Some time may also pass between order completion and the moment you check your balance.</p>
      <p>Suppose you switch to another app after paying. When you return to Standoff 2, the Gold is already there. You know when you first saw the updated balance, but that observation alone can’t tell you the exact second the Gold arrived.</p>
      <p>There are no confirmed time limits for each individual stage. Dividing the estimated minute equally between the three stages wouldn’t give you a reliable delivery schedule.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="soat-18-30-da-tolasam">If I pay at 18:30, when should my Gold arrive?</h2>
      <p>Imagine a player completes a Gold payment at 18:30. The service confirms it shortly afterward. Once the order is complete, the player returns to Standoff 2 to check their balance.</p>
      <p><b>All times in this example are hypothetical.</b> They illustrate how to calculate the wait. They weren’t recorded during a real purchase.</p>
      <CompareTable
        headers={["Time", "Event", "Time since payment confirmation"]}
        rows={[
          ["18:30:00", "The player completes the payment", "Awaiting confirmation"],
          ["18:30:20", "The service confirms payment", "Timing starts"],
          ["18:31:05", "The order is completed", "45 seconds"],
          ["18:31:20", "The player sees the Gold in their balance", "60 seconds"],
        ]}
      />
      <p>Counting from the bank transaction at 18:30:00 to the balance check at 18:31:20 gives you 80 seconds. That’s 1 minute and 20 seconds.</p>
      <p>Counting from the StarsPaymee payment confirmation at 18:30:20 to the same balance check at 18:31:20 gives you exactly 1 minute.</p>
      <p>The difference comes from the first 20 seconds. During that period, the player had finished paying, but the service hadn’t yet confirmed the payment.</p>
      <h3>How can I tell when a full minute has passed?</h3>
      <p>In this example, the clock reaches 18:31:00 exactly 1 minute after the bank transaction. At that point, only 40 seconds have passed since the service confirmed payment.</p>
      <p>To estimate when to check your own balance, add 1 minute to your confirmation time. For example, if you receive confirmation at 19:45:35, a full minute will have passed at 19:46:35.</p>
      <p>If your order details show only hours and minutes, you won’t be able to calculate the wait down to the second. Simply record the time displayed.</p>
      <h3>Why might the order completion time differ from when I see the Gold?</h3>
      <p>In the table, the order was completed at 18:31:05. The player checked their balance at 18:31:20. There’s a 15-second gap between those events.</p>
      <p>If the player wasn’t watching their balance during that interval, they can’t know exactly when the Gold appeared. Counting all 15 seconds as additional delivery time would overstate what the example tells us.</p>
      <h2 id="avtomatik-gold-buyurtmasini-qanday-rasmiylashtirish">How do I place an automatic Standoff 2 Gold order?</h2>
      <p>To buy Standoff 2 Gold through StarsPaymee, <b>all you need is the player ID</b>. The ID entered in the order determines which account receives the Gold.</p>
      <p>If this is your first purchase, write down your current Gold balance before paying. That makes it easier to check whether you received the full package.</p>
      <Steps>
        <Step title={"Copy your player ID"}>Open the Standoff 2 account that should receive the Gold. If you have multiple accounts, check which one you’re using.</Step>
        <Step title={"Open the ordering bot"}>Go to the Standoff 2 Gold section in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</Step>
        <Step title={"Check the recipient"}>Compare every digit of the ID in your order with the player ID displayed in the game.</Step>
        <Step title={"Choose a Gold package"}>Select the amount you need. The bot displays the price in Uzbek soums.</Step>
        <Step title={"Complete the payment"}>Review the player ID, Gold amount and final total once more. Save your payment receipt.</Step>
        <Step title={"Record the confirmation time"}>Note when the service confirms payment for your order. Use that time to calculate the estimated wait.</Step>
      </Steps>
      <p>The <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold pricing guide</Link> explains how to compare packages. If you’ve never placed an order before, the <Link href="/blog/standoff-2-gold-sotib-olish">guide to buying Standoff 2 Gold</Link> walks you through your first purchase.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Gold packages and prices in Uzbek soums</a></p>
      <Notice label={"Important"}>Gold delivery doesn’t require anyone to sign in to your game account. Never share your password, SMS verification code, two-factor authentication code or Google, Apple or Facebook login details.</Notice>
      <h2 id="kartadan-pul-yechildi-lekin-tasdiq">My card was charged, but I can’t see a payment confirmation</h2>
      <p>Save your bank receipt first. Then return to your order details in Telegram. Identifying the current stage of your order will help you decide what to do next.</p>
      <CompareTable
        headers={["What you see", "How to calculate the wait", "Next step"]}
        rows={[
          ["Your card was charged, but there’s no confirmation", "The delivery start time is unknown", "Save the receipt and check your order status"],
          ["Payment is confirmed, but Gold hasn’t appeared", "Count from the confirmation time", "Check your player ID and Gold balance"],
          ["The order is complete, but your balance hasn’t changed", "Record the confirmation and completion times separately", "Open the intended account and check its balance again"],
          ["Gold appears in your balance", "Check how much Gold you received", "Add the package amount to your previous balance and compare"],
        ]}
      />
      <p>If your bank receipt shows a successful transaction but you can’t find the payment confirmation in the bot, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number. Include the transaction time shown on your receipt.</p>
      <p><b>Don’t send another payment until you’ve established what happened to your first order.</b> A minute passing doesn’t mean the order was canceled.</p>
      <p>When sharing payment information, follow these <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">online card payment safety tips</Link>. Keep any verification codes sent by your bank out of your support message.</p>
      <h2 id="bir-daqiqa-otdi-gold-korinmasa">What should I do if my Gold hasn’t arrived after 1 minute?</h2>
      <p>If more than a minute has passed since payment confirmation, compare your order details with your in-game balance. Work through these checks in order.</p>
      <Steps>
        <Step title={"Check the confirmation time"}>Make sure you didn’t start counting when your bank sent the charge notification.</Step>
        <Step title={"Compare the player IDs"}>The ID on your order should match the ID of the Standoff 2 account you currently have open.</Step>
        <Step title={"Calculate your expected balance"}>Add the amount in your chosen Gold package to your balance before the purchase.</Step>
        <Step title={"Try reopening the game"}>Close Standoff 2, launch it again and check your balance. This is an optional troubleshooting step. There’s no confirmed requirement to restart the game.</Step>
        <Step title={"Contact support"}>If your Gold is still missing, send your order number and payment details to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</Step>
      </Steps>
      <h3>How do I check whether I received the full amount?</h3>
      <p>Suppose you had 75 G before making your purchase. For this example, imagine you ordered another 250 G. You can calculate your expected balance by adding the two amounts together.</p>
      <p><b>75 G + 250 G = 325 G.</b></p>
      <CompareTable
        headers={["Balance calculation", "Example amount"]}
        rows={[
          ["Balance before purchase", "75 G"],
          ["Gold ordered", "250 G"],
          ["Expected balance", "325 G"],
        ]}
      />
      <p>This example assumes you didn’t spend or receive any other Gold between placing the order and checking your balance. If you spent 25 G in the meantime, your expected balance would be 300 G.</p>
      <p>If you can’t remember your original balance, tell support how much Gold you currently see and which package you purchased. There’s no need to guess your previous balance.</p>
      <h2 id="xaridlarni-tiklash-tugmasi-bot-orqali">Does “Restore Purchases” work for Gold bought through a bot?</h2>
      <p>The Standoff 2 Help Center offers advice for players whose payment went through successfully but whose purchased items haven’t appeared in the game.</p>
      <p>The <a href={"https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C"} target="_blank" rel="noopener noreferrer">Russian-language Standoff 2 support guide</a> suggests trying the “Restore Purchases” button in the game settings.</p>
      <p><b>It’s unclear whether this advice also applies to orders placed through third-party bots.</b> There’s no confirmation that the button can recover Gold purchased through StarsPaymee.</p>
      <p>If you paid through the bot, ask the service’s support team to check your existing order. If you’ve already tried restoring purchases, mention what happened in your message.</p>
      <h2 id="gold-kechiksa-yordam-xizmatiga-qanday">How do I contact support about delayed Gold?</h2>
      <p>Explain when you paid, when the service confirmed your payment and what you currently see in the game. These details help support identify which stage of the order needs investigation.</p>
      <p>Have the following information ready.</p>
      <ul>
        <li>Your order number.</li>
        <li>The player ID entered in the order.</li>
        <li>The amount of Gold you selected.</li>
        <li>The transaction time shown on your bank receipt.</li>
        <li>The payment confirmation time, if available.</li>
        <li>The result of your latest balance check.</li>
      </ul>
      <p>Using the hypothetical times from the earlier example, you could send a message like this.</p>
      <Notice label={"Important"}>I paid for Standoff 2 Gold at 18:30. My payment was confirmed at 18:30:20. The order shows as complete, but my in-game balance hasn’t changed. I’ve checked the player ID and tried reopening the game. I’m sending my order number and receipt. Could you check the status of my order?</Notice>
      <p>If you’ve only received a bank notification, simply write, “My card was charged, but I can’t find a payment confirmation for my order.” You don’t need to estimate the confirmation time.</p>
      <p>If you’re still planning your purchase, you can <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">view Gold packages and prices in Uzbek soums</a> in the bot. If you’ve already paid, check your existing order first. StarsPaymee’s estimated 1-minute delivery time starts when the service confirms your payment.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://help.standoff2.com/en/articles/5324172-i-made-a-purchase-but-there-are-no-new-in-game-items-or-gold", label: "I made a purchase, but there are no new in-game items or Gold! | Standoff 2 Knowledge base" },
          { href: "https://help.standoff2.com/ru/articles/5324172-%D1%8F-%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B8%D0%BB-%D0%BF%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D1%83-%D0%B7%D0%B0-%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8-%D0%BF%D0%BB%D0%B0%D1%82%D0%B5%D0%B6-%D0%BF%D1%80%D0%BE%D1%88%D0%B5%D0%BB-%D0%BD%D0%BE-%D1%8F-%D0%BD%D0%B5-%D0%B2%D0%B8%D0%B6%D1%83-%D1%82%D0%BE%D0%B2%D0%B0%D1%80-%D0%B2-%D0%B8%D0%B3%D1%80%D0%B5-%D1%87%D1%82%D0%BE-%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C", label: "Я совершил покупку за реальные деньги. Платеж прошел, но я не вижу товар в игре? Что делать? | База знаний Standoff 2" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I’ve finished paying. When do I start counting the minute?", answer: "Use the time StarsPaymee confirms payment for your order. If confirmation arrives at 18:30:20, a full minute will have passed at 18:31:20." },
  { question: "Is Standoff 2 Gold guaranteed to arrive in exactly 60 seconds?", answer: "No. One minute is the usual delivery estimate for StarsPaymee orders. The Standoff 2 Help Center also acknowledges that purchases can sometimes take longer." },
  { question: "My card was charged, but the bot hasn’t confirmed payment. What should I do?", answer: "Keep your bank receipt and review the order in Telegram. If you still can’t find confirmation, send your order number to @StarsPaymeeSupport and avoid making a second payment." },
  { question: "Do I need to stay in the game during an automatic Gold top-up?", answer: "The service delivers Gold using your player ID. There’s no confirmed requirement to keep Standoff 2 open while the order is being processed." },
  { question: "Do I have to restart Standoff 2 to see my new Gold balance?", answer: "Check your current balance first. If it hasn’t changed, you can try relaunching the game. Restarting is optional." },
  { question: "Why does my order show as complete when my Gold balance hasn’t changed?", answer: "First, check that the player ID on the order matches the account you’re viewing. If the IDs match and the Gold is still missing, ask support to investigate the order and determine the cause." },
  { question: "Can I pay again if my Gold hasn’t arrived after a minute?", answer: "Check the status of your original order before paying again. Exceeding the estimated delivery time doesn’t establish that your first payment was canceled." },
  { question: "Can I receive Standoff 2 Gold using just my Telegram username?", answer: "You need your in-game player ID to identify the Standoff 2 account that should receive the Gold. A Telegram username alone won’t work. You won’t be asked for your password or an SMS code." },
  { question: "Will “Restore Purchases” recover Gold I bought through the bot?", answer: "The game’s Help Center recommends trying this feature for missing purchases. Its effectiveness for bot orders hasn’t been confirmed, so ask StarsPaymee support to check your purchase." },
  { question: "Is a payment receipt enough to report missing Gold?", answer: "Include your order number, player ID and chosen Gold package alongside the receipt. If you know when the service confirmed payment, include that time as well." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 287,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  keywords: ["standoff 2 avtomatik donat","1 daqiqada gold","standoff 2 gold qancha vaqtda tushadi","standoff 2 gold to‘lov tasdig‘i","standoff 2 gold kelmadi","standoff 2 tez gold olish","standoff 2 avtomatik gold uzb","автоматический донат стандофф 2","голда за 1 минуту стандофф 2","через сколько приходит голда в стандофф 2","стендофф 2 оплата прошла голда не пришла","стендофф 2 время зачисления голды"],
  howToSteps: [
    { name: "O‘yinchi ID’sini ko‘chirib oling", text: "Standoff 2’da Gold kerak bo‘lgan akkauntni oching. Bir nechta akkauntingiz bo‘lsa, qaysi biriga kirganingizni tekshiring." },
    { name: "Buyurtma botini oching", text: "@StarsPaymee_bot orqali Standoff 2 Gold bo‘limiga o‘ting." },
    { name: "Oluvchini tekshiring", text: "buyurtmaga kiritgan ID’ni o‘yindagi raqam bilan boshidan oxirigacha solishtiring." },
    { name: "Gold paketini tanlang", text: "kerakli miqdorni belgilang. So‘mdagi narx botda ko‘rsatiladi." },
    { name: "To‘lovni yakunlang", text: "o‘yinchi ID’si, paket miqdori va yakuniy summani yana bir marta tekshiring. To‘lov chekini saqlang." },
    { name: "Tasdiq vaqtini qayd eting", text: "xizmat buyurtmangiz uchun to‘lovni tasdiqlagan vaqtni yozib oling. Yetkazish muddatini shu paytdan hisoblang." },
  ],
  locales: {
    uz: {
      title: "Standoff 2 avtomatik donat — 1 daqiqa qachondan sanaladi?",
      excerpt: "StarsPaymee’da Gold odatda to‘lov tasdiqlanganidan keyin taxminan 1 daqiqada tushadi. Vaqtni hisoblash misoli, balansni tekshirish tartibi va Gold kechiksa bajariladigan qadamlar.",
      metaTitle: "Standoff 2 avtomatik donat — 1 daqiqa qachondan sanaladi?",
      metaDescription: "StarsPaymee’da Gold odatda to‘lov tasdiqlanganidan keyin taxminan 1 daqiqada tushadi. Vaqtni hisoblash misoli, balansni tekshirish tartibi va Gold kechiksa…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Автодонат в Standoff 2 — с какого момента считать минуту?",
      excerpt: "В StarsPaymee Gold обычно поступает на баланс Standoff 2 примерно через минуту после подтверждения оплаты. На примере разберём, как отсчитать эту минуту и что проверить при задержке.",
      metaTitle: "Автодонат в Standoff 2 — с какого момента считать минуту?",
      metaDescription: "В StarsPaymee Gold обычно поступает на баланс Standoff 2 примерно через минуту после подтверждения оплаты.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "When does the 1-minute wait for Standoff 2 Gold start?",
      excerpt: "StarsPaymee usually delivers Standoff 2 Gold about 1 minute after payment confirmation. Learn how to calculate the wait, check your balance and report missing Gold.",
      metaTitle: "When does the 1-minute wait for Standoff 2 Gold start?",
      metaDescription: "StarsPaymee usually delivers Standoff 2 Gold about 1 minute after payment confirmation. Learn how to calculate the wait, check your balance and report missing…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
