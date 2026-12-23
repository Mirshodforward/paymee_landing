import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "roblox-redeem-kod-telefonda-kiritish";

/**
 * Roblox redeem kod: telefonda qayerga kiritiladi?
 *
 * Qo‘lda yozilgan (2026-12-24).
 * Niyat: Roblox kodini olgan odam uni telefonda qayerga kiritishini va balans nega ko‘rinmayotganini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   https://en.help.roblox.com/hc/en-us/articles/115005566223
 *   https://en.help.roblox.com/hc/en-us/articles/360029697131
 *   https://en.help.roblox.com/hc/en-us/articles/203313380
 *   Do‘kondagi bo‘lim nomlari va kod chiqish vaqti: web.starstg.uz (jonli matnlar, uch tilda)
 */

const REDEEM_HELP = "https://en.help.roblox.com/hc/en-us/articles/115005566223";
const CREDIT_HELP = "https://en.help.roblox.com/hc/en-us/articles/360029697131";
const SAFETY_HELP = "https://en.help.roblox.com/hc/en-us/articles/203313380";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Brauzerni oching", text: "Chrome yoki Safari’da manzil qatoriga roblox.com/redeem deb o‘zingiz yozing. Chatda kelgan havolani bosmang: u soxta sahifaga olib borishi mumkin." },
  { name: "Akkauntingizga kiring", text: "Login va parolni faqat roblox.com’da yozing. Keyin akkaunt nomini tekshiring: kod aynan shu akkauntga tushadi." },
  { name: "Kodni maydonga qo‘ying", text: "Kodni xabardan nusxalab qo‘ying. Boshida yoki oxirida bo‘sh joy qolmasin. Qo‘lda yozsangiz, har bir belgini solishtiring." },
  { name: "Redeem tugmasini bosing", text: "Bir marta bosing va javobni kuting. Internet sekin bo‘lsa ham sahifani yopmang." },
  { name: "Tasdiq xabarini ko‘ring", text: "Kod qabul qilinsa, sahifada xabar chiqadi. Uni skrinshot qilib qo‘ying." },
  { name: "Balansni tekshiring", text: "Sahifani yangilang va Robux sonini ko‘ring. U o‘zgarmagan bo‘lsa, Redeem tugmasi ostidagi «Available Credit» qatoriga qarang." },
];

