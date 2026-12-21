import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "brawl-pass-plus-farqi";

/**
 * Brawl Pass Plus farqi — mavsum skini uchun Plus shartmi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-21): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Brawl Stars o‘yinchisi «brawl pass plus farqi» deb qidirib, mavsum skinini olish uchun oddiy pass yetarlimi va Plus qanday qo‘shimcha mukofotlar berishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-21):
 *   https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Mavsum skini oddiy Brawl Pass tarkibida bo‘lsa va uni ochishga ulgursangiz, Plus olish shart emas. Brawl Pass Plus farqi sizga kerakli rang, qo‘shimcha mukofotlar va progress bonusiga bog‘liq. Joriy mavsumda aynan qaysi skin va ranglar Plus orqali berilishi hozircha tasdiqlanmagan.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#brawl-pass-plus-farqi-nimada", label: "Brawl Pass Plus farqi nimada?" },
          { href: "#bepul-yol-brawl-pass-va", label: "Bepul yo‘l, Brawl Pass va Brawl Pass Plus taqqoslanishi" },
          { href: "#faqat-mavsum-skini-uchun-qaysi", label: "Faqat mavsum skini uchun qaysi variant yetadi?" },
          { href: "#skinning-asosiy-korinishi-va-boshqa", label: "Skinning asosiy ko‘rinishi va boshqa ranglarini ajratish" },
          { href: "#plusdagi-30-progress-nimani-anglatadi", label: "Plus’dagi 30% progress nimani anglatadi?" },
          { href: "#plus-qanday-qoshimcha-mukofotlar-beradi", label: "Plus qanday qo‘shimcha mukofotlar beradi?" },
          { href: "#brawl-pass-va-plus-narxidagi", label: "Brawl Pass va Plus narxidagi farqni hisoblash" },
          { href: "#kerakli-skinni-ochadigan-variantni-6", label: "Kerakli skinni ochadigan variantni 6 qadamda tanlash" },
        ]}
      />
      <h2 id="brawl-pass-plus-farqi-nimada">Brawl Pass Plus farqi nimada?</h2>
      <p>Oddiy Brawl Pass bilan Plus orasida tanlashda avval o‘zingizga kerakli mukofotni aniqlang. Bitta skinni olish, uning barcha ranglarini yig‘ish va ko‘proq o‘yin resurslariga ega bo‘lish uchun turlicha hisob qilishga to‘g‘ri keladi.</p>
      <p>Plus haqida tasdiqlangan ma’lumotlardan biri Supercell Store taklifiga tegishli. Shu do‘kon orqali olingan Brawl Pass Plus darhol <b>30% progress</b> beradi. Bonus faqat Supercell Store’da amal qiladi (tekshirilgan: 2026-12-21).</p>
      <p>Skin masalasida esa ikkita shartni alohida tekshirish kerak.</p>
      <ul>
        <li><b>Mukofot tarkibi</b> — siz xohlagan skin yoki rang tanlangan passga kiradimi?</li>
        <li><b>Ochilish talabi</b> — uni olish uchun ko‘rsatilgan bosqichga yoki boshqa talabga javob berasizmi?</li>
      </ul>
      <p>Masalan, kerakli mukofot bosqichiga allaqachon yetgan bo‘lsangiz, progress bonusining aynan shu skin uchun foydasi kamroq bo‘ladi. Siz uchun hal qiluvchi ma’lumot skinning qaysi pass tarkibiga kiritilganidir.</p>
      <p>Agar mavsumni endi boshlagan bo‘lsangiz, qolgan vaqtni ham hisobga oling. Narxi ma’qul bo‘lgan passdagi mukofotga ulgurishingizni xariddan oldin baholagan yaxshi.</p>
      <h2 id="bepul-yol-brawl-pass-va">Bepul yo‘l, Brawl Pass va Brawl Pass Plus taqqoslanishi</h2>
      <p>2026-yil 21-dekabr holatiga joriy mavsum nomi, boshlanish va tugash sanalari hamda mukofotlarning to‘liq ro‘yxati tasdiqlanmadi. O‘zbekiston uchun o‘yin ekranidagi narxlar va valyuta haqida ham yetarli ma’lumot yo‘q.</p>
      <p>Quyidagi uch ustunli jadval yordamida o‘z akkauntingizdagi takliflarni solishtirishingiz mumkin. Avval o‘yinda ko‘rsatilgan mavsum nomi va sanalarini qayd eting. Keyin bir mavsumga tegishli mukofotlarni yonma-yon tekshiring.</p>
      <CompareTable
        headers={["Bepul yo‘l", "Brawl Pass", "Brawl Pass Plus"]}
        rows={[
          [<span key="r0c0"><b>Skin</b> — kerakli ko‘rinish mavjudligini tekshiring</span>, <span key="r0c1"><b>Skin</b> — nomi va ko‘rinishini solishtiring</span>, <span key="r0c2"><b>Skin</b> — oddiy passdan farqini aniqlang</span>],
          [<span key="r1c0"><b>Rang</b> — mavjud ranglarni ko‘ring</span>, <span key="r1c1"><b>Rang</b> — qaysilari passga kirishini tekshiring</span>, <span key="r1c2"><b>Rang</b> — faqat Plus’da ko‘rsatilganlarini ajrating</span>],
          [<span key="r2c0"><b>Resurslar</b> — mavjud miqdorlarni yozing</span>, <span key="r2c1"><b>Resurslar</b> — har birining jami miqdorini yozing</span>, <span key="r2c2"><b>Resurslar</b> — oddiy passga nisbatan farqni hisoblang</span>],
          [<span key="r3c0"><b>Narx</b> — qo‘shimcha xarid talabi borligini tekshiring</span>, <span key="r3c1"><b>Narx</b> — ekrandagi summa va valyuta</span>, <span key="r3c2"><b>Narx</b> — ekrandagi summa va valyuta</span>],
          [<span key="r4c0"><b>Ochilish vaqti</b> — mukofot shartini o‘qing</span>, <span key="r4c1"><b>Ochilish vaqti</b> — kerakli bosqichni aniqlang</span>, <span key="r4c2"><b>Ochilish vaqti</b> — bosqich va boshqa talablarni tekshiring</span>],
          [<span key="r5c0"><b>Progress</b> — ekrandagi shartlar</span>, <span key="r5c1"><b>Progress</b> — ekrandagi shartlar</span>, <span key="r5c2"><b>Progress</b> — Supercell Store orqali darhol 30% (tekshirilgan: 2026-12-21)</span>],
        ]}
      />
      <p>Jadvaldagi tekshiruv bandlari joriy mavsumda sanab o‘tilgan barcha mukofotlar mavjudligini bildirmaydi. O‘yinda ko‘rsatilmagan mukofotni hisobga qo‘shmang.</p>
      <p>Agar maqsadingiz bitta skin bo‘lsa, jadvalning skin, rang, narx va ochilish vaqti haqidagi qatorlaridan boshlang. Resurslarni keyinroq solishtirsangiz ham bo‘ladi.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="faqat-mavsum-skini-uchun-qaysi">Faqat mavsum skini uchun qaysi variant yetadi?</h2>
      <p>Eng kam xarajat bilan kerakli skinni olish uchun avval bepul yo‘lni tekshiring. Keyin oddiy pass va Plus tarkibiga qarang. Har bir variantda siz istagan ko‘rinish aynan qanday nomlanganiga e’tibor bering.</p>
      <p>Quyidagi holatlar shartli misollar. Joriy mavsumdagi mukofotlar taqsimoti o‘yinda aniqlanadi.</p>
      <CompareTable
        headers={["O‘yinda ko‘rgan holatingiz", "Eng kam xarajatli mos variant", "Qarordan oldingi tekshiruv"]}
        rows={[
          ["Skin bepul yo‘lda mavjud", "Bepul yo‘l", "Boshqa xarid talab qilinmaydimi?"],
          ["Bir xil skin ikkala pullik passda bor", "Narxi pastroq pass", "Ochilish shartini bajara olasizmi?"],
          ["Kerakli rang faqat Plus’da bor", "Plus", "Aynan shu rang uchun narx farqini to‘lashga rozimisiz?"],
          ["Skin oddiy passda bor, lekin talab tushunarsiz", "Hozircha aniqlanmagan", "Mukofotni olish shartini aniqlashtiring"],
          ["Skin hech qaysi ro‘yxatda ko‘rinmaydi", "Hozircha aniqlanmagan", "Skinning alohida taklifi borligini tekshiring"],
        ]}
      />
      <p>Tasavvur qiling, sizga bir qahramonning yangi ko‘rinishi yoqdi. Oddiy pass va Plus tavsifida aynan shu skin ko‘rsatilgan. Oddiy passning narxi pastroq, talab qilinadigan bosqichga esa yetib bo‘lgansiz.</p>
      <p>Bu vaziyatda oddiy pass maqsadingizga yetadi. Plus’dagi boshqa ranglar yoki resurslar sizni qiziqtirsagina qo‘shimcha xarajatni hisoblashga arziydi.</p>
      <p>Agar o‘sha skin uchun alohida Gems narxi ham ko‘rsatilgan bo‘lsa, <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">skin uchun Gems yoki Brawl Pass tanlash</Link> qo‘llanmasidagi usul bilan ikkala yo‘lni solishtiring.</p>
      <h2 id="skinning-asosiy-korinishi-va-boshqa">Skinning asosiy ko‘rinishi va boshqa ranglarini ajratish</h2>
      <p>Bir qahramonning o‘xshash skinlarini ko‘rganda ularning nomi, rangi va mukofot tavsifini birgalikda tekshiring. Ayniqsa sizga ma’lum bir rang yoqqan bo‘lsa, qahramon nomining o‘zi tanlov uchun yetarli bo‘lmaydi.</p>
      <p>Masalan, shartli ravishda siz ko‘k kiyimli ko‘rinishni xohlaysiz. Oddiy passda shu qahramonning qizil kiyimli ko‘rinishi ko‘rsatilgan. Plus tavsifida esa ko‘k rangni ham ko‘rdingiz.</p>
      <p>Bunday holatda quyidagi ma’lumotlarni aniqlashtiring.</p>
      <ul>
        <li><b>Skin nomi</b> — siz izlayotgan ko‘rinish mukofot tavsifida qanday atalgan?</li>
        <li><b>Rang varianti</b> — kerakli rang qaysi taklifda aniq ko‘rsatilgan?</li>
        <li><b>Olish tartibi</b> — rang avtomatik beriladimi yoki uni tanlash talab qilinadimi?</li>
        <li><b>Qo‘shimcha talab</b> — boshqa mukofotni avval ochish kerakligi yozilganmi?</li>
      </ul>
      <p>Oddiy pass bilan barcha ranglar berilishi ham, ayrim ranglar faqat Plus’ga tegishli ekani ham joriy mavsum uchun tasdiqlanmagan.</p>
      <p>Agar tavsifda Skin Keys yozuvini uchratsangiz, kalit yordamida tanlash mumkin bo‘lgan skinlar ro‘yxatini izlang. Kalitlarning o‘zi siz istagan rangni ochishiga ishonch hosil qilmaguncha ularni kerakli skin bilan teng hisoblamang.</p>
      <h2 id="plusdagi-30-progress-nimani-anglatadi">Plus’dagi 30% progress nimani anglatadi?</h2>
      <p><a href={"https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg"} target="_blank" rel="noopener noreferrer">Supercell Store’dagi Brawl Pass Plus tavsifida</a> quyidagi jumla berilgan.</p>
      <Notice label={"Muhim"}>«Get 30% instant progress. Only on the Store!»</Notice>
      <p>Bu Supercell Store orqali Plus olganda darhol 30% progress berilishini anglatadi (tekshirilgan: 2026-12-21). O‘yin ichidagi boshqa taklif uchun aynan shu bonusni hisobga qo‘shmang.</p>
      <p>Progress bonusi bilan skinni olish huquqini alohida baholang. Bonus tavsifida joriy mavsum skinining nomi, rangi yoki darhol ochilishi haqida ma’lumot berilmagan.</p>
      <h3>Kerakli bosqichgacha qancha qolganini hisoblash</h3>
      <p>Agar o‘yinda hozirgi bosqichingiz va mukofot ochiladigan bosqich ko‘rsatilsa, ular orasidagi farqni hisoblang.</p>
      <p><b>Qolgan bosqichlar = mukofot bosqichi − hozirgi bosqich.</b></p>
      <p>Shartli misolda siz 18-bosqichdasiz, kerakli skin esa 25-bosqichda ochiladi. Unda 25 − 18 = 7 bosqich qoladi. Bu raqamlar hisoblash usulini tushuntirish uchun olingan.</p>
      <p>Supercell Store bonusini aniq nechta bosqichga tenglashtirish mumkinligi tasdiqlanmagan. Shu sababli misoldagi yettita bosqichni Plus avtomatik yopadi deb hisoblab bo‘lmaydi.</p>
      <h3>Mavsum tugashiga oz vaqt qolganida</h3>
      <p>O‘yinda qolgan vaqt ko‘rsatilgan bo‘lsa, uni odatda qancha o‘ynashingiz bilan solishtiring. Oxirgi o‘yin kunlarida qancha bosqichdan o‘tganingizni ham eslang.</p>
      <p>Masalan, hafta davomida faqat dam olish kunlari o‘ynasangiz, hisobga aynan o‘sha kunlarni kiriting. Mavsum tugaguncha o‘ynashga vaqtingiz bo‘lmasa, progress bonusining o‘zi kerakli mukofotga yetishingizni tasdiqlamaydi.</p>
      <h2 id="plus-qanday-qoshimcha-mukofotlar-beradi">Plus qanday qo‘shimcha mukofotlar beradi?</h2>
      <p>Joriy mavsum uchun Plus’dagi qo‘shimcha Gems, Coins, Power Points, Bling, kalitlar va unvonlarning aniq ro‘yxati tasdiqlanmagan. Ularni o‘z ekraningizda ko‘rsatilgan takliflar asosida solishtiring.</p>
      <p>Agar ikkala passda ham bir xil resurs ko‘rsatilsa, miqdorlar orasidagi farqni hisoblash mumkin.</p>
      <p><b>Qo‘shimcha resurs = Plus’dagi jami miqdor − oddiy passdagi jami miqdor.</b></p>
      <p>Masalan, shartli hisobda oddiy passda 40 Gems, Plus’da 60 Gems ko‘rsatilgan deb olaylik. Ikkala raqam ham jami miqdorni bildirsa, farq 60 − 40 = 20 Gems bo‘ladi. Bu amaldagi pass mukofotlari haqidagi ma’lumot emas.</p>
      <p>Agar Plus tavsifida miqdor allaqachon qo‘shimcha mukofot sifatida yozilgan bo‘lsa, undan oddiy passdagi miqdorni yana ayirmang.</p>
      <p>Har bir resursni alohida hisoblang. Gems va Coins miqdorlarini qo‘shib, umumiy foydani bitta raqamda ifodalash tanlovni qiyinlashtiradi. Sizga qaysi resurs kerakligini oldindan belgilash osonroq.</p>
      <p>Unvon yoki boshqa bezak ko‘rsatilgan bo‘lsa, undan foydalanishni xohlaysizmi, o‘ylab ko‘ring. Maqsadingiz faqat skin bo‘lsa, ishlatmaydigan mukofotlaringiz uchun qancha qo‘shimcha to‘lashga tayyor ekaningizni ham hisobga oling.</p>
      <h2 id="brawl-pass-va-plus-narxidagi">Brawl Pass va Plus narxidagi farqni hisoblash</h2>
      <p>O‘zbekiston uchun joriy narxlar tasdiqlanmagani sababli hisobni o‘z akkauntingizdagi summalar bilan bajaring. Valyuta belgisi va to‘lov oldidan ko‘rsatilgan yakuniy summaga qarang.</p>
      <h3>Hali pass olmagan bo‘lsangiz</h3>
      <p>Ikkala taklif bir xil valyutada ko‘rsatilgan bo‘lsa, narx farqini quyidagicha topasiz.</p>
      <p><b>Qo‘shimcha xarajat = Brawl Pass Plus narxi − Brawl Pass narxi.</b></p>
      <p>Oddiy pass narxini A, Plus narxini B deb belgilang. Agar ikkala variantda ham sizga kerakli skin mavjud bo‘lsa, B − A qo‘shimcha rang, resurs va boshqa afzalliklar uchun sarflanadigan summani ko‘rsatadi.</p>
      <p>Masalan, siz faqat bitta rangni ishlatmoqchisiz. Shu rang oddiy passda bor va uning shartlarini bajara olasiz. Qolgan ranglarga qiziqmasangiz, narx farqini tejash mumkin.</p>
      <h3>Oddiy passni olgan bo‘lsangiz</h3>
      <p>Plus’ga o‘tish uchun alohida taklif ko‘rinsa, aynan o‘sha oynadagi summani hisobga oling. Yangilash narxi ikki passning dastlabki narxlari orasidagi farqqa teng bo‘lishi tasdiqlanmagan.</p>
      <p>Avvalgi xaridingiz bilan oladigan mukofotlarni ajrating. Keyin yangilash natijasida qo‘shiladiganlarini yozing. Shu tariqa allaqachon sizga tegishli mukofotni ikkinchi marta hisobga qo‘shib yubormaysiz.</p>
      <h2 id="kerakli-skinni-ochadigan-variantni-6">Kerakli skinni ochadigan variantni 6 qadamda tanlash</h2>
      <p>O‘yindagi menyu va tugmalarning joriy nomlari tasdiqlanmagan. Tekshiruvni ekranda ko‘rsatilgan mavsum, mukofot va narx ma’lumotlari asosida bajaring.</p>
      <Steps>
        <Step title={"Mavsumni aniqlang"}>Brawl Stars’ni oching. Amaldagi mavsum nomini, ko‘rsatilgan sanalarni va qolgan vaqtni qayd eting.</Step>
        <Step title={"Skinni toping"}>kerakli qahramon, skin nomi va rangini yozib oling. Bir nechta rang yoqsa, qaysi biri siz uchun asosiy ekanini belgilang.</Step>
        <Step title={"Uchala variantni ko‘ring"}>bepul yo‘l, Brawl Pass va Plus tarkibidan aynan shu ko‘rinish beriladiganlarini ajrating.</Step>
        <Step title={"Ochilish shartini tekshiring"}>kerakli bosqich va qo‘shimcha talablarni o‘qing. Ularni mavsum davomida bajarishga ulgurishingizni baholang.</Step>
        <Step title={"Narx farqini hisoblang"}>mos variantlarning summalarini bir xil valyutada solishtiring. Plus’dagi sizga kerakli qo‘shimcha mukofotlarni alohida qayd eting.</Step>
        <Step title={"Eng kam xarajatli variantni ajrating"}>kerakli skinni vaqtida olish imkonini beradigan takliflar orasidan narxi pastrog‘ini tanlang.</Step>
      </Steps>
      <p><b>Faqat mavsum skini kerak bo‘lsa</b>, oddiy pass tarkibidagi aynan shu ko‘rinish va uning ochilish sharti qaroringiz uchun yetarli bo‘lishi mumkin. Rang yoki mukofot tavsifi noaniq qolsa, aniqlashtirmaguncha xaridni kechiktiring.</p>
      <p>Alohida Gems kerak bo‘lsa, <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’idagi o‘yinlar ro‘yxatining Brawl Stars bo‘limida mavjud paketlar va so‘mdagi narxlarni ko‘rishingiz mumkin.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg", label: "BRAWL PASS PLUS - Brawl Stars - Supercell Store" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Menga faqat mavsum skini kerak. Plus olmasam nimadan quruq qolaman?", answer: "Istagan ko‘rinishingiz oddiy passga kirsa va uning talablarini bajarsangiz, shu skinni olishingiz mumkin. Plus’ga xos ranglar va boshqa qo‘shimcha mukofotlarning joriy ro‘yxati tasdiqlanmagan." },
  { question: "Brawl Pass Plus olsam, mavsum skini darhol ochiladimi?", answer: "Skinning xariddan keyin darhol ochilishi tasdiqlanmagan. Mukofot tavsifidan talab qilinadigan bosqichni va boshqa shartlarni aniqlang." },
  { question: "Mavsum skinini bepul yo‘ldan olish mumkinmi?", answer: "Bu ayni mavsumdagi mukofotlar tarkibiga bog‘liq. Kerakli skin bepul yo‘lda ko‘rinsa, uni olish uchun qo‘shimcha xarid talab qilinmasligini tekshiring." },
  { question: "Oddiy Brawl Pass bilan skinning hamma rangi beriladimi?", answer: "Barcha ranglar birga berilishi haqida tasdiqlangan ma’lumot yo‘q. Sizga yoqqan rangni pass tavsifidan alohida toping." },
  { question: "O‘yin ichidan Plus olsam ham 30% progress beriladimi?", answer: "Supercell bu bonusni faqat Supercell Store orqali olingan Plus uchun ko‘rsatgan (tekshirilgan: 2026-12-21). O‘yin ichidagi taklifning o‘z shartlarini o‘qing." },
  { question: "Brawl Pass Plus oddiy passdan nechta ko‘p Gems beradi?", answer: "Amaldagi mavsum uchun farq tasdiqlanmagan. Ikkala taklifda jami Gems ko‘rsatilgan bo‘lsa, Plus miqdoridan oddiy pass miqdorini ayiring." },
  { question: "Oddiy passni olganimdan keyin Plus’ga o‘tish qancha turadi?", answer: "Akkauntingizda yangilash taklifi mavjud bo‘lsa, undagi yakuniy summaga qarang. Dastlabki pass narxlari orasidagi farq yangilash narxiga teng bo‘lishi shartligi tasdiqlanmagan." },
  { question: "O‘zbekistonda Brawl Pass narxini qayerdan bilaman?", answer: "O‘yinda o‘z akkauntingiz uchun ko‘rsatilgan pass taklifini oching. Narxni valyuta belgisi bilan birga tekshiring." },
  { question: "Mavsum tugashiga oz vaqt qolsa, Plus olish arziydimi?", answer: "Hozirgi bosqichingizdan kerakli mukofotgacha qancha qolganini hisoblang. Bonusdan keyin ham mukofotga yetishingiz noaniq bo‘lsa, faqat progress umidida qo‘shimcha pul sarflashga shoshilmang." },
  { question: "StarsPaymee botida Brawl Pass Plus sotiladimi?", answer: "StarsPaymee Mini App’ida Brawl Stars Gems paketlari mavjud. Brawl Pass va Plus sotilishi tasdiqlanmagan, ularning mavjudligini Mini App’dagi mahsulotlar ro‘yxatidan tekshirish mumkin." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если сезонный скин входит в обычный Brawl Pass и вы успеваете выполнить условия его получения, покупать Plus необязательно. Выбор зависит от желаемой расцветки, дополнительных наград и бонуса к прогрессу. Какие именно скины и расцветки доступны с Plus в текущем сезоне, пока не подтверждено.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#brawl-pass-plus-farqi-nimada", label: "Чем Brawl Pass Plus отличается от обычного Brawl Pass?" },
          { href: "#bepul-yol-brawl-pass-va", label: "Сравнение бесплатной дорожки, Brawl Pass и Brawl Pass Plus" },
          { href: "#faqat-mavsum-skini-uchun-qaysi", label: "Какого пропуска хватит для сезонного скина?" },
          { href: "#skinning-asosiy-korinishi-va-boshqa", label: "Как отличить основной скин от других расцветок" },
          { href: "#plusdagi-30-progress-nimani-anglatadi", label: "Что означают 30% прогресса в Brawl Pass Plus?" },
          { href: "#plus-qanday-qoshimcha-mukofotlar-beradi", label: "Какие дополнительные награды даёт Plus?" },
          { href: "#brawl-pass-va-plus-narxidagi", label: "Как рассчитать разницу в цене Brawl Pass и Plus" },
          { href: "#kerakli-skinni-ochadigan-variantni-6", label: "Как выбрать пропуск для нужного скина за 6 шагов" },
        ]}
      />
      <h2 id="brawl-pass-plus-farqi-nimada">Чем Brawl Pass Plus отличается от обычного Brawl Pass?</h2>
      <p>Прежде чем выбирать между двумя пропусками, определитесь, какую награду хотите получить. Если вам нужен один скин, собрать все его расцветки или получить побольше игровых ресурсов, критерии выбора будут разными.</p>
      <p>Одно из подтверждённых преимуществ Plus связано с предложением Supercell Store. При покупке Brawl Pass Plus в этом магазине вы сразу получаете <b>30% прогресса</b>. Бонус действует только в Supercell Store (проверено 21 декабря 2026 года).</p>
      <p>Чтобы понять, какой пропуск подойдёт для получения скина, проверьте два условия.</p>
      <ul>
        <li><b>Состав наград</b> — входит ли нужный скин или его расцветка в выбранный пропуск?</li>
        <li><b>Условия получения</b> — сможете ли вы дойти до указанного уровня или выполнить другие требования?</li>
      </ul>
      <p>Допустим, вы уже достигли уровня, на котором открывается нужная награда. Тогда бонус к прогрессу мало что меняет для получения этого скина. Гораздо важнее выяснить, в какой пропуск он входит.</p>
      <p>Если вы только начали проходить сезон, учитывайте и оставшееся время. Даже если цена пропуска вас устраивает, перед покупкой стоит оценить, успеете ли вы добраться до награды.</p>
      <h2 id="bepul-yol-brawl-pass-va">Сравнение бесплатной дорожки, Brawl Pass и Brawl Pass Plus</h2>
      <p>По состоянию на 21 декабря 2026 года не удалось подтвердить название текущего сезона, даты его начала и окончания и полный список наград. Точных данных о ценах и валюте внутриигровых предложений для Узбекистана тоже нет.</p>
      <p>Сравнить предложения в своём аккаунте можно с помощью таблицы. Сначала запишите название сезона и даты, которые видите в игре. Затем сопоставьте награды всех трёх вариантов за один и тот же сезон.</p>
      <CompareTable
        headers={["Бесплатная дорожка", "Brawl Pass", "Brawl Pass Plus"]}
        rows={[
          [<span key="r0c0"><b>Скин</b> — проверьте, есть ли нужный образ</span>, <span key="r0c1"><b>Скин</b> — сверьте название и внешний вид</span>, <span key="r0c2"><b>Скин</b> — найдите отличия от обычного пропуска</span>],
          [<span key="r1c0"><b>Расцветки</b> — посмотрите доступные варианты</span>, <span key="r1c1"><b>Расцветки</b> — уточните, какие входят в пропуск</span>, <span key="r1c2"><b>Расцветки</b> — отметьте те, которые указаны только у Plus</span>],
          [<span key="r2c0"><b>Ресурсы</b> — запишите доступное количество</span>, <span key="r2c1"><b>Ресурсы</b> — подсчитайте общее количество каждого вида</span>, <span key="r2c2"><b>Ресурсы</b> — вычислите разницу с обычным пропуском</span>],
          [<span key="r3c0"><b>Цена</b> — проверьте, требуется ли дополнительная покупка</span>, <span key="r3c1"><b>Цена</b> — сумма и валюта на экране</span>, <span key="r3c2"><b>Цена</b> — сумма и валюта на экране</span>],
          [<span key="r4c0"><b>Получение</b> — прочитайте условия награды</span>, <span key="r4c1"><b>Получение</b> — найдите нужный уровень</span>, <span key="r4c2"><b>Получение</b> — проверьте уровень и дополнительные требования</span>],
          [<span key="r5c0"><b>Прогресс</b> — условия на экране</span>, <span key="r5c1"><b>Прогресс</b> — условия на экране</span>, <span key="r5c2"><b>Прогресс</b> — сразу 30% при покупке в Supercell Store (проверено 21 декабря 2026 года)</span>],
        ]}
      />
      <p>В таблице перечислены критерии сравнения. Наличие всех этих наград в текущем сезоне не подтверждено. Учитывайте только то, что видите в игре.</p>
      <p>Если вы хотите получить один конкретный скин, начните со строк про внешний вид, расцветку, цену и условия получения. Сравнение ресурсов можно оставить на потом.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="faqat-mavsum-skini-uchun-qaysi">Какого пропуска хватит для сезонного скина?</h2>
      <p>Чтобы получить нужный скин с минимальными затратами, сначала изучите бесплатную дорожку наград. Затем посмотрите состав обычного пропуска и Plus. Обратите внимание, как именно называется понравившийся вам образ в каждом предложении.</p>
      <p>В таблице приведены условные ситуации. Распределение наград в текущем сезоне нужно уточнить в игре.</p>
      <CompareTable
        headers={["Что вы видите в игре", "Вариант с минимальными затратами", "Что проверить перед выбором"]}
        rows={[
          ["Скин есть на бесплатной дорожке", "Бесплатная дорожка", "Можно ли получить его без дополнительных покупок?"],
          ["Один и тот же скин есть в обоих платных пропусках", "Пропуск с меньшей ценой", "Успеете ли вы выполнить условия получения?"],
          ["Нужная расцветка указана только у Plus", "Plus", "Готовы ли вы доплатить именно за эту расцветку?"],
          ["Скин есть в обычном пропуске, но требования непонятны", "Пока определить нельзя", "Уточните условия получения награды"],
          ["Скина нет ни в одном списке", "Пока определить нельзя", "Проверьте, есть ли отдельное предложение с этим скином"],
        ]}
      />
      <p>Представьте, что вам понравился новый облик бойца. В описании обычного пропуска и Plus указан один и тот же скин. Обычный пропуск стоит меньше, а нужного уровня вы уже достигли.</p>
      <p>В такой ситуации для вашей цели хватит обычного Brawl Pass. Считать доплату за Plus имеет смысл, если вас интересуют другие расцветки или дополнительные ресурсы.</p>
      <p>Если для этого же скина указана отдельная цена в кристаллах, сравните расходы по инструкции <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">как выбрать между Gems и Brawl Pass для покупки скина</Link>.</p>
      <h2 id="skinning-asosiy-korinishi-va-boshqa">Как отличить основной скин от других расцветок</h2>
      <p>Когда у одного бойца есть несколько похожих образов, сверяйте название скина, цвет и описание награды. Если вам понравилась конкретная расцветка, одного имени бойца для выбора недостаточно.</p>
      <p>Допустим, вы хотите получить образ с синим костюмом. В обычном пропуске видите того же бойца в красном костюме. В описании Plus замечаете и синий вариант.</p>
      <p>Перед покупкой уточните несколько деталей.</p>
      <ul>
        <li><b>Название скина</b> — как называется нужный вам образ в описании награды?</li>
        <li><b>Расцветка</b> — в каком предложении прямо указан желаемый цвет?</li>
        <li><b>Способ получения</b> — расцветка выдаётся автоматически или её нужно выбрать?</li>
        <li><b>Дополнительное условие</b> — нужно ли сначала открыть другую награду?</li>
      </ul>
      <p>Для текущего сезона пока не подтверждено, входят ли все расцветки в обычный пропуск и есть ли среди них варианты, доступные исключительно с Plus.</p>
      <p>Если встретите в описании надпись Skin Keys, найдите список скинов, которые можно выбрать с помощью ключей. Учитывайте ключи при сравнении только после того, как убедитесь, что за них можно получить нужную расцветку.</p>
      <h2 id="plusdagi-30-progress-nimani-anglatadi">Что означают 30% прогресса в Brawl Pass Plus?</h2>
      <p>В <a href={"https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg"} target="_blank" rel="noopener noreferrer">описании Brawl Pass Plus в Supercell Store</a> есть такая формулировка.</p>
      <Notice label={"Важно"}>«Get 30% instant progress. Only on the Store!»</Notice>
      <p>При покупке Plus через Supercell Store вы сразу получаете 30% прогресса (проверено 21 декабря 2026 года). При оценке предложения внутри игры этот бонус учитывать не стоит.</p>
      <p>Бонус к прогрессу и доступ к скину оценивайте отдельно. В описании бонуса нет названия сезонного скина, его расцветки или обещания открыть его сразу после покупки.</p>
      <h3>Как посчитать, сколько уровней осталось до награды</h3>
      <p>Если в игре видны ваш текущий уровень и уровень открытия награды, найдите разницу между ними.</p>
      <p><b>Осталось уровней = уровень открытия награды − текущий уровень.</b></p>
      <p>Допустим, вы на 18-м уровне, а нужный скин открывается на 25-м. До него остаётся 25 − 18 = 7 уровней. Числа в этом примере условные и нужны только для объяснения расчёта.</p>
      <p>Скольким именно уровням соответствует бонус Supercell Store, пока не подтверждено. Поэтому нельзя заранее считать, что покупка Plus позволит автоматически пройти все семь оставшихся уровней из примера.</p>
      <h3>Если до конца сезона осталось мало времени</h3>
      <p>Посмотрите, сколько времени осталось до окончания сезона, если игра показывает эти данные. Вспомните, сколько уровней вы проходили за последние несколько игровых дней.</p>
      <p>Например, если вы играете только по выходным, учитывайте в расчёте именно эти дни. Если до конца сезона у вас почти нет времени на игру, одного бонуса к прогрессу может оказаться недостаточно для получения награды.</p>
      <h2 id="plus-qanday-qoshimcha-mukofotlar-beradi">Какие дополнительные награды даёт Plus?</h2>
      <p>Точный список дополнительных кристаллов (Gems), монет (Coins), очков силы (Power Points), Bling, ключей и титулов для текущего сезона не подтверждён. Сравнивайте предложения, которые видите в своём аккаунте.</p>
      <p>Если один и тот же ресурс указан в обоих пропусках, можно вычислить, сколько дополнительно вы получите с Plus.</p>
      <p><b>Дополнительные ресурсы = общее количество в Plus − общее количество в обычном пропуске.</b></p>
      <p>Разберём условный пример. Предположим, в описании обычного пропуска указано 40 кристаллов, а в Plus — 60. Если обе цифры обозначают общее количество, разница составит 60 − 40 = 20 кристаллов. Эти числа не отражают награды действующего сезона.</p>
      <p>Если в описании Plus уже указано, сколько кристаллов вы получите дополнительно, повторно вычитать из этой суммы кристаллы обычного пропуска не нужно.</p>
      <p>Считайте каждый ресурс отдельно. Если сложить количество кристаллов и монет, по итоговой цифре будет сложно понять, насколько вам подходит предложение. Проще заранее определить, какой ресурс вам сейчас нужен.</p>
      <p>Если среди наград есть титул или другое украшение, подумайте, будете ли вы им пользоваться. Когда цель покупки — один скин, стоит решить, сколько вы готовы доплатить за остальные награды.</p>
      <h2 id="brawl-pass-va-plus-narxidagi">Как рассчитать разницу в цене Brawl Pass и Plus</h2>
      <p>Поскольку актуальные цены для Узбекистана не подтверждены, используйте суммы из своего аккаунта. Проверьте обозначение валюты и итоговую сумму, которую показывают перед оплатой.</p>
      <h3>Если вы ещё не покупали пропуск</h3>
      <p>Когда цены обоих предложений указаны в одной валюте, доплату можно рассчитать по простой формуле.</p>
      <p><b>Доплата = цена Brawl Pass Plus − цена Brawl Pass.</b></p>
      <p>Обозначим стоимость обычного пропуска буквой A, а стоимость Plus — буквой B. Если нужный скин входит в оба варианта, разница B − A покажет, сколько вы потратите на дополнительные расцветки, ресурсы и другие преимущества.</p>
      <p>Допустим, вы собираетесь использовать только одну расцветку. Она есть в обычном пропуске, и вы успеваете выполнить условия её получения. Если остальные варианты вас не интересуют, на разнице в цене можно сэкономить.</p>
      <h3>Если вы уже купили обычный пропуск</h3>
      <p>Когда в аккаунте появляется отдельное предложение перейти на Plus, ориентируйтесь на указанную в нём сумму. Совпадает ли стоимость перехода с разницей первоначальных цен двух пропусков, не подтверждено.</p>
      <p>Сначала отметьте награды, которые доступны вам благодаря предыдущей покупке. Затем выпишите те, которые добавятся после перехода на Plus. Так вы не учтёте дважды награду, которая у вас уже есть.</p>
      <h2 id="kerakli-skinni-ochadigan-variantni-6">Как выбрать пропуск для нужного скина за 6 шагов</h2>
      <p>Актуальные названия игровых меню и кнопок пока не подтверждены. Для проверки используйте сведения о сезоне, наградах и ценах на экране игры.</p>
      <Steps>
        <Step title={"Уточните сезон"}>откройте Brawl Stars. Запишите название текущего сезона, указанные даты и оставшееся время.</Step>
        <Step title={"Найдите нужный скин"}>запишите имя бойца, название скина и расцветку. Если понравилось несколько вариантов, отметьте самый желанный.</Step>
        <Step title={"Сравните три варианта"}>изучите бесплатную дорожку, Brawl Pass и Plus. Отметьте предложения, в которых есть именно этот образ.</Step>
        <Step title={"Проверьте условия получения"}>найдите нужный уровень и прочитайте дополнительные требования. Оцените, успеете ли вы выполнить их до конца сезона.</Step>
        <Step title={"Рассчитайте разницу в цене"}>сравните стоимость подходящих вариантов в одной валюте. Отдельно отметьте интересующие вас дополнительные награды Plus.</Step>
        <Step title={"Выберите вариант с наименьшими затратами"}>из предложений, которые позволяют получить нужный скин вовремя, выберите самое доступное по цене.</Step>
      </Steps>
      <p><b>Если вам нужен только сезонный скин</b>, для принятия решения может хватить двух сведений — входит ли нужный образ в обычный пропуск и сможете ли вы его открыть. Если описание расцветки или условия получения остаются непонятными, отложите покупку до уточнения деталей.</p>
      <p>Если вам отдельно нужны кристаллы, доступные пакеты и цены в сумах можно посмотреть в разделе Brawl Stars в списке игр мини-приложения <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg", label: "BRAWL PASS PLUS - Brawl Stars - Supercell Store" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Мне нужен только сезонный скин. Что я потеряю, если не куплю Plus?", answer: "Если понравившийся образ доступен в обычном пропуске и вы выполните требования, то сможете получить этот скин. Какие расцветки и дополнительные награды доступны исключительно с Plus в текущем сезоне, пока не подтверждено." },
  { question: "Сезонный скин откроется сразу после покупки Brawl Pass Plus?", answer: "Мгновенное получение скина после покупки не подтверждено. Посмотрите в описании награды, какого уровня нужно достичь и есть ли другие требования." },
  { question: "Можно ли получить сезонный скин на бесплатной дорожке?", answer: "Это зависит от состава наград конкретного сезона. Если вы нашли нужный скин среди бесплатных наград, убедитесь, что для его получения не требуется дополнительная покупка." },
  { question: "Обычный Brawl Pass даёт все расцветки скина?", answer: "Подтверждения, что все расцветки выдаются вместе, нет. Найдите понравившийся цвет в описании самого пропуска." },
  { question: "Дадут ли 30% прогресса, если купить Plus внутри игры?", answer: "Supercell указывает этот бонус только для покупок Plus через Supercell Store (проверено 21 декабря 2026 года). У внутриигрового предложения проверьте собственные условия." },
  { question: "На сколько больше кристаллов даёт Brawl Pass Plus?", answer: "Точная разница для действующего сезона неизвестна. Если в обоих предложениях указано общее количество Gems, вычтите количество кристаллов обычного пропуска из количества в Plus." },
  { question: "Сколько стоит перейти на Plus после покупки обычного пропуска?", answer: "Если в вашем аккаунте есть предложение о переходе, посмотрите итоговую сумму в нём. Нет подтверждения, что доплата совпадает с разницей первоначальных цен пропусков." },
  { question: "Где узнать цену Brawl Pass в Узбекистане?", answer: "Откройте предложение пропуска в Brawl Stars на своём аккаунте. Проверьте стоимость вместе с обозначением валюты и суммой к оплате." },
  { question: "Стоит ли покупать Plus, если сезон скоро закончится?", answer: "Посчитайте, сколько уровней осталось пройти до интересующей вас награды. Если даже с бонусом вы не уверены, что успеете её получить, не спешите доплачивать ради ускорения прогресса." },
  { question: "Можно ли купить Brawl Pass Plus в боте StarsPaymee?", answer: "В мини-приложении StarsPaymee доступны пакеты Brawl Stars Gems. Продажа Brawl Pass и Plus не подтверждена, их наличие можно проверить в списке товаров мини-приложения." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>You don’t need Brawl Pass Plus if the standard pass includes your chosen season skin and you can meet its unlock requirements. Whether Plus is worth the extra cost depends on the colors, additional rewards and progress bonus you want. The current season’s Plus-exclusive skins and colors remain unconfirmed.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#brawl-pass-plus-farqi-nimada", label: "What’s the difference between Brawl Pass and Brawl Pass Plus?" },
          { href: "#bepul-yol-brawl-pass-va", label: "Free track vs. Brawl Pass vs. Brawl Pass Plus" },
          { href: "#faqat-mavsum-skini-uchun-qaysi", label: "Which pass is enough if you only want the season skin?" },
          { href: "#skinning-asosiy-korinishi-va-boshqa", label: "How to tell the base skin from its color variants" },
          { href: "#plusdagi-30-progress-nimani-anglatadi", label: "What does 30% instant progress mean for Brawl Pass Plus?" },
          { href: "#plus-qanday-qoshimcha-mukofotlar-beradi", label: "What extra rewards does Brawl Pass Plus include?" },
          { href: "#brawl-pass-va-plus-narxidagi", label: "How to calculate the price difference between Brawl Pass and Plus" },
          { href: "#kerakli-skinni-ochadigan-variantni-6", label: "How to choose the right pass for your skin in 6 steps" },
        ]}
      />
      <h2 id="brawl-pass-plus-farqi-nimada">What’s the difference between Brawl Pass and Brawl Pass Plus?</h2>
      <p>Start by deciding which reward matters most to you. Getting one skin, collecting all its color variants and earning more resources are three different goals. Each calls for a slightly different comparison.</p>
      <p>One confirmed benefit of Plus comes from the Supercell Store. Buying Brawl Pass Plus through the Store gives you <b>30% instant progress</b>. This bonus is exclusive to the Supercell Store (verified December 21, 2026).</p>
      <p>When choosing a pass for a particular skin, check two things separately.</p>
      <ul>
        <li><b>Included rewards</b> — Does the pass include the exact skin or color variant you want?</li>
        <li><b>Unlock requirements</b> — Can you reach the required tier and meet any other conditions?</li>
      </ul>
      <p>If you’ve already reached the tier where your preferred skin unlocks, the progress bonus may have little value for that particular reward. What matters most is which pass includes the skin.</p>
      <p>If you’ve just started playing this season, consider how much time you have left. Before buying a pass that fits your budget, make sure you have a realistic chance of reaching the reward you want.</p>
      <h2 id="bepul-yol-brawl-pass-va">Free track vs. Brawl Pass vs. Brawl Pass Plus</h2>
      <p>As of December 21, 2026, the current season’s name, start and end dates, and complete reward list remain unconfirmed. The in-game prices and currency displayed to players in Uzbekistan are also unverified.</p>
      <p>Use the table below to compare the offers on your account. First, note the season name and dates displayed in the game. Then compare the rewards available during that same season.</p>
      <CompareTable
        headers={["Free track", "Brawl Pass", "Brawl Pass Plus"]}
        rows={[
          [<span key="r0c0"><b>Skin</b> — Check whether your preferred skin appears</span>, <span key="r0c1"><b>Skin</b> — Compare its name and appearance</span>, <span key="r0c2"><b>Skin</b> — Check how it differs from the standard pass reward</span>],
          [<span key="r1c0"><b>Colors</b> — Look for available variants</span>, <span key="r1c1"><b>Colors</b> — Check which variants are included</span>, <span key="r1c2"><b>Colors</b> — Identify any variants listed only under Plus</span>],
          [<span key="r2c0"><b>Resources</b> — Note the available quantities</span>, <span key="r2c1"><b>Resources</b> — Record the total for each resource</span>, <span key="r2c2"><b>Resources</b> — Calculate how much more you get than with the standard pass</span>],
          [<span key="r3c0"><b>Price</b> — Check whether an additional purchase is required</span>, <span key="r3c1"><b>Price</b> — Note the displayed amount and currency</span>, <span key="r3c2"><b>Price</b> — Note the displayed amount and currency</span>],
          [<span key="r4c0"><b>Unlock requirements</b> — Read the reward conditions</span>, <span key="r4c1"><b>Unlock requirements</b> — Find the required tier</span>, <span key="r4c2"><b>Unlock requirements</b> — Check the tier and any additional conditions</span>],
          [<span key="r5c0"><b>Progress</b> — Check the terms shown in the game</span>, <span key="r5c1"><b>Progress</b> — Check the terms shown in the game</span>, <span key="r5c2"><b>Progress</b> — 30% instant progress through the Supercell Store (verified December 21, 2026)</span>],
        ]}
      />
      <p>The table is a checklist for comparing offers. The current season may not include every reward mentioned here. Leave anything that doesn’t appear in the game out of your calculations.</p>
      <p>If you’re only interested in one skin, start with the rows covering skins, colors, price and unlock requirements. You can compare the additional resources afterward.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="faqat-mavsum-skini-uchun-qaysi">Which pass is enough if you only want the season skin?</h2>
      <p>To find the least expensive way to get your preferred skin, check the free track first. Then look at the standard Brawl Pass and Plus. Pay close attention to the exact name of the skin listed under each option.</p>
      <p>The situations below are hypothetical. Check the game to see how rewards are distributed this season.</p>
      <CompareTable
        headers={["What you see in the game", "Lowest-cost suitable option", "What to check before deciding"]}
        rows={[
          ["The skin appears on the free track", "Free track", "Is another purchase required?"],
          ["Both paid passes include the same skin", "The less expensive pass", "Can you meet the unlock requirements?"],
          ["Your preferred color appears only under Plus", "Plus", "Is that particular color worth the price difference to you?"],
          ["The standard pass includes the skin, but the requirements are unclear", "Still undetermined", "Find out exactly how to unlock the reward"],
          ["The skin doesn’t appear on any of the three tracks", "Still undetermined", "Check whether the skin is available as a separate offer"],
        ]}
      />
      <p>Imagine you like a new look for one of your favorite Brawlers. Both pass descriptions show the same skin. The standard pass costs less, and you’ve already reached the required tier.</p>
      <p>In that situation, the standard pass meets your goal. It’s worth calculating the extra cost of Plus only if you’re interested in its other colors or resources.</p>
      <p>If the game also lists a separate Gems price for that skin, use our guide to <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">choosing between Gems and Brawl Pass for a skin</Link> to compare the two options.</p>
      <h2 id="skinning-asosiy-korinishi-va-boshqa">How to tell the base skin from its color variants</h2>
      <p>When you see similar skins for the same Brawler, compare their names, colors and reward descriptions together. The Brawler’s name alone won’t tell you whether you’re getting the particular version you like.</p>
      <p>Suppose you want a skin with a blue outfit. The standard pass shows the same Brawler wearing red, while the Plus description also shows a blue version.</p>
      <p>Before deciding, check the following details.</p>
      <ul>
        <li><b>Skin name</b> — What is the exact name of the version you want in the reward description?</li>
        <li><b>Color variant</b> — Which offer explicitly includes your preferred color?</li>
        <li><b>How to claim it</b> — Do you receive the color automatically, or do you need to select it?</li>
        <li><b>Additional requirements</b> — Does the description say you need to unlock another reward first?</li>
      </ul>
      <p>It’s currently unconfirmed whether the standard pass includes every color variant this season or whether certain colors are exclusive to Plus.</p>
      <p>If you see “Skin Keys” in a reward description, look for the list of skins you can choose with those keys. Until you establish that a key can unlock your preferred color, don’t count it as equivalent to receiving the skin itself.</p>
      <h2 id="plusdagi-30-progress-nimani-anglatadi">What does 30% instant progress mean for Brawl Pass Plus?</h2>
      <p>The <a href={"https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg"} target="_blank" rel="noopener noreferrer">Brawl Pass Plus listing on the Supercell Store</a> describes the bonus in these words.</p>
      <Notice label={"Important"}>“Get 30% instant progress. Only on the Store!”</Notice>
      <p>Buying Plus through the Supercell Store gives you 30% instant progress (verified December 21, 2026). Leave this bonus out of your calculations when evaluating a separate in-game offer.</p>
      <p>Consider the progress bonus and access to your preferred skin separately. The Store’s description of the bonus doesn’t specify the current season skin, its color or whether it unlocks immediately.</p>
      <h3>Calculate how many tiers you have left</h3>
      <p>If the game shows your current tier and the tier where your reward unlocks, subtract one from the other.</p>
      <p><b>Tiers remaining = reward tier − current tier.</b></p>
      <p>For a hypothetical example, suppose you’re at tier 18 and the skin you want unlocks at tier 25. You have 25 − 18 = 7 tiers left to complete. These numbers are illustrative.</p>
      <p>The exact number of tiers covered by the Supercell Store’s progress bonus remains unconfirmed. You can’t assume that buying Plus would automatically cover all seven remaining tiers in this example.</p>
      <h3>When the season is almost over</h3>
      <p>If the game displays a countdown, compare the remaining time with your usual playing schedule. Think about how many tiers you completed during your most recent sessions.</p>
      <p>For example, if you normally play only on weekends, count the weekend days you actually have available before the season ends. If you have little time to play, the progress bonus alone doesn’t establish that you’ll reach your chosen reward.</p>
      <h2 id="plus-qanday-qoshimcha-mukofotlar-beradi">What extra rewards does Brawl Pass Plus include?</h2>
      <p>The exact amounts of additional Gems, Coins, Power Points, Bling and keys included with Plus this season remain unconfirmed. The same applies to any exclusive titles. Compare the rewards displayed in the offers on your account.</p>
      <p>When both passes list the same resource, you can calculate the difference between their totals.</p>
      <p><b>Extra resources = Plus total − standard pass total.</b></p>
      <p>For example, imagine the standard pass lists 40 Gems and Plus lists 60 Gems. If both figures represent complete totals, the difference is 60 − 40 = 20 Gems. These are hypothetical amounts used to illustrate the calculation.</p>
      <p>If the Plus description already labels a quantity as an additional reward, don’t subtract the standard pass amount from it again.</p>
      <p>Calculate each resource separately. Adding Gems and Coins together into a single figure makes it harder to judge the value of the offer. Decide which resources you actually need before comparing quantities.</p>
      <p>If the offer includes a title or another cosmetic reward, consider whether you’ll use it. When a skin is your only goal, think about how much extra you’re willing to spend on rewards you may never use.</p>
      <h2 id="brawl-pass-va-plus-narxidagi">How to calculate the price difference between Brawl Pass and Plus</h2>
      <p>Current prices for Uzbekistan remain unconfirmed, so use the amounts displayed on your account. Check the currency symbol and the final amount shown before payment.</p>
      <h3>If you haven’t bought a pass yet</h3>
      <p>When both offers use the same currency, calculate the difference using this formula.</p>
      <p><b>Extra cost = Brawl Pass Plus price − Brawl Pass price.</b></p>
      <p>Call the standard pass price A and the Plus price B. If both options include the skin you want, B − A tells you how much extra you’re paying for additional colors, resources and other benefits.</p>
      <p>Suppose you plan to use just one color. The standard pass includes that variant, and you can meet its unlock requirements. If the other colors don’t interest you, choosing the standard pass lets you save the difference.</p>
      <h3>If you already own the standard pass</h3>
      <p>If your account displays a separate offer to upgrade to Plus, use the amount shown in that offer. It’s unconfirmed whether the upgrade price equals the difference between the original prices of the two passes.</p>
      <p>List the rewards you’re already entitled to through your earlier purchase. Then identify which rewards the upgrade would add. This keeps you from counting the value of a reward you already own twice.</p>
      <h2 id="kerakli-skinni-ochadigan-variantni-6">How to choose the right pass for your skin in 6 steps</h2>
      <p>The current names of in-game menus and buttons haven’t been verified. Use the season details, reward descriptions and prices displayed on your screen to work through these steps.</p>
      <Steps>
        <Step title={"Identify the season"}>Open Brawl Stars and note the current season’s name, displayed dates and remaining time.</Step>
        <Step title={"Find your skin"}>Write down the Brawler’s name, the skin name and your preferred color. If you like several variants, decide which one matters most.</Step>
        <Step title={"Compare all three options"}>Check the free track, Brawl Pass and Brawl Pass Plus for the exact version you want.</Step>
        <Step title={"Check the unlock requirements"}>Read the required tier and any additional conditions. Estimate whether you can meet them before the season ends.</Step>
        <Step title={"Calculate the price difference"}>Compare suitable offers in the same currency. Make a separate note of any extra Plus rewards you’d actually use.</Step>
        <Step title={"Choose the lowest-cost suitable option"}>Among the offers that let you unlock your preferred skin in time, select the least expensive one.</Step>
      </Steps>
      <p><b>If the season skin is your only goal</b>, confirming that the standard pass includes your chosen version and that you can unlock it may be enough to make a decision. If the color or reward description is still unclear, wait until you can verify the details before buying.</p>
      <p>If you need Gems separately, you can check available packages and prices in Uzbek soums in the Brawl Stars section of the games list in the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://store.supercell.com/brawlstars/product/brawl-pass-plus/a059b519?boost=pcg", label: "BRAWL PASS PLUS - Brawl Stars - Supercell Store" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I only want the season skin. What will I miss if I skip Plus?", answer: "If the standard pass includes your chosen skin and you meet its requirements, you can get that skin without Plus. The current list of Plus-exclusive colors and additional rewards hasn’t been confirmed." },
  { question: "Does buying Brawl Pass Plus unlock the season skin immediately?", answer: "An immediate skin unlock hasn’t been confirmed. Check the reward description for the required tier and any other conditions you need to meet." },
  { question: "Can I get the season skin on the free track?", answer: "That depends on the rewards available this season. If you find the skin on the free track, check whether you can claim it without making an additional purchase." },
  { question: "Does the standard Brawl Pass include every skin color?", answer: "There’s no confirmation that all color variants come together. Look for the exact color you want in the standard pass description." },
  { question: "Do I get 30% instant progress if I buy Plus in the game?", answer: "Supercell lists this bonus as exclusive to Plus purchases through the Supercell Store (verified December 21, 2026). Check the terms of the in-game offer separately." },
  { question: "How many more Gems does Brawl Pass Plus give you?", answer: "The difference for the current season remains unconfirmed. If both offers show total Gems, subtract the standard pass amount from the Plus amount." },
  { question: "How much does it cost to upgrade from Brawl Pass to Plus?", answer: "If an upgrade offer appears on your account, check its final price. The upgrade cost hasn’t been confirmed to match the difference between the original pass prices." },
  { question: "Where can I check the Brawl Pass price in Uzbekistan?", answer: "Open the pass offer displayed on your Brawl Stars account. Check both the amount and the currency shown alongside it." },
  { question: "Is Brawl Pass Plus worth buying near the end of the season?", answer: "Work out how many tiers separate you from the reward you want. If you’re unsure whether the progress bonus will help you reach it in time, hold off on spending extra for that benefit alone." },
  { question: "Can I buy Brawl Pass Plus through StarsPaymee?", answer: "The StarsPaymee Mini App offers Brawl Stars Gems packages. Availability of Brawl Pass and Brawl Pass Plus is unconfirmed, so check the current product list in the Mini App." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 284,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  keywords: ["brawl pass plus farqi","oddiy pass yoki plus","brawl pass mavsum skini","brawl pass plus nima beradi","bs pass narxi uz","brawl stars bepul yo‘l mukofotlari","brawl pass plus 30 foiz progress","чем отличается бравл пасс плюс","бравл пасс или плюс что выбрать","скин сезона бравл пасс","награды бравл пасс плюс","цена бравл пасс в Узбекистане"],
  howToSteps: [
    { name: "Mavsumni aniqlang", text: "Brawl Stars’ni oching. Amaldagi mavsum nomini, ko‘rsatilgan sanalarni va qolgan vaqtni qayd eting." },
    { name: "Skinni toping", text: "kerakli qahramon, skin nomi va rangini yozib oling. Bir nechta rang yoqsa, qaysi biri siz uchun asosiy ekanini belgilang." },
    { name: "Uchala variantni ko‘ring", text: "bepul yo‘l, Brawl Pass va Plus tarkibidan aynan shu ko‘rinish beriladiganlarini ajrating." },
    { name: "Ochilish shartini tekshiring", text: "kerakli bosqich va qo‘shimcha talablarni o‘qing. Ularni mavsum davomida bajarishga ulgurishingizni baholang." },
    { name: "Narx farqini hisoblang", text: "mos variantlarning summalarini bir xil valyutada solishtiring. Plus’dagi sizga kerakli qo‘shimcha mukofotlarni alohida qayd eting." },
    { name: "Eng kam xarajatli variantni ajrating", text: "kerakli skinni vaqtida olish imkonini beradigan takliflar orasidan narxi pastrog‘ini tanlang." },
  ],
  locales: {
    uz: {
      title: "Brawl Pass Plus farqi — mavsum skini uchun Plus shartmi?",
      excerpt: "Kerakli skin oddiy Brawl Pass tarkibida bo‘lsa va ochilish shartini bajarsangiz, Plus shart emas. Uchala variantni rang, resurs, narx va qolgan vaqt bo‘yicha solishtiring.",
      metaTitle: "Brawl Pass Plus farqi — mavsum skini uchun Plus shartmi?",
      metaDescription: "Kerakli skin oddiy Brawl Pass tarkibida bo‘lsa va ochilish shartini bajarsangiz, Plus shart emas.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Нужен ли Brawl Pass Plus для сезонного скина? 6 проверок",
      excerpt: "Если нужный скин входит в обычный Brawl Pass и вы успеваете его открыть, покупать Plus необязательно. Сравните три варианта по расцветкам, наградам, цене и оставшемуся времени.",
      metaTitle: "Нужен ли Brawl Pass Plus для сезонного скина? 6 проверок",
      metaDescription: "Если нужный скин входит в обычный Brawl Pass и вы успеваете его открыть, покупать Plus необязательно.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "Do You Need Brawl Pass Plus for the Season Skin?",
      excerpt: "You can skip Plus if the standard Brawl Pass includes the skin you want and you can unlock it in time. Compare color variants, extra rewards, prices and the time left in the season.",
      metaTitle: "Do You Need Brawl Pass Plus for the Season Skin?",
      metaDescription: "You can skip Plus if the standard Brawl Pass includes the skin you want and you can unlock it in time.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
