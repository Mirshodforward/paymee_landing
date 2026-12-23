import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "mobile-legends-skin-uchun-olmos-hisoblash";

/**
 * Skin uchun olmos hisoblash — 899 ga qancha yetmaydi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-23): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Mobile Legends o‘yinchisi «skin uchun olmos hisoblash» deb qidirib, mavjud balansiga qancha olmos qo‘shish kerakligini va qaysi paket tejamliroq ekanini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-23):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Masalan, Mobile Legends’da skin 899 olmos tursa va hisobingizda 650 olmos bo‘lsa, kamida <b>249 olmos qo‘shishingiz kerak</b>. Skin uchun olmos hisoblash formulasi oddiy — narxdan balansni ayirasiz. GemPay’dagi 257 olmoslik paket bilan xariddan keyin 8 olmos, 172 va 86 olmoslik paketlar bilan esa 9 olmos qoladi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#skin-uchun-olmos-hisoblash-formulasi", label: "Skin uchun olmos hisoblash formulasi qanday?" },
          { href: "#249-olmos-yetishmasa-qaysi-paketni", label: "249 olmos yetishmasa, qaysi paketni olish mumkin?" },
          { href: "#257-yoki-172-86-olmos", label: "257 yoki 172 + 86 olmos olish tejamliroqmi?" },
          { href: "#balans-ozgarsa-qaysi-paket-yetadi", label: "Balans o‘zgarsa, qaysi paket yetadi?" },
          { href: "#chegirma-yoki-promo-diamonds-bolsa", label: "Chegirma yoki Promo Diamonds bo‘lsa, hisob qanday o‘zgaradi?" },
          { href: "#skin-bugun-kerak-bolsa-weekly", label: "Skin bugun kerak bo‘lsa, Weekly Diamond Pass mos keladimi?" },
          { href: "#kerakli-olmosni-somda-qanday-sotib", label: "Kerakli olmosni so‘mda qanday sotib olish mumkin?" },
          { href: "#olmos-tushgach-skin-uchun-yetganini", label: "Olmos tushgach, skin uchun yetganini qanday tekshirish mumkin?" },
        ]}
      />
      <h2 id="skin-uchun-olmos-hisoblash-formulasi">Skin uchun olmos hisoblash formulasi qanday?</h2>
      <p>Avval Mobile Legends ichidagi do‘kondan kerakli skinni toping. Xarid paytida ko‘rsatilayotgan narxni va o‘yin hisobingizdagi olmos miqdorini yozib oling.</p>
      <p><b>Skin narxi − mavjud balans = yetishmayotgan olmos.</b></p>
      <p>Masalan, quyidagi hisobni olaylik.</p>
      <ul>
        <li>Skin narxi — 899 olmos.</li>
        <li>Mavjud balans — 650 olmos.</li>
        <li>Yetishmayotgan miqdor — 899 − 650 = 249 olmos.</li>
      </ul>
      <p>Demak, balansga kamida 249 olmos tushishi kerak. Paket tanlashda shu miqdorni mezon qilib olasiz.</p>
      <p>Ayirish natijasi nol chiqsa, hisobingizdagi olmos aynan yetadi. Natija manfiy bo‘lsa, skinni olganingizdan keyin ham olmos qoladi. Ikkala vaziyatda ham shu xarid uchun hisobni to‘ldirishga hojat yo‘q.</p>
      <p>Masalan, balansingiz 920 olmos bo‘lsa, 899 olmoslik skin xarididan keyin 920 − 899 = 21 olmos qoladi.</p>
      <Notice label={"Muhim"}>899 olmos — hisoblash uchun tanlangan shartli narx. Muayyan skinning amaldagi narxini o‘yin do‘konidan tekshiring.</Notice>
      <h2 id="249-olmos-yetishmasa-qaysi-paketni">249 olmos yetishmasa, qaysi paketni olish mumkin?</h2>
      <p>GemPay’ning Mobile Legends paketlari ro‘yxatida 86, 172, 257 va 344 olmoslik variantlar bor. Buyurtma vaqtida mavjud paketlarni botdan tekshiring.</p>
      <p>Boshlang‘ich balans 650 olmos bo‘lganda har bir variant qanday natija berishini hisoblaymiz.</p>
      <CompareTable
        headers={["Paket", "Qo‘shiladigan olmos", "Yangi balans", "899 olmoslik skin uchun natija"]}
        rows={[
          ["86", "86", "736", "163 olmos yetishmaydi"],
          ["172", "172", "822", "77 olmos yetishmaydi"],
          ["257", "257", "907", "8 olmos qoladi"],
          ["172 + 86", "258", "908", "9 olmos qoladi"],
          ["344", "344", "994", "95 olmos qoladi"],
        ]}
      />
      <p>Jadvaldagi alohida paketlardan kamomadni qoplaydigan eng kichigi <b>257 olmoslik paket</b>. Uni olsangiz, hisobingiz 907 olmosga yetadi.</p>
      <p>Ikki paketni tanlasangiz, 172 + 86 = 258 olmos tushadi. Bu variant birinchi variantdan 1 olmos ko‘proq beradi.</p>
      <p>344 olmoslik paket ham yetadi. Uni tanlashdan oldin xariddan keyin qoladigan 95 olmosni keyinchalik ishlatish rejangiz bor-yo‘qligini hisobga oling.</p>
      <h3>Paketdagi bonusni qanday sanash kerak?</h3>
      <p>GemPay ro‘yxatida har bir paketning jami miqdoriga asosiy va bonus olmoslar kiradi.</p>
      <CompareTable
        headers={["Paket", "Asosiy olmos", "Bonus", "Hisobga tushadigan jami"]}
        rows={[
          ["86", "78", "8", "86"],
          ["172", "156", "16", "172"],
          ["257", "234", "23", "257"],
          ["344", "312", "32", "344"],
        ]}
      />
      <p>Masalan, paket yonida 234 + 23 yozilgan bo‘lsa, balansga qo‘shiladigan miqdor 257 olmos. Uning ustiga yana 23 olmos qo‘shib hisoblasangiz, kutilayotgan balansni oshirib yuborasiz.</p>
      <p>Ikki paketli variant uchun ham shu qoida ishlaydi. Asosiy olmoslar yig‘indisi 156 + 78 = 234, bonuslar yig‘indisi esa 16 + 8 = 24. Jami 258 olmos chiqadi.</p>
      <p>Boshqa paketlarning tarkibi <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">Mobile Legends olmoslari va paketlari qo‘llanmasida</a> berilgan.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="257-yoki-172-86-olmos">257 yoki 172 + 86 olmos olish tejamliroqmi?</h2>
      <p>Qaysi variant arzonroq ekanini aniqlash uchun uchta paketning so‘mdagi narxini bilish kerak. <b>Joriy narx botda ko‘rsatiladi.</b></p>
      <p>Avval 257 olmoslik paket narxini yozib oling. Keyin 172 va 86 olmoslik paketlar uchun ko‘rsatilgan summalarni qo‘shing.</p>
      <CompareTable
        headers={["Taqqoslash mezoni", "257 olmos", "172 + 86 olmos"]}
        rows={[
          ["Jami olmos", "257", "258"],
          ["Buyurtmalar soni", "1", "2"],
          ["So‘mdagi xarajat", "257 olmoslik paket narxi", "172 va 86 olmoslik paketlar narxlari yig‘indisi"],
          ["Xariddan keyingi qoldiq", "8 olmos", "9 olmos"],
        ]}
      />
      <p>Botdagi summalarni solishtirganda uch xil natija chiqishi mumkin.</p>
      <ul>
        <li><b>257 olmos arzonroq bo‘lsa</b>, bitta buyurtma bilan kamomadni yopasiz va kamroq pul sarflaysiz.</li>
        <li><b>172 + 86 arzonroq bo‘lsa</b>, ikki buyurtma orqali pul tejaysiz. Skin xarididan keyin ham 1 olmos ko‘proq qoladi.</li>
        <li><b>Narxlar teng bo‘lsa</b>, ikki paket bir xil pulga 1 olmos ko‘proq beradi. Bitta buyurtma qilish qulayroq bo‘lsa, 257 olmos ham yetadi.</li>
      </ul>
      <p>Qancha pul tejashingizni bilish uchun qimmatroq variantning jami summasidan arzonrog‘ining jami summasini ayiring.</p>
      <h3>100 olmos narxini qanday solishtirish mumkin?</h3>
      <p>Kattaroq paket olishni ham o‘ylayotgan bo‘lsangiz, har 100 olmos qancha so‘mga tushishini hisoblang.</p>
      <p><b>100 olmos narxi = jami to‘lov × 100 ÷ olinadigan olmos soni.</b></p>
      <p>257 olmoslik paket uchun botdagi narxni 100 ga ko‘paytirib, 257 ga bo‘ling. Ikki paketli variantda avval ikkala narxni qo‘shing, so‘ng yig‘indini 100 ga ko‘paytirib, 258 ga bo‘ling.</p>
      <p>344 olmoslik paketda har 100 olmos arzonroq chiqishi mumkin. Shunday bo‘lsa ham, bitta skin uchun jami qancha pul sarflashingizni alohida tekshiring.</p>
      <p>Agar byudjetingiz cheklangan bo‘lsa, avval kamomadni to‘liq qoplaydigan variantlarni ajrating. Shular orasidan jami to‘lovi eng kam bo‘lganini tanlang.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a></p>
      <h2 id="balans-ozgarsa-qaysi-paket-yetadi">Balans o‘zgarsa, qaysi paket yetadi?</h2>
      <p>Skin narxini shartli ravishda 899 olmosda qoldiramiz. Balansdagi farq paket tanloviga qanday ta’sir qilishini quyidagi jadvaldan ko‘rish mumkin.</p>
      <CompareTable
        headers={["Mavjud balans", "Yetishmayotgan olmos", "Yetadigan variant", "Xariddan keyingi qoldiq"]}
        rows={[
          ["899", "0", "Paket kerak emas", "0"],
          ["898", "1", "86", "85"],
          ["813", "86", "86", "0"],
          ["727", "172", "172", "0"],
          ["650", "249", "257", "8"],
          ["642", "257", "257", "0"],
          ["641", "258", "172 + 86", "0"],
          ["555", "344", "344", "0"],
        ]}
      />
      <p>Jadvaldagi 642 va 641 olmoslik balanslarga e’tibor bering. Ular orasida atigi 1 olmos farq bor, lekin xarid uchun kerakli paket o‘zgaradi.</p>
      <p>642 olmosingiz bo‘lsa, 257 olmos qo‘shilgach hisobingiz aynan 899 olmosga yetadi. Balans 641 olmos bo‘lsa, xuddi shu paketdan keyin hisobingizda 898 olmos bo‘ladi. Skin uchun yana 1 olmos kerak.</p>
      <p>Ikkinchi vaziyatda 172 va 86 olmoslik paketlar jami 258 olmos beradi. Shunda 641 + 258 = 899 olmos bo‘ladi va xariddan keyin qoldiq qolmaydi.</p>
      <p>Paket tanlaganingizdan keyin boshqa buyumga olmos sarflasangiz, hisobni qayta bajaring. Masalan, dastlabki 650 olmosdan 10 tasini ishlatsangiz, balans 640 ga tushadi. Endi 259 olmos kerak bo‘ladi va avval solishtirgan ikkala variant ham yetmaydi.</p>
      <h2 id="chegirma-yoki-promo-diamonds-bolsa">Chegirma yoki Promo Diamonds bo‘lsa, hisob qanday o‘zgaradi?</h2>
      <p>Chegirma mavjud bo‘lsa, avval skin uchun yakunda qancha olmos to‘lashingizni aniqlang. Kamomadni o‘sha summadan hisoblang.</p>
      <p>Masalan, dastlab 899 olmos turgan skin uchun xarid oynasida 820 olmos to‘lash kerakligi ko‘rsatildi, deb olaylik. Hisobingizda 650 olmos bor.</p>
      <CompareTable
        headers={["Hisob", "Dastlabki narxda", "Chegirmadan keyin"]}
        rows={[
          ["Skin narxi", "899", "820"],
          ["Mavjud balans", "650", "650"],
          ["Yetishmayotgan olmos", "249", "170"],
          ["Yetadigan paket", "257", "172"],
          ["Xariddan keyingi qoldiq", "8", "2"],
        ]}
      />
      <p>Bu shartli misolda chegirma tufayli 172 olmoslik paket yetadi. Hisobingiz 650 + 172 = 822 olmosga chiqadi. Skin uchun 820 olmos sarflagach, 2 olmos qoladi.</p>
      <h3>Promo Diamonds bo‘lsa</h3>
      <p>Tanlagan skiningiz uchun Promo Diamonds ishlatish mumkinligini o‘yinda tekshiring. Agar xarid oynasida promo qo‘llangach qancha oddiy ko‘k olmos talab qilinishi ko‘rsatilsa, mavjud ko‘k olmoslaringizni shu miqdordan ayiring.</p>
      <p>Promo balansining hammasini skin narxidan avtomatik ravishda ayirib yubormang. Tanlangan skin uchun chegirma shartlari va talab qilinadigan ko‘k olmos miqdorini aniqlamasdan paket buyurtma qilsangiz, hisobingiz yetmay qolishi mumkin.</p>
      <h3>Birinchi xarid bonusi bo‘lsa</h3>
      <p>Birinchi xarid uchun ikki barobar bonusni Moonton belgilaydi. GemPay bu bonusga ta’sir qilmaydi.</p>
      <p>Akkauntingizga qo‘shimcha bonus berilishi tasdiqlanmagan bo‘lsa, paketning ko‘rsatilgan jami miqdoriga tayaning. Masalan, 249 olmos yetishmayotganda qo‘shimcha bonusga umid qilib 172 olmoslik paket olsangiz, bonus tushmagan taqdirda yana 77 olmos kerak bo‘ladi.</p>
      <h2 id="skin-bugun-kerak-bolsa-weekly">Skin bugun kerak bo‘lsa, Weekly Diamond Pass mos keladimi?</h2>
      <p>Bugungi xarid uchun hozir ishlatishingiz mumkin bo‘lgan olmoslarni hisoblang. GemPay’da Weekly Diamond Pass, Starlight va oddiy olmos paketlari alohida mahsulotlar sifatida ko‘rsatiladi.</p>
      <p>Pass tanlashdan oldin uning shartlarini o‘yinda tekshiring. Xarid qilgan zahotingiz qancha olmosdan foydalana olishingizni aniqlang.</p>
      <p>Masalan, hisobingizda 650 olmos bo‘lsa, 899 olmoslik skin uchun hozir foydalanish mumkin bo‘lgan qo‘shimcha miqdor kamida 249 olmosga yetishi kerak. Bundan kam bo‘lsa, bugungi xarid uchun balans yetmaydi.</p>
      <p>Skinni keyinroq olishni rejalashtirsangiz, o‘sha kuni narx va balansni yana tekshiring. Bugungi hisob keyingi xaridga mos kelmasligi mumkin.</p>
      <p>Mahsulotlarni tanlash mezonlari <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Weekly Diamond Pass yoki oddiy olmos paketi</Link> maqolasida batafsil tushuntirilgan.</p>
      <h2 id="kerakli-olmosni-somda-qanday-sotib">Kerakli olmosni so‘mda qanday sotib olish mumkin?</h2>
      <p>Paketni tanlagach, o‘yin profilingizdan User ID va Server ID’ni toping. GemPay orqali olmos olish uchun ikkala raqam ham kerak.</p>
      <Steps>
        <Step title={"Mobile Legends bo‘limini oching"}><a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">GemPay botining Mobile Legends bo‘limiga</a> kiring.</Step>
        <Step title={"User ID va Server ID’ni kiriting"}>profilingizdagi 8–9 raqamli User ID hamda qavs ichidagi 4 raqamli Server ID’ni alohida maydonlarga yozing. Raqamlarni ajratish uchun <Link href="/blog/mobile-legends-id-qayerda-server-id">Mobile Legends ID va Server ID qayerda?</Link> qo‘llanmasidan foydalanishingiz mumkin.</Step>
        <Step title={"O‘yinchi nikini tekshiring"}>bot ko‘rsatgan nikni profilingizdagi ism bilan solishtiring. Mos kelmasa, ikkala raqamni qayta tekshiring.</Step>
        <Step title={"Paketni tanlang"}>249 olmos yetishmayotgan bo‘lsa, 257 olmoslik paket narxini 172 va 86 olmoslik paketlarning jami narxi bilan solishtiring.</Step>
        <Step title={"To‘lovni tasdiqlang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning. Tasdiqlashdan oldin olmos miqdori, oluvchi va so‘mdagi summani tekshiring.</Step>
        <Step title={"Balansni tekshiring"}>to‘lov tasdiqlangach, olmos odatda taxminan 1 daqiqada tushadi. Kerakli miqdor tushganidan keyin skinni o‘yin ichida o‘zingiz tanlab olasiz.</Step>
      </Steps>
      <p>Olmos buyurtmasi uchun parol, SMS kodi, ikki bosqichli tasdiqlash kodi yoki Google, Apple va Facebook akkauntlariga kirish ma’lumotlari kerak bo‘lmaydi.</p>
      <p>Advance Server’da o‘ynasangiz, to‘lovdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> orqali akkauntingizga olmos olish imkoniyatini aniqlashtiring. Advance Server akkauntining ID’si boshqa bo‘ladi va olmos bir akkauntdan ikkinchisiga o‘tmaydi.</p>
      <p>Buyurtma berish tartibi <Link href="/blog/mobile-legends-olmos-sotib-olish">Mobile Legends olmosini sotib olish qo‘llanmasida</Link> ham tushuntirilgan.</p>
      <h2 id="olmos-tushgach-skin-uchun-yetganini">Olmos tushgach, skin uchun yetganini qanday tekshirish mumkin?</h2>
      <p>Yangi balansni boshlang‘ich balans va xarid qilingan olmoslar yig‘indisi bilan solishtiring. Tekshiruv tugaguncha boshqa buyumga olmos sarflamasangiz, har bir tushumni ajratish osonroq bo‘ladi.</p>
      <p>257 olmoslik paket olgan bo‘lsangiz, boshlang‘ich 650 olmosga yana 257 olmos qo‘shiladi. Hisobingizda 907 olmos bo‘lishi kerak.</p>
      <p>Ikki paket sotib olgan bo‘lsangiz, har bir buyurtma natijasini alohida tekshiring.</p>
      <CompareTable
        headers={["Bosqich", "Balans hisobi", "Natija"]}
        rows={[
          ["Boshlang‘ich balans", "650", "650 olmos"],
          ["172 olmos tushgach", "650 + 172", "822 olmos"],
          ["86 olmos ham tushgach", "822 + 86", "908 olmos"],
          ["Skin xarididan keyin", "908 − 899", "9 olmos"],
        ]}
      />
      <p>Balans 822 olmosda qolsa, 86 olmoslik tushum hali ko‘rinmayapti. Balans 736 olmos bo‘lsa, 86 olmos qo‘shilgan, 172 olmoslik buyurtmani tekshirish kerak.</p>
      <h3>Paketlardan biri kelmasa</h3>
      <p>Ikkala buyurtmadagi nik, User ID va Server ID’ni solishtiring. To‘langan paket qayta hisobga tushmaganiga ishonch hosil qilmaguncha yana to‘lov qilmang.</p>
      <p>Buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing. Qaysi paket tushganini, qaysi biri yetib kelmaganini va hozirgi balansingizni ko‘rsating.</p>
      <p>GemPay qoidalariga ko‘ra, bajarilmagan buyurtma uchun pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan olmos qaytarilmaydi.</p>
      <p>899 olmoslik skin va 650 olmoslik balans misolida 257 olmos ham, 258 olmos ham yetadi. Xarid xarajatini kamaytirish uchun <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends olmos paketlarini ko‘rish</a> sahifasidan botga o‘tib, ikkala variantning joriy summasini solishtiring.</p>
    </>
  );
}

const faqUz = [
  { question: "Skin 899 olmos, hisobimda 650 bor. Eng kam qancha qo‘shishim kerak?", answer: "Sizga 249 olmos yetishmayapti. GemPay ro‘yxatidagi 257 olmoslik paket bilan hisobingiz 907 olmosga yetadi va skin xarididan keyin 8 olmos ortadi." },
  { question: "Mobile Legends’da aynan 249 olmos sotib olsa bo‘ladimi?", answer: "GemPay’ning keltirilgan paketlari orasida 249 olmoslik variant yo‘q. Amaldagi ro‘yxatni botdan tekshiring." },
  { question: "257 olmoslik paketdagi 23 bonusni yana qo‘shamanmi?", answer: "Yo‘q. Paketdagi 234 ta asosiy va 23 ta bonus olmos jami 257 ta bo‘ladi. Balansga qo‘shiladigan miqdorni bir marta sanaysiz." },
  { question: "172 va 86 olmosni alohida olish 257 olmosdan arzonroqmi?", answer: "Bu botdagi joriy narxlarga bog‘liq. Ikki paketning so‘mdagi narxlarini qo‘shib, 257 olmoslik paket narxiga taqqoslang. Summalar teng chiqsa, ikkita paket bilan 1 olmos ko‘proq olasiz." },
  { question: "Skin uchun atigi 1 olmos yetishmasa, qaysi paketni olaman?", answer: "GemPay’ning keltirilgan ro‘yxatidagi eng kichik paket 86 olmosdan iborat. Uni olsangiz, 1 olmoslik kamomad yopiladi va xariddan keyin 85 olmos qoladi." },
  { question: "899 olmoslik skin uchun balansimda 641 olmos bo‘lsa, 257 olmos yetadimi?", answer: "Yetmaydi, chunki 641 + 257 = 898 olmos. 172 va 86 olmoslik paketlar jami 258 olmos beradi, shunda balansingiz aynan 899 olmosga yetadi." },
  { question: "Promo Diamonds bo‘lsa, qancha ko‘k olmos olishim kerak?", answer: "Avval tanlangan skin uchun promo qo‘llash mumkinligini tekshiring. Xarid oynasida ko‘rsatilgan yakuniy ko‘k olmos miqdoridan mavjud ko‘k olmoslaringizni ayiring." },
  { question: "Birinchi xarid bonusini oldindan hisobga olsam bo‘ladimi?", answer: "Qo‘shimcha bonusni Moonton belgilaydi. Akkauntingiz uchun bonus tasdiqlanmagan bo‘lsa, hisobni paketda ko‘rsatilgan jami miqdor asosida tuzing." },
  { question: "GemPay’dan olmos olsam, tanlagan skinim avtomatik ochiladimi?", answer: "Yo‘q. GemPay o‘yin hisobingizni olmos bilan to‘ldiradi. Skinni Mobile Legends ichidagi do‘kondan o‘zingiz xarid qilasiz." },
  { question: "Ikkita paketdan faqat bittasi tushsa, nima qilaman?", answer: "Hozirgi balansdan boshlang‘ich balansni ayirib, qaysi paket tushganini aniqlang. Yetib kelmagan buyurtma raqami bilan @StarsPaymeeSupport’ga yozing va holat aniqlanmaguncha qayta to‘lamang." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если в Mobile Legends скин стоит 899 алмазов, а у вас на счету 650, нужно докупить <b>как минимум 249 алмазов</b>. Чтобы рассчитать недостающее количество, вычтите баланс из цены скина. С пакетом GemPay на 257 алмазов после покупки останется 8 алмазов, а с двумя пакетами на 172 и 86 — 9.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#skin-uchun-olmos-hisoblash-formulasi", label: "Как рассчитать, сколько алмазов не хватает на скин?" },
          { href: "#249-olmos-yetishmasa-qaysi-paketni", label: "Какой пакет выбрать, если не хватает 249 алмазов?" },
          { href: "#257-yoki-172-86-olmos", label: "Что выгоднее — 257 алмазов или 172 + 86?" },
          { href: "#balans-ozgarsa-qaysi-paket-yetadi", label: "Какой пакет подойдёт при другом балансе?" },
          { href: "#chegirma-yoki-promo-diamonds-bolsa", label: "Как учесть скидку или Promo Diamonds?" },
          { href: "#skin-bugun-kerak-bolsa-weekly", label: "Подойдёт ли Weekly Diamond Pass, если скин нужен сегодня?" },
          { href: "#kerakli-olmosni-somda-qanday-sotib", label: "Как купить нужное количество алмазов за сумы?" },
          { href: "#olmos-tushgach-skin-uchun-yetganini", label: "Как проверить, хватит ли алмазов после пополнения?" },
        ]}
      />
      <h2 id="skin-uchun-olmos-hisoblash-formulasi">Как рассчитать, сколько алмазов не хватает на скин?</h2>
      <p>Найдите нужный скин в игровом магазине Mobile Legends. Запишите его цену на момент покупки и количество алмазов на своём игровом счёте.</p>
      <p><b>Цена скина − текущий баланс = недостающее количество алмазов.</b></p>
      <p>Разберём расчёт на примере.</p>
      <ul>
        <li>Цена скина — 899 алмазов.</li>
        <li>На балансе — 650 алмазов.</li>
        <li>Не хватает — 899 − 650 = 249 алмазов.</li>
      </ul>
      <p>Значит, на счёт должно поступить как минимум 249 алмазов. На эту сумму и ориентируйтесь при выборе пакета.</p>
      <p>Если при вычитании получился ноль, имеющихся алмазов хватит ровно на покупку. Если результат отрицательный, после покупки у вас ещё останутся алмазы. В обоих случаях пополнять счёт ради этого скина не нужно.</p>
      <p>Допустим, у вас уже есть 920 алмазов. После покупки скина за 899 алмазов на счёте останется 920 − 899 = 21 алмаз.</p>
      <Notice label={"Важно"}>899 алмазов — условная цена для расчётов. Актуальную стоимость конкретного скина проверяйте в игровом магазине.</Notice>
      <h2 id="249-olmos-yetishmasa-qaysi-paketni">Какой пакет выбрать, если не хватает 249 алмазов?</h2>
      <p>В списке пакетов GemPay для Mobile Legends есть варианты на 86, 172, 257 и 344 алмаза. Какие из них доступны в момент заказа, проверьте в боте.</p>
      <p>Посчитаем, как изменится баланс после каждого пополнения, если изначально на счёте 650 алмазов.</p>
      <CompareTable
        headers={["Пакет", "Сколько поступит", "Новый баланс", "Хватит ли на скин за 899 алмазов"]}
        rows={[
          ["86", "86", "736", "Не хватает 163 алмазов"],
          ["172", "172", "822", "Не хватает 77 алмазов"],
          ["257", "257", "907", "Останется 8 алмазов"],
          ["172 + 86", "258", "908", "Останется 9 алмазов"],
          ["344", "344", "994", "Останется 95 алмазов"],
        ]}
      />
      <p>Из отдельных пакетов в таблице самый маленький, которого хватит на покупку, — <b>пакет на 257 алмазов</b>. После пополнения на счёте будет 907 алмазов.</p>
      <p>Если оформить два заказа, вы получите 172 + 86 = 258 алмазов. Это на 1 алмаз больше, чем в первом варианте.</p>
      <p>Пакета на 344 алмаза тоже хватит. Перед покупкой подумайте, на что вы планируете потратить оставшиеся 95 алмазов.</p>
      <h3>Как учитывать бонусные алмазы в пакете?</h3>
      <p>В списке GemPay общее количество алмазов в каждом пакете уже включает основную и бонусную части.</p>
      <CompareTable
        headers={["Пакет", "Основные алмазы", "Бонусные алмазы", "Всего поступит на счёт"]}
        rows={[
          ["86", "78", "8", "86"],
          ["172", "156", "16", "172"],
          ["257", "234", "23", "257"],
          ["344", "312", "32", "344"],
        ]}
      />
      <p>Например, если рядом с пакетом указано 234 + 23, на баланс поступит 257 алмазов. Если прибавить к этому числу ещё 23, вы дважды учтёте бонус и получите завышенный остаток.</p>
      <p>При покупке двух пакетов действует тот же принцип. Основных алмазов получится 156 + 78 = 234, бонусных — 16 + 8 = 24. Всего на счёт поступит 258 алмазов.</p>
      <p>Состав остальных пакетов можно посмотреть в <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">руководстве по алмазам и пакетам Mobile Legends</a>.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="257-yoki-172-86-olmos">Что выгоднее — 257 алмазов или 172 + 86?</h2>
      <p>Чтобы определить, какой вариант обойдётся дешевле, понадобятся цены трёх пакетов в сумах. <b>Актуальные цены указаны в боте.</b></p>
      <p>Сначала запишите стоимость пакета на 257 алмазов. Затем сложите суммы, которые бот показывает для пакетов на 172 и 86 алмазов.</p>
      <CompareTable
        headers={["Что сравниваем", "257 алмазов", "172 + 86 алмазов"]}
        rows={[
          ["Всего алмазов", "257", "258"],
          ["Количество заказов", "1", "2"],
          ["Расходы в сумах", "Цена пакета на 257 алмазов", "Сумма цен пакетов на 172 и 86 алмазов"],
          ["Остаток после покупки скина", "8 алмазов", "9 алмазов"],
        ]}
      />
      <p>В зависимости от текущих цен возможны три варианта.</p>
      <ul>
        <li><b>Если 257 алмазов стоят дешевле</b>, вы потратите меньше денег и обойдётесь одним заказом.</li>
        <li><b>Если 172 + 86 стоят дешевле</b>, два заказа позволят сэкономить. После покупки скина у вас также останется на 1 алмаз больше.</li>
        <li><b>Если цены одинаковые</b>, два пакета дадут на 1 алмаз больше за те же деньги. Если удобнее оформить один заказ, 257 алмазов тоже хватит.</li>
      </ul>
      <p>Чтобы узнать размер экономии в сумах, вычтите стоимость более дешёвого варианта из стоимости более дорогого.</p>
      <h3>Как сравнить стоимость 100 алмазов?</h3>
      <p>Если вы рассматриваете и более крупные пакеты, рассчитайте, во сколько сумов вам обойдутся каждые 100 алмазов.</p>
      <p><b>Цена 100 алмазов = общая сумма оплаты × 100 ÷ количество полученных алмазов.</b></p>
      <p>Для пакета на 257 алмазов умножьте цену в боте на 100 и разделите на 257. Для двух пакетов сначала сложите обе цены, затем умножьте сумму на 100 и разделите на 258.</p>
      <p>В пакете на 344 алмаза каждые 100 алмазов могут обойтись дешевле. Даже в таком случае отдельно посчитайте, сколько денег придётся потратить ради одного скина.</p>
      <p>Если бюджет ограничен, сначала отберите варианты, которые полностью покрывают недостающее количество алмазов. Затем выберите среди них тот, у которого меньше общая сумма оплаты.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Mobile Legends</a></p>
      <h2 id="balans-ozgarsa-qaysi-paket-yetadi">Какой пакет подойдёт при другом балансе?</h2>
      <p>Оставим условную цену скина прежней — 899 алмазов. Посмотрим, как количество алмазов на счёте влияет на выбор пакета.</p>
      <CompareTable
        headers={["Текущий баланс", "Сколько не хватает", "Подходящий вариант", "Остаток после покупки"]}
        rows={[
          ["899", "0", "Пополнение не нужно", "0"],
          ["898", "1", "86", "85"],
          ["813", "86", "86", "0"],
          ["727", "172", "172", "0"],
          ["650", "249", "257", "8"],
          ["642", "257", "257", "0"],
          ["641", "258", "172 + 86", "0"],
          ["555", "344", "344", "0"],
        ]}
      />
      <p>Обратите внимание на строки с балансом 642 и 641 алмаз. Разница всего в 1 алмаз меняет выбор пакета.</p>
      <p>Если на счёте 642 алмаза, после пополнения на 257 у вас будет ровно 899. При балансе в 641 алмаз такой же пакет увеличит сумму до 898. Для покупки скина по-прежнему будет не хватать 1 алмаза.</p>
      <p>Во втором случае подойдут два пакета на 172 и 86 алмазов. Вместе они дадут 258 алмазов. Получится 641 + 258 = 899, и после покупки скина баланс будет нулевым.</p>
      <p>Если после выбора пакета вы потратили алмазы на другой предмет, пересчитайте недостающую сумму. Допустим, из первоначальных 650 алмазов вы потратили 10. На счёте осталось 640, поэтому теперь нужно докупить 259 алмазов. Обоих рассмотренных ранее вариантов уже недостаточно.</p>
      <h2 id="chegirma-yoki-promo-diamonds-bolsa">Как учесть скидку или Promo Diamonds?</h2>
      <p>Если на скин действует скидка, сначала выясните, сколько алмазов нужно заплатить с её учётом. Вычитайте свой баланс из итоговой цены.</p>
      <p>Допустим, изначально скин стоил 899 алмазов, а теперь в окне покупки указана цена 820 алмазов. На вашем счёте по-прежнему 650 алмазов.</p>
      <CompareTable
        headers={["Расчёт", "По первоначальной цене", "Со скидкой"]}
        rows={[
          ["Цена скина", "899", "820"],
          ["Текущий баланс", "650", "650"],
          ["Сколько не хватает", "249", "170"],
          ["Подходящий пакет", "257", "172"],
          ["Остаток после покупки", "8", "2"],
        ]}
      />
      <p>В этом условном примере благодаря скидке достаточно пакета на 172 алмаза. После пополнения у вас будет 650 + 172 = 822 алмаза. Когда вы потратите 820 алмазов на скин, останется ещё 2.</p>
      <h3>Если у вас есть Promo Diamonds</h3>
      <p>Проверьте в игре, можно ли использовать Promo Diamonds для выбранного скина. Если после применения промоалмазов в окне покупки отображается необходимое количество обычных синих алмазов, вычтите из него свой баланс синих алмазов.</p>
      <p>Не вычитайте автоматически из цены скина весь запас Promo Diamonds. Если заказать пакет до проверки условий скидки и необходимого количества синих алмазов, денег на игровом счёте может не хватить для покупки.</p>
      <h3>Если доступен бонус за первое пополнение</h3>
      <p>Условия двойного бонуса за первую покупку определяет Moonton. GemPay на начисление этого бонуса не влияет.</p>
      <p>Если дополнительный бонус для вашего аккаунта не подтверждён, ориентируйтесь на общее количество алмазов, указанное в пакете. Например, вам не хватает 249 алмазов, а вы покупаете 172 в расчёте на дополнительный бонус. Если его не начислят, придётся докупить ещё 77 алмазов.</p>
      <h2 id="skin-bugun-kerak-bolsa-weekly">Подойдёт ли Weekly Diamond Pass, если скин нужен сегодня?</h2>
      <p>Для покупки сегодня учитывайте только те алмазы, которыми сможете воспользоваться сразу. В GemPay обычные пакеты алмазов, Weekly Diamond Pass и Starlight представлены как отдельные товары.</p>
      <p>Перед покупкой Weekly Diamond Pass изучите его условия в игре. Выясните, сколько алмазов станет доступно сразу после оформления.</p>
      <p>Например, если у вас есть 650 алмазов, для покупки скина за 899 нужно получить ещё как минимум 249 алмазов, доступных для немедленного использования. Если сразу поступит меньше, на сегодняшний день баланса будет недостаточно.</p>
      <p>Если собираетесь купить скин позже, в день покупки снова проверьте его цену и свой баланс. К этому моменту расчёт может измениться.</p>
      <p>Подробнее о выборе между этими вариантами читайте в статье <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">«Weekly Diamond Pass или обычный пакет алмазов»</Link>.</p>
      <h2 id="kerakli-olmosni-somda-qanday-sotib">Как купить нужное количество алмазов за сумы?</h2>
      <p>После выбора пакета откройте свой игровой профиль и найдите User ID и Server ID. Для пополнения Mobile Legends через GemPay понадобятся оба номера.</p>
      <Steps>
        <Step title={"Откройте раздел Mobile Legends"}>перейдите в <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">раздел Mobile Legends в боте GemPay</a>.</Step>
        <Step title={"Введите User ID и Server ID"}>укажите в отдельных полях User ID из 8–9 цифр и четырёхзначный Server ID, который в профиле указан в скобках. Разобраться с номерами поможет инструкция <Link href="/blog/mobile-legends-id-qayerda-server-id">«Где найти ID и Server ID в Mobile Legends?»</Link>.</Step>
        <Step title={"Проверьте ник игрока"}>сравните имя, которое показал бот, с ником в игровом профиле. Если они различаются, перепроверьте оба номера.</Step>
        <Step title={"Выберите пакет"}>если вам не хватает 249 алмазов, сравните цену пакета на 257 алмазов с общей стоимостью пакетов на 172 и 86.</Step>
        <Step title={"Подтвердите оплату"}>воспользуйтесь UzCard, HUMO, Click, Uzum Bank или балансом бота GemPay. Перед подтверждением проверьте количество алмазов, получателя и сумму в сумах.</Step>
        <Step title={"Проверьте баланс"}>после подтверждения оплаты алмазы обычно поступают примерно за 1 минуту. Когда на счёте появится нужная сумма, выберите и купите скин в самой игре.</Step>
      </Steps>
      <p>Для заказа алмазов не нужны пароль, код из SMS, код двухфакторной аутентификации или данные для входа в аккаунты Google, Apple и Facebook.</p>
      <p>Если вы играете на Advance Server, до оплаты уточните возможность пополнения своего аккаунта у <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. У аккаунта на Advance Server другой ID, а перевести алмазы между аккаунтами нельзя.</p>
      <p>Порядок оформления заказа также описан в <Link href="/blog/mobile-legends-olmos-sotib-olish">инструкции по покупке алмазов Mobile Legends</Link>.</p>
      <h2 id="olmos-tushgach-skin-uchun-yetganini">Как проверить, хватит ли алмазов после пополнения?</h2>
      <p>Сложите первоначальный баланс и количество купленных алмазов. Сравните результат с текущим балансом в игре. Пока не закончите проверку, лучше не тратить алмазы на другие предметы. Так будет проще отследить каждое поступление.</p>
      <p>Если вы купили пакет на 257 алмазов, к первоначальным 650 прибавится ещё 257. На счёте должно быть 907 алмазов.</p>
      <p>Если вы оформили два заказа, проверьте поступление каждого пакета отдельно.</p>
      <CompareTable
        headers={["Этап", "Расчёт баланса", "Результат"]}
        rows={[
          ["Первоначальный баланс", "650", "650 алмазов"],
          ["После поступления 172 алмазов", "650 + 172", "822 алмаза"],
          ["После поступления ещё 86 алмазов", "822 + 86", "908 алмазов"],
          ["После покупки скина", "908 − 899", "9 алмазов"],
        ]}
      />
      <p>Если баланс остановился на 822 алмазах, поступление 86 алмазов пока не отображается. Если на счёте 736 алмазов, пакет на 86 уже зачислен и нужно проверить заказ на 172 алмаза.</p>
      <h3>Если один из пакетов не пришёл</h3>
      <p>Сравните ник, User ID и Server ID в обоих заказах. Не оплачивайте пакет повторно, пока не выясните, что произошло с первым платежом.</p>
      <p>Напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа. Сообщите, какой пакет уже поступил, какой ещё ожидаете и сколько алмазов сейчас на балансе.</p>
      <p>По правилам GemPay за невыполненный заказ деньги возвращают в полном объёме в течение 3 рабочих дней. Уже зачисленные на игровой счёт алмазы возврату не подлежат.</p>
      <p>В примере со скином за 899 алмазов и балансом 650 достаточно и 257, и 258 алмазов. Чтобы определить, какой вариант обойдётся дешевле, сравните текущие суммы в боте, доступном со страницы <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">пакетов алмазов Mobile Legends</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "Скин стоит 899 алмазов, у меня есть 650. Сколько минимум нужно докупить?", answer: "Вам не хватает 249 алмазов. Если пополнить баланс пакетом GemPay на 257 алмазов, на счёте будет 907, а после покупки скина останется 8." },
  { question: "Можно ли купить ровно 249 алмазов в Mobile Legends?", answer: "Среди рассмотренных пакетов GemPay варианта на 249 алмазов нет. Актуальный список доступных номиналов проверьте в боте." },
  { question: "Нужно ли прибавлять 23 бонусных алмаза к пакету на 257?", answer: "Нет. В эти 257 алмазов уже входят 234 основных и 23 бонусных. Повторно прибавлять бонус при расчёте баланса не нужно." },
  { question: "Купить 172 и 86 алмазов отдельно дешевле, чем 257 одним пакетом?", answer: "Это зависит от текущих цен в боте. Сложите стоимость двух пакетов в сумах и сравните её с ценой 257 алмазов. При одинаковой стоимости два пакета дадут на 1 алмаз больше." },
  { question: "Какой пакет взять, если на скин не хватает всего 1 алмаза?", answer: "Самый маленький пакет в приведённом списке GemPay содержит 86 алмазов. После пополнения и покупки скина у вас останется 85 алмазов." },
  { question: "Хватит ли пакета на 257 алмазов для скина за 899, если у меня 641 алмаз?", answer: "Нет, получится 641 + 257 = 898 алмазов. Два пакета на 172 и 86 дадут в сумме 258 алмазов, и на счёте будет ровно 899." },
  { question: "Сколько синих алмазов докупить, если у меня есть Promo Diamonds?", answer: "Проверьте, можно ли применить Promo Diamonds к выбранному скину. Из итогового количества синих алмазов, которое требуется в окне покупки, вычтите имеющийся запас синих алмазов." },
  { question: "Можно ли заранее учесть бонус за первое пополнение?", answer: "Дополнительный бонус зависит от условий Moonton. Если его начисление для вашего аккаунта не подтверждено, рассчитывайте только на количество алмазов, указанное в пакете." },
  { question: "Откроется ли выбранный скин автоматически после покупки алмазов через GemPay?", answer: "Нет. GemPay пополняет ваш игровой баланс алмазами. Сам скин вы покупаете в магазине Mobile Legends самостоятельно." },
  { question: "Что делать, если из двух пакетов пришёл только один?", answer: "Вычтите первоначальный баланс из текущего, чтобы определить, какой пакет уже поступил. Отправьте номер недоставленного заказа в @StarsPaymeeSupport и не платите повторно до выяснения обстоятельств." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If a Mobile Legends skin costs 899 diamonds and you already have 650, you’ll need <b>at least 249 more diamonds</b>. Subtract your current balance from the skin’s price. With GemPay’s 257-diamond pack, you’ll have 8 diamonds left after buying the skin. The 172 and 86 packs leave you with 9.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#skin-uchun-olmos-hisoblash-formulasi", label: "How do you calculate how many diamonds you need for a skin?" },
          { href: "#249-olmos-yetishmasa-qaysi-paketni", label: "Which pack should you buy if you’re 249 diamonds short?" },
          { href: "#257-yoki-172-86-olmos", label: "Is it cheaper to buy 257 diamonds or 172 + 86?" },
          { href: "#balans-ozgarsa-qaysi-paket-yetadi", label: "Which pack is enough if your balance changes?" },
          { href: "#chegirma-yoki-promo-diamonds-bolsa", label: "How do discounts and Promo Diamonds affect the calculation?" },
          { href: "#skin-bugun-kerak-bolsa-weekly", label: "Is the Weekly Diamond Pass enough if you want the skin today?" },
          { href: "#kerakli-olmosni-somda-qanday-sotib", label: "How do you buy the diamonds you need in Uzbek soums?" },
          { href: "#olmos-tushgach-skin-uchun-yetganini", label: "How do you check whether you have enough diamonds after topping up?" },
        ]}
      />
      <h2 id="skin-uchun-olmos-hisoblash-formulasi">How do you calculate how many diamonds you need for a skin?</h2>
      <p>Find the skin you want in the Mobile Legends in-game shop. Write down the price displayed when you’re ready to buy it and check your current diamond balance.</p>
      <p><b>Skin price − current balance = diamonds needed.</b></p>
      <p>Here’s a worked example.</p>
      <ul>
        <li>Skin price — 899 diamonds.</li>
        <li>Current balance — 650 diamonds.</li>
        <li>Diamonds needed — 899 − 650 = 249 diamonds.</li>
      </ul>
      <p>You need to add at least 249 diamonds to your account. Use that figure when comparing top-up packs.</p>
      <p>If the result is zero, you have exactly enough diamonds. A negative result means you’ll still have some diamonds left after buying the skin. Either way, you can skip the top-up for this purchase.</p>
      <p>For example, if you have 920 diamonds and buy a skin for 899, your remaining balance will be 920 − 899 = 21 diamonds.</p>
      <Notice label={"Important"}>The 899-diamond price is a hypothetical example. Check the in-game shop for the current price of the skin you want.</Notice>
      <h2 id="249-olmos-yetishmasa-qaysi-paketni">Which pack should you buy if you’re 249 diamonds short?</h2>
      <p>GemPay’s Mobile Legends pack list includes options for 86, 172, 257 and 344 diamonds. Check the bot for availability when placing your order.</p>
      <p>Starting with 650 diamonds, here’s how each option affects your balance.</p>
      <CompareTable
        headers={["Pack", "Diamonds added", "New balance", "Result for an 899-diamond skin"]}
        rows={[
          ["86", "86", "736", "163 diamonds short"],
          ["172", "172", "822", "77 diamonds short"],
          ["257", "257", "907", "8 diamonds left"],
          ["172 + 86", "258", "908", "9 diamonds left"],
          ["344", "344", "994", "95 diamonds left"],
        ]}
      />
      <p>The <b>257-diamond pack</b> is the smallest single pack in the table that covers the shortfall. It brings your balance to 907 diamonds.</p>
      <p>Buying two packs gives you 172 + 86 = 258 diamonds. That’s 1 extra diamond compared with the single 257-diamond pack.</p>
      <p>The 344-diamond pack also covers the purchase. Before choosing it, consider whether you have another use for the 95 diamonds you’ll have left.</p>
      <h3>How do you count bonus diamonds?</h3>
      <p>GemPay includes both base and bonus diamonds in the total displayed for each pack.</p>
      <CompareTable
        headers={["Pack", "Base diamonds", "Bonus diamonds", "Total credited"]}
        rows={[
          ["86", "78", "8", "86"],
          ["172", "156", "16", "172"],
          ["257", "234", "23", "257"],
          ["344", "312", "32", "344"],
        ]}
      />
      <p>For example, a pack marked 234 + 23 adds 257 diamonds to your balance. Adding another 23 to that total would mean counting the bonus twice.</p>
      <p>The same calculation applies when combining packs. The 172 and 86 packs contain 156 + 78 = 234 base diamonds and 16 + 8 = 24 bonus diamonds. That brings the total to 258.</p>
      <p>You can find a breakdown of other packs in the <a href={"https://www.gempay.uz/blog/mobile-legends-olmos-nima-va-paketlar"} target="_blank" rel="noopener noreferrer">Mobile Legends diamonds and packs guide</a>.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="257-yoki-172-86-olmos">Is it cheaper to buy 257 diamonds or 172 + 86?</h2>
      <p>You’ll need the prices of all three packs in Uzbek soums (UZS) to work out which option costs less. <b>The bot displays current prices.</b></p>
      <p>Start by noting the price of the 257-diamond pack. Then add together the prices of the 172 and 86 packs.</p>
      <CompareTable
        headers={["What to compare", "257 diamonds", "172 + 86 diamonds"]}
        rows={[
          ["Total diamonds", "257", "258"],
          ["Number of orders", "1", "2"],
          ["Cost in UZS", "Price of the 257 pack", "Combined price of the 172 and 86 packs"],
          ["Balance after buying the skin", "8 diamonds", "9 diamonds"],
        ]}
      />
      <p>There are three possible outcomes when you compare the prices in the bot.</p>
      <ul>
        <li><b>If the 257 pack costs less</b>, you can cover the shortfall with one order and spend less money.</li>
        <li><b>If 172 + 86 costs less</b>, placing two orders saves you money and leaves you with 1 extra diamond after buying the skin.</li>
        <li><b>If both options cost the same</b>, the two packs give you 1 more diamond for your money. The 257 pack is still enough if you prefer placing a single order.</li>
      </ul>
      <p>To calculate your savings, subtract the lower total from the higher one.</p>
      <h3>How can you compare the cost per 100 diamonds?</h3>
      <p>If you’re considering a larger pack, calculate how much you’d pay in soums for every 100 diamonds.</p>
      <p><b>Cost per 100 diamonds = total payment × 100 ÷ total diamonds received.</b></p>
      <p>For the 257-diamond pack, multiply the price shown in the bot by 100 and divide by 257. For the two-pack option, add both prices first, multiply the result by 100 and divide by 258.</p>
      <p>The 344-diamond pack might have a lower cost per 100 diamonds. Even so, check how much you’d spend in total to get the skin you want.</p>
      <p>If you’re on a limited budget, narrow your choices to the packs that cover the entire shortfall. Compare their total prices and choose the least expensive option.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">View Mobile Legends diamond packs</a></p>
      <h2 id="balans-ozgarsa-qaysi-paket-yetadi">Which pack is enough if your balance changes?</h2>
      <p>Let’s keep the example skin price at 899 diamonds. The table shows how your starting balance affects which pack will cover the purchase.</p>
      <CompareTable
        headers={["Current balance", "Diamonds needed", "An option that covers the cost", "Diamonds left after purchase"]}
        rows={[
          ["899", "0", "No pack needed", "0"],
          ["898", "1", "86", "85"],
          ["813", "86", "86", "0"],
          ["727", "172", "172", "0"],
          ["650", "249", "257", "8"],
          ["642", "257", "257", "0"],
          ["641", "258", "172 + 86", "0"],
          ["555", "344", "344", "0"],
        ]}
      />
      <p>Look at the rows for 642 and 641 diamonds. A difference of just 1 diamond changes which pack is enough.</p>
      <p>With 642 diamonds, adding 257 brings your balance to exactly 899. If you start with 641, the same pack brings you to 898. You’re still 1 diamond short.</p>
      <p>In the second case, combining the 172 and 86 packs gives you 258 diamonds. Your balance reaches 641 + 258 = 899 diamonds, leaving you with zero after the purchase.</p>
      <p>Recalculate if you spend any diamonds after choosing a pack. For example, spending 10 of your original 650 diamonds leaves you with 640. You now need 259 diamonds, so neither of the two options you compared earlier will be enough.</p>
      <h2 id="chegirma-yoki-promo-diamonds-bolsa">How do discounts and Promo Diamonds affect the calculation?</h2>
      <p>If the skin is discounted, check how many diamonds you’ll actually need to spend. Use that final price to calculate your shortfall.</p>
      <p>Suppose a skin originally priced at 899 diamonds shows a final price of 820 diamonds on the purchase screen. Your balance is still 650 diamonds.</p>
      <CompareTable
        headers={["Calculation", "Original price", "Discounted price"]}
        rows={[
          ["Skin price", "899", "820"],
          ["Current balance", "650", "650"],
          ["Diamonds needed", "249", "170"],
          ["A pack that covers the cost", "257", "172"],
          ["Diamonds left after purchase", "8", "2"],
        ]}
      />
      <p>In this hypothetical example, the discount makes the 172-diamond pack sufficient. Your balance reaches 650 + 172 = 822 diamonds. After spending 820 on the skin, you have 2 left.</p>
      <h3>If you have Promo Diamonds</h3>
      <p>Check in the game whether you can use Promo Diamonds for the skin you’ve selected. If the purchase screen shows how many regular blue diamonds you’ll need after applying the promotion, subtract your existing blue diamond balance from that amount.</p>
      <p>Avoid automatically deducting your entire Promo Diamond balance from the skin’s price. You could end up short if you order a pack before checking the offer’s conditions and the number of blue diamonds required.</p>
      <h3>If you’re eligible for a first-purchase bonus</h3>
      <p>Moonton determines eligibility for the double-diamond bonus on a first purchase. GemPay has no control over that bonus.</p>
      <p>Unless you’ve confirmed that your account qualifies, base your calculation on the total displayed for the pack. For example, if you need 249 diamonds and buy the 172 pack expecting an extra bonus, you’ll still be 77 diamonds short if that bonus doesn’t arrive.</p>
      <h2 id="skin-bugun-kerak-bolsa-weekly">Is the Weekly Diamond Pass enough if you want the skin today?</h2>
      <p>For a purchase you plan to make today, count only the diamonds you can spend today. GemPay lists the Weekly Diamond Pass, Starlight and regular diamond packs as separate products.</p>
      <p>Before choosing a pass, check its terms in the game. Find out how many diamonds you’ll be able to use immediately after purchasing it.</p>
      <p>For example, with 650 diamonds in your account, you need at least 249 additional diamonds available to spend now to buy an 899-diamond skin. Anything less leaves you short for today’s purchase.</p>
      <p>If you plan to buy the skin later, check its price and your balance again on the day. Today’s calculation may no longer apply.</p>
      <p>The <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Weekly Diamond Pass vs. regular diamond packs guide</Link> explains how to decide which product suits your plans.</p>
      <h2 id="kerakli-olmosni-somda-qanday-sotib">How do you buy the diamonds you need in Uzbek soums?</h2>
      <p>Once you’ve chosen a pack, find your User ID and Server ID in your Mobile Legends profile. GemPay needs both numbers to deliver your diamonds.</p>
      <Steps>
        <Step title={"Open the Mobile Legends section"}>go to <a href={"https://t.me/Gempayuz_bot?start=g_mlbb_global"} target="_blank" rel="noopener noreferrer">Mobile Legends in the GemPay bot</a>.</Step>
        <Step title={"Enter your User ID and Server ID"}>enter your 8–9 digit User ID and the 4-digit Server ID shown in parentheses into their respective fields. The <Link href="/blog/mobile-legends-id-qayerda-server-id">guide to finding your Mobile Legends User ID and Server ID</Link> explains how to tell them apart.</Step>
        <Step title={"Check your in-game name"}>compare the nickname displayed by the bot with the name on your game profile. If they don’t match, check both ID numbers again.</Step>
        <Step title={"Choose a pack"}>if you’re 249 diamonds short, compare the price of the 257 pack with the combined price of the 172 and 86 packs.</Step>
        <Step title={"Confirm your payment"}>use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Check the number of diamonds, the recipient and the total in soums before confirming.</Step>
        <Step title={"Check your balance"}>diamonds usually arrive about 1 minute after payment confirmation. Once you have enough, select and purchase the skin yourself in the game.</Step>
      </Steps>
      <p>You don’t need to provide a password, SMS code, two-factor authentication code or login details for your Google, Apple or Facebook account to order diamonds.</p>
      <p>If you play on the Advance Server, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before paying to check whether your account can receive the top-up. Advance Server accounts have different IDs, and diamonds can’t be transferred between accounts.</p>
      <p>The <Link href="/blog/oyin-hisobini-toldirish">game account top-up guide</Link> also covers the ordering process.</p>
      <h2 id="olmos-tushgach-skin-uchun-yetganini">How do you check whether you have enough diamonds after topping up?</h2>
      <p>Compare your new balance with the sum of your starting balance and the diamonds you purchased. Waiting until you’ve checked each top-up before spending diamonds on other items makes it easier to track what arrived.</p>
      <p>If you bought the 257-diamond pack, your original balance of 650 should increase by 257. You should now have 907 diamonds.</p>
      <p>If you bought two packs, check the result of each order separately.</p>
      <CompareTable
        headers={["Stage", "Balance calculation", "Result"]}
        rows={[
          ["Starting balance", "650", "650 diamonds"],
          ["After receiving 172 diamonds", "650 + 172", "822 diamonds"],
          ["After receiving another 86 diamonds", "822 + 86", "908 diamonds"],
          ["After buying the skin", "908 − 899", "9 diamonds"],
        ]}
      />
      <p>If your balance stays at 822, the 86-diamond top-up hasn’t appeared yet. If your balance is 736, you’ve received the 86 diamonds and should check the 172-diamond order.</p>
      <h3>If one of the packs hasn’t arrived</h3>
      <p>Compare the nickname, User ID and Server ID on both orders. Hold off on making another payment until you’ve confirmed what happened to the missing top-up.</p>
      <p>Contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with the order number. Include which pack arrived, which one is missing and your current diamond balance.</p>
      <p>Under GemPay’s rules, unfulfilled orders receive a full refund within 3 business days. Diamonds already credited to an account are non-refundable.</p>
      <p>In the example with an 899-diamond skin and a starting balance of 650, both 257 and 258 diamonds cover the purchase. You can compare the current totals in the bot through the <a href={"https://www.gempay.uz/oyinlar/mobile-legends"} target="_blank" rel="noopener noreferrer">Mobile Legends diamond packs page</a> to see which option costs less.</p>
    </>
  );
}

const faqEn = [
  { question: "The skin costs 899 diamonds and I have 650. What’s the minimum I need to add?", answer: "You’re 249 diamonds short. GemPay’s 257-diamond pack would bring your balance to 907, leaving you with 8 diamonds after buying the skin." },
  { question: "Can I buy exactly 249 diamonds in Mobile Legends?", answer: "The GemPay packs listed here don’t include a 249-diamond option. Check the bot for the latest selection." },
  { question: "Should I add the 23 bonus diamonds on top of the 257-diamond pack?", answer: "No. The 234 base diamonds and 23 bonus diamonds already add up to 257. Count that total once when calculating your new balance." },
  { question: "Is buying 172 and 86 diamonds separately cheaper than buying 257?", answer: "It depends on the current prices in the bot. Add the two smaller packs’ prices in soums and compare the result with the price of the 257 pack. If the totals are equal, the two packs give you 1 extra diamond." },
  { question: "Which pack should I choose if I’m only 1 diamond short?", answer: "The smallest GemPay pack listed here contains 86 diamonds. It covers the missing diamond and leaves you with 85 after buying the skin." },
  { question: "Will 257 diamonds be enough for an 899-diamond skin if I have 641?", answer: "No, because 641 + 257 = 898 diamonds. The 172 and 86 packs give you 258 in total, bringing your balance to exactly 899." },
  { question: "How many blue diamonds do I need if I have Promo Diamonds?", answer: "Check whether the selected skin qualifies for the promotion. Then subtract your current blue diamond balance from the final number of blue diamonds required on the purchase screen." },
  { question: "Can I include the first-purchase bonus in my calculation?", answer: "Moonton determines whether you qualify for the extra bonus. Until eligibility is confirmed for your account, use the pack’s advertised total in your calculation." },
  { question: "Will buying diamonds through GemPay automatically unlock my chosen skin?", answer: "No. GemPay credits diamonds to your game account. You’ll need to buy the skin yourself in the Mobile Legends shop." },
  { question: "What should I do if only one of my two packs arrives?", answer: "Subtract your starting balance from your current balance to identify which pack arrived. Send the missing order’s number to @StarsPaymeeSupport and wait for clarification before paying again." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 291,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  keywords: ["skin uchun olmos hisoblash","Mobile Legends skin narxi","MLBB skin qancha almaz","899 olmoslik skin uchun qancha kerak","Mobile Legends 257 olmos narxi","172 va 86 olmos necha so‘m","Mobile Legends olmos hisoblash","MLBB skin uchun qancha olmos yetmaydi","сколько алмазов нужно на скин MLBB","как рассчитать алмазы на скин Mobile Legends","257 алмазов MLBB цена в сумах","сколько не хватает алмазов на скин за 899"],
  howToSteps: [
    { name: "Mobile Legends bo‘limini oching", text: "GemPay botining Mobile Legends bo‘limiga kiring." },
    { name: "User ID va Server ID’ni kiriting", text: "profilingizdagi 8–9 raqamli User ID hamda qavs ichidagi 4 raqamli Server ID’ni alohida maydonlarga yozing. Raqamlarni ajratish uchun Mobile Legends ID va Server ID qayerda? qo‘llanmasidan foydalanishingiz mumkin." },
    { name: "O‘yinchi nikini tekshiring", text: "bot ko‘rsatgan nikni profilingizdagi ism bilan solishtiring. Mos kelmasa, ikkala raqamni qayta tekshiring." },
    { name: "Paketni tanlang", text: "249 olmos yetishmayotgan bo‘lsa, 257 olmoslik paket narxini 172 va 86 olmoslik paketlarning jami narxi bilan solishtiring." },
    { name: "To‘lovni tasdiqlang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning. Tasdiqlashdan oldin olmos miqdori, oluvchi va so‘mdagi summani tekshiring." },
    { name: "Balansni tekshiring", text: "to‘lov tasdiqlangach, olmos odatda taxminan 1 daqiqada tushadi. Kerakli miqdor tushganidan keyin skinni o‘yin ichida o‘zingiz tanlab olasiz." },
  ],
  locales: {
    uz: {
      title: "Skin uchun olmos hisoblash — 899 ga qancha yetmaydi?",
      excerpt: "899 olmoslik skin uchun balansingizda 650 olmos bo‘lsa, yana 249 olmos kerak. 257 va 172 + 86 olmoslik paketlarni so‘mdagi jami xarajat va xariddan keyingi qoldiq bo‘yicha solishtiring.",
      metaTitle: "Skin uchun olmos hisoblash — 899 ga qancha yetmaydi?",
      metaDescription: "899 olmoslik skin uchun balansingizda 650 olmos bo‘lsa, yana 249 olmos kerak. 257 va 172 + 86 olmoslik paketlarni so‘mdagi jami xarajat va xariddan keyingi…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Скин за 899 алмазов в Mobile Legends — сколько докупить?",
      excerpt: "Если скин стоит 899 алмазов, а на балансе 650, вам не хватает 249 алмазов. Сравните пакет на 257 алмазов с двумя пакетами на 172 и 86 по общей стоимости в сумах и остатку после покупки.",
      metaTitle: "Скин за 899 алмазов в Mobile Legends — сколько докупить?",
      metaDescription: "Если скин стоит 899 алмазов, а на балансе 650, вам не хватает 249 алмазов. Сравните пакет на 257 алмазов с двумя пакетами на 172 и 86 по общей стоимости в…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "How Many More Diamonds for an 899-Diamond MLBB Skin?",
      excerpt: "If an MLBB skin costs 899 diamonds and you have 650, you need 249 more. Compare the 257 and 172 + 86 packs by total cost in Uzbek soums and how many diamonds you’ll have left.",
      metaTitle: "How Many More Diamonds for an 899-Diamond MLBB Skin?",
      metaDescription: "If an MLBB skin costs 899 diamonds and you have 650, you need 249 more. Compare the 257 and 172 + 86 packs by total cost in Uzbek soums and how many diamonds…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