function UzAnswer() {
  return <p><b>Ilovaga emas, telefondagi brauzerga.</b> Chrome yoki Safari’da <b>roblox.com/redeem</b> sahifasini oching, akkauntingizga kiring, kodni yozing va Redeem tugmasini bosing. Roblox ilovasining ko‘pchilik versiyalarida kod kiritadigan joy yo‘q. Kod o‘tdi-yu, Robux ko‘rinmasa, balansni ham brauzerdan qidiring: Roblox Credit ilovada chiqmaydi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#qayerga", label: "Kod qaysi qurilmada qayerga kiritiladi?" },
          { href: "#qadamlar", label: "Telefonda kodni kiritish: 6 qadam" },
          { href: "#natija", label: "Kod nima berdi: Robux yoki Roblox Credit?" },
          { href: "#credit", label: "Credit’ni Robux’ga qanday aylantiraman?" },
          { href: "#xato", label: "Kod xato deb chiqsa, nimani tekshiraman?" },
          { href: "#korinmayapti", label: "Kod o‘tdi, lekin Robux ko‘rinmayapti" },
          { href: "#olish", label: "Roblox kodini so‘mda qayerdan olsa bo‘ladi?" },
          { href: "#xavfsizlik", label: "Kodni kimga ko‘rsatmaslik kerak?" },
        ]}
      />
      <h2 id="qayerga">Kod qaysi qurilmada qayerga kiritiladi?</h2>
      <p>Roblox’ning <a href={REDEEM_HELP} target="_blank" rel="noopener noreferrer">rasmiy yordam sahifasiga</a> ko‘ra, kod veb-brauzerda, roblox.com/redeem manzilida kiritiladi. Mobil ilovalarning ko‘pchiligida va o‘yin konsollarida bunday joy yo‘q. Shuning uchun ilovadan «Redeem» tugmasini qidirib vaqt ketkazmang.</p>
      <CompareTable
        headers={["Qayerdan kiryapsiz", "Kod kiritsa bo‘ladimi", "Nima qilasiz"]}
        rows={[
          ["Android telefondagi brauzer", "Ha", "Chrome’da roblox.com/redeem"],
          ["iPhone’dagi brauzer", "Ha", "Safari’da roblox.com/redeem"],
          ["Kompyuterdagi brauzer", "Ha", "Xuddi shu manzil"],
          ["Android’dagi oddiy Roblox ilovasi", "Yo‘q", "Brauzerga o‘ting"],
          ["iPhone va Samsung Galaxy ilovasi", "Faqat AQSHda", "O‘zbekistonda brauzerdan kiriting"],
          ["Xbox yoki PlayStation", "Yo‘q", "Telefon yoki kompyuter brauzeridan kiriting"],
        ]}
      />
      <p>Pul qurilmaga emas, akkauntga tushadi. Kodni kompyuterda kiritib, keyin o‘yinni telefonda ochsangiz ham bo‘laveradi.</p>
      <h2 id="qadamlar">Telefonda kodni kiritish: 6 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>Sahifadagi inglizcha tugmalar nimani bildiradi?</h3>
      <ul>
        <li><b>Redeem</b>: kodni tasdiqlab, akkauntga qo‘shish</li>
        <li><b>Available Credit</b>: akkauntdagi ishlatilmagan pul</li>
        <li><b>Get Robux</b>: shu pulni Robux’ga almashtirish</li>
        <li><b>Convert Credit to Robux</b>: mayda qoldiqni almashtirish</li>
        <li><b>Buy</b> va <b>Cancel</b>: sotib olish va bekor qilish</li>
      </ul>
      <h3>Havola Roblox ilovasini ochib yuborsa</h3>
      <p>Telefonda Roblox o‘rnatilgan bo‘lsa, bosilgan havola brauzerda emas, ilovada ochilishi mumkin. Ilovadan chiqing, brauzerni o‘zingiz oching va manzilni qo‘lda yozing.</p>
      <h3>Kod bir nechta bo‘lsa</h3>
      <p>Ularni birma-bir kiriting. Roblox kartalar sonini cheklamaydi, lekin har safar bittasini qabul qiladi.</p>
      <h2 id="natija">Kod nima berdi: Robux yoki Roblox Credit?</h2>
      <p>Kartalar ikki xil bo‘ladi. Bir xili akkauntga darrov Robux qo‘shadi. Ikkinchisi Roblox Credit beradi, ya’ni akkaunt ichidagi pul balansini to‘ldiradi, Robux’ni esa keyin o‘zingiz olasiz. Ko‘p odam shu farqni bilmay, «kodim kuyib ketdi» deb o‘ylaydi.</p>
      <CompareTable
        headers={["Farqi", "Robux", "Roblox Credit"]}
        rows={[
          ["Bu nima", "O‘yin ichidagi valyuta", "Akkauntdagi pul balansi"],
          ["Qayerda ko‘rinadi", "Ilovada ham, brauzerda ham", "Faqat brauzerda"],
          ["Nimaga ketadi", "O‘yinlar va buyumlarga", "Robux olishga"],
          ["Keyin nima qilasiz", "Hech narsa, ishlataverasiz", "«Get Robux» tugmasini bosasiz"],
        ]}
      />
      <p>Roblox yozishicha, Amazon va Party Packs kartalari faqat Robux beradi. Karta boshqa davlatda chiqarilgan bo‘lsa ham xavotir olmang: kodlar butun dunyoda ishlaydi, qiymati akkauntingiz valyutasiga o‘zi o‘tadi.</p>
      <InlineCta text={"Roblox kartasini do‘kondan tanlang"} />
      <h2 id="credit">Credit’ni Robux’ga qanday aylantiraman?</h2>
      <p>Bu ish ham brauzerda qilinadi. <a href={CREDIT_HELP} target="_blank" rel="noopener noreferrer">Roblox qoidasiga</a> ko‘ra, Credit ilovada ko‘rinmaydi va u yerda ishlatib ham bo‘lmaydi.</p>
      <Steps>
        <Step title={"Redeem sahifasiga qayting"}>roblox.com/redeem’da tugma ostidagi «Available Credit» summasini ko‘ring.</Step>
        <Step title={"«Get Robux» tugmasini bosing"}>Sahifa balansingizga sig‘adigan eng katta paketni o‘zi tanlab turadi.</Step>
        <Step title={"Kerak bo‘lsa, paketni almashtiring"}>Kichikroq paket kerakmi? roblox.com/upgrades/robux sahifasidan tanlang.</Step>
        <Step title={"«Buy» tugmasini bosing"}>Tasdiqlash oynasi chiqadi. Ortib qolgan Credit’ga yana Robux taklif qilinsa, «Buy» uni ham almashtiradi, «Cancel» esa balansda qoldiradi.</Step>
        <Step title={"Mayda qoldiqni ham oling"}>Paketga yetmaydigan summa uchun «Convert Credit to Robux» tugmasi chiqadi. Bosgandan keyin sahifani yangilang.</Step>
      </Steps>
      <p>Bitta paketning yarmini Credit, yarmini karta bilan to‘lab bo‘lmaydi. Credit yetmasa, yana bitta kod kiriting yoki xaridni to‘liq boshqa usulda to‘lang.</p>
      <h2 id="xato">Kod xato deb chiqsa, nimani tekshiraman?</h2>
      <p>Ko‘pincha kod buzuq emas, undagi belgi noto‘g‘ri o‘qilgan bo‘ladi. Roblox avval quyidagi almashtirishlarni sinab ko‘rishni aytadi:</p>
      <ul>
        <li>0 (nol) o‘rniga O harfi</li>
        <li>1 (bir) o‘rniga bosh I harfi</li>
        <li>2 o‘rniga Z</li>
        <li>5 o‘rniga S</li>
        <li>6 o‘rniga G yoki Q</li>
        <li>8 o‘rniga B</li>
      </ul>
      <p>Yordam bermadimi? Yana uchta sababni ko‘ring: kod to‘liq nusxalanmagan, PIN o‘rniga kartaning seriya raqami yozilgan yoki kod avval boshqa akkauntga kiritib yuborilgan.</p>
      <p>Shundan keyin ham o‘tmasa, taxmin qilib qayta-qayta urinmang, sotuvchiga yozing. Kodni StarsPaymee’dan olgan bo‘lsangiz, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami va xato ko‘ringan ekran rasmini yuboring. Roblox yordamiga ham murojaat qilsa bo‘ladi. Ular akkaunt nomi, xarid sanasi va summasi, qayerdan olingani, davlat, PIN, seriya raqami, chek va xato rasmini so‘raydi. Rasm JPG yoki PNG bo‘lishi kerak.</p>
      <h2 id="korinmayapti">Kod o‘tdi, lekin Robux ko‘rinmayapti</h2>
      <p>Avval to‘rtta oddiy sababni tekshiring:</p>
      <ul>
        <li><b>Siz ilovaga qarayapsiz.</b> Credit u yerda chiqmaydi. Brauzerda roblox.com/redeem yoki sozlamalardagi Billing bo‘limini oching.</li>
        <li><b>Credit hali almashtirilmagan.</b> Robux o‘z-o‘zidan paydo bo‘lmaydi, «Get Robux» tugmasini bosish kerak.</li>
        <li><b>Sahifa eski holatda turibdi.</b> Robux soni sahifa yangilangach o‘zgaradi.</li>
        <li><b>Brauzerda boshqa akkaunt ochiq.</b> Akangiz yoki farzandingiz avval kirgan bo‘lsa, kod o‘sha akkauntga tushgan.</li>
      </ul>
      <p>To‘rtinchi holatni ortga qaytarish qiyin, chunki Roblox kartalar uchun pul qaytarmaydi. Shu sababli Redeem’ni bosishdan oldin akkaunt nomini o‘qib qo‘yish eng foydali odat.</p>
      <h2 id="olish">Roblox kodini so‘mda qayerdan olsa bo‘ladi?</h2>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da «Xaridni boshlash» tugmasini bosing. Bot shaxsiy kirish havolasini beradi, do‘kon brauzerda ochiladi. Bu havolani boshqalarga yubormang, u sizning profilingizga kiradi.</p>
      <ul>
        <li>«O‘yinlar» bo‘limidan Roblox’ni tanlang.</li>
        <li>Kerakli Robux sonini belgilang. Ro‘yxatda faqat hozir sotuvda bor kartalar turadi.</li>
        <li>To‘lov usulini tanlab, yakuniy summani ko‘ring va to‘lang.</li>
        <li>Kod odatda ikki daqiqa ichida chiqadi: to‘lov sahifasida ham, botdagi xabarda ham.</li>
      </ul>
      <p>Bitta buyurtma bitta kod beradi. Kod ikkinchi marta yuborilmaydi va qaytarib olinmaydi, shuning uchun botdagi xabarni o‘chirmang. Roblox parolingiz xaridning hech bir qadamida so‘ralmaydi.</p>
      <h3>To‘lashdan oldin uch narsani tekshiring</h3>
      <ul>
        <li>Roblox akkauntingizga kira olasizmi? Parolni unutgan bo‘lsangiz, avval uni tiklang.</li>
        <li>Kerakli son ro‘yxatda bormi? Bo‘lmasa, ikkita kichikroq karta oling va kodlarni ketma-ket kiriting.</li>
        <li>Yakuniy summa sizga to‘g‘ri keladimi? U to‘lov usuliga qarab o‘zgarishi mumkin.</li>
      </ul>
      <p>Birinchi marta olayotgan bo‘lsangiz, <Link href="/blog/robux-sotib-olish-ozbekistonda">Robux sotib olish qo‘llanmasidan</Link> boshlang. Qaysi paket cho‘ntagingizga mosligini <Link href="/blog/robux-narxi-paketlar-somda">Robux narxini so‘mda hisoblash</Link> maqolasida ko‘rasiz.</p>
      <h2 id="xavfsizlik">Kodni kimga ko‘rsatmaslik kerak?</h2>
      <p>Karta kodi naqd pulga o‘xshaydi: kim birinchi kiritsa, pul o‘shaniki bo‘ladi. Shuning uchun:</p>
      <ul>
        <li>kod ko‘ringan ekran rasmini guruhga yoki izohga tashlamang;</li>
        <li>«kodingizni tekshirib beraman» degan odamga bermang, u kodni o‘z akkauntiga kiritib oladi;</li>
        <li>«bepul Robux» va’da qilgan sahifaga login va parolingizni yozmang;</li>
        <li>akkauntga o‘z e-pochtangizni ulang va ikki bosqichli tekshiruvni yoqing.</li>
      </ul>
      <Notice label={"Muhim"}>Roblox xodimlari parol, brauzer cookie fayllari, ikki bosqichli tekshiruv kodi yoki zaxira kodlarini hech qachon so‘ramaydi. So‘ragan odam kim bo‘lsa ham, firibgar.</Notice>
      <p>Farzandingiz o‘ynasa, birinchi kodni birga kiriting. Qaysi akkaunt ochiq turganini ham, natijani ham o‘z ko‘zingiz bilan ko‘rasiz.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: REDEEM_HELP, label: "Roblox yordami: Gift Card va kodni kiritish" },
          { href: CREDIT_HELP, label: "Roblox yordami: Roblox Credit" },
          { href: SAFETY_HELP, label: "Roblox yordami: akkauntni himoyalash" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Roblox kodini ilovaning o‘zida kiritsa bo‘ladimi?", answer: "O‘zbekistonda yo‘q. Roblox yozishicha, ilova ichida kod kiritish faqat AQSHdagi iPhone va Samsung Galaxy foydalanuvchilariga ochilgan. Qolganlar roblox.com/redeem sahifasini brauzerda ochadi." },
  { question: "roblox.com/redeem ochilmayapti. Nima qilay?", answer: "Manzilni brauzer qatoriga qo‘lda yozing va boshqa brauzerda ham sinab ko‘ring. Sahifa JavaScript’siz ishlamaydi, shuning uchun u brauzer sozlamasida o‘chirilmagan bo‘lsin." },
  { question: "Boshqa davlatda sotilgan karta ishlaydimi?", answer: "Ha. Roblox kodlari butun dunyoda qabul qilinadi, qiymati esa akkauntingiz valyutasiga o‘zi o‘giriladi. Buning uchun VPN yoqish shart emas." },
  { question: "Bitta akkauntga nechta kod kiritsa bo‘ladi?", answer: "Istagancha. Faqat ularni bittadan kiritasiz: biri qabul qilingach, keyingisini yozing." },
  { question: "Credit bilan ilovada Robux olsam bo‘ladimi?", answer: "Yo‘q. Credit faqat brauzerda ishlaydi. Robux’ga aylantirib olganingizdan keyin uni ilovada bemalol sarflaysiz." },
  { question: "Kodni do‘stimga sovg‘a qilsam bo‘ladimi?", answer: "Ha, hali kiritilmagan bo‘lsa. Do‘stingiz uni o‘z akkauntida kiritadi. Kodni faqat unga, shaxsiy chatda yuboring." },
  { question: "Kodni noto‘g‘ri akkauntga kiritib qo‘ydim. Qaytarsa bo‘ladimi?", answer: "Roblox kartalar uchun pul qaytarmaydi. O‘sha akkaunt sizniki yoki tanishingizniki bo‘lsa, Robux’ni o‘sha yerda sarflash qoladi." },
  { question: "Kodni kiritish uchun parolimni sotuvchiga berishim kerakmi?", answer: "Yo‘q. Kodni roblox.com’da o‘zingiz kiritasiz. Parol so‘ragan sotuvchidan karta olmang." },
  { question: "Karta PIN’i va seriya raqami bir narsami?", answer: "Yo‘q. Redeem maydoniga PIN yoziladi. Seriya raqami esa kartani aniqlash uchun kerak, uni Roblox yordamiga yozganda so‘rashadi." },
  { question: "StarsPaymee’da kod kelmasa, nima qilaman?", answer: "To‘lov sahifasini va botdagi xabarlarni tekshiring. Bir necha daqiqada chiqmasa, buyurtma raqami va chekni @StarsPaymeeSupport’ga yuboring." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Откройте браузер", text: "В Chrome или Safari сами введите в адресной строке roblox.com/redeem. Не открывайте ссылку из чата: она может вести на поддельную страницу." },
  { name: "Войдите в свой аккаунт", text: "Вводите логин и пароль только на roblox.com. Затем проверьте имя аккаунта: код сработает именно для него." },
  { name: "Вставьте код", text: "Скопируйте код из сообщения и вставьте в поле без пробелов в начале и в конце. Если вводите вручную, сверьте каждый символ." },
  { name: "Нажмите Redeem", text: "Нажмите один раз и дождитесь ответа. Не закрывайте страницу, даже если интернет медленный." },
  { name: "Дождитесь подтверждения", text: "Если код принят, на странице появится сообщение. Сделайте скриншот." },
  { name: "Проверьте баланс", text: "Обновите страницу и посмотрите количество Robux. Если оно не изменилось, найдите строку Available Credit под кнопкой Redeem." },
];

function RuAnswer() {
  return <p><b>Не в приложении, а в браузере телефона.</b> Откройте в Chrome или Safari страницу <b>roblox.com/redeem</b>, войдите в аккаунт, введите код и нажмите Redeem. В большинстве версий приложения Roblox поля для кода нет. Если код принят, а Robux не видно, проверьте баланс тоже в браузере: Roblox Credit в приложении не отображается.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#qayerga", label: "Куда вводить код на разных устройствах" },
          { href: "#qadamlar", label: "Как ввести код на телефоне: 6 шагов" },
          { href: "#natija", label: "Что дал код: Robux или Roblox Credit?" },
          { href: "#credit", label: "Как превратить Credit в Robux" },
          { href: "#xato", label: "Код не подходит: что проверить" },
          { href: "#korinmayapti", label: "Код принят, но Robux не видно" },
          { href: "#olish", label: "Где купить код Roblox за сумы" },
          { href: "#xavfsizlik", label: "Кому нельзя показывать код" },
        ]}
      />
      <h2 id="qayerga">Куда вводить код на разных устройствах</h2>
      <p>По данным <a href={REDEEM_HELP} target="_blank" rel="noopener noreferrer">официальной справки Roblox</a>, код вводят в браузере на странице roblox.com/redeem. В большинстве мобильных приложений и на консолях такого раздела нет, поэтому не тратьте время на поиски кнопки Redeem в приложении.</p>
      <CompareTable
        headers={["Откуда заходите", "Можно ввести код?", "Что делать"]}
        rows={[
          ["Браузер на Android", "Да", "roblox.com/redeem в Chrome"],
          ["Браузер на iPhone", "Да", "roblox.com/redeem в Safari"],
          ["Браузер на компьютере", "Да", "Тот же адрес"],
          ["Обычное приложение Roblox на Android", "Нет", "Перейдите в браузер"],
          ["Приложение на iPhone и Samsung Galaxy", "Только в США", "В Узбекистане вводите код в браузере"],
          ["Xbox или PlayStation", "Нет", "Используйте браузер телефона или компьютера"],
        ]}
      />
      <p>Деньги зачисляются на аккаунт, а не на устройство. Можно ввести код на компьютере, а играть потом с телефона.</p>
      <h2 id="qadamlar">Как ввести код на телефоне: 6 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>Что значат английские кнопки на странице</h3>
      <ul>
        <li><b>Redeem</b>: подтвердить код и зачислить его на аккаунт</li>
        <li><b>Available Credit</b>: неиспользованные деньги на аккаунте</li>
        <li><b>Get Robux</b>: обменять эти деньги на Robux</li>
        <li><b>Convert Credit to Robux</b>: обменять мелкий остаток</li>
        <li><b>Buy</b> и <b>Cancel</b>: купить и отменить</li>
      </ul>
      <h3>Если ссылка открывает приложение Roblox</h3>
      <p>Когда на телефоне установлен Roblox, нажатая ссылка может открыться в нём, а не в браузере. Выйдите из приложения, откройте браузер сами и введите адрес вручную.</p>
      <h3>Если кодов несколько</h3>
      <p>Вводите их по одному. Roblox не ограничивает количество карт, но за один раз принимает только одну.</p>
      <h2 id="natija">Что дал код: Robux или Roblox Credit?</h2>
      <p>Карты бывают двух видов. Одни сразу добавляют на аккаунт Robux. Другие пополняют Roblox Credit, то есть денежный баланс внутри аккаунта, а Robux вы покупаете на него сами. Многие не знают об этой разнице и решают, что код «сгорел».</p>
      <CompareTable
        headers={["Разница", "Robux", "Roblox Credit"]}
        rows={[
          ["Что это", "Игровая валюта", "Денежный баланс аккаунта"],
          ["Где видно", "В приложении и в браузере", "Только в браузере"],
          ["На что тратится", "На игры и предметы", "На покупку Robux"],
          ["Что делать дальше", "Ничего, можно тратить", "Нажать Get Robux"],
        ]}
      />
      <p>Roblox уточняет, что карты Amazon и Party Packs дают только Robux. Если карту выпустили в другой стране, это не помеха: коды работают по всему миру, а сумма сама пересчитывается в валюту вашего аккаунта.</p>
      <InlineCta text={"Выберите карту Roblox в магазине"} />
      <h2 id="credit">Как превратить Credit в Robux</h2>
      <p>Это тоже делается в браузере. По <a href={CREDIT_HELP} target="_blank" rel="noopener noreferrer">правилам Roblox</a>, в приложении Credit не виден и потратить его там нельзя.</p>
      <Steps>
        <Step title={"Вернитесь на страницу Redeem"}>На roblox.com/redeem посмотрите сумму Available Credit под кнопкой.</Step>
        <Step title={"Нажмите Get Robux"}>Страница сама выберет самый большой пакет, на который хватает баланса.</Step>
        <Step title={"При необходимости смените пакет"}>Нужен поменьше? Выберите его на странице roblox.com/upgrades/robux.</Step>
        <Step title={"Нажмите Buy"}>Появится окно подтверждения. Если на остаток предложат ещё Robux, Buy потратит и его, а Cancel оставит на балансе.</Step>
        <Step title={"Заберите мелкий остаток"}>Для суммы, которой не хватает на пакет, есть кнопка Convert Credit to Robux. После нажатия обновите страницу.</Step>
      </Steps>
      <p>Оплатить половину пакета с Credit, а половину картой не получится. Если баланса мало, введите ещё один код или оплатите покупку целиком другим способом.</p>
      <h2 id="xato">Код не подходит: что проверить</h2>
      <p>Чаще всего код рабочий, просто один символ прочитали неправильно. Roblox советует сначала попробовать такие замены:</p>
      <ul>
        <li>0 (ноль) на букву O</li>
        <li>1 (единица) на заглавную I</li>
        <li>2 на Z</li>
        <li>5 на S</li>
        <li>6 на G или Q</li>
        <li>8 на B</li>
      </ul>
      <p>Не помогло? Проверьте ещё три причины: код скопирован не полностью, вместо PIN введён серийный номер карты или код уже активировали на другом аккаунте.</p>
      <p>Если и после этого код не принимается, не подбирайте его наугад, а напишите продавцу. Если покупали в StarsPaymee, отправьте в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> номер заказа и скриншот ошибки. Можно обратиться и в поддержку Roblox. Там попросят имя аккаунта, дату и сумму покупки, место покупки, страну, PIN, серийный номер, чек и скриншот ошибки в формате JPG или PNG.</p>
      <h2 id="korinmayapti">Код принят, но Robux не видно</h2>
      <p>Сначала проверьте четыре простые причины:</p>
      <ul>
        <li><b>Вы смотрите в приложении.</b> Credit там не отображается. Откройте в браузере roblox.com/redeem или раздел Billing в настройках.</li>
        <li><b>Credit ещё не обменяли.</b> Robux не появятся сами, нужно нажать Get Robux.</li>
        <li><b>Страница не обновилась.</b> Новое количество Robux видно после обновления.</li>
        <li><b>В браузере открыт другой аккаунт.</b> Если раньше входил брат или ребёнок, код ушёл на его аккаунт.</li>
      </ul>
      <p>Последний случай исправить трудно: деньги за подарочные карты Roblox не возвращает. Поэтому полезно каждый раз смотреть на имя аккаунта до нажатия Redeem.</p>
      <h2 id="olish">Где купить код Roblox за сумы</h2>
      <p>Откройте <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> и нажмите кнопку «Xaridni boshlash» («Начать покупки»). Бот пришлёт личную ссылку для входа, магазин откроется в браузере. Никому её не пересылайте: она открывает ваш профиль.</p>
      <ul>
        <li>В разделе «Игры» выберите Roblox.</li>
        <li>Укажите нужное количество Robux. В списке только те карты, которые сейчас есть в продаже.</li>
        <li>Выберите способ оплаты, проверьте итоговую сумму и оплатите.</li>
        <li>Код обычно приходит в течение двух минут: на странице оплаты и в сообщении бота.</li>
      </ul>
      <p>Один заказ даёт один код. Повторно его не отправляют и обратно не принимают, поэтому не удаляйте сообщение бота. Пароль от Roblox не нужен ни на одном шаге покупки.</p>
      <h3>Проверьте три вещи до оплаты</h3>
      <ul>
        <li>Можете ли вы войти в свой аккаунт Roblox? Если забыли пароль, сначала восстановите его.</li>
        <li>Есть ли нужное количество в списке? Если нет, возьмите две карты поменьше и введите коды по очереди.</li>
        <li>Устраивает ли вас итоговая сумма? Она может меняться в зависимости от способа оплаты.</li>
      </ul>
      <p>Покупаете впервые? Начните со статьи <Link href="/blog/robux-sotib-olish-ozbekistonda">как купить Robux в Узбекистане</Link>. Подобрать пакет под бюджет поможет <Link href="/blog/robux-narxi-paketlar-somda">расчёт цены Robux в сумах</Link>.</p>
      <h2 id="xavfsizlik">Кому нельзя показывать код</h2>
      <p>Код карты похож на наличные: деньги получает тот, кто ввёл его первым. Поэтому:</p>
      <ul>
        <li>не выкладывайте скриншот с кодом в группы и комментарии;</li>
        <li>не отдавайте код тому, кто обещает его «проверить»: он активирует его на своём аккаунте;</li>
        <li>не вводите логин и пароль на страницах с «бесплатными Robux»;</li>
        <li>привяжите к аккаунту свою почту и включите двухэтапную проверку.</li>
      </ul>
      <Notice label={"Важно"}>Сотрудники Roblox никогда не спрашивают пароль, файлы cookie браузера, код двухэтапной проверки и резервные коды. Кто бы их ни просил, это мошенник.</Notice>
      <p>Если играет ребёнок, введите первый код вместе. Вы сами увидите, какой аккаунт открыт и что получилось в итоге.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: REDEEM_HELP, label: "Справка Roblox: активация подарочных карт и кодов" },
          { href: CREDIT_HELP, label: "Справка Roblox: Roblox Credit" },
          { href: SAFETY_HELP, label: "Справка Roblox: защита аккаунта" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли ввести код Roblox прямо в приложении?", answer: "В Узбекистане нет. По данным Roblox, ввод кода внутри приложения открыт только пользователям iPhone и Samsung Galaxy в США. Остальные открывают roblox.com/redeem в браузере." },
  { question: "Страница roblox.com/redeem не открывается. Что делать?", answer: "Введите адрес вручную и попробуйте другой браузер. Страница не работает без JavaScript, поэтому он должен быть включён в настройках браузера." },
  { question: "Подойдёт ли карта, купленная в другой стране?", answer: "Да. Коды Roblox принимаются по всему миру, а сумма пересчитывается в валюту вашего аккаунта. VPN для этого не нужен." },
  { question: "Сколько кодов можно ввести на один аккаунт?", answer: "Сколько угодно, но по одному. Дождитесь, пока примут первый, и вводите следующий." },
  { question: "Можно ли купить Robux за Credit в приложении?", answer: "Нет, Credit работает только в браузере. Когда вы обменяете его на Robux, их можно свободно тратить в приложении." },
  { question: "Можно ли подарить код другу?", answer: "Да, если его ещё не активировали. Друг введёт код на своём аккаунте. Отправляйте его только в личном чате." },
  { question: "Я ввёл код не на том аккаунте. Можно вернуть?", answer: "Roblox не возвращает деньги за подарочные карты. Если это ваш второй аккаунт или аккаунт знакомого, остаётся потратить Robux там." },
  { question: "Нужно ли давать продавцу пароль, чтобы ввести код?", answer: "Нет. Вы сами вводите код на roblox.com. Не покупайте карту у того, кто просит пароль." },
  { question: "PIN карты и серийный номер — это одно и то же?", answer: "Нет. В поле Redeem вводят PIN. Серийный номер помогает опознать карту, его спрашивает поддержка Roblox." },
  { question: "Что делать, если код из StarsPaymee не пришёл?", answer: "Проверьте страницу оплаты и сообщения бота. Если кода нет несколько минут, отправьте номер заказа и чек в @StarsPaymeeSupport." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Open your browser", text: "Type roblox.com/redeem into the address bar in Chrome or Safari yourself. Do not follow a link from a chat: it may lead to a fake page." },
  { name: "Log in to your account", text: "Enter your login and password only on roblox.com. Then check the account name, because the code goes to that account." },
  { name: "Paste the code", text: "Copy the code from the message and paste it without spaces before or after it. If you type it by hand, compare every character." },
  { name: "Tap Redeem", text: "Tap once and wait for the answer. Keep the page open even if your connection is slow." },
  { name: "Look for the confirmation", text: "If the code is accepted, a message appears on the page. Take a screenshot of it." },
  { name: "Check your balance", text: "Refresh the page and look at your Robux. If the number has not changed, look for the Available Credit line under the Redeem button." },
];

function EnAnswer() {
  return <p><b>In your phone’s browser, not in the app.</b> Open <b>roblox.com/redeem</b> in Chrome or Safari, log in, enter the code and tap Redeem. Most versions of the Roblox app have no field for codes. If the code worked but you see no Robux, check the balance in the browser too: Roblox Credit does not show up in the app.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#qayerga", label: "Where to enter the code on each device" },
          { href: "#qadamlar", label: "How to redeem a code on your phone: 6 steps" },
          { href: "#natija", label: "What did the code give you: Robux or Roblox Credit?" },
          { href: "#credit", label: "How to turn Credit into Robux" },
          { href: "#xato", label: "The code is rejected: what to check" },
          { href: "#korinmayapti", label: "The code worked, but there are no Robux" },
          { href: "#olish", label: "Where to buy a Roblox code in soms" },
          { href: "#xavfsizlik", label: "Who should never see your code" },
        ]}
      />
      <h2 id="qayerga">Where to enter the code on each device</h2>
      <p>According to the <a href={REDEEM_HELP} target="_blank" rel="noopener noreferrer">official Roblox help page</a>, codes are redeemed in a web browser at roblox.com/redeem. Most mobile apps and all consoles have no such page, so do not waste time looking for a Redeem button in the app.</p>
      <CompareTable
        headers={["Where you are", "Can you redeem?", "What to do"]}
        rows={[
          ["Browser on Android", "Yes", "roblox.com/redeem in Chrome"],
          ["Browser on iPhone", "Yes", "roblox.com/redeem in Safari"],
          ["Browser on a computer", "Yes", "The same address"],
          ["Standard Roblox app on Android", "No", "Switch to the browser"],
          ["App on iPhone or Samsung Galaxy", "Only in the U.S.", "In Uzbekistan, use the browser"],
          ["Xbox or PlayStation", "No", "Use a phone or computer browser"],
        ]}
      />
      <p>The money goes to your account, not to the device. You can redeem the code on a computer and then play on your phone.</p>
      <h2 id="qadamlar">How to redeem a code on your phone: 6 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <h3>If the link opens the Roblox app</h3>
      <p>When Roblox is installed, a tapped link may open in the app instead of the browser. Leave the app, open the browser yourself and type the address.</p>
      <h3>If you have several codes</h3>
      <p>Enter them one at a time. Roblox does not limit the number of cards, but it accepts only one per attempt.</p>
      <h2 id="natija">What did the code give you: Robux or Roblox Credit?</h2>
      <p>There are two kinds of cards. Some add Robux to your account straight away. Others top up Roblox Credit, a money balance inside the account, and you then buy Robux with it yourself. Many people do not know the difference and think the code was lost.</p>
      <CompareTable
        headers={["Difference", "Robux", "Roblox Credit"]}
        rows={[
          ["What it is", "In-game currency", "Money balance on the account"],
          ["Where you see it", "In the app and the browser", "Only in the browser"],
          ["What you spend it on", "Games and items", "Buying Robux"],
          ["What to do next", "Nothing, just spend it", "Tap Get Robux"],
        ]}
      />
      <p>Roblox says Amazon and Party Packs cards give Robux only. A card issued in another country is fine: codes work worldwide, and the value converts to your account’s currency automatically.</p>
      <InlineCta text={"Choose a Roblox card in the store"} />
      <h2 id="credit">How to turn Credit into Robux</h2>
      <p>This also happens in the browser. Under <a href={CREDIT_HELP} target="_blank" rel="noopener noreferrer">Roblox’s rules</a>, you can neither see nor spend Credit in the app.</p>
      <Steps>
        <Step title={"Return to the Redeem page"}>At roblox.com/redeem, check the Available Credit amount under the button.</Step>
        <Step title={"Tap Get Robux"}>The page selects the largest package your balance can cover.</Step>
        <Step title={"Change the package if you need to"}>Want a smaller one? Choose it at roblox.com/upgrades/robux.</Step>
        <Step title={"Tap Buy"}>A confirmation window opens. If it offers more Robux for the remaining Credit, Buy converts that too, and Cancel keeps it on your balance.</Step>
        <Step title={"Use up the small remainder"}>For an amount too small for a package, there is a Convert Credit to Robux button. Refresh the page afterwards.</Step>
      </Steps>
      <p>You cannot pay for half of a package with Credit and half with a card. If your balance is too low, redeem another code or pay the full price another way.</p>
      <h2 id="xato">The code is rejected: what to check</h2>
      <p>Usually the code is fine and one character was misread. Roblox suggests trying these swaps first:</p>
      <ul>
        <li>0 (zero) to the letter O</li>
        <li>1 (one) to a capital I</li>
        <li>2 to Z</li>
        <li>5 to S</li>
        <li>6 to G or Q</li>
        <li>8 to B</li>
      </ul>
      <p>Still no luck? Check three more things: the code was not copied in full, the card’s serial number was entered instead of the PIN, or the code has already been used on another account.</p>
      <p>If it still fails, do not keep guessing. Contact the seller. If you bought it from StarsPaymee, send your order number and a screenshot of the error to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. You can also contact Roblox support. They ask for your username, the date, amount and place of purchase, your country, the PIN, the serial number, the receipt and a JPG or PNG screenshot of the error.</p>
      <h2 id="korinmayapti">The code worked, but there are no Robux</h2>
      <p>Check four simple reasons first:</p>
      <ul>
        <li><b>You are looking in the app.</b> Credit is not shown there. Open roblox.com/redeem or the Billing section of the settings in a browser.</li>
        <li><b>The Credit has not been converted.</b> Robux do not appear on their own. You need to tap Get Robux.</li>
        <li><b>The page is out of date.</b> The new Robux number shows after a refresh.</li>
        <li><b>Another account is open in the browser.</b> If your brother or child logged in earlier, the code went to their account.</li>
      </ul>
      <p>The last case is hard to undo, because Roblox does not refund gift cards. Reading the account name before you tap Redeem is the most useful habit here.</p>
      <h2 id="olish">Where to buy a Roblox code in soms</h2>
      <p>Open <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> and tap “Xaridni boshlash” (“Start shopping”). The bot sends you a personal login link, and the store opens in your browser. Do not forward the link, because it opens your profile.</p>
      <ul>
        <li>In the “Games” section, choose Roblox.</li>
        <li>Pick the number of Robux. The list shows only the cards in stock right now.</li>
        <li>Choose a payment method, check the total and pay.</li>
        <li>The code usually arrives within two minutes, both on the payment page and in the bot.</li>
      </ul>
      <p>One order gives one code. It is not sent twice and cannot be returned, so do not delete the bot’s message. Your Roblox password is not needed at any step.</p>
      <h3>Check three things before you pay</h3>
      <ul>
        <li>Can you log in to your Roblox account? If you forgot the password, reset it first.</li>
        <li>Is the amount you want on the list? If not, buy two smaller cards and redeem the codes one after the other.</li>
        <li>Does the final amount suit you? It can change with the payment method.</li>
      </ul>
      <p>Buying for the first time? Start with <Link href="/blog/robux-sotib-olish-ozbekistonda">how to buy Robux in Uzbekistan</Link>. To choose a package for your budget, see <Link href="/blog/robux-narxi-paketlar-somda">Robux prices in soms</Link>.</p>
      <h2 id="xavfsizlik">Who should never see your code</h2>
      <p>A card code works like cash: whoever enters it first gets the money. So:</p>
      <ul>
        <li>do not post a screenshot of the code in groups or comments;</li>
        <li>do not give it to someone who offers to “check” it, because they will redeem it on their own account;</li>
        <li>do not enter your login and password on “free Robux” pages;</li>
        <li>add your own email to the account and turn on 2-Step Verification.</li>
      </ul>
      <Notice label={"Important"}>Roblox staff never ask for your password, browser cookies, 2-Step Verification codes or backup codes. Anyone who does is a scammer.</Notice>
      <p>If your child plays, redeem the first code together. You will see for yourself which account is open and what the result is.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: REDEEM_HELP, label: "Roblox Help: redeeming gift cards and codes" },
          { href: CREDIT_HELP, label: "Roblox Help: Roblox Credit" },
          { href: SAFETY_HELP, label: "Roblox Help: keeping your account safe" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can I enter a Roblox code in the app itself?", answer: "Not in Uzbekistan. Roblox says in-app redemption is only open to iPhone and Samsung Galaxy users in the U.S. Everyone else opens roblox.com/redeem in a browser." },
  { question: "roblox.com/redeem will not open. What should I do?", answer: "Type the address by hand and try another browser. The page does not work without JavaScript, so make sure it is turned on in the browser settings." },
  { question: "Will a card sold in another country work?", answer: "Yes. Roblox codes are accepted worldwide, and the value converts to your account’s currency. You do not need a VPN for this." },
  { question: "How many codes can I redeem on one account?", answer: "As many as you like, one at a time. Wait until the first is accepted, then enter the next." },
  { question: "Can I buy Robux with Credit in the app?", answer: "No, Credit works only in a browser. Once you have turned it into Robux, you can spend them freely in the app." },
  { question: "Can I give the code to a friend?", answer: "Yes, if it has not been redeemed yet. Your friend enters it on their own account. Send it only in a private chat." },
  { question: "I redeemed the code on the wrong account. Can I get it back?", answer: "Roblox does not refund gift cards. If the account is yours or belongs to someone you know, the Robux can only be spent there." },
  { question: "Do I have to give the seller my password to redeem a code?", answer: "No. You enter the code on roblox.com yourself. Do not buy a card from anyone who asks for your password." },
  { question: "Are the card’s PIN and serial number the same thing?", answer: "No. The PIN goes into the Redeem field. The serial number identifies the card, and Roblox support may ask for it." },
  { question: "What if my code from StarsPaymee does not arrive?", answer: "Check the payment page and the bot’s messages. If there is no code after a few minutes, send your order number and receipt to @StarsPaymeeSupport." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 292,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Nuqtali qog‘oz xaltadan chiqib turgan qizil sovg‘a kartasi",
      ru: "Красная подарочная карта выглядывает из бумажного пакета в горошек",
      en: "Red gift card sticking out of a polka-dot paper bag",
    },
    credit: { label: "Shopify Partners / Burst", href: "https://www.shopify.com/stock-photos/photos/gift-card" },
  },
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keywords: ["roblox redeem kod","roblox kod kiritish","roblox kod qayerga kiritiladi","roblox gift card ishlatish","roblox redeem telefonda","roblox credit nima","robux ko‘rinmayapti","куда вводить код роблокс","как активировать код roblox на телефоне","roblox credit в robux","roblox redeem code on phone","where to redeem roblox gift card"],
  locales: {
    uz: {
      title: "Roblox redeem kod: telefonda qayerga kiritiladi?",
      excerpt: "Kodni Roblox ilovasidan qidirib o‘tirmang, u brauzerda kiritiladi. Olti qadam, kod xato chiqqanda tekshiriladigan belgilar va Robux ko‘rinmay qolganda balansni qayerdan topish kerakligi.",
      metaTitle: { absolute: "Roblox redeem kod: telefonda qayerga kiritiladi?" },
      metaDescription: "Roblox kodi ilovada emas, brauzerda roblox.com/redeem sahifasida kiritiladi. 6 qadam, xato kodni tekshirish va Roblox Credit’ni Robux’ga aylantirish.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "Roblox kartasini so‘mda oling",
      ctaBody: "Do‘konda «O‘yinlar» bo‘limidan Roblox’ni tanlang. Kod to‘lov sahifasida va botda chiqadi, Roblox paroli so‘ralmaydi.",
      faq: faqUz,
    },
    ru: {
      title: "Код Roblox на телефоне: куда вводить и что проверить",
      excerpt: "Не ищите поле для кода в приложении Roblox: его вводят в браузере. Шесть шагов, проверка символов, если код не подошёл, и где искать баланс, когда Robux не видно.",
      metaTitle: { absolute: "Код Roblox на телефоне: куда вводить и что проверить" },
      metaDescription: "Код Roblox вводят не в приложении, а в браузере на roblox.com/redeem. 6 шагов, что проверить, если код не подошёл, и как обменять Credit на Robux.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Купите карту Roblox за сумы",
      ctaBody: "В магазине откройте раздел «Игры» и выберите Roblox. Код появится на странице оплаты и в боте, пароль от Roblox не нужен.",
      faq: faqRu,
    },
    en: {
      title: "Roblox Code on Your Phone: Where to Enter It",
      excerpt: "Do not look for a code field in the Roblox app: codes are redeemed in a browser. Six steps, what to check when a code is rejected, and where to find your balance when Robux are missing.",
      metaTitle: { absolute: "Roblox Code on Your Phone: Where to Enter It" },
      metaDescription: "Roblox codes are redeemed at roblox.com/redeem in a browser, not in the app. Follow 6 steps, fix a rejected code and turn Roblox Credit into Robux.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Get a Roblox card in soms",
      ctaBody: "Open “Games” in the store and choose Roblox. The code appears on the payment page and in the bot. No Roblox password is needed.",
      faq: faqEn,
    },
  },
};
