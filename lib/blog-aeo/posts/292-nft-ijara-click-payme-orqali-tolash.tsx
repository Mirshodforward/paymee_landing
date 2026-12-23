import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "nft-ijara-click-payme-orqali-tolash";

/**
 * NFT ijara Click yoki Payme orqali qanday to‘lanadi? 7 qadam
 *
 * Avtoblogyoz yasagan maqola (2026-12-23): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Telegram foydalanuvchisi NFT gift ijarasini Click, Payme yoki HUMO orqali to‘lash, pul yechilishidan oldin muddat va yakuniy summani tekshirish tartibini «nft ijara click» iborasi bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-23):
 *   https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/
 *   https://help.payme.uz/cheki/
 *   https://help.payme.uz/chavo/oplata/
 *   https://click.uz/ru/faq
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Payme’da pul yechilishidan oldin ijara muddati va «Jami» summasini StarsPaymee Mini App’idagi «Gift ijara» oynasida ko‘rasiz. NFT ijara Click yoki Payme orqali to‘langanda qo‘shimcha haq olinadi. To‘lov usulini tanlagach, tasdiqlash oynasidagi alohida haqni va kartadan yechiladigan yakuniy summani tekshiring.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#nft-ijara-click-yoki-payme", label: "NFT ijara Click yoki Payme orqali to‘langanda muddat qayerda ko‘rinadi?" },
          { href: "#ijara-oynasidagi-jami-qanday-hisoblanadi", label: "Ijara oynasidagi «Jami» qanday hisoblanadi?" },
          { href: "#click-payme-va-qr-orqali", label: "Click, Payme va QR orqali to‘lashda qancha haq olinadi?" },
          { href: "#nft-gift-ijarasini-click-yoki", label: "NFT gift ijarasini Click yoki Payme bilan to‘lashning 7 qadami" },
          { href: "#humo-kartasi-bilan-nft-ijarasini", label: "HUMO kartasi bilan NFT ijarasini qanday to‘lash mumkin?" },
          { href: "#tolov-muddati-tugadi-chiqsa-nima", label: "«To‘lov muddati tugadi» chiqsa nima qilish kerak?" },
          { href: "#payme-cheki-click-hisoboti-va", label: "Payme cheki, Click hisoboti va ijara raqamini qayerdan topaman?" },
          { href: "#tolovdan-keyin-gift-profilga-qachon", label: "To‘lovdan keyin gift profilga qachon tushadi?" },
        ]}
      />
      <h2 id="nft-ijara-click-yoki-payme">NFT ijara Click yoki Payme orqali to‘langanda muddat qayerda ko‘rinadi?</h2>
      <p>Telegram profilingizga kolleksion sovg‘ani vaqtincha qo‘ymoqchi bo‘lsangiz, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’idagi «Gift ijara» bo‘limini oching. «Katalog»dan sovg‘ani tanlab, uning ijara shartlarini ko‘ring.</p>
      <p>To‘lovga o‘tishdan oldin quyidagi ma’lumotlarni tekshiring.</p>
      <ul>
        <li><b>Sovg‘a nusxasi</b> — profilingizda ko‘rsatmoqchi bo‘lgan gift aynan shumi?</li>
        <li><b>Ijara muddati</b> — tanlangan kunlar soni rejangizga mos keladimi?</li>
        <li><b>Kunlik narx</b> — bir kun uchun qancha so‘m hisoblanadi?</li>
        <li><b>«Jami»</b> — butun muddat uchun bir martalik ustama bilan qancha to‘laysiz?</li>
      </ul>
      <p>Payme ilovasining o‘zida ijara kunlari ham ko‘rsatilishi tasdiqlanmagan. Shu sababli muddatni Mini App’dan chiqishdan oldin tekshirib oling. To‘lov ilovasida esa karta va summaga e’tibor bering.</p>
      <p>Masalan, sovg‘ani shanba kuni ertalabdan yakshanba kuni kechgacha profilingizda saqlamoqchisiz. Bir kunlik ijara 24 soat davom etadi. Bunday rejaga bir kun yetmaydi. Tanlagan giftingizni ikki kunga ijaraga olish mumkinligini katalogdan tekshiring.</p>
      <p>Muayyan tadbirga mos muddat tanlash uchun <Link href="/blog/tugilgan-kunga-nft-ijara-muddati">tug‘ilgan kunga NFT sovg‘a ijarasi misolini</Link> ko‘rishingiz mumkin.</p>
      <p>Ijara tugagach, gift avtomatik qaytadi. Ijaradagi sovg‘ani sotish, boshqa odamga o‘tkazish yoki TON’ga chiqarish mumkin emas. Batafsil shartlar <Link href="/blog/telegram-nft-sovga-ijarasi">Telegram NFT sovg‘a ijarasi qo‘llanmasida</Link> berilgan.</p>
      <h2 id="ijara-oynasidagi-jami-qanday-hisoblanadi">Ijara oynasidagi «Jami» qanday hisoblanadi?</h2>
      <p>Katalogdagi kunlik narxdan tashqari ijara muddati va zanjir xarajatini ham hisobga oling. Har bir gift uchun eng kam va eng ko‘p ijara muddati belgilangan. Kunlar sonini shu oraliqda tanlaysiz.</p>
      <CompareTable
        headers={["Ijara oynasidagi yozuv", "Ma’nosi", "Hisoblash tartibi"]}
        rows={[
          ["So‘m/kun", "Bir kunlik ijara narxi", "Tanlangan kunlar soniga ko‘paytiriladi"],
          ["Kunlar soni", "Ijara davomiyligi", "Har bir kun 24 soat"],
          ["Bir martalik ustama", "Zanjirda ijarani rasmiylashtirish xarajati", "Har bir ijara uchun bir marta qo‘shiladi"],
          ["Jami", "Butun muddat uchun ijara qiymati", "Kunlik narxlar yig‘indisi va ustama"],
        ]}
      />
      <p><b>Ijara jami = kunlik narx × kunlar soni + bir martalik ustama.</b></p>
      <h3>3 kunlik ijara uchun shartli hisob</h3>
      <p>Masalan, katalogdan 3 kunga ijaraga olish mumkin bo‘lgan giftni tanladingiz. Kunlik narxni K, bir martalik ustamani U deb belgilaymiz.</p>
      <ul>
        <li>Bir kunlik ijara uchun K + U hisoblanadi.</li>
        <li>Ikki kunlik ijara uchun 2 × K + U hisoblanadi.</li>
        <li>Uch kunlik ijara uchun 3 × K + U hisoblanadi.</li>
      </ul>
      <p>Agar kunlik narx va ustama o‘zgarmasa, muddatni ikki kundan uch kunga oshirish xarajatni bir kunlik narxga ko‘paytiradi. Ustamani qaytadan qo‘shmaysiz.</p>
      <p>Bu shartli misol. So‘mdagi amaldagi raqamlarni tanlagan giftingizning ijara oynasidan oling. Narx TON kursi asosida hisoblangani uchun kundan kunga o‘zgarishi mumkin.</p>
      <p>Qora fonli ayrim giftlarda qisqa muddatli ijara uchun ustama yuqoriroq bo‘lishi mumkin. Ikkita sovg‘ani solishtirayotgan bo‘lsangiz, ikkalasida ham bir xil kunlar sonini tanlang. Shunda «Jami» qatoridagi farqni ko‘rasiz.</p>
      <p>Ijara muddati va hisoblash shartlari (tekshirilgan: 2026-12-09).</p>
      <p>Turli muddatlarni taqqoslash uchun <Link href="/blog/nft-ijara-narxi-somda-hisoblash">NFT ijara narxini so‘mda hisoblash</Link> qo‘llanmasida qo‘shimcha misollar bor.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gift ijara katalogini ko‘rish</a></p>
      <InlineCta text={"Telegram sovg‘alarini ko‘ring"} />
      <h2 id="click-payme-va-qr-orqali">Click, Payme va QR orqali to‘lashda qancha haq olinadi?</h2>
      <p>StarsPaymee Mini App’ida Click SuperApp, Payme, Uzum Bank yoki Paynet tanlansa, ijara qiymatiga to‘lov usuli haqi qo‘shiladi. Uning miqdori tasdiqlash oynasida alohida qatorda ko‘rsatiladi.</p>
      <p>«QR code bilan to‘lash» va «Balansdan to‘lash» usullarida bunday haq olinmaydi.</p>
      <CompareTable
        headers={["To‘lov usuli", "Usul haqi", "Tasdiqlashdan oldin tekshiring"]}
        rows={[
          ["Click SuperApp", "Bor", "Qo‘shimcha haq va yakuniy summani"],
          ["Payme", "Bor", "Tanlangan karta va yakuniy summani"],
          ["Uzum Bank", "Bor", "Usul haqi qo‘shilgan hisobni"],
          ["Paynet", "Bor", "Ilova yoki terminalda to‘lanadigan summani"],
          ["QR code bilan to‘lash", "Yo‘q", "QR muddati va aniq summani"],
          ["Balansdan to‘lash", "Yo‘q", "Bot balansidagi mablag‘ yetarliligini"],
        ]}
      />
      <p>Bu shartlar StarsPaymee Mini App’idagi to‘lovlarga tegishli (tekshirilgan: 2026-12-09).</p>
      <p><b>Yakuniy to‘lov = ijara oynasidagi «Jami» + to‘lov usuli haqi.</b></p>
      <h3>Kartadagi pul yetishini qanday bilasiz?</h3>
      <p>Yuqoridagi 3 kunlik misolda ijara qiymati 3 × K + U bo‘lgan edi. Payme orqali to‘lash haqini H deb olsak, kartada kamida 3 × K + U + H miqdorida mablag‘ bo‘lishi kerak.</p>
      <p>«Jami» qatorida zanjir xarajati allaqachon hisoblangan. Uni yakuniy summaga yana bir marta qo‘shib yubormang.</p>
      <p>Click va Payme orasidan tanlayotgan bo‘lsangiz, bir xil gift va muddat uchun ikkala usulda chiqadigan yakuniy summalarni solishtiring. Aniq foizga tayanmasdan, tasdiqlash oynasidagi so‘mdagi farqni hisoblang.</p>
      <Notice label={"Muhim"}>Kartangizda faqat ijara oynasidagi «Jami»ga yetadigan pul bo‘lsa, Click yoki Payme orqali to‘lashga mablag‘ yetmay qolishi mumkin. Bunday holatda QR yoki bot balansidan to‘lash imkoniyatini tekshiring.</Notice>
      <h2 id="nft-gift-ijarasini-click-yoki">NFT gift ijarasini Click yoki Payme bilan to‘lashning 7 qadami</h2>
      <p>Buyurtmani Telegram ichida boshlaysiz. Telefoningizda bir nechta Telegram akkaunti bo‘lsa, sovg‘ani qaysi profilingizga biriktirmoqchi ekaningizni oldindan aniqlang.</p>
      <Steps>
        <Step title={"Katalogni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’ida «Gift ijara» → «Katalog» bo‘limiga kiring.</Step>
        <Step title={"Sovg‘ani tanlang"}>kerakli nusxani oching. Eng qisqa va eng uzoq ijara muddatini ko‘rib, o‘zingizga mos kunlar sonini belgilang.</Step>
        <Step title={"Profilni ulang"}>birinchi ijarada Fragment orqali profilingizni ulang. Telegram «Log in to fragment.com» deb so‘raganda, o‘zingiz boshlagan ulanishni tasdiqlang. Bir martalik havola 1 daqiqa amal qiladi.</Step>
        <Step title={"Ijara hisobini tekshiring"}>kunlar soni, so‘m/kun, «Bir martalik ustama» va «Jami»ni solishtiring. Muddatni o‘zgartirgan bo‘lsangiz, yangilangan hisobga qarang.</Step>
        <Step title={"To‘lov usulini tanlang"}>Click SuperApp yoki Payme’ni belgilang. Tasdiqlash oynasidagi usul haqini va yakuniy summani tekshiring.</Step>
        <Step title={"Kartadan to‘lang"}>to‘lov ilovasida kerakli kartani tanlang. Ko‘rsatilgan summa Mini App’dagi yakuniy hisobga mos bo‘lsa, to‘lovni tasdiqlang.</Step>
        <Step title={"Buyurtma ma’lumotlarini saqlang"}>StarsPaymee buyurtma raqamini yozib oling. Payme chekini saqlang yoki Click’dagi operatsiya tafsilotlarini topib qo‘ying.</Step>
      </Steps>
      <p>Profilni ulash tartibi va Fragment havolasining amal qilish muddati (tekshirilgan: 2026-12-09).</p>
      <p>Agar oxirgi bosqichda summa kutganingizdan ortiq chiqsa, tasdiqlashni to‘xtating. Avval ijara kunlarini, keyin bir martalik ustamani va usul haqini tekshiring.</p>
      <p>Masalan, siz ikki kunlik ijara hisobini eslab qolgansiz, lekin katalogda uch kunni tanlagansiz. Bu holatda farq to‘lov usulini almashtirganingizdan keyin ham saqlanib qoladi. Muddatni tuzatib, yangilangan «Jami»ni qayta tekshiring.</p>
      <h2 id="humo-kartasi-bilan-nft-ijarasini">HUMO kartasi bilan NFT ijarasini qanday to‘lash mumkin?</h2>
      <p>HUMO kartangiz bo‘lsa, Click, Payme yoki Uzum Bank ilovasida aynan shu ijara to‘lovi uchun kartani tanlash imkoniyatini tekshiring.</p>
      <p><a href={"https://help.payme.uz/chavo/oplata/"} target="_blank" rel="noopener noreferrer">Payme’ning to‘lovlar haqidagi ma’lumotida</a> HUMO orqali to‘lovlar qamrovi kengayib borayotgani aytilgan. Har bir operatsiyada istalgan HUMO kartasi ko‘rinishi kafolatlanmagan.</p>
      <p>StarsPaymee Mini App’idagi «QR code bilan to‘lash» usuli faqat UzCard va HUMO kartalariga mo‘ljallangan. Bu usulni tanlasangiz, Mini App to‘lov usuli uchun qo‘shimcha haq hisoblamaydi.</p>
      <h3>QR kodni bitta telefonda ochish</h3>
      <Steps>
        <Step title={"QR usulini tanlang"}>ijara muddatini va «Jami»ni tekshirgach, «QR code bilan to‘lash» variantini oching.</Step>
        <Step title={"Tasvirni saqlang"}>joriy buyurtma uchun chiqarilgan QR kodni telefoningizga yuklab oling.</Step>
        <Step title={"Bank ilovasiga kiring"}>QR skanerini oching va «Galereya»ni tanlang.</Step>
        <Step title={"Kerakli kodni oching"}>hozirgi ijara buyurtmasiga tegishli QR tasvirini tanlang.</Step>
        <Step title={"Summani tekshiring"}>HUMO yoki UzCard kartangizni va to‘lov miqdorini solishtiring. Aynan buyurtmada ko‘rsatilgan summani to‘lang.</Step>
      </Steps>
      <p>QR kodni boshqa telefon ekraniga chiqarishingiz shart emas. Galereyada avvalgi buyurtmalardan qolgan tasvirlar bo‘lsa, joriy kodni tanlaganingizga ishonch hosil qiling.</p>
      <p><b>Summani yaxlitlamang.</b> Buyurtmada ko‘rsatilganidan boshqa miqdor o‘tkazilsa, Mini App to‘lovni avtomatik aniqlamaydi.</p>
      <p><a href={"https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/"} target="_blank" rel="noopener noreferrer">Payme’ning QR orqali to‘lash yo‘riqnomasiga</a> ko‘ra, summa kiritilib, tegishli belgi bosilgach, chek yaratiladi. iOS’da to‘lov chek ichida tasdiqlanadi. Bu Payme’ning umumiy QR yo‘riqnomasi. Ijara uchun chiqarilgan QR kodda ochiladigan oynalar farq qilishi mumkin.</p>
      <p>Payme bo‘yicha ma’lumotlar (tekshirilgan: 2026-12-23).</p>
      <h2 id="tolov-muddati-tugadi-chiqsa-nima">«To‘lov muddati tugadi» chiqsa nima qilish kerak?</h2>
      <p>Ijara davomiyligi, Fragment havolasining amal qilish vaqti va to‘lov sahifasining muddati alohida hisoblanadi. Qaysi bosqichda xabar chiqqaniga qarab harakat qiling.</p>
      <CompareTable
        headers={["Muddat", "Nimaga tegishli"]}
        rows={[
          ["Ijara kunlari", "Gift profilingizda qancha vaqt turishiga"],
          ["Fragment havolasining 1 daqiqasi", "Telegram profilini ulashga"],
          ["To‘lov sahifasining muddati", "Joriy buyurtma uchun pul o‘tkazishga"],
        ]}
      />
      <p>To‘lov sahifasining aniq amal qilish vaqtini buyurtma oynasidan tekshiring. Fragment uchun berilgan 1 daqiqani to‘lov muddatiga qo‘llamang.</p>
      <h3>Kartadan pul yechilmagan bo‘lsa</h3>
      <p>«To‘lov muddati tugadi» xabari chiqqach, eski sahifa yoki saqlangan QR kod orqali pul o‘tkazmang. Yangi buyurtma yarating.</p>
      <p>«Katalog»ga qaytib, tanlangan gift hali mavjudligini tekshiring. Kerakli muddatni qayta belgilang. Yangi «Jami»ni va to‘lov usuli haqini avvalgi hisob bilan solishtiring.</p>
      <h3>Kartadan pul yechilgan bo‘lsa</h3>
      <p>Qayta to‘lamang. Avval to‘lov ilovasidan operatsiya tafsilotlarini toping. Botdan kelgan xabarlarni va «Gift ijara» → «Ijaralarim» bo‘limidagi holatni tekshiring.</p>
      <p>To‘lov amalga oshgan bo‘lsa-yu, ijara holati tushunarsiz qolsa, buyurtma raqami va to‘lov hujjati bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing.</p>
      <h2 id="payme-cheki-click-hisoboti-va">Payme cheki, Click hisoboti va ijara raqamini qayerdan topaman?</h2>
      <p>To‘lov hujjati va StarsPaymee buyurtma raqamini alohida saqlang. Chek orqali kartadan qancha pul yechilganini tekshirasiz. Buyurtma raqami yordam xizmatiga qaysi ijarani tekshirish kerakligini bildiradi.</p>
      <CompareTable
        headers={["Kerakli ma’lumot", "Qayerdan izlash kerak"]}
        rows={[
          ["Payme cheki", "Payme’dagi to‘lovlar monitoringidan"],
          ["Click hisoboti", "Mobil ilova yoki shaxsiy kabinetdan"],
          ["StarsPaymee buyurtma raqami", "Mini App’dagi buyurtma ma’lumotlaridan tekshiring"],
          ["Faol ijara va qolgan vaqt", "«Gift ijara» → «Ijaralarim» bo‘limidan"],
          ["Oldingi ijaralar", "«Gift ijara» → «Tarix» bo‘limidan"],
        ]}
      />
      <h3>Payme chekini saqlash</h3>
      <p>To‘lovlar monitoringini oching. Bir nechta o‘xshash operatsiya bo‘lsa, kerakli chekni topish uchun to‘lov vaqti va summasini solishtiring.</p>
      <ul>
        <li><b>Android’da</b> chekni telefonga yoki Google Drive’ga saqlash mumkin.</li>
        <li><b>iPhone’da</b> chekni telefonning o‘ziga saqlash mumkin.</li>
      </ul>
      <p>Bu imkoniyatlar <a href={"https://help.payme.uz/cheki/"} target="_blank" rel="noopener noreferrer">Payme’ning cheklar bo‘yicha qo‘llanmasida</a> ko‘rsatilgan.</p>
      <h3>Click’da to‘lovni topish</h3>
      <p>Click SuperApp orqali to‘lagan bo‘lsangiz, mobil ilovadagi to‘lovlar hisobotini tekshiring. Batafsil hisobotni shaxsiy kabinet orqali ham olish mumkin. Bu haqda <a href={"https://click.uz/ru/faq"} target="_blank" rel="noopener noreferrer">Click’ning savol-javoblar sahifasida</a> ma’lumot berilgan.</p>
      <p>Click va Payme hisobotlari bo‘yicha ma’lumotlar (tekshirilgan: 2026-12-23).</p>
      <h3>Ijara buyurtmasi raqamini saqlash</h3>
      <p>StarsPaymee buyurtma raqami ko‘rinishi bilan uni nusxalab yoki yozib oling. Raqamning aynan qaysi qatorda joylashishi va alohida ijara raqami bilan bir xil bo‘lishi tasdiqlanmagan.</p>
      <p>Bir nechta sovg‘ani ijaraga olgan bo‘lsangiz, har bir buyurtma raqami yoniga gift nomi, ijara muddati va to‘langan summani yozib qo‘ying. Keyinchalik shu buyurtmaga tegishli chekni topish osonlashadi.</p>
      <h2 id="tolovdan-keyin-gift-profilga-qachon">To‘lovdan keyin gift profilga qachon tushadi?</h2>
      <p>To‘lov tasdiqlangach, ijara avval zanjirda rasmiylashtiriladi. Keyin sovg‘a Telegram profilingizga biriktiriladi.</p>
      <ul>
        <li><b>Zanjirda ijarani rasmiylashtirish</b> odatda 30–60 soniya davom etadi.</li>
        <li><b>Profilga biriktirish</b> odatda 10–40 soniya oladi.</li>
      </ul>
      <p>Bu StarsPaymee xizmatidagi odatiy vaqtlar (tekshirilgan: 2026-12-09). Ayrim buyurtmalar ko‘proq vaqt olishi mumkin.</p>
      <p>Mini App’ni yopib yuborsangiz ham boshlangan jarayon davom etadi. Natija botga xabar orqali keladi. «Ijaralarim» bo‘limidan ijara holati va qolgan vaqtni, Telegram profilingizdagi «Sovg‘alar» bo‘limidan esa giftning o‘zini tekshiring.</p>
      <p>«Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi» degan xabar chiqsa, ijara rasmiylashtirilmagan bo‘ladi. Pulni qaytarishning aniq muddati tasdiqlanmagan.</p>
      <p>Pul yechilib, gift ko‘rinmasa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> xizmatiga yozing. Murojaatda buyurtma raqami, gift nomi, ijara muddati va to‘lov usulini ko‘rsating. Payme cheki yoki Click hisoboti bo‘lsa, ilova qiling. Buyurtma holati aniqlanguncha takroran to‘lamang.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/", label: "Оплата по QR-коду | Payme" },
          { href: "https://help.payme.uz/cheki/", label: "Чеки | Payme" },
          { href: "https://help.payme.uz/chavo/oplata/", label: "Оплата | Payme" },
          { href: "https://click.uz/ru/faq", label: "Click SuperApp | Официальный сайт" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Payme’da pul yechilishidan oldin muddat va summani qayerda ko‘raman?", answer: "Kunlar soni va ijara qiymatini StarsPaymee Mini App’idagi «Gift ijara» bo‘limidan tekshirasiz. Payme’ni tanlaganingizdan keyin tasdiqlash oynasida usul haqi qo‘shilgan summani ko‘rasiz." },
  { question: "NFT gift ijarasini Click yoki Payme bilan to‘lash arzonroqmi?", answer: "Ikkala usulda ham qo‘shimcha haq bor. Bir xil sovg‘a va muddat uchun ko‘rsatilgan yakuniy summalarni taqqoslab, kamroq xarajat talab qiladigan usulni tanlang." },
  { question: "HUMO kartam Payme’da ko‘rinmasa, QR orqali to‘lay olamanmi?", answer: "Ha, StarsPaymee Mini App’idagi QR usuli HUMO va UzCard kartalariga mo‘ljallangan. Buyurtma kodini bank ilovangizdagi QR skanerida ochib, to‘lov uchun kerakli kartani tanlang." },
  { question: "Nega kartadan ijara oynasidagi «Jami»dan ko‘proq pul yechilishi ko‘rsatilgan?", answer: "Click, Payme, Uzum Bank va Paynet orqali to‘lashda usul haqi qo‘shiladi. Farq tasdiqlash oynasidagi haqdan kattaroq bo‘lsa, muddat va ijara hisobini qayta tekshiring." },
  { question: "Giftni 3 kunga ijaraga olsam, ustama har kuni olinadimi?", answer: "Bitta 3 kunlik ijara uchun zanjir xarajati bir marta hisoblanadi. Faqat kunlik narx uchga ko‘paytiriladi." },
  { question: "QR kodni boshqa telefonsiz qanday ochaman?", answer: "QR tasvirini telefoningizga saqlab oling. Bank ilovasidagi QR skaneridan «Galereya»ni oching va joriy buyurtma kodini tanlang." },
  { question: "To‘lov muddati tugaganidan keyin kartadan pul yechilsa nima qilaman?", answer: "Eski QR orqali ham, yangi buyurtma orqali ham qayta pul yubormang. Operatsiya hujjatini saqlang va buyurtma raqami bilan @StarsPaymeeSupport’ga murojaat qiling." },
  { question: "Payme chekini Android va iPhone’da saqlash mumkinmi?", answer: "Ha, to‘lovlar monitoringidan kerakli chekni oching. Android’da uni telefonga yoki Google Drive’ga, iPhone’da esa telefonga saqlashingiz mumkin." },
  { question: "Click’dagi operatsiya raqami bilan ijara buyurtmasi raqami bir xilmi?", answer: "Ularning bir xil ekani tasdiqlanmagan. Click operatsiyasi tafsilotlari va StarsPaymee buyurtma raqamini alohida saqlagan ma’qul." },
  { question: "To‘lovdan keyin Mini App’ni yopib yuborsam, ijara davom etadimi?", answer: "Ha, boshlangan ijara jarayoni davom etadi. Natijani bot xabaridan, faol ijara va qolgan vaqtni «Ijaralarim» bo‘limidan bilib olasiz." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Перед оплатой аренды NFT-подарка через Click или Payme проверьте количество дней и сумму в строке «Jami» в Mini App StarsPaymee. Оба способа оплаты предусматривают дополнительную комиссию. После выбора платёжного приложения в окне подтверждения вы увидите размер комиссии и итоговую сумму, которую спишут с карты.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#nft-ijara-click-yoki-payme", label: "Где посмотреть срок аренды NFT-подарка перед оплатой через Click или Payme?" },
          { href: "#ijara-oynasidagi-jami-qanday-hisoblanadi", label: "Как рассчитывается сумма в строке «Jami»?" },
          { href: "#click-payme-va-qr-orqali", label: "Какая комиссия при оплате через Click, Payme и по QR-коду?" },
          { href: "#nft-gift-ijarasini-click-yoki", label: "Как оплатить аренду NFT-подарка через Click или Payme за 7 шагов" },
          { href: "#humo-kartasi-bilan-nft-ijarasini", label: "Как оплатить аренду NFT-подарка картой HUMO?" },
          { href: "#tolov-muddati-tugadi-chiqsa-nima", label: "Что делать, если появилось сообщение «To‘lov muddati tugadi»?" },
          { href: "#payme-cheki-click-hisoboti-va", label: "Где найти чек Payme, отчёт Click и номер заказа аренды?" },
          { href: "#tolovdan-keyin-gift-profilga-qachon", label: "Когда подарок появится в профиле после оплаты?" },
        ]}
      />
      <h2 id="nft-ijara-click-yoki-payme">Где посмотреть срок аренды NFT-подарка перед оплатой через Click или Payme?</h2>
      <p>Чтобы временно разместить коллекционный подарок в профиле Telegram, откройте Mini App <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и перейдите в раздел «Gift ijara» (Аренда подарков). В каталоге «Katalog» выберите понравившийся экземпляр и ознакомьтесь с условиями аренды.</p>
      <p>Перед переходом к оплате проверьте четыре параметра.</p>
      <ul>
        <li><b>Экземпляр подарка</b> — убедитесь, что выбрали именно тот подарок, который хотите разместить в профиле.</li>
        <li><b>Срок аренды</b> — проверьте, хватит ли выбранного количества дней для ваших планов.</li>
        <li><b>Суточная стоимость</b> — посмотрите, сколько сумов стоит один день аренды.</li>
        <li><b>«Jami» (Итого)</b> — сверьте стоимость за весь срок с учётом разовой надбавки.</li>
      </ul>
      <p>Отображается ли количество дней аренды в самом приложении Payme, не подтверждено. Поэтому проверьте срок ещё в Mini App. В платёжном приложении уделите внимание выбранной карте и сумме списания.</p>
      <p>Допустим, вы хотите украсить профиль с утра субботы до вечера воскресенья. Один день аренды длится 24 часа. На такой период суток не хватит. Проверьте в каталоге, доступна ли аренда выбранного подарка на два дня.</p>
      <p>Если готовитесь к конкретному событию, пригодится <Link href="/blog/tugilgan-kunga-nft-ijara-muddati">пример расчёта срока аренды NFT-подарка на день рождения</Link>.</p>
      <p>По окончании срока подарок возвращается автоматически. Арендованный экземпляр нельзя продать, передать другому человеку или вывести в сеть TON. Подробнее об условиях читайте в <Link href="/blog/telegram-nft-sovga-ijarasi">руководстве по аренде NFT-подарков в Telegram</Link>.</p>
      <h2 id="ijara-oynasidagi-jami-qanday-hisoblanadi">Как рассчитывается сумма в строке «Jami»?</h2>
      <p>Помимо суточной стоимости на итоговую сумму влияют продолжительность аренды и расходы на оформление операции в блокчейне. У каждого подарка есть минимальный и максимальный сроки аренды. Количество дней можно выбрать в пределах этого диапазона.</p>
      <CompareTable
        headers={["Обозначение в Mini App", "Что означает", "Как учитывается в расчёте"]}
        rows={[
          ["So‘m/kun", "Стоимость суток в сумах", "Умножается на количество дней"],
          ["Kunlar soni", "Продолжительность аренды", "Каждый день равен 24 часам"],
          ["Bir martalik ustama", "Разовая надбавка за оформление аренды в блокчейне", "Начисляется один раз за аренду"],
          ["Jami", "Стоимость аренды за весь срок", "Сумма за все дни с учётом надбавки"],
        ]}
      />
      <p><b>Стоимость аренды = суточная цена × количество дней + разовая надбавка.</b></p>
      <h3>Пример расчёта аренды на 3 дня</h3>
      <p>Предположим, вы выбрали в каталоге подарок, который можно арендовать на 3 дня. Обозначим стоимость суток буквой С, а разовую надбавку — буквой Н.</p>
      <ul>
        <li>За один день получится С + Н.</li>
        <li>За два дня — 2 × С + Н.</li>
        <li>За три дня — 3 × С + Н.</li>
      </ul>
      <p>Если суточная цена и надбавка остаются прежними, при увеличении срока с двух до трёх дней стоимость вырастет ровно на цену одних суток. Повторно прибавлять надбавку не нужно.</p>
      <p>Это условный пример. Актуальные суммы в сумах смотрите в карточке выбранного подарка. Стоимость рассчитывается с учётом курса TON и может меняться каждый день.</p>
      <p>У некоторых подарков с чёрным фоном надбавка при краткосрочной аренде может быть выше. Если выбираете между двумя экземплярами, установите одинаковое количество дней для каждого. Так будет проще оценить разницу в строке «Jami».</p>
      <p>Условия расчёта и продолжительность аренды проверены 9 декабря 2026 года.</p>
      <p>Другие примеры для разных сроков приведены в <Link href="/blog/nft-ijara-narxi-somda-hisoblash">руководстве по расчёту стоимости аренды NFT-подарка в сумах</Link>.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Открыть каталог подарков для аренды</a></p>
      <InlineCta text={"Посмотрите подарки Telegram"} />
      <h2 id="click-payme-va-qr-orqali">Какая комиссия при оплате через Click, Payme и по QR-коду?</h2>
      <p>При выборе Click SuperApp, Payme, Uzum Bank или Paynet в Mini App StarsPaymee к стоимости аренды добавляется комиссия за способ оплаты. Её размер указан отдельной строкой в окне подтверждения.</p>
      <p>При оплате по QR-коду или с баланса бота такая комиссия не начисляется.</p>
      <CompareTable
        headers={["Способ оплаты", "Комиссия за способ оплаты", "Что проверить перед подтверждением"]}
        rows={[
          ["Click SuperApp", "Есть", "Комиссию и итоговую сумму"],
          ["Payme", "Есть", "Выбранную карту и сумму списания"],
          ["Uzum Bank", "Есть", "Стоимость с учётом комиссии"],
          ["Paynet", "Есть", "Сумму к оплате в приложении или терминале"],
          ["QR code bilan to‘lash", "Нет", "Срок действия QR-кода и точную сумму"],
          ["Balansdan to‘lash", "Нет", "Достаточно ли средств на балансе бота"],
        ]}
      />
      <p>Эти условия относятся к платежам в Mini App StarsPaymee и проверены 9 декабря 2026 года.</p>
      <p><b>Сумма к оплате = «Jami» в карточке аренды + комиссия за способ оплаты.</b></p>
      <h3>Как понять, хватит ли денег на карте?</h3>
      <p>В примере с арендой на 3 дня стоимость составила 3 × С + Н. Если обозначить комиссию за оплату через Payme буквой К, на карте должно быть не меньше 3 × С + Н + К.</p>
      <p>Расходы на оформление аренды в блокчейне уже включены в «Jami». При расчёте необходимого остатка на карте не прибавляйте их повторно.</p>
      <p>Если выбираете между Click и Payme, сравните итоговые суммы для одного подарка на одинаковый срок. Разницу в сумах можно узнать по данным в окне подтверждения, даже если вы не знаете процент комиссии.</p>
      <Notice label={"Важно"}>Если на карте осталось ровно столько денег, сколько указано в строке «Jami», средств для оплаты через Click или Payme может не хватить. Проверьте возможность оплаты по QR-коду или с баланса бота.</Notice>
      <h2 id="nft-gift-ijarasini-click-yoki">Как оплатить аренду NFT-подарка через Click или Payme за 7 шагов</h2>
      <p>Оформление заказа начинается в Telegram. Если на телефоне несколько аккаунтов, заранее решите, в каком профиле хотите разместить подарок.</p>
      <Steps>
        <Step title={"Откройте каталог"}>в Mini App <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> перейдите в «Gift ijara» → «Katalog».</Step>
        <Step title={"Выберите подарок"}>откройте нужный экземпляр. Посмотрите минимальный и максимальный сроки аренды, затем укажите подходящее количество дней.</Step>
        <Step title={"Привяжите профиль"}>при первой аренде подключите свой профиль через Fragment. Когда Telegram покажет запрос «Log in to fragment.com», подтвердите подключение, которое начали сами. Одноразовая ссылка действует 1 минуту.</Step>
        <Step title={"Проверьте расчёт аренды"}>сверьте количество дней, стоимость суток, разовую надбавку «Bir martalik ustama» и сумму «Jami». Если меняли срок, посмотрите обновлённый расчёт.</Step>
        <Step title={"Выберите способ оплаты"}>укажите Click SuperApp или Payme. В окне подтверждения проверьте комиссию и итоговую сумму.</Step>
        <Step title={"Оплатите с карты"}>в платёжном приложении выберите нужную карту. Подтвердите операцию, если сумма совпадает с итоговым расчётом в Mini App.</Step>
        <Step title={"Сохраните данные заказа"}>запишите номер заказа StarsPaymee. Сохраните чек Payme или найдите подробности операции в Click.</Step>
      </Steps>
      <p>Порядок привязки профиля и срок действия ссылки Fragment проверены 9 декабря 2026 года.</p>
      <p>Если перед подтверждением вы видите сумму больше ожидаемой, приостановите оплату. Сначала проверьте количество дней, затем разовую надбавку и комиссию за способ оплаты.</p>
      <p>Например, вы запомнили стоимость аренды на два дня, а в каталоге случайно выбрали три. В этом случае разница сохранится и после смены платёжного приложения. Исправьте срок аренды и ещё раз посмотрите обновлённую сумму «Jami».</p>
      <h2 id="humo-kartasi-bilan-nft-ijarasini">Как оплатить аренду NFT-подарка картой HUMO?</h2>
      <p>Если у вас карта HUMO, проверьте в Click, Payme или Uzum Bank, доступна ли она для оплаты конкретного заказа.</p>
      <p>В <a href={"https://help.payme.uz/chavo/oplata/"} target="_blank" rel="noopener noreferrer">справке Payme об оплате</a> говорится, что охват платежей по HUMO расширяется. Возможность выбрать любую карту HUMO для каждой операции не гарантирована.</p>
      <p>Способ «QR code bilan to‘lash» в Mini App StarsPaymee предназначен только для карт UzCard и HUMO. При его выборе Mini App не начисляет дополнительную комиссию за способ оплаты.</p>
      <h3>Как открыть QR-код на одном телефоне</h3>
      <Steps>
        <Step title={"Выберите оплату по QR-коду"}>после проверки срока аренды и суммы «Jami» откройте «QR code bilan to‘lash».</Step>
        <Step title={"Сохраните изображение"}>загрузите на телефон QR-код, созданный для текущего заказа.</Step>
        <Step title={"Откройте банковское приложение"}>запустите сканер QR-кодов и выберите «Галерея».</Step>
        <Step title={"Найдите нужный код"}>выберите изображение, которое сохранили для этой аренды.</Step>
        <Step title={"Сверьте сумму"}>проверьте карту HUMO или UzCard и размер платежа. Переведите точно ту сумму, которая указана в заказе.</Step>
      </Steps>
      <p>Выводить QR-код на экран второго телефона не требуется. Если в галерее остались изображения от предыдущих заказов, убедитесь, что открыли актуальный код.</p>
      <p><b>Не округляйте сумму.</b> Если перевести больше или меньше, Mini App не сможет автоматически распознать платёж.</p>
      <p>Согласно <a href={"https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/"} target="_blank" rel="noopener noreferrer">инструкции Payme по оплате через QR-код</a>, после ввода суммы и нажатия на галочку в правом верхнем углу экрана создаётся чек. На iOS оплату подтверждают в самом чеке. Это общая инструкция Payme. При открытии QR-кода для аренды последовательность экранов может отличаться.</p>
      <p>Информация о платежах в Payme проверена 23 декабря 2026 года.</p>
      <h2 id="tolov-muddati-tugadi-chiqsa-nima">Что делать, если появилось сообщение «To‘lov muddati tugadi»?</h2>
      <p>Сообщение «To‘lov muddati tugadi» означает, что время на оплату истекло. У аренды, ссылки Fragment и платёжной страницы разные сроки действия. Дальнейшие действия зависят от того, на каком этапе возникла проблема.</p>
      <CompareTable
        headers={["Срок", "К чему относится"]}
        rows={[
          ["Количество дней аренды", "Время, в течение которого подарок будет находиться в профиле"],
          ["1 минута действия ссылки Fragment", "Время на привязку профиля Telegram"],
          ["Срок действия платёжной страницы", "Время на перевод денег по текущему заказу"],
        ]}
      />
      <p>Точный срок действия платёжной страницы проверьте в окне заказа. Ограничение в 1 минуту для ссылки Fragment относится к подключению профиля.</p>
      <h3>Если деньги с карты не списались</h3>
      <p>После сообщения «To‘lov muddati tugadi» не переводите деньги через просроченную страницу или по сохранённому QR-коду. Оформите новый заказ.</p>
      <p>Вернитесь в «Katalog» и проверьте, доступен ли выбранный подарок. Заново укажите срок аренды. Сравните новую сумму «Jami» и комиссию за способ оплаты с предыдущим расчётом.</p>
      <h3>Если деньги с карты уже списались</h3>
      <p>Не оплачивайте заказ повторно. Сначала найдите подробности операции в платёжном приложении. Проверьте сообщения от бота и статус аренды в разделе «Gift ijara» → «Ijaralarim» (Мои аренды).</p>
      <p>Если платёж прошёл, а статус аренды остаётся непонятным, обратитесь в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Укажите номер заказа и приложите подтверждение оплаты.</p>
      <h2 id="payme-cheki-click-hisoboti-va">Где найти чек Payme, отчёт Click и номер заказа аренды?</h2>
      <p>Сохраните платёжный документ и номер заказа StarsPaymee по отдельности. По чеку можно проверить сумму списания с карты. Номер заказа поможет службе поддержки найти нужную аренду.</p>
      <CompareTable
        headers={["Какие данные нужны", "Где искать"]}
        rows={[
          ["Чек Payme", "В мониторинге платежей Payme"],
          ["Отчёт Click", "В мобильном приложении или личном кабинете"],
          ["Номер заказа StarsPaymee", "Проверьте данные заказа в Mini App"],
          ["Активная аренда и оставшееся время", "В разделе «Gift ijara» → «Ijaralarim»"],
          ["Предыдущие аренды", "В разделе «Gift ijara» → «Tarix» (История)"],
        ]}
      />
      <h3>Как сохранить чек Payme</h3>
      <p>Откройте мониторинг платежей. Если в списке несколько похожих операций, сверьте время и сумму, чтобы найти нужный чек.</p>
      <ul>
        <li><b>На Android</b> чек можно сохранить в памяти телефона или на Google Диске.</li>
        <li><b>На iPhone</b> чек можно сохранить на самом телефоне.</li>
      </ul>
      <p>Эти возможности описаны в <a href={"https://help.payme.uz/cheki/"} target="_blank" rel="noopener noreferrer">справке Payme о чеках</a>.</p>
      <h3>Как найти платёж в Click</h3>
      <p>Если вы платили через Click SuperApp, откройте отчёт о платежах в мобильном приложении. Подробный отчёт также доступен в личном кабинете. Информация об этом приведена в <a href={"https://click.uz/ru/faq"} target="_blank" rel="noopener noreferrer">разделе вопросов и ответов Click</a>.</p>
      <p>Сведения об отчётах Click и чеках Payme проверены 23 декабря 2026 года.</p>
      <h3>Как сохранить номер заказа аренды</h3>
      <p>Как только увидите номер заказа StarsPaymee, скопируйте его или запишите. В какой именно строке он отображается и совпадает ли с отдельным номером аренды, не подтверждено.</p>
      <p>Если вы арендовали несколько подарков, рядом с каждым номером заказа запишите название подарка, срок аренды и уплаченную сумму. Позже по этим данным будет проще найти соответствующий чек.</p>
      <h2 id="tolovdan-keyin-gift-profilga-qachon">Когда подарок появится в профиле после оплаты?</h2>
      <p>После подтверждения платежа сервис сначала оформляет аренду в блокчейне. Затем подарок привязывается к вашему профилю Telegram.</p>
      <ul>
        <li><b>Оформление аренды в блокчейне</b> обычно занимает 30–60 секунд.</li>
        <li><b>Привязка подарка к профилю</b> обычно занимает 10–40 секунд.</li>
      </ul>
      <p>Это обычные сроки обработки заказов в StarsPaymee по данным на 9 декабря 2026 года. Отдельные заказы могут потребовать больше времени.</p>
      <p>Если вы закроете Mini App, начатая операция продолжится. Бот отправит сообщение с результатом. Статус аренды и оставшееся время можно проверить в разделе «Ijaralarim», а сам подарок — в разделе «Подарки» своего профиля Telegram.</p>
      <p>Сообщение «Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi» означает, что оформить аренду по техническим причинам не удалось. Если вы уже заплатили, деньги вернут. Точный срок возврата не подтверждён.</p>
      <p>Если деньги списались, а подарок не появился, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Укажите номер заказа, название подарка, продолжительность аренды и способ оплаты. По возможности приложите чек Payme или отчёт Click. До выяснения статуса заказа не переводите деньги повторно.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/", label: "Оплата по QR-коду | Payme" },
          { href: "https://help.payme.uz/cheki/", label: "Чеки | Payme" },
          { href: "https://help.payme.uz/chavo/oplata/", label: "Оплата | Payme" },
          { href: "https://click.uz/ru/faq", label: "Click SuperApp | Официальный сайт" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Где посмотреть срок и стоимость аренды до списания денег в Payme?", answer: "Откройте раздел «Gift ijara» в Mini App StarsPaymee и сверьте количество дней и стоимость аренды. После выбора Payme в окне подтверждения появится сумма с учётом комиссии." },
  { question: "Через что дешевле оплатить аренду NFT-подарка — Click или Payme?", answer: "Оба способа предусматривают комиссию. Сравните суммы к списанию для одного и того же подарка на одинаковое количество дней и выберите более выгодный вариант." },
  { question: "Можно ли заплатить по QR-коду, если карта HUMO не отображается в Payme?", answer: "Да, оплата по QR-коду в Mini App StarsPaymee предусмотрена для HUMO и UzCard. Откройте код заказа через сканер в банковском приложении и выберите нужную карту." },
  { question: "Почему с карты собираются списать больше, чем указано в строке «Jami»?", answer: "При оплате через Click, Payme, Uzum Bank и Paynet к аренде добавляется комиссия за способ оплаты. Если разница превышает указанную комиссию, перепроверьте количество дней и расчёт стоимости аренды." },
  { question: "При аренде подарка на 3 дня надбавку берут каждый день?", answer: "Расходы на оформление одной трёхдневной аренды в блокчейне учитываются один раз. На три умножается только стоимость суток." },
  { question: "Как отсканировать QR-код, если у меня только один телефон?", answer: "Сохраните изображение QR-кода на телефон. В сканере банковского приложения откройте галерею и выберите код текущего заказа." },
  { question: "Что делать, если деньги списались уже после истечения срока оплаты?", answer: "Не переводите деньги повторно ни по старому QR-коду, ни через новый заказ. Сохраните подтверждение операции и сообщите номер заказа в @StarsPaymeeSupport." },
  { question: "Можно ли сохранить чек Payme на Android и iPhone?", answer: "Да, найдите нужную операцию в мониторинге платежей. На Android чек можно загрузить на телефон или Google Диск, на iPhone — сохранить на телефоне." },
  { question: "Номер операции в Click совпадает с номером заказа аренды?", answer: "Совпадение этих номеров не подтверждено. Сохраните отдельно сведения об операции в Click и номер заказа, выданный StarsPaymee." },
  { question: "Продолжится ли оформление аренды, если закрыть Mini App после оплаты?", answer: "Да, начатая операция продолжится. Бот сообщит о результате, а активную аренду и оставшееся время можно будет посмотреть в «Ijaralarim»." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Before paying with Click or Payme, check the rental period and the “Jami” (Total) amount in the StarsPaymee Mini App’s “Gift ijara” section. Both payment methods carry an extra fee. Review the fee and the final amount your card will be charged before confirming the payment.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#nft-ijara-click-yoki-payme", label: "Where can I check my NFT gift rental period before paying?" },
          { href: "#ijara-oynasidagi-jami-qanday-hisoblanadi", label: "How is the rental total calculated?" },
          { href: "#click-payme-va-qr-orqali", label: "How much extra do Click, Payme and QR payments cost?" },
          { href: "#nft-gift-ijarasini-click-yoki", label: "How to pay for an NFT gift rental with Click or Payme in 7 steps" },
          { href: "#humo-kartasi-bilan-nft-ijarasini", label: "Can I pay for an NFT gift rental with a HUMO card?" },
          { href: "#tolov-muddati-tugadi-chiqsa-nima", label: "What should I do if the payment page expires?" },
          { href: "#payme-cheki-click-hisoboti-va", label: "Where can I find my Payme receipt, Click report and rental order number?" },
          { href: "#tolovdan-keyin-gift-profilga-qachon", label: "How soon will the gift appear on my Telegram profile?" },
        ]}
      />
      <h2 id="nft-ijara-click-yoki-payme">Where can I check my NFT gift rental period before paying?</h2>
      <p>To display a collectible gift on your Telegram profile temporarily, open the “Gift ijara” (Gift rental) section in the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App. Choose a gift from “Katalog” (Catalog) and review its rental terms.</p>
      <p>Check these four details before proceeding to payment.</p>
      <ul>
        <li><b>Gift</b> — Is this the exact collectible you want to display on your profile?</li>
        <li><b>Rental period</b> — Does the number of days cover the time you need?</li>
        <li><b>Daily rate</b> — How much does each day cost in Uzbek soum?</li>
        <li><b>“Jami” (Total)</b> — How much does the entire rental cost, including the one-time surcharge?</li>
      </ul>
      <p>It’s unclear whether Payme displays the number of rental days. Check the duration before leaving the Mini App. Once you’re in the payment app, focus on the selected card and the amount.</p>
      <p>Suppose you want the gift on your profile from Saturday morning until Sunday evening. One rental day lasts 24 hours, so a single day won’t cover your plans. Check whether the catalog offers a two-day rental for that gift.</p>
      <p>For another example of how to plan around an event, see <Link href="/blog/tugilgan-kunga-nft-ijara-muddati">how long to rent an NFT gift for a birthday</Link>.</p>
      <p>The gift returns automatically when the rental ends. You can’t sell a rented gift, transfer it to another person or withdraw it to the TON blockchain. The <Link href="/blog/telegram-nft-sovga-ijarasi">Telegram NFT gift rental guide</Link> explains these restrictions in more detail.</p>
      <h2 id="ijara-oynasidagi-jami-qanday-hisoblanadi">How is the rental total calculated?</h2>
      <p>The daily rate is only part of the calculation. Each gift has a minimum and maximum rental period. Choose a duration within that range and account for the blockchain transaction cost.</p>
      <CompareTable
        headers={["Rental screen label", "Meaning", "How it’s calculated"]}
        rows={[
          ["So‘m/kun", "Daily rental rate in soum", "Multiplied by the number of days"],
          ["Kunlar soni", "Rental duration", "Each day lasts 24 hours"],
          ["Bir martalik ustama", "One-time blockchain surcharge", "Added once per rental"],
          ["Jami", "Total rental cost", "Daily charges plus the surcharge"],
        ]}
      />
      <p><b>Rental total = daily rate × number of days + one-time surcharge.</b></p>
      <h3>A three-day rental example</h3>
      <p>Suppose you choose a gift that’s available for a three-day rental. Let D represent the daily rate and S the one-time surcharge.</p>
      <ul>
        <li>One day costs D + S.</li>
        <li>Two days cost 2 × D + S.</li>
        <li>Three days cost 3 × D + S.</li>
      </ul>
      <p>If the daily rate and surcharge stay the same, increasing your rental from two days to three adds one day’s rent. You pay the surcharge only once.</p>
      <p>This is an illustrative calculation. Use the current prices in soum shown for your chosen gift. Rental prices depend on the TON exchange rate and can change from day to day.</p>
      <p>Some gifts with black backgrounds may have a higher surcharge for short rentals. When comparing two gifts, select the same number of days for each and compare their “Jami” amounts.</p>
      <p>The rental terms and calculation method were checked on December 9, 2026.</p>
      <p>You’ll find more examples for different durations in the guide to <Link href="/blog/nft-ijara-narxi-somda-hisoblash">calculating NFT gift rental prices in soum</Link>.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Browse the gift rental catalog</a></p>
      <InlineCta text={"Browse Telegram gifts"} />
      <h2 id="click-payme-va-qr-orqali">How much extra do Click, Payme and QR payments cost?</h2>
      <p>The StarsPaymee Mini App adds a payment fee when you select Click SuperApp, Payme, Uzum Bank or Paynet. The confirmation screen lists this fee separately.</p>
      <p>The “QR code bilan to‘lash” (Pay by QR code) and “Balansdan to‘lash” (Pay from balance) options carry no payment method fee.</p>
      <CompareTable
        headers={["Payment method", "Extra fee", "What to check before confirming"]}
        rows={[
          ["Click SuperApp", "Yes", "The fee and final amount"],
          ["Payme", "Yes", "The selected card and final amount"],
          ["Uzum Bank", "Yes", "The total including the fee"],
          ["Paynet", "Yes", "The amount payable in the app or at a terminal"],
          ["QR code bilan to‘lash", "No", "QR code expiry and exact payment amount"],
          ["Balansdan to‘lash", "No", "Whether your bot balance covers the rental"],
        ]}
      />
      <p>These terms apply to payments in the StarsPaymee Mini App and were checked on December 9, 2026.</p>
      <p><b>Final payment = rental total shown under “Jami” + payment method fee.</b></p>
      <h3>How much money do you need on your card?</h3>
      <p>In the three-day example above, the rental costs 3 × D + S. If the Payme fee is F, your available card balance needs to cover at least 3 × D + S + F.</p>
      <p>The “Jami” amount already includes the blockchain surcharge. Adding it again would overstate the amount you need.</p>
      <p>To choose between Click and Payme, compare the final amounts for the same gift and rental period. Use the difference in soum displayed at checkout instead of assuming a fixed fee percentage.</p>
      <Notice label={"Important"}>If your card balance covers exactly the amount under “Jami”, you may be short of funds when paying through Click or Payme. Check whether you can pay by QR code or use your bot balance.</Notice>
      <h2 id="nft-gift-ijarasini-click-yoki">How to pay for an NFT gift rental with Click or Payme in 7 steps</h2>
      <p>Start your order inside Telegram. If you use several Telegram accounts on your phone, decide which profile should display the gift before you begin.</p>
      <Steps>
        <Step title={"Open the catalog"}>Launch the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App and go to “Gift ijara” → “Katalog”.</Step>
        <Step title={"Choose your gift"}>Open the collectible you want. Check its minimum and maximum rental periods, then select the number of days.</Step>
        <Step title={"Connect your profile"}>For your first rental, link your Telegram profile through Fragment. When Telegram asks you to “Log in to fragment.com”, approve only the connection you initiated. The single-use link is valid for 1 minute.</Step>
        <Step title={"Check the rental calculation"}>Review the number of days, daily rate, “Bir martalik ustama” and “Jami”. If you changed the duration, check the updated total.</Step>
        <Step title={"Select a payment method"}>Choose Click SuperApp or Payme. Review the payment fee and final amount on the confirmation screen.</Step>
        <Step title={"Pay with your card"}>Select the intended card in your payment app. Confirm the payment only if the amount matches the final total in the Mini App.</Step>
        <Step title={"Save your order details"}>Record your StarsPaymee order number. Save your Payme receipt or locate the transaction details in Click.</Step>
      </Steps>
      <p>The profile connection process and Fragment link validity were checked on December 9, 2026.</p>
      <p>If the final amount is higher than expected, pause before confirming. Check the rental duration first, followed by the one-time surcharge and payment fee.</p>
      <p>For example, you may remember the price for two days while the catalog currently shows three days selected. Switching payment methods won’t correct that difference. Adjust the rental period and review the updated “Jami” amount.</p>
      <h2 id="humo-kartasi-bilan-nft-ijarasini">Can I pay for an NFT gift rental with a HUMO card?</h2>
      <p>If you have a HUMO card, check whether Click, Payme or Uzum Bank lets you select it for this particular rental payment.</p>
      <p><a href={"https://help.payme.uz/chavo/oplata/"} target="_blank" rel="noopener noreferrer">Payme’s payment FAQ</a> says that HUMO payment coverage continues to expand. Availability can vary by transaction, so your card may not appear among the available options.</p>
      <p>The StarsPaymee Mini App’s “QR code bilan to‘lash” option supports UzCard and HUMO cards only. The Mini App doesn’t add a payment method fee for this option.</p>
      <h3>How to use a QR code on the same phone</h3>
      <Steps>
        <Step title={"Choose QR payment"}>After checking the rental period and “Jami” amount, select “QR code bilan to‘lash”.</Step>
        <Step title={"Save the image"}>Download the QR code generated for your current order to your phone.</Step>
        <Step title={"Open your banking app"}>Launch its QR scanner and select “Galereya” (Gallery).</Step>
        <Step title={"Find the correct code"}>Choose the QR image belonging to your current rental order.</Step>
        <Step title={"Verify the amount"}>Check your HUMO or UzCard selection and the payment amount. Pay exactly what the order specifies.</Step>
      </Steps>
      <p>You can complete these steps without displaying the QR code on another phone. If your gallery contains codes from previous orders, make sure you select the latest one for this rental.</p>
      <p><b>Don’t round the amount.</b> The Mini App won’t automatically match a payment if you transfer a different amount from the one specified in your order.</p>
      <p>According to <a href={"https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/"} target="_blank" rel="noopener noreferrer">Payme’s QR payment instructions</a>, entering the amount and tapping the check mark in the upper-right corner creates a receipt. On iOS, you confirm the payment within that receipt. These are Payme’s general QR instructions. The screens you see when opening a rental QR code may differ.</p>
      <p>Payme’s instructions were checked on December 23, 2026.</p>
      <h2 id="tolov-muddati-tugadi-chiqsa-nima">What should I do if the payment page expires?</h2>
      <p>The rental duration, Fragment connection link and payment page each have a separate time limit. Your next step depends on where the expiry message appeared.</p>
      <CompareTable
        headers={["Time limit", "What it applies to"]}
        rows={[
          ["Rental days", "How long the gift stays on your profile"],
          ["Fragment’s 1-minute link", "Connecting your Telegram profile"],
          ["Payment page expiry", "Sending money for the current order"],
        ]}
      />
      <p>Check the order screen for the payment deadline. The 1-minute limit applies specifically to the Fragment connection link.</p>
      <h3>If your card hasn’t been charged</h3>
      <p>When you see “To‘lov muddati tugadi” (Payment expired), avoid using the expired page or its saved QR code. Create a new order if the QR code has expired.</p>
      <p>Return to “Katalog” and check whether the gift is still available. Select your preferred rental period again. Compare the new “Jami” amount and payment fee with your previous quote.</p>
      <h3>If your card has already been charged</h3>
      <p>Don’t pay again. Find the transaction details in your payment app, read the messages from the bot and check the status under “Gift ijara” → “Ijaralarim” (My rentals).</p>
      <p>If the payment went through but the rental status remains unclear, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number and proof of payment.</p>
      <h2 id="payme-cheki-click-hisoboti-va">Where can I find my Payme receipt, Click report and rental order number?</h2>
      <p>Keep your payment record and StarsPaymee order number separately. The receipt lets you verify how much your card was charged. The order number helps support identify the rental you’re asking about.</p>
      <CompareTable
        headers={["Information", "Where to look"]}
        rows={[
          ["Payme receipt", "Payment monitoring in Payme"],
          ["Click transaction report", "The mobile app or your personal account"],
          ["StarsPaymee order number", "Check the order details in the Mini App"],
          ["Active rental and time remaining", "“Gift ijara” → “Ijaralarim”"],
          ["Previous rentals", "“Gift ijara” → “Tarix” (History)"],
        ]}
      />
      <h3>Saving a Payme receipt</h3>
      <p>Open payment monitoring in Payme. If you find several similar transactions, compare their timestamps and amounts to identify the correct receipt.</p>
      <ul>
        <li><b>On Android</b>, you can save the receipt to your phone or Google Drive.</li>
        <li><b>On iPhone</b>, you can save the receipt directly to your phone.</li>
      </ul>
      <p>These options are documented in <a href={"https://help.payme.uz/cheki/"} target="_blank" rel="noopener noreferrer">Payme’s receipt guide</a>.</p>
      <h3>Finding a payment in Click</h3>
      <p>If you paid through Click SuperApp, open the payment report in the mobile app. You can also access a detailed report through your personal account, as explained in <a href={"https://click.uz/ru/faq"} target="_blank" rel="noopener noreferrer">Click’s FAQ</a>.</p>
      <p>The information about Click reports and Payme receipts was checked on December 23, 2026.</p>
      <h3>Recording your rental order number</h3>
      <p>Copy or write down your StarsPaymee order number as soon as you see it. Its exact location on the screen and whether it matches a separate rental number haven’t been confirmed.</p>
      <p>If you rent several gifts, record each gift’s name, rental duration and payment amount alongside its order number. This makes it easier to match each rental with the correct receipt later.</p>
      <h2 id="tolovdan-keyin-gift-profilga-qachon">How soon will the gift appear on my Telegram profile?</h2>
      <p>After payment is confirmed, the rental is recorded on the blockchain. The gift is then linked to your Telegram profile.</p>
      <ul>
        <li><b>Recording the rental on the blockchain</b> usually takes 30–60 seconds.</li>
        <li><b>Linking the gift to your profile</b> usually takes 10–40 seconds.</li>
      </ul>
      <p>These are typical StarsPaymee processing times, checked on December 9, 2026. Some orders may take longer.</p>
      <p>Processing continues even if you close the Mini App. The bot will send you a message with the result. Check “Ijaralarim” for the rental status and remaining time, then look for the gift in the “Sovg‘alar” (Gifts) section of your Telegram profile.</p>
      <p>If you see “Texnik sabab tufayli ijara olinmadi. To‘lov qilgan bo‘lsangiz qaytariladi”, the rental failed for technical reasons. The message says that any payment you made will be refunded. An exact refund timeframe hasn’t been confirmed.</p>
      <p>If your card was charged and the gift hasn’t appeared, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Include your order number, gift name, rental period and payment method. Attach your Payme receipt or Click report if available. Avoid making another payment until the order status is clear.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/", label: "Оплата по QR-коду | Payme" },
          { href: "https://help.payme.uz/cheki/", label: "Чеки | Payme" },
          { href: "https://help.payme.uz/chavo/oplata/", label: "Оплата | Payme" },
          { href: "https://click.uz/ru/faq", label: "Click SuperApp | Официальный сайт" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Where can I see the rental duration and price before Payme charges my card?", answer: "Open “Gift ijara” in the StarsPaymee Mini App to check the selected days and rental total. After choosing Payme, review the amount including the payment fee on the confirmation screen." },
  { question: "Is Click or Payme cheaper for an NFT gift rental?", answer: "Both options carry an extra fee. Compare their checkout totals for the same collectible and rental duration to see which costs less." },
  { question: "Can I pay by QR code if my HUMO card doesn’t appear in Payme?", answer: "Yes. The StarsPaymee QR payment option supports HUMO and UzCard. Open the order’s QR image in your banking app’s scanner and select your card." },
  { question: "Why is the card charge higher than the amount under “Jami”?", answer: "Click, Payme, Uzum Bank and Paynet payments include an additional payment fee. If the difference exceeds the listed fee, check the rental duration and price calculation again." },
  { question: "Will I pay the blockchain surcharge every day on a three-day rental?", answer: "A single three-day rental includes one blockchain surcharge. Only the daily rate is multiplied by three." },
  { question: "How do I scan the QR code without a second phone?", answer: "Save the QR image to your phone, then open your banking app’s QR scanner. Choose “Galereya” and select the image for your current order." },
  { question: "What if my card is charged after the payment deadline?", answer: "Avoid sending another payment through either the expired QR code or a new order. Save the transaction record and contact @StarsPaymeeSupport with your order number." },
  { question: "Can I save a Payme receipt on Android and iPhone?", answer: "Yes. Find the receipt in payment monitoring. Android supports saving to your device or Google Drive, while iPhone users can save it to their device." },
  { question: "Is my Click transaction number the same as my rental order number?", answer: "There’s no confirmation that these numbers match. Keep the Click transaction details and StarsPaymee order number as separate records." },
  { question: "Will my rental still go through if I close the Mini App after paying?", answer: "Yes, processing continues once it has started. The bot will notify you of the result, and “Ijaralarim” shows active rentals and their remaining time." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 292,
  slug: SLUG,
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  keywords: ["nft ijara click","payme gift arenda","humo nft ijara","telegram nft gift ijara to‘lovi","nft sovg‘a ijarasi payme orqali","gift ijara QR orqali to‘lash","nft ijara jami summa","аренда NFT подарков Telegram через Click","оплата аренды подарка через Payme","аренда NFT подарков с карты HUMO","комиссия за аренду подарка Telegram","где найти чек Payme за аренду подарка"],
  howToSteps: [
    { name: "Katalogni oching", text: "@StarsPaymee_bot Mini App’ida «Gift ijara» → «Katalog» bo‘limiga kiring." },
    { name: "Sovg‘ani tanlang", text: "kerakli nusxani oching. Eng qisqa va eng uzoq ijara muddatini ko‘rib, o‘zingizga mos kunlar sonini belgilang." },
    { name: "Profilni ulang", text: "birinchi ijarada Fragment orqali profilingizni ulang. Telegram «Log in to fragment.com» deb so‘raganda, o‘zingiz boshlagan ulanishni tasdiqlang. Bir martalik havola 1 daqiqa amal qiladi." },
    { name: "Ijara hisobini tekshiring", text: "kunlar soni, so‘m/kun, «Bir martalik ustama» va «Jami»ni solishtiring. Muddatni o‘zgartirgan bo‘lsangiz, yangilangan hisobga qarang." },
    { name: "To‘lov usulini tanlang", text: "Click SuperApp yoki Payme’ni belgilang. Tasdiqlash oynasidagi usul haqini va yakuniy summani tekshiring." },
    { name: "Kartadan to‘lang", text: "to‘lov ilovasida kerakli kartani tanlang. Ko‘rsatilgan summa Mini App’dagi yakuniy hisobga mos bo‘lsa, to‘lovni tasdiqlang." },
    { name: "Buyurtma ma’lumotlarini saqlang", text: "StarsPaymee buyurtma raqamini yozib oling. Payme chekini saqlang yoki Click’dagi operatsiya tafsilotlarini topib qo‘ying." },
  ],
  locales: {
    uz: {
      title: "NFT ijara Click yoki Payme orqali qanday to‘lanadi? 7 qadam",
      excerpt: "NFT gift ijarasi muddati va «Jami» summasi StarsPaymee Mini App’ida ko‘rinadi. Click yoki Payme’ni tanlagach, tasdiqlash oynasida qo‘shimcha haq va yakuniy summani tekshiring.",
      metaTitle: "NFT ijara Click yoki Payme orqali qanday to‘lanadi? 7 qadam",
      metaDescription: "NFT gift ijarasi muddati va «Jami» summasi StarsPaymee Mini App’ida ko‘rinadi. Click yoki Payme’ni tanlagach, tasdiqlash oynasida qo‘shimcha haq va yakuniy…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Telegram sovg‘alarini ko‘ring",
      ctaBody: "Katalogdan sovg‘ani tanlang. To‘lashdan oldin narx va oluvchining @username’ini tekshiring.",
      faq: faqUz,
    },
    ru: {
      title: "Как оплатить аренду NFT-подарка в Click или Payme? 7 шагов",
      excerpt: "Срок аренды NFT-подарка и её стоимость указаны в Mini App StarsPaymee. При оплате через Click или Payme проверьте дополнительную комиссию и итоговую сумму списания с карты.",
      metaTitle: "Как оплатить аренду NFT-подарка в Click или Payme? 7 шагов",
      metaDescription: "Срок аренды NFT-подарка и её стоимость указаны в Mini App StarsPaymee. При оплате через Click или Payme проверьте дополнительную комиссию и итоговую сумму…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Посмотрите подарки Telegram",
      ctaBody: "Выберите подарок в каталоге. Перед оплатой проверьте цену и @username получателя.",
      faq: faqRu,
    },
    en: {
      title: "How to Rent an NFT Gift With Click or Payme in 7 Steps",
      excerpt: "Check your NFT gift rental period and total in the StarsPaymee Mini App. Learn how to pay with Click or Payme, review the extra fee and save your payment receipt.",
      metaTitle: "How to Rent an NFT Gift With Click or Payme in 7 Steps",
      metaDescription: "Check your NFT gift rental period and total in the StarsPaymee Mini App. Learn how to pay with Click or Payme, review the extra fee and save your payment…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Browse Telegram gifts",
      ctaBody: "Pick a gift from the catalogue and check the price and recipient’s @username before paying.",
      faq: faqEn,
    },
  },
};
