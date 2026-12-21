import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "tugilgan-kunga-nft-ijara-muddati";

/**
 * Tug‘ilgan kunga NFT ijara uchun 1 kun yetadimi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-21): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Tug‘ilgan kunida Telegram profiliga NFT sovg‘a qo‘ymoqchi bo‘lgan foydalanuvchi «tugilgan kunga nft ijara» deb qidirib, ijarani qachon boshlash va necha kunga olish kerakligini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-21):
 *   https://telegram.org/blog/wear-gifts-blockchain-and-more
 *   https://core.telegram.org/constructor/emojiStatusCollectible
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Tug‘ilgan kunga NFT ijara olmoqchi bo‘lsangiz va sovg‘a ertaga kechqurun profilingizda turishi kerak bo‘lsa, ijarani ertaga kunduzi boshlaganingiz ma’qul. Tanlagan sovg‘angiz bir kunga berilsa, 24 soatlik muddat kechki bayramga ham, yarim tundan keyingi tabriklarga ham yetadi. Profilni tekshirishga ham vaqt qoladi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#tugilgan-kunga-nft-ijara-qachon", label: "Tug‘ilgan kunga NFT ijara qachon boshlangani ma’qul?" },
          { href: "#shanba-soat-20-00-dagi", label: "Shanba soat 20:00 dagi bayramga 1 kun yetadimi?" },
          { href: "#qaysi-holatda-2-kunlik-ijara", label: "Qaysi holatda 2 kunlik ijara kerak bo‘ladi?" },
          { href: "#giftni-faqat-bir-necha-soatga", label: "Giftni faqat bir necha soatga ijaraga olsa bo‘ladimi?" },
          { href: "#1-va-2-kunlik-ijara", label: "1 va 2 kunlik ijara narxini qanday solishtirish kerak?" },
          { href: "#mini-appda-tugilgan-kun-uchun", label: "Mini App’da tug‘ilgan kun uchun ijara olish tartibi" },
          { href: "#sovga-profilga-chiqishi-uchun-qancha", label: "Sovg‘a profilga chiqishi uchun qancha vaqt kerak?" },
          { href: "#ijaradagi-nft-sovgani-emoji-statusga", label: "Ijaradagi NFT sovg‘ani emoji-statusga qanday qo‘yaman?" },
          { href: "#bayram-chozilsa-ijara-muddatini-uzaytirish", label: "Bayram cho‘zilsa, ijara muddatini uzaytirish mumkinmi?" },
        ]}
      />
      <h2 id="tugilgan-kunga-nft-ijara-qachon">Tug‘ilgan kunga NFT ijara qachon boshlangani ma’qul?</h2>
      <p>Avval sovg‘a profilingizda qaysi vaqtdan boshlab ko‘rinishini xohlashingizni aniqlang. Tug‘ilgan kuningiz shanba bo‘lsa, dastlabki tabriklar shanbaga o‘tar kechasi soat 00:00 da kelishi mumkin. Do‘stlaringiz bilan uchrashuv esa kechki soat 20:00 ga belgilangan bo‘lishi mumkin.</p>
      <p>Faqat kechki uchrashuv uchun tayyorlanayotgan bo‘lsangiz, shanba kunduzi ijara olish qulay. Sovg‘a birinchi tabriklar kelgan paytda ham profilingizda turishini istasangiz, juma oqshomidan boshlab vaqtni hisoblang.</p>
      <p>StarsPaymee Mini App’ida ijara boshlanadigan sanani oldindan tanlash imkoniyati ko‘rsatilmagan. Bugun to‘lab, muddat ertaga avtomatik boshlanishiga ishonib qolmang. Katalogni oldindan ko‘rib chiqib, buyurtmani tadbirga yaqin rasmiylashtirishingiz mumkin.</p>
      <p>Ijaradagi kolleksion sovg‘ani tanlangan muddat davomida profilingizda ko‘rsatasiz. Uni sotish, boshqa odamga o‘tkazish yoki TON’ga chiqarish mumkin emas. Muddat tugagach, sovg‘a avtomatik qaytadi.</p>
      <p>Sovg‘ani bayramdan keyin ham saqlab qolmoqchi bo‘lsangiz, <Link href="/blog/telegram-nft-sovga-ijarasi">NFT sovg‘a ijarasi va xarid o‘rtasidagi farqni</Link> hisobga oling.</p>
      <h2 id="shanba-soat-20-00-dagi">Shanba soat 20:00 dagi bayramga 1 kun yetadimi?</h2>
      <p>StarsPaymee’da <b>1 kunlik ijara 24 soatga teng</b>. Muddat ijara faollashgan paytdan hisoblanadi. To‘lovni tasdiqlagan vaqtingiz bilan ijara faollashgan vaqt orasida farq bo‘lishi mumkin.</p>
      <p>Quyidagi shartli misollarda bayram shanba kuni soat 20:00 da boshlanadi. Barcha vaqtlar Toshkent vaqti bilan berilgan.</p>
      <CompareTable
        headers={["Ijara faollashgan vaqt", "Ijara tugaydigan vaqt", "Kechki bayramga yetadimi?"]}
        rows={[
          ["Juma 15:00", "Shanba 15:00", "5 soat oldin tugaydi"],
          ["Juma 21:00", "Shanba 21:00", "Faqat dastlabki soatga yetadi"],
          ["Shanba 09:00", "Yakshanba 09:00", "Kechki bayram va tungi tabriklarga yetadi"],
          ["Shanba 15:00", "Yakshanba 15:00", "Ertasi kuni tushdan keyingacha yetadi"],
          ["Shanba 19:30", "Yakshanba 19:30", "Yetadi, tayyorgarlik uchun yarim soat qoladi"],
        ]}
      />
      <p>Masalan, shanba soat 15:00 da ijara faollashsa, uchrashuvgacha 5 soat vaqtingiz bo‘ladi. Bayram boshlanganda ijara muddatining yana 19 soati qoladi.</p>
      <p>Juma soat 21:00 da olingan ijara esa shanba oqshomiga yetib keladi, lekin uchrashuv soat 23:00 gacha davom etsa, oxirgi 2 soatda sovg‘a profilingizda bo‘lmaydi.</p>
      <p>Buyurtma bajarilgach, «Ijaralarim» bo‘limidagi qolgan vaqtni rejangiz bilan solishtiring. Jadvaldagi hisob bir kunlik ijaraga ruxsat berilgan sovg‘alar uchun mos.</p>
      <Notice label={"Muhim"}>StarsPaymee Mini App’idagi ijara muddati va xizmat shartlari tekshirilgan: 2026-12-09. Jadvaldagi boshlanish soatlari rejalashtirish uchun shartli misollardir.</Notice>
      <InlineCta text={"Telegram sovg‘alarini ko‘ring"} />
      <h2 id="qaysi-holatda-2-kunlik-ijara">Qaysi holatda 2 kunlik ijara kerak bo‘ladi?</h2>
      <p>Sovg‘a profilingizda turishi kerak bo‘lgan birinchi va oxirgi soat orasidagi vaqtni hisoblang. Bayram ikki kalendar kunga to‘g‘ri kelsa ham, ayrim hollarda bir kunlik ijara yetadi.</p>
      <CompareTable
        headers={["Sovg‘a kerak bo‘lgan vaqt", "Davomiyligi", "Mos muddat"]}
        rows={[
          ["Shanba 18:00–23:00", "5 soat", "1 kun"],
          ["Shanba 14:00 – yakshanba 10:00", "20 soat", "1 kun"],
          ["Juma 23:00 – shanba 22:00", "23 soat", "1 kun, zaxira kam"],
          ["Juma 23:00 – yakshanba 02:00", "27 soat", "2 kun"],
          ["Shanba 10:00 – yakshanba 16:00", "30 soat", "2 kun"],
        ]}
      />
      <p>Bu misollar tanlangan lotning eng kam va eng ko‘p ijara muddati kerakli kunlar soniga mos kelgan holat uchun berilgan.</p>
      <h3>Bir kunlik ijara yetadigan holat</h3>
      <p>Shanba soat 14:00 dan yarim tungacha 10 soat bor. Yakshanba soat 10:00 gacha yana 10 soat o‘tadi. Jami 20 soat chiqadi.</p>
      <p>Bir kunlik ijaradan 4 soat zaxira qoladi. Masalan, sovg‘ani shanba soat 12:00 da faollashtirsangiz, yakshanba soat 12:00 gacha profilingizda ko‘rsatishingiz mumkin. Bayram oldidan ham, rejalashtirilgan oxirgi tabriklardan keyin ham 2 soatdan vaqt qoladi.</p>
      <h3>Ikki kunlik ijara kerak bo‘ladigan holat</h3>
      <p>Shanba soat 10:00 dan yakshanba soat 10:00 gacha 24 soat o‘tadi. Yakshanba kungi uchrashuv soat 16:00 da tugasa, yana 6 soat kerak.</p>
      <p>Bunday rejaga bir kunlik muddat yetmaydi. Ikki kunlik ijara tanlasangiz, bayram davomida muddatni uzaytirish imkoniyatiga bog‘lanib qolmaysiz.</p>
      <p>Agar tug‘ilgan kun uchun o‘zingizga yoki yaqiningizga uzoqroq saqlanadigan sovg‘a izlayotgan bo‘lsangiz, <Link href="/blog/tugilgan-kunga-telegram-sovga-tanlash">tug‘ilgan kunga Telegram sovg‘asini tanlash</Link> qo‘llanmasidagi variantlarni ham solishtirishingiz mumkin.</p>
      <h2 id="giftni-faqat-bir-necha-soatga">Giftni faqat bir necha soatga ijaraga olsa bo‘ladimi?</h2>
      <p>Har bir lotning eng kam va eng ko‘p ijara muddati bor. Katalogda yoqqan sovg‘angizni ochib, avval eng qisqa muddatni tekshiring.</p>
      <p>Masalan, bayram shanba kuni soat 19:00 da boshlanib, 23:00 da tugaydi. Sovg‘a sizga 4 soat kerak. Tanlagan lotingizda eng kam muddat 2 kun deb ko‘rsatilgan bo‘lsa, shu sovg‘a uchun kamida 2 kunlik ijara haqini to‘laysiz.</p>
      <p>Boshqa lot bir kunga berilsa, uning kunlik narxi yuqoriroq bo‘lgan taqdirda ham jami xarajat kamroq chiqishi mumkin. Ikkala sovg‘ani ham siz tanlay oladigan eng qisqa muddat bo‘yicha solishtiring.</p>
      <p>Qisman kun uchun quyidagi shartlar tasdiqlanmagan.</p>
      <ul>
        <li>Bir necha soatga alohida tarif mavjudligi.</li>
        <li>To‘liq bo‘lmagan kun uchun haq qanday hisoblanishi.</li>
        <li>Ijarani erta tugatganda foydalanilmagan vaqt uchun pul qaytarilishi.</li>
      </ul>
      <p>Mini App’da bu shartlar ko‘rinmasa, to‘lovdan oldin <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> orqali aniqlashtiring. Sovg‘a nomini va kerakli vaqt oralig‘ini yozsangiz, aynan tanlagan lotingiz haqida so‘rashingiz mumkin.</p>
      <Notice label={"Muhim"}>«Tanlagan sovg‘am shanba kuni Toshkent vaqti bilan 19:00 dan 23:00 gacha kerak. Shu 4 soatga ijara olish mumkinmi? Eng kam qancha muddat uchun to‘layman?»</Notice>
      <h2 id="1-va-2-kunlik-ijara">1 va 2 kunlik ijara narxini qanday solishtirish kerak?</h2>
      <p>StarsPaymee’dagi «Gift ijara» bo‘limida kunlar sonini tanlaganingizdan keyin narx oynasidagi uchta qatorni tekshiring.</p>
      <CompareTable
        headers={["Oynadagi yozuv", "Nimani bildiradi?"]}
        rows={[
          ["So‘m/kun", "Sovg‘aning bir kunlik ijara narxi"],
          ["Bir martalik ustama", "Har bir ijara uchun bir marta olinadigan zanjir xarajati"],
          ["Jami", "Tanlangan kunlar va ustama uchun hisoblangan summa"],
        ]}
      />
      <p><b>Ijara summasi = kunlik narx × kunlar soni + bir martalik ustama.</b></p>
      <p>Masalan, shartli hisobda kunlik narxni K, ustamani U deb olaylik. Bir xil sovg‘aning kunlik narxi va ustamasi o‘zgarmasa, muddatlar bo‘yicha hisob quyidagicha chiqadi.</p>
      <ul>
        <li>1 kunlik ijara — K + U.</li>
        <li>2 kunlik ijara — 2 × K + U.</li>
        <li>3 kunlik ijara — 3 × K + U.</li>
      </ul>
      <p>Shu shartlarda bir kun o‘rniga ikki kun tanlasangiz, jami summaga yana bir kunning narxi qo‘shiladi. Bir martalik ustama bitta ijara doirasida kunlar soniga ko‘paytirilmaydi.</p>
      <p>Haqiqiy narx TON kursi asosida so‘mda hisoblanadi va kundan kunga o‘zgaradi. Ayrim qora fonli sovg‘alarda qisqa muddat uchun ustama yuqoriroq bo‘lishi mumkin. Bugun ko‘rgan summangizni ertaga buyurtma berishdan oldin qayta tekshiring.</p>
      <p>To‘lov usuli uchun alohida haq chiqsa, uni ham byudjetga qo‘shing. Turli muddatlar uchun xarajatni taqqoslash usuli <Link href="/blog/nft-ijara-narxi-somda-hisoblash">NFT ijara narxini so‘mda hisoblash</Link> qo‘llanmasida batafsil berilgan.</p>
      <p>Narxni hisoblash tartibi tekshirilgan: 2026-12-09. Amaldagi lotlar va so‘mdagi narxlar Mini App’dagi jonli katalogda ko‘rsatiladi.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gift ijara katalogini ko‘rish</a></p>
      <h2 id="mini-appda-tugilgan-kun-uchun">Mini App’da tug‘ilgan kun uchun ijara olish tartibi</h2>
      <p>Birinchi marta ijara olayotgan bo‘lsangiz, Telegram profilingizni ulashga ham vaqt ajrating. Sovg‘ani qaysi akkauntda ko‘rsatmoqchi ekaningizni oldindan tekshiring.</p>
      <Steps>
        <Step title={"Katalogni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’ida «Gift ijara» → «Katalog» bo‘limiga kiring.</Step>
        <Step title={"Sovg‘ani tanlang"}>kerakli kolleksion sovg‘ani ochib, eng kam va eng ko‘p ijara kunini tekshiring.</Step>
        <Step title={"Muddatni belgilang"}>bayram tugaydigan vaqtni hisobga olib, kunlar sonini tanlang. «Bir martalik ustama» va «Jami» qatorlarini solishtiring.</Step>
        <Step title={"Profilingizni ulang"}>dastlabki ulanish <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a> orqali amalga oshiriladi. Bir martalik havola 1 daqiqa amal qiladi. Telegram’da «Log in to fragment.com» so‘rovi chiqqanda uni o‘zingiz tasdiqlang.</Step>
        <Step title={"To‘lov usulini tanlang"}>QR, Click SuperApp, Payme, Uzum Bank, Paynet yoki bot balansidan foydalanishingiz mumkin. Yakuniy summani tekshirib, to‘lovni tasdiqlang.</Step>
        <Step title={"Ijara holatini tekshiring"}>bot xabarini kuting. «Gift ijara» → «Ijaralarim» bo‘limida qolgan vaqtni ko‘ring.</Step>
        <Step title={"Profilni oching"}>Telegram’dagi «Sovg‘alar» bo‘limida tanlagan giftingiz paydo bo‘lganini tekshiring.</Step>
      </Steps>
      <p>QR orqali to‘lash uchun UzCard yoki HUMO kartasi kerak. QR tasvirini saqlab, bank ilovasining QR skaneridagi «Galereya» orqali ochishingiz mumkin. Aynan ko‘rsatilgan summani o‘tkazing. Boshqa summa avtomatik aniqlanmaydi.</p>
      <p>QR va bot balansidan to‘lashda usul haqi olinmaydi. Click SuperApp, Payme, Uzum Bank va Paynet orqali to‘lovda usul haqi tasdiqlash oynasida alohida ko‘rsatiladi.</p>
      <p>Profilni ulash va to‘lov shartlari tekshirilgan: 2026-12-09.</p>
      <h2 id="sovga-profilga-chiqishi-uchun-qancha">Sovg‘a profilga chiqishi uchun qancha vaqt kerak?</h2>
      <p>StarsPaymee Mini App’ida to‘lovdan keyingi jarayon uchun ikki bosqich ko‘rsatilgan.</p>
      <ul>
        <li>Zanjirda ijara faollashuvi odatda 30–60 soniya davom etadi.</li>
        <li>Sovg‘ani profilga biriktirish odatda yana 10–40 soniya oladi.</li>
      </ul>
      <p>Bu odatiy vaqtlar 2026-12-09 kuni tekshirilgan. Birinchi ulanish, to‘lovni tasdiqlash va ehtimoliy kechikishlar uchun qo‘shimcha vaqt kerak bo‘lishi mumkin.</p>
      <p>Masalan, do‘stlaringiz soat 20:00 da profilingizni ko‘rishini istasangiz, buyurtmani 19:59 gacha qoldirmang. Kunduzi rasmiylashtirilgan ijara profilni tekshirishga va muammo chiqsa, yordamga murojaat qilishga vaqt beradi.</p>
      <p>Buyurtma oynasini yopib yuborsangiz ham jarayon davom etadi. Natija botga xabar orqali keladi.</p>
      <CompareTable
        headers={["Oynadagi holat", "Nima qilish kerak?"]}
        rows={[
          ["«To‘lov muddati tugadi»", "Eski QR orqali to‘lamang. Pul yechilmagan bo‘lsa, yangi buyurtma oching."],
          ["«Texnik sabab tufayli ijara olinmadi»", "Mini App xabariga ko‘ra, to‘lov qilgan bo‘lsangiz, pul qaytariladi."],
          ["Ijara faol, gift ko‘rinmayapti", "Profilga biriktirish holatini va Telegram’dagi «Sovg‘alar» ro‘yxatini tekshiring."],
          ["Pul yechilgan, natija noma’lum", "Qayta to‘lamasdan buyurtma raqami bilan yordamga yozing."],
        ]}
      />
      <p>Murojaat uchun <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> manziliga buyurtma raqamini, to‘lov vaqtini va Mini App’da ko‘rinayotgan holatni yuboring.</p>
      <h2 id="ijaradagi-nft-sovgani-emoji-statusga">Ijaradagi NFT sovg‘ani emoji-statusga qanday qo‘yaman?</h2>
      <p>Telegram kolleksion sovg‘ani emoji-status sifatida ishlatish imkonini beradi. Sovg‘a profilingizga biriktirilgach, uni statusga qo‘yish uchun <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram qo‘llanmasidagi</a> tartibni bajaring.</p>
      <Steps>
        <Step title={"Profilni oching"}>Telegram’da «My Profile» bo‘limiga kiring.</Step>
        <Step title={"Sovg‘alarni toping"}>«Gifts» bo‘limini oching.</Step>
        <Step title={"Sovg‘ani tanlang"}>bayram uchun ijaraga olgan kolleksion sovg‘angizni bosing.</Step>
        <Step title={"Statusga qo‘ying"}>«Wear» tugmasi mavjud bo‘lsa, uni tanlang.</Step>
      </Steps>
      <p><a href={"https://core.telegram.org/constructor/emojiStatusCollectible"} target="_blank" rel="noopener noreferrer">Telegram texnik hujjatida</a> foydalanuvchiga tegishli yoki uning profilida joylashtirilgan kolleksion sovg‘adan emoji-status sifatida foydalanish ko‘rsatilgan. Tanlagan giftingizda «Wear» tugmasi mavjudligini Telegram’ning o‘zida tekshiring.</p>
      <p>Emoji-statusning alohida tugash vaqti bo‘lishi mumkin. Telegram hujjatidagi «until» parametri status qancha vaqt faol turishini bildiradi. Tijoriy ijara muddatini esa StarsPaymee Mini App’idagi «Ijaralarim» bo‘limidan tekshirasiz.</p>
      <p>Telegram’ning kolleksion sovg‘ani taqish funksiyasi va emoji-status muddati tekshirilgan: 2026-12-21.</p>
      <h2 id="bayram-chozilsa-ijara-muddatini-uzaytirish">Bayram cho‘zilsa, ijara muddatini uzaytirish mumkinmi?</h2>
      <p>Faol ijarani uzaytirish uchun Mini App’da «Gift ijara» → «Ijaralarim» bo‘limini oching. Kerakli sovg‘ani tanlab, qancha vaqt qolganini ko‘ring. «Uzaytirish» tugmasi mavjud bo‘lsa, taklif qilinayotgan muddat va summani tekshiring.</p>
      <p>Uzaytirish muvaffaqiyatli amalga oshsa, sovg‘a profilingizda qoladi va ijara muddati uzayadi. Ayrim holatlarda «Hozir uzaytirib bo‘lmaydi» degan xabar chiqishi mumkin.</p>
      <p>Masalan, shanba soat 15:00 da boshlangan bir kunlik ijara yakshanba soat 15:00 da tugaydi. Yakshanba kuni soat 18:00 da yana uchrashuvingiz bo‘lsa, dastlabki muddat 3 soatga yetmaydi. Bunday rejani oldindan bilsangiz, ikki kunlik variantning jami narxini buyurtma berish paytida tekshiring.</p>
      <p>Faqat shanba oqshomidagi bayram uchun esa shanba kunduzi boshlanadigan bir kunlik ijara yetarli. Tanlangan lot bunga ruxsat berishini va so‘mdagi yakuniy summani to‘lovdan oldin tekshiring.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gift ijara katalogini ko‘rish</a></p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain, Send Gifts to Channels, and More" },
          { href: "https://core.telegram.org/constructor/emojiStatusCollectible", label: "emojiStatusCollectible" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Ertaga kechqurun profilimda turishi kerak. Ijarani qachon boshlay?", answer: "Ertaga kunduzi rasmiylashtirganingiz ma’qul. Masalan, soat 15:00 da faollashgan bir kunlik ijara keyingi kun soat 15:00 gacha davom etadi. Kechki tadbirgacha profilni tekshirishga ham vaqt qoladi." },
  { question: "Tug‘ilgan kunim yarim tunda boshlansa, giftni oldingi kuni olsam bo‘ladimi?", answer: "Ha. Masalan, juma soat 23:00 da faollashgan 24 soatlik ijara shanba soat 23:00 gacha yetadi. Bayram bundan kechroq tugasa, uzoqroq muddatni hisoblang." },
  { question: "Bir kunlik ijara yarim tunda tugaydimi?", answer: "Kalendar kuni almashishi bilan ijara tugamaydi. StarsPaymee’da bir kun 24 soat hisoblanadi, qolgan vaqtni «Ijaralarim» bo‘limida ko‘rasiz." },
  { question: "Faqat 3–4 soatlik bayram uchun soatbay ijara bormi?", answer: "Soatbay tarif mavjudligi tasdiqlanmagan. Tanlagan lotingizda qisman kun sharti ko‘rinmasa, to‘lovdan oldin @StarsPaymeeSupport’dan hisoblash tartibini so‘rang." },
  { question: "Lotning eng kam muddati 2 kun bo‘lsa, 1 kun uchun to‘lay olamanmi?", answer: "Shu lot bo‘yicha eng qisqa buyurtma 2 kun bo‘ladi. Faqat bir kun kerak bo‘lsa, katalogdan bir kunlik muddatga ruxsat berilgan boshqa sovg‘ani izlashingiz mumkin." },
  { question: "Bugun to‘lab, ijara ertaga boshlanishini belgilasa bo‘ladimi?", answer: "Mini App’da kelajakdagi boshlanish sanasini tanlash imkoniyati ko‘rsatilmagan. Sovg‘ani bugun tanlab, ertaga rasmiylashtirishdan oldin mavjudligi va narxini qayta tekshiring." },
  { question: "Fragment havolasining muddati tugasa, nima qilaman?", answer: "Bir martalik havola 1 daqiqa amal qiladi. Profilni ulash bosqichiga qaytib, yangi havola olish imkoniyatini tekshiring. Ulanish amalga oshmasa, yordamga murojaat qiling." },
  { question: "Pul yechildi, lekin bayram boshlanishiga oz qoldi. Giftni qayerdan tekshiraman?", answer: "Botning oxirgi xabarini, «Ijaralarim» bo‘limini va Telegram profilingizdagi «Sovg‘alar» ro‘yxatini ko‘ring. Natija aniqlanmasa, takroriy to‘lov qilmasdan buyurtma raqamini @StarsPaymeeSupport’ga yuboring." },
  { question: "Emoji-statusni almashtirsam, ijara muddati ham o‘zgaradimi?", answer: "Statusni almashtirish ijara muddatini o‘zgartirishi tasdiqlanmagan. Ijara qancha davom etishini Mini App’dagi qolgan vaqt bo‘yicha tekshiring." },
  { question: "Bayram ertasi kuni ham davom etsa, ijarani yangidan olish kerakmi?", answer: "Avval faol ijarangizdagi «Uzaytirish» imkoniyatini tekshiring. U har doim ham mavjud bo‘lmaydi, shuning uchun ikki kunlik bayram rejasini dastlabki buyurtmada hisobga olgan ma’qul." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если вы хотите украсить профиль Telegram NFT-подарком к завтрашнему дню рождения, оформите аренду завтра днём. Если выбранный подарок доступен на сутки, 24 часов хватит и на вечерний праздник, и на поздравления после полуночи. До встречи с друзьями останется время проверить профиль.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#tugilgan-kunga-nft-ijara-qachon", label: "Когда лучше арендовать NFT-подарок на день рождения?" },
          { href: "#shanba-soat-20-00-dagi", label: "Хватит ли суток, если праздник в субботу в 20:00?" },
          { href: "#qaysi-holatda-2-kunlik-ijara", label: "Когда стоит взять подарок в аренду на 2 дня?" },
          { href: "#giftni-faqat-bir-necha-soatga", label: "Можно ли арендовать подарок всего на несколько часов?" },
          { href: "#1-va-2-kunlik-ijara", label: "Как сравнить стоимость аренды на 1 и 2 дня?" },
          { href: "#mini-appda-tugilgan-kun-uchun", label: "Как оформить аренду на день рождения в Mini App?" },
          { href: "#sovga-profilga-chiqishi-uchun-qancha", label: "Через сколько времени подарок появится в профиле?" },
          { href: "#ijaradagi-nft-sovgani-emoji-statusga", label: "Как поставить арендованный NFT-подарок в эмодзи-статус?" },
          { href: "#bayram-chozilsa-ijara-muddatini-uzaytirish", label: "Можно ли продлить аренду, если праздник затянулся?" },
        ]}
      />
      <h2 id="tugilgan-kunga-nft-ijara-qachon">Когда лучше арендовать NFT-подарок на день рождения?</h2>
      <p>Сначала решите, с какого момента подарок должен быть виден в профиле. Допустим, ваш день рождения приходится на субботу. Первые поздравления могут прийти уже в 00:00 в ночь на субботу, а встречу с друзьями вы назначили на 20:00.</p>
      <p>Если хотите украсить профиль только к вечерней встрече, удобно оформить аренду в субботу днём. Если подарок должен появиться к первым поздравлениям, планируйте аренду с пятницы вечера.</p>
      <p>Возможность заранее выбрать дату начала аренды в Mini App StarsPaymee не подтверждена. Не рассчитывайте, что при оплате сегодня срок автоматически начнётся завтра. Можно заранее присмотреть подарок в каталоге, а заказ оформить ближе к празднику.</p>
      <p>Арендованный коллекционный подарок можно показывать в профиле в течение выбранного срока. Продать его, передать другому человеку или вывести в сеть TON нельзя. Когда срок закончится, подарок вернётся владельцу автоматически.</p>
      <p>Если хотите оставить подарок у себя после праздника, заранее разберитесь, <Link href="/blog/telegram-nft-sovga-ijarasi">чем аренда NFT-подарка отличается от покупки</Link>.</p>
      <h2 id="shanba-soat-20-00-dagi">Хватит ли суток, если праздник в субботу в 20:00?</h2>
      <p>По условиям StarsPaymee <b>один день аренды составляет 24 часа</b>. Для точного расчёта проверьте оставшееся время после оформления заказа. Между подтверждением оплаты и активацией аренды может пройти некоторое время.</p>
      <p>В примерах ниже праздник начинается в субботу в 20:00. Для расчёта предположим, что 24 часа отсчитываются с момента активации. Везде указано ташкентское время.</p>
      <CompareTable
        headers={["Начало аренды", "Расчётное окончание", "Хватит ли на вечер?"]}
        rows={[
          ["Пятница, 15:00", "Суббота, 15:00", "Срок закончится за 5 часов до встречи"],
          ["Пятница, 21:00", "Суббота, 21:00", "Хватит только на первый час праздника"],
          ["Суббота, 09:00", "Воскресенье, 09:00", "Хватит на вечер и ночные поздравления"],
          ["Суббота, 15:00", "Воскресенье, 15:00", "Подарок останется до следующего дня после обеда"],
          ["Суббота, 19:30", "Воскресенье, 19:30", "Хватит, но на подготовку останется полчаса"],
        ]}
      />
      <p>Например, если отсчёт начнётся в субботу в 15:00, до встречи останется 5 часов. К началу праздника у вас будет ещё 19 часов аренды.</p>
      <p>При начале аренды в пятницу в 21:00 подарок тоже будет виден к началу встречи. Но если гости останутся до 23:00, последние 2 часа праздника пройдут уже без него.</p>
      <p>После оформления заказа откройте раздел «Ijaralarim» («Мои аренды») и сверьте оставшееся время со своими планами. Расчёты в таблице подходят для подарков, которые можно арендовать на сутки.</p>
      <Notice label={"Важно"}>Условия аренды в Mini App StarsPaymee проверены 9 декабря 2026 года. Время начала и окончания аренды в таблице приведено для примера. Фактический остаток времени смотрите в приложении.</Notice>
      <InlineCta text={"Посмотрите подарки Telegram"} />
      <h2 id="qaysi-holatda-2-kunlik-ijara">Когда стоит взять подарок в аренду на 2 дня?</h2>
      <p>Посчитайте, сколько часов пройдёт с момента, когда подарок должен появиться в профиле, до конца праздника. Даже если ваши планы затрагивают два календарных дня, иногда достаточно суток.</p>
      <CompareTable
        headers={["Когда нужен подарок", "Продолжительность", "Подходящий срок"]}
        rows={[
          ["Суббота, 18:00–23:00", "5 часов", "1 день"],
          ["Суббота, 14:00 — воскресенье, 10:00", "20 часов", "1 день"],
          ["Пятница, 23:00 — суббота, 22:00", "23 часа", "1 день с небольшим запасом"],
          ["Пятница, 23:00 — воскресенье, 02:00", "27 часов", "2 дня"],
          ["Суббота, 10:00 — воскресенье, 16:00", "30 часов", "2 дня"],
        ]}
      />
      <p>Все примеры предполагают, что условия выбранного лота позволяют арендовать его на нужное количество дней.</p>
      <h3>Когда достаточно одного дня</h3>
      <p>С субботы 14:00 до полуночи пройдёт 10 часов. До воскресенья 10:00 — ещё 10. Всего подарок понадобится на 20 часов.</p>
      <p>Из оплаченных суток останется 4 часа запаса. Если отсчёт начнётся в субботу в 12:00, расчётный срок закончится в воскресенье в 12:00. Получится по 2 часа запаса до начала праздника и после последних запланированных поздравлений.</p>
      <h3>Когда понадобятся два дня</h3>
      <p>С 10:00 субботы до 10:00 воскресенья пройдут полные сутки. Если воскресная встреча закончится в 16:00, понадобятся ещё 6 часов.</p>
      <p>Одного дня для такого расписания мало. Если сразу выбрать двухдневную аренду, во время праздника не придётся выяснять, доступно ли продление.</p>
      <p>Если вы ищете подарок себе или близкому человеку, который останется после дня рождения, сравните варианты в <Link href="/blog/tugilgan-kunga-telegram-sovga-tanlash">руководстве по выбору подарка в Telegram на день рождения</Link>.</p>
      <h2 id="giftni-faqat-bir-necha-soatga">Можно ли арендовать подарок всего на несколько часов?</h2>
      <p>У каждого лота есть минимальный и максимальный срок аренды. Откройте понравившийся подарок в каталоге и посмотрите, какой самый короткий срок можно выбрать.</p>
      <p>Допустим, праздник начинается в субботу в 19:00 и заканчивается в 23:00. Подарок нужен всего на 4 часа. Если в карточке указан минимальный срок 2 дня, придётся оплатить как минимум два дня аренды этого подарка.</p>
      <p>Другой подарок с более высокой суточной ставкой может обойтись дешевле, если его разрешают взять на один день. Сравнивайте итоговые суммы за минимальный доступный срок для каждого варианта.</p>
      <p>Условия оплаты неполных суток пока не подтверждены. Перед заказом стоит уточнить несколько моментов.</p>
      <ul>
        <li>Есть ли отдельный почасовой тариф.</li>
        <li>Как рассчитывается плата за неполный день.</li>
        <li>Возвращаются ли деньги за оставшееся время при досрочном завершении аренды.</li>
      </ul>
      <p>Если этих сведений нет в Mini App, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> до оплаты. Укажите название подарка и часы, когда он вам нужен. Так поддержка сможет ответить по конкретному лоту.</p>
      <Notice label={"Важно"}>«Мне нужен этот подарок в субботу с 19:00 до 23:00 по Ташкенту. Можно ли арендовать его на 4 часа? Какой минимальный срок придётся оплатить?»</Notice>
      <h2 id="1-va-2-kunlik-ijara">Как сравнить стоимость аренды на 1 и 2 дня?</h2>
      <p>В разделе «Gift ijara» («Аренда подарков») StarsPaymee выберите количество дней. Затем проверьте три строки в окне расчёта стоимости.</p>
      <CompareTable
        headers={["Надпись в Mini App", "Что она означает"]}
        rows={[
          ["So‘m/kun", "Стоимость аренды подарка за сутки в сумах"],
          ["Bir martalik ustama", "Разовая надбавка на расходы по операции в блокчейне"],
          ["Jami", "Общая стоимость выбранного срока с учётом надбавки"],
        ]}
      />
      <p><b>Стоимость аренды = цена за сутки × количество дней + разовая надбавка.</b></p>
      <p>Для примера обозначим суточную ставку буквой С, а надбавку — буквой Н. Если у одного и того же подарка ставка и надбавка остаются прежними, расчёт будет таким.</p>
      <ul>
        <li>1 день аренды — С + Н.</li>
        <li>2 дня аренды — 2 × С + Н.</li>
        <li>3 дня аренды — 3 × С + Н.</li>
      </ul>
      <p>При таких условиях разница между арендой на сутки и на двое суток равна одной суточной ставке. Разовую надбавку в рамках одного заказа оплачивают один раз независимо от количества дней.</p>
      <p>Стоимость в сумах рассчитывается по курсу TON и может меняться каждый день. У некоторых подарков с чёрным фоном надбавка при короткой аренде бывает выше. Если выбрали подарок сегодня, а оформлять планируете завтра, проверьте цену ещё раз перед заказом.</p>
      <p>Если за выбранный способ оплаты предусмотрена отдельная комиссия, включите её в бюджет. Подробный пример сравнения разных сроков есть в <Link href="/blog/nft-ijara-narxi-somda-hisoblash">руководстве по расчёту стоимости аренды NFT-подарка в сумах</Link>.</p>
      <p>Порядок расчёта проверен 9 декабря 2026 года. Актуальные предложения и цены в сумах доступны в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">каталоге аренды подарков</a> в Mini App.</p>
      <h2 id="mini-appda-tugilgan-kun-uchun">Как оформить аренду на день рождения в Mini App?</h2>
      <p>Если арендуете подарок впервые, оставьте время на подключение профиля Telegram. Заранее убедитесь, что открыли тот аккаунт, в котором хотите показать подарок.</p>
      <Steps>
        <Step title={"Откройте каталог"}>в Mini App <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> перейдите в «Gift ijara» → «Katalog».</Step>
        <Step title={"Выберите подарок"}>откройте карточку коллекционного подарка и проверьте минимальный и максимальный срок аренды.</Step>
        <Step title={"Укажите срок"}>выберите количество дней с учётом времени окончания праздника. Проверьте строки «Bir martalik ustama» и «Jami».</Step>
        <Step title={"Подключите профиль"}>первое подключение проходит через <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a>. Одноразовая ссылка действует 1 минуту. Когда Telegram покажет запрос «Log in to fragment.com», подтвердите его самостоятельно.</Step>
        <Step title={"Выберите способ оплаты"}>доступны QR-код, Click SuperApp, Payme, Uzum Bank, Paynet и баланс бота. Сверьте итоговую сумму и подтвердите платёж.</Step>
        <Step title={"Проверьте состояние аренды"}>дождитесь сообщения от бота. Откройте «Gift ijara» → «Ijaralarim» и посмотрите, сколько времени осталось.</Step>
        <Step title={"Откройте свой профиль"}>убедитесь, что в разделе «Подарки» в Telegram появился выбранный коллекционный подарок.</Step>
      </Steps>
      <p>Для оплаты по QR-коду понадобится карта UzCard или HUMO. Сохраните изображение кода и откройте его через «Галерею» в QR-сканере банковского приложения. Переведите ровно указанную сумму. Платёж на другую сумму система автоматически не распознает.</p>
      <p>При оплате по QR-коду или с баланса бота дополнительной комиссии за способ оплаты нет. Для Click SuperApp, Payme, Uzum Bank и Paynet комиссия указана отдельной строкой в окне подтверждения.</p>
      <p>Условия подключения профиля и оплаты проверены 9 декабря 2026 года.</p>
      <h2 id="sovga-profilga-chiqishi-uchun-qancha">Через сколько времени подарок появится в профиле?</h2>
      <p>После оплаты в Mini App StarsPaymee предусмотрены два этапа оформления аренды.</p>
      <ul>
        <li>Активация аренды в блокчейне обычно занимает 30–60 секунд.</li>
        <li>Привязка подарка к профилю обычно занимает ещё 10–40 секунд.</li>
      </ul>
      <p>Эти ориентировочные сроки проверены 9 декабря 2026 года. На первое подключение профиля, подтверждение платежа и возможные задержки может потребоваться дополнительное время.</p>
      <p>Если хотите, чтобы друзья увидели подарок в 20:00, не откладывайте оформление до 19:59. Заказав аренду днём, вы успеете проверить профиль и при необходимости обратиться в поддержку.</p>
      <p>Если случайно закрыть окно заказа, оформление продолжится. Бот сообщит о результате в чате.</p>
      <CompareTable
        headers={["Что вы видите", "Что делать"]}
        rows={[
          ["«To‘lov muddati tugadi» — срок оплаты истёк", "Не платите по старому QR-коду. Если деньги не списались, создайте новый заказ."],
          ["«Texnik sabab tufayli ijara olinmadi» — техническая ошибка при оформлении", "Согласно сообщению Mini App, если вы уже внесли оплату, деньги вернутся."],
          ["Аренда активна, но подарка нет в профиле", "Проверьте состояние привязки и список подарков в Telegram."],
          ["Деньги списались, результат неизвестен", "Не оплачивайте заказ повторно. Обратитесь в поддержку с номером заказа."],
        ]}
      />
      <p>Для проверки отправьте в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа, время платежа и текущий статус из Mini App.</p>
      <h2 id="ijaradagi-nft-sovgani-emoji-statusga">Как поставить арендованный NFT-подарок в эмодзи-статус?</h2>
      <p>Telegram позволяет использовать коллекционный подарок в качестве эмодзи-статуса. После привязки подарка к профилю выполните действия из <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">инструкции Telegram</a>.</p>
      <Steps>
        <Step title={"Откройте профиль"}>перейдите в раздел «Мой профиль» (My Profile) в Telegram.</Step>
        <Step title={"Найдите подарки"}>откройте раздел «Подарки» (Gifts).</Step>
        <Step title={"Выберите подарок"}>нажмите на коллекционный подарок, который арендовали к празднику.</Step>
        <Step title={"Установите статус"}>выберите «Wear», если эта кнопка доступна.</Step>
      </Steps>
      <p>В <a href={"https://core.telegram.org/constructor/emojiStatusCollectible"} target="_blank" rel="noopener noreferrer">технической документации Telegram</a> указано, что для эмодзи-статуса подходит коллекционный подарок, который принадлежит пользователю или размещён в его профиле. Проверьте в самом Telegram, доступна ли кнопка «Wear» для вашего подарка.</p>
      <p>У эмодзи-статуса может быть собственное время окончания. Параметр «until» в документации Telegram определяет срок действия статуса. Оставшееся время оплаченной аренды смотрите отдельно в разделе «Ijaralarim» в Mini App StarsPaymee.</p>
      <p>Возможность установить коллекционный подарок в качестве статуса и условия действия эмодзи-статуса проверены 21 декабря 2026 года.</p>
      <h2 id="bayram-chozilsa-ijara-muddatini-uzaytirish">Можно ли продлить аренду, если праздник затянулся?</h2>
      <p>Для продления действующей аренды откройте «Gift ijara» → «Ijaralarim» в Mini App. Выберите нужный подарок и посмотрите остаток времени. Если доступна кнопка «Uzaytirish» («Продлить»), проверьте предложенный срок и стоимость.</p>
      <p>После успешного продления подарок останется в профиле, а срок аренды увеличится. Иногда приложение может показать сообщение «Hozir uzaytirib bo‘lmaydi» — сейчас продление недоступно.</p>
      <p>Допустим, по расчёту суточная аренда с субботы 15:00 заканчивается в воскресенье в 15:00. Если в воскресенье на 18:00 назначена ещё одна встреча, до её начала не хватит 3 часов. Если знаете об этом заранее, при оформлении заказа посмотрите итоговую стоимость двухдневной аренды.</p>
      <p>Для праздника только в субботу вечером обычно достаточно суток аренды с субботы днём. Перед оплатой проверьте в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">каталоге аренды подарков</a>, доступен ли такой срок для выбранного лота и сколько составит итоговая сумма в сумах.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain, Send Gifts to Channels, and More" },
          { href: "https://core.telegram.org/constructor/emojiStatusCollectible", label: "emojiStatusCollectible" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Подарок нужен завтра вечером. Когда лучше оформить аренду?", answer: "Удобнее оформить её завтра днём. Если отсчёт суток начнётся в 15:00, по расчёту аренда продлится до 15:00 следующего дня. До вечерней встречи вы успеете проверить профиль." },
  { question: "Можно взять подарок накануне, чтобы он появился к полуночи?", answer: "Да. Например, при начале суточной аренды в пятницу в 23:00 расчётное время окончания приходится на субботу 23:00. Если собираетесь праздновать дольше, предусмотрите дополнительное время." },
  { question: "Аренда на один день заканчивается в полночь?", answer: "В StarsPaymee сутки аренды составляют 24 часа, поэтому смена календарной даты сама по себе не означает окончания срока. Ориентируйтесь на остаток времени в разделе «Ijaralarim»." },
  { question: "Есть ли почасовая аренда для праздника на 3–4 часа?", answer: "Наличие почасового тарифа пока не подтверждено. Если в карточке подарка нет условий оплаты неполных суток, уточните их у @StarsPaymeeSupport перед заказом." },
  { question: "Если минимальный срок аренды 2 дня, можно оплатить только один?", answer: "Для такого лота минимальный заказ составит двое суток. Если подарок нужен на один день, поищите в каталоге другой вариант с подходящим минимальным сроком." },
  { question: "Можно заплатить сегодня, а начало аренды назначить на завтра?", answer: "Возможность отложенного начала аренды не подтверждена. Вы можете присмотреть подарок сегодня, а завтра перед оформлением повторно проверить его доступность и цену." },
  { question: "Что делать, если ссылка для подключения Fragment уже не работает?", answer: "Одноразовая ссылка действует 1 минуту. Вернитесь к этапу подключения профиля и проверьте, можно ли получить новую ссылку. Если подключиться не удаётся, обратитесь в поддержку." },
  { question: "Деньги списались, а праздник скоро начнётся. Где проверить подарок?", answer: "Посмотрите последнее сообщение бота, состояние заказа в «Ijaralarim» и список подарков в профиле Telegram. Если результат по-прежнему непонятен, отправьте номер заказа в @StarsPaymeeSupport и не платите повторно." },
  { question: "Если сменить эмодзи-статус, срок аренды тоже изменится?", answer: "Влияние смены эмодзи-статуса на срок аренды не подтверждено. Проверяйте оставшееся время оплаченной аренды в Mini App." },
  { question: "Если праздник продолжится на следующий день, придётся арендовать подарок заново?", answer: "Сначала проверьте, есть ли кнопка «Uzaytirish» у действующей аренды. Продление доступно не всегда, поэтому планы на второй день лучше учесть ещё при первом заказе." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If you want a rented NFT gift on your Telegram profile for tomorrow evening’s birthday party, plan to rent it tomorrow afternoon. Provided the gift is available for a single day, a 24-hour rental should cover the party and birthday messages after midnight, with time to check your profile beforehand.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#tugilgan-kunga-nft-ijara-qachon", label: "When should you rent an NFT gift for your birthday?" },
          { href: "#shanba-soat-20-00-dagi", label: "Will a 1-day rental cover a Saturday party at 20:00?" },
          { href: "#qaysi-holatda-2-kunlik-ijara", label: "When do you need a 2-day rental?" },
          { href: "#giftni-faqat-bir-necha-soatga", label: "Can you rent a gift for just a few hours?" },
          { href: "#1-va-2-kunlik-ijara", label: "How much more does a 2-day rental cost?" },
          { href: "#mini-appda-tugilgan-kun-uchun", label: "How to rent a birthday gift in the Mini App" },
          { href: "#sovga-profilga-chiqishi-uchun-qancha", label: "How long does it take for the gift to appear?" },
          { href: "#ijaradagi-nft-sovgani-emoji-statusga", label: "How do you wear a rented NFT gift as an emoji status?" },
          { href: "#bayram-chozilsa-ijara-muddatini-uzaytirish", label: "Can you extend the rental if the party runs late?" },
        ]}
      />
      <h2 id="tugilgan-kunga-nft-ijara-qachon">When should you rent an NFT gift for your birthday?</h2>
      <p>Start by deciding when you want people to see the gift on your profile. If your birthday falls on Saturday, the first messages might arrive at 00:00 on Saturday morning. Your party might start much later, at 20:00.</p>
      <p>If you only need the gift for the evening, Saturday afternoon is a convenient time to arrange the rental. If you want it visible when the first birthday wishes arrive, work out the timing from Friday evening instead.</p>
      <p>The StarsPaymee Mini App doesn’t list an option to schedule a future start date. Don’t assume you can pay today and have the rental start automatically tomorrow. You can browse the catalog in advance and place your order closer to the event.</p>
      <p>A rented collectible stays on your profile for the agreed period. You can’t sell it, transfer it to someone else or withdraw it to TON. The gift returns automatically when the rental ends.</p>
      <p>If you’d like to keep the gift after your birthday, read about the <Link href="/blog/telegram-nft-sovga-ijarasi">differences between renting and buying a Telegram NFT gift</Link>.</p>
      <h2 id="shanba-soat-20-00-dagi">Will a 1-day rental cover a Saturday party at 20:00?</h2>
      <p>StarsPaymee defines <b>one rental day as 24 hours</b>. Allow for a possible gap between confirming your payment and the rental becoming active. Check the remaining time in the Mini App once your order goes through.</p>
      <p>The examples below assume a 24-hour rental starting at the time shown. The party begins at 20:00 on Saturday. All times are local to Tashkent.</p>
      <CompareTable
        headers={["Rental starts", "Rental ends", "Will it cover the party?"]}
        rows={[
          ["Friday 15:00", "Saturday 15:00", "Ends 5 hours before the party"],
          ["Friday 21:00", "Saturday 21:00", "Covers the first hour only"],
          ["Saturday 09:00", "Sunday 09:00", "Covers the evening and messages after midnight"],
          ["Saturday 15:00", "Sunday 15:00", "Lasts until the following afternoon"],
          ["Saturday 19:30", "Sunday 19:30", "Covers the party, with 30 minutes to prepare"],
        ]}
      />
      <p>For example, if your 24-hour rental starts at 15:00 on Saturday, you have 5 hours to get ready. When the party begins, you still have 19 hours left.</p>
      <p>A rental starting at 21:00 on Friday would also be active when the party starts. However, if the celebration continues until 23:00 on Saturday, the gift would disappear from your profile for the final 2 hours.</p>
      <p>Once the order is complete, open “Ijaralarim” (My rentals) and compare the remaining time with your plans. These examples apply to gifts available for a single day.</p>
      <Notice label={"Important"}>StarsPaymee’s rental terms were checked on December 9, 2026. The start and end times in the table are planning examples. Check your actual rental countdown in the Mini App.</Notice>
      <InlineCta text={"Browse Telegram gifts"} />
      <h2 id="qaysi-holatda-2-kunlik-ijara">When do you need a 2-day rental?</h2>
      <p>Count the hours between the earliest and latest times you want the gift on your profile. Even if your celebration spans two calendar days, a single rental day may be enough.</p>
      <CompareTable
        headers={["When you need the gift", "Duration", "Suggested rental"]}
        rows={[
          ["Saturday 18:00–23:00", "5 hours", "1 day"],
          ["Saturday 14:00 to Sunday 10:00", "20 hours", "1 day"],
          ["Friday 23:00 to Saturday 22:00", "23 hours", "1 day, with little time to spare"],
          ["Friday 23:00 to Sunday 02:00", "27 hours", "2 days"],
          ["Saturday 10:00 to Sunday 16:00", "30 hours", "2 days"],
        ]}
      />
      <p>These suggestions assume the gift’s minimum and maximum rental periods allow you to select the number of days shown.</p>
      <h3>When one day is enough</h3>
      <p>From 14:00 on Saturday until midnight, 10 hours pass. Another 10 hours take you to 10:00 on Sunday. That’s 20 hours altogether.</p>
      <p>A 24-hour rental gives you 4 hours to spare. For example, a rental running from noon on Saturday to noon on Sunday would give you 2 hours before the celebration and another 2 hours after the last birthday messages you expect.</p>
      <h3>When you need two days</h3>
      <p>From 10:00 on Saturday to 10:00 on Sunday is a full 24 hours. If your Sunday gathering ends at 16:00, you need another 6 hours.</p>
      <p>Choosing a 2-day rental upfront means you won’t have to rely on an extension being available during the party.</p>
      <p>If you’re considering a birthday present that you or someone close to you can keep, explore the options in our guide to <Link href="/blog/tugilgan-kunga-telegram-sovga-tanlash">choosing a Telegram birthday gift</Link>.</p>
      <h2 id="giftni-faqat-bir-necha-soatga">Can you rent a gift for just a few hours?</h2>
      <p>Each listing has a minimum and maximum rental period. Open the gift you like in the catalog and check the shortest available option first.</p>
      <p>Suppose your party runs from 19:00 to 23:00 on Saturday. You only need the gift for 4 hours. If the listing has a 2-day minimum, the shortest rental you can order for that gift is 2 days.</p>
      <p>Another gift available for a single day could cost less overall, even if its daily rate is higher. Compare the total for the shortest period you can select on each listing.</p>
      <p>The following details about partial days remain unconfirmed.</p>
      <ul>
        <li>Whether an hourly rate is available.</li>
        <li>How StarsPaymee calculates charges for part of a day.</li>
        <li>Whether ending a rental early qualifies you for a refund for unused time.</li>
      </ul>
      <p>If the Mini App doesn’t explain these terms, ask <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> before paying. Include the gift’s name and the exact hours you need it. You could send a message like this.</p>
      <Notice label={"Important"}>“I’d like to rent this gift for Saturday from 19:00 to 23:00 Tashkent time. Can I rent it for those 4 hours? What’s the shortest period I’d have to pay for?”</Notice>
      <h2 id="1-va-2-kunlik-ijara">How much more does a 2-day rental cost?</h2>
      <p>Once you’ve selected the number of days in the StarsPaymee “Gift ijara” (Gift rental) section, check three lines on the pricing screen.</p>
      <CompareTable
        headers={["Label in the Mini App", "What it means"]}
        rows={[
          ["So‘m/kun", "The daily rental rate in Uzbek soums"],
          ["Bir martalik ustama", "A one-time fee covering the blockchain transaction for each rental"],
          ["Jami", "The total for the selected rental period, including the one-time fee"],
        ]}
      />
      <p><b>Rental total = daily rate × number of days + one-time fee.</b></p>
      <p>For a simple comparison, let D stand for the daily rate and F for the one-time fee. Assuming both stay the same for your chosen gift, the calculation works out as follows.</p>
      <ul>
        <li>1-day rental — D + F.</li>
        <li>2-day rental — 2 × D + F.</li>
        <li>3-day rental — 3 × D + F.</li>
      </ul>
      <p>Under these conditions, choosing two days instead of one adds a single day’s rental rate to your total. You pay the blockchain fee once for the entire rental.</p>
      <p>StarsPaymee calculates prices in soums using the TON exchange rate, so the amount can change from day to day. Some gifts with black backgrounds may carry a higher one-time fee for short rentals. If you browse today and order tomorrow, check the price again before paying.</p>
      <p>Include any separate payment method fee in your budget. Our guide to <Link href="/blog/nft-ijara-narxi-somda-hisoblash">calculating NFT rental costs in soums</Link> explains how to compare different rental periods in more detail.</p>
      <p>The pricing method was checked on December 9, 2026. The live Mini App catalog shows currently available gifts and their prices in soums.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse the gift rental catalog</a></p>
      <h2 id="mini-appda-tugilgan-kun-uchun">How to rent a birthday gift in the Mini App</h2>
      <p>If this is your first rental, allow time to connect your Telegram profile. Check which account you want the gift to appear on before you begin.</p>
      <Steps>
        <Step title={"Open the catalog"}>Launch the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App and go to “Gift ijara” → “Katalog”.</Step>
        <Step title={"Choose a gift"}>Open the collectible you want and check its minimum and maximum rental periods.</Step>
        <Step title={"Select the duration"}>Choose enough days to cover the end of your celebration. Review “Bir martalik ustama” and “Jami”.</Step>
        <Step title={"Connect your profile"}>The initial connection goes through <a href={"https://fragment.com"} target="_blank" rel="noopener noreferrer">Fragment</a>. The single-use link is valid for 1 minute. Approve the “Log in to fragment.com” prompt yourself in Telegram.</Step>
        <Step title={"Choose a payment method"}>Select QR payment, Click SuperApp, Payme, Uzum Bank, Paynet or your bot balance. Check the final amount before confirming.</Step>
        <Step title={"Check your rental"}>Wait for the bot’s message, then open “Gift ijara” → “Ijaralarim” to see the remaining time.</Step>
        <Step title={"Check your profile"}>Open “Gifts” in Telegram and make sure the collectible you selected appears there.</Step>
      </Steps>
      <p>QR payments require an UzCard or HUMO card. Save the QR image and open it through the gallery option in your banking app’s QR scanner. Transfer the exact amount shown. The system won’t automatically recognize a different amount.</p>
      <p>QR payments and payments from your bot balance carry no payment method fee. For Click SuperApp, Payme, Uzum Bank and Paynet, the confirmation screen shows the fee separately.</p>
      <p>Profile connection and payment terms were checked on December 9, 2026.</p>
      <h2 id="sovga-profilga-chiqishi-uchun-qancha">How long does it take for the gift to appear?</h2>
      <p>The StarsPaymee Mini App lists two stages after payment.</p>
      <ul>
        <li>Rental activation on the blockchain usually takes 30–60 seconds.</li>
        <li>Adding the gift to your profile usually takes another 10–40 seconds.</li>
      </ul>
      <p>These estimates were checked on December 9, 2026. Connecting your account for the first time, confirming payment and resolving any delays may take additional time.</p>
      <p>If you want friends to see the gift at 20:00, avoid leaving the order until 19:59. Arranging the rental earlier that afternoon gives you time to check your profile and contact support if necessary.</p>
      <p>Processing continues even if you close the order window. The bot will send you a message with the result.</p>
      <CompareTable
        headers={["Status or issue", "What to do"]}
        rows={[
          ["“To‘lov muddati tugadi” (Payment expired)", "Don’t use the expired QR code. If you haven’t been charged, create a new order."],
          ["“Texnik sabab tufayli ijara olinmadi” (Rental failed for technical reasons)", "The Mini App says your payment will be refunded if you’ve already paid."],
          ["Rental active, gift missing", "Check whether the gift has been added to your profile and look in Telegram’s “Gifts” section."],
          ["Payment taken, outcome unclear", "Contact support with your order number before making another payment."],
        ]}
      />
      <p>Send <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> your order number, payment time and the current status shown in the Mini App.</p>
      <h2 id="ijaradagi-nft-sovgani-emoji-statusga">How do you wear a rented NFT gift as an emoji status?</h2>
      <p>Telegram lets you use collectible gifts as an emoji status. Once the gift appears on your profile, follow the steps in <a href={"https://telegram.org/blog/wear-gifts-blockchain-and-more"} target="_blank" rel="noopener noreferrer">Telegram’s guide</a>.</p>
      <Steps>
        <Step title={"Open your profile"}>Go to “My Profile” in Telegram.</Step>
        <Step title={"Find your gifts"}>Open “Gifts”.</Step>
        <Step title={"Choose the collectible"}>Tap the gift you rented for your birthday.</Step>
        <Step title={"Set your status"}>Select “Wear” if the option is available.</Step>
      </Steps>
      <p><a href={"https://core.telegram.org/constructor/emojiStatusCollectible"} target="_blank" rel="noopener noreferrer">Telegram’s technical documentation</a> describes an emoji status based on “an owned or hosted collectible gift”. Check whether Telegram shows the “Wear” option for your particular gift.</p>
      <p>An emoji status can have its own expiration time. The “until” parameter in Telegram’s documentation specifies how long the status remains active. For the commercial rental period, use the countdown in the StarsPaymee Mini App’s “Ijaralarim” section.</p>
      <p>Telegram’s collectible gift and emoji status documentation was checked on December 21, 2026.</p>
      <h2 id="bayram-chozilsa-ijara-muddatini-uzaytirish">Can you extend the rental if the party runs late?</h2>
      <p>To extend an active rental, open “Gift ijara” → “Ijaralarim” in the Mini App. Select the gift and check how much time remains. If you see “Uzaytirish” (Extend), review the additional time and price offered.</p>
      <p>A successful extension keeps the gift on your profile and moves the rental end time forward. Sometimes the Mini App may display “Hozir uzaytirib bo‘lmaydi”, meaning an extension is currently unavailable.</p>
      <p>Suppose your 24-hour rental runs from 15:00 on Saturday until 15:00 on Sunday. If you’re meeting friends again at 18:00 on Sunday, the rental falls 3 hours short of that meeting. If you already know about both gatherings, check the total for a 2-day rental when placing your original order.</p>
      <p>For a Saturday evening party alone, a single day starting that afternoon should be enough. The <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">gift rental catalog</a> shows whether your chosen gift allows a 1-day rental and how much it will cost in soums.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://telegram.org/blog/wear-gifts-blockchain-and-more", label: "Wear Collectible Gifts, Move Gifts to the Blockchain, Send Gifts to Channels, and More" },
          { href: "https://core.telegram.org/constructor/emojiStatusCollectible", label: "emojiStatusCollectible" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I want the gift on my profile tomorrow evening. When should I rent it?", answer: "Tomorrow afternoon is a practical choice. For example, a 24-hour rental starting at 15:00 would last until 15:00 the following day, leaving you time to check your profile before the party." },
  { question: "Can I rent the gift the night before my birthday so it’s visible at midnight?", answer: "Yes. A 24-hour rental beginning at 23:00 on Friday would cover the start of Saturday and last until 23:00 that evening. Allow for a longer rental if your celebration ends later." },
  { question: "Does a 1-day rental expire at midnight?", answer: "StarsPaymee counts a rental day as 24 hours, so crossing midnight doesn’t automatically end it. You can see how much time remains under “Ijaralarim”." },
  { question: "Can I pay by the hour for a 3–4 hour party?", answer: "An hourly rental option hasn’t been confirmed. If the listing doesn’t explain partial-day charges, ask @StarsPaymeeSupport how your rental would be calculated before paying." },
  { question: "Can I pay for 1 day if the listing has a 2-day minimum?", answer: "The shortest order available for that listing is 2 days. If you only need one day, look for another collectible with a shorter minimum rental period." },
  { question: "Can I pay today and schedule the rental to start tomorrow?", answer: "The Mini App doesn’t list a future start date option. You can choose a gift today and check its availability and current price again when you’re ready to order tomorrow." },
  { question: "What should I do if my Fragment link expires?", answer: "The single-use link lasts 1 minute. Return to the profile connection step and check whether you can generate a new link. Contact support if you still can’t connect." },
  { question: "I’ve been charged and the party is about to start. Where can I check the gift?", answer: "Look at the bot’s latest message, your active rental under “Ijaralarim” and the “Gifts” section of your Telegram profile. If the result is still unclear, send your order number to @StarsPaymeeSupport without paying again." },
  { question: "Will changing my emoji status affect the rental period?", answer: "There’s no confirmation that changing an emoji status alters the rental period. Use the remaining time displayed in the Mini App to track your rental." },
  { question: "Do I need a new rental if the birthday celebration continues the next day?", answer: "Check whether your active rental has an “Uzaytirish” option. Extensions aren’t always available, so it’s worth accounting for both days when placing your initial order." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 284,
  slug: SLUG,
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  keywords: ["tugilgan kunga nft ijara","tug‘ilgan kunga NFT sovg‘a ijarasi","bir kunga gift arenda","telegram bayram profili","telegram gift ijara muddati","nft gift necha kunga olinadi","telegram sovg‘a 24 soatga ijara","аренда NFT подарка на день рождения","аренда подарка Telegram на сутки","когда брать подарок в аренду Telegram","аренда NFT подарка на несколько часов","как продлить аренду подарка в Телеграм"],
  howToSteps: [
    { name: "Katalogni oching", text: "@StarsPaymee_bot Mini App’ida «Gift ijara» → «Katalog» bo‘limiga kiring." },
    { name: "Sovg‘ani tanlang", text: "kerakli kolleksion sovg‘ani ochib, eng kam va eng ko‘p ijara kunini tekshiring." },
    { name: "Muddatni belgilang", text: "bayram tugaydigan vaqtni hisobga olib, kunlar sonini tanlang. «Bir martalik ustama» va «Jami» qatorlarini solishtiring." },
    { name: "Profilingizni ulang", text: "dastlabki ulanish Fragment orqali amalga oshiriladi. Bir martalik havola 1 daqiqa amal qiladi. Telegram’da «Log in to fragment.com» so‘rovi chiqqanda uni o‘zingiz tasdiqlang." },
    { name: "To‘lov usulini tanlang", text: "QR, Click SuperApp, Payme, Uzum Bank, Paynet yoki bot balansidan foydalanishingiz mumkin. Yakuniy summani tekshirib, to‘lovni tasdiqlang." },
    { name: "Ijara holatini tekshiring", text: "bot xabarini kuting. «Gift ijara» → «Ijaralarim» bo‘limida qolgan vaqtni ko‘ring." },
    { name: "Profilni oching", text: "Telegram’dagi «Sovg‘alar» bo‘limida tanlagan giftingiz paydo bo‘lganini tekshiring." },
  ],
  locales: {
    uz: {
      title: "Tug‘ilgan kunga NFT ijara uchun 1 kun yetadimi?",
      excerpt: "Ertaga kechki bayram uchun NFT sovg‘ani ertaga kunduzi ijaraga olgan ma’qul. Toshkent vaqti bilan 24 soatlik hisob, eng kam ijara muddati va yakuniy to‘lovni tekshirish tartibi.",
      metaTitle: "Tug‘ilgan kunga NFT ijara uchun 1 kun yetadimi?",
      metaDescription: "Ertaga kechki bayram uchun NFT sovg‘ani ertaga kunduzi ijaraga olgan ma’qul. Toshkent vaqti bilan 24 soatlik hisob, eng kam ijara muddati va yakuniy to‘lovni…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram sovg‘alarini ko‘ring",
      ctaBody: "Katalogdan sovg‘ani tanlang. To‘lashdan oldin narx va oluvchining @username’ini tekshiring.",
      faq: faqUz,
    },
    ru: {
      title: "Аренда NFT-подарка на день рождения — хватит ли 1 дня?",
      excerpt: "Для вечернего праздника обычно хватает суток аренды NFT-подарка, если оформить её днём. Разбираем расчёт времени по Ташкенту, минимальный срок аренды и итоговую сумму в сумах.",
      metaTitle: "Аренда NFT-подарка на день рождения — хватит ли 1 дня?",
      metaDescription: "Для вечернего праздника обычно хватает суток аренды NFT-подарка, если оформить её днём. Разбираем расчёт времени по Ташкенту, минимальный срок аренды и…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Посмотрите подарки Telegram",
      ctaBody: "Выберите подарок в каталоге. Перед оплатой проверьте цену и @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "Is a 1-day Telegram NFT gift rental enough for a birthday?",
      excerpt: "A 1-day NFT gift rental can cover an evening birthday party if you start it that afternoon. Check the 24-hour window, minimum rental period and total cost before paying.",
      metaTitle: "Is a 1-day Telegram NFT gift rental enough for a birthday?",
      metaDescription: "A 1-day NFT gift rental can cover an evening birthday party if you start it that afternoon. Check the 24-hour window, minimum rental period and total cost…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Browse Telegram gifts",
      ctaBody: "Pick a gift from the catalogue and check the price and recipient’s @username before paying.",
      faq: faqEn,
    },
  },
};
