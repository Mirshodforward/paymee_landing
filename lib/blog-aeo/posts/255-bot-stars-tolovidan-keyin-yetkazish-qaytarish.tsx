import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import { STARS_PER_UNIT_GATEWAY_UZS, STARS_PER_UNIT_UZS } from "@/lib/products";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "bot-stars-tolovidan-keyin-yetkazish-qaytarish";

/**
 * Botda Stars to‘lovidan keyin nima qilinadi: yetkazish, takror va qaytarish
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Botida Stars bilan sotuvni ulagan dasturchi yoki bot egasi to'lovdan keyingi ishni bilmoqchi: «successful_payment qanday ishlanadi», «refundStarPayment», «to'lov ikki marta keldi» kabi so'rovlar bilan raqamli mahsulotni ishonchli yetkazish, takroriy ishlovni oldini olish va Stars'ni qaytarish yo'lini qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://core.telegram.org/bots/payments-stars
 *   https://core.telegram.org/bots/api
 *   https://telegram.org/tos/bot-developers
 *
 * Narxlar konstantalardan: lib/products.ts (qo'lda raqam yozilmagan).
 */

type Locale = "uz" | "ru" | "en";
const fmt = (n: number, locale: Locale) =>
  locale === "en" ? n.toLocaleString("en-US") : n.toLocaleString("ru-RU").replace(/\u202f/g, "\u00a0");
