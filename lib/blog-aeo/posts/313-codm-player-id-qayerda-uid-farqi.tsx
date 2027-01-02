import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "codm-player-id-qayerda-uid-farqi";

/**
 * CODM Player ID: 4 qadam va UID bilan adashmaslik
 *
 * Avtoblogyoz yasagan maqola (2027-01-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Call of Duty: Mobile (Garena SG/MY) o‘yinchisi CP sotib olishdan oldin Settings’dagi Player ID’ni topmoqchi va profil kartasidagi UID hamda nik bilan adashtirmaslikni so‘raydi.
 *
 * FAKTLAR TEKSHIRILGAN (2027-01-02):
 *   https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions
 *   https://support.activision.com/au/en/privacy
 *   https://codm.garena.com/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Player ID o‘yin ichidagi Settings → «User Settings» bo‘limida turadi; profil kartasidagi uzun raqam esa UID va u CP buyurtmasiga kiritilmaydi. Ikkalasi ikki xil vazifani bajaradi: biri akkauntni rasmiy so‘rovlar uchun belgilaydi, ikkinchisi buyurtma maydoniga kiritiladi. Quyida ularni bitta profil misolida ajratamiz, kiritishdan oldingi tekshiruvni ko‘rsatamiz va qaysi holatda to‘lov qilinmasligini aytamiz.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#codm-player-id-qayerda-qaysi", label: "CODM Player ID qayerda: qaysi tugmalar orqali topiladi?" },
          { href: "#gempay-aynan-qaysi-maydonni-soraydi", label: "GemPay aynan qaysi maydonni so‘raydi?" },
          { href: "#codm-uid-va-player-id", label: "CODM UID va Player ID farqi: bitta profil misolida" },
          { href: "#nik-uid-va-player-id", label: "Nik, UID va Player ID: uchta yozuvning vazifasi" },
          { href: "#buyurtmadan-oldin-player-idni-qanday", label: "Buyurtmadan oldin Player ID’ni qanday tekshirish kerak?" },
          { href: "#gempay-faqat-garena-sg-my", label: "GemPay faqat Garena SG/MY versiyasini to‘ldiradi" },
          { href: "#player-id-bilan-cp-xarid", label: "Player ID bilan CP xarid qilish: qadamlar ketma-ketligi" },
          { href: "#player-id-kiritilganda-nik-topilmasa", label: "Player ID kiritilganda nik topilmasa nima qilish kerak?" },
          { href: "#bitta-telefonda-ikki-codm-profili", label: "Bitta telefonda ikki CODM profili bo‘lsa, qaysi Player ID olinadi?" },
          { href: "#player-id-maxfiy-malumotmi-xavfsizlik", label: "Player ID maxfiy ma’lumotmi? Xavfsizlik eslatmalari" },
        ]}
      />
      <h2 id="codm-player-id-qayerda-qaysi">CODM Player ID qayerda: qaysi tugmalar orqali topiladi?</h2>
      <p>Player ID o‘yin ichidagi sozlamalarda turadi, profil kartasida emas. Uni topish uchun to‘rt qadam yetarli:</p>
      <Steps>
        <Step title={"Settings"}>o‘yin bosh ekranining o‘ng yuqori qismidagi tishli g‘ildirakni bosing.</Step>
        <Step title={"User Settings"}>ochilgan sozlamalar ro‘yxatidan «User Settings» tabini tanlang.</Step>
        <Step title={"PlayerID"}>ro‘yxatning pastiga tushing; «Legal and Privacy» yozuvi yonida PlayerID maydoni ko‘rinadi.</Step>
        <Step title={"Nusxalash"}>qog‘oz ikonkasini bosing; faqat ko‘rish kerak bo‘lsa, ko‘z ikonkasi ishlatiladi.</Step>
      </Steps>
      <p>PlayerID maydoni shu tabda: qog‘oz ikonkasi nusxalaydi, ko‘z ikonkasi ko‘rsatadi.</p>
      <p>Sozlamalar ro‘yxatini oxirigacha ko‘zdan kechirib, «User Settings» va «Legal and Privacy» yozuvlarini tekshiring.</p>
      <p>Agar sizning versiyangizda nom boshqacha bo‘lsa, xuddi shu mantiq — Settings ichidagi shaxsiy sozlamalar bo‘limi — bo‘yicha qidiring.</p>
      <h2 id="gempay-aynan-qaysi-maydonni-soraydi">GemPay aynan qaysi maydonni so‘raydi?</h2>
      <p>GemPay’ning Call of Duty: Mobile sahifasida to‘ldiriladigan maydon nomi — «Player ID». Boshqa nomdagi maydon to‘ldirilmaydi: server yoki zona so‘ralmaydi, parol, SMS kod va akkauntga kirish ma’lumoti ham talab qilinmaydi.</p>
      <p>Maydon nimaga o‘xshaydi? Bu sozlamalardan olingan raqamli qator.</p>
      <p>To‘lovdan oldin bot kiritilgan Player ID bo‘yicha nikni ko‘rsatadi. Bu bepul tekshiruv: chiqqan nik o‘yindagi nik bilan solishtiriladi va faqat shundan keyin buyurtma tasdiqlanadi.</p>
      <p>Yetkazish: CP odatda taxminan 3 daqiqada tushadi. Bonus CP paketga biriktirilgan bo‘ladi va umumiy balansga qo‘shilib tushadi — alohida qatorda ko‘rinmaydi; ayrim bonuslar faqat aksiya davrida yoki birinchi xaridda beriladi. CP muddatsiz: keyingi mavsumga o‘tadi. Battle Pass o‘zi ochilmaydi — uni o‘yin do‘konida shu CP bilan olasiz.</p>
      <p>Xarid yo‘li: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a>.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="codm-uid-va-player-id">CODM UID va Player ID farqi: bitta profil misolida</h2>
      <p>Bu ikki raqam ikki xil joyda turadi va ikki xil maqsadda ishlatiladi:</p>
      <CompareTable
        headers={["Savol", "UID", "Player ID"]}
        rows={[
          ["Qayerda turadi", "Ekranning chap yuqori qismidagi profil kartasida, nik ostida", "Settings ichida, «User Settings» tabida"],
          ["Nimaga o‘xshaydi", "Uzun raqam, taxminan 20 xona", "Sozlamalardagi alohida maydon"],
          ["Qanday olinadi", "Nik ustiga bosiladi, «Basic» tabi ochiladi, qog‘oz ikonkasi bosiladi", "Qog‘oz ikonkasi nusxalaydi, ko‘z ikonkasi ko‘rsatadi"],
          ["CP buyurtmasiga kiritiladimi", "Yo‘q", "Ha"],
        ]}
      />
      <p>UID — nik ostida ko‘rinadigan uzun raqam, taxminan 20 xona. Uni nusxalash uchun nik ustiga bosib, «Basic» tabini ochib, qog‘oz ikonkasini bosing.</p>
      <p>Raqamni xona soniga qarab emas, <b>qayerdan olinganiga</b> qarab ajrating: Settings’dan olingan raqam — Player ID, profil kartasidagi raqam — UID.</p>
      <h2 id="nik-uid-va-player-id">Nik, UID va Player ID: uchta yozuvning vazifasi</h2>
      <p>Quyidagi jadvaldagi qiymatlar shartli, ular haqiqiy akkauntga tegishli emas:</p>
      <CompareTable
        headers={["Nima", "Shartli misol", "Qayerdan olinadi", "Nimaga ishlatiladi"]}
        rows={[
          ["Nik", "Player_01", "O‘yinda ism sifatida ko‘rinadi", "Tanishish; takrorlanishi mumkin"],
          ["UID", "0000… ko‘rinishidagi uzun qator", "Chap yuqoridagi nik ustiga bosib, «Basic» tabi", "Rasmiy murojaat va so‘rovlar"],
          ["Player ID", "Settings’dagi alohida maydon", "Settings, so‘ng «User Settings»", "CP buyurtmasi va nik tekshiruvi"],
        ]}
      />
      <p>Uchta yozuv uch xil vazifani bajaradi. Nik o‘zgaradi va boshqa o‘yinchida takrorlanishi mumkin, shu sababli u yakka o‘zi akkauntni aniqlamaydi. UID akkauntga bog‘langan uzun raqam, lekin CP buyurtmasida ishlatilmaydi. Player ID esa aynan shu buyurtma uchun kerak bo‘lgan maydon.</p>
      <p>Shunga o‘xshash chalkashlik boshqa o‘yinlarda ham uchraydi: masalan, Mobile Legends’da User ID va Server ID alohida so‘raladi. Agar shu turdagi qo‘llanma kerak bo‘lsa, <Link href="/blog/mobile-legends-id-qayerda-server-id">Mobile Legends ID qayerda?</Link> maqolasi foydali.</p>
      <h2 id="buyurtmadan-oldin-player-idni-qanday">Buyurtmadan oldin Player ID’ni qanday tekshirish kerak?</h2>
      <Steps>
        <Step title={"Nusxa oling"}>Settings, so‘ng «User Settings» bo‘limiga o‘tib, PlayerID’ni qog‘oz ikonkasi orqali nusxalang.</Step>
        <Step title={"Maydonga qo‘ying"}>nusxani bot maydoniga qo‘ying; qo‘lda qayta yozish xatoga olib keladi.</Step>
        <Step title={"Nikni solishtiring"}>bot ko‘rsatgan nikni o‘yindagi nik bilan taqqoslang.</Step>
        <Step title={"Mos kelmasa"}>to‘lov qilinmaydi, Player ID qaytadan tekshiriladi.</Step>
        <Step title={"Mos kelsa"}>paket tanlanadi va tasdiqlash oynasida summa ko‘rsatiladi.</Step>
      </Steps>
      <p>Bu tartib boshqa o‘yinlarda ham deyarli bir xil: avval akkauntni aniqlovchi maydon, keyin paket, keyin to‘lov. Umumiy mantiq <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida yozilgan.</p>
      <h2 id="gempay-faqat-garena-sg-my">GemPay faqat Garena SG/MY versiyasini to‘ldiradi</h2>
      <p>GemPay faqat Garena SG/MY versiyasini qo‘llab-quvvatlaydi: Global (Activision) akkauntga u yerdan CP yozib bo‘lmaydi. Bu ikki versiya alohida serverlarda yuritiladi; CP biridan ikkinchisiga o‘tmaydi.</p>
      <p>Global (Activision) akkaunt uchun to‘ldirish o‘yin ichidagi xarid orqali amalga oshiriladi. Versiyangiz qaysi ekanini bilmasangiz, avval <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: Garena yoki Global versiyani aniqlash</Link> maqolasini ko‘rib chiqing.</p>
      <p>GemPay — mustaqil xizmat; u Garena yoki Activision’ning hamkori emas. Mexanika va narxlar versiyaga qarab farq qilishi mumkin, shu sababli buyurtmadan oldin qaysi versiya haqida gap ketayotganini aniqlab oling.</p>
      <p>Rasmiy Garena CODM sayti ham mavjud: <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a> — u yerdan o‘yin va akkaunt bo‘yicha umumiy ma’lumot olish mumkin.</p>
      <h2 id="player-id-bilan-cp-xarid">Player ID bilan CP xarid qilish: qadamlar ketma-ketligi</h2>
      <Steps>
        <Step title={"Bo‘limni oching"}>GemPay’ning Call of Duty: Mobile sahifasi yoki <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Paketni tanlang"}>paketlar zinapoyasi 114, 230, 460, 690, 1 150, 2 300 va undan yuqori pog‘onalarni o‘z ichiga oladi; joriy narx botda ko‘rsatiladi (GemPay sahifasi, 2026-12-10).</Step>
        <Step title={"Player ID kiriting"}>Settings’dan olingan raqam qo‘yiladi, UID emas.</Step>
        <Step title={"Nikni tekshiring"}>bot ko‘rsatgan nik o‘yindagi bilan solishtiriladi.</Step>
        <Step title={"To‘lovni tasdiqlang"}>to‘lov so‘mda: UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi. Payme, Paynet va Visa/Mastercard qabul qilinmaydi.</Step>
        <Step title={"CP ni kuting"}>odatda taxminan 3 daqiqada tushadi; balans yangilanmasa, o‘yindan chiqib qayta kiring (GemPay sahifasi, 2026-12-10).</Step>
        <Step title={"Bonusni tekshiring"}>bonus CP paketga biriktirilgan va umumiy balansga qo‘shilib tushadi, alohida qatorda ko‘rinmaydi.</Step>
        <Step title={"Battle Pass kerak bo‘lsa"}>u avtomatik ochilmaydi, o‘yin do‘konida shu CP bilan olinadi.</Step>
      </Steps>
      <p>CP xaridining umumiy qadamlari, to‘lov usullari va yetkazish vaqti haqida batafsil ma’lumot alohida maqolada: <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">Call of Duty: Mobile CP sotib olish</Link>. Paketlar va narxlarni ko‘rish uchun: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a>.</p>
      <h2 id="player-id-kiritilganda-nik-topilmasa">Player ID kiritilganda nik topilmasa nima qilish kerak?</h2>
      <ul>
        <li><b>Manbani tekshiring</b> — maydonga Settings’dagi Player ID tushganmi yoki profil kartasidagi UID aralashib ketmaganmi.</li>
        <li><b>Nusxani tekshiring</b> — raqam qog‘oz ikonkasi orqali nusxalanganmi yoki qo‘lda yozilib, xato ketganmi.</li>
        <li><b>Ortiqcha belgilarni ko‘ring</b> — bosh harf, bo‘sh joy yoki qo‘shimcha belgi qo‘shilib qolmaganiga ishonch hosil qiling.</li>
        <li><b>To‘lov qilmang</b> — Player ID o‘zgarmagan bo‘lsa-yu nik chiqmasa, buyurtma tasdiqlanmaydi.</li>
        <li><b>Yordamga murojaat qiling</b> — buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </ul>
      <p>Versiya masalasi bo‘lsa, alohida qo‘llanma orqali Garena SG/MY yoki Global ekani aniqlanadi: <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: Garena yoki Global versiyani aniqlash</Link>.</p>
      <h2 id="bitta-telefonda-ikki-codm-profili">Bitta telefonda ikki CODM profili bo‘lsa, qaysi Player ID olinadi?</h2>
      <p>Player ID akkauntga bog‘langan: telefon va kompyuterda bir xil akkaunt (Garena, Facebook yoki Google) bilan kirilsa, ID va balans bir xil bo‘ladi. Ikki profil ikki xil Player ID degani — CP kiritilgan ID’ga tushadi.</p>
      <p>Shu sababli to‘lovdan oldin qaysi akkauntga kirilganini va Settings’dagi PlayerID aynan shu profilga tegishli ekanini tekshiring. Bitta telefonda ikki profildan biriga kirib, ikkinchisining ID’sini kiritish — eng ko‘p uchraydigan xatolardan biri: CP boshqa akkauntga tushadi va uni qaytarib bo‘lmaydi.</p>
      <p>Do‘stga CP olib berilganda ham faqat ochiq Player ID kerak: chiqqan nik u bilan solishtiriladi. Akkauntga kirish ma’lumoti so‘ralmaydi va berilmaydi.</p>
      <h2 id="player-id-maxfiy-malumotmi-xavfsizlik">Player ID maxfiy ma’lumotmi? Xavfsizlik eslatmalari</h2>
      <p>Player ID — akkauntga kirish ma’lumoti emas: u bilan akkauntni egallab bo‘lmaydi. Shunga qaramay quyidagi qoidalar buzilmaydi:</p>
      <ul>
        <li>Parol, SMS kod, ikki bosqichli tasdiqlash kodi yoki Google, Facebook va Apple orqali kirish ma’lumoti hech kimga berilmaydi.</li>
        <li>Player ID faqat CP buyurtmasi maydoniga kiritiladi — chat, shaxsiy xabar yoki begona saytga yuborilmaydi.</li>
        <li>To‘lov faqat o‘zingiz ochgan buyurtma sahifasida tugatiladi; boshqa havola orqali to‘lov qilinmaydi.</li>
        <li>Buyurtma bajarilmasa pul 3 ish kuni ichida to‘liq qaytariladi; hisobga tushgan CP qaytarilmaydi.</li>
        <li>Yordam kerak bo‘lsa, buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> ga yozing.</li>
      </ul>
      <p>Buyurtma berish uchun GemPay’ning Call of Duty: Mobile sahifasi yoki <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali paketlarni ko‘ring: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">CODM CP paketlari va narxlarini ko‘rish</a>. To‘lashdan oldin tanlangan paket, kiritilgan Player ID va yakuniy summani tekshiring.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions", label: "Call of Duty: Mobile Promotions" },
          { href: "https://support.activision.com/au/en/privacy", label: "Privacy Portal | Activision Support" },
          { href: "https://codm.garena.com/", label: "Call of Duty: Mobile - Garena" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Profilimdagi uzun raqammi yoki sozlamalardagi Player ID kerakmi?", answer: "Sozlamalardagi Player ID kerak: Settings, so‘ng «User Settings» bo‘limidagi maydon. Profil kartasidagi uzun raqam — UID, u boshqa maqsadlarda ishlatiladi va buyurtmaga kiritilmaydi." },
  { question: "CODM Player ID qayerda turadi?", answer: "O‘yin ichida: o‘ng yuqoridagi tishli g‘ildirak (Settings), undan keyin «User Settings» tabi. PlayerID ro‘yxatning pastida, «Legal and Privacy» yozuvi yonida ko‘rinadi." },
  { question: "UID bilan Player ID bir xil narsami?", answer: "Yo‘q. UID — nik ostida turadigan uzun raqam, Player ID esa sozlamalardagi alohida maydon. Ular turli joyda va turli maqsadda ishlatiladi." },
  { question: "Player ID necha xonali bo‘ladi?", answer: "Raqamni xona soniga qarab emas, olingan joyiga qarab ajrating." },
  { question: "Settings ichida User Settings topilmasa nima qilish kerak?", answer: "Pastdagi «Legal and Privacy» yozuvini qidiring — rasmiy sahifalarning birida shu nom ko‘rsatilgan. Topilmasa, ilovani yangilab, sozlamalar ro‘yxatini oxirigacha ko‘zdan kechiring." },
  { question: "Buyurtmaga UID kiritib yuborsam nima bo‘ladi?", answer: "Bot kiritilgan raqam bo‘yicha nikni ko‘rsata olmasligi mumkin. Bunday holatda to‘lov qilinmaydi va maydon qayta to‘ldiriladi." },
  { question: "Bot ko‘rsatgan nik o‘yindagi nikdan farq qilsa?", answer: "To‘lov qilinmaydi: Player ID qayta tekshiriladi, kerak bo‘lsa boshqa akkaunt yoki boshqa versiya ekani aniqlanadi." },
  { question: "Global akkauntga bu yerdan CP olsa bo‘ladimi?", answer: "Yo‘q, xizmat faqat Garena SG/MY versiyasini to‘ldiradi. Global (Activision) akkaunt uchun rasmiy yo‘l — o‘yin ichidagi xarid." },
  { question: "CP qancha vaqtda tushadi va balans yangilanmasa?", answer: "Odatda taxminan 3 daqiqada tushadi; balans ko‘rinmasa o‘yindan chiqib qayta kiriladi. Buyurtma bajarilmasa pul 3 ish kuni ichida to‘liq qaytariladi." },
  { question: "Do‘stimga CP olib berish uchun uning Player ID’si kerakmi?", answer: "Ha, faqat ochiq Player ID yetarli: chiqqan nik u bilan solishtiriladi. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Player ID находится в игре в разделе Settings → «User Settings»; длинный номер в карточке профиля — это UID, и его в заказ CP не вводят. У этих двух чисел разные задачи: одно помечает аккаунт для официальных обращений, другое попадает в поле заказа. Ниже разводим их на примере одного профиля, показываем проверку перед вводом и объясняем, в каком случае платить не нужно.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#codm-player-id-qayerda-qaysi", label: "Где находится Player ID в CODM: через какие кнопки его найти" },
          { href: "#gempay-aynan-qaysi-maydonni-soraydi", label: "Какое именно поле просит GemPay" },
          { href: "#codm-uid-va-player-id", label: "Разница между UID и Player ID в CODM: на примере одного профиля" },
          { href: "#nik-uid-va-player-id", label: "Ник, UID и Player ID: задача каждой записи" },
          { href: "#buyurtmadan-oldin-player-idni-qanday", label: "Как проверить Player ID перед заказом" },
          { href: "#gempay-faqat-garena-sg-my", label: "GemPay пополняет только версию Garena SG/MY" },
          { href: "#player-id-bilan-cp-xarid", label: "Покупка CP по Player ID: последовательность шагов" },
          { href: "#player-id-kiritilganda-nik-topilmasa", label: "Если по Player ID ник не находится" },
          { href: "#bitta-telefonda-ikki-codm-profili", label: "Два профиля CODM на одном телефоне: какой Player ID брать" },
          { href: "#player-id-maxfiy-malumotmi-xavfsizlik", label: "Player ID — это секретные данные? Напоминания о безопасности" },
        ]}
      />
      <h2 id="codm-player-id-qayerda-qaysi">Где находится Player ID в CODM: через какие кнопки его найти</h2>
      <p>Player ID лежит в настройках игры, а не в карточке профиля. Чтобы его найти, хватит четырёх шагов:</p>
      <Steps>
        <Step title={"Settings"}>нажмите шестерёнку в правом верхнем углу главного экрана.</Step>
        <Step title={"User Settings"}>в открывшемся списке настроек выберите вкладку «User Settings».</Step>
        <Step title={"PlayerID"}>прокрутите список вниз; поле PlayerID появится рядом с надписью «Legal and Privacy».</Step>
        <Step title={"Копирование"}>нажмите иконку с листом бумаги; если нужно просто посмотреть, используйте иконку с глазом.</Step>
      </Steps>
      <p>Поле PlayerID находится именно на этой вкладке: иконка с листом копирует значение, иконка с глазом показывает его на экране.</p>
      <p>Просмотрите список настроек до конца и сверьте надписи «User Settings» и «Legal and Privacy».</p>
      <p>Если в вашей версии название другое, ищите по той же логике — раздел личных настроек внутри Settings.</p>
      <h2 id="gempay-aynan-qaysi-maydonni-soraydi">Какое именно поле просит GemPay</h2>
      <p>На странице Call of Duty: Mobile у GemPay поле для заполнения называется «Player ID». Поле с другим названием не заполняется: сервер или зона не спрашиваются, пароль, SMS-код и данные для входа в аккаунт тоже не требуются.</p>
      <p>Как выглядит это поле? Это цифровая строка, взятая из настроек.</p>
      <p>Перед оплатой бот показывает ник по введённому Player ID. Это бесплатная проверка: показанный ник сверяется с ником в игре, и только после этого заказ подтверждается.</p>
      <p>Доставка: CP обычно приходит примерно за 3 минуты. Бонусные CP привязаны к пакету и падают в общий баланс — отдельной строкой они не отображаются; часть бонусов действует только во время акции или при первой покупке. CP бессрочные: переходят на следующий сезон. Battle Pass сам не открывается — его берут в игровом магазине за эти же CP.</p>
      <p>Путь покупки: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены CP CODM</a>.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="codm-uid-va-player-id">Разница между UID и Player ID в CODM: на примере одного профиля</h2>
      <p>Эти два номера лежат в разных местах и служат разным целям:</p>
      <CompareTable
        headers={["Вопрос", "UID", "Player ID"]}
        rows={[
          ["Где находится", "В карточке профиля в левом верхнем углу, под ником", "Внутри Settings, на вкладке «User Settings»"],
          ["Как выглядит", "Длинное число, примерно 20 знаков", "Отдельное поле в настройках"],
          ["Как получить", "Нажать на ник, открыть вкладку «Basic», нажать иконку с листом", "Иконка с листом копирует, иконка с глазом показывает"],
          ["Вводят ли в заказ CP", "Нет", "Да"],
        ]}
      />
      <p>UID — это длинное число под ником, примерно 20 знаков. Чтобы его скопировать, нажмите на ник, откройте вкладку «Basic» и нажмите иконку с листом бумаги.</p>
      <p>Различайте числа не по количеству знаков, а по тому, <b>откуда они взяты</b>: значение из Settings — это Player ID, значение из карточки профиля — UID.</p>
      <h2 id="nik-uid-va-player-id">Ник, UID и Player ID: задача каждой записи</h2>
      <p>Значения в таблице ниже условные, к реальному аккаунту они не относятся:</p>
      <CompareTable
        headers={["Что", "Условный пример", "Откуда берётся", "Для чего используется"]}
        rows={[
          ["Ник", "Player_01", "Отображается в игре как имя", "Для узнавания; может повторяться"],
          ["UID", "Длинная строка вида 0000…", "Нажать на ник в левом верхнем углу, вкладка «Basic»", "Официальные обращения и запросы"],
          ["Player ID", "Отдельное поле в Settings", "Settings, затем «User Settings»", "Заказ CP и проверка ника"],
        ]}
      />
      <p>Три записи выполняют три разные задачи. Ник меняется и может повторяться у другого игрока, поэтому сам по себе он аккаунт не определяет. UID — длинное число, привязанное к аккаунту, но в заказе CP оно не используется. А Player ID — это как раз то поле, которое нужно для заказа.</p>
      <p>Похожая путаница встречается и в других играх: например, в Mobile Legends отдельно спрашивают User ID и Server ID. Если нужна такая инструкция, пригодится статья <Link href="/blog/mobile-legends-id-qayerda-server-id">Где находится ID в Mobile Legends?</Link>.</p>
      <h2 id="buyurtmadan-oldin-player-idni-qanday">Как проверить Player ID перед заказом</h2>
      <Steps>
        <Step title={"Скопируйте"}>зайдите в Settings, затем в «User Settings» и скопируйте PlayerID иконкой с листом бумаги.</Step>
        <Step title={"Вставьте в поле"}>перенесите скопированное значение в поле бота; ручной набор приводит к ошибкам.</Step>
        <Step title={"Сверьте ник"}>сравните ник, который показал бот, с ником в игре.</Step>
        <Step title={"Если не совпало"}>оплата не производится, Player ID проверяется заново.</Step>
        <Step title={"Если совпало"}>выбирается пакет, и сумма показывается в окне подтверждения.</Step>
      </Steps>
      <p>Порядок в других играх почти такой же: сначала поле, определяющее аккаунт, затем пакет, затем оплата. Общая логика описана в статье <Link href="/blog/oyin-hisobini-toldirish">пополнение игрового аккаунта</Link>.</p>
      <h2 id="gempay-faqat-garena-sg-my">GemPay пополняет только версию Garena SG/MY</h2>
      <p>GemPay поддерживает только версию Garena SG/MY: на аккаунт Global (Activision) CP оттуда не зачислить. Эти две версии работают на отдельных серверах; CP из одной в другую не переходит.</p>
      <p>Для аккаунта Global (Activision) пополнение идёт через покупку внутри игры. Если не знаете, какая у вас версия, сначала посмотрите статью <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: как определить версию Garena или Global</Link>.</p>
      <p>GemPay — независимый сервис; он не является партнёром Garena или Activision. Механика и цены могут отличаться в зависимости от версии, поэтому до заказа определите, о какой версии идёт речь.</p>
      <p>Официальный сайт Garena CODM тоже существует: <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a> — там можно посмотреть общую информацию об игре и аккаунте.</p>
      <h2 id="player-id-bilan-cp-xarid">Покупка CP по Player ID: последовательность шагов</h2>
      <Steps>
        <Step title={"Откройте раздел"}>страница Call of Duty: Mobile у GemPay или <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Выберите пакет"}>лестница пакетов включает 114, 230, 460, 690, 1 150, 2 300 и более высокие ступени; актуальная цена показана в боте (страница GemPay, 2026-12-10).</Step>
        <Step title={"Введите Player ID"}>вставляется число из Settings, а не UID.</Step>
        <Step title={"Проверьте ник"}>ник, показанный ботом, сверяется с ником в игре.</Step>
        <Step title={"Подтвердите оплату"}>оплата в сумах: UzCard, HUMO, Click, Uzum Bank или баланс бота GemPay. Payme, Paynet и Visa/Mastercard не принимаются.</Step>
        <Step title={"Дождитесь CP"}>обычно приходят примерно за 3 минуты; если баланс не обновился, выйдите из игры и зайдите снова (страница GemPay, 2026-12-10).</Step>
        <Step title={"Проверьте бонус"}>бонусные CP привязаны к пакету и падают в общий баланс, отдельной строкой не отображаются.</Step>
        <Step title={"Если нужен Battle Pass"}>он не открывается автоматически, его берут в игровом магазине за эти же CP.</Step>
      </Steps>
      <p>Подробнее об общих шагах покупки CP, способах оплаты и времени доставки — в отдельной статье: <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">Покупка CP в Call of Duty: Mobile</Link>. Посмотреть пакеты и цены: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены CP CODM</a>.</p>
      <h2 id="player-id-kiritilganda-nik-topilmasa">Если по Player ID ник не находится</h2>
      <ul>
        <li><b>Проверьте источник</b> — в поле попал Player ID из Settings или туда случайно ушёл UID из карточки профиля.</li>
        <li><b>Проверьте копию</b> — значение скопировано иконкой с листом или набрано вручную с опечаткой.</li>
        <li><b>Посмотрите на лишние знаки</b> — убедитесь, что не добавились заглавные буквы, пробел или другой символ.</li>
        <li><b>Не платите</b> — если Player ID не изменился, а ник не выходит, заказ не подтверждается.</li>
        <li><b>Обратитесь в поддержку</b> — с номером заказа в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </ul>
      <p>Если дело в версии, её определяют по отдельной инструкции: <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: как определить версию Garena или Global</Link>.</p>
      <h2 id="bitta-telefonda-ikki-codm-profili">Два профиля CODM на одном телефоне: какой Player ID брать</h2>
      <p>Player ID привязан к аккаунту: если заходить с телефона и с компьютера под одним аккаунтом (Garena, Facebook или Google), ID и баланс будут одинаковыми. Два профиля — это два разных Player ID; CP попадут на тот ID, который введён.</p>
      <p>Поэтому перед оплатой проверьте, под каким аккаунтом вы вошли и относится ли PlayerID из Settings именно к этому профилю. Зайти на одном телефоне в один профиль, а ввести ID другого — одна из самых частых ошибок: CP уйдут на чужой аккаунт, и вернуть их нельзя.</p>
      <p>Когда CP берут для друга, тоже нужен только открытый Player ID: показанный ник сверяется с ним. Данные для входа в аккаунт не спрашивают и не передают.</p>
      <h2 id="player-id-maxfiy-malumotmi-xavfsizlik">Player ID — это секретные данные? Напоминания о безопасности</h2>
      <p>Player ID — не данные для входа в аккаунт: захватить аккаунт с ним нельзя. Тем не менее следующие правила не нарушаются:</p>
      <ul>
        <li>Пароль, SMS-код, код двухэтапного подтверждения или данные входа через Google, Facebook и Apple не сообщают никому.</li>
        <li>Player ID вводится только в поле заказа CP — его не отправляют в чат, в личные сообщения или на сторонний сайт.</li>
        <li>Оплата завершается только на странице заказа, которую открыли вы сами; по другой ссылке платить не нужно.</li>
        <li>Если заказ не выполнен, деньги возвращаются полностью в течение 3 рабочих дней; уже зачисленные CP не возвращаются.</li>
        <li>Если нужна помощь, напишите с номером заказа в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </ul>
      <p>Чтобы оформить заказ, посмотрите пакеты на странице Call of Duty: Mobile у GemPay или через <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты и цены CP CODM</a>. Перед оплатой проверьте выбранный пакет, введённый Player ID и итоговую сумму.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions", label: "Call of Duty: Mobile Promotions" },
          { href: "https://support.activision.com/au/en/privacy", label: "Privacy Portal | Activision Support" },
          { href: "https://codm.garena.com/", label: "Call of Duty: Mobile - Garena" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Какой номер нужен — длинный из профиля или Player ID из настроек?", answer: "Нужен Player ID из настроек: Settings, затем поле в разделе «User Settings». Длинное число в карточке профиля — это UID, он служит для других целей и в заказ не вводится." },
  { question: "Где в CODM находится Player ID?", answer: "Внутри игры: шестерёнка в правом верхнем углу (Settings), затем вкладка «User Settings». Поле PlayerID находится внизу списка, рядом с надписью «Legal and Privacy»." },
  { question: "UID и Player ID — это одно и то же?", answer: "Нет. UID — длинное число под ником, а Player ID — отдельное поле в настройках. Они находятся в разных местах и используются по-разному." },
  { question: "Сколько знаков в Player ID?", answer: "Различайте число не по количеству знаков, а по месту, откуда оно взято." },
  { question: "Что делать, если внутри Settings нет «User Settings»?", answer: "Поищите внизу надпись «Legal and Privacy» — на одной из официальных страниц указано именно это название. Если не находится, обновите приложение и просмотрите список настроек до конца." },
  { question: "Что будет, если ввести в заказ UID?", answer: "Бот может не показать ник по введённому номеру. В таком случае оплата не проводится, и поле заполняется заново." },
  { question: "Ник от бота не совпадает с ником в игре — что тогда?", answer: "Оплата не проводится: Player ID проверяется заново, при необходимости уточняется, другой это аккаунт или другая версия игры." },
  { question: "Можно ли взять CP отсюда на аккаунт Global?", answer: "Нет, сервис пополняет только версию Garena SG/MY. Для аккаунта Global (Activision) официальный путь — покупка внутри игры." },
  { question: "За сколько приходят CP и что делать, если баланс не обновился?", answer: "Обычно примерно за 3 минуты; если баланс не виден, выйдите из игры и зайдите снова. Если заказ не выполнен, деньги возвращаются полностью в течение 3 рабочих дней." },
  { question: "Для CP другу нужен его Player ID?", answer: "Да, достаточно открытого Player ID: показанный ник сверяется с ним. Пароль, SMS-код или данные входа в аккаунт не спрашиваются." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Your Player ID is in the in-game Settings → “User Settings”; the long number on your profile card is UID, and it should not be entered in a CP order. They do two different jobs: one identifies your account for official requests, the other goes into the order field. Below we separate them using one profile example, show the check before entering, and explain when payment is not made.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#codm-player-id-qayerda-qaysi", label: "Where is the CODM Player ID and which buttons open it?" },
          { href: "#gempay-aynan-qaysi-maydonni-soraydi", label: "Which field does GemPay actually ask for?" },
          { href: "#codm-uid-va-player-id", label: "CODM UID vs Player ID: one profile example" },
          { href: "#nik-uid-va-player-id", label: "Nickname, UID, and Player ID: what each entry does" },
          { href: "#buyurtmadan-oldin-player-idni-qanday", label: "How should you check Player ID before ordering?" },
          { href: "#gempay-faqat-garena-sg-my", label: "GemPay only tops up the Garena SG/MY version" },
          { href: "#player-id-bilan-cp-xarid", label: "Buying CP with Player ID: step order" },
          { href: "#player-id-kiritilganda-nik-topilmasa", label: "What should you do if the nickname does not appear after entering Player ID?" },
          { href: "#bitta-telefonda-ikki-codm-profili", label: "If one phone has two CODM profiles, which Player ID should you use?" },
          { href: "#player-id-maxfiy-malumotmi-xavfsizlik", label: "Is Player ID private? Security reminders" },
        ]}
      />
      <h2 id="codm-player-id-qayerda-qaysi">Where is the CODM Player ID and which buttons open it?</h2>
      <p>Player ID sits inside the in-game settings, not on your profile card. Four steps are enough to find it:</p>
      <Steps>
        <Step title={"Settings"}>tap the gear icon in the top-right corner of the game’s home screen.</Step>
        <Step title={"User Settings"}>from the settings list that opens, choose the “User Settings” tab.</Step>
        <Step title={"PlayerID"}>scroll to the bottom of the list; the PlayerID field appears next to “Legal and Privacy”.</Step>
        <Step title={"Copy"}>tap the paper icon to copy it; if you only need to view it, use the eye icon.</Step>
      </Steps>
      <p>The PlayerID field is on that tab: the paper icon copies it, the eye icon shows it.</p>
      <p>Look through the settings list to the end and check the “User Settings” and “Legal and Privacy” labels.</p>
      <p>If your version uses a different name, search using the same logic — the personal settings section inside Settings.</p>
      <h2 id="gempay-aynan-qaysi-maydonni-soraydi">Which field does GemPay actually ask for?</h2>
      <p>On GemPay’s Call of Duty: Mobile page, the field to fill in is called “Player ID”. Do not fill in a field with any other name: server or zone is not requested, and neither is your password, SMS code, or account login details.</p>
      <p>What does the field look like? It is the numeric string you copied from Settings.</p>
      <p>Before payment, the bot shows the nickname linked to the Player ID you entered. This check is free: compare the nickname shown with the nickname in the game, and only then confirm the order.</p>
      <p>Delivery: CP usually arrives in about 3 minutes. Bonus CP is attached to the package and lands in your total balance — it does not appear as a separate line; some bonuses are only given during a promotion or on a first purchase. CP does not expire: it carries over to the next season. Battle Pass does not open by itself — you buy it in the in-game store with that CP.</p>
      <p>Purchase path: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">View CODM CP packages and prices</a>.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="codm-uid-va-player-id">CODM UID vs Player ID: one profile example</h2>
      <p>These two numbers live in different places and are used for different purposes:</p>
      <CompareTable
        headers={["Question", "UID", "Player ID"]}
        rows={[
          ["Where it is", "On the profile card in the top-left corner, under the nickname", "Inside Settings, on the “User Settings” tab"],
          ["What it looks like", "A long number, around 20 digits", "A separate field in Settings"],
          ["How to get it", "Tap the nickname, open the “Basic” tab, tap the paper icon", "The paper icon copies it, the eye icon shows it"],
          ["Is it entered in a CP order?", "No", "Yes"],
        ]}
      />
      <p>UID is the long number visible under your nickname, around 20 digits. To copy it, tap the nickname, open the “Basic” tab, and tap the paper icon.</p>
      <p>Do not tell them apart by digit count. Tell them apart by <b>where you got the number</b>: a number from Settings is Player ID, a number from the profile card is UID.</p>
      <h2 id="nik-uid-va-player-id">Nickname, UID, and Player ID: what each entry does</h2>
      <p>The values in the table below are examples; they do not belong to a real account:</p>
      <CompareTable
        headers={["Item", "Example", "Where it comes from", "What it is used for"]}
        rows={[
          ["Nickname", "Player_01", "Shown as your name in the game", "Recognition; can be duplicated"],
          ["UID", "A long string like 0000…", "Tap the nickname in the top-left, then the “Basic” tab", "Official requests and inquiries"],
          ["Player ID", "A separate field in Settings", "Settings, then “User Settings”", "CP order and nickname check"],
        ]}
      />
      <p>The three entries do three different jobs. A nickname changes and can be duplicated by another player, so it does not identify an account on its own. UID is a long number tied to the account, but it is not used in a CP order. Player ID is the field needed for that order.</p>
      <p>A similar mix-up happens in other games: in Mobile Legends, for example, User ID and Server ID are requested separately. If you need that kind of guide, <Link href="/blog/mobile-legends-id-qayerda-server-id">Where is the Mobile Legends ID?</Link> is useful.</p>
      <h2 id="buyurtmadan-oldin-player-idni-qanday">How should you check Player ID before ordering?</h2>
      <Steps>
        <Step title={"Copy it"}>go to Settings, then “User Settings”, and copy PlayerID with the paper icon.</Step>
        <Step title={"Paste it"}>paste the copy into the bot field; retyping it by hand leads to mistakes.</Step>
        <Step title={"Compare the nickname"}>compare the nickname the bot shows with the nickname in the game.</Step>
        <Step title={"If it does not match"}>do not pay; check Player ID again.</Step>
        <Step title={"If it matches"}>choose a package and check the amount on the confirmation screen.</Step>
      </Steps>
      <p>This order is almost the same in other games: first the field that identifies the account, then the package, then payment. The general logic is described in <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <h2 id="gempay-faqat-garena-sg-my">GemPay only tops up the Garena SG/MY version</h2>
      <p>GemPay supports only the Garena SG/MY version: you cannot add CP to a Global (Activision) account there. The two versions run on separate servers; CP does not transfer from one to the other.</p>
      <p>For a Global (Activision) account, top-up happens through in-game purchase. If you do not know which version you have, first read <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: how to tell Garena from Global</Link>.</p>
      <p>GemPay is an independent service; it is not a Garena or Activision partner. Mechanics and prices can differ by version, so before ordering, identify which version you are dealing with.</p>
      <p>An official Garena CODM site also exists: <a href={"https://codm.garena.com/"} target="_blank" rel="noopener noreferrer">codm.garena.com</a> — you can get general information about the game and account there.</p>
      <h2 id="player-id-bilan-cp-xarid">Buying CP with Player ID: step order</h2>
      <Steps>
        <Step title={"Open the section"}>GemPay’s Call of Duty: Mobile page or <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Choose a package"}>the package ladder includes 114, 230, 460, 690, 1 150, 2 300 and higher tiers; the current price is shown in the bot (GemPay page, 2026-12-10).</Step>
        <Step title={"Enter Player ID"}>paste the number from Settings, not UID.</Step>
        <Step title={"Check the nickname"}>compare the nickname shown by the bot with the one in the game.</Step>
        <Step title={"Confirm payment"}>payment is in soums: UzCard, HUMO, Click, Uzum Bank, or GemPay bot balance. Payme, Paynet, and Visa/Mastercard are not accepted.</Step>
        <Step title={"Wait for CP"}>it usually arrives in about 3 minutes; if the balance does not update, exit the game and log in again (GemPay page, 2026-12-10).</Step>
        <Step title={"Check the bonus"}>bonus CP is attached to the package and lands in your total balance; it does not appear as a separate line.</Step>
        <Step title={"If you need Battle Pass"}>it does not open automatically; buy it in the in-game store with that CP.</Step>
      </Steps>
      <p>More on the general CP purchase steps, payment methods, and delivery time is in a separate article: <Link href="/blog/call-of-duty-mobile-cp-sotib-olish">Buying Call of Duty: Mobile CP</Link>. To view packages and prices: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">View CODM CP packages and prices</a>.</p>
      <h2 id="player-id-kiritilganda-nik-topilmasa">What should you do if the nickname does not appear after entering Player ID?</h2>
      <ul>
        <li><b>Check the source</b> — make sure the field contains the Player ID from Settings, not UID mixed in from the profile card.</li>
        <li><b>Check the copy</b> — make sure the number was copied with the paper icon, not typed by hand with a mistake.</li>
        <li><b>Look for extra characters</b> — make sure no capital letter, space, or extra character was added.</li>
        <li><b>Do not pay</b> — if Player ID has not changed and the nickname still does not appear, the order is not confirmed.</li>
        <li><b>Contact support</b> — with the order number at <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</li>
      </ul>
      <p>If the issue is version-related, use a separate guide to identify Garena SG/MY or Global: <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">CODM: how to tell Garena from Global</Link>.</p>
      <h2 id="bitta-telefonda-ikki-codm-profili">If one phone has two CODM profiles, which Player ID should you use?</h2>
      <p>Player ID is tied to the account: if you log in on phone and PC with the same account (Garena, Facebook, or Google), the ID and balance are the same. Two profiles mean two different Player IDs — CP goes to the ID you entered.</p>
      <p>So before paying, check which account you are logged into and that the PlayerID in Settings belongs to that profile. Logging into one of two profiles on one phone and entering the other profile’s ID is one of the most common mistakes: CP lands in the other account and cannot be returned.</p>
      <p>When buying CP for a friend, you also need only their public Player ID: the nickname shown is compared with it. Account login details are not requested and should not be given.</p>
      <h2 id="player-id-maxfiy-malumotmi-xavfsizlik">Is Player ID private? Security reminders</h2>
      <p>Player ID is not account login information: it cannot be used to take over your account. Still, do not break these rules:</p>
      <ul>
        <li>Never give anyone your password, SMS code, two-step verification code, or login details through Google, Facebook, or Apple.</li>
        <li>Enter Player ID only in the CP order field — do not send it to chat, direct messages, or an unknown site.</li>
        <li>Finish payment only on the order page you opened yourself; do not pay through another link.</li>
        <li>If the order is not completed, the money is fully refunded within 3 working days; CP already credited to the account is not refunded.</li>
        <li>If you need help, write to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with the order number.</li>
      </ul>
      <p>To place an order, view packages on GemPay’s Call of Duty: Mobile page or via <a href={"https://t.me/Gempayuz_bot?start=g_codm_sgmy"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>: <a href={"https://www.gempay.uz/oyinlar/call-of-duty-mobile"} target="_blank" rel="noopener noreferrer">View CODM CP packages and prices</a>. Before paying, check the selected package, the Player ID you entered, and the final amount.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions", label: "Call of Duty: Mobile Promotions" },
          { href: "https://support.activision.com/au/en/privacy", label: "Privacy Portal | Activision Support" },
          { href: "https://codm.garena.com/", label: "Call of Duty: Mobile - Garena" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Do I need the long number from my profile or the Player ID from Settings?", answer: "You need the Player ID from Settings: the field inside Settings, then “User Settings”. The long number on the profile card is UID; it is used for other purposes and should not go into the order." },
  { question: "Where is the CODM Player ID?", answer: "Inside the game: tap the gear icon in the top-right corner (Settings), then open the “User Settings” tab. PlayerID is near the bottom of the list, next to “Legal and Privacy”." },
  { question: "Is UID the same as Player ID?", answer: "No. UID is the long number under your nickname, while Player ID is a separate field in Settings. They appear in different places and are used for different purposes." },
  { question: "How many digits is Player ID?", answer: "Do not identify it by digit count. Identify it by where you copied it from." },
  { question: "What should I do if I cannot find User Settings inside Settings?", answer: "Look for the “Legal and Privacy” label at the bottom — one of the official pages uses that name. If you still cannot find it, update the app and scroll through the settings list to the end." },
  { question: "What happens if I enter UID in the order by mistake?", answer: "The bot may not be able to show a nickname for the number you entered. In that case, do not pay; fill in the field again." },
  { question: "What if the nickname shown by the bot differs from the in-game nickname?", answer: "Do not pay: check Player ID again. If needed, confirm whether you are on another account or another game version." },
  { question: "Can I get CP here for a Global account?", answer: "No, the service tops up only the Garena SG/MY version. For a Global (Activision) account, the official route is an in-game purchase." },
  { question: "How long does CP take to arrive, and what if the balance does not update?", answer: "It usually arrives in about 3 minutes; if the balance is not visible, exit the game and log in again. If the order is not completed, the money is fully refunded within 3 working days." },
  { question: "Do I need my friend’s Player ID to buy CP for them?", answer: "Yes, their public Player ID is enough: the nickname shown is compared with it. No password, SMS code, or account login details are requested." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 313,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  keywords: ["codm player id qayerda","cod mobile player id topish","garena player id qayerda","cod mobile uid farqi","call of duty mobile player id","uid va player id farqi","где найти player id в cod mobile","cod mobile uid и player id разница","player id cod mobile garena","codm player id где находится","cod mobile настройки player id","garena codm player id найти"],
  howToSteps: [
    { name: "Settings", text: "o‘yin bosh ekranining o‘ng yuqori qismidagi tishli g‘ildirakni bosing." },
    { name: "User Settings", text: "ochilgan sozlamalar ro‘yxatidan «User Settings» tabini tanlang." },
    { name: "PlayerID", text: "ro‘yxatning pastiga tushing; «Legal and Privacy» yozuvi yonida PlayerID maydoni ko‘rinadi." },
    { name: "Nusxalash", text: "qog‘oz ikonkasini bosing; faqat ko‘rish kerak bo‘lsa, ko‘z ikonkasi ishlatiladi." },
  ],
  locales: {
    uz: {
      title: "CODM Player ID: 4 qadam va UID bilan adashmaslik",
      excerpt: "Player ID o‘yin ichidagi Settings → User Settings bo‘limida; profil kartasidagi uzun raqam esa UID va u buyurtmaga kiritilmaydi. Ikkalasi bitta profil misolida ajratiladi va kiritishdan oldingi tekshiruv ko‘rsatiladi.",
      metaTitle: "CODM Player ID: 4 qadam va UID bilan adashmaslik",
      metaDescription: "Player ID o‘yin ichidagi Settings → User Settings bo‘limida; profil kartasidagi uzun raqam esa UID va u buyurtmaga kiritilmaydi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "CODM Player ID: 4 шага и как не спутать с UID",
      excerpt: "Player ID находится в игре в разделе Settings → «User Settings», а длинный номер в карточке профиля — это UID, его в заказ не вводят. Разбираем оба номера на одном примере профиля и показываем проверку перед вводом.",
      metaTitle: "CODM Player ID: 4 шага и как не спутать с UID",
      metaDescription: "Player ID находится в игре в разделе Settings → «User Settings», а длинный номер в карточке профиля — это UID, его в заказ не вводят.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "CODM Player ID: 4 steps and how it differs from UID",
      excerpt: "Player ID sits in Settings → “User Settings”; the long number on your profile card is UID and it is not entered in a CP order. Here’s how to tell them apart using one profile example and check before entering.",
      metaTitle: "CODM Player ID: 4 steps and how it differs from UID",
      metaDescription: "Player ID sits in Settings → “User Settings”; the long number on your profile card is UID and it is not entered in a CP order.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
