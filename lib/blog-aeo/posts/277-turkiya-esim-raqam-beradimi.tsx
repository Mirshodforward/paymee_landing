import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "turkiya-esim-raqam-beradimi";

/**
 * Turkiya eSIM raqam beradimi: +90 raqam va qo‘ng‘iroq qachon bo‘ladi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-13): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Istanbulga ketayotgan sayohatchi Turkiya eSIM paketi internet bilan birga +90 turk raqami va qo'ng'iroqni ham berishini bilmoqchi. U «turkiya esim raqam beradimi» yoki «+90 nomer olish» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-13):
 *   https://support.apple.com/en-us/118227
 *   https://support.apple.com/en-us/109317
 *   https://support.google.com/pixelphone/answer/9449293?hl=en
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Turkiya eSIM raqam beradimi? Faqat paket kartasida «qo‘ng‘iroq + SMS» belgisi bo‘lsa beradi. Istanbulda taksi, xarita va Telegram uchun faqat internetli paket yetadi. Mehmonxona sizga oddiy telefondan qo‘ng‘iroq qilishi kerak bo‘lsa, StarsPaymee Mini App’ida GB bilan birga shu belgi bor paketni oling. Belgi bo‘lmasa, raqam ham yo‘q. +90 kodi kartada ko‘rinmasa, @StarsPaymeeSupport’dan aniqlang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#turkiya-esim-raqam-beradimi-yoki", label: "Turkiya eSIM raqam beradimi yoki faqat internetmi?" },
          { href: "#turkiya-5-gb-7-kun", label: "«Turkiya · 5 GB · 7 kun» yozuvi nimani bildiradi?" },
          { href: "#ikki-paket-kartasi-yonma-yon", label: "Ikki paket kartasi yonma-yon: faqat internet va raqamli paket" },
          { href: "#istanbulda-qaysi-paket-yetadi-taksi", label: "Istanbulda qaysi paket yetadi: taksi, mehmonxona, bank SMS’i" },
          { href: "#ikki-raqam-bitta-telefonda-qanday", label: "Ikki raqam bitta telefonda qanday ishlaydi?" },
          { href: "#telefonim-turkiya-esimini-qabul-qiladimi", label: "Telefonim Turkiya eSIM’ini qabul qiladimi?" },
          { href: "#starspaymee-mini-appida-turkiya-paketini", label: "StarsPaymee Mini App’ida Turkiya paketini qanday tanlash kerak?" },
          { href: "#istanbulga-yetganda-nimani-yoqish-kerak", label: "Istanbulga yetganda nimani yoqish kerak?" },
          { href: "#qanday-xatolar-raqamsiz-qolishga-olib", label: "Qanday xatolar raqamsiz qolishga olib keladi?" },
        ]}
      />
      <h2 id="turkiya-esim-raqam-beradimi-yoki">Turkiya eSIM raqam beradimi yoki faqat internetmi?</h2>
      <p>Safar uchun eSIM ikki xil bo‘ladi. Biri faqat internet beradi. Ikkinchisida internetdan tashqari telefon raqami ham bo‘ladi.</p>
      <p>Apple ham shunday deydi: ko‘p travel eSIM rejalarida mahalliy telefon raqami bor, lekin hammasida emas (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>, tekshirilgan: 2026-12-13). App Store’da faqat internet beradigan (data-only) eSIM ilovalari ham ko‘p.</p>
      <p>StarsPaymee Mini App’ida bu farq paket kartasidagi bitta belgida ko‘rinadi: «qo‘ng‘iroq + SMS». Belgi bo‘lmasa, paket faqat internet beradi. Unda raqam ham, qo‘ng‘iroq ham, SMS ham yo‘q.</p>
      <p>«+90 nomer olish» deb qidirayotgan bo‘lsangiz, bir narsani unutmang. Apple sahifasida faqat «local phone number» (mahalliy raqam) deyilgan. Aynan +90 kodi berilishi rasmiy manbada tasdiqlanmagan. Shuning uchun bu maqola «+90 albatta beriladi» demaydi. Kod kartada yozilmagan bo‘lsa, buyurtmadan oldin @StarsPaymeeSupport’dan so‘rang.</p>
      <h2 id="turkiya-5-gb-7-kun">«Turkiya · 5 GB · 7 kun» yozuvi nimani bildiradi?</h2>
      <p>Paket kartasidagi har bir maydon alohida narsani bildiradi. Ularni bittadan o‘qing:</p>
      <ul>
        <li><b>Qamrov</b> — «Turkiya» yoki ko‘p davlatli paketda «… ta davlatda». Internet shu yerda ishlaydi.</li>
        <li><b>Internet hajmi</b> — GB yoki «Cheksiz». Cheksiz paketda «… GB dan keyin tezlik pasayadi» degan izoh bo‘ladi. Shu chegarani ham o‘qing.</li>
        <li><b>Muddat</b> — «… kun». Muddat qachon boshlanishi (xarid kunidanmi yoki Turkiyada tarmoqqa ulangandanmi) kartada ko‘rinmaydi. Uni @StarsPaymeeSupport’dan aniqlang.</li>
        <li><b>«qo‘ng‘iroq + SMS» belgisi</b> — bo‘lsa, paketda aloqa xizmati bor. Bo‘lmasa, paket faqat internet uchun.</li>
        <li><b>Narx</b> — «Sotib olish · … so‘m» tugmasida. Narx Mini App’dagi paket kartasida ko‘rsatiladi.</li>
      </ul>
      <p>Misol (shartli, haqiqiy lot emas): «Turkiya · 5 GB · 7 kun». Bu Turkiyada 7 kun ichida 5 GB internet ishlatish mumkinligini bildiradi. Bu yozuv raqam berilishini bildirmaydi.</p>
      <p>Ikki paketni narxi bo‘yicha solishtirish uchun oddiy formula bor: <b>narx ÷ GB = 1 GB narxi</b>. Masalan, shartli A paket X so‘m turib 5 GB bersa, 1 GB X/5 so‘mga tushadi. Raqamli paketni solishtirganda faqat GB’ga qaramang: unda internetdan tashqari aloqa xizmati ham bor.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="ikki-paket-kartasi-yonma-yon">Ikki paket kartasi yonma-yon: faqat internet va raqamli paket</h2>
      <p>Quyida ikki shartli karta bor. Ular kartani o‘qishni o‘rgatish uchun berilgan misol, katalogdagi aniq lot emas.</p>
      <CompareTable
        headers={["Maydon", "A karta: «Turkiya · 5 GB · 7 kun»", "B karta: Turkiya, «qo‘ng‘iroq + SMS» belgili"]}
        rows={[
          ["Qamrov", "Turkiya", "Turkiya (kartada qanday yozilgan bo‘lsa)"],
          ["Raqam bormi", "Yo‘q", "Belgi aloqa xizmati borligini bildiradi"],
          ["Raqam kodi", "Yo‘q", "Kartada yozilmagan bo‘lsa, @StarsPaymeeSupport’dan aniqlang"],
          ["Kiruvchi qo‘ng‘iroq", "Yo‘q", "Kartada yozilmagan bo‘lsa, aniqlang"],
          ["Chiquvchi qo‘ng‘iroq", "Yo‘q", "Kartada yozilmagan bo‘lsa, aniqlang"],
          ["SMS", "Yo‘q", "Kiruvchi va chiquvchi SMS shartini aniqlang"],
          ["Internet", "5 GB", "Kartadagi GB"],
          ["Muddat", "7 kun", "Kartadagi «… kun»"],
          ["Telegram, xarita, taksi ilovasi", "Ishlaydi (internet orqali)", "Ishlaydi (internet orqali)"],
        ]}
      />
      <p>A paketda Telegram yozishmalari ham, Telegram qo‘ng‘iroqlari ham ishlaydi, chunki ular internet orqali bo‘ladi. Lekin oddiy telefondan sizga qo‘ng‘iroq qilish uchun raqam yo‘q.</p>
      <p>B paketdagi belgi faqat aloqa xizmati borligini bildiradi. Kod, kiruvchi va chiquvchi qo‘ng‘iroq hamda SMS shartlari rasmiy manbada tasdiqlanmagan. Shuning uchun jadvalda ular «aniqlang» deb qoldirildi.</p>
      <h2 id="istanbulda-qaysi-paket-yetadi-taksi">Istanbulda qaysi paket yetadi: taksi, mehmonxona, bank SMS’i</h2>
      <p>Avval safarda nima qilishingizni aniqlang. Keyin paketni shunga qarab tanlang.</p>
      <CompareTable
        headers={["Vaziyat", "Nima kerak", "Qaysi paket yetadi"]}
        rows={[
          ["Aeroportdan mehmonxonagacha taksi ilovasi va xarita", "Mobil internet", "Faqat internetli paket"],
          ["Mehmonxona bilan Telegram’da yozishish yoki qo‘ng‘iroq", "Mobil internet", "Faqat internetli paket"],
          ["Mehmonxona yoki gid oddiy telefondan sizga qo‘ng‘iroq qiladi", "Mahalliy raqam va kiruvchi qo‘ng‘iroq", "«qo‘ng‘iroq + SMS» belgili paket, kiruvchi qo‘ng‘iroqni oldindan aniqlang"],
          ["Siz turk raqamiga oddiy qo‘ng‘iroq qilasiz", "Chiquvchi qo‘ng‘iroq", "Belgili paket, chiquvchi qo‘ng‘iroq shartini aniqlang"],
          ["Bankdan SMS kodi keladi", "Kod qaysi raqamga kelsa, o‘sha liniya", "Travel eSIM emas, +998 liniyasi"],
        ]}
      />
      <p>Bank kodlari uchun +998 liniyasini o‘chirmang. iPhone’da ikkala liniya yoqiq bo‘lsa, internet travel eSIM’dan ishlaydi (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>). Dual SIM’da esa ikkala raqam bilan qo‘ng‘iroq va SMS qabul qilish mumkin (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</p>
      <p>Ikkita ogohlantirish bor. Birinchisi: uydagi liniya uchun rouming to‘lovi chiqishi mumkin. Narxini oldindan o‘z operatoringizdan so‘rang. Ikkinchisi: bank yoki boshqa servis SMS kodi xorijiy yoki virtual raqamga kelishi kafolatlanmaydi. Bankka travel eSIM raqamini bermang.</p>
      <p>Faqat travel eSIM yoqilgan bo‘lsa ham, iPhone’da FaceTime va iMessage uydagi raqamda ishlayveradi.</p>
      <h2 id="ikki-raqam-bitta-telefonda-qanday">Ikki raqam bitta telefonda qanday ishlaydi?</h2>
      <p>Raqamli paket olsangiz, telefonda ikkita liniya bo‘ladi: o‘zbek liniyasi va Turkiya eSIM’i. Ular quyidagicha ishlaydi.</p>
      <ul>
        <li><b>iPhone’da</b> Dual SIM ikkita faol raqam bilan qo‘ng‘iroq qilish, qo‘ng‘iroq qabul qilish va SMS yuborib-olish imkonini beradi. Ikkala raqam ham oddiy va FaceTime qo‘ng‘iroqlarini qila oladi.</li>
        <li><b>Internet bitta liniyada</b> ishlaydi: bir vaqtda faqat bitta raqam mobil internetdan foydalanadi. Xabarni esa istalgan raqamdan yuborish mumkin (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</li>
        <li><b>Pixel’da</b> internet, qo‘ng‘iroq va SMS uchun qaysi SIM ishlatilishini o‘zingiz tanlaysiz. Internet uchun faqat bitta SIM asosiy bo‘la oladi. Ikkala SIM’da bir vaqtda qo‘ng‘iroq qilish faqat mos modellarda ishlaydi, hamma telefonda emas (<a href={"https://support.google.com/pixelphone/answer/9449293?hl=en"} target="_blank" rel="noopener noreferrer">Pixel Phone Help</a>).</li>
        <li><b>Rouming</b> eSIM bilan ham fizik SIM bilan bo‘lgani kabi ishlaydi.</li>
        <li><b>Liniyalarga nom bering</b>. Apple ikkinchi rejani yoqqach shunday qilishni tavsiya qiladi. Masalan, «UZ» va «Turkiya». Shunda qo‘ng‘iroq qaysi raqamdan ketayotganini adashtirmaysiz.</li>
      </ul>
      <h2 id="telefonim-turkiya-esimini-qabul-qiladimi">Telefonim Turkiya eSIM’ini qabul qiladimi?</h2>
      <p>Mini App talabi aniq: telefon eSIM’ni qo‘llab-quvvatlashi kerak (iPhone XS va yangiroq, Pixel 3+, Samsung S20+ va boshqalar). Telefon operator tomonidan bloklanmagan ham bo‘lishi kerak. Apple ham travel eSIM uchun iPhone operatorga bog‘lanmagan bo‘lishi shart deydi.</p>
      <p>iPhone’da buni shunday tekshirasiz:</p>
      <Steps>
        <Step title={"Settings’ni oching"}>Apple qo‘llanmasida ko‘rsatilgan bo‘limdan Carrier Lock qatorini toping.</Step>
        <Step title={"Yozuvni o‘qing"}>«No SIM Restrictions» yozilgan bo‘lsa, iPhone qulfdan chiqarilgan (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"Boshqa yozuv chiqsa"}>eSIM sotib olishdan oldin telefon sotuvchisi yoki operatordan so‘rang.</Step>
      </Steps>
      <p>Android’da operator qulfini qayerdan ko‘rish bu maqolada tasdiqlanmagan. Shubhangiz bo‘lsa, xariddan oldin sotuvchi yoki operatordan so‘rang.</p>
      <h2 id="starspaymee-mini-appida-turkiya-paketini">StarsPaymee Mini App’ida Turkiya paketini qanday tanlash kerak?</h2>
      <p>eSIM uchun @username kerak emas: eSIM o‘z telefoningizga o‘rnatiladi. Tartib quyidagicha:</p>
      <Steps>
        <Step title={"Botni oching"}>@StarsPaymee_bot, keyin Mini App’dagi «eSIM — xorijda internet» bo‘limi.</Step>
        <Step title={"Davlatni tanlang"}>«Davlatlar» ro‘yxatidan Turkiyani toping. Safarda boshqa davlatlar ham bo‘lsa, «Mintaqalar va global» bo‘limini oching.</Step>
        <Step title={"Kartani o‘qing"}>GB, kun, «qo‘ng‘iroq + SMS» belgisi va «Sotib olish · … so‘m» narxi.</Step>
        <Step title={"Kartada yo‘q shartni so‘rang"}>raqam kodi, operator, top-up, hotspot va muddat qachon boshlanishi. Kartada ko‘rinmasa, buyurtmadan oldin @StarsPaymeeSupport’ga yozing.</Step>
        <Step title={"To‘lov usulini tanlang"}>«QR code bilan to‘lash» (faqat UzCard/HUMO, usul haqisiz), Click SuperApp, Payme, Uzum Bank yoki Paynet (usul haqi tasdiqlash oynasida alohida qatorda chiqadi) yoki «Balansdan to‘lash» (haqsiz).</Step>
        <Step title={"Holatni kuzating"}>«To‘lov kutilmoqda» → «eSIM tayyorlanmoqda…» (odatda bir necha soniya) → «Tayyor». eSIM tayyor bo‘lgach, shu sahifada va bot xabarida chiqadi.</Step>
      </Steps>
      <p>QR bilan to‘laganda QR’ni saqlang. Keyin istalgan bank ilovasidagi QR skaner orqali «Galereya»dan oching. Aynan ko‘rsatilgan summani to‘lang, boshqa summa avtomatik topilmaydi. QR muddati tugasa, u bilan to‘lab bo‘lmaydi, yangi buyurtma oching.</p>
      <p>Boshqa holatlar ham bo‘lishi mumkin. «Buyurtma tekshirilmoqda» chiqsa, provayder javobi kechikkan, operator buyurtmani tekshiradi. «Pul balansingizga qaytarildi» chiqsa, eSIM’ni rasmiylashtirib bo‘lmagan. Olingan eSIM’lar «Mening eSIM’larim» bo‘limida turadi.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">eSIM paketlarini ko‘rish</a></p>
      <h2 id="istanbulga-yetganda-nimani-yoqish-kerak">Istanbulga yetganda nimani yoqish kerak?</h2>
      <p>eSIM’ni safardan oldin, Wi-Fi bor joyda o‘rnating. Mini App uch usulni taklif qiladi:</p>
      <ul>
        <li>«Shu telefon»: havola ochilgach, telefon «eSIM qo‘shish» oynasini o‘zi ko‘rsatadi.</li>
        <li>«QR-kod»: kod boshqa telefon yoki ekrandan skanerlanadi. O‘z ekraningizni skanerlab bo‘lmaydi.</li>
        <li>«Qo‘lda»: SM-DP+ manzili va Aktivatsiya kodi kiritiladi.</li>
      </ul>
      <p>iPhone’da xarid paytida eSIM uyda yoki safarda ishlatilishi so‘ralishi mumkin. Turkiyaga yetgach, quyidagilarni qiling:</p>
      <Steps>
        <Step title={"Travel eSIM’ni yoqing"}><b>Turn On Travel eSIM</b> tugmasini bosing.</Step>
        <Step title={"Rejimni tanlang"}><b>Travel eSIM Only</b> (faqat travel eSIM) yoki <b>Travel eSIM and Current eSIM</b> (travel eSIM va joriy eSIM). Bank SMS’i kerak bo‘lsa, ikkinchisini tanlang.</Step>
        <Step title={"Internet liniyasini tekshiring"}><b>Cellular → Cellular Data</b> menyusida Turkiya liniyasini tanlang (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"Mobil internet va roumingni yoqing"}>Mini App maslahatiga ko‘ra, ikkalasi shu eSIM liniyasi uchun yoqiladi.</Step>
        <Step title={"Qoldiqni kuzating"}>Mini App’da «Internet qoldig‘i» → «Tekshirish» tugmasini bosing.</Step>
      </Steps>
      <p>Pixel’da internet uchun qaysi SIM ishlatilishini sozlamalarda o‘zingiz tanlaysiz. Turkiya eSIM’ini internet uchun asosiy qilib qo‘ying.</p>
      <p>Qaytgach, iPhone travel eSIM’ni o‘zi o‘chirib, uydagi SIM’ni qayta yoqadi. Ishlatilmayotgan travel liniyalarini o‘chirib qo‘ying. Lekin eSIM’ni telefondan butunlay o‘chirib yubormang: uni qayta o‘rnatib bo‘lmasligi mumkin.</p>
      <h2 id="qanday-xatolar-raqamsiz-qolishga-olib">Qanday xatolar raqamsiz qolishga olib keladi?</h2>
      <p>Ko‘p uchraydigan xatolar:</p>
      <ul>
        <li><b>Nomni raqam deb o‘ylash.</b> Kartada «Turkiya» deb yozilgani raqam berilishini bildirmaydi. «qo‘ng‘iroq + SMS» belgisi bo‘lmasa, raqam yo‘q.</li>
        <li><b>Kodni taxmin qilish.</b> Belgi bor, lekin kod yozilmagan bo‘lsa, «+90 bo‘lsa kerak» deb mehmonxonaga raqam bermang. Avval support’dan aniqlang.</li>
        <li><b>Kiruvchi qo‘ng‘iroqni tekshirmaslik.</b> Mehmonxona sizga qo‘ng‘iroq qilishi kerak bo‘lsa, kiruvchi qo‘ng‘iroq bor-yo‘qligini oldindan so‘rang.</li>
        <li><b>+998 liniyasini o‘chirib qo‘yish.</b> Bank kodlari o‘zbek raqamiga keladi. <b>Travel eSIM Only</b> rejimida u liniya o‘chiq turadi.</li>
        <li><b>Telegram virtual raqamini eSIM bilan adashtirish.</b> Mini App’dagi «Virtual raqam» faqat Telegram akkaunti uchun. U eSIM emas va mobil aloqa bermaydi. Batafsil: <Link href="/blog/telegram-raqam-sotib-olish">Telegram uchun virtual raqam</Link>. Safarda Telegram kodi kelmay qolsa: <Link href="/blog/telegram-sms-kod-kelmayotganda">Telegram SMS kodi kelmayotganda</Link>.</li>
      </ul>
      <Notice label={"Muhim"}>eSIM’ning aktivatsiya kodi va QR’ini hech kimga bermang. To‘lov paytida karta ma’lumotini qanday himoya qilish haqida: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link>. Servisni tekshirib ko‘rmoqchi bo‘lsangiz: <Link href="/blog/starspaymee-ishonchli-xavfsizmi">StarsPaymee ishonchlimi</Link>.</Notice>
      <p>Muammo chiqsa, @StarsPaymeeSupport’ga buyurtma raqami bilan yozing. Paketni tanlashga tayyor bo‘lsangiz, @StarsPaymee_bot’dagi «eSIM — xorijda internet» bo‘limini oching: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">eSIM paketlarini ko‘rish</a>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone – Apple Support" },
          { href: "https://support.apple.com/en-us/109317", label: "Using Dual SIM with an eSIM – Apple Support" },
          { href: "https://support.google.com/pixelphone/answer/9449293?hl=en", label: "How to use dual SIMs on your Google Pixel phone – Pixel Phone Help" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Istanbulda taksiga internet ham, mehmonxonaga qo‘ng‘iroq qilish uchun turk raqami ham kerak. Bitta paket yetadimi?", answer: "Yetishi mumkin, agar paket kartasida GB bilan birga «qo‘ng‘iroq + SMS» belgisi bo‘lsa. Kiruvchi qo‘ng‘iroq va raqam kodini buyurtmadan oldin @StarsPaymeeSupport’dan so‘rang." },
  { question: "Turkiya eSIM’ida +90 raqami albatta beriladimi?", answer: "Yo‘q, bunday va’da yo‘q. Apple faqat ko‘p rejalarda mahalliy raqam borligini aytadi. Aniq kodni kartadan yoki StarsPaymee yordam xizmatidan bilasiz." },
  { question: "Paket kartasida «qo‘ng‘iroq + SMS» belgisi bo‘lmasa, menga qo‘ng‘iroq qilish mumkinmi?", answer: "Oddiy telefondan qo‘ng‘iroq qilib bo‘lmaydi, chunki bunday paketda raqam yo‘q. Internet orqali ishlaydigan Telegram qo‘ng‘irog‘i esa ishlayveradi." },
  { question: "Faqat internetli eSIM bilan Telegram’da qo‘ng‘iroq qila olamanmi?", answer: "Ha, Telegram qo‘ng‘iroqlari mobil internet orqali bo‘ladi. Suhbatdoshingizda ham Telegram bo‘lishi kerak." },
  { question: "Turkiya eSIM’ini yoqsam, +998 raqamimga bank SMS’i kelaveradimi?", answer: "Ikkala liniyani yoqiq qoldirsangiz, telefon ikkala raqamda SMS qabul qila oladi. Rouming shartlarini safardan oldin o‘z operatoringizdan so‘rang." },
  { question: "Turkiyada o‘zbek raqamimga rouming to‘lovi chiqadimi?", answer: "Chiqishi mumkin: Apple ham uydagi liniya uchun rouming haqi bo‘lishi mumkinligini ogohlantiradi. Aniq narxni faqat o‘z operatoringiz aytadi." },
  { question: "Bir haftalik Istanbul safariga 5 GB yetadimi?", answer: "Bu kuniga qancha internet ishlatishingizga bog‘liq. Kunlik sarfni safar kunlariga ko‘paytiring, chiqqan sonni kartadagi GB bilan solishtiring. Safarda qoldiqni «Internet qoldig‘i» → «Tekshirish» orqali kuzating." },
  { question: "eSIM muddati sotib olgan kundan boshlanadimi yoki Turkiyada yoqilgandami?", answer: "Bu shart Mini App kartasida ko‘rinmaydi. To‘lashdan oldin @StarsPaymeeSupport’dan aniqlang." },
  { question: "Turkiya eSIM’i bilan telefondan internet tarqatsa (hotspot) bo‘ladimi?", answer: "Hotspot sharti bu maqolada tasdiqlanmagan va kartada ko‘rinmaydi. Noutbuk uchun kerak bo‘lsa, buyurtmadan oldin yordam xizmatiga yozing." },
  { question: "Telegram uchun virtual raqam va Turkiya eSIM’i bir narsami?", answer: "Yo‘q. Virtual raqam faqat Telegram akkaunti uchun va mobil aloqa bermaydi. eSIM esa telefoningizga xorijda internet beradigan liniya." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Даёт ли eSIM для Турции номер? Да, но только если на карточке пакета есть метка «qo‘ng‘iroq + SMS» («звонки + SMS»). Для такси, карт и Telegram в Стамбуле хватит пакета только с интернетом. Если отель должен звонить вам на обычный телефон, выберите в Mini App StarsPaymee пакет, где эта метка стоит рядом с GB. Нет метки — нет и номера. Если на карточке не указан код +90, уточните его в @StarsPaymeeSupport.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#turkiya-esim-raqam-beradimi-yoki", label: "eSIM для Турции даёт номер или только интернет?" },
          { href: "#turkiya-5-gb-7-kun", label: "Что означает надпись «Turkiya · 5 GB · 7 kun»?" },
          { href: "#ikki-paket-kartasi-yonma-yon", label: "Две карточки рядом: только интернет и пакет с номером" },
          { href: "#istanbulda-qaysi-paket-yetadi-taksi", label: "Какой пакет нужен в Стамбуле: такси, отель, SMS от банка" },
          { href: "#ikki-raqam-bitta-telefonda-qanday", label: "Как два номера уживаются в одном телефоне?" },
          { href: "#telefonim-turkiya-esimini-qabul-qiladimi", label: "Поддерживает ли мой телефон eSIM для Турции?" },
          { href: "#starspaymee-mini-appida-turkiya-paketini", label: "Как выбрать пакет на Турцию в Mini App StarsPaymee?" },
          { href: "#istanbulga-yetganda-nimani-yoqish-kerak", label: "Что включить, когда прилетите в Стамбул?" },
          { href: "#qanday-xatolar-raqamsiz-qolishga-olib", label: "Из-за каких ошибок можно остаться без номера?" },
        ]}
      />
      <h2 id="turkiya-esim-raqam-beradimi-yoki">eSIM для Турции даёт номер или только интернет?</h2>
      <p>eSIM для поездок бывают двух видов. Одни дают только интернет. В других, кроме интернета, есть ещё и телефонный номер.</p>
      <p>Apple пишет о том же: во многих тарифах travel eSIM есть местный номер телефона, но не во всех (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>, проверено: 2026-12-13). В App Store немало и таких eSIM-приложений, которые дают только интернет (data-only).</p>
      <p>В Mini App StarsPaymee эта разница видна по одной метке на карточке пакета: «qo‘ng‘iroq + SMS». Если метки нет, пакет даёт только интернет. Номера в нём нет, звонков и SMS тоже.</p>
      <p>Если вы ищете, как «получить номер +90», учтите одну вещь. На странице Apple сказано только «local phone number» (местный номер). Что выдаётся именно код +90, официальный источник не подтверждает. Поэтому мы не обещаем, что номер точно будет на +90. Если код на карточке не указан, спросите @StarsPaymeeSupport до заказа.</p>
      <h2 id="turkiya-5-gb-7-kun">Что означает надпись «Turkiya · 5 GB · 7 kun»?</h2>
      <p>Каждое поле на карточке пакета означает своё. Читайте их по очереди:</p>
      <ul>
        <li><b>Покрытие</b> — «Turkiya» (Турция) или, в пакете на несколько стран, «… ta davlatda» («в … странах»). Здесь интернет и работает.</li>
        <li><b>Объём интернета</b> — GB или «Cheksiz» («Безлимит»). У безлимитного пакета есть пометка «… GB dan keyin tezlik pasayadi» («после … GB скорость снижается»). Прочитайте и этот порог.</li>
        <li><b>Срок</b> — «… kun» («… дней»). С какого момента он идёт (со дня покупки или с подключения к сети в Турции), на карточке не видно. Уточните это в @StarsPaymeeSupport.</li>
        <li><b>Метка «qo‘ng‘iroq + SMS»</b> — если она есть, в пакет входит связь. Если нет, пакет только для интернета.</li>
        <li><b>Цена</b> — на кнопке «Sotib olish · … so‘m» («Купить · … сум»). Цена указана на карточке пакета в Mini App.</li>
      </ul>
      <p>Пример (условный, не реальный лот): «Turkiya · 5 GB · 7 kun». Это значит, что в Турции за 7 дней можно потратить 5 GB интернета. О номере эта надпись ничего не говорит.</p>
      <p>Чтобы сравнить два пакета по цене, есть простая формула: <b>цена ÷ GB = цена 1 GB</b>. Допустим, условный пакет A стоит X сумов и даёт 5 GB — тогда 1 GB обходится в X/5 сумов. Пакет с номером не сравнивайте только по GB: в нём, кроме интернета, есть ещё и связь.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="ikki-paket-kartasi-yonma-yon">Две карточки рядом: только интернет и пакет с номером</h2>
      <p>Ниже две условные карточки. Это пример, чтобы научиться читать карточку, а не конкретные лоты из каталога.</p>
      <CompareTable
        headers={["Поле", "Карточка A: «Turkiya · 5 GB · 7 kun»", "Карточка B: Турция, с меткой «qo‘ng‘iroq + SMS»"]}
        rows={[
          ["Покрытие", "Турция", "Турция (как указано на карточке)"],
          ["Есть ли номер", "Нет", "Метка означает, что связь входит в пакет"],
          ["Код номера", "Нет", "Если на карточке не указан, уточните в @StarsPaymeeSupport"],
          ["Входящие звонки", "Нет", "Если на карточке не указано, уточните"],
          ["Исходящие звонки", "Нет", "Если на карточке не указано, уточните"],
          ["SMS", "Нет", "Уточните условия для входящих и исходящих SMS"],
          ["Интернет", "5 GB", "GB с карточки"],
          ["Срок", "7 дней", "«… kun» с карточки"],
          ["Telegram, карты, приложение такси", "Работают (через интернет)", "Работают (через интернет)"],
        ]}
      />
      <p>С пакетом A работают и переписка в Telegram, и звонки в Telegram — они идут через интернет. Но номера, на который вам могли бы позвонить с обычного телефона, нет.</p>
      <p>Метка на пакете B говорит лишь о том, что связь в него входит. Код, условия входящих и исходящих звонков и SMS официальным источником не подтверждены. Поэтому в таблице у них стоит «уточните».</p>
      <h2 id="istanbulda-qaysi-paket-yetadi-taksi">Какой пакет нужен в Стамбуле: такси, отель, SMS от банка</h2>
      <p>Сначала решите, что вы будете делать в поездке. Потом выбирайте пакет под эти задачи.</p>
      <CompareTable
        headers={["Ситуация", "Что нужно", "Какой пакет подойдёт"]}
        rows={[
          ["Приложение такси и карты по дороге из аэропорта в отель", "Мобильный интернет", "Пакет только с интернетом"],
          ["Переписка или звонок с отелем в Telegram", "Мобильный интернет", "Пакет только с интернетом"],
          ["Отель или гид звонит вам с обычного телефона", "Местный номер и входящие звонки", "Пакет с меткой «qo‘ng‘iroq + SMS», входящие звонки уточните заранее"],
          ["Вы звоните на турецкий номер обычным звонком", "Исходящие звонки", "Пакет с меткой, условия исходящих звонков уточните"],
          ["Банк присылает SMS-код", "Линия того номера, на который приходит код", "Не travel eSIM, а линия +998"],
        ]}
      />
      <p>Ради банковских кодов не отключайте линию +998. На iPhone, если обе линии включены, интернет идёт через travel eSIM (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>). А в режиме Dual SIM можно принимать звонки и SMS на оба номера (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</p>
      <p>Есть два предупреждения. Первое: за домашнюю линию может списываться плата за роуминг. Узнайте её у своего оператора заранее. Второе: никто не гарантирует, что SMS-код банка или другого сервиса придёт на зарубежный или виртуальный номер. Не указывайте в банке номер travel eSIM.</p>
      <p>Даже если на iPhone включена только travel eSIM, FaceTime и iMessage продолжают работать на домашнем номере.</p>
      <h2 id="ikki-raqam-bitta-telefonda-qanday">Как два номера уживаются в одном телефоне?</h2>
      <p>Если вы взяли пакет с номером, в телефоне будет две линии: узбекская и турецкая eSIM. Работают они так.</p>
      <ul>
        <li><b>На iPhone</b> Dual SIM позволяет с двух активных номеров звонить, принимать звонки, отправлять и получать SMS. С обоих номеров доступны обычные звонки и FaceTime.</li>
        <li><b>Интернет работает на одной линии</b>: мобильными данными в каждый момент пользуется только один номер. А сообщения можно отправлять с любого (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</li>
        <li><b>На Pixel</b> вы сами выбираете, какая SIM используется для интернета, звонков и SMS. Основной для интернета может быть только одна SIM. Звонки с обеих SIM одновременно возможны лишь на подходящих моделях, а не на всех телефонах (<a href={"https://support.google.com/pixelphone/answer/9449293?hl=en"} target="_blank" rel="noopener noreferrer">Pixel Phone Help</a>).</li>
        <li><b>Роуминг</b> с eSIM работает так же, как с физической SIM.</li>
        <li><b>Подпишите линии</b>. Apple советует сделать это сразу после включения второго тарифа. Например, «UZ» и «Турция». Так вы не перепутаете, с какого номера идёт звонок.</li>
      </ul>
      <h2 id="telefonim-turkiya-esimini-qabul-qiladimi">Поддерживает ли мой телефон eSIM для Турции?</h2>
      <p>Требование Mini App однозначное: телефон должен поддерживать eSIM (iPhone XS и новее, Pixel 3+, Samsung S20+ и другие). Кроме того, телефон не должен быть заблокирован оператором. Apple тоже пишет, что для travel eSIM iPhone не должен быть привязан к оператору.</p>
      <p>На iPhone это проверяется так:</p>
      <Steps>
        <Step title={"Откройте Settings"}>в разделе, который указан в инструкции Apple, найдите строку Carrier Lock.</Step>
        <Step title={"Прочитайте надпись"}>если там «No SIM Restrictions», iPhone разблокирован (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"Если написано другое"}>до покупки eSIM спросите продавца телефона или оператора.</Step>
      </Steps>
      <p>Где посмотреть блокировку оператором на Android, в этой статье не подтверждено. Если сомневаетесь, спросите продавца или оператора до покупки.</p>
      <h2 id="starspaymee-mini-appida-turkiya-paketini">Как выбрать пакет на Турцию в Mini App StarsPaymee?</h2>
      <p>Для eSIM @username не нужен: eSIM устанавливается на ваш собственный телефон. Порядок такой:</p>
      <Steps>
        <Step title={"Откройте бота"}>@StarsPaymee_bot, затем в Mini App раздел «eSIM — xorijda internet» («eSIM — интернет за границей»).</Step>
        <Step title={"Выберите страну"}>найдите Турцию в списке «Davlatlar» («Страны»). Если в поездке будут и другие страны, откройте раздел «Mintaqalar va global» («Регионы и глобальные»).</Step>
        <Step title={"Прочитайте карточку"}>GB, дни, метка «qo‘ng‘iroq + SMS» и цена «Sotib olish · … so‘m».</Step>
        <Step title={"Спросите о том, чего нет на карточке"}>код номера, оператор, пополнение (top-up), раздача интернета (hotspot) и момент начала срока. Если на карточке этого нет, напишите в @StarsPaymeeSupport до заказа.</Step>
        <Step title={"Выберите способ оплаты"}>«QR code bilan to‘lash» («Оплата по QR-коду»: только UzCard/HUMO, без комиссии способа), Click SuperApp, Payme, Uzum Bank или Paynet (комиссия способа показывается отдельной строкой в окне подтверждения) либо «Balansdan to‘lash» («Оплата с баланса», без комиссии).</Step>
        <Step title={"Следите за статусом"}>«To‘lov kutilmoqda» («Ожидается оплата») → «eSIM tayyorlanmoqda…» («eSIM готовится…», обычно несколько секунд) → «Tayyor» («Готово»). Готовая eSIM появится на этой же странице и в сообщении бота.</Step>
      </Steps>
      <p>При оплате по QR сохраните QR-код. Затем откройте его через QR-сканер любого банковского приложения из «Galereya» («Галерея»). Платите ровно ту сумму, которая указана: другую сумму система автоматически не найдёт. Если срок QR истёк, оплатить по нему уже нельзя — создайте новый заказ.</p>
      <p>Бывают и другие статусы. «Buyurtma tekshirilmoqda» («Заказ проверяется») — ответ провайдера задержался, заказ проверяет оператор. «Pul balansingizga qaytarildi» («Деньги возвращены на баланс») — оформить eSIM не удалось. Купленные eSIM хранятся в разделе «Mening eSIM’larim» («Мои eSIM»).</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты eSIM</a></p>
      <h2 id="istanbulga-yetganda-nimani-yoqish-kerak">Что включить, когда прилетите в Стамбул?</h2>
      <p>Установите eSIM до поездки, там, где есть Wi-Fi. Mini App предлагает три способа:</p>
      <ul>
        <li>«Shu telefon» («Этот телефон»): после открытия ссылки телефон сам покажет окно «eSIM qo‘shish» («Добавить eSIM»).</li>
        <li>«QR-kod»: код сканируется с другого телефона или экрана. Собственный экран отсканировать не получится.</li>
        <li>«Qo‘lda» («Вручную»): вводятся адрес SM-DP+ и код активации.</li>
      </ul>
      <p>При покупке iPhone может спросить, где вы будете пользоваться eSIM — дома или в поездке. Когда прилетите в Турцию, сделайте следующее:</p>
      <Steps>
        <Step title={"Включите travel eSIM"}>нажмите <b>Turn On Travel eSIM</b>.</Step>
        <Step title={"Выберите режим"}><b>Travel eSIM Only</b> (только travel eSIM) или <b>Travel eSIM and Current eSIM</b> (travel eSIM вместе с текущей eSIM). Если нужны SMS от банка, выбирайте второй.</Step>
        <Step title={"Проверьте линию для интернета"}>в меню <b>Cellular → Cellular Data</b> выберите турецкую линию (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"Включите мобильный интернет и роуминг"}>по совету Mini App оба включаются именно для этой линии eSIM.</Step>
        <Step title={"Следите за остатком"}>в Mini App нажмите «Internet qoldig‘i» → «Tekshirish» («Остаток интернета» → «Проверить»).</Step>
      </Steps>
      <p>На Pixel вы сами выбираете в настройках, какая SIM отвечает за интернет. Сделайте турецкую eSIM основной для данных.</p>
      <p>После возвращения iPhone сам выключит travel eSIM и снова включит домашнюю SIM. Неиспользуемые travel-линии отключите. Но не удаляйте eSIM из телефона совсем: установить её заново может не получиться.</p>
      <h2 id="qanday-xatolar-raqamsiz-qolishga-olib">Из-за каких ошибок можно остаться без номера?</h2>
      <p>Частые ошибки:</p>
      <ul>
        <li><b>Принять название за номер.</b> То, что на карточке написано «Turkiya», ещё не значит, что номер будет. Нет метки «qo‘ng‘iroq + SMS» — нет номера.</li>
        <li><b>Угадывать код.</b> Метка есть, а код не указан? Не давайте отелю номер с мыслью «наверное, это +90». Сначала уточните в поддержке.</li>
        <li><b>Не проверить входящие звонки.</b> Если отель должен вам звонить, заранее спросите, есть ли входящие.</li>
        <li><b>Отключить линию +998.</b> Банковские коды приходят на узбекский номер. В режиме <b>Travel eSIM Only</b> эта линия выключена.</li>
        <li><b>Перепутать виртуальный номер для Telegram с eSIM.</b> «Virtual raqam» («Виртуальный номер») в Mini App — только для аккаунта Telegram. Это не eSIM, мобильной связи он не даёт. Подробнее: <Link href="/blog/telegram-raqam-sotib-olish">виртуальный номер для Telegram</Link>. Если в поездке не приходит код Telegram: <Link href="/blog/telegram-sms-kod-kelmayotganda">не приходит SMS-код Telegram</Link>.</li>
      </ul>
      <Notice label={"Важно"}>Никому не передавайте код активации и QR вашей eSIM. Как защитить данные карты при оплате: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">безопасность карты при онлайн-оплате</Link>. Если хотите сначала проверить сервис: <Link href="/blog/starspaymee-ishonchli-xavfsizmi">надёжен ли StarsPaymee</Link>.</Notice>
      <p>Если что-то пошло не так, напишите в @StarsPaymeeSupport и укажите номер заказа. Когда будете готовы выбрать пакет, откройте раздел «eSIM — xorijda internet» в @StarsPaymee_bot: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты eSIM</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone – Apple Support" },
          { href: "https://support.apple.com/en-us/109317", label: "Using Dual SIM with an eSIM – Apple Support" },
          { href: "https://support.google.com/pixelphone/answer/9449293?hl=en", label: "How to use dual SIMs on your Google Pixel phone – Pixel Phone Help" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "В Стамбуле мне нужен интернет для такси и турецкий номер, чтобы звонить в отель. Хватит одного пакета?", answer: "Может хватить, если на карточке пакета рядом с GB стоит метка «qo‘ng‘iroq + SMS». Про входящие звонки и код номера спросите в @StarsPaymeeSupport до заказа." },
  { question: "В eSIM для Турции обязательно будет номер +90?", answer: "Нет, такого обещания нет. Apple говорит только, что во многих тарифах есть местный номер. Точный код вы узнаете из карточки или в поддержке StarsPaymee." },
  { question: "Если на карточке нет метки «qo‘ng‘iroq + SMS», мне смогут позвонить?", answer: "С обычного телефона — нет: номера в таком пакете нет. Звонок в Telegram через интернет при этом работает." },
  { question: "С eSIM, где есть только интернет, можно звонить в Telegram?", answer: "Да, звонки в Telegram идут через мобильный интернет. У собеседника тоже должен быть Telegram." },
  { question: "Если включить турецкую eSIM, будут ли приходить SMS от банка на мой номер +998?", answer: "Если обе линии оставить включёнными, телефон может принимать SMS на оба номера. Условия роуминга узнайте у своего оператора до поездки." },
  { question: "Будет ли в Турции списываться плата за роуминг с моего узбекского номера?", answer: "Может: Apple тоже предупреждает, что за домашнюю линию возможна плата за роуминг. Точную цену назовёт только ваш оператор." },
  { question: "Хватит ли 5 GB на неделю в Стамбуле?", answer: "Зависит от того, сколько интернета вы тратите в день. Умножьте дневной расход на число дней поездки и сравните с GB на карточке. В поездке следите за остатком через «Internet qoldig‘i» → «Tekshirish»." },
  { question: "Срок eSIM начинается со дня покупки или с включения в Турции?", answer: "На карточке в Mini App это условие не указано. Уточните его в @StarsPaymeeSupport до оплаты." },
  { question: "Можно ли раздавать интернет с турецкой eSIM (hotspot)?", answer: "Условие о раздаче в этой статье не подтверждено, и на карточке его нет. Если нужно для ноутбука, напишите в поддержку до заказа." },
  { question: "Виртуальный номер для Telegram и eSIM для Турции — это одно и то же?", answer: "Нет. Виртуальный номер нужен только для аккаунта Telegram и мобильной связи не даёт. eSIM — это линия, через которую телефон получает интернет за границей." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Does a Turkey eSIM come with a phone number? Only if its package card shows the “qo‘ng‘iroq + SMS” (call + SMS) badge. For taxis, maps and Telegram in Istanbul, a data-only package is enough. If your hotel has to call you from a regular phone, choose a StarsPaymee Mini App package that has this badge next to the GB amount. No badge means no number. If the card doesn’t show the +90 code, ask @StarsPaymeeSupport.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#turkiya-esim-raqam-beradimi-yoki", label: "Does a Turkey eSIM come with a number, or is it data only?" },
          { href: "#turkiya-5-gb-7-kun", label: "What does “Turkey · 5 GB · 7 days” actually mean?" },
          { href: "#ikki-paket-kartasi-yonma-yon", label: "Two package cards side by side: data only vs. with a number" },
          { href: "#istanbulda-qaysi-paket-yetadi-taksi", label: "Which package is enough in Istanbul: taxis, hotels, bank SMS" },
          { href: "#ikki-raqam-bitta-telefonda-qanday", label: "How do two numbers work on one phone?" },
          { href: "#telefonim-turkiya-esimini-qabul-qiladimi", label: "Will my phone accept a Turkey eSIM?" },
          { href: "#starspaymee-mini-appida-turkiya-paketini", label: "How do I choose a Turkey package in the StarsPaymee Mini App?" },
          { href: "#istanbulga-yetganda-nimani-yoqish-kerak", label: "What do I need to switch on when I land in Istanbul?" },
          { href: "#qanday-xatolar-raqamsiz-qolishga-olib", label: "Which mistakes leave you without a number?" },
        ]}
      />
      <h2 id="turkiya-esim-raqam-beradimi-yoki">Does a Turkey eSIM come with a number, or is it data only?</h2>
      <p>Travel eSIMs come in two types. Some give you internet only. Others give you internet plus a phone number.</p>
      <p>Apple says the same thing. Many travel eSIM plans come with a local phone number, but not all of them do (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>, checked: 2026-12-13). The App Store also has plenty of apps that sell data-only eSIM plans.</p>
      <p>In the StarsPaymee Mini App, the difference comes down to one badge on the package card: “qo‘ng‘iroq + SMS” (call + SMS). If the badge isn’t there, the package gives you internet only. You get no number, no calls and no SMS.</p>
      <p>If you’re searching for “how to get a +90 number”, keep one thing in mind. Apple’s page only says “local phone number”. No official source confirms that you’ll get a +90 code specifically. So this article won’t tell you that +90 is guaranteed. If the card doesn’t show the code, ask @StarsPaymeeSupport before you order.</p>
      <h2 id="turkiya-5-gb-7-kun">What does “Turkey · 5 GB · 7 days” actually mean?</h2>
      <p>Each field on the package card tells you something different. Read them one at a time:</p>
      <ul>
        <li><b>Coverage</b>: “Turkiya” (Turkey), or “… ta davlatda” (in … countries) on a multi-country package. This is where the data works.</li>
        <li><b>Data allowance</b>: a number of GB, or “Cheksiz” (Unlimited). Unlimited packages carry a note saying “… GB dan keyin tezlik pasayadi” (speed drops after … GB). Read that limit too.</li>
        <li><b>Validity</b>: “… kun” (… days). The card doesn’t say when the clock starts, whether on the purchase date or when you first connect in Turkey. Ask @StarsPaymeeSupport about it.</li>
        <li><b>The “qo‘ng‘iroq + SMS” badge</b>: if it’s there, the package includes calling and texting. If it isn’t, the package is data only.</li>
        <li><b>Price</b>: shown on the “Sotib olish · … so‘m” (Buy · … so‘m) button. The price is listed on the package card in the Mini App.</li>
      </ul>
      <p>Example (made up, not a real listing): “Turkey · 5 GB · 7 days”. It means you can use 5 GB of data in Turkey over 7 days. It doesn’t mean you get a number.</p>
      <p>To compare two packages on price, use a simple formula: <b>price ÷ GB = cost per GB</b>. Say made-up package A costs X so‘m for 5 GB. Then 1 GB costs X/5 so‘m. When you compare a package that comes with a number, don’t look at GB alone, because you’re also paying for calls and SMS.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="ikki-paket-kartasi-yonma-yon">Two package cards side by side: data only vs. with a number</h2>
      <p>Below are two made-up cards. They’re here to show you how to read a card. They aren’t actual catalog listings.</p>
      <CompareTable
        headers={["Field", "Card A: “Turkey · 5 GB · 7 days”", "Card B: Turkey, with the “qo‘ng‘iroq + SMS” badge"]}
        rows={[
          ["Coverage", "Turkey", "Turkey (as written on the card)"],
          ["Phone number?", "No", "The badge means calls and SMS are included"],
          ["Number code", "None", "If it’s not on the card, check with @StarsPaymeeSupport"],
          ["Incoming calls", "No", "If it’s not on the card, check"],
          ["Outgoing calls", "No", "If it’s not on the card, check"],
          ["SMS", "No", "Check the terms for incoming and outgoing SMS"],
          ["Data", "5 GB", "GB shown on the card"],
          ["Validity", "7 days", "“… kun” shown on the card"],
          ["Telegram, maps, taxi apps", "Work (over data)", "Work (over data)"],
        ]}
      />
      <p>With package A, Telegram chats and Telegram calls both work because they run over the internet. But nobody can ring you from a regular phone, because there’s no number.</p>
      <p>The badge on package B only tells you that calls and SMS are included. No official source confirms the code or the terms for incoming and outgoing calls and SMS. That’s why the table just says “check” for those rows.</p>
      <h2 id="istanbulda-qaysi-paket-yetadi-taksi">Which package is enough in Istanbul: taxis, hotels, bank SMS</h2>
      <p>Work out what you’ll actually do on the trip first. Then pick the package to match.</p>
      <CompareTable
        headers={["Situation", "What you need", "Which package works"]}
        rows={[
          ["Taxi app and maps from the airport to the hotel", "Mobile data", "Data-only package"],
          ["Messaging or calling the hotel on Telegram", "Mobile data", "Data-only package"],
          ["The hotel or a guide calls you from a regular phone", "A local number and incoming calls", "Package with the “qo‘ng‘iroq + SMS” badge; confirm incoming calls first"],
          ["You call a Turkish number the normal way", "Outgoing calls", "Package with the badge; confirm outgoing call terms"],
          ["Your bank sends an SMS code", "The line the code goes to", "Your +998 line, not the travel eSIM"],
        ]}
      />
      <p>Keep your +998 line on for bank codes. On an iPhone with both lines on, data goes through the travel eSIM (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>). And with Dual SIM, you can receive calls and SMS on both numbers (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</p>
      <p>Two warnings. First, your home line may still charge roaming fees, so ask your own operator about prices before you go. Second, there’s no guarantee that a bank or any other service will send SMS codes to a foreign or virtual number. Don’t give your bank the travel eSIM number.</p>
      <p>On an iPhone, FaceTime and iMessage keep working on your home number even if only the travel eSIM is switched on.</p>
      <h2 id="ikki-raqam-bitta-telefonda-qanday">How do two numbers work on one phone?</h2>
      <p>A package with a number gives your phone two lines: your Uzbek line and the Turkey eSIM. Here’s how they work together.</p>
      <ul>
        <li><b>On iPhone</b>, Dual SIM lets you make and receive calls and send and receive texts on two active numbers. Both numbers can make and receive regular and FaceTime calls.</li>
        <li><b>Data runs on one line</b>: only one number can use mobile data at a time. You can still send messages from either number (<a href={"https://support.apple.com/en-us/109317"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</li>
        <li><b>On Pixel</b>, you choose which SIM handles data, calls and texts. Only one SIM can be the default for data. Using both SIMs for calls at the same time only works on compatible models, not every phone (<a href={"https://support.google.com/pixelphone/answer/9449293?hl=en"} target="_blank" rel="noopener noreferrer">Pixel Phone Help</a>).</li>
        <li><b>Roaming</b> works the same with an eSIM as it does with a physical SIM.</li>
        <li><b>Label your lines.</b> Apple recommends doing this once your second plan is active, for example “UZ” and “Turkey”. That way you always know which number a call is going out on.</li>
      </ul>
      <h2 id="telefonim-turkiya-esimini-qabul-qiladimi">Will my phone accept a Turkey eSIM?</h2>
      <p>The Mini App is clear about this: your phone has to support eSIM (iPhone XS and newer, Pixel 3+, Samsung S20+ and others). It also can’t be locked by a carrier. Apple says the same thing: for a travel eSIM, your iPhone can’t be locked to a carrier.</p>
      <p>Here’s how to check on an iPhone:</p>
      <Steps>
        <Step title={"Open Settings"}>find the Carrier Lock row in the section described in Apple’s guide.</Step>
        <Step title={"Read the status"}>if it says “No SIM Restrictions”, your iPhone is unlocked (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"If it says something else"}>ask the phone seller or your operator before you buy an eSIM.</Step>
      </Steps>
      <p>This article doesn’t confirm where to check the carrier lock on Android. If you’re not sure, ask the seller or your operator before you buy.</p>
      <h2 id="starspaymee-mini-appida-turkiya-paketini">How do I choose a Turkey package in the StarsPaymee Mini App?</h2>
      <p>You don’t need an @username for an eSIM. It gets installed on your own phone. Here’s the process:</p>
      <Steps>
        <Step title={"Open the bot"}>go to @StarsPaymee_bot, then the “eSIM — xorijda internet” (eSIM — internet abroad) section in the Mini App.</Step>
        <Step title={"Pick the country"}>find Turkey in the “Davlatlar” (Countries) list. If your trip covers other countries too, open “Mintaqalar va global” (Regions and global).</Step>
        <Step title={"Read the card"}>GB, days, the “qo‘ng‘iroq + SMS” badge and the “Sotib olish · … so‘m” price.</Step>
        <Step title={"Ask about anything the card doesn’t show"}>number code, operator, top-ups, hotspot, and when validity starts. If the card doesn’t show it, message @StarsPaymeeSupport before you order.</Step>
        <Step title={"Choose how to pay"}>“QR code bilan to‘lash” (pay by QR code; UzCard/HUMO only, no fee), Click SuperApp, Payme, Uzum Bank or Paynet (any fee shows as a separate line in the confirmation window), or “Balansdan to‘lash” (pay from balance, no fee).</Step>
        <Step title={"Watch the status"}>“To‘lov kutilmoqda” (awaiting payment) → “eSIM tayyorlanmoqda…” (eSIM being prepared; usually a few seconds) → “Tayyor” (ready). When the eSIM is ready, it appears on the same page and in a bot message.</Step>
      </Steps>
      <p>If you pay by QR, save the QR image. Then open it from “Galereya” (Gallery) with the QR scanner in any banking app. Pay exactly the amount shown, because a different amount won’t be matched automatically. If the QR expires, you can’t pay with it any more, so open a new order.</p>
      <p>You might see other statuses too. “Buyurtma tekshirilmoqda” (order under review) means the provider was slow to respond and an operator is checking the order. “Pul balansingizga qaytarildi” (money returned to your balance) means the eSIM couldn’t be issued. Your eSIMs are kept in the “Mening eSIM’larim” (My eSIMs) section.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse eSIM packages</a></p>
      <h2 id="istanbulga-yetganda-nimani-yoqish-kerak">What do I need to switch on when I land in Istanbul?</h2>
      <p>Install the eSIM before you leave, somewhere with Wi-Fi. The Mini App gives you three ways to do it:</p>
      <ul>
        <li>“Shu telefon” (This phone): once you open the link, the phone brings up its own “eSIM qo‘shish” (Add eSIM) screen.</li>
        <li>“QR-kod” (QR code): scan the code from another phone or screen. You can’t scan your own screen.</li>
        <li>“Qo‘lda” (Manually): enter the SM-DP+ address and the activation code.</li>
      </ul>
      <p>When you buy on an iPhone, you may be asked whether you’ll use the eSIM at home or while traveling. Once you arrive in Turkey:</p>
      <Steps>
        <Step title={"Turn on the travel eSIM"}>tap <b>Turn On Travel eSIM</b>.</Step>
        <Step title={"Pick a mode"}><b>Travel eSIM Only</b> or <b>Travel eSIM and Current eSIM</b>. If you need bank SMS codes, choose the second one.</Step>
        <Step title={"Check the data line"}>under <b>Cellular → Cellular Data</b>, select the Turkey line (<a href={"https://support.apple.com/en-us/118227"} target="_blank" rel="noopener noreferrer">Apple Support</a>).</Step>
        <Step title={"Turn on mobile data and roaming"}>the Mini App says to turn both on for this eSIM line.</Step>
        <Step title={"Keep an eye on your balance"}>in the Mini App, tap “Internet qoldig‘i” (Data remaining) → “Tekshirish” (Check).</Step>
      </Steps>
      <p>On a Pixel, you choose which SIM handles data in the settings. Set the Turkey eSIM as the default for data.</p>
      <p>When you get home, your iPhone turns off the travel eSIM and switches your home SIM back on by itself. Turn off any travel lines you’re no longer using. But don’t delete the eSIM from the phone completely, because you might not be able to reinstall it.</p>
      <h2 id="qanday-xatolar-raqamsiz-qolishga-olib">Which mistakes leave you without a number?</h2>
      <p>The most common ones:</p>
      <ul>
        <li><b>Assuming the country name means a number.</b> “Turkiya” on the card doesn’t mean you get a number. No “qo‘ng‘iroq + SMS” badge means no number.</li>
        <li><b>Guessing the code.</b> If the badge is there but no code is listed, don’t give the hotel a number on the assumption that it must be +90. Check with support first.</li>
        <li><b>Not checking incoming calls.</b> If the hotel needs to call you, ask beforehand whether incoming calls are included.</li>
        <li><b>Switching off your +998 line.</b> Bank codes go to your Uzbek number. In <b>Travel eSIM Only</b> mode, that line is off.</li>
        <li><b>Confusing a Telegram virtual number with an eSIM.</b> The “Virtual raqam” (Virtual number) in the Mini App is only for a Telegram account. It isn’t an eSIM and doesn’t give you mobile service. More here: <Link href="/blog/888-raqam-narxi-fragment-floor-tushadimi">how a +888 number differs from a SIM</Link>. If your Telegram code doesn’t arrive while you’re away: <Link href="/blog/telegram-sms-kod-kelmayotganda">when the Telegram SMS code doesn’t come</Link>.</li>
      </ul>
      <Notice label={"Important"}>Never share your eSIM activation code or QR with anyone. To keep your card details safe when paying: <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card security for online payments</Link>. If you want to check the service out first: <Link href="/blog/starspaymee-ishonchli-xavfsizmi">is StarsPaymee trustworthy?</Link></Notice>
      <p>If something goes wrong, message @StarsPaymeeSupport with your order number. When you’re ready to pick a package, open the “eSIM — xorijda internet” section in @StarsPaymee_bot: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse eSIM packages</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://support.apple.com/en-us/118227", label: "Use eSIM while traveling internationally with your iPhone – Apple Support" },
          { href: "https://support.apple.com/en-us/109317", label: "Using Dual SIM with an eSIM – Apple Support" },
          { href: "https://support.google.com/pixelphone/answer/9449293?hl=en", label: "How to use dual SIMs on your Google Pixel phone – Pixel Phone Help" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "In Istanbul I need data for taxis and a Turkish number so the hotel can call me. Will one package cover both?", answer: "It can, if the package card shows the “qo‘ng‘iroq + SMS” (call + SMS) badge next to the GB amount. Before you order, ask @StarsPaymeeSupport about incoming calls and the number code." },
  { question: "Is a +90 number guaranteed with a Turkey eSIM?", answer: "No, nobody promises that. Apple only says that many plans include a local number. The card or StarsPaymee support will tell you the actual code." },
  { question: "If the package card has no “qo‘ng‘iroq + SMS” badge, can anyone call me?", answer: "Not from a regular phone, because a package like that has no number. Telegram calls still work, since they run over the internet." },
  { question: "Can I make Telegram calls with a data-only eSIM?", answer: "Yes. Telegram calls run over mobile data. The person you’re calling needs Telegram too." },
  { question: "If I turn on the Turkey eSIM, will bank texts still reach my +998 number?", answer: "If you leave both lines on, your phone can receive SMS on both numbers. Ask your own operator about roaming terms before you travel." },
  { question: "Will I pay roaming charges on my Uzbek number in Turkey?", answer: "You might. Apple also warns that your home line can still incur roaming fees. Only your operator can tell you the exact price." },
  { question: "Is 5 GB enough for a week in Istanbul?", answer: "That depends on how much data you use each day. Multiply your daily usage by the number of days and compare the result with the GB on the card. While you’re away, keep track with “Internet qoldig‘i” → “Tekshirish” (Data remaining → Check)." },
  { question: "Does the eSIM validity start on the purchase date or when I switch it on in Turkey?", answer: "The Mini App card doesn’t say. Ask @StarsPaymeeSupport before you pay." },
  { question: "Can I share my Turkey eSIM data with a laptop as a hotspot?", answer: "This article doesn’t confirm hotspot support, and the card doesn’t mention it. If you need it for a laptop, ask the support team before you order." },
  { question: "Is a Telegram virtual number the same as a Turkey eSIM?", answer: "No. A virtual number works only for a Telegram account and doesn’t give you mobile service. An eSIM is a line on your phone that gets you online abroad." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Telegram",
  type: "howto",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  keywords: ["turkiya esim raqam beradimi","+90 nomer olish","turkiya esim internet","turkiya uchun esim sotib olish","istanbul esim","turk raqami olish","esim qo‘ng‘iroq va sms","турция esim с номером","турецкий номер +90 купить","esim Турция интернет","esim для поездки в Стамбул"],
  howToSteps: [
    { name: "Settings’ni oching", text: "Apple qo‘llanmasida ko‘rsatilgan bo‘limdan Carrier Lock qatorini toping." },
    { name: "Yozuvni o‘qing", text: "«No SIM Restrictions» yozilgan bo‘lsa, iPhone qulfdan chiqarilgan (Apple Support)." },
    { name: "Boshqa yozuv chiqsa", text: "eSIM sotib olishdan oldin telefon sotuvchisi yoki operatordan so‘rang." },
  ],
  locales: {
    uz: {
      title: "Turkiya eSIM raqam beradimi: +90 raqam va qo‘ng‘iroq qachon bo‘ladi?",
      excerpt: "Turkiya eSIM faqat paket kartasida «qo‘ng‘iroq + SMS» belgisi bo‘lsa raqam beradi, +90 kodi esa alohida aniqlanadi. Ichida ikki karta taqqoslovi, Istanbul vaziyatlari jadvali va Mini App qadamlari.",
      metaTitle: "Turkiya eSIM raqam beradimi",
      metaDescription: "Turkiya eSIM faqat paket kartasida «qo‘ng‘iroq + SMS» belgisi bo‘lsa raqam beradi, +90 kodi esa alohida aniqlanadi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Даёт ли eSIM для Турции номер +90 и когда работают звонки?",
      excerpt: "eSIM для Турции даёт номер, только если на карточке пакета есть метка «qo‘ng‘iroq + SMS», а код +90 нужно уточнять отдельно. Внутри — сравнение двух карточек, таблица ситуаций в Стамбуле и шаги в Mini App.",
      metaTitle: "Даёт ли eSIM для Турции номер +90 и когда работают звонки?",
      metaDescription: "eSIM для Турции даёт номер, только если на карточке пакета есть метка «qo‘ng‘iroq + SMS», а код +90 нужно уточнять отдельно.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Does a Turkey eSIM Include a Phone Number? When You Get +90 and Calls",
      excerpt: "A Turkey eSIM includes a number only if its package card shows the “call + SMS” badge, and the +90 code has to be checked separately. Inside: two cards compared, an Istanbul scenario table and Mini App steps.",
      metaTitle: "Does a Turkey eSIM Include a Phone Number? When You Get +90",
      metaDescription: "A Turkey eSIM includes a number only if its package card shows the “call + SMS” badge, and the +90 code has to be checked separately.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
