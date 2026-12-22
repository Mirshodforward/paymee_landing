import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "bigo-gift-uchun-qancha-olmos-yetishmayapti";

/**
 * BIGO LIVE sovg‘asi qancha olmos turadi? 500 olmos misoli
 *
 * Avtoblogyoz yasagan maqola (2026-12-22): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: BIGO LIVE foydalanuvchisi «bigo gift qancha almaz» deb qidirib, sovg‘a narxi va mavjud balans orasidagi farqni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-22):
 *   https://www.bigo.tv/blog/bigo-live-virtual-gifts
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Sovg‘a 500 olmos tursa va hamyoningizda 180 olmos bo‘lsa, <b>320 olmos yetishmaydi</b>. «Bigo gift qancha almaz» deb qidirayotgan bo‘lsangiz, sovg‘aning olmosdagi narxini uning ostidan ko‘rishingiz mumkin. Bu misoldagi 500 va 180 sonlari shartli. Haqiqiy farq sovg‘aning joriy narxi va hisobingizdagi olmosga bog‘liq.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#bigo-gift-qancha-almaz-deganda", label: "«Bigo gift qancha almaz» deganda qaysi narx tushuniladi?" },
          { href: "#bigo-liveda-diamond-olmos-va", label: "BIGO LIVE’da Diamond, olmos va almaz bir xilmi?" },
          { href: "#sovga-narxini-qayerdan-korish-mumkin", label: "Sovg‘a narxini qayerdan ko‘rish mumkin?" },
          { href: "#500-olmoslik-sovgaga-180-olmos", label: "500 olmoslik sovg‘aga 180 olmos qancha yetmaydi?" },
          { href: "#balans-ozgarsa-hisob-qanday-chiqadi", label: "Balans o‘zgarsa, hisob qanday chiqadi?" },
          { href: "#kalkulyatorda-manfiy-son-chiqsa-bu", label: "Kalkulyatorda manfiy son chiqsa, bu nimani bildiradi?" },
          { href: "#olmos-miqdorini-hisoblashda-qanday-xatolar", label: "Olmos miqdorini hisoblashda qanday xatolar uchraydi?" },
          { href: "#320-olmosning-somdagi-qiymatini-bilish", label: "320 olmosning so‘mdagi qiymatini bilish mumkinmi?" },
        ]}
      />
      <h2 id="bigo-gift-qancha-almaz-deganda">«Bigo gift qancha almaz» deganda qaysi narx tushuniladi?</h2>
      <p>BIGO LIVE’da har bir virtual sovg‘aning o‘z qiymati bor. U ilovaning ichki valyutasi bo‘lgan Diamond hisobida ko‘rsatiladi. O‘zbek tilida bu valyutani olmos deb ataymiz.</p>
      <p><a href={"https://www.bigo.tv/blog/bigo-live-virtual-gifts"} target="_blank" rel="noopener noreferrer">BIGO LIVE’ning virtual sovg‘alar haqidagi qo‘llanmasida</a> narxning qayerda yozilishi aniq tushuntirilgan.</p>
      <Notice label={"Muhim"}>«The price in Diamonds is displayed directly beneath each item.»</Notice>
      <p>Ya’ni har bir sovg‘aning olmosdagi narxi bevosita uning ostida ko‘rsatiladi. Ma’lumot 2026-yil 22-dekabrda tekshirilgan.</p>
      <p>Sovg‘a qiymatini hisoblashda uchta miqdor uchraydi.</p>
      <ul>
        <li><b>Sovg‘a narxi</b> — bitta sovg‘a ostida yozilgan olmos miqdori.</li>
        <li><b>Mavjud balans</b> — hisobingizdagi olmos miqdori.</li>
        <li><b>Yetishmayotgan olmos</b> — sovg‘a narxi balansdan qancha yuqori ekanini bildiradigan son.</li>
      </ul>
      <p>Masalan, sovg‘aning qiymati 500 olmos bo‘lsa, ikki kishining hisobida turlicha natija chiqishi mumkin. Birida 180 olmos bo‘lsa, 320 olmos yetishmaydi. Ikkinchisida 450 olmos bo‘lsa, farq atigi 50 olmos bo‘ladi.</p>
      <p>Sovg‘aning narxi ikkala hisobda ham bir xil. Farq mavjud balansga bog‘liq.</p>
      <h2 id="bigo-liveda-diamond-olmos-va">BIGO LIVE’da Diamond, olmos va almaz bir xilmi?</h2>
      <p>Diamond — BIGO LIVE ichidagi virtual valyutaning inglizcha nomi. Uning ko‘plik shakli Diamonds deb yoziladi. Qidiruvda uchraydigan «almaz» so‘zi ham odatda shu valyutani anglatadi.</p>
      <p>Masalan, 180 Diamond va 180 olmos bir xil miqdorni bildiradi. Ularni o‘zaro hisoblash uchun valyuta kursi kerak bo‘lmaydi.</p>
      <p>BIGO LIVE’ning <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">rasmiy blogidagi</a> inglizcha matnlarni o‘qiyotganda quyidagi atamalar uchrashi mumkin.</p>
      <CompareTable
        headers={["Atama", "O‘zbekcha ma’nosi"]}
        rows={[
          ["Gift", "Sovg‘a"],
          ["Diamond", "Olmos"],
          ["Diamonds", "Olmoslar"],
          ["Price", "Narx"],
          ["Balance", "Hisobdagi mavjud miqdor"],
          ["Wallet", "Hamyon"],
        ]}
      />
      <p>Sovg‘a qiymati bilan hamyon balansini solishtirishda ikkala son ham olmosda ifodalanganiga e’tibor bering.</p>
      <p>Masalan, sovg‘a ostida 500 Diamond yozilgan, balansda esa 180 Diamond ko‘rsatilgan deb olaylik. Bu ikki sonni bevosita ayirish mumkin.</p>
      <p>Agar qiymatlardan biri so‘mda berilgan bo‘lsa, oddiy ayirish orqali olmosdagi farqni topib bo‘lmaydi. So‘m va Diamond alohida hisob birliklari hisoblanadi.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="sovga-narxini-qayerdan-korish-mumkin">Sovg‘a narxini qayerdan ko‘rish mumkin?</h2>
      <p>BIGO LIVE efiridagi sovg‘alar panelida har bir buyum ostidagi raqam o‘sha buyumning olmosdagi qiymatini bildiradi.</p>
      <p>Bir nechta sovg‘a yonma-yon turganda, aynan qaysi raqam qaysi buyumga tegishli ekanini tekshirish kerak. Qo‘shni sovg‘aning narxini hisobga olish natijani o‘zgartiradi.</p>
      <p>Masalan, paneldagi uchta sovg‘aning ostida quyidagi shartli qiymatlar yozilgan deb tasavvur qilaylik.</p>
      <CompareTable
        headers={["Sovg‘a", "Ostidagi qiymat", "Balans 180 olmos bo‘lgandagi farq"]}
        rows={[
          ["Birinchi sovg‘a", "100 olmos", "80 olmos ortadi"],
          ["Ikkinchi sovg‘a", "300 olmos", "120 olmos yetishmaydi"],
          ["Uchinchi sovg‘a", "500 olmos", "320 olmos yetishmaydi"],
        ]}
      />
      <p>Bu jadvaldagi sovg‘alar va narxlar hisoblash uchun olingan misollardir. Ular BIGO LIVE’dagi amaldagi sovg‘alar katalogini aks ettirmaydi.</p>
      <p>Sovg‘alar panelidagi barcha raqamlarni hamyon balansi deb qabul qilish xato. Masalan, ikkita sovg‘aning ostida 180 va 500 yozilgan bo‘lsa, ikkala son ham alohida sovg‘alarning qiymati bo‘lishi mumkin.</p>
      <p>Hisobdagi olmos miqdori esa hamyon ma’lumotidan olinadi. BIGO LIVE’da hamyon <b>Me → Wallet</b> bo‘limida joylashgan.</p>
      <h2 id="500-olmoslik-sovgaga-180-olmos">500 olmoslik sovg‘aga 180 olmos qancha yetmaydi?</h2>
      <p>Sovg‘a qiymati hisobdagi olmosdan yuqori bo‘lsa, farqni oddiy ayirish orqali topish mumkin.</p>
      <p><b>Sovg‘a narxi − hamyondagi olmos = yetishmayotgan olmos.</b></p>
      <p>Misolimizda sovg‘aning shartli qiymati 500 olmos. Hamyonda 180 olmos bor.</p>
      <Steps>
        <Step title={"Sovg‘a narxini aniqlang"}>misolda bitta sovg‘a 500 olmos turadi.</Step>
        <Step title={"Balansni yozib oling"}>mavjud olmos miqdori 180 ga teng.</Step>
        <Step title={"Narxdan balansni ayiring"}>500 − 180 = 320.</Step>
        <Step title={"Natijani tekshiring"}>180 + 320 = 500.</Step>
      </Steps>
      <p>Demak, sovg‘a qiymati bilan mavjud balans orasidagi farq <b>320 olmos</b>.</p>
      <h3>Kalkulyatorsiz hisoblash usuli</h3>
      <p>180 dan 200 gacha 20 olmos farq bor. 200 dan 500 gacha esa 300 olmos farq qiladi.</p>
      <p>Ikkala qiymatni qo‘shamiz.</p>
      <p>20 + 300 = 320 olmos.</p>
      <p>Bu usul ayniqsa sonlarning oxirgi raqamlari nol bilan tugaganda qulay. Masalan, 270 olmos bilan 500 olmos orasidagi farqni ham shu tarzda topish mumkin.</p>
      <p>270 dan 300 gacha 30 olmos, 300 dan 500 gacha 200 olmos farq qiladi. Jami farq 230 olmos bo‘ladi.</p>
      <h3>320 olmos nimani anglatadi?</h3>
      <p>Misoldagi 320 soni faqat hisoblangan kamomadni bildiradi. Sovg‘aning to‘liq qiymati 500 olmosligicha qoladi.</p>
      <p>Shuningdek, bu hisob aynan 320 olmoslik paket mavjudligini tasdiqlamaydi. Paket miqdori, sovg‘a qiymati va balans orasidagi farq alohida tushunchalardir.</p>
      <h2 id="balans-ozgarsa-hisob-qanday-chiqadi">Balans o‘zgarsa, hisob qanday chiqadi?</h2>
      <p>Bitta sovg‘aning shartli narxini 500 olmos deb olamiz. Endi turli balanslarda qancha olmos yetishmasligini yoki qancha olmos ortishini solishtiramiz.</p>
      <p>Jadvaldagi barcha qiymatlar olmosda berilgan.</p>
      <CompareTable
        headers={["Mavjud balans", "Yetishmayotgan olmos", "Ortiqcha olmos"]}
        rows={[
          ["0", "500", "0"],
          ["100", "400", "0"],
          ["180", "320", "0"],
          ["250", "250", "0"],
          ["320", "180", "0"],
          ["450", "50", "0"],
          ["500", "0", "0"],
          ["550", "0", "50"],
          ["1 000", "0", "500"],
        ]}
      />
      <h3>Balans sovg‘a qiymatidan kam bo‘lsa</h3>
      <p>Hisobda 450 olmos bo‘lsa, 500 − 450 = 50 olmos yetishmaydi.</p>
      <p>Balans 180 olmos bo‘lgan dastlabki misol bilan solishtirsak, mavjud olmos 270 taga ko‘paygan. Yetishmayotgan miqdor ham shuncha kamaygan.</p>
      <h3>Balans sovg‘a qiymatiga teng bo‘lsa</h3>
      <p>500 − 500 = 0.</p>
      <p>Bu holatda sovg‘aning qiymati bilan hisobdagi olmos bir-biriga teng. Hisob bo‘yicha kamomad ham, ortiqcha olmos ham yo‘q.</p>
      <h3>Balans sovg‘a qiymatidan yuqori bo‘lsa</h3>
      <p>Hisobda 550 olmos bor deb olaylik. Ortiqcha miqdorni topish uchun mavjud balansdan sovg‘aning qiymatini ayiramiz.</p>
      <p>550 − 500 = 50 olmos.</p>
      <p>Bu misolda hisoblangan qoldiq 50 olmosga teng.</p>
      <h2 id="kalkulyatorda-manfiy-son-chiqsa-bu">Kalkulyatorda manfiy son chiqsa, bu nimani bildiradi?</h2>
      <p>Sovg‘a narxidan hamyondagi olmosni ayirganda natija musbat, manfiy yoki nol chiqishi mumkin. Natijani tushunish uchun sonlar qaysi tartibda yozilganiga qarang.</p>
      <CompareTable
        headers={["Hisob", "Natija", "Izoh"]}
        rows={[
          ["500 − 180", "320", "320 olmos yetishmaydi"],
          ["500 − 500", "0", "Narx va balans teng"],
          ["500 − 550", "−50", "50 olmos ortadi"],
        ]}
      />
      <p>Masalan, kalkulyatorda −50 chiqsa, bu BIGO LIVE hisobingizda qarzdorlik borligini anglatmaydi. Manfiy qiymat kattaroq sonni kichikroq sondan ayirganingiz uchun hosil bo‘ladi.</p>
      <p>Qoldiqni musbat son bilan ifodalash uchun ayirish tartibini almashtirish mumkin.</p>
      <p><b>Hamyondagi olmos − sovg‘a narxi = qoldiq.</b></p>
      <p>Bu formula balans sovg‘a qiymatiga teng yoki undan yuqori bo‘lganda qo‘llanadi.</p>
      <p>Hisobni yozib borishda son yoniga «yetishmaydi» yoki «ortadi» deb qo‘yish qulay. Aks holda, keyinchalik yozuvdagi 50 soni qoldiqni bildiradimi yoki kamomadnimi, aniqlash qiyin bo‘lishi mumkin.</p>
      <h2 id="olmos-miqdorini-hisoblashda-qanday-xatolar">Olmos miqdorini hisoblashda qanday xatolar uchraydi?</h2>
      <h3>To‘liq narxni yetishmayotgan miqdor deb olish</h3>
      <p>Sovg‘a 500 olmos tursa, hisobda mavjud 180 olmosni unutish natijasida farq 500 deb hisoblanishi mumkin.</p>
      <p>To‘g‘ri hisobda mavjud balans ham qatnashadi. Shu sababli misolimizdagi kamomad 320 olmos bo‘ladi.</p>
      <p>Faqat hisobda olmos qolmagan holatda sovg‘aning to‘liq qiymati bilan yetishmayotgan miqdor teng chiqadi.</p>
      <h3>Eski balansga qarab hisoblash</h3>
      <p>Faraz qilaylik, avval hisobda 180 olmos bo‘lgan. Keyingi tekshiruvda esa 320 olmos ko‘rsatilgan.</p>
      <p>500 olmoslik shartli sovg‘a uchun ikkita natija chiqadi.</p>
      <ul>
        <li>Avvalgi balans bilan 500 − 180 = 320 olmos.</li>
        <li>Keyingi balans bilan 500 − 320 = 180 olmos.</li>
      </ul>
      <p>Natijalar orasidagi farq 140 olmos. Hisob qaysi vaqtdagi balansga asoslanganini bilish shuning uchun foydali.</p>
      <h3>Bitta sovg‘aning narxini umumiy qiymat bilan adashtirish</h3>
      <p>Har biri 500 olmos deb olingan ikkita shartli sovg‘aning umumiy qiymati 1 000 olmos bo‘ladi.</p>
      <p>Bitta buyum ostidagi son shu buyumning individual narxini ko‘rsatadi. Bir nechta buyumning umumiy qiymatini yozayotganda ularning soni ham hisobga olinadi.</p>
      <h3>Turli ilovalardagi balanslarni qo‘shish</h3>
      <p>BIGO LIVE va Likee alohida ilovalardir. Ularning balanslari umumiy emas.</p>
      <p>Masalan, bir ilovada 180, ikkinchisida 320 olmos ko‘rsatilgan bo‘lsa, BIGO LIVE balansini 500 olmos deb hisoblash uchun asos yo‘q. Hisobda tegishli ilovaning o‘zidagi qiymat qatnashadi.</p>
      <h2 id="320-olmosning-somdagi-qiymatini-bilish">320 olmosning so‘mdagi qiymatini bilish mumkinmi?</h2>
      <p>500 − 180 = 320 hisobidan so‘mdagi summani aniqlab bo‘lmaydi. Bu amal ikkita olmos miqdori orasidagi farqni ko‘rsatadi.</p>
      <p>Olmosning puldagi qiymatini aniqlash uchun tegishli narx ma’lumoti ham kerak. 320 olmosning O‘zbekistondagi amaldagi so‘m qiymati ushbu maqolada tasdiqlanmagan.</p>
      <p>BIGO LIVE’ning virtual sovg‘alar haqidagi qo‘llanmasi Diamond ilovaning ichki valyutasi ekanini va sovg‘a narxi qayerda yozilishini tushuntiradi. Undagi ma’lumotlardan O‘zbekiston uchun aniq so‘m narxini chiqarib bo‘lmaydi.</p>
      <p>Quyidagi jadval misoldagi sonlarning har biri nimani bildirishini ko‘rsatadi.</p>
      <CompareTable
        headers={["Qiymat", "Ma’nosi"]}
        rows={[
          ["500 olmos", "Sovg‘aning shartli narxi"],
          ["180 olmos", "Misoldagi mavjud balans"],
          ["320 olmos", "Hisoblangan farq"],
          ["So‘mdagi qiymat", "Tasdiqlangan narx ma’lumoti kerak"],
        ]}
      />
      <Notice label={"500 − 180 = 320 olmos"}>Bu shartli misolda sovg‘a narxi va hamyon balansi orasidagi farq aniq. Muayyan sovg‘aning hozirgi nomi, narxi va olmosning so‘mdagi qiymati esa alohida ma’lumot talab qiladi.</Notice>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://www.bigo.tv/blog/bigo-live-virtual-gifts", label: "How to Send Gifts on Bigo Live: Step-by-Step" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Sovg‘a 500 olmos, menda 180 bor. Qaysi paketni tanlay?", answer: "Hisob bo‘yicha 320 olmos yetishmaydi. Aynan 320 olmoslik paket mavjudligi tasdiqlanmagan, xarid uchun paket tavsiya qilinmaydi." },
  { question: "BIGO LIVE’da sovg‘a qancha olmos turishini qayerdan bilaman?", answer: "Efirdagi sovg‘alar panelida har bir buyumning tagida Diamond hisobidagi qiymati yoziladi. Kerakli sovg‘aga tegishli raqamga qarang." },
  { question: "Diamond bilan almazning farqi bormi?", answer: "BIGO LIVE haqida gap ketganda ikkala atama ham bir xil virtual valyutaga tegishli. O‘zbekcha nomi olmos." },
  { question: "BIGO LIVE’da olmos balansim qayerda ko‘rinadi?", answer: "Ilovadagi Me bo‘limidan Wallet’ni oching. Hamyondagi olmos miqdori hisob uchun kerak bo‘ladigan balansdir." },
  { question: "500 olmoslik sovg‘aga 320 olmosim bo‘lsa, qancha yetmaydi?", answer: "180 olmos kamlik qiladi. Tekshirish uchun 320 ga 180 ni qo‘shing, natija 500 bo‘ladi." },
  { question: "Balans sovg‘a narxiga teng bo‘lsa, qoldiq qancha?", answer: "Hisoblangan qoldiq nolga teng. Masalan, 500 olmosdan 500 olmosni ayirganda hech narsa ortmaydi." },
  { question: "Sovg‘a 500 olmos, balansim 1 000 olmos bo‘lsa, qancha ortadi?", answer: "Shartli hisobda 500 olmos ortadi. Qoldiqni topish uchun 1 000 dan 500 ni ayirasiz." },
  { question: "BIGO LIVE’da 500 olmoslik sovg‘aning nomi nima?", answer: "Aynan 500 olmos turadigan muayyan sovg‘aning nomi tasdiqlanmagan. Bu qiymat maqolada hisoblash misoli sifatida keltirilgan." },
  { question: "320 BIGO Diamond necha so‘m bo‘ladi?", answer: "320 olmosning joriy so‘m narxi tasdiqlanmagan. Olmosdagi farqni bilishning o‘zi uning puldagi qiymatini aniqlash uchun yetarli emas." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если подарок стоит 500 алмазов, а в кошельке есть 180, вам <b>не хватает 320 алмазов</b>. Узнать стоимость подарка в BIGO LIVE можно по цифре под его изображением. В нашем примере 500 и 180 — условные значения. Точный результат зависит от текущей цены подарка и вашего баланса.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#bigo-gift-qancha-almaz-deganda", label: "В чём измеряется стоимость подарка в BIGO LIVE?" },
          { href: "#bigo-liveda-diamond-olmos-va", label: "Diamond, Diamonds и алмазы в BIGO LIVE — одно и то же?" },
          { href: "#sovga-narxini-qayerdan-korish-mumkin", label: "Где посмотреть цену подарка в BIGO LIVE?" },
          { href: "#500-olmoslik-sovgaga-180-olmos", label: "Сколько не хватает на подарок за 500 алмазов, если есть 180?" },
          { href: "#balans-ozgarsa-hisob-qanday-chiqadi", label: "Как меняется результат при разном балансе?" },
          { href: "#kalkulyatorda-manfiy-son-chiqsa-bu", label: "Почему калькулятор показывает отрицательное число?" },
          { href: "#olmos-miqdorini-hisoblashda-qanday-xatolar", label: "Какие ошибки встречаются при расчёте количества алмазов?" },
          { href: "#320-olmosning-somdagi-qiymatini-bilish", label: "Можно ли узнать, сколько стоят 320 алмазов в сумах?" },
        ]}
      />
      <h2 id="bigo-gift-qancha-almaz-deganda">В чём измеряется стоимость подарка в BIGO LIVE?</h2>
      <p>У каждого виртуального подарка в BIGO LIVE есть своя цена. Она указана во внутренней валюте приложения — Diamonds. По-русски её обычно называют алмазами.</p>
      <p>В <a href={"https://www.bigo.tv/blog/bigo-live-virtual-gifts"} target="_blank" rel="noopener noreferrer">руководстве BIGO LIVE по виртуальным подаркам</a> объясняется, где именно отображается стоимость каждого предмета.</p>
      <Notice label={"Важно"}>«The price in Diamonds is displayed directly beneath each item.»</Notice>
      <p>В переводе на русский это означает, что цена в алмазах указана непосредственно под каждым подарком. Информация проверена 22 декабря 2026 года.</p>
      <p>При расчёте стоимости подарка вам встретятся три величины.</p>
      <ul>
        <li><b>Цена подарка</b> — количество алмазов, указанное под изображением одного подарка.</li>
        <li><b>Текущий баланс</b> — количество алмазов, которое сейчас есть на вашем счёте.</li>
        <li><b>Недостающее количество</b> — разница между ценой подарка и балансом, если алмазов на счёте недостаточно.</li>
      </ul>
      <p>Допустим, подарок стоит 500 алмазов. У двух пользователей с разными балансами получатся разные результаты. Если у первого есть 180 алмазов, ему не хватает 320. Если у второго на счёте 450 алмазов, ему не хватает всего 50.</p>
      <p>В обоих случаях стоимость подарка одинакова. Разница в расчётах возникает из-за количества алмазов в кошельке каждого пользователя.</p>
      <h2 id="bigo-liveda-diamond-olmos-va">Diamond, Diamonds и алмазы в BIGO LIVE — одно и то же?</h2>
      <p>Diamond — английское название единицы виртуальной валюты BIGO LIVE. Во множественном числе пишется Diamonds. В русскоязычных поисковых запросах также встречается слово «алмазы», а на узбекском эту валюту называют olmos.</p>
      <p>Например, 180 Diamonds и 180 алмазов обозначают одно и то же количество. Для пересчёта между ними курс обмена не нужен.</p>
      <p>В англоязычных материалах <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">официального блога BIGO LIVE</a> можно встретить следующие обозначения.</p>
      <CompareTable
        headers={["Термин", "Значение на русском"]}
        rows={[
          ["Gift", "Подарок"],
          ["Diamond", "Алмаз"],
          ["Diamonds", "Алмазы"],
          ["Price", "Цена"],
          ["Balance", "Текущий баланс счёта"],
          ["Wallet", "Кошелёк"],
        ]}
      />
      <p>Когда сравниваете стоимость подарка с балансом кошелька, убедитесь, что оба значения указаны в алмазах.</p>
      <p>Предположим, под подарком указано 500 Diamonds, а в кошельке отображается 180 Diamonds. Эти числа можно сразу вычесть одно из другого.</p>
      <p>Если одно из значений указано в сумах, таким способом определить разницу в алмазах не получится. Сумы и Diamonds — разные единицы расчёта. Для перевода одной величины в другую нужны дополнительные сведения о цене.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="sovga-narxini-qayerdan-korish-mumkin">Где посмотреть цену подарка в BIGO LIVE?</h2>
      <p>Во время прямого эфира в BIGO LIVE на панели подарков под каждым предметом отображается число. Оно показывает стоимость этого предмета в алмазах.</p>
      <p>Если рядом расположено несколько подарков, обратите внимание на то, к какому изображению относится каждая цифра. Даже если случайно взять цену соседнего предмета, результат расчёта изменится.</p>
      <p>Представим, что на панели рядом расположены три подарка с разной стоимостью. Для примера возьмём баланс в 180 алмазов и сравним его с каждой ценой.</p>
      <CompareTable
        headers={["Подарок", "Цена под изображением", "Разница при балансе 180 алмазов"]}
        rows={[
          ["Первый подарок", "100 алмазов", "Останется 80 алмазов"],
          ["Второй подарок", "300 алмазов", "Не хватает 120 алмазов"],
          ["Третий подарок", "500 алмазов", "Не хватает 320 алмазов"],
        ]}
      />
      <p>Все подарки и цены в таблице условные. Они приведены для наглядности и не отражают актуальный каталог BIGO LIVE.</p>
      <p>Цифры на панели подарков легко перепутать с балансом кошелька. Например, если под двумя изображениями стоят числа 180 и 500, оба значения могут обозначать стоимость разных подарков.</p>
      <p>Чтобы узнать, сколько алмазов есть на вашем счёте, нужны данные из кошелька. В BIGO LIVE он находится в разделе <b>Me → Wallet</b>.</p>
      <h2 id="500-olmoslik-sovgaga-180-olmos">Сколько не хватает на подарок за 500 алмазов, если есть 180?</h2>
      <p>Если стоимость подарка превышает количество алмазов в кошельке, достаточно вычесть из цены текущий баланс.</p>
      <p><b>Цена подарка − баланс кошелька = количество недостающих алмазов.</b></p>
      <p>Возьмём условный подарок стоимостью 500 алмазов. В кошельке на момент расчёта есть 180 алмазов.</p>
      <Steps>
        <Step title={"Определите цену подарка"}>в нашем примере один подарок стоит 500 алмазов.</Step>
        <Step title={"Запишите текущий баланс"}>на счёте есть 180 алмазов.</Step>
        <Step title={"Вычтите баланс из цены"}>500 − 180 = 320.</Step>
        <Step title={"Проверьте результат"}>180 + 320 = 500.</Step>
      </Steps>
      <p>Получается, что разница между стоимостью подарка и имеющимся балансом составляет <b>320 алмазов</b>.</p>
      <h3>Как посчитать в уме без калькулятора</h3>
      <p>От 180 до 200 не хватает 20 алмазов. От 200 до 500 — ещё 300 алмазов.</p>
      <p>Теперь сложим полученные значения.</p>
      <p>20 + 300 = 320 алмазов.</p>
      <p>Так считать особенно удобно, когда исходные числа заканчиваются на ноль. По тому же принципу можно определить разницу между 270 и 500 алмазами.</p>
      <p>Чтобы получить 300 из 270, нужно прибавить 30. От 300 до 500 остаётся ещё 200. Общая разница составит 30 + 200 = 230 алмазов.</p>
      <h3>Что означают полученные 320 алмазов?</h3>
      <p>Число 320 в нашем примере показывает, сколько алмазов недостаёт с учётом текущего баланса. Полная стоимость подарка по-прежнему составляет 500 алмазов.</p>
      <p>Из этого расчёта также нельзя сделать вывод, что существует пакет ровно на 320 алмазов. Размер пакета, стоимость подарка и разница между ценой и балансом — три отдельные величины.</p>
      <h2 id="balans-ozgarsa-hisob-qanday-chiqadi">Как меняется результат при разном балансе?</h2>
      <p>Оставим условную стоимость одного подарка равной 500 алмазам. Посмотрим, сколько алмазов будет недоставать или сколько останется при разных суммах в кошельке.</p>
      <p>Все значения в таблице указаны в алмазах.</p>
      <CompareTable
        headers={["Текущий баланс", "Сколько не хватает", "Сколько останется"]}
        rows={[
          ["0", "500", "0"],
          ["100", "400", "0"],
          ["180", "320", "0"],
          ["250", "250", "0"],
          ["320", "180", "0"],
          ["450", "50", "0"],
          ["500", "0", "0"],
          ["550", "0", "50"],
          ["1 000", "0", "500"],
        ]}
      />
      <h3>Баланс меньше стоимости подарка</h3>
      <p>Если на счёте есть 450 алмазов, для расчёта используем уже знакомую формулу. Получаем 500 − 450 = 50 алмазов. Именно столько не хватает до полной стоимости подарка.</p>
      <p>Вернёмся к первоначальному примеру с балансом 180 алмазов. Теперь в кошельке на 270 алмазов больше. На столько же уменьшилось количество недостающих алмазов — с 320 до 50.</p>
      <h3>Баланс равен стоимости подарка</h3>
      <p>500 − 500 = 0.</p>
      <p>В этом случае количество алмазов в кошельке точно совпадает со стоимостью подарка. По расчёту алмазов хватает ровно на один такой подарок, а остаток равен нулю.</p>
      <h3>Баланс больше стоимости подарка</h3>
      <p>Предположим, в кошельке есть 550 алмазов. Чтобы узнать остаток, вычтем стоимость подарка из имеющегося баланса.</p>
      <p>550 − 500 = 50 алмазов.</p>
      <p>Таким образом, расчётный остаток на счёте составит 50 алмазов.</p>
      <h2 id="kalkulyatorda-manfiy-son-chiqsa-bu">Почему калькулятор показывает отрицательное число?</h2>
      <p>При вычитании баланса кошелька из цены подарка результат может быть положительным, отрицательным или равным нулю. Чтобы правильно понять полученное число, посмотрите, в каком порядке вы ввели значения.</p>
      <CompareTable
        headers={["Расчёт", "Результат", "Что он означает"]}
        rows={[
          ["500 − 180", "320", "Не хватает 320 алмазов"],
          ["500 − 500", "0", "Цена и баланс совпадают"],
          ["500 − 550", "−50", "Останется 50 алмазов"],
        ]}
      />
      <p>Например, результат −50 на калькуляторе не означает, что на вашем счёте BIGO LIVE образовался долг. Знак минус появился потому, что вы вычли большее число из меньшего.</p>
      <p>Чтобы получить положительное значение остатка, поменяйте числа местами.</p>
      <p><b>Баланс кошелька − цена подарка = остаток.</b></p>
      <p>Эта формула подходит для случаев, когда количество алмазов на счёте равно стоимости подарка или превышает её.</p>
      <p>Если вы записываете результаты расчётов, добавляйте рядом с числом пометку «не хватает» или «останется». Иначе через некоторое время будет сложно вспомнить, что означала запись «50 алмазов» — недостающее количество или остаток в кошельке.</p>
      <h2 id="olmos-miqdorini-hisoblashda-qanday-xatolar">Какие ошибки встречаются при расчёте количества алмазов?</h2>
      <h3>Принимают полную стоимость подарка за недостающую сумму</h3>
      <p>Если подарок стоит 500 алмазов, можно по ошибке решить, что именно столько и не хватает. При таком расчёте остаются без внимания 180 алмазов, которые уже есть в кошельке.</p>
      <p>С учётом имеющегося баланса разница в нашем примере составляет 320 алмазов.</p>
      <p>Полная стоимость подарка совпадает с недостающим количеством только в том случае, когда на счёте совсем нет алмазов.</p>
      <h3>Используют старые данные о балансе</h3>
      <p>Допустим, раньше в кошельке было 180 алмазов. При следующей проверке на счёте отображается уже 320 алмазов.</p>
      <p>Для условного подарка стоимостью 500 алмазов получатся два разных результата.</p>
      <ul>
        <li>При прежнем балансе не хватает 500 − 180 = 320 алмазов.</li>
        <li>При новом балансе не хватает 500 − 320 = 180 алмазов.</li>
      </ul>
      <p>Разница между результатами составляет 140 алмазов. Поэтому полезно знать, какой именно баланс использовался при расчёте и когда его проверяли.</p>
      <h3>Путают цену одного подарка с общей стоимостью</h3>
      <p>Если условная цена одного подарка составляет 500 алмазов, два таких подарка вместе стоят 1 000 алмазов.</p>
      <p>Число под изображением показывает индивидуальную стоимость предмета. При расчёте общей стоимости нескольких одинаковых подарков учитывается и их количество.</p>
      <h3>Складывают балансы из разных приложений</h3>
      <p>BIGO LIVE и Likee — отдельные приложения. У каждого из них собственный баланс.</p>
      <p>Например, если в одном приложении отображается 180 алмазов, а в другом — 320, это не означает, что на счёте BIGO LIVE есть 500 алмазов. Для расчёта стоимости подарка в BIGO LIVE учитывается баланс кошелька именно этого приложения.</p>
      <h2 id="320-olmosning-somdagi-qiymatini-bilish">Можно ли узнать, сколько стоят 320 алмазов в сумах?</h2>
      <p>По формуле 500 − 180 = 320 определить стоимость в сумах нельзя. Результат показывает только разницу между двумя количествами алмазов.</p>
      <p>Чтобы узнать денежный эквивалент, нужны дополнительные сведения о цене. Актуальная стоимость 320 алмазов BIGO LIVE в узбекских сумах для этой статьи не подтверждена.</p>
      <p>В руководстве BIGO LIVE по виртуальным подаркам объясняется, что Diamonds служат внутренней валютой приложения и где отображается стоимость каждого подарка. Приведённых там сведений недостаточно, чтобы рассчитать точную цену алмазов в сумах для Узбекистана.</p>
      <p>В таблице собраны все значения из нашего примера и их смысл.</p>
      <CompareTable
        headers={["Значение", "Что оно означает"]}
        rows={[
          ["500 алмазов", "Условная стоимость подарка"],
          ["180 алмазов", "Текущий баланс в примере"],
          ["320 алмазов", "Рассчитанная разница"],
          ["Стоимость в сумах", "Нужны подтверждённые данные о цене"],
        ]}
      />
      <Notice label={"500 − 180 = 320 алмазов"}>В этом условном примере разница между ценой подарка и балансом кошелька известна точно. Название конкретного подарка, его актуальная стоимость и денежный эквивалент алмазов требуют отдельной проверки.</Notice>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://www.bigo.tv/blog/bigo-live-virtual-gifts", label: "How to Send Gifts on Bigo Live: Step-by-Step" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Подарок стоит 500 алмазов, а у меня есть 180. Какой пакет выбрать?", answer: "По расчёту вам не хватает 320 алмазов. Наличие пакета ровно на 320 алмазов не подтверждено, поэтому рекомендовать конкретный пакет на основании этого примера нельзя." },
  { question: "Где узнать, сколько алмазов стоит подарок в BIGO LIVE?", answer: "На панели подарков во время эфира стоимость каждого предмета указана в Diamonds под его изображением. Посмотрите на цифру под интересующим вас подарком." },
  { question: "Есть ли разница между Diamond и алмазом?", answer: "В BIGO LIVE оба слова обозначают одну и ту же виртуальную валюту. Diamond — английское название, а «алмаз» — русское." },
  { question: "Где отображается мой баланс алмазов в BIGO LIVE?", answer: "В приложении кошелёк находится в разделе Me → Wallet. Указанное там количество алмазов используется для сравнения со стоимостью подарка." },
  { question: "Сколько не хватает на подарок за 500 алмазов, если у меня есть 320?", answer: "Не хватает 180 алмазов. Проверить результат можно сложением — 320 + 180 = 500." },
  { question: "Сколько останется, если баланс равен цене подарка?", answer: "Расчётный остаток будет нулевым. Если на счёте 500 алмазов и подарок стоит столько же, разница равна нулю." },
  { question: "Сколько останется от 1 000 алмазов, если подарок стоит 500?", answer: "По условиям примера останется 500 алмазов. Из первоначального баланса в 1 000 алмазов вычитается стоимость подарка — 500." },
  { question: "Как называется подарок за 500 алмазов в BIGO LIVE?", answer: "Название конкретного подарка с такой актуальной ценой не подтверждено. Стоимость в 500 алмазов выбрана для примера расчёта." },
  { question: "Сколько стоят 320 BIGO Diamonds в сумах?", answer: "Подтверждённых данных о текущей стоимости 320 алмазов в сумах нет. Одного расчёта разницы между ценой подарка и балансом для определения денежной суммы недостаточно." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If a gift costs 500 Diamonds and you have 180 in your wallet, <b>you’re 320 Diamonds short</b>. BIGO LIVE displays each gift’s price directly below it. The figures 500 and 180 are hypothetical examples. The actual difference depends on the gift’s current price and your available Diamond balance.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#bigo-gift-qancha-almaz-deganda", label: "What does a BIGO LIVE gift price mean?" },
          { href: "#bigo-liveda-diamond-olmos-va", label: "Do Diamond, olmos and almaz mean the same thing?" },
          { href: "#sovga-narxini-qayerdan-korish-mumkin", label: "Where can you see the price of a BIGO LIVE gift?" },
          { href: "#500-olmoslik-sovgaga-180-olmos", label: "How many Diamonds are you short if a gift costs 500 and you have 180?" },
          { href: "#balans-ozgarsa-hisob-qanday-chiqadi", label: "How does your Diamond balance affect the calculation?" },
          { href: "#kalkulyatorda-manfiy-son-chiqsa-bu", label: "What does a negative number on your calculator mean?" },
          { href: "#olmos-miqdorini-hisoblashda-qanday-xatolar", label: "What are the most common Diamond calculation mistakes?" },
          { href: "#320-olmosning-somdagi-qiymatini-bilish", label: "How much are 320 BIGO Diamonds worth in Uzbek soums?" },
        ]}
      />
      <h2 id="bigo-gift-qancha-almaz-deganda">What does a BIGO LIVE gift price mean?</h2>
      <p>Every virtual gift on BIGO LIVE has a price expressed in Diamonds, the app’s virtual currency. In Uzbek, Diamonds are commonly called “olmos.”</p>
      <p><a href={"https://www.bigo.tv/blog/bigo-live-virtual-gifts"} target="_blank" rel="noopener noreferrer">BIGO LIVE’s guide to virtual gifts</a> explains exactly where to find the price of each item.</p>
      <Notice label={"Important"}>“The price in Diamonds is displayed directly beneath each item.”</Notice>
      <p>The number underneath a gift tells you how many Diamonds that particular item costs. This information was verified on December 22, 2026.</p>
      <p>Three figures matter when comparing a gift’s price with your balance.</p>
      <ul>
        <li><b>Gift price</b> — the number of Diamonds displayed below a single gift.</li>
        <li><b>Available balance</b> — the number of Diamonds currently in your wallet.</li>
        <li><b>Diamond shortfall</b> — the amount by which the gift’s price exceeds your balance.</li>
      </ul>
      <p>Imagine two people looking at the same gift with a hypothetical price of 500 Diamonds. One has 180 Diamonds and is 320 short. The other has 450 Diamonds and is only 50 short.</p>
      <p>The gift costs the same in both examples. Each person gets a different result because they have different starting balances.</p>
      <h2 id="bigo-liveda-diamond-olmos-va">Do Diamond, olmos and almaz mean the same thing?</h2>
      <p>“Diamond” is the English name for BIGO LIVE’s virtual currency. The plural is “Diamonds.” You may also come across the word “almaz” in searches, particularly in Uzbekistan. It generally refers to the same currency.</p>
      <p>For example, 180 Diamonds and 180 olmos represent exactly the same amount. There’s no exchange rate involved in converting between these terms.</p>
      <p>When reading articles on <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">BIGO LIVE’s official blog</a>, you may encounter the following English terms and their Uzbek equivalents.</p>
      <CompareTable
        headers={["English term", "Uzbek meaning"]}
        rows={[
          ["Gift", "Sovg‘a"],
          ["Diamond", "Olmos"],
          ["Diamonds", "Olmoslar"],
          ["Price", "Narx"],
          ["Balance", "Hisobdagi mavjud miqdor"],
          ["Wallet", "Hamyon"],
        ]}
      />
      <p>When comparing a gift’s price with your wallet balance, make sure both figures are expressed in Diamonds.</p>
      <p>Suppose the number below a gift is 500 Diamonds and your balance reads 180 Diamonds. You can subtract one figure directly from the other because they use the same unit.</p>
      <p>If one figure is expressed in Uzbek soums, simple subtraction won’t give you the difference in Diamonds. Soums and Diamonds are separate units of value.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="sovga-narxini-qayerdan-korish-mumkin">Where can you see the price of a BIGO LIVE gift?</h2>
      <p>In the gift panel during a BIGO LIVE stream, the number directly beneath each item represents its price in Diamonds.</p>
      <p>When several gifts appear side by side, check which number belongs to which item. Reading the price of a neighboring gift can change your calculation considerably.</p>
      <p>Imagine a gift panel containing three items with the following hypothetical prices.</p>
      <CompareTable
        headers={["Gift", "Price shown below the gift", "Difference with a balance of 180 Diamonds"]}
        rows={[
          ["First gift", "100 Diamonds", "80 Diamonds left over"],
          ["Second gift", "300 Diamonds", "120 Diamonds short"],
          ["Third gift", "500 Diamonds", "320 Diamonds short"],
        ]}
      />
      <p>The gifts and prices in this table are examples for illustrating the calculation. They don’t represent BIGO LIVE’s current gift catalog.</p>
      <p>A common source of confusion is assuming that one of the numbers in the gift panel represents your wallet balance.</p>
      <p>For example, if you see 180 beneath one gift and 500 beneath another, both numbers could be individual gift prices. Neither figure necessarily tells you how many Diamonds you have.</p>
      <p>Your available Diamond balance comes from your wallet information. In BIGO LIVE, the wallet is located under <b>Me → Wallet</b>.</p>
      <h2 id="500-olmoslik-sovgaga-180-olmos">How many Diamonds are you short if a gift costs 500 and you have 180?</h2>
      <p>When a gift costs more Diamonds than your available balance, you can calculate the difference using simple subtraction.</p>
      <p><b>Gift price − Diamond balance = Diamond shortfall.</b></p>
      <p>In this example, the hypothetical gift price is 500 Diamonds and the wallet contains 180 Diamonds.</p>
      <Steps>
        <Step title={"Identify the gift price"}>a single gift costs 500 Diamonds in this example.</Step>
        <Step title={"Note the available balance"}>the wallet contains 180 Diamonds.</Step>
        <Step title={"Subtract the balance from the price"}>500 − 180 = 320.</Step>
        <Step title={"Check the result"}>180 + 320 = 500.</Step>
      </Steps>
      <p>The difference between the gift’s price and the available balance is <b>320 Diamonds</b>.</p>
      <h3>How to calculate the difference without a calculator</h3>
      <p>Start at 180 and count up to the next round number. Getting from 180 to 200 takes 20 Diamonds. Going from 200 to 500 takes another 300.</p>
      <p>Add those two amounts together.</p>
      <p>20 + 300 = 320 Diamonds.</p>
      <p>This approach is particularly convenient when the numbers end in zero. You can use the same method to find the difference between 270 and 500 Diamonds.</p>
      <p>The gap from 270 to 300 is 30 Diamonds. The gap from 300 to 500 is another 200. Together, they add up to 230 Diamonds.</p>
      <h3>What does the figure of 320 Diamonds represent?</h3>
      <p>In this example, 320 is the calculated shortfall. The full price of the gift remains 500 Diamonds.</p>
      <p>The calculation also provides no information about whether a package containing exactly 320 Diamonds exists. A package size, a gift’s listed price and the difference between that price and your balance are three separate figures.</p>
      <h2 id="balans-ozgarsa-hisob-qanday-chiqadi">How does your Diamond balance affect the calculation?</h2>
      <p>Let’s keep the hypothetical gift price fixed at 500 Diamonds and compare several starting balances. Depending on the amount in the wallet, there may be a shortfall, an exact match or a remaining balance.</p>
      <p>All figures in the table are expressed in Diamonds.</p>
      <CompareTable
        headers={["Available balance", "Diamonds short", "Diamonds left over"]}
        rows={[
          ["0", "500", "0"],
          ["100", "400", "0"],
          ["180", "320", "0"],
          ["250", "250", "0"],
          ["320", "180", "0"],
          ["450", "50", "0"],
          ["500", "0", "0"],
          ["550", "0", "50"],
          ["1 000", "0", "500"],
        ]}
      />
      <h3>When your balance is below the gift price</h3>
      <p>With 450 Diamonds in your wallet, the calculation is 500 − 450 = 50 Diamonds short.</p>
      <p>Compared with the original example of 180 Diamonds, the available balance has increased by 270. The shortfall has decreased by exactly the same amount, from 320 to 50 Diamonds.</p>
      <h3>When your balance matches the gift price</h3>
      <p>500 − 500 = 0.</p>
      <p>The gift price and the available balance are equal. The calculation shows zero Diamonds missing and zero Diamonds left over.</p>
      <h3>When your balance exceeds the gift price</h3>
      <p>Suppose the wallet contains 550 Diamonds. To calculate how many Diamonds would remain, subtract the gift price from the available balance.</p>
      <p>550 − 500 = 50 Diamonds.</p>
      <p>The calculated remaining balance in this example is 50 Diamonds.</p>
      <h2 id="kalkulyatorda-manfiy-son-chiqsa-bu">What does a negative number on your calculator mean?</h2>
      <p>Subtracting your wallet balance from the gift price can produce a positive number, a negative number or zero. The meaning depends on the order in which you enter the figures.</p>
      <CompareTable
        headers={["Calculation", "Result", "Meaning"]}
        rows={[
          ["500 − 180", "320", "320 Diamonds short"],
          ["500 − 500", "0", "The price and balance are equal"],
          ["500 − 550", "−50", "50 Diamonds left over"],
        ]}
      />
      <p>For example, seeing −50 on your calculator doesn’t mean you owe BIGO LIVE 50 Diamonds. The negative result appears because you subtracted a larger number from a smaller one.</p>
      <p>You can reverse the order of subtraction to express the remaining balance as a positive number.</p>
      <p><b>Diamond balance − gift price = remaining Diamonds.</b></p>
      <p>This formula applies when the available balance equals or exceeds the gift’s price.</p>
      <p>If you’re writing down your calculations, it helps to label each result with “short” or “left over.” Otherwise, a note containing only the number 50 could be difficult to interpret later.</p>
      <h2 id="olmos-miqdorini-hisoblashda-qanday-xatolar">What are the most common Diamond calculation mistakes?</h2>
      <h3>Confusing the full gift price with the shortfall</h3>
      <p>When a gift costs 500 Diamonds, overlooking the 180 Diamonds already in your wallet can lead you to assume the shortfall is also 500.</p>
      <p>The correct calculation includes your available balance. In the original example, that brings the shortfall down to 320 Diamonds.</p>
      <p>The full gift price and the shortfall are equal only when the wallet contains zero Diamonds.</p>
      <h3>Using an outdated wallet balance</h3>
      <p>Suppose your wallet previously showed 180 Diamonds. The next time you check, it shows 320 Diamonds.</p>
      <p>For a hypothetical gift priced at 500 Diamonds, the two balances produce different results.</p>
      <ul>
        <li>Using the earlier balance, 500 − 180 = 320 Diamonds short.</li>
        <li>Using the later balance, 500 − 320 = 180 Diamonds short.</li>
      </ul>
      <p>The difference between the two results is 140 Diamonds. Knowing when you recorded each balance helps explain why the calculations differ.</p>
      <h3>Confusing the price of one gift with the total</h3>
      <p>Two hypothetical gifts priced at 500 Diamonds each have a combined value of 1 000 Diamonds.</p>
      <p>The number beneath an individual item represents its unit price. When calculating the combined value of several items, the quantity also matters.</p>
      <h3>Adding balances from different apps</h3>
      <p>BIGO LIVE and Likee are separate applications with independent balances.</p>
      <p>For example, having 180 Diamonds in one app and 320 in the other doesn’t give you a BIGO LIVE balance of 500 Diamonds. Only the balance belonging to the relevant application counts in the calculation.</p>
      <h2 id="320-olmosning-somdagi-qiymatini-bilish">How much are 320 BIGO Diamonds worth in Uzbek soums?</h2>
      <p>The calculation 500 − 180 = 320 doesn’t establish a price in Uzbek soums. It gives you the numerical difference between two amounts expressed in Diamonds.</p>
      <p>Determining their monetary value requires separate pricing information. A current price in Uzbekistan for 320 Diamonds has not been verified for this article.</p>
      <p>BIGO LIVE’s guide to virtual gifts explains what Diamonds are and where gift prices appear in the app. That information alone is insufficient to establish an exact price in Uzbek soums.</p>
      <p>The following table summarizes what each figure in the example represents.</p>
      <CompareTable
        headers={["Value", "Meaning"]}
        rows={[
          ["500 Diamonds", "Hypothetical gift price"],
          ["180 Diamonds", "Available balance in the example"],
          ["320 Diamonds", "Calculated difference"],
          ["Value in Uzbek soums", "Requires verified pricing information"],
        ]}
      />
      <Notice label={"500 − 180 = 320 Diamonds"}>The difference between the gift price and the wallet balance is clear in this hypothetical example. The name and current price of a specific gift, along with its monetary value in Uzbek soums, require separate confirmation.</Notice>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://www.bigo.tv/blog/bigo-live-virtual-gifts", label: "How to Send Gifts on Bigo Live: Step-by-Step" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "A gift costs 500 Diamonds and I have 180. Which package should I choose?", answer: "The difference comes to 320 Diamonds. The availability of an exact 320-Diamond package hasn’t been verified, so no particular package is recommended." },
  { question: "How can I tell how many Diamonds a BIGO LIVE gift costs?", answer: "Each item in the live stream’s gift panel has a Diamond price displayed underneath it. The figure directly below the item is its individual price." },
  { question: "Is there a difference between Diamonds and almaz?", answer: "In the context of BIGO LIVE, both terms generally refer to the same virtual currency. The Uzbek word for it is “olmos.”" },
  { question: "Where can I see my BIGO LIVE Diamond balance?", answer: "Your Diamond balance appears in Wallet under the Me section of the app. That’s the figure used to calculate the difference between your balance and a gift’s price." },
  { question: "If a gift costs 500 Diamonds and I have 320, how many am I short?", answer: "You’re 180 Diamonds short. Adding 180 to your existing 320 gives you the full 500." },
  { question: "How many Diamonds are left when my balance equals the gift price?", answer: "The calculated remainder is zero. For example, subtracting a price of 500 Diamonds from a balance of 500 leaves nothing over." },
  { question: "How many Diamonds would remain from a balance of 1 000 if a gift costs 500?", answer: "The hypothetical remaining balance is 500 Diamonds. The calculation is 1 000 − 500 = 500." },
  { question: "What’s the name of the BIGO LIVE gift that costs 500 Diamonds?", answer: "A specific gift currently priced at exactly 500 Diamonds hasn’t been confirmed. The figure is used here as an example to illustrate the calculation." },
  { question: "How much do 320 BIGO Diamonds cost in Uzbek soums?", answer: "A current price for 320 Diamonds in Uzbek soums hasn’t been verified. Knowing the number of Diamonds alone is insufficient to determine their monetary value." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 290,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  keywords: ["bigo gift qancha almaz","bigo sovga uchun olmos","bigo diamond kalkulyator","BIGO LIVE sovg‘a narxi","500 olmosdan 180 olmosni ayirish","BIGO olmos balansini hisoblash","сколько алмазов стоит подарок в BIGO LIVE","калькулятор алмазов BIGO LIVE","сколько алмазов не хватает в Биго","стоимость подарков BIGO LIVE в алмазах"],
  howToSteps: [
    { name: "Sovg‘a narxini aniqlang", text: "misolda bitta sovg‘a 500 olmos turadi." },
    { name: "Balansni yozib oling", text: "mavjud olmos miqdori 180 ga teng." },
    { name: "Narxdan balansni ayiring", text: "500 − 180 = 320." },
    { name: "Natijani tekshiring", text: "180 + 320 = 500." },
  ],
  locales: {
    uz: {
      title: "BIGO LIVE sovg‘asi qancha olmos turadi? 500 olmos misoli",
      excerpt: "BIGO LIVE’da sovg‘a 500 olmos tursa, balansingizda 180 olmos bo‘lsa, 320 olmos yetishmaydi. Sovg‘a narxini qayerdan ko‘rish va mavjud olmos bilan farqini hisoblash tartibi.",
      metaTitle: "BIGO LIVE sovg‘asi qancha olmos turadi? 500 olmos misoli",
      metaDescription: "BIGO LIVE’da sovg‘a 500 olmos tursa, balansingizda 180 olmos bo‘lsa, 320 olmos yetishmaydi. Sovg‘a narxini qayerdan ko‘rish va mavjud olmos bilan farqini…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько стоит подарок в BIGO LIVE? Пример с 500 алмазами",
      excerpt: "Если подарок в BIGO LIVE стоит 500 алмазов, а на балансе есть 180, вам не хватает 320 алмазов. Разбираем, где посмотреть цену подарка и как рассчитать разницу.",
      metaTitle: "Сколько стоит подарок в BIGO LIVE? Пример с 500 алмазами",
      metaDescription: "Если подарок в BIGO LIVE стоит 500 алмазов, а на балансе есть 180, вам не хватает 320 алмазов. Разбираем, где посмотреть цену подарка и как рассчитать разницу.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "How Many Diamonds Is a BIGO LIVE Gift? A 500-Diamond Example",
      excerpt: "If a BIGO LIVE gift costs 500 Diamonds and your balance is 180, you’re 320 Diamonds short. Learn where gift prices appear and how to calculate the difference using your balance.",
      metaTitle: "How Many Diamonds Is a BIGO LIVE Gift? A 500-Diamond Example",
      metaDescription: "If a BIGO LIVE gift costs 500 Diamonds and your balance is 180, you’re 320 Diamonds short. Learn where gift prices appear and how to calculate the difference…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