const som = (n: number, locale: Locale) => `${fmt(n, locale)} ${{ uz: "so‘m", ru: "сум", en: "som" }[locale]}`;

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Bot egasi uchun to‘lov successful_payment yangilanishi kelgandagina amalga oshgan hisoblanadi. Shu paytda yozuvni bazaga saqlang. Mahsulotni telegram_payment_charge_id bo‘yicha faqat bir marta yetkazing. Yetkazib bo‘lmasa, Stars’ni refundStarPayment bilan qaytaring. Bazani har kuni getStarTransactions bilan solishtirsangiz, yo‘qolgan va ortiqcha to‘lovlar o‘z vaqtida aniqlanadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#tolov-qaysi-nuqtada-boldi-deb", label: "To‘lov qaysi nuqtada «bo‘ldi» deb hisoblanadi?" },
          { href: "#successful-payment-kelganda-bazaga-nimani", label: "successful_payment kelganda bazaga nimani yozish kerak?" },
          { href: "#bitta-tolov-ikki-marta-kelsa", label: "Bitta to‘lov ikki marta kelsa, mahsulotni qanday ikki marta bermaslik kerak?" },
          { href: "#server-ochib-qolsa-yoqolgan-tolovlar", label: "Server o‘chib qolsa, yo‘qolgan to‘lovlar qanday tiklanadi?" },
          { href: "#raqamli-mahsulotni-qanday-yetkazgan-maqul", label: "Raqamli mahsulotni qanday yetkazgan ma’qul: fayl, kalit yoki havola?" },
          { href: "#yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi", label: "Yetkazish muvaffaqiyatsiz bo‘lsa: qayta urinishmi yoki qaytarishmi?" },
          { href: "#refundstarpayment-bilan-stars-qanday-qaytariladi", label: "refundStarPayment bilan Stars qanday qaytariladi?" },
          { href: "#qaytarish-siyosati-va-paysupport-matnida", label: "Qaytarish siyosati va /paysupport matnida nima bo‘lishi kerak?" },
          { href: "#har-kuni-getstartransactions-bilan-bazani", label: "Har kuni getStarTransactions bilan bazani qanday solishtirish mumkin?" },
          { href: "#obunada-tolovdan-keyingi-ish-nimasi", label: "Obunada to‘lovdan keyingi ish nimasi bilan farq qiladi?" },
        ]}
      />
      <h2 id="tolov-qaysi-nuqtada-boldi-deb">To‘lov qaysi nuqtada «bo‘ldi» deb hisoblanadi?</h2>
      <p>Invoys yaratish, narxni Stars’da belgilash va to‘lovni yoqish <Link href="/blog/telegram-botga-stars-tolovini-ulash">botga Stars to‘lovini ulash</Link> va <Link href="/blog/botga-tolov-api-ulash-qollanma">botga to‘lov API ulash</Link> maqolalarida yoritilgan. Bu yerda invoys yuborilgandan keyingi bosqichlar ko‘riladi.</p>
      <p>Oqim to‘rt bo‘g‘indan iborat: invoys → pre_checkout_query → answerPreCheckoutQuery → successful_payment. Foydalanuvchi to‘lov tugmasini bosganda bot pre_checkout_query oladi. <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">Bot API hujjatiga</a> ko‘ra, unga 10 soniya ichida javob berilishi kerak. Javob kechiksa, tranzaksiya bekor qilinadi.</p>
      <p>Shuning uchun bu bosqichda faqat tez tekshiruv qilinadi: payload ma’lum buyurtmaga tegishlimi, mahsulot hali bormi, narx o‘zgarmaganmi. Fayl tayyorlash, tashqi API’ga murojaat va og‘ir hisob-kitoblar keyinga qoldiriladi.</p>
      <p>Ko‘p uchraydigan xato — pre_checkout’ga «ok» deb javob berib, mahsulotni darhol yuborish. «Ok» javobi faqat «sotishga tayyorman» degani. <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Telegram Stars sahifasi</a> mahsulotni yetkazishdan oldin successful_payment yangilanishi kelganini tekshirishni talab qiladi.</p>
      <Steps>
        <Step title={"Invoys"}>payload’ga ichki buyurtma ID’si yoziladi, keyin buyurtma shu ID bo‘yicha topiladi.</Step>
        <Step title={"Pre-checkout"}>10 soniya ichida tez tekshiruv qilinadi va answerPreCheckoutQuery bilan javob beriladi.</Step>
        <Step title={"successful_payment"}>to‘lov yozuvi bazaga saqlanadi.</Step>
        <Step title={"Yetkazish"}>mahsulot yuboriladi yoki unga kirish ochiladi.</Step>
        <Step title={"Belgilash"}>buyurtma «yetkazildi» holatiga o‘tkaziladi.</Step>
      </Steps>
      <h2 id="successful-payment-kelganda-bazaga-nimani">successful_payment kelganda bazaga nimani yozish kerak?</h2>
      <p>Yangilanish ichida SuccessfulPayment obyekti keladi. Keyingi barcha ishlar shu yozuvga tayanadi: takrorni aniqlash, qaytarish va solishtirish.</p>
      <CompareTable
        headers={["Maydon", "Nima uchun kerak"]}
        rows={[
          ["telegram_payment_charge_id", "Telegram’dagi to‘lov identifikatori; keyinchalik qaytarish uchun kerak bo‘lishi mumkin"],
          ["invoice_payload", "Bot invoysga o‘zi qo‘shgan qiymat; buyurtmani topish uchun"],
          ["user_id", "To‘lagan foydalanuvchi (xabar kimdan kelgani bo‘yicha olinadi); refundStarPayment shu ID bilan chaqiriladi"],
          ["total_amount va currency", "To‘langan summa; e’lon qilingan narx bilan solishtirish uchun"],
          ["Mahsulot ID", "Aynan nima sotilganini bilish uchun"],
          ["To‘lov vaqti", "Kunlik solishtirish va o‘z qaytarish siyosatingizdagi muddat uchun"],
          ["Yetkazish holati", "kutilmoqda / yetkazildi / xato / qaytarildi"],
        ]}
      />
      <p>Obuna sotilsa, qo‘shimcha uchta maydon saqlanadi: is_recurring (to‘lov obunaning takroriy to‘lovi ekani), is_first_recurring (obunaning birinchi to‘lovi ekani) va subscription_expiration_date (obuna tugash sanasi, Unix vaqtida).</p>
      <Notice label={"Muhim"}>Yozuvni mahsulotni yuborishdan <b>oldin</b> saqlang. Yetkazish o‘rtasida server o‘chib qolsa, bazada «to‘langan, lekin yetkazilmagan» buyurtma qoladi va uni keyin topish mumkin. Tartib teskari bo‘lsa, to‘lovdan iz ham qolmasligi mumkin.</Notice>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="bitta-tolov-ikki-marta-kelsa">Bitta to‘lov ikki marta kelsa, mahsulotni qanday ikki marta bermaslik kerak?</h2>
      <p>Takror quyidagicha paydo bo‘ladi. Webhook so‘rovi muvaffaqiyatsiz tugasa (server javob bermasa yoki xato qaytarsa), Telegram uni qayta yuboradi va bir necha urinishdan keyin to‘xtaydi. Urinishlar soni va ular orasidagi vaqt rasmiy manbada aniq ko‘rsatilmagan. Webhook sozlash haqida batafsil: <Link href="/blog/telegram-stars-api-webhook-integratsiya">Stars API va webhook integratsiyasi</Link>.</p>
      <p>Rasmiy hujjatda charge ID bo‘yicha takrorni ushlash haqida to‘g‘ridan-to‘g‘ri qoida yo‘q. Quyidagi tartib — amaliy tavsiya. telegram_payment_charge_id ustuniga noyoblik (unique) cheklovi qo‘yiladi: shu ID bilan yozuv bo‘lsa, ikkinchisi yaratilmaydi.</p>
      <Steps>
        <Step title={"Charge ID’ni oling"}>successful_payment ichidagi telegram_payment_charge_id.</Step>
        <Step title={"Bazadan qidiring"}>yozuv bor va holati «yetkazildi» bo‘lsa, webhook’ga muvaffaqiyatli javob qaytarib, ishni tugating.</Step>
        <Step title={"Yozuv bo‘lmasa, uni yarating"}>bitta tranzaksiya ichida, «kutilmoqda» holati bilan.</Step>
        <Step title={"Mahsulotni yetkazing"}>fayl, kalit yoki kirish huquqini bering.</Step>
        <Step title={"Holatni yangilang"}>natijaga qarab «yetkazildi» yoki «xato».</Step>
      </Steps>
      <p>Yozuv bor-u, holati «kutilmoqda» bo‘lsa, yangi yetkazish boshlanmaydi: uni birinchi ishlov yoki tiklash jarayoni yakunlaydi. Webhook’ga tez javob qaytarib, og‘ir ishni navbatga (queue) o‘tkazsangiz, qayta yuborishlar kamayadi.</p>
      <p>Bir to‘lov ikki marta kelishi bilan ikki marta to‘lashni adashtirmang. Foydalanuvchi ikki marta to‘lasa, bu ikkita alohida to‘lov va har birining o‘z charge ID’si bo‘ladi. Ikkinchisi qaytariladi yoki foydalanuvchi bilan kelishib, keyingi buyurtmaga hisoblanadi. Oldini olishning bir yo‘li: payload’dagi buyurtma allaqachon to‘langan bo‘lsa, pre_checkout bosqichida rad javobini qaytaring.</p>
      <h2 id="server-ochib-qolsa-yoqolgan-tolovlar">Server o‘chib qolsa, yo‘qolgan to‘lovlar qanday tiklanadi?</h2>
      <ul>
        <li><b>24 soat chegarasi.</b> Yangilanishlar Telegram serverida 24 soatdan ortiq saqlanmaydi. Server bundan uzoqroq o‘chiq tursa, ba’zi successful_payment’lar botga umuman yetib kelmasligi mumkin.</li>
        <li><b>Offset tartibi.</b> getUpdates ishlatilsa, yangilanish update_id’dan katta offset bilan chaqiruv bo‘lishi bilan tasdiqlangan hisoblanadi. Offset’ni yozuv bazaga tushgandan keyingina suring, aks holda to‘lov tasdiqlanib, izsiz yo‘qoladi.</li>
        <li><b>Uzilgan ketma-ketlik.</b> Bir hafta davomida yangilanish bo‘lmasa, keyingi update_id ketma-ket emas, tasodifiy tanlanadi. Buni yo‘qolgan to‘lov deb hisoblamang.</li>
        <li><b>Ishga tushgandan keyin.</b> Navbatda qolgan yangilanishlarni ishlang, so‘ng oxirgi tranzaksiyalarni getStarTransactions bilan bazaga solishtiring (pastdagi bo‘limga qarang).</li>
        <li><b>Osilib qolgan buyurtmalar.</b> «Kutilmoqda» va «xato» holatidagi yozuvlarni qayta ko‘rib chiqing: yo yetkazing, yo qaytaring.</li>
      </ul>
      <h2 id="raqamli-mahsulotni-qanday-yetkazgan-maqul">Raqamli mahsulotni qanday yetkazgan ma’qul: fayl, kalit yoki havola?</h2>
      <p><a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">Bot Developer Terms</a> bo‘yicha mahsulotni e’lon qilinganidek yetkazish dasturchining burchi. Yetkazish usuli bo‘yicha rasmiy ko‘rsatma yo‘q, quyidagi jadval — muallif tavsiyasi.</p>
      <CompareTable
        headers={["Usul", "Qachon mos", "Nimaga e’tibor berish kerak"]}
        rows={[
          ["Faylni chatga yuborish", "Kitob, shablon, kichik arxiv", "Yuborilgan fayl ID’sini saqlang, qayta yuborish oson bo‘ladi"],
          ["Kalit yoki kod", "Litsenziya, promokod", "Bitta kalit faqat bitta charge ID’ga bog‘lanadi"],
          ["Muddatli havola", "Katta fayl, tashqi kurs", "Havolaning amal qilish muddati va ochilishlar soni cheklanadi"],
          ["Botdagi kirish huquqi", "Xizmat, limitlar, AI so‘rovlari", "Rol yoki limit charge ID bilan birga yoziladi"],
        ]}
      />
      <p>Kalitlar bilan ishlaganda pre_checkout bosqichida zaxirani tekshiring va kalitni qisqa muddatga band qiling. successful_payment kelsa, kalit sotilgan hisoblanadi, kelmasa — band bekor qilinadi. Shunda oxirgi kalit ikki xaridorga tushib qolmaydi.</p>
      <p>Qayta yetkazish uchun alohida buyruq qo‘shing, masalan /mypurchases. Unda foydalanuvchi o‘z xaridlarini ko‘radi va mahsulotni qayta to‘lamasdan yana oladi. «Fayl o‘chib ketdi» yoki «telefon almashdi» kabi murojaatlar shu bilan support’ga yetmasdan hal bo‘ladi.</p>
      <h2 id="yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi">Yetkazish muvaffaqiyatsiz bo‘lsa: qayta urinishmi yoki qaytarishmi?</h2>
      <p>Yetkazish turli sabablarga ko‘ra uzilishi mumkin: kalitlar tugaydi, tashqi servis javob bermaydi, fayl hajmi limitdan oshadi. Muallif tavsiya qiladigan tartib:</p>
      <Steps>
        <Step title={"Xatoni yozing"}>holat «xato», sababi va vaqti bilan.</Step>
        <Step title={"Qayta urining"}>bir necha marta, har safar oraliqni uzaytirib.</Step>
        <Step title={"Foydalanuvchini ogohlantiring"}>masalan, «Buyurtma №… tayyorlanmoqda» degan xabar yuboring.</Step>
        <Step title={"Pulni qaytaring"}>o‘zingiz belgilagan vaqtda yetkazilmasa, refundStarPayment bilan.</Step>
        <Step title={"Buyurtmani yoping"}>«qaytarildi» deb belgilang va foydalanuvchiga xabar bering.</Step>
      </Steps>
      <p>Foydalanuvchi botni bloklagan bo‘lsa, xabar unga yetmaydi. Bu yetkazishning iloji yo‘q degani emas: mahsulot bazada tayyor turadi, foydalanuvchi qaytib kelganda /mypurchases orqali oladi.</p>
      <p>Telegram Stars sahifasiga ko‘ra, asosli nizolarni hal qilish to‘liq dasturchi zimmasida. Bot Developer Terms ham Telegram bunday nizolarda vositachi bo‘lishga majbur emasligini aytadi. Telegram muammoni o‘zi hal qiladi deb kutmang.</p>
      <h2 id="refundstarpayment-bilan-stars-qanday-qaytariladi">refundStarPayment bilan Stars qanday qaytariladi?</h2>
      <p>Raqamli mahsulot uchun to‘lov refundStarPayment metodi bilan qaytariladi. Bot yoki mini ilovadagi xaridni o‘zingiz, mustaqil qaytarasiz. Metod user_id (to‘lovi qaytariladigan foydalanuvchi) va telegram_payment_charge_id bilan chaqiriladi, shuning uchun ikkalasi ham bazada bo‘lishi shart. Bot Developer Terms’ga ko‘ra, bu yo‘l bilan Stars xaridorga to‘liq va jarimasiz qaytariladi.</p>
      <Steps>
        <Step title={"Buyurtmani toping"}>buyurtma ID yoki charge ID bo‘yicha.</Step>
        <Step title={"Holatini tekshiring"}>buyurtma allaqachon «qaytarildi» bo‘lsa, metod qayta chaqirilmaydi.</Step>
        <Step title={"refundStarPayment’ni chaqiring"}>user_id va telegram_payment_charge_id bilan.</Step>
        <Step title={"Natijani yozing"}>javob, vaqt va sababni saqlang.</Step>
        <Step title={"Kirishni yoping"}>kalitni bekor qiling, havolani o‘chiring, rolni olib tashlang.</Step>
      </Steps>
      <p>Rasmiy manbada qaytarish uchun muddat cheklovi topilmadi, bu maqolada u tasdiqlanmagan. Metod qaytaradigan javob turini ham <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">Bot API hujjatidan</a> tekshiring.</p>
      <p>Foydalanuvchi o‘zi pul qaytarishni so‘rashi — boshqa mavzu. U haqida: <Link href="/blog/telegram-stars-qaytarib-olish">Telegram Stars’ni qaytarib olish</Link>.</p>
      <h2 id="qaytarish-siyosati-va-paysupport-matnida">Qaytarish siyosati va /paysupport matnida nima bo‘lishi kerak?</h2>
      <ul>
        <li><b>Buyruqlar.</b> Bot /paysupport buyrug‘iga javob berishi va to‘lov muammolari bo‘yicha murojaatlarni ko‘rib chiqishi shart. Shartlarni ochish (masalan, /terms) va umumiy yordam (masalan, /support) uchun ham oson yo‘l qo‘yib qo‘ygan ma’qul.</li>
        <li><b>Siyosat mazmuni.</b> Bunga rasmiy talab topilmadi, quyidagisi muallifning ro‘yxati. Qachon qaytariladi: mahsulot yetkazilmagan yoki noto‘g‘ri mahsulot berilgan. Qachon qaytarilmaydi: kalit faollashtirilgan yoki fayl yuklab olingan. Murojaat muddati, murojaatga qo‘shiladigan ma’lumot (buyurtma ID) va javob berish vaqti ham ko‘rsatiladi.</li>
        <li><b>Suiiste’molni cheklash.</b> Bunga ham rasmiy texnik qoida yo‘q, bu — amaliy tavsiya. Har bir user_id bo‘yicha qaytarishlar sonini hisoblang. Qaytarishdan oldin kalit ishlatilganini tekshiring. Pul qaytgandan keyin kirishni darhol yoping.</li>
        <li><b>Nizolar oqibati.</b> Nizo xaridorga pul qaytarilishi bilan tugasa, javobgarlik sotuvchida qoladi. Hal qilinmagan asosli nizolar bot va akkauntga cheklov yoki jarima qo‘llanishiga olib kelishi mumkin. Telegram balansdagi Stars’ni vaqtincha ushlab turish yoki butunlay yechib olish huquqini ham saqlab qoladi.</li>
      </ul>
      <h2 id="har-kuni-getstartransactions-bilan-bazani">Har kuni getStarTransactions bilan bazani qanday solishtirish mumkin?</h2>
      <p>getStarTransactions ikki parametrni qabul qiladi: offset — javobda o‘tkazib yuboriladigan tranzaksiyalar soni, limit — 1 dan 100 gacha, standart qiymati 100. Tranzaksiyalar sahifalab o‘qiladi: offset har safar o‘qilgan tranzaksiyalar soniga oshiriladi.</p>
      <p>Har bir tranzaksiyada amount (o‘tkazilgan Stars soni) va date (yaratilgan sana, Unix vaqtida) bo‘ladi. Qaytarish tranzaksiyasining id’si asl tranzaksiya id’si bilan bir xil. Shu bo‘yicha qaytarishni sotuvga bog‘lash mumkin.</p>
      <Steps>
        <Step title={"Kunlik ro‘yxatni oling"}>sahifalab o‘qing va date bo‘yicha kerakli kunni ajrating.</Step>
        <Step title={"Har bir tranzaksiyani bazadan izlang"}>id, summa va sana bo‘yicha.</Step>
        <Step title={"Uch xil farqni ajrating"}>Telegram’da bor, bazada yo‘q; bazada «to‘langan», Telegram’da yo‘q; summa mos kelmaydi.</Step>
        <Step title={"Chora ko‘ring"}>mahsulotni yetkazing, pulni qaytaring yoki holatni qo‘lda tekshiring.</Step>
        <Step title={"Hisobotni saqlang"}>sana, farqlar soni va ko‘rilgan choralar bilan.</Step>
      </Steps>
      <p>Tranzaksiya id’si telegram_payment_charge_id bilan qanday bog‘lanishi, shuningdek source va receiver maydonlarining tuzilishi bu maqolada tasdiqlanmagan. Ularni Bot API hujjatidan tekshirib, keyin solishtirish qoidasini yozing.</p>
      <h2 id="obunada-tolovdan-keyingi-ish-nimasi">Obunada to‘lovdan keyingi ish nimasi bilan farq qiladi?</h2>
      <p>Obunada bitta xarid o‘rniga to‘lovlar zanjiri keladi. createInvoiceLink’dagi subscription_period ko‘rsatilsa, u hozircha har doim 2 592 000 (30 kun) bo‘lishi kerak. is_recurring to‘lov obunaning takroriy to‘lovi ekanini, is_first_recurring esa obunaning birinchi to‘lovi ekanini bildiradi. Kirish muddati subscription_expiration_date bo‘yicha uzaytiriladi.</p>
      <p>Har bir obuna to‘lovini alohida yozuv sifatida saqlab, charge ID bo‘yicha takrorni ushlash tartibini obunada ham qo‘llash tavsiya etiladi. Oylik to‘lovlarning charge ID’lari qanday tuzilishi rasmiy manbada alohida tushuntirilmagan, shuning uchun buni o‘z test to‘lovlaringizda tekshiring. Obunaning keyingi uzaytirilishini editUserStarSubscription’da is_canceled=True bilan bekor qilish mumkin. Tariflar va narx tanlash haqida: <Link href="/blog/bot-mini-ilova-stars-obuna-biznes-model">bot uchun Stars obuna</Link>.</p>
      <p>Raqamli mahsulot va xizmatlar uchun to‘lov faqat Telegram Stars’da qabul qilinadi, uchinchi tomon to‘lov provayderlari orqali emas. Bu qoida va uning bot bloklanishiga aloqasi haqida: <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">«faqat Stars» qoidasi</Link>.</p>
      <p>Botingiz foydalanuvchisida Stars bo‘lmasa, u ularni @StarsPaymee_bot orqali so‘mda, faqat @username’ini ko‘rsatib to‘ldira oladi. Narx to‘lov usuliga bog‘liq: UzCard/HUMO kartaga o‘tkazma yoki bot balansidan 1 ta Stars — {som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali — {som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}. Eng kam buyurtma — 50 Stars. Batafsil: <Link href="/stars">Stars sahifasi</Link>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/bots/payments-stars", label: "Telegram Stars (Bot Payments for Digital Goods and Services)" },
          { href: "https://core.telegram.org/bots/api", label: "Telegram Bot API" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Developer Terms, 6.2.1" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "pre_checkout_query’ga 10 soniyada javob bermasam nima bo‘ladi?", answer: "Tranzaksiya bekor qilinadi va to‘lov o‘tmaydi. Shuning uchun bu bosqichda faqat tez tekshiruv qiling, og‘ir ishlarni successful_payment kelgandan keyinga qoldiring." },
  { question: "successful_payment kelmasdan mahsulot yuborsam bo‘ladimi?", answer: "Tavsiya etilmaydi. Rasmiy hujjat yetkazishdan oldin aynan successful_payment kelganini tekshirishni talab qiladi, pre_checkout’ga «ok» javob berilganda esa to‘lov hali yakunlanmagan bo‘ladi." },
  { question: "telegram_payment_charge_id’ni qayerdan olaman va qancha saqlash kerak?", answer: "U successful_payment yangilanishidagi SuccessfulPayment obyektida keladi. Saqlash muddati rasmiy belgilanmagan, lekin qaytarishda kerak bo‘lishi mumkin, shuning uchun uni buyurtma bilan birga doimiy saqlagan ma’qul." },
  { question: "Webhook bir xil to‘lovni ikki marta yuborsa, nima qilaman?", answer: "Charge ID bo‘yicha bazani tekshiring: yozuv bor va mahsulot yetkazilgan bo‘lsa, muvaffaqiyatli javob qaytarib, ishni to‘xtating. Ustunga noyoblik cheklovi qo‘yilsa, ikkinchi yozuv umuman yaratilmaydi." },
  { question: "Foydalanuvchi ikki marta to‘lab qo‘ydi — ikkinchisini qanday qaytaraman?", answer: "Bu ikki alohida to‘lov. Ikkinchisini refundStarPayment bilan, foydalanuvchining user_id’si va o‘sha to‘lovning charge ID’si orqali qaytarasiz yoki uning roziligi bilan keyingi xaridga hisoblaysiz." },
  { question: "refundStarPayment’ni xariddan qancha vaqt o‘tgach chaqirsa bo‘ladi?", answer: "Rasmiy manbada muddat cheklovi topilmadi, shuning uchun bu yerda aniq muddat yozilmagan. Amalda qaror qabul qilingan zahoti qaytaring va metod javobini bazaga yozib qo‘ying." },
  { question: "Qaytarilgan Stars uchun Telegram jarima oladimi?", answer: "Bot Developer Terms’ga ko‘ra, Bot API metodi orqali Stars xaridorga to‘liq va jarimasiz qaytariladi. Xavf boshqa joyda: hal qilinmagan nizolar uchun cheklov qo‘yilishi va balansdagi Stars ushlab turilishi mumkin." },
  { question: "Botim /paysupport’ga javob bermasa nima bo‘ladi?", answer: "Bu dasturchilar shartlarini buzish hisoblanadi, chunki /paysupport’ga javob berish majburiy. Murojaatlar va asosli nizolar hal qilinmasa, bot va akkauntga cheklov yoki jarima qo‘llanishi mumkin." },
  { question: "getStarTransactions’da 100 tadan ko‘p tranzaksiyani qanday o‘qiyman?", answer: "Bitta so‘rovda limit ko‘pi bilan 100 bo‘ladi. offset’ni har safar o‘qilgan tranzaksiyalar soniga oshirib, keyingi sahifalarni kerakli davr tugaguncha so‘raysiz." },
  { question: "Foydalanuvchilarim Stars’ni so‘mda qayerdan to‘ldiradi?", answer: `@StarsPaymee_bot orqali, faqat @username’ini ko‘rsatib — parol yoki SMS kod so‘ralmaydi. 1 ta Stars narxi to‘lov usuliga bog‘liq: kartaga o‘tkazma yoki balansdan ${som(STARS_PER_UNIT_UZS, "uz")}, Click, Payme, Uzum yoki Paynet orqali ${som(STARS_PER_UNIT_GATEWAY_UZS, "uz")}, eng kam buyurtma — 50 Stars.` },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Для владельца бота оплата считается состоявшейся только после апдейта successful_payment. В этот момент сохраните запись в базу. Товар выдавайте по telegram_payment_charge_id и только один раз. Если выдать его не получается, верните Stars через refundStarPayment. Сверяйте базу с getStarTransactions каждый день: так вы вовремя заметите потерянные и лишние платежи.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#tolov-qaysi-nuqtada-boldi-deb", label: "В какой момент оплата считается «состоявшейся»?" },
          { href: "#successful-payment-kelganda-bazaga-nimani", label: "Что записать в базу при получении successful_payment?" },
          { href: "#bitta-tolov-ikki-marta-kelsa", label: "Как не выдать товар дважды, если один платёж пришёл два раза?" },
          { href: "#server-ochib-qolsa-yoqolgan-tolovlar", label: "Как восстановить потерянные платежи после падения сервера?" },
          { href: "#raqamli-mahsulotni-qanday-yetkazgan-maqul", label: "Как лучше выдавать цифровой товар: файл, ключ или ссылка?" },
          { href: "#yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi", label: "Выдача не удалась: повторять попытку или возвращать деньги?" },
          { href: "#refundstarpayment-bilan-stars-qanday-qaytariladi", label: "Как вернуть Stars через refundStarPayment?" },
          { href: "#qaytarish-siyosati-va-paysupport-matnida", label: "Что должно быть в политике возврата и ответе на /paysupport?" },
          { href: "#har-kuni-getstartransactions-bilan-bazani", label: "Как ежедневно сверять базу с getStarTransactions?" },
          { href: "#obunada-tolovdan-keyingi-ish-nimasi", label: "Чем отличается работа после оплаты в подписке?" },
        ]}
      />
      <h2 id="tolov-qaysi-nuqtada-boldi-deb">В какой момент оплата считается «состоявшейся»?</h2>
      <p>Как создать инвойс, указать цену в Stars и включить оплату, рассказано в статьях <Link href="/blog/telegram-botga-stars-tolovini-ulash">как подключить оплату Stars к боту</Link> и <Link href="/blog/botga-tolov-api-ulash-qollanma">как подключить к боту платёжный API</Link>. Здесь разберём, что происходит после отправки инвойса.</p>
      <p>Цепочка состоит из четырёх звеньев: инвойс → pre_checkout_query → answerPreCheckoutQuery → successful_payment. Когда пользователь нажимает кнопку оплаты, бот получает pre_checkout_query. По <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">документации Bot API</a> на него нужно ответить в течение 10 секунд. Если ответ опоздает, транзакция отменится.</p>
      <p>Поэтому на этом шаге делают только быстрые проверки: относится ли payload к известному заказу, есть ли ещё товар в наличии, не изменилась ли цена. Подготовку файлов, запросы к внешним API и тяжёлые вычисления оставьте на потом.</p>
      <p>Частая ошибка — ответить на pre_checkout «ok» и сразу отправить товар. Ответ «ok» значит только «я готов продать». <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Страница Telegram Stars</a> требует перед выдачей товара проверить, что пришёл апдейт successful_payment.</p>
      <Steps>
        <Step title={"Инвойс"}>в payload записывается внутренний ID заказа, по нему потом заказ и находят.</Step>
        <Step title={"Pre-checkout"}>за 10 секунд выполняется быстрая проверка, ответ отправляется через answerPreCheckoutQuery.</Step>
        <Step title={"successful_payment"}>запись о платеже сохраняется в базу.</Step>
        <Step title={"Выдача"}>товар отправляется пользователю, или ему открывается доступ.</Step>
        <Step title={"Отметка"}>заказ переводится в статус «выдан».</Step>
      </Steps>
      <h2 id="successful-payment-kelganda-bazaga-nimani">Что записать в базу при получении successful_payment?</h2>
      <p>Внутри апдейта приходит объект SuccessfulPayment. На эту запись опирается вся дальнейшая работа: поиск дублей, возвраты и сверка.</p>
      <CompareTable
        headers={["Поле", "Зачем нужно"]}
        rows={[
          ["telegram_payment_charge_id", "Идентификатор платежа в Telegram; может понадобиться для возврата"],
          ["invoice_payload", "Значение, которое бот сам добавил в инвойс; по нему находят заказ"],
          ["user_id", "Кто заплатил (берётся из отправителя сообщения); с этим ID вызывается refundStarPayment"],
          ["total_amount и currency", "Оплаченная сумма; для сверки с объявленной ценой"],
          ["ID товара", "Чтобы знать, что именно продано"],
          ["Время оплаты", "Для ежедневной сверки и сроков в вашей политике возврата"],
          ["Статус выдачи", "ожидает / выдан / ошибка / возвращён"],
        ]}
      />
      <p>Если вы продаёте подписку, сохраняйте ещё три поля: is_recurring (это повторный платёж по подписке), is_first_recurring (это первый платёж по подписке) и subscription_expiration_date (дата окончания подписки в Unix-времени).</p>
      <Notice label={"Важно"}>Запись сохраняйте <b>до</b> отправки товара. Если сервер упадёт во время выдачи, в базе останется заказ «оплачен, но не выдан», и его потом можно найти. Если порядок обратный, от платежа может не остаться и следа.</Notice>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="bitta-tolov-ikki-marta-kelsa">Как не выдать товар дважды, если один платёж пришёл два раза?</h2>
      <p>Дубль появляется так. Если запрос вебхука завершился неудачей (сервер не ответил или вернул ошибку), Telegram отправляет его повторно, а после нескольких попыток сдаётся. Сколько будет попыток и с каким интервалом, в официальных источниках точно не сказано. Как настроить вебхук, подробно описано в статье <Link href="/blog/telegram-stars-api-webhook-integratsiya">Stars API и интеграция через вебхук</Link>.</p>
      <p>В официальной документации нет прямого правила, как отсекать дубли по charge ID. Порядок ниже — практическая рекомендация. На столбец telegram_payment_charge_id ставится ограничение уникальности (unique): если запись с таким ID уже есть, вторая не создаётся.</p>
      <Steps>
        <Step title={"Возьмите charge ID"}>telegram_payment_charge_id из successful_payment.</Step>
        <Step title={"Поищите его в базе"}>если запись есть и в статусе «выдан», верните вебхуку успешный ответ и завершите обработку.</Step>
        <Step title={"Если записи нет, создайте её"}>в одной транзакции, со статусом «ожидает».</Step>
        <Step title={"Выдайте товар"}>файл, ключ или право доступа.</Step>
        <Step title={"Обновите статус"}>«выдан» или «ошибка», в зависимости от результата.</Step>
      </Steps>
      <p>Если запись есть, но в статусе «ожидает», новую выдачу не запускайте: её завершит первый обработчик или процедура восстановления. Отвечайте вебхуку быстро, а тяжёлую работу отправляйте в очередь (queue) — так повторных отправок станет меньше.</p>
      <p>Не путайте повторную доставку одного платежа с двойной оплатой. Если пользователь заплатил дважды, это два отдельных платежа, и у каждого свой charge ID. Второй платёж возвращают или, договорившись с пользователем, засчитывают в следующий заказ. Предотвратить двойную оплату можно так: если заказ из payload уже оплачен, отклоняйте его на этапе pre_checkout.</p>
      <h2 id="server-ochib-qolsa-yoqolgan-tolovlar">Как восстановить потерянные платежи после падения сервера?</h2>
      <ul>
        <li><b>Лимит в 24 часа.</b> На сервере Telegram апдейты хранятся не дольше 24 часов. Если ваш сервер лежит дольше, часть successful_payment может вообще не дойти до бота.</li>
        <li><b>Порядок offset.</b> При работе через getUpdates апдейт считается подтверждённым, как только getUpdates вызван с offset больше его update_id. Сдвигайте offset только после того, как запись попала в базу. Иначе платёж будет подтверждён и пропадёт бесследно.</li>
        <li><b>Разрыв последовательности.</b> Если апдейтов не было неделю, следующий update_id выбирается не по порядку, а случайно. Потерянным платежом это не считайте.</li>
        <li><b>После перезапуска.</b> Обработайте апдейты, оставшиеся в очереди, затем сверьте последние транзакции из getStarTransactions с базой (подробнее — в разделе ниже).</li>
        <li><b>Зависшие заказы.</b> Пересмотрите записи в статусах «ожидает» и «ошибка»: каждую либо выдайте, либо верните.</li>
      </ul>
      <h2 id="raqamli-mahsulotni-qanday-yetkazgan-maqul">Как лучше выдавать цифровой товар: файл, ключ или ссылка?</h2>
      <p>По <a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">Bot Developer Terms</a> разработчик обязан выдавать товар в том виде, в каком его объявил. Официальных указаний по способу выдачи нет, таблица ниже — рекомендация автора.</p>
      <CompareTable
        headers={["Способ", "Когда подходит", "На что обратить внимание"]}
        rows={[
          ["Отправка файла в чат", "Книга, шаблон, небольшой архив", "Сохраните ID отправленного файла, тогда повторная отправка не составит труда"],
          ["Ключ или код", "Лицензия, промокод", "Один ключ привязывается только к одному charge ID"],
          ["Временная ссылка", "Большой файл, внешний курс", "Ограничьте срок действия ссылки и число открытий"],
          ["Доступ внутри бота", "Услуга, лимиты, запросы к ИИ", "Роль или лимит записываются вместе с charge ID"],
        ]}
      />
      <p>Если продаёте ключи, на этапе pre_checkout проверьте остаток и ненадолго зарезервируйте ключ. Пришёл successful_payment — ключ считается проданным, не пришёл — резерв снимается. Так последний ключ не достанется двум покупателям.</p>
      <p>Для повторной выдачи добавьте отдельную команду, например /mypurchases. В ней пользователь видит свои покупки и получает товар снова, без повторной оплаты. Обращения вроде «файл удалился» или «сменил телефон» решатся так, не дойдя до поддержки.</p>
      <h2 id="yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi">Выдача не удалась: повторять попытку или возвращать деньги?</h2>
      <p>Выдача может сорваться по разным причинам: закончились ключи, не отвечает внешний сервис, файл больше лимита. Порядок, который рекомендует автор:</p>
      <Steps>
        <Step title={"Запишите ошибку"}>статус «ошибка», причину и время.</Step>
        <Step title={"Повторите попытку"}>несколько раз, каждый раз увеличивая интервал.</Step>
        <Step title={"Предупредите пользователя"}>например, сообщением «Заказ №… готовится».</Step>
        <Step title={"Верните деньги"}>через refundStarPayment, если товар не выдан в срок, который вы сами для себя установили.</Step>
        <Step title={"Закройте заказ"}>поставьте статус «возвращён» и сообщите пользователю.</Step>
      </Steps>
      <p>Если пользователь заблокировал бота, сообщение до него не дойдёт. Это не значит, что выдать товар невозможно: он лежит готовым в базе, и пользователь заберёт его через /mypurchases, когда вернётся.</p>
      <p>По данным страницы Telegram Stars, разбирать обоснованные споры полностью должен разработчик. Bot Developer Terms тоже говорят, что Telegram не обязан выступать в таких спорах посредником. Не рассчитывайте, что Telegram решит проблему сам.</p>
      <h2 id="refundstarpayment-bilan-stars-qanday-qaytariladi">Как вернуть Stars через refundStarPayment?</h2>
      <p>Оплату цифрового товара возвращают методом refundStarPayment. Покупку в боте или мини-приложении вы возвращаете сами, без чьего-либо участия. Метод вызывается с user_id (пользователь, которому возвращают платёж) и telegram_payment_charge_id, поэтому оба значения обязательно должны быть в базе. По Bot Developer Terms этим способом Stars возвращаются покупателю полностью и без штрафа.</p>
      <Steps>
        <Step title={"Найдите заказ"}>по ID заказа или charge ID.</Step>
        <Step title={"Проверьте статус"}>если заказ уже «возвращён», метод повторно не вызывается.</Step>
        <Step title={"Вызовите refundStarPayment"}>с user_id и telegram_payment_charge_id.</Step>
        <Step title={"Запишите результат"}>сохраните ответ, время и причину.</Step>
        <Step title={"Закройте доступ"}>аннулируйте ключ, удалите ссылку, снимите роль.</Step>
      </Steps>
      <p>Ограничения по сроку возврата в официальных источниках не нашлось, в этой статье оно не подтверждено. Какой ответ возвращает метод, тоже уточните в <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">документации Bot API</a>.</p>
      <p>Когда пользователь сам просит вернуть деньги — это отдельная тема. О ней в статье <Link href="/blog/telegram-stars-qaytarib-olish">как вернуть Telegram Stars</Link>.</p>
      <h2 id="qaytarish-siyosati-va-paysupport-matnida">Что должно быть в политике возврата и ответе на /paysupport?</h2>
      <ul>
        <li><b>Команды.</b> Бот обязан отвечать на команду /paysupport и разбирать обращения о проблемах с оплатой. Удобный способ открыть условия (например, /terms) и получить общую помощь (например, /support) тоже лучше предусмотреть.</li>
        <li><b>Содержание политики.</b> Официальных требований к ней не нашлось, ниже — список автора. Когда деньги возвращаются: товар не выдан или выдан не тот. Когда не возвращаются: ключ активирован или файл скачан. Также стоит указать срок для обращения, какие данные к нему приложить (ID заказа) и в какой срок вы отвечаете.</li>
        <li><b>Защита от злоупотреблений.</b> Официального технического правила здесь тоже нет, это практическая рекомендация. Считайте число возвратов на каждый user_id. Перед возвратом проверяйте, использован ли ключ. Сразу после возврата закрывайте доступ.</li>
        <li><b>Последствия споров.</b> Если спор закончился возвратом денег покупателю, ответственность несёт продавец. Неразрешённые обоснованные споры могут обернуться ограничениями или штрафами для бота и аккаунта. Кроме того, Telegram оставляет за собой право временно удерживать Stars на балансе или списать их насовсем.</li>
      </ul>
      <h2 id="har-kuni-getstartransactions-bilan-bazani">Как ежедневно сверять базу с getStarTransactions?</h2>
      <p>getStarTransactions принимает два параметра: offset — сколько транзакций пропустить в ответе, и limit — от 1 до 100, по умолчанию 100. Транзакции читаются постранично: каждый раз offset увеличивается на число уже прочитанных транзакций.</p>
      <p>В каждой транзакции есть amount (сколько Stars передано) и date (дата создания в Unix-времени). id транзакции возврата совпадает с id исходной транзакции — по нему возврат можно связать с продажей.</p>
      <Steps>
        <Step title={"Получите список за день"}>прочитайте постранично и отберите нужный день по date.</Step>
        <Step title={"Найдите каждую транзакцию в базе"}>по id, сумме и дате.</Step>
        <Step title={"Разделите расхождения на три вида"}>есть в Telegram, но нет в базе; в базе «оплачен», но в Telegram нет; не совпадает сумма.</Step>
        <Step title={"Примите меры"}>выдайте товар, верните деньги или проверьте статус вручную.</Step>
        <Step title={"Сохраните отчёт"}>с датой, числом расхождений и принятыми мерами.</Step>
      </Steps>
      <p>Как id транзакции соотносится с telegram_payment_charge_id и как устроены поля source и receiver, в этой статье не подтверждено. Сначала уточните это в документации Bot API, потом пишите правило сверки.</p>
      <h2 id="obunada-tolovdan-keyingi-ish-nimasi">Чем отличается работа после оплаты в подписке?</h2>
      <p>В подписке вместо одной покупки приходит цепочка платежей. Если в createInvoiceLink указан subscription_period, сейчас он всегда должен быть равен 2 592 000 (30 дней). is_recurring означает, что платёж повторный, а is_first_recurring — что он первый по подписке. Доступ продлевается по subscription_expiration_date.</p>
      <p>Каждый платёж по подписке советуем сохранять отдельной записью и отсекать дубли по charge ID так же, как и для разовых покупок. Как устроены charge ID у ежемесячных платежей, официальные источники отдельно не поясняют, поэтому проверьте это на своих тестовых платежах. Следующее продление подписки можно отменить через editUserStarSubscription с is_canceled=True. О тарифах и выборе цены — в статье <Link href="/blog/bot-mini-ilova-stars-obuna-biznes-model">подписка в Stars для бота</Link>.</p>
      <p>Оплату цифровых товаров и услуг принимают только в Telegram Stars, а не через сторонних платёжных провайдеров. Об этом правиле и о том, как оно связано с блокировкой ботов, — в статье <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">правило «только Stars»</Link>.</p>
      <p>Если у пользователя вашего бота нет Stars, он может купить их в сумах через @StarsPaymee_bot, указав только свой @username. Цена зависит от способа оплаты: переводом на карту UzCard/HUMO или с баланса бота 1 Stars стоит {som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — {som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Минимальный заказ — 50 Stars. Подробнее — на <Link href="/stars">странице Stars</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/bots/payments-stars", label: "Telegram Stars (Bot Payments for Digital Goods and Services)" },
          { href: "https://core.telegram.org/bots/api", label: "Telegram Bot API" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Developer Terms, 6.2.1" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Что будет, если не ответить на pre_checkout_query за 10 секунд?", answer: "Транзакция отменится, и оплата не пройдёт. Поэтому на этом шаге делайте только быстрые проверки, а тяжёлую работу переносите на время после successful_payment." },
  { question: "Можно ли отправить товар, не дождавшись successful_payment?", answer: "Не рекомендуется. Официальная документация требует перед выдачей убедиться, что пришёл именно successful_payment. После ответа «ok» на pre_checkout платёж ещё не завершён." },
  { question: "Где взять telegram_payment_charge_id и сколько его хранить?", answer: "Он приходит в объекте SuccessfulPayment внутри апдейта successful_payment. Официальный срок хранения не установлен, но для возврата он может понадобиться, так что лучше хранить его вместе с заказом без ограничения срока." },
  { question: "Вебхук прислал один и тот же платёж дважды — что делать?", answer: "Проверьте базу по charge ID. Если запись есть и товар выдан, верните успешный ответ и прекратите обработку. С ограничением уникальности на этом столбце вторая запись вообще не появится." },
  { question: "Пользователь заплатил дважды — как вернуть второй платёж?", answer: "Это два отдельных платежа. Второй возвращают через refundStarPayment по user_id пользователя и charge ID именно этого платежа или, с его согласия, засчитывают в следующую покупку." },
  { question: "Сколько времени после покупки можно вызывать refundStarPayment?", answer: "Ограничения по сроку в официальных источниках не нашлось, поэтому точный срок здесь не указан. На практике возвращайте сразу после принятия решения и записывайте ответ метода в базу." },
  { question: "Штрафует ли Telegram за возвращённые Stars?", answer: "По Bot Developer Terms при возврате через метод Bot API покупатель получает Stars полностью, без штрафа. Риск в другом: за неразрешённые споры возможны ограничения, а Stars на балансе могут удержать." },
  { question: "Что будет, если мой бот не отвечает на /paysupport?", answer: "Это нарушение условий для разработчиков: отвечать на /paysupport обязательно. Если обращения и обоснованные споры остаются нерешёнными, к боту и аккаунту могут применить ограничения или штрафы." },
  { question: "Как прочитать в getStarTransactions больше 100 транзакций?", answer: "За один запрос limit не больше 100. Увеличивайте offset на число прочитанных транзакций и запрашивайте следующие страницы, пока не дойдёте до конца нужного периода." },
  { question: "Где мои пользователи могут пополнить Stars в сумах?", answer: `Через @StarsPaymee_bot: нужен только @username, пароль и SMS-код не нужны. Цена 1 Stars зависит от способа оплаты: переводом на карту или с баланса — ${som(STARS_PER_UNIT_UZS, "ru")}, через Click, Payme, Uzum или Paynet — ${som(STARS_PER_UNIT_GATEWAY_UZS, "ru")}. Минимальный заказ — 50 Stars.` },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>For a bot owner, a payment is complete only when the successful_payment update arrives. Save the record to your database at that point. Deliver the item only once for each telegram_payment_charge_id. If you can’t deliver it, return the Stars with refundStarPayment. A daily check of your database against getStarTransactions will show missing and extra payments early.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#tolov-qaysi-nuqtada-boldi-deb", label: "At what point does a payment count as “done”?" },
          { href: "#successful-payment-kelganda-bazaga-nimani", label: "What should you save when successful_payment arrives?" },
          { href: "#bitta-tolov-ikki-marta-kelsa", label: "The same payment arrives twice: how do you avoid delivering twice?" },
          { href: "#server-ochib-qolsa-yoqolgan-tolovlar", label: "Server went down: how do you recover lost payments?" },
          { href: "#raqamli-mahsulotni-qanday-yetkazgan-maqul", label: "How should you deliver a digital product: file, key or link?" },
          { href: "#yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi", label: "Delivery failed: retry or refund?" },
          { href: "#refundstarpayment-bilan-stars-qanday-qaytariladi", label: "How do you refund Stars with refundStarPayment?" },
          { href: "#qaytarish-siyosati-va-paysupport-matnida", label: "What should your refund policy and /paysupport reply cover?" },
          { href: "#har-kuni-getstartransactions-bilan-bazani", label: "How do you reconcile your database with getStarTransactions every day?" },
          { href: "#obunada-tolovdan-keyingi-ish-nimasi", label: "What changes after payment when you sell a subscription?" },
        ]}
      />
      <h2 id="tolov-qaysi-nuqtada-boldi-deb">At what point does a payment count as “done”?</h2>
      <p>Creating an invoice, setting a price in Stars and turning payments on are covered in <Link href="/blog/bot-rich-xabar-stars-tolov-katalog#katalogdan-tolovgacha-zanjir-qanday-quriladi">the catalog-to-invoice flow</Link> and <Link href="/blog/botga-tolov-api-ulash-qollanma">connecting a payment API to a bot</Link>. This article starts after the invoice has been sent.</p>
      <p>The flow has four links: invoice → pre_checkout_query → answerPreCheckoutQuery → successful_payment. When the user taps the pay button, the bot receives a pre_checkout_query. According to the <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">Bot API documentation</a>, the bot must answer it within 10 seconds. If the answer is late, the transaction is canceled.</p>
      <p>At this stage, only run quick checks. Does the payload match a known order? Is the item still in stock? Has the price stayed the same? Leave file preparation, calls to external APIs and heavy calculations for later.</p>
      <p>A common mistake is to answer “ok” to the pre-checkout and send the item right away. That “ok” only means “I’m ready to sell.” The <a href={"https://core.telegram.org/bots/payments-stars"} target="_blank" rel="noopener noreferrer">Telegram Stars page</a> says you must confirm that a successful_payment update has arrived before you deliver anything.</p>
      <Steps>
        <Step title={"Invoice"}>put your internal order ID in the payload. You’ll use that ID to find the order later.</Step>
        <Step title={"Pre-checkout"}>run the quick checks and reply with answerPreCheckoutQuery within 10 seconds.</Step>
        <Step title={"successful_payment"}>save the payment record to the database.</Step>
        <Step title={"Delivery"}>send the item or grant access to it.</Step>
        <Step title={"Mark as done"}>move the order to the “delivered” status.</Step>
      </Steps>
      <h2 id="successful-payment-kelganda-bazaga-nimani">What should you save when successful_payment arrives?</h2>
      <p>The update includes a SuccessfulPayment object. Everything that follows depends on this record: catching duplicates, issuing refunds and reconciling.</p>
      <CompareTable
        headers={["Field", "Why you need it"]}
        rows={[
          ["telegram_payment_charge_id", "Telegram’s payment identifier; you may need it for a refund later"],
          ["invoice_payload", "The value your bot added to the invoice; used to find the order"],
          ["user_id", "The user who paid (taken from the sender of the message); refundStarPayment is called with this ID"],
          ["total_amount and currency", "The amount paid; compare it against the advertised price"],
          ["Product ID", "Shows exactly what was sold"],
          ["Payment time", "Needed for daily reconciliation and for any deadline in your own refund policy"],
          ["Delivery status", "pending / delivered / error / refunded"],
        ]}
      />
      <p>If you sell subscriptions, save three more fields. is_recurring is true if the payment is a renewal of a subscription. is_first_recurring is true if it is the first payment of a subscription. subscription_expiration_date is the subscription’s end date in Unix time.</p>
      <Notice label={"Important"}>Save the record <b>before</b> you send the item. If the server goes down halfway through delivery, the database will still show a “paid but not delivered” order that you can find later. If you do it the other way round, the payment may leave no trace at all.</Notice>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="bitta-tolov-ikki-marta-kelsa">The same payment arrives twice: how do you avoid delivering twice?</h2>
      <p>Here is how duplicates appear. If a webhook request fails because your server doesn’t respond or returns an error, Telegram sends it again and gives up after a few attempts. The official docs don’t say how many attempts there are or how far apart they come. For webhook setup, see <Link href="/blog/telegram-stars-api-webhook-integratsiya">Stars API and webhook integration</Link>.</p>
      <p>The official documentation has no direct rule about catching duplicates by charge ID, so the steps below are practical advice. Add a unique constraint on the telegram_payment_charge_id column. If a record with that ID already exists, a second one can’t be created.</p>
      <Steps>
        <Step title={"Get the charge ID"}>read telegram_payment_charge_id from successful_payment.</Step>
        <Step title={"Look it up in the database"}>if a record exists and its status is “delivered”, return a success response to the webhook and stop.</Step>
        <Step title={"If there’s no record, create one"}>do it inside a single transaction, with the status “pending”.</Step>
        <Step title={"Deliver the item"}>send the file, key or access rights.</Step>
        <Step title={"Update the status"}>set it to “delivered” or “error”, depending on the result.</Step>
      </Steps>
      <p>If the record exists but is still “pending”, don’t start a second delivery. The first handler or your recovery job will finish it. Answering the webhook quickly and moving heavy work to a queue also means fewer redeliveries.</p>
      <p>Don’t confuse one payment arriving twice with a user paying twice. If a user pays twice, those are two separate payments, and each has its own charge ID. Refund the second one, or agree with the user to count it toward their next order. One way to prevent double payment: if the order in the payload has already been paid, reject it at the pre-checkout stage.</p>
      <h2 id="server-ochib-qolsa-yoqolgan-tolovlar">Server went down: how do you recover lost payments?</h2>
      <ul>
        <li><b>The 24-hour limit.</b> Telegram keeps updates on its servers for no longer than 24 hours. If your server is down for longer than that, some successful_payment updates may never reach your bot.</li>
        <li><b>Offset order.</b> With getUpdates, an update counts as confirmed as soon as you call getUpdates with an offset higher than its update_id. Move the offset forward only after the record is in your database. Otherwise the payment is confirmed and lost without a trace.</li>
        <li><b>A broken sequence.</b> If there were no updates for a week, the next update_id is picked at random instead of in sequence. A jump in update_id doesn’t mean a payment was lost.</li>
        <li><b>After restarting.</b> Process the queued updates first. Then check your recent transactions against getStarTransactions (see the reconciliation section below).</li>
        <li><b>Stuck orders.</b> Review records with “pending” and “error” statuses. Either deliver them or refund them.</li>
      </ul>
      <h2 id="raqamli-mahsulotni-qanday-yetkazgan-maqul">How should you deliver a digital product: file, key or link?</h2>
      <p>Under the <a href={"https://telegram.org/tos/bot-developers"} target="_blank" rel="noopener noreferrer">Bot Developer Terms</a>, the developer must deliver digital products as advertised. Telegram gives no official guidance on delivery methods, so the table below is the author’s recommendation.</p>
      <CompareTable
        headers={["Method", "Best for", "What to watch"]}
        rows={[
          ["Send a file to the chat", "E-books, templates, small archives", "Store the sent file’s ID so you can resend it easily"],
          ["Key or code", "Licenses, promo codes", "Tie each key to a single charge ID"],
          ["Expiring link", "Large files, external courses", "Limit how long the link works and how many times it can be opened"],
          ["Access inside the bot", "Services, usage limits, AI requests", "Record the role or limit together with the charge ID"],
        ]}
      />
      <p>When you sell keys, check stock at the pre-checkout stage and hold a key for a short time. If successful_payment arrives, the key is sold. If it doesn’t, release the hold. This way the last key can’t go to two buyers.</p>
      <p>Add a separate command for redelivery, such as /mypurchases. It shows users their purchases and lets them get an item again without paying twice. Requests like “my file got deleted” or “I changed phones” are then solved before they reach support.</p>
      <h2 id="yetkazish-muvaffaqiyatsiz-bolsa-qayta-urinishmi">Delivery failed: retry or refund?</h2>
      <p>Delivery can break for many reasons. You might run out of keys, an external service might stop responding, or a file might be over the size limit. Here is the order the author recommends:</p>
      <Steps>
        <Step title={"Log the error"}>set the status to “error” and record the reason and time.</Step>
        <Step title={"Retry"}>try a few times, waiting longer between each attempt.</Step>
        <Step title={"Tell the user"}>for example, send “Order #… is being prepared.”</Step>
        <Step title={"Refund"}>if the item isn’t delivered within the time you set, use refundStarPayment.</Step>
        <Step title={"Close the order"}>mark it “refunded” and let the user know.</Step>
      </Steps>
      <p>If the user has blocked the bot, your messages won’t reach them. That doesn’t mean delivery is impossible. The item waits in the database, and the user can get it through /mypurchases when they come back.</p>
      <p>The Telegram Stars page says resolving legitimate disputes is entirely the developer’s job. The Bot Developer Terms add that Telegram has no obligation to mediate such disputes. Don’t expect Telegram to sort out the problem for you.</p>
      <h2 id="refundstarpayment-bilan-stars-qanday-qaytariladi">How do you refund Stars with refundStarPayment?</h2>
      <p>Payments for digital goods are refunded with the refundStarPayment method. You refund purchases made in your bot or mini app yourself, without going through Telegram. The method takes user_id (the user whose payment you’re refunding) and telegram_payment_charge_id, so you need both in your database. According to the Bot Developer Terms, Stars refunded this way go back to the buyer in full, with no penalty.</p>
      <Steps>
        <Step title={"Find the order"}>by order ID or charge ID.</Step>
        <Step title={"Check its status"}>if the order is already “refunded”, don’t call the method again.</Step>
        <Step title={"Call refundStarPayment"}>with user_id and telegram_payment_charge_id.</Step>
        <Step title={"Log the result"}>save the response, the time and the reason.</Step>
        <Step title={"Revoke access"}>cancel the key, disable the link, remove the role.</Step>
      </Steps>
      <p>We found no refund deadline in official sources, so this article doesn’t confirm one. Check what the method returns in the <a href={"https://core.telegram.org/bots/api"} target="_blank" rel="noopener noreferrer">Bot API documentation</a> as well.</p>
      <p>A user asking for their money back is a separate topic. See <Link href="/blog/telegram-stars-qaytarib-olish">getting Telegram Stars refunded</Link>.</p>
      <h2 id="qaytarish-siyosati-va-paysupport-matnida">What should your refund policy and /paysupport reply cover?</h2>
      <ul>
        <li><b>Commands.</b> Your bot must respond to /paysupport and handle requests about payment problems. It’s also a good idea to give users an easy way to read your terms (for example, /terms) and to get general help (for example, /support).</li>
        <li><b>Policy content.</b> We found no official requirements here. This list is the author’s. When you refund: the item wasn’t delivered or the wrong item was delivered. When you don’t: the key was activated or the file was downloaded. Also state how long users have to make a request, what to include (the order ID) and how quickly you’ll reply.</li>
        <li><b>Preventing abuse.</b> There are no official technical rules for this either, so treat this as practical advice. Count refunds per user_id. Check whether a key was used before you refund. Revoke access as soon as the money goes back.</li>
        <li><b>What disputes can cost you.</b> If a dispute ends in a refund to the buyer, the seller is responsible. Unresolved legitimate disputes can lead to limits or penalties on your bot and your account. Telegram can also temporarily hold or permanently debit Stars from your balance.</li>
      </ul>
      <h2 id="har-kuni-getstartransactions-bilan-bazani">How do you reconcile your database with getStarTransactions every day?</h2>
      <p>getStarTransactions takes two parameters. offset is the number of transactions to skip in the response. limit can be from 1 to 100 and defaults to 100. Read transactions page by page, increasing offset each time by the number you’ve already read.</p>
      <p>Each transaction has amount (the number of Stars transferred) and date (when it was created, in Unix time). A refund transaction has the same id as the original transaction. You can use that to link a refund to its sale.</p>
      <Steps>
        <Step title={"Fetch the day’s list"}>read page by page and pick out the right day by date.</Step>
        <Step title={"Look up each transaction in your database"}>by id, amount and date.</Step>
        <Step title={"Sort the mismatches into three types"}>in Telegram but not in your database; marked “paid” in your database but missing from Telegram; amounts that don’t match.</Step>
        <Step title={"Take action"}>deliver the item, refund the payment or check the status by hand.</Step>
        <Step title={"Keep a report"}>record the date, the number of mismatches and what you did about them.</Step>
      </Steps>
      <p>This article doesn’t confirm how the transaction id relates to telegram_payment_charge_id, or how the source and receiver fields are structured. Check them in the Bot API documentation before you write your matching rules.</p>
      <h2 id="obunada-tolovdan-keyingi-ish-nimasi">What changes after payment when you sell a subscription?</h2>
      <p>A subscription brings a chain of payments instead of a single purchase. If you set subscription_period in createInvoiceLink, it must currently always be 2 592 000 (30 days). is_recurring shows that a payment renews a subscription, and is_first_recurring shows that it’s the first payment. Extend access based on subscription_expiration_date.</p>
      <p>Store each subscription payment as its own record, and catch duplicates by charge ID here too. Official sources don’t explain how charge IDs are formed for monthly payments, so check this with your own test payments. You can cancel future renewals with editUserStarSubscription and is_canceled=True. For plans and pricing, see <Link href="/blog/bot-mini-ilova-stars-obuna-biznes-model">Stars subscriptions for bots</Link>.</p>
      <p>Payments for digital goods and services must be taken only in Telegram Stars, not through third-party payment providers. For more on this rule and how it relates to bots being blocked, see <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">the “Stars only” rule</Link>.</p>
      <p>If someone using your bot runs out of Stars, they can buy more in Uzbek so’m through @StarsPaymee_bot with just their @username. The price depends on the payment method: 1 Star costs {som(STARS_PER_UNIT_UZS, "en")} by UzCard/HUMO card transfer or from the bot balance, and {som(STARS_PER_UNIT_GATEWAY_UZS, "en")} through Click, Payme, Uzum or Paynet. The minimum order is 50 Stars. More on the <Link href="/stars">Stars page</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/bots/payments-stars", label: "Telegram Stars (Bot Payments for Digital Goods and Services)" },
          { href: "https://core.telegram.org/bots/api", label: "Telegram Bot API" },
          { href: "https://telegram.org/tos/bot-developers", label: "Telegram Bot Developer Terms, 6.2.1" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "What happens if I don’t answer pre_checkout_query within 10 seconds?", answer: "The transaction is canceled and the payment doesn’t go through. Keep this step to fast checks and save the heavy work for after successful_payment arrives." },
  { question: "Can I send the item before successful_payment arrives?", answer: "No, that’s not recommended. The official docs say to confirm successful_payment before delivery. When you answer “ok” to the pre-checkout, the payment isn’t finished yet." },
  { question: "Where do I get telegram_payment_charge_id, and how long should I keep it?", answer: "It’s in the SuccessfulPayment object inside the successful_payment update. There’s no official retention period, but you may need it for a refund, so it’s best to keep it permanently with the order." },
  { question: "What do I do if the webhook sends the same payment twice?", answer: "Look up the charge ID in your database. If the record exists and the item was delivered, return a success response and stop. With a unique constraint on that column, a second record can’t be created at all." },
  { question: "A user paid twice. How do I refund the second payment?", answer: "These are two separate payments. Refund the second one with refundStarPayment, using the user’s user_id and that payment’s charge ID, or count it toward their next purchase if they agree." },
  { question: "How long after a purchase can I call refundStarPayment?", answer: "We found no deadline in official sources, so this guide doesn’t give one. In practice, refund as soon as you decide to and save the method’s response in your database." },
  { question: "Does Telegram charge a penalty for refunded Stars?", answer: "According to the Bot Developer Terms, Stars refunded through the Bot API method go back to the buyer in full, with no penalty. The real risk is elsewhere: unresolved disputes can lead to limits and to Stars being held on your balance." },
  { question: "What happens if my bot doesn’t respond to /paysupport?", answer: "That breaks the developer terms, because responding to /paysupport is required. If requests and legitimate disputes go unresolved, your bot and account can face limits or penalties." },
  { question: "How do I read more than 100 transactions with getStarTransactions?", answer: "One request returns at most 100. Increase offset each time by the number of transactions already read, and keep requesting pages until you’ve covered the period you need." },
  { question: "Where can my users top up Stars in so’m?", answer: `They can use @StarsPaymee_bot and give only their @username. No password or SMS code is needed. The price of 1 Star depends on the payment method: ${som(STARS_PER_UNIT_UZS, "en")} by card transfer or from the balance, ${som(STARS_PER_UNIT_GATEWAY_UZS, "en")} through Click, Payme, Uzum or Paynet. The minimum order is 50 Stars.` },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Biznes",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["stars to'lovidan keyin mahsulot yetkazish bot","successful_payment qanday ishlanadi","refundStarPayment","telegram bot stars qaytarish","to'lov ikki marta keldi bot","getStarTransactions","pre_checkout_query 10 soniya","telegram_payment_charge_id","/paysupport buyrug'i","как вернуть звезды пользователю бот refundStarPayment","обработка successful_payment telegram stars","двойной платеж telegram бот звезды"],
  howToSteps: [
    { name: "Invoys", text: "payload’ga ichki buyurtma ID’si yoziladi, keyin buyurtma shu ID bo‘yicha topiladi." },
    { name: "Pre-checkout", text: "10 soniya ichida tez tekshiruv qilinadi va answerPreCheckoutQuery bilan javob beriladi." },
    { name: "successful_payment", text: "to‘lov yozuvi bazaga saqlanadi." },
    { name: "Yetkazish", text: "mahsulot yuboriladi yoki unga kirish ochiladi." },
    { name: "Belgilash", text: "buyurtma «yetkazildi» holatiga o‘tkaziladi." },
  ],
  locales: {
    uz: {
      title: "Botda Stars to‘lovidan keyin nima qilinadi: yetkazish, takror va qaytarish",
      excerpt: "Stars to‘lovi successful_payment kelgandagina yakunlanadi, mahsulot esa charge ID bo‘yicha faqat bir marta beriladi. Ichida takroriy yangilanishlar, refundStarPayment va kunlik solishtirish bor.",
      metaTitle: "Botda Stars to‘lovidan keyin nima qilinadi",
      metaDescription: "Stars to‘lovi successful_payment kelgandagina yakunlanadi, mahsulot esa charge ID bo‘yicha faqat bir marta beriladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Что делать боту после оплаты в Stars: выдача товара, дубли и возврат",
      excerpt: "Платёж в Stars завершён только после successful_payment, а товар выдаётся один раз по charge ID. В статье: повторные апдейты, возврат через refundStarPayment и ежедневная сверка.",
      metaTitle: "Что делать боту после оплаты в Stars",
      metaDescription: "Платёж в Stars завершён только после successful_payment, а товар выдаётся один раз по charge ID.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "What to do after a Stars payment in a bot: delivery, duplicates, refunds",
      excerpt: "This guide covers what a bot should do after a Stars payment: when to treat it as complete, how to deliver once per charge ID, and how to handle duplicate updates, refundStarPayment and daily reconciliation.",
      metaTitle: "What to do after a Stars payment in a bot",
      metaDescription: "This guide covers what a bot should do after a Stars payment: when to treat it as complete, how to deliver once per charge ID, and how to handle duplicate…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
