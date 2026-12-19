import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "codm-garena-yoki-global-versiyani-aniqlash";

/**
 * CODM Garena yoki Global? Call of Duty: Mobile versiyasini tekshirish
 *
 * Avtoblogyoz yasagan maqola (2026-12-11): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O'zbekistonda Call of Duty: Mobile o'ynaydigan o'yinchi CP olishdan oldin akkaunti Garena SG/MY yoki Global versiyasiga tegishli ekanini bilmoqchi va «codm garena yoki global» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-11):
 *   https://www.callofduty.com/redemption
 *   https://content.garena.com/legal/tos/tos_en.html
 *   https://support-codmsmp.garena.com/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>CODM Garena yoki Global ekanini bilish uchun joylashuvingizga emas, akkauntingizga qarang. Starstg.uz orqali ochiladigan GemPay taklifi Garena’ning Singapur va Malayziya (SG/MY) yo‘nalishi uchun. O‘zbekistonda o‘ynashingiz yoki so‘mda to‘lashingiz versiyani ko‘rsatmaydi. Yakuniy tasdiq — botga Player ID kiritganda aynan o‘z nikingiz chiqishi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#codm-garena-yoki-global-cp", label: "CODM Garena yoki Global: CP olishda nega versiya hal qiladi?" },
          { href: "#nega-ozbekistonda-oynayman-degani-versiyani", label: "Nega «O‘zbekistonda o‘ynayman» degani versiyani bildirmaydi?" },
          { href: "#1-belgi-ilova-dokonida-nashriyotchini", label: "1-belgi: ilova do‘konida nashriyotchini qanday ko‘rasiz?" },
          { href: "#2-belgi-akkaunt-hududi-va", label: "2-belgi: akkaunt hududi va Player ID nimani aytadi?" },
          { href: "#nega-garena-yozuvining-ozi-sg", label: "Nega «Garena» yozuvining o‘zi SG/MY mosligini tasdiqlamaydi?" },
          { href: "#3-belgi-botda-mahsulot-va", label: "3-belgi: botda mahsulot va nik qanday tekshiriladi?" },
          { href: "#uch-belgi-bir-jadvalda-natijaga", label: "Uch belgi bir jadvalda: natijaga qarab nima qilasiz?" },
          { href: "#akkauntim-global-bolib-chiqsa-nima", label: "Akkauntim Global bo‘lib chiqsa, nima qilaman?" },
          { href: "#notogri-id-yoki-versiyaga-tolab", label: "Noto‘g‘ri ID yoki versiyaga to‘lab qo‘ysangiz nima bo‘ladi?" },
        ]}
      />
      <h2 id="codm-garena-yoki-global-cp">CODM Garena yoki Global: CP olishda nega versiya hal qiladi?</h2>
      <p>Call of Duty: Mobile’ning ikki alohida versiyasi bor. Birini Garena nashr qiladi (GemPay’dagi taklif SG/MY yo‘nalishi uchun), ikkinchisi Activision’ning Global versiyasi. Ular alohida serverlarda ishlaydi va CP biridan ikkinchisiga o‘tmaydi.</p>
      <p>Shuning uchun CP olishdan oldin «qaysi paket qulay» deb emas, «akkauntim qaysi versiyada» deb so‘rash kerak. GemPay faqat Garena SG/MY akkauntlarini to‘ldiradi. Global akkauntga u yerdan CP yozib bo‘lmaydi.</p>
      <p>Activision’ning <a href={"https://www.callofduty.com/redemption"} target="_blank" rel="noopener noreferrer">kodlar sahifasidagi</a> shart ham shunga ishora qiladi: u yerdagi kodlar faqat Activision Publishing, Inc. Call of Duty: Mobile nashriyotchisi bo‘lgan hududlardagi foydalanuvchilar uchun amal qiladi (tekshirilgan: 2026-12-11).</p>
      <p>Versiyalarda do‘kon, aksiya va narxlar ham farq qilishi mumkin. Bu maqolada GemPay, Player ID va nik tekshiruvi haqidagi har bir gap <b>Garena SG/MY</b> versiyasiga tegishli. Global uchun alohida bo‘lim bor.</p>
      <CompareTable
        headers={["Belgi", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Nashriyotchi", "Garena", "Activision"],
          ["GemPay orqali CP", "Ha, Player ID bo‘yicha", "Yo‘q"],
          ["Activision kodlar sahifasi", "Ishlashi kafolatlanmaydi", "Activision nashriyotchi bo‘lgan hududlarda"],
          ["CP boshqa versiyaga o‘tadimi", "Yo‘q", "Yo‘q"],
        ]}
      />
      <h2 id="nega-ozbekistonda-oynayman-degani-versiyani">Nega «O‘zbekistonda o‘ynayman» degani versiyani bildirmaydi?</h2>
      <p>Ko‘pchilik «O‘zbekistondaman, demak akkauntim Global» deb o‘ylaydi yoki aksincha. Aslida versiyani quyidagilar belgilamaydi:</p>
      <ul>
        <li>turgan joyingiz;</li>
        <li>telefon tili va SIM-karta operatori;</li>
        <li>so‘mda yoki qaysi kartadan to‘layotganingiz;</li>
        <li>telefon qayerdan sotib olingani.</li>
      </ul>
      <p>Versiya ilova va akkaunt bilan birga keladi. Ko‘p uchraydigan chalkash holatlar:</p>
      <ul>
        <li>ilovani do‘stingiz o‘rnatib bergan yoki havola orqali yuklab olgansiz va qaysi versiya ekanini eslamaysiz;</li>
        <li>bir necha yil oldin Google yoki Facebook orqali kirgansiz, keyin telefonni almashtirgansiz;</li>
        <li>telefonda ham, kompyuter emulyatorida ham o‘ynaysiz.</li>
      </ul>
      <p>Garena SG/MY versiyasida Player ID akkauntga bog‘langan. Telefon va kompyuterda bir xil akkaunt (Garena, Facebook yoki Google) bilan kirsangiz, ID ham, CP balansi ham bir xil bo‘ladi. Ya’ni yangi telefon akkaunt versiyasini o‘zgartirmaydi.</p>
      <p>Bunday cheklov boshqa o‘yinlarda ham bor: masalan, <Link href="/blog/pubg-mobile-uc-sotib-olish">PUBG Mobile UC xaridi</Link> va <Link href="/blog/mobile-legends-olmos-sotib-olish">Mobile Legends olmosi</Link> haqidagi maqolalarda ham versiya yoki server sharti bor. Umumiy qoidalar <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida jamlangan.</p>
      <p>Taxmin qilib o‘tirmang: quyidagi uch belgini ketma-ket tekshiring.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="1-belgi-ilova-dokonida-nashriyotchini">1-belgi: ilova do‘konida nashriyotchini qanday ko‘rasiz?</h2>
      <p>Birinchi belgi — telefoningizga aynan qaysi ilova o‘rnatilgani.</p>
      <Steps>
        <Step title={"O‘rnatilgan ilovani toping"}>do‘kon ilovasida (Google Play yoki App Store) o‘rnatilgan ilovalar yoki xaridlar ro‘yxatidan Call of Duty: Mobile’ni oching. Umumiy qidiruvga tayanmang: u boshqa versiyani birinchi chiqarishi mumkin.</Step>
        <Step title={"Ilova nomini o‘qing"}>nomda «Garena» so‘zi bor-yo‘qligiga qarang.</Step>
        <Step title={"Nashriyotchini toping"}>sahifadagi ishlab chiquvchi (developer) nomi: Garena yoki Activision.</Step>
        <Step title={"Natijani yozib qo‘ying"}>keyingi belgilar bilan solishtirish uchun kerak bo‘ladi.</Step>
      </Steps>
      <p>Bu faqat dastlabki ishora. Do‘kondagi nom va yozuvlar mamlakat va do‘konga qarab boshqacha ko‘rinishi mumkin, bu maqolada ular rasmiy manba bilan tasdiqlanmagan. Ilova APK fayldan yoki noma’lum saytdan o‘rnatilgan bo‘lsa, do‘kon sahifasi yordam bermaydi — to‘g‘ridan-to‘g‘ri 3-belgiga o‘ting.</p>
      <h2 id="2-belgi-akkaunt-hududi-va">2-belgi: akkaunt hududi va Player ID nimani aytadi?</h2>
      <p>Ilova bir narsa, uning ichidagi akkaunt boshqa narsa. Akkaunt hududini o‘yin ichida ko‘rishning rasmiy yo‘li bu maqolada tasdiqlanmagan, shuning uchun uni amalda Player ID orqali tekshirasiz. Avval ID’ni toping. Garena SG/MY versiyasida tartib shunday:</p>
      <Steps>
        <Step title={"Sozlamalarni oching"}>o‘yinda o‘ng yuqori burchakdagi tishli g‘ildirakni (Settings) bosing.</Step>
        <Step title={"User Settings bo‘limiga o‘ting"}>akkaunt ma’lumotlari shu yerda.</Step>
        <Step title={"Pastga tushing"}>Player ID «Legal and Privacy» yonida turadi.</Step>
        <Step title={"ID’dan nusxa oling"}>qo‘lda qayta yozmang, eslatmaga saqlab qo‘ying.</Step>
      </Steps>
      <p>Qaysi usul bilan kirganingizni ham eslab qo‘ying: Garena akkaunti, Facebook yoki Google. Emulyator yoki boshqa telefonda aynan shu usul bilan kirsangizgina o‘sha akkaunt ochiladi.</p>
      <p>«Garena akkauntini CP bilan birga sotamiz» yoki «akkauntni boshqa versiyaga ko‘chirib beramiz» degan takliflarga ishonmang. <a href={"https://content.garena.com/legal/tos/tos_en.html"} target="_blank" rel="noopener noreferrer">Garena foydalanish shartlariga</a> ko‘ra, akkaunt shaxsiy va boshqa birovga o‘tkazilmaydi. O‘tkazishga urinish akkaunt to‘xtatilishi yoki yopilishiga olib kelishi mumkin (tekshirilgan: 2026-12-11).</p>
      <h2 id="nega-garena-yozuvining-ozi-sg">Nega «Garena» yozuvining o‘zi SG/MY mosligini tasdiqlamaydi?</h2>
      <p>Do‘konda «Garena» yozuvini ko‘rgan bo‘lsangiz, javobning faqat yarmini bilasiz. GemPay taklifi SG/MY yo‘nalishi uchun, «Garena» so‘zi esa buni to‘liq kafolatlamaydi:</p>
      <ul>
        <li>Nomdagi bitta so‘z aynan qaysi yo‘nalish ekanini aytmaydi.</li>
        <li>Do‘kondagi ilova bilan uning ichidagi akkaunt bir-biriga mos kelmasligi mumkin. Masalan, ilova qayta o‘rnatilgan, akkaunt esa eski.</li>
        <li>Ilova boshqa manbadan yuklangan bo‘lsa, nomga ham, belgiga ham ishonib bo‘lmaydi.</li>
      </ul>
      <p>SG/MY yo‘nalishiga qaysi davlatlar kirishini sanab o‘tmaymiz: bu ro‘yxat rasmiy manba bilan tasdiqlanmagan.</p>
      <Notice label={"Muhim"}>Yakuniy tasdiq bitta: botga Player ID kiritganingizda aynan o‘z nikingiz chiqishi kerak. Nik chiqmasa yoki begona nik chiqsa, to‘lov qilinmaydi.</Notice>
      <h2 id="3-belgi-botda-mahsulot-va">3-belgi: botda mahsulot va nik qanday tekshiriladi?</h2>
      <p>Tekshiruv uchun pul to‘lamaysiz: bot nikni to‘lovdan oldin ko‘rsatadi.</p>
      <Steps>
        <Step title={"Sahifani oching"}>Starstg.uz menyusidagi «Call of Duty Mobile CP» havolasi <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">GemPay’ning Call of Duty: Mobile sahifasini</a> ochadi. To‘g‘ridan-to‘g‘ri <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali ham kirsa bo‘ladi.</Step>
        <Step title={"Mahsulot belgisini tekshiring"}>tanlagan mahsulotingiz Garena SG/MY versiyasi uchun ekaniga ishonch hosil qiling.</Step>
        <Step title={"Player ID’ni kiriting"}>faqat ID kiritiladi, server yoki platforma maydoni yo‘q.</Step>
        <Step title={"Nikni harfma-harf solishtiring"}>harflar, belgilar va raqamlar o‘yindagi bilan bir xil bo‘lsin.</Step>
        <Step title={"Paketni tanlang"}>faqat o‘z nikingiz chiqqandan keyin.</Step>
        <Step title={"So‘mda to‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan. Payme, Paynet va Visa/Mastercard bu yerda qabul qilinmaydi.</Step>
        <Step title={"Balansni tekshiring"}>CP odatda taxminan 3 daqiqada tushadi. Balans yangilanmasa, o‘yindan chiqib, qayta kiring.</Step>
      </Steps>
      <p>Butun jarayonda parol, SMS kod yoki Garena, Google, Facebook kirish ma’lumoti so‘ralmaydi. Shularni so‘ragan odam bilan muloqotni to‘xtating.</p>
      <p>Paketlar GemPay sahifasidagi zinapoya bo‘yicha: 114, 230, 460, 690, 1 150, 2 300 CP va undan yuqori (2026-12-10 holatiga; ro‘yxatni provayder yangilab turadi, katta pog‘onalarga bonus CP qo‘shilgan). Bonus CP alohida qatorda ko‘rinmaydi, umumiy balansga qo‘shilib tushadi. Ayrim bonuslar faqat aksiya davrida yoki birinchi xaridda beriladi. So‘mdagi narx botda ko‘rsatiladi — to‘lashdan oldin o‘sha yerda tekshiring.</p>
      <p>Xarid tartibi batafsil Starstg.uz’dagi <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">CP sotib olish qo‘llanmasida</Link> va GemPay’dagi <a href={"https://www.gempay.uz/blog/call-of-duty-mobile-cp-sotib-olish"} target="_blank" rel="noopener noreferrer">qadamba-qadam yo‘riqnomada</a> yozilgan.</p>
      <p>Akkauntingiz Garena SG/MY ekani tasdiqlangan bo‘lsa: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a>.</p>
      <h2 id="uch-belgi-bir-jadvalda-natijaga">Uch belgi bir jadvalda: natijaga qarab nima qilasiz?</h2>
      <CompareTable
        headers={["Holat", "Nimani anglatadi", "Keyingi qadam"]}
        rows={[
          ["Do‘konda Garena, botda o‘z nikingiz chiqdi", "Garena SG/MY, akkaunt mos", "Paket tanlab to‘lang"],
          ["Do‘konda Garena, botda nik chiqmadi", "ID xato yoki akkaunt boshqa yo‘nalishda", "ID’dan qayta nusxa oling; yana chiqmasa to‘lamang, yordamdan so‘rang"],
          ["Botda begona nik chiqdi", "ID’da xato bor", "To‘lamang, ID’ni Settings’dan qayta oling"],
          ["Do‘konda Activision", "Ehtimol Global", "GemPay mos emas — keyingi bo‘limni o‘qing"],
          ["Ilova noma’lum manbadan o‘rnatilgan", "Do‘kon belgisiga ishonib bo‘lmaydi", "Faqat bot natijasiga tayaning"],
          ["Do‘st uchun xarid", "Uning versiyasi sizniki bilan bir xil bo‘lmasligi mumkin", "Uning Player ID’sini oling, chiqqan nikni u bilan tasdiqlang"],
        ]}
      />
      <p>Savol bo‘lsa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</p>
      <p><b>Shartli misol.</b> O‘yinchi do‘konda Garena yozuvini ko‘rdi va botga ID kiritdi, lekin begona nik chiqdi. Ma’lum bo‘lishicha, u ID’ni qo‘lda yozgan va bitta raqamni tushirib qoldirgan. Settings’dan nusxa olib qayta kiritganda o‘z niki chiqdi. Agar u begona nikka e’tibor bermay to‘laganida, CP o‘sha begona akkauntga tushgan bo‘lardi.</p>
      <h2 id="akkauntim-global-bolib-chiqsa-nima">Akkauntim Global bo‘lib chiqsa, nima qilaman?</h2>
      <p>Bunday holda GemPay’dan CP olib bo‘lmaydi: Global (Activision) akkauntga u yerdan CP yozilmaydi.</p>
      <ul>
        <li><b>O‘yin ichidagi xarid.</b> Global akkaunt uchun rasmiy yo‘l — o‘yinning o‘z do‘koni. Narx va to‘lov usullarini o‘yinning o‘zidan ko‘ring, bu maqolada ular tasdiqlanmagan.</li>
        <li><b>Activision kodlari.</b> Redemption sahifasidagi kodlar Activision nashriyotchi bo‘lgan hududlar uchun. Kod olishdan oldin uning shartlarini o‘qing.</li>
        <li><b>«Ko‘chirib beramiz» takliflari.</b> CP versiyalar orasida o‘tmaydi, Garena akkauntini esa boshqa birovga o‘tkazib bo‘lmaydi. Bunday xizmatni va’da qilganlarga ishonmang.</li>
        <li><b>Telegram Stars evaziga CP.</b> Stars’ni CP’ga almashtirish imkoni tasdiqlanmagan, bunday va’dalardan ehtiyot bo‘ling.</li>
      </ul>
      <p>Global ilovada o‘ynab, Garena ID’ga to‘ldirish haqidagi savollarga GemPay’ning <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">Call of Duty: Mobile sahifasida</a> javob bor.</p>
      <p>Garena akkaunti bo‘yicha tushunarsiz holat bo‘lsa, Garena CODM’ning <a href={"https://support-codmsmp.garena.com/"} target="_blank" rel="noopener noreferrer">yordam platformasida</a> murojaat yuborib, uning holatini kuzatish mumkin (tekshirilgan: 2026-12-11). Garena versiyasining sayti: <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a>.</p>
      <h2 id="notogri-id-yoki-versiyaga-tolab">Noto‘g‘ri ID yoki versiyaga to‘lab qo‘ysangiz nima bo‘ladi?</h2>
      <ul>
        <li>Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi.</li>
        <li>Hisobga tushgan CP qaytarilmaydi. Boshqa odamning mavjud ID’si kiritilgan bo‘lsa, CP o‘sha akkauntga tushadi va qaytarib olinmaydi.</li>
        <li>Qayta to‘lamang. Buyurtma raqamini ko‘rsatib, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</li>
      </ul>
      <p>Garena SG/MY’da CP’ning muddati yo‘q, u keyingi mavsumga o‘tadi. Battle Pass avtomatik ochilmaydi: uni o‘yin do‘konida shu CP bilan o‘zingiz olasiz.</p>
      <p>Uch belgi ham Garena SG/MY’ni ko‘rsatsa, botda <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a> mumkin. GemPay va StarsPaymee — mustaqil xizmatlar, Garena yoki Activision bilan bog‘liq emas.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://www.callofduty.com/redemption", label: "REDEMPTION CENTER - Call of Duty Mobile" },
          { href: "https://content.garena.com/legal/tos/tos_en.html", label: "TERMS OF SERVICE" },
          { href: "https://support-codmsmp.garena.com/", label: "Garena Call of Duty Mobile Support" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "O‘zbekistonda o‘ynayman. Akkauntim GemPay’dagi SG/MY paketiga mosligini qayerdan bilaman?", answer: "Turgan joyingiz bunga javob bermaydi. O‘yindagi Player ID’ni @Gempayuz_bot’ga kiriting: aynan o‘z nikingiz chiqsa, akkaunt mos keladi, chiqmasa — to‘lamang." },
  { question: "Telefonim O‘zbekistonda sotib olingan bo‘lsa, CODM avtomatik Global bo‘ladimi?", answer: "Yo‘q. Telefon, SIM-karta yoki til versiyani belgilamaydi — o‘rnatilgan ilova va akkauntning o‘zi muhim." },
  { question: "Ilova nomida «Garena» bor — demak bemalol CP olsam bo‘ladimi?", answer: "Hali shoshilmang. Bu yozuv SG/MY yo‘nalishini to‘liq kafolatlamaydi, shuning uchun to‘lovdan oldin botdagi nik tekshiruvidan o‘ting." },
  { question: "Botda Player ID kiritsam, nik chiqmayapti. Nima qilay?", answer: "ID’ni Settings → User Settings’dan qayta nusxalab kiriting. Baribir chiqmasa, to‘lamang va @StarsPaymeeSupport’dan so‘rang: akkaunt boshqa versiyada bo‘lishi mumkin." },
  { question: "Global akkauntimga GemPay orqali CP olsa bo‘ladimi?", answer: "Yo‘q, GemPay faqat Garena SG/MY akkauntlariga CP yozadi. Global akkauntda o‘yin ichidagi rasmiy xariddan foydalaning." },
  { question: "Garena va Global o‘rtasida CP yoki akkauntni ko‘chirsa bo‘ladimi?", answer: "CP bir versiyadan ikkinchisiga o‘tmaydi. Garena shartlarida akkauntni boshqa birovga o‘tkazish ham taqiqlangan, urinish akkaunt to‘xtatilishi bilan tugashi mumkin." },
  { question: "Kompyuter emulyatorida o‘ynayman — versiyani qanday tekshiraman?", answer: "Emulyatorda telefondagi akkaunt bilan kirsangiz, Player ID va balans bir xil bo‘ladi. ID’ni o‘yin sozlamalaridan olib, botda nikni solishtiring." },
  { question: "Do‘stimga CP sovg‘a qilmoqchiman, uning versiyasini qanday bilaman?", answer: "Undan Player ID’sini so‘rang va botda chiqqan nikni unga ko‘rsatib tasdiqlating. Parol yoki kod kerak emas, ochiq ID yetarli." },
  { question: "CP olish uchun Garena paroli yoki SMS kod kerakmi?", answer: "Kerak emas, faqat Player ID so‘raladi. Parol, SMS kod yoki Google/Facebook kirish ma’lumotini so‘ragan odamga ishonmang." },
  { question: "Activision kodlari Garena akkauntida ishlaydimi?", answer: "Activision redemption sahifasidagi kodlar Activision nashriyotchi bo‘lgan hududlar uchun, shuning uchun Garena akkauntida ishlashi kafolatlanmaydi. Shartlarni o‘sha sahifada o‘qing." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Чтобы понять, какая у вас версия CODM, Garena или Global, смотрите на аккаунт, а не на то, где вы находитесь. Предложение GemPay, которое открывается через Starstg.uz, работает только для направления Garena «Сингапур и Малайзия» (SG/MY). Версию не определяет ни игра из Узбекистана, ни оплата в сумах. Окончательно подтверждает совместимость одно: после ввода Player ID бот показывает именно ваш ник.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#codm-garena-yoki-global-cp", label: "CODM Garena или Global: почему для покупки CP важна версия?" },
          { href: "#nega-ozbekistonda-oynayman-degani-versiyani", label: "Почему «я играю в Узбекистане» ещё ничего не говорит о версии?" },
          { href: "#1-belgi-ilova-dokonida-nashriyotchini", label: "Признак 1: как посмотреть издателя в магазине приложений?" },
          { href: "#2-belgi-akkaunt-hududi-va", label: "Признак 2: что скажут регион аккаунта и Player ID?" },
          { href: "#nega-garena-yozuvining-ozi-sg", label: "Почему одна надпись «Garena» не подтверждает совместимость с SG/MY?" },
          { href: "#3-belgi-botda-mahsulot-va", label: "Признак 3: как проверить товар и ник в боте?" },
          { href: "#uch-belgi-bir-jadvalda-natijaga", label: "Три признака в одной таблице: что делать по результату?" },
          { href: "#akkauntim-global-bolib-chiqsa-nima", label: "Аккаунт оказался Global — что делать?" },
          { href: "#notogri-id-yoki-versiyaga-tolab", label: "Что будет, если оплатить на неверный ID или не ту версию?" },
        ]}
      />
      <h2 id="codm-garena-yoki-global-cp">CODM Garena или Global: почему для покупки CP важна версия?</h2>
      <p>У Call of Duty: Mobile есть две отдельные версии. Одну издаёт Garena (предложение в GemPay рассчитано на направление SG/MY), другая — глобальная версия от Activision. Они работают на разных серверах, и CP из одной версии в другую не переходят.</p>
      <p>Поэтому перед покупкой CP сначала выясните, в какой версии ваш аккаунт, а уже потом выбирайте пакет. GemPay пополняет только аккаунты Garena SG/MY. На Global-аккаунт оттуда CP не зачислить.</p>
      <p>Это видно и по условию на <a href={"https://www.callofduty.com/redemption"} target="_blank" rel="noopener noreferrer">странице кодов</a> Activision: коды там действуют только для пользователей тех территорий, где Call of Duty: Mobile издаёт Activision Publishing, Inc. (проверено: 2026-12-11).</p>
      <p>Магазин, акции и цены в версиях тоже могут различаться. Всё, что в этой статье сказано о GemPay, Player ID и проверке ника, относится к версии <b>Garena SG/MY</b>. Про Global есть отдельный раздел.</p>
      <CompareTable
        headers={["Признак", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Издатель", "Garena", "Activision"],
          ["CP через GemPay", "Да, по Player ID", "Нет"],
          ["Страница кодов Activision", "Работа не гарантируется", "На территориях, где издатель — Activision"],
          ["Переходят ли CP в другую версию", "Нет", "Нет"],
        ]}
      />
      <h2 id="nega-ozbekistonda-oynayman-degani-versiyani">Почему «я играю в Узбекистане» ещё ничего не говорит о версии?</h2>
      <p>Многие думают: «Я в Узбекистане, значит, аккаунт Global». Другие уверены в обратном. На деле версию не определяет:</p>
      <ul>
        <li>где вы находитесь;</li>
        <li>язык телефона и оператор SIM-карты;</li>
        <li>оплата в сумах и то, с какой карты вы платите;</li>
        <li>страна, где куплен телефон.</li>
      </ul>
      <p>Версия зависит от установленного приложения и аккаунта. Частые случаи, когда легко запутаться:</p>
      <ul>
        <li>приложение поставил друг или вы скачали его по ссылке и не помните, какая это версия;</li>
        <li>несколько лет назад вы вошли через Google или Facebook, а потом сменили телефон;</li>
        <li>вы играете и на телефоне, и в эмуляторе на компьютере.</li>
      </ul>
      <p>В версии Garena SG/MY Player ID привязан к аккаунту. Если на телефоне и на компьютере вы входите в один и тот же аккаунт (Garena, Facebook или Google), ID и баланс CP будут одинаковыми. Значит, новый телефон версию аккаунта не меняет.</p>
      <p>Похожие ограничения есть и в других играх: условие по версии или серверу описано в статьях о <Link href="/blog/pubg-mobile-uc-sotib-olish">покупке UC в PUBG Mobile</Link> и об <Link href="/blog/mobile-legends-olmos-sotib-olish">алмазах Mobile Legends</Link>. Общие правила собраны в статье о <Link href="/blog/oyin-hisobini-toldirish">пополнении игрового счёта</Link>.</p>
      <p>Не стоит гадать: проверьте по очереди три признака ниже.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="1-belgi-ilova-dokonida-nashriyotchini">Признак 1: как посмотреть издателя в магазине приложений?</h2>
      <p>Первым делом узнайте, какое именно приложение стоит у вас на телефоне.</p>
      <Steps>
        <Step title={"Найдите установленное приложение"}>откройте Call of Duty: Mobile в магазине (Google Play или App Store) через список установленных приложений или покупок. Обычному поиску не доверяйте: первой он может показать другую версию.</Step>
        <Step title={"Прочитайте название"}>посмотрите, есть ли в нём слово «Garena».</Step>
        <Step title={"Найдите издателя"}>имя разработчика (developer) на странице приложения: Garena или Activision.</Step>
        <Step title={"Запишите результат"}>он понадобится, чтобы сверить его со следующими признаками.</Step>
      </Steps>
      <p>Это только первая подсказка. Название и подписи в магазине могут выглядеть по-разному в зависимости от страны и магазина, а официальным источником в этой статье они не подтверждены. Если игра установлена из APK-файла или с неизвестного сайта, страница магазина не поможет — сразу переходите к признаку 3.</p>
      <h2 id="2-belgi-akkaunt-hududi-va">Признак 2: что скажут регион аккаунта и Player ID?</h2>
      <p>Приложение — одно, а аккаунт внутри него — другое. Официальный способ посмотреть регион аккаунта в игре в этой статье не подтверждён, поэтому на практике его проверяют по Player ID. Сначала найдите ID. В версии Garena SG/MY это делается так:</p>
      <Steps>
        <Step title={"Откройте настройки"}>нажмите значок шестерёнки (Settings) в правом верхнем углу экрана.</Step>
        <Step title={"Перейдите в User Settings"}>там собраны данные аккаунта.</Step>
        <Step title={"Прокрутите вниз"}>Player ID находится рядом с «Legal and Privacy».</Step>
        <Step title={"Скопируйте ID"}>не перепечатывайте его вручную, сохраните в заметки.</Step>
      </Steps>
      <p>Запомните и способ входа: аккаунт Garena, Facebook или Google. В эмуляторе или на другом телефоне тот же аккаунт откроется, только если войти тем же способом.</p>
      <p>Не верьте предложениям вроде «продадим аккаунт Garena вместе с CP» или «перенесём аккаунт в другую версию». По <a href={"https://content.garena.com/legal/tos/tos_en.html"} target="_blank" rel="noopener noreferrer">условиям использования Garena</a> аккаунт личный, и передавать его другому человеку нельзя. Попытка передачи может закончиться приостановкой или закрытием аккаунта (проверено: 2026-12-11).</p>
      <h2 id="nega-garena-yozuvining-ozi-sg">Почему одна надпись «Garena» не подтверждает совместимость с SG/MY?</h2>
      <p>Если вы увидели в магазине надпись «Garena», это только половина ответа. Предложение GemPay рассчитано на направление SG/MY, а одно слово «Garena» его полностью не гарантирует:</p>
      <ul>
        <li>Одно слово в названии не говорит, о каком направлении речь.</li>
        <li>Приложение из магазина и аккаунт внутри него могут не совпадать. Например, игру переустановили, а аккаунт остался старым.</li>
        <li>Если приложение скачано из другого источника, ни названию, ни значку доверять нельзя.</li>
      </ul>
      <p>Какие страны входят в направление SG/MY, мы не перечисляем: этот список официальным источником не подтверждён.</p>
      <Notice label={"Важно"}>Окончательное подтверждение одно: когда вы вводите Player ID в боте, должен появиться именно ваш ник. Если ник не появился или он чужой — не платите.</Notice>
      <h2 id="3-belgi-botda-mahsulot-va">Признак 3: как проверить товар и ник в боте?</h2>
      <p>За проверку платить не нужно: бот показывает ник ещё до оплаты.</p>
      <Steps>
        <Step title={"Откройте страницу"}>ссылка «Call of Duty Mobile CP» в меню Starstg.uz ведёт на <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">страницу Call of Duty: Mobile в GemPay</a>. Можно сразу перейти в <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Проверьте пометку товара"}>убедитесь, что выбранный товар для версии Garena SG/MY.</Step>
        <Step title={"Введите Player ID"}>нужен только ID, полей для сервера или платформы нет.</Step>
        <Step title={"Сверьте ник по буквам"}>буквы, символы и цифры должны совпадать с ником в игре.</Step>
        <Step title={"Выберите пакет"}>только после того, как появился ваш ник.</Step>
        <Step title={"Оплатите в сумах"}>через UzCard, HUMO, Click, Uzum Bank или с баланса бота GemPay. Payme, Paynet и Visa/Mastercard здесь не принимаются.</Step>
        <Step title={"Проверьте баланс"}>CP обычно приходят примерно за 3 минуты. Если баланс не обновился, выйдите из игры и зайдите снова.</Step>
      </Steps>
      <p>На всех этапах у вас не спросят ни пароль, ни SMS-код, ни данные для входа в Garena, Google или Facebook. Если кто-то просит это, прекратите общение.</p>
      <p>Пакеты идут по лесенке со страницы GemPay: 114, 230, 460, 690, 1 150, 2 300 CP и выше (по состоянию на 2026-12-10; поставщик обновляет список, к крупным ступеням добавлены бонусные CP). Бонусные CP не показываются отдельной строкой, а приходят вместе с основными на общий баланс. Некоторые бонусы действуют только во время акции или при первой покупке. Цена в сумах указана в боте — проверьте её там перед оплатой.</p>
      <p>Подробный порядок покупки описан в <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">инструкции по покупке CP</Link> на Starstg.uz и в <a href={"https://www.gempay.uz/blog/call-of-duty-mobile-cp-sotib-olish"} target="_blank" rel="noopener noreferrer">пошаговом руководстве</a> на GemPay.</p>
      <p>Если вы убедились, что аккаунт Garena SG/MY: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">посмотреть пакеты и цены CP в CODM</a>.</p>
      <h2 id="uch-belgi-bir-jadvalda-natijaga">Три признака в одной таблице: что делать по результату?</h2>
      <CompareTable
        headers={["Ситуация", "Что это значит", "Следующий шаг"]}
        rows={[
          ["В магазине Garena, в боте появился ваш ник", "Garena SG/MY, аккаунт подходит", "Выберите пакет и оплатите"],
          ["В магазине Garena, ник в боте не появился", "Ошибка в ID или аккаунт другого направления", "Скопируйте ID заново; если ник снова не появился — не платите, спросите поддержку"],
          ["В боте появился чужой ник", "Ошибка в ID", "Не платите, заново возьмите ID в Settings"],
          ["В магазине Activision", "Скорее всего, Global", "GemPay не подойдёт — читайте следующий раздел"],
          ["Приложение установлено из неизвестного источника", "Подписям в магазине нельзя доверять", "Опирайтесь только на результат в боте"],
          ["Покупка для друга", "Его версия может отличаться от вашей", "Возьмите его Player ID и подтвердите с ним появившийся ник"],
        ]}
      />
      <p>Если остались вопросы, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p><b>Условный пример.</b> Игрок увидел в магазине надпись Garena и ввёл ID в боте, но появился чужой ник. Оказалось, что он набирал ID вручную и пропустил одну цифру. Когда он скопировал ID из Settings и ввёл заново, появился его ник. Если бы он не заметил чужой ник и оплатил, CP ушли бы на чужой аккаунт.</p>
      <h2 id="akkauntim-global-bolib-chiqsa-nima">Аккаунт оказался Global — что делать?</h2>
      <p>В этом случае купить CP в GemPay не получится: на Global-аккаунт (Activision) оттуда CP не зачисляются.</p>
      <ul>
        <li><b>Покупка в игре.</b> Официальный способ для Global-аккаунта — магазин самой игры. Цены и способы оплаты смотрите в игре, в этой статье они не подтверждены.</li>
        <li><b>Коды Activision.</b> Коды со страницы Redemption действуют на территориях, где издатель — Activision. Прежде чем брать код, прочитайте его условия.</li>
        <li><b>Предложения «перенесём».</b> CP между версиями не переходят, а аккаунт Garena нельзя передать другому человеку. Не верьте тем, кто обещает такую услугу.</li>
        <li><b>CP за Telegram Stars.</b> Возможность обменять Stars на CP не подтверждена — будьте осторожны с такими обещаниями.</li>
      </ul>
      <p>Если вы играете в Global-приложении и хотите пополнить Garena ID, ответы на такие вопросы есть на <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">странице Call of Duty: Mobile</a> в GemPay.</p>
      <p>Если с аккаунтом Garena что-то непонятно, на <a href={"https://support-codmsmp.garena.com/"} target="_blank" rel="noopener noreferrer">платформе поддержки</a> Garena CODM можно отправить обращение и следить за его статусом (проверено: 2026-12-11). Сайт версии Garena: <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a>.</p>
      <h2 id="notogri-id-yoki-versiyaga-tolab">Что будет, если оплатить на неверный ID или не ту версию?</h2>
      <ul>
        <li>Если заказ не выполнен, деньги полностью возвращаются в течение 3 рабочих дней.</li>
        <li>CP, которые уже пришли на счёт, не возвращаются. Если введён существующий ID другого человека, CP уйдут на его аккаунт, и вернуть их нельзя.</li>
        <li>Не платите повторно. Напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</li>
      </ul>
      <p>В Garena SG/MY у CP нет срока действия, они переходят на следующий сезон. Battle Pass не открывается автоматически: его нужно самому купить за эти CP в игровом магазине.</p>
      <p>Если все три признака указывают на Garena SG/MY, в боте можно <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">посмотреть пакеты и цены CP в CODM</a>. GemPay и StarsPaymee — независимые сервисы, не связанные с Garena или Activision.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://www.callofduty.com/redemption", label: "REDEMPTION CENTER - Call of Duty Mobile" },
          { href: "https://content.garena.com/legal/tos/tos_en.html", label: "TERMS OF SERVICE" },
          { href: "https://support-codmsmp.garena.com/", label: "Garena Call of Duty Mobile Support" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Я играю в Узбекистане. Как узнать, подойдёт ли мой аккаунт для пакета SG/MY в GemPay?", answer: "Где вы находитесь, роли не играет. Введите свой игровой Player ID в @Gempayuz_bot: если появится именно ваш ник — аккаунт подходит, если нет — не платите." },
  { question: "Телефон куплен в Узбекистане — значит, CODM автоматически Global?", answer: "Нет. Версию не определяют ни телефон, ни SIM-карта, ни язык: важны установленное приложение и сам аккаунт." },
  { question: "В названии приложения есть «Garena» — можно спокойно покупать CP?", answer: "Не спешите. Эта надпись не гарантирует направление SG/MY, поэтому до оплаты сверьте ник в боте." },
  { question: "Ввожу Player ID в боте, а ник не появляется. Что делать?", answer: "Скопируйте ID заново через Settings → User Settings и введите ещё раз. Если ник так и не появился, не платите и спросите @StarsPaymeeSupport: возможно, аккаунт в другой версии." },
  { question: "Можно ли купить CP через GemPay на Global-аккаунт?", answer: "Нет, GemPay зачисляет CP только на аккаунты Garena SG/MY. Для Global-аккаунта пользуйтесь официальными покупками внутри игры." },
  { question: "Можно ли перенести CP или аккаунт между Garena и Global?", answer: "CP из одной версии в другую не переходят. Условия Garena запрещают и передачу аккаунта другому человеку: за попытку аккаунт могут приостановить." },
  { question: "Я играю в эмуляторе на компьютере — как проверить версию?", answer: "Если вы входите в эмуляторе в тот же аккаунт, что и на телефоне, Player ID и баланс совпадут. Возьмите ID в настройках игры и сверьте ник в боте." },
  { question: "Хочу подарить CP другу. Как узнать его версию?", answer: "Попросите у него Player ID и покажите ему ник, который выдал бот, чтобы он подтвердил. Пароль и коды не нужны, достаточно открытого ID." },
  { question: "Нужен ли для покупки CP пароль от Garena или SMS-код?", answer: "Нет, спрашивают только Player ID. Не доверяйте тем, кто просит пароль, SMS-код или данные для входа в Google или Facebook." },
  { question: "Работают ли коды Activision на аккаунте Garena?", answer: "Коды со страницы Redemption Activision предназначены для территорий, где издатель — Activision, поэтому на аккаунте Garena их работа не гарантирована. Условия читайте на той же странице." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To find out whether your CODM account is Garena or Global, look at the account, not at where you live. The GemPay offer linked from Starstg.uz is for Garena’s Singapore and Malaysia (SG/MY) version. Playing in Uzbekistan or paying in som proves nothing. The final confirmation is seeing your own nickname when you enter your Player ID in the bot.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#codm-garena-yoki-global-cp", label: "CODM Garena or Global: why does the version matter when you buy CP?" },
          { href: "#nega-ozbekistonda-oynayman-degani-versiyani", label: "Why doesn’t playing in Uzbekistan tell you your version?" },
          { href: "#1-belgi-ilova-dokonida-nashriyotchini", label: "Check 1: how do you find the publisher in the app store?" },
          { href: "#2-belgi-akkaunt-hududi-va", label: "Check 2: what do the account region and Player ID tell you?" },
          { href: "#nega-garena-yozuvining-ozi-sg", label: "Why isn’t the “Garena” label enough to confirm SG/MY?" },
          { href: "#3-belgi-botda-mahsulot-va", label: "Check 3: how do you verify the product and nickname in the bot?" },
          { href: "#uch-belgi-bir-jadvalda-natijaga", label: "All three checks in one table: what should you do next?" },
          { href: "#akkauntim-global-bolib-chiqsa-nima", label: "What if your account turns out to be Global?" },
          { href: "#notogri-id-yoki-versiyaga-tolab", label: "What happens if you pay for the wrong ID or version?" },
        ]}
      />
      <h2 id="codm-garena-yoki-global-cp">CODM Garena or Global: why does the version matter when you buy CP?</h2>
      <p>Call of Duty: Mobile comes in two separate versions. One is published by Garena (GemPay’s offer covers the SG/MY side of it), and the other is Activision’s Global version. They run on separate servers, and CP doesn’t carry over from one to the other.</p>
      <p>So before buying CP, the question isn’t “which pack is the best deal?” but “which version is my account on?” GemPay tops up Garena SG/MY accounts only. It can’t add CP to a Global account.</p>
      <p>A condition on Activision’s <a href={"https://www.callofduty.com/redemption"} target="_blank" rel="noopener noreferrer">code redemption page</a> points the same way: codes there are valid only for users in territories where Activision Publishing, Inc. is the publisher of Call of Duty: Mobile (checked: 2026-12-11).</p>
      <p>The in-game store, promotions and prices may differ between versions too. Everything this article says about GemPay, Player ID and the nickname check applies to the <b>Garena SG/MY</b> version. Global has its own section below.</p>
      <CompareTable
        headers={["What to compare", "Garena SG/MY", "Global (Activision)"]}
        rows={[
          ["Publisher", "Garena", "Activision"],
          ["CP through GemPay", "Yes, by Player ID", "No"],
          ["Activision code redemption page", "Not guaranteed to work", "In territories where Activision is the publisher"],
          ["Does CP move to the other version?", "No", "No"],
        ]}
      />
      <h2 id="nega-ozbekistonda-oynayman-degani-versiyani">Why doesn’t playing in Uzbekistan tell you your version?</h2>
      <p>Many players assume “I’m in Uzbekistan, so my account must be Global”, or the exact opposite. In fact, none of these things decides your version:</p>
      <ul>
        <li>where you are;</li>
        <li>your phone’s language or your SIM card operator;</li>
        <li>whether you pay in som, or which card you use;</li>
        <li>where the phone was bought.</li>
      </ul>
      <p>The version comes with the app and the account. These are the situations that usually cause confusion:</p>
      <ul>
        <li>a friend installed the game for you, or you downloaded it from a link and don’t remember which version it was;</li>
        <li>you signed in with Google or Facebook a few years ago and have changed phones since;</li>
        <li>you play both on your phone and in an emulator on your computer.</li>
      </ul>
      <p>In the Garena SG/MY version, the Player ID is tied to the account. If you sign in with the same account (Garena, Facebook or Google) on your phone and your computer, both the ID and the CP balance will be the same. In other words, a new phone doesn’t change your account’s version.</p>
      <p>Other games have similar limits. Our guides to <Link href="/blog/oyin-hisobini-toldirish#pubgm">PUBG Mobile UC and Player ID guide</Link> and <Link href="/blog/oyin-hisobini-toldirish#mlbb_global">the Mobile Legends ID and server guide</Link> also mention version or server requirements. The general rules are collected in our article on <Link href="/blog/oyin-hisobini-toldirish">topping up game accounts</Link>.</p>
      <p>Instead of guessing, go through the three checks below in order.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="1-belgi-ilova-dokonida-nashriyotchini">Check 1: how do you find the publisher in the app store?</h2>
      <p>The first clue is which app is actually installed on your phone.</p>
      <Steps>
        <Step title={"Find the installed app"}>in Google Play or the App Store, open Call of Duty: Mobile from your list of installed apps or purchases. Don’t rely on the general search: it may show a different version first.</Step>
        <Step title={"Read the app name"}>see whether it includes the word “Garena”.</Step>
        <Step title={"Find the publisher"}>look at the developer name on the page: Garena or Activision.</Step>
        <Step title={"Write down the result"}>you’ll need it to compare with the next checks.</Step>
      </Steps>
      <p>Treat this as a first hint only. Names and labels in the store can look different depending on the country and the store, and we haven’t confirmed them with an official source for this article. If the game was installed from an APK file or an unknown site, the store page won’t help, so skip straight to check 3.</p>
      <h2 id="2-belgi-akkaunt-hududi-va">Check 2: what do the account region and Player ID tell you?</h2>
      <p>The app is one thing; the account inside it is another. We haven’t confirmed an official way to see the account region in the game, so in practice you check it through your Player ID. Start by finding the ID. In the Garena SG/MY version, it works like this:</p>
      <Steps>
        <Step title={"Open the settings"}>tap the gear icon (Settings) in the top right corner of the game.</Step>
        <Step title={"Go to User Settings"}>this is where the account details are.</Step>
        <Step title={"Scroll down"}>the Player ID is next to “Legal and Privacy”.</Step>
        <Step title={"Copy the ID"}>don’t retype it by hand; save it in your notes.</Step>
      </Steps>
      <p>Also remember how you signed in: with a Garena account, Facebook or Google. On an emulator or another phone, you’ll get the same account only if you sign in the same way.</p>
      <p>Don’t trust offers like “we sell Garena accounts with CP included” or “we’ll move your account to the other version”. Under the <a href={"https://content.garena.com/legal/tos/tos_en.html"} target="_blank" rel="noopener noreferrer">Garena Terms of Service</a>, an account is for personal use and can’t be transferred to anyone else. Trying to transfer it may get the account suspended or terminated (checked: 2026-12-11).</p>
      <h2 id="nega-garena-yozuvining-ozi-sg">Why isn’t the “Garena” label enough to confirm SG/MY?</h2>
      <p>If you saw “Garena” in the store, you have only half the answer. GemPay’s offer is for SG/MY, and the word “Garena” doesn’t fully guarantee that:</p>
      <ul>
        <li>One word in the name doesn’t say which regional version it is.</li>
        <li>The app in the store and the account inside it may not match. For example, the app was reinstalled, but the account is an old one.</li>
        <li>If the app came from another source, neither its name nor its icon can be trusted.</li>
      </ul>
      <p>We’re not listing the countries covered by SG/MY, because that list hasn’t been confirmed by an official source.</p>
      <Notice label={"Important"}>There is only one final confirmation: when you enter your Player ID in the bot, your own nickname has to appear. If no nickname shows up, or it’s someone else’s, don’t pay.</Notice>
      <h2 id="3-belgi-botda-mahsulot-va">Check 3: how do you verify the product and nickname in the bot?</h2>
      <p>The check costs nothing: the bot shows the nickname before you pay.</p>
      <Steps>
        <Step title={"Open the page"}>the “Call of Duty Mobile CP” link in the Starstg.uz menu opens <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">GemPay’s Call of Duty: Mobile page</a>. You can also go directly to <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Check the product label"}>make sure the product you picked is for the Garena SG/MY version.</Step>
        <Step title={"Enter your Player ID"}>only the ID is needed; there’s no server or platform field.</Step>
        <Step title={"Compare the nickname character by character"}>letters, symbols and numbers should all match what you see in the game.</Step>
        <Step title={"Choose a pack"}>only after your own nickname has appeared.</Step>
        <Step title={"Pay in som"}>with UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Payme, Paynet and Visa/Mastercard aren’t accepted here.</Step>
        <Step title={"Check your balance"}>CP usually arrives in about 3 minutes. If the balance hasn’t updated, exit the game and sign in again.</Step>
      </Steps>
      <p>At no point will you be asked for a password, an SMS code or your Garena, Google or Facebook login details. If someone asks for them, end the conversation.</p>
      <p>The packs listed on GemPay’s page are 114, 230, 460, 690, 1 150, 2 300 CP and up (as of 2026-12-10; the provider updates the list from time to time, and the larger packs include bonus CP). Bonus CP doesn’t appear on a separate line; it’s simply added to your total balance. Some bonuses are available only during a promotion or on your first purchase. The price in som is shown in the bot, so check it there before you pay.</p>
      <p>For the required ID, see our <Link href="/blog/oyin-hisobini-toldirish#codm_sgmy">Call of Duty Mobile top-up guide</Link> on Starstg.uz. For the order process, follow GemPay’s <a href={"https://www.gempay.uz/blog/call-of-duty-mobile-cp-sotib-olish"} target="_blank" rel="noopener noreferrer">step-by-step instructions</a>.</p>
      <p>If you’ve confirmed that your account is Garena SG/MY: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">see CODM CP packs and prices</a>.</p>
      <h2 id="uch-belgi-bir-jadvalda-natijaga">All three checks in one table: what should you do next?</h2>
      <CompareTable
        headers={["Situation", "What it means", "Next step"]}
        rows={[
          ["Garena in the store, your own nickname in the bot", "Garena SG/MY, the account is compatible", "Choose a pack and pay"],
          ["Garena in the store, no nickname in the bot", "Wrong ID, or the account belongs to another region", "Copy the ID again; if there’s still no nickname, don’t pay and ask support"],
          ["Someone else’s nickname in the bot", "There’s a mistake in the ID", "Don’t pay; copy the ID from Settings again"],
          ["Activision in the store", "Probably Global", "GemPay won’t work — read the next section"],
          ["App installed from an unknown source", "The store label can’t be trusted", "Rely only on the bot’s result"],
          ["Buying for a friend", "Their version may differ from yours", "Get their Player ID and confirm the nickname with them"],
        ]}
      />
      <p>If you have any questions, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p><b>A hypothetical example.</b> A player saw Garena in the store and entered an ID in the bot, but a stranger’s nickname came up. It turned out the ID had been typed by hand with one digit missing. After copying it from Settings and entering it again, the player saw the right nickname. Had they ignored the stranger’s nickname and paid, the CP would have gone to that stranger’s account.</p>
      <h2 id="akkauntim-global-bolib-chiqsa-nima">What if your account turns out to be Global?</h2>
      <p>In that case you can’t buy CP from GemPay: it doesn’t add CP to Global (Activision) accounts.</p>
      <ul>
        <li><b>In-game purchase.</b> For a Global account, the official route is the game’s own store. Check prices and payment methods in the game itself; we haven’t confirmed them for this article.</li>
        <li><b>Activision codes.</b> Codes on the redemption page are for territories where Activision is the publisher. Read the terms before you get a code.</li>
        <li><b>“We’ll transfer it for you” offers.</b> CP doesn’t move between versions, and a Garena account can’t be transferred to another person. Don’t trust anyone who promises this service.</li>
        <li><b>CP in exchange for Telegram Stars.</b> There’s no confirmed way to swap Stars for CP, so be wary of such promises.</li>
      </ul>
      <p>If you’re wondering about playing the Global app while topping up a Garena ID, GemPay’s <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">Call of Duty: Mobile page</a> covers it.</p>
      <p>If something is unclear about your Garena account, you can submit a ticket on Garena CODM’s <a href={"https://support-codmsmp.garena.com/"} target="_blank" rel="noopener noreferrer">support platform</a> and track its status (checked: 2026-12-11). The Garena version’s website is <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a>.</p>
      <h2 id="notogri-id-yoki-versiyaga-tolab">What happens if you pay for the wrong ID or version?</h2>
      <ul>
        <li>If the order isn’t completed, you get a full refund within 3 business days.</li>
        <li>CP that has already been credited can’t be refunded. If you entered someone else’s existing ID, the CP goes to that account and can’t be taken back.</li>
        <li>Don’t pay a second time. Message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</li>
      </ul>
      <p>In Garena SG/MY, CP doesn’t expire and carries over to the next season. The Battle Pass doesn’t unlock automatically: you buy it yourself with that CP in the in-game store.</p>
      <p>If all three checks point to Garena SG/MY, you can <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">see CODM CP packs and prices</a> in the bot. GemPay and StarsPaymee are independent services and aren’t affiliated with Garena or Activision.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://www.callofduty.com/redemption", label: "REDEMPTION CENTER - Call of Duty Mobile" },
          { href: "https://content.garena.com/legal/tos/tos_en.html", label: "TERMS OF SERVICE" },
          { href: "https://support-codmsmp.garena.com/", label: "Garena Call of Duty Mobile Support" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I play in Uzbekistan. How do I know if my account works with GemPay’s SG/MY packs?", answer: "Your location won’t answer that. Enter your in-game Player ID in @Gempayuz_bot: if your own nickname appears, the account is compatible. If it doesn’t, don’t pay." },
  { question: "If my phone was bought in Uzbekistan, is my CODM automatically Global?", answer: "No. The phone, SIM card and language don’t determine the version. What matters is the installed app and the account itself." },
  { question: "The app name says “Garena”. Does that mean I can go ahead and buy CP?", answer: "Not just yet. The label doesn’t fully guarantee SG/MY, so go through the bot’s nickname check before paying." },
  { question: "I entered my Player ID in the bot, but no nickname shows up. What should I do?", answer: "Copy the ID again from Settings → User Settings and re-enter it. If there’s still nothing, don’t pay and ask @StarsPaymeeSupport: your account may be on a different version." },
  { question: "Can I buy CP for a Global account through GemPay?", answer: "No, GemPay adds CP only to Garena SG/MY accounts. With a Global account, use the official in-game purchase." },
  { question: "Can I transfer CP or an account between Garena and Global?", answer: "CP doesn’t move from one version to the other. Garena’s terms also forbid transferring an account to someone else, and trying to do so may get it suspended." },
  { question: "I play on a PC emulator. How do I check my CODM version?", answer: "If you sign in to the emulator with the same account as on your phone, the Player ID and balance will be identical. Take the ID from the game settings and compare the nickname in the bot." },
  { question: "I want to gift CP to a friend. How do I find out their version?", answer: "Ask for their Player ID, then have them confirm the nickname that comes up in the bot. Their public ID is enough; no password or code is needed." },
  { question: "Do I need my Garena password or an SMS code to buy CP?", answer: "No, only your Player ID. Don’t trust anyone who asks for a password, an SMS code or your Google or Facebook login." },
  { question: "Do Activision codes work on a Garena account?", answer: "Codes on Activision’s redemption page are meant for territories where Activision is the publisher, so there’s no guarantee they’ll work on a Garena account. Read the terms on that page." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  keywords: ["codm garena yoki global","call of duty versiya tekshirish","garena sg my cp","call of duty mobile garena versiyasi","codm global akkaunt cp","codm player id tekshirish","call of duty mobile cp so‘mda","кодм гарена или глобал","как узнать версию call of duty mobile","codm garena sg my донат","cp call of duty mobile узбекистан"],
  howToSteps: [
    { name: "O‘rnatilgan ilovani toping", text: "do‘kon ilovasida (Google Play yoki App Store) o‘rnatilgan ilovalar yoki xaridlar ro‘yxatidan Call of Duty: Mobile’ni oching. Umumiy qidiruvga tayanmang: u boshqa versiyani birinchi chiqarishi mumkin." },
    { name: "Ilova nomini o‘qing", text: "nomda «Garena» so‘zi bor-yo‘qligiga qarang." },
    { name: "Nashriyotchini toping", text: "sahifadagi ishlab chiquvchi (developer) nomi: Garena yoki Activision." },
    { name: "Natijani yozib qo‘ying", text: "keyingi belgilar bilan solishtirish uchun kerak bo‘ladi." },
  ],
  locales: {
    uz: {
      title: "CODM Garena yoki Global? Call of Duty: Mobile versiyasini tekshirish",
      excerpt: "Akkaunt Garena SG/MY’ga mosligini joylashuv emas, Player ID bo‘yicha botda chiqadigan nik tasdiqlaydi. Maqolada nashriyotchi, hudud va mahsulot belgisini tekshirish hamda Global akkaunt chiqsa nima qilish bor.",
      metaTitle: "CODM Garena yoki Global? Call of Duty",
      metaDescription: "Akkaunt Garena SG/MY’ga mosligini joylashuv emas, Player ID bo‘yicha botda chiqadigan nik tasdiqlaydi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "CODM Garena или Global? Как проверить версию Call of Duty: Mobile",
      excerpt: "Подходит ли аккаунт для Garena SG/MY, определяет не местоположение, а ник, который бот показывает по Player ID. Ниже — как проверить издателя, регион и товар и что делать, если аккаунт Global.",
      metaTitle: "CODM Garena или Global? Как проверить версию Call of Duty",
      metaDescription: "Подходит ли аккаунт для Garena SG/MY, определяет не местоположение, а ник, который бот показывает по Player ID.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "CODM Garena or Global? How to Check Your Call of Duty: Mobile Version",
      excerpt: "Your location won’t tell you whether an account is Garena SG/MY, but the nickname the bot shows for your Player ID will. See how to check the publisher, region and product label, and what to do on Global.",
      metaTitle: "CODM Garena or Global? How to Check Your Call of Duty",
      metaDescription: "Your location won’t tell you whether an account is Garena SG/MY, but the nickname the bot shows for your Player ID will.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
