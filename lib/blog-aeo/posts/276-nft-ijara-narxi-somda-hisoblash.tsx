import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "nft-ijara-narxi-somda-hisoblash";

/**
 * NFT ijara narxi: botdagi summa bir kunlikmi yoki butun muddatlikmi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-13): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram NFT giftni ijaraga olmoqchi bo‘lgan O‘zbekistondagi foydalanuvchi «nft ijara narxi», «telegram gift arenda qancha» yoki «nft ijara so‘mda» deb qidiradi. U botdagi summa bir kun uchunmi yoki butun muddat uchunmi, jami narx qanday hisoblanishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-13):
 *   https://core.telegram.org/api/gifts
 *   https://telegram.org/blog/wear-gifts-blockchain-and-more
 *   https://telegram.org/blog/gift-marketplace-and-more
 *   https://fragment.com/about
 *   https://ton.org/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Botdagi «so‘m/kun» summasi bir kunlik NFT ijara narxi, «Jami» esa tanlangan butun muddat uchun to‘lanadigan summa. @StarsPaymee_bot Mini App’idagi «Gift ijara» oynasida «Jami» shunday chiqadi: kunlik narx kunlar soniga ko‘paytiriladi va ustiga «Bir martalik ustama» qo‘shiladi. Click, Payme, Uzum Bank yoki Paynet bilan to‘lasangiz, usul haqi alohida qatorda chiqadi. Aniq raqamlarni faqat jonli katalogda ko‘rasiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#nft-ijara-narxi-oynadagi-qaysi", label: "NFT ijara narxi: oynadagi qaysi raqam nimani bildiradi?" },
          { href: "#jami-summa-qanday-hisoblanadi-formula", label: "Jami summa qanday hisoblanadi: formula" },
          { href: "#ishlangan-misol-3-7-va", label: "Ishlangan misol: 3, 7 va 14 kunlik ijara qancha chiqadi?" },
          { href: "#botdagi-jami-narxdan-kunlik-narxni", label: "Botdagi jami narxdan kunlik narxni qanday topasiz?" },
          { href: "#nega-bir-xil-gift-ertaga", label: "Nega bir xil gift ertaga boshqa narxda turadi?" },
          { href: "#tolov-usuli-yakuniy-summani-ozgartiradimi", label: "To‘lov usuli yakuniy summani o‘zgartiradimi?" },
          { href: "#ustama-fragment-komissiyasi-bilan-bir", label: "Ustama Fragment komissiyasi bilan bir xilmi?" },
          { href: "#tolovdan-keyin-nimani-tekshirish-kerak", label: "To‘lovdan keyin nimani tekshirish kerak va uzaytirish qancha turadi?" },
        ]}
      />
      <h2 id="nft-ijara-narxi-oynadagi-qaysi">NFT ijara narxi: oynadagi qaysi raqam nimani bildiradi?</h2>
      <p>Lotni ochib, muddatni tanlaganingizda narx uch qatorda chiqadi. Har qator boshqa narsani bildiradi. Hisobdagi xatolarning ko‘pi shu qatorlarni aralashtirib yuborishdan kelib chiqadi.</p>
      <CompareTable
        headers={["Qator", "Nimani bildiradi", "Kunlar soniga ko‘paytiriladimi"]}
        rows={[
          ["«so‘m/kun»", "Bir kunlik ijara narxi (1 kun = 24 soat)", "Ha"],
          ["«Bir martalik ustama»", "Zanjir xarajati, har ijara uchun bir marta olinadi", "Yo‘q"],
          ["«Jami»", "Butun muddat uchun to‘lanadigan summa (usul haqisiz)", "Kunlik qismi ko‘paytirilgan, ustama bir marta qo‘shilgan"],
        ]}
      />
      <p>Ko‘p uchraydigan ikki xato bor:</p>
      <ul>
        <li><b>«so‘m/kun» raqamini butun muddat narxi deb o‘ylash.</b> Shunda 7 kunlik ijara kutganingizdan taxminan yetti baravar qimmat chiqadi.</li>
        <li><b>Ustamani har kunga qo‘shib hisoblash.</b> Shunda uzoq muddatli ijara aslidan qimmatroq ko‘rinadi va keraksiz qisqa muddatni tanlab qo‘yasiz.</li>
      </ul>
      <p>Ijara bilan xarid farqi bu yerda qayta tushuntirilmaydi, u <Link href="/blog/telegram-nft-sovga-ijarasi">Telegram NFT sovg‘a ijarasi haqidagi maqolada</Link> yozilgan. Bu maqola faqat summa hisobi haqida.</p>
      <h2 id="jami-summa-qanday-hisoblanadi-formula">Jami summa qanday hisoblanadi: formula</h2>
      <p>Ijara oynasidagi hisob bitta formulaga tayanadi:</p>
      <Notice label={"Muhim"}>Jami = so‘m/kun × kunlar soni + Bir martalik ustama</Notice>
      <p>Formuladan uchta amaliy xulosa chiqadi:</p>
      <ul>
        <li><b>Ustama muddatga bog‘liq emas.</b> 2 kunlik ijarada ham, 20 kunlik ijarada ham u bir marta qo‘shiladi. Muddat uzaygan sari ustamaning bir kunga to‘g‘ri keladigan ulushi kamayadi.</li>
        <li><b>Bir kun — 24 soat.</b> Kun soat bilan hisoblanadi, kalendar sana bilan emas: masalan, soat 14:00 dan boshlangan bir kun ertasi 14:00 da tugaydi.</li>
        <li><b>Muddat erkin emas.</b> Har lotda eng kam va eng ko‘p kun ko‘rsatiladi, kunlar soni shu oraliqda tanlanadi. Masalan, lot «3 kundan 30 kungacha» bo‘lsa (shartli misol), 1 kunlik ijara olinmaydi.</li>
      </ul>
      <p>Bu formula StarsPaymee Mini App’idagi ijara oynasiga tegishli. StarsPaymee mustaqil xizmat. Telegram va Fragment rasmiy sahifalarida, jumladan <a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">Fragment qanday ishlashi haqidagi sahifada</a>, gift ijarasi tarifi tavsifi topilmadi. Shuning uchun bu hisobni Telegram yoki Fragment tarifi deb o‘ylamang.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="ishlangan-misol-3-7-va">Ishlangan misol: 3, 7 va 14 kunlik ijara qancha chiqadi?</h2>
      <p>Jadvaldagi hamma raqamlar shartli: lot, sana, vaqt va narx hisobni ko‘rsatish uchun o‘ylab qo‘yilgan. Masalan, kunlik narx 6 000 so‘m, ustama 4 000 so‘m bo‘lsin.</p>
      <CompareTable
        headers={["Lot (shartli)", "Sana (shartli)", "Toshkent vaqti (UTC+5)", "Kunlar", "so‘m/kun", "Ustama", "Jami", "Kuniga o‘rtacha"]}
        rows={[
          ["Gift #842", "13.12.2026", "14:00", "3", "6 000", "4 000", "22 000", "7 333"],
          ["Gift #842", "13.12.2026", "14:00", "7", "6 000", "4 000", "46 000", "6 571"],
          ["Gift #842", "13.12.2026", "14:00", "14", "6 000", "4 000", "88 000", "6 286"],
        ]}
      />
      <p>Hisob qanday bajarilgan:</p>
      <ul>
        <li>3 × 6 000 + 4 000 = 22 000 so‘m; 22 000 ÷ 3 ≈ 7 333 so‘m kuniga.</li>
        <li>7 × 6 000 + 4 000 = 46 000 so‘m; 46 000 ÷ 7 ≈ 6 571 so‘m kuniga.</li>
        <li>14 × 6 000 + 4 000 = 88 000 so‘m; 88 000 ÷ 14 ≈ 6 286 so‘m kuniga.</li>
      </ul>
      <p>Muddat uzaygan sari kuniga o‘rtacha narx kamayadi, jami summa esa oshadi. Ikkalasi bir vaqtda to‘g‘ri. Giftni bir hafta profilda ko‘rsatmoqchi bo‘lsangiz, 14 kunni faqat «kuniga arzonroq» degani uchun olish tejash emas: bu misolda keraksiz yetti kunga 42 000 so‘m ortiqcha to‘laysiz.</p>
      <h2 id="botdagi-jami-narxdan-kunlik-narxni">Botdagi jami narxdan kunlik narxni qanday topasiz?</h2>
      <p>Ba’zan qo‘lingizda faqat «Jami» bo‘ladi: do‘stingiz aytgan yoki o‘zingiz kecha yozib olgan summa. Haqiqiy kunlik narxni bilish uchun bitta jonli taklifni olib, jami narxni kunlar soniga bo‘lasiz. Hisob ma’noli bo‘lishi uchun uch narsani yozib qo‘ying: <b>sana va vaqt</b> (narx kundan kunga o‘zgaradi), <b>gift raqami</b> (bir kolleksiyadagi nusxalar har xil narxda bo‘ladi) va <b>tarif birligi</b> («so‘m/kun» yoki «Jami»).</p>
      <Steps>
        <Step title={"Lotni oching"}>@StarsPaymee_bot’ni ishga tushiring, Mini App’da «Gift ijara» → «Katalog» bo‘limiga o‘ting. Giftni tanlab, raqamini yozib oling (masalan, #842).</Step>
        <Step title={"Muddatni tanlang"}>lotdagi eng kam va eng ko‘p kun oralig‘ida kunlar sonini belgilang.</Step>
        <Step title={"Sana va vaqtni yozing"}>Toshkent vaqti bilan, masalan «13.12.2026, 14:00». Ertaga shu lot boshqa narxda chiqishi mumkin.</Step>
        <Step title={"Tarif birligini ajrating"}>qaysi raqam yonida «so‘m/kun» turganini va qaysi biri «Jami» ekanini belgilang.</Step>
        <Step title={"Hisoblang"}>(Jami − ustama) ÷ kunlar = toza kunlik narx; Jami ÷ kunlar = ustama bilan birga kunlik narx. Masalan, Jami 46 000, ustama 4 000, muddat 7 kun: (46 000 − 4 000) ÷ 7 = 6 000 so‘m, 46 000 ÷ 7 ≈ 6 571 so‘m.</Step>
        <Step title={"Oyna bilan solishtiring"}>birinchi natija «so‘m/kun» qatoriga mos kelsa, hisob to‘g‘ri. Mos kelmasa, to‘lovdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga lot raqami va oyna skrinshoti bilan yozing.</Step>
      </Steps>
      <p>Ikki lotni solishtirayotganda ikkinchi raqamni, ya’ni ustama bilan hisoblangan kunlik narxni oling: siz aynan shuni to‘laysiz.</p>
      <p>Hisob tushunarli bo‘lsa, bugungi narxlarni katalogda ko‘ring: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gift ijara katalogini ko‘rish</a>.</p>
      <h2 id="nega-bir-xil-gift-ertaga">Nega bir xil gift ertaga boshqa narxda turadi?</h2>
      <p>Kecha yozib olingan hisob bugungi to‘lovga asos bo‘lmaydi. Sabablari:</p>
      <ul>
        <li><b>Narx TON kursi asosida so‘mda hisoblanadi.</b> Kurs o‘zgarsa, «so‘m/kun» ham, «Jami» ham o‘zgaradi. Kursning bugungi qiymati bu maqolada tasdiqlanmagan.</li>
        <li><b>Bir kolleksiyadagi nusxalar bir xil emas.</b> <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Telegram API hujjatiga</a> ko‘ra, upgrade qilingan gift Telegram rassomlari chizgan o‘nlab variantlardan birini oladi, unga tasodifiy qo‘shimcha atributlar va raqam beriladi. Har atributning chiqish ehtimoli alohida belgilanadi. Shu sababli bir kolleksiyadagi ikki lot har xil narxda turishi mumkin. Batafsil: <Link href="/blog/telegram-gift-price">Nega bir xil Telegram Gift ikki xil narxda turadi</Link>.</li>
        <li><b>Qora fonli giftlarda qisqa muddatga ustama yuqoriroq bo‘lishi mumkin.</b> Qaysi muddatdan boshlab bu farq ishlashi katalogdagi lot ma’lumotida ko‘rinadi. Masalan (shartli), oddiy lotda ustama 4 000 so‘m bo‘lsa, qora fonli lotning 2 kunlik ijarasida u ancha yuqori bo‘lishi mumkin — shunda kuniga o‘rtacha narx keskin oshadi. Bunday giftlarni topish <Link href="/blog/qora-fonli-nft-sovga-topish-olish">qora fonli NFT sovg‘alar haqidagi maqolada</Link>.</li>
      </ul>
      <p>Amaliy qoida: to‘lashdan oldin oynani qayta oching va o‘sha paytdagi «Jami»ga qarang.</p>
      <h2 id="tolov-usuli-yakuniy-summani-ozgartiradimi">To‘lov usuli yakuniy summani o‘zgartiradimi?</h2>
      <p>Ha, o‘zgartirishi mumkin. «Jami» — ijaraning o‘z narxi. Usul haqi bo‘lsa, u to‘lov tasdiqlash oynasida alohida qator bo‘lib qo‘shiladi.</p>
      <CompareTable
        headers={["To‘lov usuli", "Usul haqi", "E’tibor beradigan joy"]}
        rows={[
          ["«QR code bilan to‘lash»", "Yo‘q", "Faqat UzCard/HUMO. QR saqlanadi va bank ilovasidagi QR skaneri → «Galereya» orqali ochiladi. Aynan ko‘rsatilgan summa o‘tkaziladi"],
          ["«Balansdan to‘lash»", "Yo‘q", "Bot balansida yetarli summa bo‘lishi kerak"],
          ["Click SuperApp", "Bor", "Haq tasdiqlash oynasida alohida qator"],
          ["Payme", "Bor", "Haq tasdiqlash oynasida alohida qator"],
          ["Uzum Bank", "Bor", "Haq tasdiqlash oynasida alohida qator"],
          ["Paynet (ilova yoki terminal)", "Bor", "Haq tasdiqlash oynasida alohida qator"],
        ]}
      />
      <p>Click yoki Payme bilan to‘lasangiz, «Jami» va usul haqi yig‘indisini to‘laysiz. Masalan, «Jami» 46 000 so‘m bo‘lsa (shartli), to‘lanadigan summa undan biroz ko‘p chiqadi. Haq miqdori bu maqolada tasdiqlanmagan — uni tasdiqlash oynasidan o‘qiysiz.</p>
      <p>Uch holatga ehtiyot bo‘ling:</p>
      <ul>
        <li>QR orqali to‘laganda summani o‘zgartirmang: boshqa summa avtomatik topilmaydi.</li>
        <li>QR muddati tugasa, o‘sha QR bilan to‘lab bo‘lmaydi. Yangi buyurtma ochasiz, narx esa o‘sha paytdagi kurs bilan chiqadi.</li>
        <li>To‘lov sahifasi muddati o‘tsa, «To‘lov muddati tugadi» yozuvi chiqadi.</li>
      </ul>
      <h2 id="ustama-fragment-komissiyasi-bilan-bir">Ustama Fragment komissiyasi bilan bir xilmi?</h2>
      <p>Yo‘q, bular ikki xil narsa.</p>
      <Notice label={"Muhim"}><a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">Fragment sahifasiga</a> ko‘ra, Fragment — kolleksion buyumlarni foydalanuvchilar o‘rtasida almashishga yordam beradigan platforma. U har sotuvdan 5% platforma komissiyasi oladi: to‘g‘ridan-to‘g‘ri sotuvda va auksion yopilgandagi eng yuqori taklifda (tekshirilgan: 2026-12-13).</Notice>
      <p>Fragment bu foizni sotuvlar uchun yozadi. StarsPaymee oynasidagi «Bir martalik ustama» esa ijara narxining alohida qatori — zanjir xarajati. Ijara hisobiga Fragment foizini o‘zingizcha qo‘shmang: to‘lanadigan summa ijara oynasidagi qatorlar va tanlagan usulingiz haqidan iborat.</p>
      <p>Fragment ijarada boshqa vazifani bajaradi: profilingiz u orqali bir marta ulanadi. Fragment’da Telegram xizmatlari «Connect Telegram» vidjeti bilan ulanadi. Mini App bergan bir martalik havola 1 daqiqa amal qiladi, Telegram «Log in to fragment.com» deb so‘raganda tasdiqni o‘zingiz bosasiz.</p>
      <h2 id="tolovdan-keyin-nimani-tekshirish-kerak">To‘lovdan keyin nimani tekshirish kerak va uzaytirish qancha turadi?</h2>
      <p>To‘lovdan keyin gift profilda chiqqani va muddat to‘g‘ri ko‘rinayotganini tekshiring.</p>
      <Steps>
        <Step title={"Zanjirdagi holat"}>ijara zanjirda odatda 30–60 soniyada rasmiylashadi. Oynani yopsangiz ham jarayon davom etadi, natija botga keladi.</Step>
        <Step title={"Profil"}>giftni profilga biriktirish odatda 10–40 soniya oladi. Keyin u Telegram profilingizdagi «Sovg‘alar» bo‘limida ko‘rinadi.</Step>
        <Step title={"«Ijaralarim»"}>holat va qolgan vaqt shu yerda ko‘rinadi. Tugash vaqtini Toshkent vaqti bilan yozib qo‘ying, uzaytirish kerak bo‘lsa kechikmaysiz.</Step>
        <Step title={"«Uzaytirish»"}>faol ijarada bor. Gift profilda qoladi, faqat muddati uzayadi. Narxni o‘sha paytdagi oynadan o‘qing: kurs o‘zgargan bo‘lishi mumkin. Ba’zan «Hozir uzaytirib bo‘lmaydi» yozuvi chiqadi.</Step>
        <Step title={"«Qayta ulash»"}>giftni boshqa akkauntda ko‘rsatish uchun. Kunlik urinishlar cheklangan, shuning uchun tugmani sinov uchun bosmang.</Step>
        <Step title={"Xato bo‘lsa"}>«Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi.» xabari chiqsa, pul qaytariladi. Savol qolsa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</Step>
      </Steps>
      <p>Ijaradagi giftni sotish, boshqa akkauntga o‘tkazish yoki TON’ga chiqarish mumkin emas, muddat tugagach u avtomatik qaytadi. <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram blogida</a> yozilgan giftni TON blokcheyni orqali o‘tkazish yoki auksionga qo‘yish imkoniyati ijaradagi giftga taalluqli emas.</p>
      <p>Giftni vaqtincha profilda ko‘rsatish kerak bo‘lsa — <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gift ijara katalogini ko‘rish</a>. Butunlay o‘zingizniki bo‘lishini istasangiz, o‘sha Mini App’dagi «NFT bozor» bo‘limiga qarang: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">NFT bozordagi giftlarni ko‘rish</a>. Bozor haqida umumiy tushuncha — <Link href="/blog/starspaymee-nft-market">NFT Market maqolasida</Link>, oddiy sovg‘alar — <Link href="/gifts">sovg‘alar sahifasida</Link>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain… (January 24, 2025)" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace… (May 8, 2025)" },
          { href: "https://fragment.com/about", label: "How does Fragment work?" },
          { href: "https://ton.org/", label: "TON — The Leading L1 Blockchain" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Botdagi ijara summasi bir kun uchunmi yoki butun muddat uchunmi?", answer: "Yonida «so‘m/kun» yozilgan raqam — bir sutkalik narx. To‘lanadigan summa «Jami» qatorida: unga tanlangan barcha kunlar va bir martalik ustama kiritilgan." },
  { question: "Bir martalik ustama har kunga qo‘shiladimi?", answer: "Yo‘q. U zanjir xarajati va har ijaraga faqat bir marta qo‘shiladi: 3 kunlik ijarada ham, 14 kunlik ijarada ham bitta." },
  { question: "Kecha hisoblagan ijara narxim bugun nega boshqacha chiqdi?", answer: "Ijara narxi TON kursidan so‘mga hisoblanadi, kurs o‘zgarsa so‘mdagi summa ham o‘zgaradi. To‘lashdan oldin lot oynasini qayta oching." },
  { question: "Uzoq muddatga ijaraga olish arzonroqmi?", answer: "«so‘m/kun» o‘zgarmasa, kuniga o‘rtacha narx pasayadi, chunki ustama ko‘proq kunga bo‘linadi. Lekin jami summa oshadi, shuning uchun kerakmas kunlarga to‘lash tejash bo‘lmaydi." },
  { question: "Click yoki Payme bilan to‘lasam, summa «Jami»dan ko‘p chiqadimi?", answer: "Bo‘lishi mumkin: Click SuperApp, Payme, Uzum Bank va Paynet’da usul haqi tasdiqlash oynasida alohida qator bo‘lib qo‘shiladi. «QR code bilan to‘lash» va «Balansdan to‘lash»da usul haqi yo‘q." },
  { question: "Qora fonli giftni bir-ikki kunga olish nega qimmatroq?", answer: "Bunday giftlarda qisqa muddatli ijara ustamasi yuqoriroq bo‘lishi mumkin. Qaysi muddatdan farq yo‘qolishini katalogdagi lot ma’lumotidan tekshiring." },
  { question: "Ijarani uzaytirsam, ustamani yana to‘laymanmi?", answer: "Uzaytirish narxi «Ijaralarim»da «Uzaytirish» bosilganda chiqadi. Ustama qatori bor-yo‘qligini o‘sha oynadan ko‘rasiz — bu maqolada oldindan tasdiqlanmagan." },
  { question: "Ijara narxini Stars yoki TON bilan to‘lasa bo‘ladimi?", answer: "Gift ijara to‘lov oynasidagi usullar so‘mda: «QR code bilan to‘lash», Click SuperApp, Payme, Uzum Bank, Paynet va bot balansi. TON faqat narx hisoblanadigan kurs sifatida ishtirok etadi." },
  { question: "Ijara olinmay qolsa, pulim qaytadimi?", answer: "«Texnik sabab tufayli ijara olinmadi» xabari chiqsa, to‘langan pul qaytariladi. Qaytish kechiksa, buyurtma raqamini @StarsPaymeeSupport’ga yuboring." },
  { question: "Ijara narxiga Fragment’ning 5% komissiyasini qo‘shib hisoblash kerakmi?", answer: "Fragment 5% ni kolleksion buyum sotuvi uchun yozadi (tekshirilgan: 2026-12-13). Ijara uchun to‘lanadigan summa Mini App oynasidagi qatorlar va usul haqidan iborat — boshqa foizni o‘zingizcha qo‘shmang." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>«so‘m/kun» в боте — это цена аренды NFT-подарка за одни сутки. «Jami» — сумма за весь выбранный срок. В окне «Gift ijara» в Mini App @StarsPaymee_bot «Jami» считается так: дневную цену умножают на число дней и прибавляют «Bir martalik ustama» (разовую наценку). При оплате через Click, Payme, Uzum Bank или Paynet комиссия способа оплаты показывается отдельной строкой. Точные цифры есть только в живом каталоге.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#nft-ijara-narxi-oynadagi-qaysi", label: "Цена аренды NFT: что значит каждая цифра в окне?" },
          { href: "#jami-summa-qanday-hisoblanadi-formula", label: "Как считается итоговая сумма: формула" },
          { href: "#ishlangan-misol-3-7-va", label: "Пример расчёта: сколько стоит аренда на 3, 7 и 14 дней?" },
          { href: "#botdagi-jami-narxdan-kunlik-narxni", label: "Как узнать цену за день, если известна только итоговая сумма?" },
          { href: "#nega-bir-xil-gift-ertaga", label: "Почему завтра тот же подарок стоит иначе?" },
          { href: "#tolov-usuli-yakuniy-summani-ozgartiradimi", label: "Влияет ли способ оплаты на итоговую сумму?" },
          { href: "#ustama-fragment-komissiyasi-bilan-bir", label: "Наценка — это то же самое, что комиссия Fragment?" },
          { href: "#tolovdan-keyin-nimani-tekshirish-kerak", label: "Что проверить после оплаты и сколько стоит продление?" },
        ]}
      />
      <h2 id="nft-ijara-narxi-oynadagi-qaysi">Цена аренды NFT: что значит каждая цифра в окне?</h2>
      <p>Когда вы открываете лот и выбираете срок, цена показывается в трёх строках. Каждая строка означает своё. Чаще всего в расчётах ошибаются, когда путают эти строки.</p>
      <CompareTable
        headers={["Строка", "Что означает", "Умножается на число дней?"]}
        rows={[
          ["«so‘m/kun» (сум в день)", "Цена аренды за одни сутки (1 день = 24 часа)", "Да"],
          ["«Bir martalik ustama» (разовая наценка)", "Расходы сети (блокчейна). Берётся один раз за аренду", "Нет"],
          ["«Jami» (итого)", "Сумма за весь срок без комиссии способа оплаты", "Дневная часть умножена, наценка прибавлена один раз"],
        ]}
      />
      <p>Две частые ошибки:</p>
      <ul>
        <li><b>Принять «so‘m/kun» за цену всего срока.</b> Тогда аренда на 7 дней выйдет примерно в семь раз дороже, чем вы ждали.</li>
        <li><b>Прибавлять наценку к каждому дню.</b> Тогда долгая аренда покажется дороже, чем на самом деле, и вы выберете слишком короткий срок.</li>
      </ul>
      <p>Чем аренда отличается от покупки, здесь не объясняем: это есть в <Link href="/blog/telegram-nft-sovga-ijarasi">статье об аренде NFT-подарков в Telegram</Link>. Эта статья только о том, как считать сумму.</p>
      <h2 id="jami-summa-qanday-hisoblanadi-formula">Как считается итоговая сумма: формула</h2>
      <p>Расчёт в окне аренды держится на одной формуле:</p>
      <Notice label={"Важно"}>Jami = so‘m/kun × число дней + Bir martalik ustama</Notice>
      <p>Из формулы следуют три практических вывода:</p>
      <ul>
        <li><b>Наценка не зависит от срока.</b> Её прибавляют один раз и при аренде на 2 дня, и при аренде на 20 дней. Чем дольше срок, тем меньшая часть наценки приходится на один день.</li>
        <li><b>Один день — это 24 часа.</b> День считают по часам, а не по датам в календаре. Например, день, который начался в 14:00, закончится в 14:00 на следующий день.</li>
        <li><b>Срок выбирается не произвольно.</b> У каждого лота указано наименьшее и наибольшее число дней, и срок выбирается в этих пределах. Например, если у лота срок «от 3 до 30 дней» (условный пример), на 1 день его не взять.</li>
      </ul>
      <p>Эта формула относится к окну аренды в Mini App StarsPaymee. StarsPaymee — независимый сервис. На официальных страницах Telegram и Fragment, в том числе на <a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">странице о том, как работает Fragment</a>, описания тарифов на аренду подарков мы не нашли. Поэтому не стоит считать этот расчёт тарифом Telegram или Fragment.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="ishlangan-misol-3-7-va">Пример расчёта: сколько стоит аренда на 3, 7 и 14 дней?</h2>
      <p>Все цифры в таблице условные: лот, дату, время и цену мы придумали, чтобы показать расчёт. Допустим, цена в день — 6 000 сумов, наценка — 4 000 сумов.</p>
      <CompareTable
        headers={["Лот (условно)", "Дата (условно)", "Время в Ташкенте (UTC+5)", "Дней", "so‘m/kun", "Наценка", "Jami", "В среднем за день"]}
        rows={[
          ["Gift #842", "13.12.2026", "14:00", "3", "6 000", "4 000", "22 000", "7 333"],
          ["Gift #842", "13.12.2026", "14:00", "7", "6 000", "4 000", "46 000", "6 571"],
          ["Gift #842", "13.12.2026", "14:00", "14", "6 000", "4 000", "88 000", "6 286"],
        ]}
      />
      <p>Как это посчитано:</p>
      <ul>
        <li>3 × 6 000 + 4 000 = 22 000 сумов; 22 000 ÷ 3 ≈ 7 333 сума в день.</li>
        <li>7 × 6 000 + 4 000 = 46 000 сумов; 46 000 ÷ 7 ≈ 6 571 сум в день.</li>
        <li>14 × 6 000 + 4 000 = 88 000 сумов; 88 000 ÷ 14 ≈ 6 286 сумов в день.</li>
      </ul>
      <p>Чем дольше срок, тем ниже средняя цена за день, но тем больше итоговая сумма. Верно и то, и другое. Если подарок нужен в профиле на неделю, брать 14 дней только потому, что «в день дешевле», — не экономия. В этом примере за семь лишних дней вы переплатите 42 000 сумов.</p>
      <h2 id="botdagi-jami-narxdan-kunlik-narxni">Как узнать цену за день, если известна только итоговая сумма?</h2>
      <p>Иногда у вас есть только «Jami»: сумму назвал друг или вы сами записали её вчера. Чтобы узнать реальную цену за день, возьмите одно актуальное предложение и разделите итоговую сумму на число дней. Чтобы расчёт имел смысл, запишите три вещи: <b>дату и время</b> (цена меняется каждый день), <b>номер подарка</b> (экземпляры одной коллекции стоят по-разному) и <b>единицу тарифа</b> («so‘m/kun» или «Jami»).</p>
      <Steps>
        <Step title={"Откройте лот"}>запустите @StarsPaymee_bot и в Mini App перейдите в «Gift ijara» → «Katalog» (каталог). Выберите подарок и запишите его номер (например, #842).</Step>
        <Step title={"Выберите срок"}>укажите число дней в пределах, которые разрешены для этого лота.</Step>
        <Step title={"Запишите дату и время"}>по Ташкенту, например «13.12.2026, 14:00». Завтра этот же лот может стоить иначе.</Step>
        <Step title={"Разберитесь с единицами"}>отметьте, у какой цифры стоит «so‘m/kun», а какая из них «Jami».</Step>
        <Step title={"Посчитайте"}>(Jami − наценка) ÷ дни = чистая цена за день; Jami ÷ дни = цена за день вместе с наценкой. Например, Jami 46 000, наценка 4 000, срок 7 дней: (46 000 − 4 000) ÷ 7 = 6 000 сумов, 46 000 ÷ 7 ≈ 6 571 сум.</Step>
        <Step title={"Сверьте с окном"}>если первое число совпало со строкой «so‘m/kun», расчёт верный. Если нет, до оплаты напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и приложите номер лота и скриншот окна.</Step>
      </Steps>
      <p>Сравнивая два лота, берите второе число — цену за день с наценкой: именно столько вы платите.</p>
      <p>Если с расчётом всё понятно, посмотрите сегодняшние цены в каталоге: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Открыть каталог Gift ijara</a>.</p>
      <h2 id="nega-bir-xil-gift-ertaga">Почему завтра тот же подарок стоит иначе?</h2>
      <p>Вчерашний расчёт не годится для сегодняшней оплаты. Причины такие:</p>
      <ul>
        <li><b>Цена считается в сумах по курсу TON.</b> Когда меняется курс, меняются и «so‘m/kun», и «Jami». Какой курс сегодня, в этой статье не проверено.</li>
        <li><b>Экземпляры одной коллекции не одинаковы.</b> В <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">документации Telegram API</a> сказано: улучшенный (upgrade) подарок получает один из десятков вариантов, нарисованных художниками Telegram, а также случайные дополнительные атрибуты и номер. Шанс выпадения у каждого атрибута свой. Поэтому два лота из одной коллекции могут стоить по-разному. Подробнее: <Link href="/blog/telegram-gift-price">Почему один и тот же Telegram Gift стоит по-разному</Link>.</li>
        <li><b>У подарков с чёрным фоном наценка на короткий срок может быть выше.</b> С какого срока эта разница перестаёт действовать, видно в данных лота в каталоге. Например (условно): если у обычного лота наценка 4 000 сумов, то при аренде подарка с чёрным фоном на 2 дня она может быть намного выше, и средняя цена за день резко вырастет. Как найти такие подарки, рассказано в <Link href="/blog/qora-fonli-nft-sovga-topish-olish">статье о NFT-подарках с чёрным фоном</Link>.</li>
      </ul>
      <p>Практическое правило: перед оплатой откройте окно ещё раз и смотрите на «Jami» в этот момент.</p>
      <h2 id="tolov-usuli-yakuniy-summani-ozgartiradimi">Влияет ли способ оплаты на итоговую сумму?</h2>
      <p>Да, может повлиять. «Jami» — это цена самой аренды. Если у способа оплаты есть комиссия, она добавляется отдельной строкой в окне подтверждения платежа.</p>
      <CompareTable
        headers={["Способ оплаты", "Комиссия способа", "На что обратить внимание"]}
        rows={[
          ["«QR code bilan to‘lash» (оплата по QR-коду)", "Нет", "Только UzCard/HUMO. Сохраните QR и откройте его через QR-сканер в приложении банка → «Галерея». Переводите ровно указанную сумму"],
          ["«Balansdan to‘lash» (оплата с баланса)", "Нет", "На балансе бота должно хватать денег"],
          ["Click SuperApp", "Есть", "Комиссия отдельной строкой в окне подтверждения"],
          ["Payme", "Есть", "Комиссия отдельной строкой в окне подтверждения"],
          ["Uzum Bank", "Есть", "Комиссия отдельной строкой в окне подтверждения"],
          ["Paynet (приложение или терминал)", "Есть", "Комиссия отдельной строкой в окне подтверждения"],
        ]}
      />
      <p>При оплате через Click или Payme вы платите «Jami» плюс комиссию. Например, если «Jami» — 46 000 сумов (условно), к оплате выйдет немного больше. Размер комиссии в этой статье не проверен: смотрите его в окне подтверждения.</p>
      <p>Будьте внимательны в трёх случаях:</p>
      <ul>
        <li>При оплате по QR не меняйте сумму: платёж на другую сумму автоматически не найдётся.</li>
        <li>Если срок действия QR истёк, оплатить по нему нельзя. Придётся создать новый заказ, и цена будет по курсу на тот момент.</li>
        <li>Если истёк срок страницы оплаты, появится надпись «To‘lov muddati tugadi» («Срок оплаты истёк»).</li>
      </ul>
      <h2 id="ustama-fragment-komissiyasi-bilan-bir">Наценка — это то же самое, что комиссия Fragment?</h2>
      <p>Нет, это разные вещи.</p>
      <Notice label={"Важно"}>По данным <a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">страницы Fragment</a>, Fragment — платформа, через которую пользователи обмениваются коллекционными предметами. С каждой продажи она берёт комиссию 5%: и при прямой продаже, и с самой высокой ставки по итогам аукциона (проверено: 2026-12-13).</Notice>
      <p>Fragment указывает этот процент для продаж. «Bir martalik ustama» в окне StarsPaymee — отдельная строка в цене аренды, это расходы сети. Не добавляйте процент Fragment к расчёту аренды сами: вы платите только то, что указано в строках окна аренды, и комиссию выбранного способа оплаты.</p>
      <p>При аренде у Fragment другая роль: через него ваш профиль подключается один раз. Сервисы Telegram подключаются на Fragment виджетом «Connect Telegram». Одноразовая ссылка из Mini App действует 1 минуту. Когда Telegram спросит «Log in to fragment.com», подтвердите вход сами.</p>
      <h2 id="tolovdan-keyin-nimani-tekshirish-kerak">Что проверить после оплаты и сколько стоит продление?</h2>
      <p>После оплаты проверьте, что подарок появился в профиле и срок указан правильно.</p>
      <Steps>
        <Step title={"Статус в сети"}>аренду в блокчейне оформляют обычно за 30–60 секунд. Даже если закрыть окно, процесс продолжится, и результат придёт в бот.</Step>
        <Step title={"Профиль"}>подарок закрепляется в профиле обычно за 10–40 секунд. После этого он появится в разделе «Подарки» вашего профиля в Telegram.</Step>
        <Step title={"«Ijaralarim»"}>(мои аренды) — здесь виден статус и оставшееся время. Запишите время окончания по Ташкенту, чтобы не опоздать с продлением.</Step>
        <Step title={"«Uzaytirish»"}>(продлить) — есть у активной аренды. Подарок остаётся в профиле, увеличивается только срок. Цену смотрите в окне в момент продления: курс мог измениться. Иногда появляется надпись «Hozir uzaytirib bo‘lmaydi» («Сейчас продлить нельзя»).</Step>
        <Step title={"«Qayta ulash»"}>(переподключить) — чтобы подарок показывался на другом аккаунте. Число попыток в день ограничено, так что не нажимайте эту кнопку просто чтобы проверить.</Step>
        <Step title={"Если произошла ошибка"}>при сообщении «Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi.» («Аренда не оформлена по технической причине. Если вы оплатили, деньги вернутся») деньги вернут. Если остались вопросы, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</Step>
      </Steps>
      <p>Арендованный подарок нельзя продать, передать на другой аккаунт или вывести в TON. Когда срок закончится, он вернётся автоматически. Перевод и аукцион через блокчейн TON, о которых пишет <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">блог Telegram</a>, к арендованному подарку не относятся.</p>
      <p>Если подарок нужен в профиле на время — <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Открыть каталог Gift ijara</a>. Если хотите, чтобы он стал вашим насовсем, загляните в раздел «NFT bozor» (NFT-маркет) в том же Mini App: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть подарки в NFT bozor</a>. Общее представление о маркете даёт <Link href="/blog/starspaymee-nft-market">статья о NFT Market</Link>, об обычных подарках — <Link href="/gifts">страница подарков</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain… (January 24, 2025)" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace… (May 8, 2025)" },
          { href: "https://fragment.com/about", label: "How does Fragment work?" },
          { href: "https://ton.org/", label: "TON — The Leading L1 Blockchain" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Сумма аренды в боте — за день или за весь срок?", answer: "Число, рядом с которым написано «so‘m/kun», — цена за сутки. Платите вы сумму из строки «Jami»: в неё входят все выбранные дни и разовая наценка." },
  { question: "Разовую наценку прибавляют к каждому дню?", answer: "Нет. Это расходы сети, и к аренде её прибавляют только один раз: при аренде на 3 дня и на 14 дней она одна и та же." },
  { question: "Почему вчерашняя цена аренды сегодня другая?", answer: "Цена аренды пересчитывается в сумы по курсу TON. Если курс изменился, меняется и сумма в сумах. Перед оплатой откройте окно лота заново." },
  { question: "Арендовать на долгий срок дешевле?", answer: "Если «so‘m/kun» не меняется, средняя цена за день снижается: наценка делится на большее число дней. Но итоговая сумма растёт, поэтому платить за дни, которые вам не нужны, — не экономия." },
  { question: "Если платить через Click или Payme, сумма будет больше «Jami»?", answer: "Может быть: у Click SuperApp, Payme, Uzum Bank и Paynet комиссия способа добавляется отдельной строкой в окне подтверждения. У «QR code bilan to‘lash» и «Balansdan to‘lash» такой комиссии нет." },
  { question: "Почему аренда подарка с чёрным фоном на день-два дороже?", answer: "У таких подарков наценка на короткий срок может быть выше. С какого срока эта разница пропадает, смотрите в данных лота в каталоге." },
  { question: "При продлении аренды снова платить наценку?", answer: "Цену продления показывают, когда вы нажимаете «Uzaytirish» в разделе «Ijaralarim». Есть ли там строка наценки, видно в этом окне: заранее в статье это не проверено." },
  { question: "Можно оплатить аренду в Stars или TON?", answer: "В окне оплаты Gift ijara все способы — в сумах: «QR code bilan to‘lash», Click SuperApp, Payme, Uzum Bank, Paynet и баланс бота. TON нужен только как курс, по которому считается цена." },
  { question: "Если аренда не оформилась, деньги вернут?", answer: "Если появилось сообщение «Texnik sabab tufayli ijara olinmadi», оплату вернут. Если возврат задерживается, отправьте номер заказа в @StarsPaymeeSupport." },
  { question: "Нужно ли прибавлять к цене аренды 5% комиссии Fragment?", answer: "Fragment указывает 5% для продаж коллекционных предметов (проверено: 2026-12-13). За аренду вы платите то, что указано в строках окна Mini App, плюс комиссию способа оплаты — другие проценты сами не добавляйте." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>The “so‘m/day” amount is the price of one day of NFT gift rental. “Total” is what you pay for the whole term you choose. In the “Gift rental” window of the @StarsPaymee_bot Mini App, Total is the daily price multiplied by the number of days, plus a one-time surcharge. Paying with Click, Payme, Uzum Bank or Paynet adds a method fee on a separate line. You’ll only see exact figures in the live catalog.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#nft-ijara-narxi-oynadagi-qaysi", label: "NFT gift rental price: what does each number in the window mean?" },
          { href: "#jami-summa-qanday-hisoblanadi-formula", label: "How the Total is calculated: the formula" },
          { href: "#ishlangan-misol-3-7-va", label: "Worked example: what do 3, 7 and 14 days cost?" },
          { href: "#botdagi-jami-narxdan-kunlik-narxni", label: "How to find the daily price from the bot’s total" },
          { href: "#nega-bir-xil-gift-ertaga", label: "Why the same gift costs something else tomorrow" },
          { href: "#tolov-usuli-yakuniy-summani-ozgartiradimi", label: "Does the payment method change the final amount?" },
          { href: "#ustama-fragment-komissiyasi-bilan-bir", label: "Is the surcharge the same as Fragment’s commission?" },
          { href: "#tolovdan-keyin-nimani-tekshirish-kerak", label: "What to check after paying, and what an extension costs" },
        ]}
      />
      <h2 id="nft-ijara-narxi-oynadagi-qaysi">NFT gift rental price: what does each number in the window mean?</h2>
      <p>Open a lot and pick a term, and the price appears on three lines. Each line means something different. Most mistakes come from mixing them up. The Uzbek interface labels are shown in brackets.</p>
      <CompareTable
        headers={["Line", "What it means", "Multiplied by the number of days?"]}
        rows={[
          ["“so‘m/day” (“so‘m/kun”)", "Price of one rental day (1 day = 24 hours)", "Yes"],
          ["“One-time surcharge” (“Bir martalik ustama”)", "Blockchain cost, charged once per rental", "No"],
          ["“Total” (“Jami”)", "Amount for the whole term (method fee not included)", "Daily part multiplied, surcharge added once"],
        ]}
      />
      <p>Two mistakes come up a lot:</p>
      <ul>
        <li><b>Taking the “so‘m/day” figure as the price for the whole term.</b> Then a 7-day rental costs about seven times more than you expected.</li>
        <li><b>Adding the surcharge to every day.</b> Then a long rental looks more expensive than it is, and you may pick a short term you don’t need.</li>
      </ul>
      <p>This guide doesn’t cover the difference between renting and buying. That’s in the <Link href="/blog/telegram-nft-sovga-ijarasi">article on Telegram NFT gift rental</Link>. Here we only do the maths.</p>
      <h2 id="jami-summa-qanday-hisoblanadi-formula">How the Total is calculated: the formula</h2>
      <p>The rental window uses one formula:</p>
      <Notice label={"Important"}>Total = so‘m/day × number of days + One-time surcharge</Notice>
      <p>Three things follow from it:</p>
      <ul>
        <li><b>The surcharge doesn’t depend on the term.</b> It’s added once, whether you rent for 2 days or 20. The longer the rental, the less of the surcharge falls on each day.</li>
        <li><b>One day is 24 hours.</b> Days are counted in hours, not by calendar date. For example, a day that starts at 14:00 ends at 14:00 the next day.</li>
        <li><b>You can’t pick just any term.</b> Each lot shows a minimum and maximum number of days, and you choose within that range. If a lot says “3 to 30 days” (made-up example), you can’t rent it for 1 day.</li>
      </ul>
      <p>This formula applies to the rental window in the StarsPaymee Mini App. StarsPaymee is an independent service. We found no description of gift rental pricing on Telegram’s or Fragment’s official pages, including <a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">Fragment’s page on how it works</a>. So don’t treat this as a Telegram or Fragment rate.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="ishlangan-misol-3-7-va">Worked example: what do 3, 7 and 14 days cost?</h2>
      <p>All figures in the table are made up. The lot, date, time and prices are invented just to show the maths. Say the daily price is 6 000 so‘m and the surcharge is 4 000 so‘m.</p>
      <CompareTable
        headers={["Lot (made up)", "Date (made up)", "Tashkent time (UTC+5)", "Days", "so‘m/day", "Surcharge", "Total", "Average per day"]}
        rows={[
          ["Gift #842", "13.12.2026", "14:00", "3", "6 000", "4 000", "22 000", "7 333"],
          ["Gift #842", "13.12.2026", "14:00", "7", "6 000", "4 000", "46 000", "6 571"],
          ["Gift #842", "13.12.2026", "14:00", "14", "6 000", "4 000", "88 000", "6 286"],
        ]}
      />
      <p>The calculation:</p>
      <ul>
        <li>3 × 6 000 + 4 000 = 22 000 so‘m; 22 000 ÷ 3 ≈ 7 333 so‘m per day.</li>
        <li>7 × 6 000 + 4 000 = 46 000 so‘m; 46 000 ÷ 7 ≈ 6 571 so‘m per day.</li>
        <li>14 × 6 000 + 4 000 = 88 000 so‘m; 88 000 ÷ 14 ≈ 6 286 so‘m per day.</li>
      </ul>
      <p>The longer the term, the lower the average per day and the higher the Total. Both are true at once. If you only want the gift on your profile for a week, taking 14 days because it’s “cheaper per day” saves nothing. In this example you’d pay 42 000 so‘m extra for seven days you don’t need.</p>
      <h2 id="botdagi-jami-narxdan-kunlik-narxni">How to find the daily price from the bot’s total</h2>
      <p>Sometimes all you have is a Total: a figure a friend told you, or one you wrote down yesterday. To get the real daily price, take one live offer and divide the Total by the number of days. The result only means something if you write down three things: <b>date and time</b> (prices change from day to day), <b>gift number</b> (copies in the same collection cost different amounts) and <b>which line it is</b> (“so‘m/day” or “Total”).</p>
      <Steps>
        <Step title={"Open the lot"}>start @StarsPaymee_bot and go to “Gift rental” → “Catalog” in the Mini App. Pick a gift and write down its number (e.g. #842).</Step>
        <Step title={"Pick the term"}>choose a number of days between the lot’s minimum and maximum.</Step>
        <Step title={"Write down the date and time"}>in Tashkent time, e.g. “13.12.2026, 14:00”. The same lot may have a different price tomorrow.</Step>
        <Step title={"Match each figure to its line"}>note which number sits next to “so‘m/day” and which one is “Total”.</Step>
        <Step title={"Do the maths"}>(Total − surcharge) ÷ days = net daily price; Total ÷ days = daily price with the surcharge included. Example: Total 46 000, surcharge 4 000, term 7 days: (46 000 − 4 000) ÷ 7 = 6 000 so‘m, and 46 000 ÷ 7 ≈ 6 571 so‘m.</Step>
        <Step title={"Check against the window"}>if the first result matches the “so‘m/day” line, your maths is right. If it doesn’t, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before paying and include the lot number and a screenshot of the window.</Step>
      </Steps>
      <p>When comparing two lots, use the second figure, the daily price with the surcharge included. That’s what you actually pay.</p>
      <p>Once the maths makes sense, check today’s prices in the catalog: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse the Gift rental catalog</a>.</p>
      <h2 id="nega-bir-xil-gift-ertaga">Why the same gift costs something else tomorrow</h2>
      <p>Yesterday’s numbers aren’t a safe guide to what you’ll pay today. Here’s why:</p>
      <ul>
        <li><b>The price is converted to so‘m from the TON rate.</b> When the rate moves, both “so‘m/day” and “Total” change. We haven’t confirmed today’s rate in this article.</li>
        <li><b>Copies in one collection aren’t identical.</b> According to the <a href={"https://core.telegram.org/api/gifts"} target="_blank" rel="noopener noreferrer">Telegram API documentation</a>, an upgraded gift gets one of dozens of variations made by Telegram artists, plus a random set of extra attributes and a number. Each attribute has its own chance of appearing. That’s why two lots from the same collection can cost different amounts. More on this: <Link href="/blog/telegram-gift-price">Why the same Telegram Gift has two different prices</Link>.</li>
        <li><b>Black-background gifts may have a higher surcharge for short terms.</b> The lot details in the catalog show which terms this applies to. For example (made up), if a regular lot has a 4 000 so‘m surcharge, a black-background lot rented for 2 days could have a much higher one, which pushes the average daily price up sharply. To find these gifts, see the <Link href="/blog/qora-fonli-nft-sovga-topish-olish">article on black-background NFT gifts</Link>.</li>
      </ul>
      <p>Rule of thumb: reopen the window right before you pay and look at the Total shown at that moment.</p>
      <h2 id="tolov-usuli-yakuniy-summani-ozgartiradimi">Does the payment method change the final amount?</h2>
      <p>Yes, it can. “Total” is the price of the rental itself. Any method fee is added as a separate line in the payment confirmation window.</p>
      <CompareTable
        headers={["Payment method", "Method fee", "What to watch"]}
        rows={[
          ["“Pay with QR code”", "None", "UzCard/HUMO only. Save the QR and open it from the QR scanner in your banking app → “Gallery”. Send exactly the amount shown"],
          ["“Pay from balance”", "None", "Your bot balance must cover the amount"],
          ["Click SuperApp", "Yes", "Shown as a separate line in the confirmation window"],
          ["Payme", "Yes", "Shown as a separate line in the confirmation window"],
          ["Uzum Bank", "Yes", "Shown as a separate line in the confirmation window"],
          ["Paynet (app or terminal)", "Yes", "Shown as a separate line in the confirmation window"],
        ]}
      />
      <p>If you pay with Click or Payme, you pay the Total plus the method fee. So if the Total is 46 000 so‘m (made up), the amount you pay will be a little higher. We haven’t confirmed the fee in this article. You’ll see it in the confirmation window.</p>
      <p>Watch out for three things:</p>
      <ul>
        <li>When paying by QR, don’t change the amount. A different amount won’t be matched automatically.</li>
        <li>If the QR expires, you can’t pay with it. Open a new order, and the price will be recalculated at the current rate.</li>
        <li>If the payment page times out, you’ll see “Payment time expired” (“To‘lov muddati tugadi”).</li>
      </ul>
      <h2 id="ustama-fragment-komissiyasi-bilan-bir">Is the surcharge the same as Fragment’s commission?</h2>
      <p>No, they’re two different things.</p>
      <Notice label={"Important"}>According to <a href={"https://fragment.com/about"} target="_blank" rel="noopener noreferrer">Fragment’s page</a>, Fragment is a platform that helps users trade collectibles with each other. It takes a 5% platform fee on each sale, both direct sales and the highest bid when an auction ends (checked: 2026-12-13).</Notice>
      <p>Fragment states this percentage for sales. The “One-time surcharge” in the StarsPaymee window is a separate line in the rental price, covering the blockchain cost. Don’t add Fragment’s percentage to the rental yourself. What you pay is the lines in the rental window plus the fee for your payment method.</p>
      <p>Fragment has a different job in rentals: you connect your profile through it once. Telegram services on Fragment are connected with the “Connect Telegram” widget. The one-time link the Mini App gives you is valid for 1 minute, and when Telegram asks “Log in to fragment.com”, you confirm it yourself.</p>
      <h2 id="tolovdan-keyin-nimani-tekshirish-kerak">What to check after paying, and what an extension costs</h2>
      <p>After paying, check that the gift is on your profile and that the term looks right.</p>
      <Steps>
        <Step title={"Blockchain status"}>the rental is usually registered on the blockchain in 30–60 seconds. Closing the window doesn’t stop it, and the result is sent to the bot.</Step>
        <Step title={"Profile"}>attaching the gift to your profile usually takes 10–40 seconds. After that it shows in the “Gifts” section of your Telegram profile.</Step>
        <Step title={"“My rentals”"}>(“Ijaralarim”) — the status and remaining time are shown here. Note the end time in Tashkent time so you don’t miss the chance to extend.</Step>
        <Step title={"“Extend”"}>(“Uzaytirish”) — available while a rental is active. The gift stays on your profile and only the term gets longer. Check the price in the window at that moment, because the rate may have changed. Sometimes you’ll see “Can’t extend right now” (“Hozir uzaytirib bo‘lmaydi”).</Step>
        <Step title={"“Reconnect”"}>(“Qayta ulash”) — shows the gift on a different account. Daily attempts are limited, so don’t tap it just to test.</Step>
        <Step title={"If something fails"}>if you see “The rental couldn’t be completed for a technical reason. If you paid, the money will be refunded.” (“Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi.”), you’ll get your money back. If you still have questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</Step>
      </Steps>
      <p>A rented gift can’t be sold, sent to another account or withdrawn to TON, and it goes back automatically when the term ends. The <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram blog</a> describes transferring or auctioning gifts via the TON blockchain, but that doesn’t apply to rented gifts.</p>
      <p>If you only want to show a gift on your profile for a while, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">browse the Gift rental catalog</a>. If you want to own it outright, look at the “NFT market” (“NFT bozor”) section in the same Mini App: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse gifts in the NFT market</a>. For a general overview of the market, see the <Link href="/blog/starspaymee-nft-market">NFT Market article</Link>. For regular gifts, see the <Link href="/gifts">gifts page</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/api/gifts", label: "Telegram Gifts" },
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain… (January 24, 2025)" },
          { href: "https://telegram.org/blog/gift-marketplace-and-more", label: "Gift Marketplace… (May 8, 2025)" },
          { href: "https://fragment.com/about", label: "How does Fragment work?" },
          { href: "https://ton.org/", label: "TON — The Leading L1 Blockchain" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Is the rental amount in the bot for one day or the whole term?", answer: "The figure next to “so‘m/day” is the price of one 24-hour day. What you pay is on the “Total” line, which includes all the days you picked plus the one-time surcharge." },
  { question: "Is the one-time surcharge added to every day?", answer: "No. It covers the blockchain cost and is added only once per rental. You pay it once whether you rent for 3 days or 14." },
  { question: "Why is the rental price I worked out yesterday different today?", answer: "The rental price is converted to so‘m from the TON rate, so when the rate changes, the so‘m amount changes too. Reopen the lot window before you pay." },
  { question: "Is renting for longer cheaper?", answer: "If “so‘m/day” stays the same, the average per day drops because the surcharge is spread over more days. But the Total goes up, so paying for days you don’t need doesn’t save you anything." },
  { question: "If I pay with Click or Payme, will I pay more than the Total?", answer: "You may. With Click SuperApp, Payme, Uzum Bank and Paynet, a method fee is added as a separate line in the confirmation window. “Pay with QR code” and “Pay from balance” have no method fee." },
  { question: "Why does renting a black-background gift for a day or two cost more?", answer: "These gifts may have a higher surcharge for short rentals. The lot details in the catalog show at what term the difference goes away." },
  { question: "If I extend a rental, do I pay the surcharge again?", answer: "You’ll see the extension price when you tap “Extend” in “My rentals”. That window shows whether there’s a surcharge line. We haven’t confirmed this in advance here." },
  { question: "Can I pay for a rental with Stars or TON?", answer: "Gift rental payment methods are all in so‘m: “Pay with QR code”, Click SuperApp, Payme, Uzum Bank, Paynet and the bot balance. TON only comes in as the rate the price is calculated from." },
  { question: "If the rental fails, do I get my money back?", answer: "If you see the message that the rental couldn’t be completed for a technical reason, the amount you paid is refunded. If the refund is slow, send your order number to @StarsPaymeeSupport." },
  { question: "Should I add Fragment’s 5% commission to the rental price?", answer: "Fragment states its 5% for sales of collectibles (checked: 2026-12-13). What you pay for a rental is the lines in the Mini App window plus the method fee. Don’t add any other percentage yourself." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  keywords: ["nft ijara narxi","telegram gift arenda qancha","nft ijara so‘mda","telegram nft gift ijara narxi","gift ijara kunlik narx","nft sovga ijarasi qancha turadi","telegram gift ijara jami summa","аренда nft подарка telegram цена","сколько стоит аренда подарка telegram","аренда telegram gift в сумах","цена аренды nft gift за день"],
  howToSteps: [
    { name: "Lotni oching", text: "@StarsPaymee_bot’ni ishga tushiring, Mini App’da «Gift ijara» → «Katalog» bo‘limiga o‘ting. Giftni tanlab, raqamini yozib oling (masalan, #842)." },
    { name: "Muddatni tanlang", text: "lotdagi eng kam va eng ko‘p kun oralig‘ida kunlar sonini belgilang." },
    { name: "Sana va vaqtni yozing", text: "Toshkent vaqti bilan, masalan «13.12.2026, 14:00». Ertaga shu lot boshqa narxda chiqishi mumkin." },
    { name: "Tarif birligini ajrating", text: "qaysi raqam yonida «so‘m/kun» turganini va qaysi biri «Jami» ekanini belgilang." },
    { name: "Hisoblang", text: "(Jami − ustama) ÷ kunlar = toza kunlik narx; Jami ÷ kunlar = ustama bilan birga kunlik narx. Masalan, Jami 46 000, ustama 4 000, muddat 7 kun: (46 000 − 4 000) ÷ 7 = 6 000 so‘m, 46 000 ÷ 7 ≈ 6 571 so‘m." },
    { name: "Oyna bilan solishtiring", text: "birinchi natija «so‘m/kun» qatoriga mos kelsa, hisob to‘g‘ri. Mos kelmasa, to‘lovdan oldin @StarsPaymeeSupport’ga lot raqami va oyna skrinshoti bilan yozing." },
  ],
  locales: {
    uz: {
      title: "NFT ijara narxi: botdagi summa bir kunlikmi yoki butun muddatlikmi?",
      excerpt: "Botdagi «so‘m/kun» — bir kunlik ijara narxi, «Jami» esa butun muddat uchun to‘lanadigan summa. Maqolada formula, 3–14 kunlik shartli hisob va to‘lov usuli haqi ko‘rsatilgan.",
      metaTitle: "NFT ijara narxi: botdagi summa bir kunlikmi",
      metaDescription: "Botdagi «so‘m/kun» — bir kunlik ijara narxi, «Jami» esa butun muddat uchun to‘lanadigan summa. Maqolada formula, 3–14 kunlik shartli hisob va to‘lov usuli…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Цена аренды NFT-подарка: сумма в боте за день или за весь срок?",
      excerpt: "Как читать окно аренды NFT-подарка в @StarsPaymee_bot: что значат «so‘m/kun», «Jami» и разовая наценка. Внутри формула, условный расчёт на 3, 7 и 14 дней и комиссии способов оплаты.",
      metaTitle: "Цена аренды NFT-подарка: сумма в боте за день",
      metaDescription: "Как читать окно аренды NFT-подарка в @StarsPaymee_bot: что значат «so‘m/kun», «Jami» и разовая наценка.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "NFT gift rental price: is the bot’s amount per day or for the whole term?",
      excerpt: "The “so‘m/day” figure is the price of one rental day, and “Total” covers the whole term. This guide gives the formula, a worked 3, 7 and 14 day example with made-up numbers and the payment method fees.",
      metaTitle: "NFT gift rental price: is the bot’s amount per day",
      metaDescription: "The “so‘m/day” figure is the price of one rental day, and “Total” covers the whole term. This guide gives the formula, a worked 3, 7 and 14 day example with…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
