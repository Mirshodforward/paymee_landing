import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "robux-narxi-paketlar-somda";

/**
 * Robux narxi qancha: 400, 800 va 1 000 Robux paketlarini so‘mda hisoblash
 *
 * Avtoblogyoz yasagan maqola (2026-12-11): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Roblox o‘yinchisi yoki ota-ona «robux narxi», «400 robux qancha som», «800 robux necha pul» deb qidiradi. U rasmiy paketlarning dollardagi narxini, 100 Robux tannarxini va 100 ming so‘mlik byudjetga qaysi paket sig‘ishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-11):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>100 ming so‘mga qaysi Robux paketi sig‘ishi @StarsPaymee_bot’dagi Roblox Gift Card nominallarining so‘mdagi narxiga bog‘liq: 100 000 so‘mdan oshmaydigan eng katta nominalni tanlaysiz, qoldiq yetsa kichikroq kartani qo‘shasiz. Robux narxi so‘mda qat’iy emas, shuning uchun roblox.com’dagi rasmiy narx bilan 100 Robux tannarxini solishtirasiz. Quyida formula, jadval va ishlangan misollar bor.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#robux-narxi-qayerda-korinadi-va", label: "Robux narxi qayerda ko‘rinadi va nega har kimda har xil chiqishi mumkin?" },
          { href: "#robux-narxi-jadvali-paket-yakuniy", label: "Robux narxi jadvali: paket, yakuniy summa va 100 Robux tannarxi" },
          { href: "#100-robux-tannarxini-qanday-hisoblaysiz", label: "100 Robux tannarxini qanday hisoblaysiz?" },
          { href: "#400-800-va-1-000", label: "400, 800 va 1 000 Robux qancha so‘m bo‘ladi?" },
          { href: "#rasmiy-sahifa-yoki-gift-card", label: "Rasmiy sahifa yoki Gift Card: qaysi yo‘lda hisob osonroq?" },
          { href: "#karta-qiymati-va-akkauntga-tushadigan", label: "Karta qiymati va akkauntga tushadigan Robux — farqi nimada?" },
          { href: "#100-ming-somim-bor-qaysi", label: "100 ming so‘mim bor: qaysi paket byudjetimga sig‘adi?" },
          { href: "#robuxni-somda-gift-card-orqali", label: "Robux’ni so‘mda Gift Card orqali qanday olasiz?" },
          { href: "#robux-narxini-hisoblashda-qanday-xatolar", label: "Robux narxini hisoblashda qanday xatolar ko‘p uchraydi?" },
        ]}
      />
      <h2 id="robux-narxi-qayerda-korinadi-va">Robux narxi qayerda ko‘rinadi va nega har kimda har xil chiqishi mumkin?</h2>
      <p>Rasmiy narxlar Roblox’ning <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux sotib olish sahifasida</a> turadi. Sahifani o‘z akkauntingiz bilan oching: unda paketlar ro‘yxati va har paketning narxi ko‘rsatiladi.</p>
      <p>2026-12-11 holatiga bu maqola rasmiy sahifadagi paketlar ro‘yxatini aynan iqtibos bilan tasdiqlay olmadi. Shuning uchun dollardagi raqamlar bu yerda berilmagan — ularni sahifadan o‘zingiz ko‘chirib olasiz. Pastdagi jadval aynan shu ish uchun tuzilgan.</p>
      <p>Narx turli odamda turlicha chiqishi mumkin. Buning sabablari:</p>
      <ul>
        <li><b>Qurilma.</b> Telefondagi ilova va kompyuterdagi brauzer bitta paketni boshqacha ko‘rsatishi mumkin. Bu maqolada tasdiqlanmagan, shuning uchun ikkalasini o‘zingiz solishtiring.</li>
        <li><b>To‘lov yo‘li.</b> Rasmiy sahifa, ilova do‘koni va Gift Card — uch xil yo‘l, har birida yakuniy summa boshqacha chiqishi mumkin.</li>
        <li><b>Akkaunt hududi.</b> Turli mamlakatdagi akkauntlarda narx bir xil bo‘lishi shart emas.</li>
      </ul>
      <p>Ba’zi yo‘llarda «ko‘proq Robux» berilishi haqidagi gaplar ham uchraydi. Bu maqolada ular tasdiqlanmagan. Faqat rasmiy sahifada yoki karta tavsifida yozilgan Robux soniga tayaning.</p>
      <p>Xarid yo‘llarini to‘liq bilmoqchi bo‘lsangiz, avval <Link href="/blog/robux-sotib-olish-ozbekistonda">Robux sotib olish O‘zbekistonda</Link> maqolasini o‘qing. Bu yerda faqat narx va hisob haqida gap boradi.</p>
      <h2 id="robux-narxi-jadvali-paket-yakuniy">Robux narxi jadvali: paket, yakuniy summa va 100 Robux tannarxi</h2>
      <p>Quyidagi jadval — solishtirish varaqasi. Uni daftarga yoki telefon eslatmasiga ko‘chiring va rasmiy sahifa hamda botdagi raqamlar bilan to‘ldiring. Unda ikki xil narx bor: rasmiy sahifadagi narx va botdagi Gift Card’ning so‘mdagi narxi. Ularni bir-biriga teng deb hisoblamang.</p>
      <CompareTable
        headers={["Robux paketi", "Rasmiy narx", "So‘mdagi yakuniy summa", "100 Robux tannarxi", "Tekshirilgan sana"]}
        rows={[
          ["400 Robux (sahifada bo‘lsa)", "roblox.com’dan ko‘chiring", "botda ko‘rsatiladi", "summa ÷ 400 × 100", "o‘zingiz yozasiz"],
          ["800 Robux (sahifada bo‘lsa)", "roblox.com’dan ko‘chiring", "botda ko‘rsatiladi", "summa ÷ 800 × 100", "o‘zingiz yozasiz"],
          ["1 000 Robux (sahifada bo‘lsa)", "roblox.com’dan ko‘chiring", "botda ko‘rsatiladi", "summa ÷ 1 000 × 100", "o‘zingiz yozasiz"],
          ["Sahifadagi boshqa paket", "roblox.com’dan ko‘chiring", "botda ko‘rsatiladi", "summa ÷ Robux soni × 100", "o‘zingiz yozasiz"],
        ]}
      />
      <Notice label={"Muhim"}>Maqola 2026-12-11 da tekshirildi: shu sanada rasmiy paketlar va narxlar tasdiqlanmadi. Raqamlarni o‘zingiz ko‘chiring va yoniga sanasini yozing — narx keyin o‘zgarishi mumkin.</Notice>
      <p>400, 800 yoki 1 000 Robux aynan shu miqdorda paket bo‘lib sotilishi ham tasdiqlanmagan. Sahifada boshqa miqdorlar chiqsa, jadvalga o‘shalarni yozing.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="100-robux-tannarxini-qanday-hisoblaysiz">100 Robux tannarxini qanday hisoblaysiz?</h2>
      <p>Tannarx — 100 Robux necha pulga tushishi. Paketlarning hajmi har xil bo‘lgani uchun ularni faqat shu ko‘rsatkich bilan halol solishtirish mumkin.</p>
      <Steps>
        <Step title={"Paketni tanlang"}>rasmiy sahifadagi Robux sonini (R) va narxini (P) yozib oling.</Step>
        <Step title={"Formulani qo‘llang"}>100 Robux tannarxi = P ÷ R × 100.</Step>
        <Step title={"Har paketni alohida hisoblang"}>katta paketni oldindan foydaliroq deb hisoblamang, raqamlarni yonma-yon qo‘ying.</Step>
        <Step title={"Tannarxi pastroq paketni belgilang"}>lekin u byudjetingizdan oshib ketmasin.</Step>
      </Steps>
      <p>Shartli misol (raqamlar o‘ylab qo‘yilgan, real narx emas): paket 600 Robux va 7 dollar tursin. Unda 100 Robux = 7 ÷ 600 × 100 ≈ 1,17 dollar.</p>
      <p>So‘mda ham shu formula ishlaydi: so‘mdagi summa ÷ Robux soni × 100. Botdagi Gift Card narxini shunday hisoblab, rasmiy narx bilan bir xil o‘lchovda solishtirasiz.</p>
      <h2 id="400-800-va-1-000">400, 800 va 1 000 Robux qancha so‘m bo‘ladi?</h2>
      <p>«400 robux qancha som» yoki «800 robux necha pul» degan savolga ikki yo‘l bilan javob topasiz.</p>
      <h3>Rasmiy narxni so‘mga o‘girish</h3>
      <p>Sahifadagi narx dollarda bo‘lsa, uni shu kungi kursga ko‘paytirasiz. Rasmiy kursni <a href={"https://cbu.uz"} target="_blank" rel="noopener noreferrer">O‘zbekiston Markaziy banki saytidan</a> oling. Dollarda to‘laganda bank konvertatsiya ustamasini qo‘shishi mumkin — buni o‘z bankingizdan aniqlang.</p>
      <p>Shartli misol: paket 7 dollar, kurs 12 000 so‘m (kurs ham shartli, bugungisini cbu.uz’dan oling). Hisob: 7 × 12 000 = 84 000 so‘m. Paket 600 Robux bo‘lsa, 100 Robux = 84 000 ÷ 600 × 100 = 14 000 so‘m. Bank ustamasi bo‘lsa, unga qo‘shiladi.</p>
      <h3>Botdagi Gift Card narxi</h3>
      <p>@StarsPaymee_bot’da Roblox Gift Card nominallarining narxi so‘mda ko‘rsatiladi, shuning uchun kursni o‘zingiz hisoblashingiz shart emas. Bu maqolada so‘mdagi raqam yozilmagan — <b>narx botda ko‘rsatiladi</b>, va u vaqt o‘tib o‘zgarishi mumkin.</p>
      <p>800 va 1 000 Robux paketlari bor-yo‘qligi va ularning narxi bu maqolada tasdiqlanmagan. Avval sahifada qanday miqdorlar borligini ko‘ring, keyin hisoblang.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Roblox Gift Card nominallari va so‘mdagi narxini ko‘rish</a> — to‘lashdan oldin narxni botda tekshiring.</p>
      <h2 id="rasmiy-sahifa-yoki-gift-card">Rasmiy sahifa yoki Gift Card: qaysi yo‘lda hisob osonroq?</h2>
      <p>Ikkala yo‘lda ham hisob bir xil formula bilan qilinadi. Farq qaysi raqamlarni o‘zingiz topishingiz kerakligida.</p>
      <CompareTable
        headers={["Savol", "Rasmiy sahifa", "Botdagi Gift Card"]}
        rows={[
          ["Narx qaysi valyutada ko‘rinadi", "Sahifadagi valyutada", "So‘mda"],
          ["Kursni hisoblash kerakmi", "Dollarda bo‘lsa — ha, cbu.uz bo‘yicha", "Yo‘q"],
          ["Bank ustamasi", "Bankingizga bog‘liq, alohida aniqlanadi", "Botdagi summadan tashqari hisoblamaysiz"],
          ["Robux soni qayerda yoziladi", "Paket kartasida", "Nominal tavsifida yoki kod kiritilgach balansda"],
          ["Robux qanday tushadi", "Xariddan keyin akkauntga", "Kod roblox.com/redeem sahifasida kiritiladi"],
        ]}
      />
      <p>Rasmiy sahifani narx uchun o‘lchov sifatida ishlating: undagi narx bilan har qanday boshqa yo‘lni solishtirasiz. So‘mda to‘lamoqchi bo‘lsangiz, Gift Card’ning so‘mdagi narxini shu o‘lchov bilan tannarx orqali taqqoslaysiz.</p>
      <h2 id="karta-qiymati-va-akkauntga-tushadigan">Karta qiymati va akkauntga tushadigan Robux — farqi nimada?</h2>
      <p>Gift Card’da ikki xil ma’lumot bo‘ladi:</p>
      <ul>
        <li><b>Kartaning pul qiymati (nominal)</b> — karta qancha pulga teng.</li>
        <li><b>Robux miqdori</b> — kod kiritilganda akkauntga tushadigan Robux soni.</li>
      </ul>
      <p>Bular bitta narsa emas. «Karta qancha turadi» va «akkauntga qancha Robux tushadi» — ikki alohida savol.</p>
      <p>Qancha Robux tushishini taxmin bilan hisoblamang. Nominal tavsifida yoki karta ustida yozilgan bo‘lsa, o‘sha raqamga tayaning. Kodni kiritgach esa balansdan tekshiring. Tannarxni hisoblashda siz to‘lagan so‘mni aynan tushgan Robux soniga bo‘lasiz.</p>
      <Notice label={"Muhim"}>Kod faqat Roblox’ning rasmiy <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida kiritiladi. Bonus Robux yoki karta qoldig‘ini Robux’ga aylantirish haqidagi gaplar bu maqolada tasdiqlanmagan — ularga tayanib hisoblamang.</Notice>
      <h2 id="100-ming-somim-bor-qaysi">100 ming so‘mim bor: qaysi paket byudjetimga sig‘adi?</h2>
      <p>Javob botdagi so‘m narxlariga bog‘liq, lekin hisob har doim bir xil.</p>
      <Steps>
        <Step title={"Nominallarni ko‘ring"}>@StarsPaymee_bot’da Roblox Gift Card bo‘limini oching va har nominalning so‘mdagi narxini yozib oling. Robux soni ko‘rsatilgan bo‘lsa, uni ham yozing.</Step>
        <Step title={"Eng kattasini tanlang"}>100 000 so‘mdan oshmaydigan eng katta nominalni belgilang.</Step>
        <Step title={"Qoldiqni hisoblang"}>100 000 dan nominal narxini ayiring. Qoldiq kichikroq nominalga yetsa, ikkinchi kartani ham olish mumkin.</Step>
        <Step title={"Variantlarni solishtiring"}>bitta katta karta va bir nechta kichik kartaning 100 Robux tannarxini formula bilan hisoblang.</Step>
      </Steps>
      <p>Quyidagi raqamlar shartli — botdagi nominallar ham, narxlar ham boshqacha bo‘ladi:</p>
      <CompareTable
        headers={["Variant (shartli)", "Narxi", "Robux", "100 Robux tannarxi", "100 000 dan qoldiq"]}
        rows={[
          ["1 ta A karta", "85 000 so‘m", "850", "10 000 so‘m", "15 000 so‘m"],
          ["2 ta B karta", "90 000 so‘m", "800", "11 250 so‘m", "10 000 so‘m"],
        ]}
      />
      <p>Bu misolda A karta yaxshiroq: arzonroq va Robux ko‘proq. Botdagi narxlarda natija teskari chiqishi ham mumkin, shuning uchun har gal o‘zingiz hisoblang.</p>
      <p>Ota-onalarga maslahat: summani farzandingiz bilan oldindan kelishib oling va kodni birga kiriting. Bunday suhbatni qanday boshlash <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">farzandingiz Stars so‘rasa</Link> maqolasida yozilgan — Robux uchun ham mos keladi.</p>
      <h2 id="robuxni-somda-gift-card-orqali">Robux’ni so‘mda Gift Card orqali qanday olasiz?</h2>
      <Steps>
        <Step title={"Botni oching"}><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da Roblox Gift Card bo‘limini tanlang. Saytdagi «Roblox Gift card» menyusi ham shu botni ochadi.</Step>
        <Step title={"Nominal tanlang"}>oldingi bo‘limdagi hisobga qarab.</Step>
        <Step title={"So‘mda to‘lang"}>mavjud to‘lov usullari va summa botda ko‘rsatiladi. To‘lashdan oldin <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link> maqolasidagi qoidalarni eslab qo‘ying.</Step>
        <Step title={"Kodni oling"}>kodni olish tartibi botda ko‘rsatiladi.</Step>
        <Step title={"Kodni kiriting"}><a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> sahifasida akkauntingizga kiring, kodni yozing va balansni tekshiring.</Step>
      </Steps>
      <p>Gift Card uchun parol, SMS kod yoki ikki bosqichli tekshiruv kodi hech kimga berilmaydi. Kodni ham faqat o‘zingiz, rasmiy sahifada kiritasiz.</p>
      <p>Buyurtmada muammo chiqsa, buyurtma raqamini yozib <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga murojaat qiling. Boshqa o‘yinlar balansini so‘mda to‘ldirish haqida <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasini o‘qing.</p>
      <h2 id="robux-narxini-hisoblashda-qanday-xatolar">Robux narxini hisoblashda qanday xatolar ko‘p uchraydi?</h2>
      <ul>
        <li><b>Pul qiymatini Robux soni bilan adashtirish.</b> Tannarx karta nominaliga qarab emas, aynan tushgan Robux soniga qarab hisoblanadi.</li>
        <li><b>Eski kurs yoki eski skrinshot bilan hisoblash.</b> Kursni ham, narxni ham faqat sanasi bilan oling. Kecha olingan skrinshot bugun eskirgan bo‘lishi mumkin.</li>
        <li><b>Bank ustamasini unutish.</b> Dollarda to‘lansa, kurs bo‘yicha hisoblangan summaga bank ustamasi qo‘shilishi mumkin.</li>
        <li><b>Telefon va brauzer narxini bir xil deb o‘ylash.</b> Ikkalasini solishtirmasdan qaror qilmang.</li>
        <li><b>«Tekin Robux» va’dalariga ishonish.</b> Generatorlar, parol yoki kod so‘raydigan chatlar va «ikki baravar Robux» takliflari — firibgarlik belgilari.</li>
        <li><b>Kodni boshqa saytga kiritish.</b> Rasmiy redeem sahifasiga o‘xshatib yasalgan sayt kodni o‘g‘irlab qoladi.</li>
      </ul>
      <p>Hisob tayyor bo‘lsa, Gift Card nominallarini so‘mda ko‘rish uchun <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’ni oching va to‘lashdan oldin narxni botda tekshiring.</p>
    </>
  );
}

const faqUz = [
  { question: "100 ming so‘mim bor. Qaysi Robux paketi byudjetimga sig‘adi?", answer: "Botdagi Roblox Gift Card narxlaridan 100 000 so‘mga sig‘adigan eng qimmatini oling. Pul ortib qolsa va arzonroq kartaga yetsa, uni ham qo‘shing. Keyin ikkala variantning 100 Robux tannarxini solishtiring." },
  { question: "400 Robux qancha so‘m turadi?", answer: "Narxni roblox.com/upgrades/robux sahifasidan oling va dollarda bo‘lsa, cbu.uz’dagi bugungi kursga ko‘paytiring. Gift Card orqali olsangiz, so‘mdagi narx @StarsPaymee_bot’da ko‘rsatiladi — bu maqolada aniq raqam tasdiqlanmagan." },
  { question: "800 Robux necha pul?", answer: "Avval rasmiy sahifada 800 Robuxlik paket borligini va narxini tekshiring. Keyin narxni kursga ko‘paytiring yoki botdagi mos nominal narxiga qarang." },
  { question: "1 000 Robux paketi bormi va narxi qancha?", answer: "Bunday paket bor-yo‘qligi ham, narxi ham bu maqolada tasdiqlanmagan. Rasmiy ro‘yxatga qarang. Paket bo‘lmasa, unga yaqin miqdorlarni 100 Robux tannarxi bo‘yicha taqqoslang." },
  { question: "100 Robux tannarxini qanday hisoblayman?", answer: "To‘lagan summani olgan Robux soniga bo‘ling va 100 ga ko‘paytiring. Masalan, shartli 84 000 so‘mga 600 Robux olinsa, 100 tasi 14 000 so‘mga tushadi." },
  { question: "Gift Card qiymati bilan tushadigan Robux soni nega bir xil emas?", answer: "Kartaning narxi pulda yoziladi, akkauntga tushadigan Robux esa alohida miqdor. Robux soni tavsifda bo‘lsa, o‘shani oling, kod kiritilgach esa balansdan tekshiring." },
  { question: "Telefonda va kompyuterda Robux narxi farq qiladimi?", answer: "Farq bo‘lishi mumkin, lekin bu maqolada tasdiqlanmagan. Bitta paketni ilovada ham, brauzerda ham ochib, narxi va Robux sonini solishtiring." },
  { question: "Dollar narxini so‘mga qaysi kurs bilan o‘giraman?", answer: "Markaziy bankning (cbu.uz) shu kungi rasmiy kursi bilan. Kartadan dollarda to‘laganda bank ustama qo‘shishi mumkin, aniq summani bankingizdan so‘rang." },
  { question: "Gift Card kodini qayerga kiritaman va parol kerakmi?", answer: "Kod faqat roblox.com/redeem sahifasida, o‘z akkauntingizga kirib kiritiladi. Parol, SMS kod yoki tekshiruv kodini hech kimga bermang." },
  { question: "Botdagi Roblox Gift Card narxi o‘zgaradimi?", answer: "Ha, narx vaqt o‘tib o‘zgarishi mumkin. Kecha yozib olgan raqamingizga tayanmang — har gal to‘lashdan oldin summani botda qayta ko‘ring." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Какой пакет Robux уместится в 100 тысяч сумов, зависит от цен номиналов Roblox Gift Card в @StarsPaymee_bot. Берёте самый крупный номинал не дороже 100 000 сумов. Если остатка хватает, добавляете карту поменьше. Цена Robux в сумах не фиксирована, поэтому стоимость 100 Robux сравнивают с официальной ценой на roblox.com. Ниже — формула, таблица и разобранные примеры.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#robux-narxi-qayerda-korinadi-va", label: "Где посмотреть цену Robux и почему у всех она разная?" },
          { href: "#robux-narxi-jadvali-paket-yakuniy", label: "Таблица цен Robux: пакет, итоговая сумма и стоимость 100 Robux" },
          { href: "#100-robux-tannarxini-qanday-hisoblaysiz", label: "Как посчитать стоимость 100 Robux?" },
          { href: "#400-800-va-1-000", label: "Сколько сумов стоят 400, 800 и 1 000 Robux?" },
          { href: "#rasmiy-sahifa-yoki-gift-card", label: "Официальная страница или Gift Card: где проще считать?" },
          { href: "#karta-qiymati-va-akkauntga-tushadigan", label: "Номинал карты и Robux на аккаунте — в чём разница?" },
          { href: "#100-ming-somim-bor-qaysi", label: "У меня 100 тысяч сумов: какой пакет уложится в бюджет?" },
          { href: "#robuxni-somda-gift-card-orqali", label: "Как купить Robux за сумы через Gift Card?" },
          { href: "#robux-narxini-hisoblashda-qanday-xatolar", label: "Какие ошибки чаще всего допускают при расчёте цены Robux?" },
        ]}
      />
      <h2 id="robux-narxi-qayerda-korinadi-va">Где посмотреть цену Robux и почему у всех она разная?</h2>
      <p>Официальные цены опубликованы на <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">странице покупки Robux</a>. Откройте её под своим аккаунтом: там будет список пакетов и цена каждого.</p>
      <p>На 2026-12-11 эта статья не смогла подтвердить список пакетов на официальной странице точной цитатой. Поэтому цен в долларах здесь нет — их нужно переписать со страницы самостоятельно. Таблица ниже сделана как раз для этого.</p>
      <p>У разных людей цена может отличаться. Причины такие:</p>
      <ul>
        <li><b>Устройство.</b> Приложение на телефоне и браузер на компьютере могут показывать один и тот же пакет по-разному. В этой статье это не подтверждено, поэтому сравните оба варианта сами.</li>
        <li><b>Способ оплаты.</b> Официальная страница, магазин приложений и Gift Card — это три разных пути, и итоговая сумма на каждом может быть своей.</li>
        <li><b>Регион аккаунта.</b> У аккаунтов из разных стран цена не обязательно одинаковая.</li>
      </ul>
      <p>Иногда пишут, что на некоторых способах дают «больше Robux». В этой статье это не подтверждено. Ориентируйтесь только на количество Robux, указанное на официальной странице или в описании карты.</p>
      <p>Если хотите разобраться во всех способах покупки, сначала прочитайте статью <Link href="/blog/robux-sotib-olish-ozbekistonda">о покупке Robux в Узбекистане</Link>. Здесь речь только о цене и расчётах.</p>
      <h2 id="robux-narxi-jadvali-paket-yakuniy">Таблица цен Robux: пакет, итоговая сумма и стоимость 100 Robux</h2>
      <p>Таблица ниже — лист для сравнения. Перепишите её в блокнот или заметки на телефоне и заполните цифрами с официальной страницы и из бота. В ней две разные цены: на официальной странице и цена Gift Card в боте в сумах. Не считайте их равными.</p>
      <CompareTable
        headers={["Пакет Robux", "Официальная цена", "Итоговая сумма в сумах", "Стоимость 100 Robux", "Дата проверки"]}
        rows={[
          ["400 Robux (если есть на странице)", "перепишите с roblox.com", "указана в боте", "сумма ÷ 400 × 100", "впишите сами"],
          ["800 Robux (если есть на странице)", "перепишите с roblox.com", "указана в боте", "сумма ÷ 800 × 100", "впишите сами"],
          ["1 000 Robux (если есть на странице)", "перепишите с roblox.com", "указана в боте", "сумма ÷ 1 000 × 100", "впишите сами"],
          ["Другой пакет со страницы", "перепишите с roblox.com", "указана в боте", "сумма ÷ число Robux × 100", "впишите сами"],
        ]}
      />
      <Notice label={"Важно"}>Статья проверена 2026-12-11: официальные пакеты и цены на эту дату подтвердить не удалось. Переписывайте цифры сами и ставьте рядом дату — цена потом может измениться.</Notice>
      <p>Не подтверждено и то, что пакеты продаются именно по 400, 800 или 1 000 Robux. Если на странице другие количества, вносите в таблицу их.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="100-robux-tannarxini-qanday-hisoblaysiz">Как посчитать стоимость 100 Robux?</h2>
      <p>Стоимость 100 Robux — это сколько денег уходит на 100 Robux. Пакеты разного объёма, и честно сравнить их можно только по этому показателю.</p>
      <Steps>
        <Step title={"Выберите пакет"}>запишите количество Robux (R) и цену (P) с официальной страницы.</Step>
        <Step title={"Примените формулу"}>стоимость 100 Robux = P ÷ R × 100.</Step>
        <Step title={"Посчитайте каждый пакет отдельно"}>не думайте заранее, что крупный пакет выгоднее, а поставьте цифры рядом.</Step>
        <Step title={"Отметьте пакет с меньшей стоимостью"}>но так, чтобы он не выходил за ваш бюджет.</Step>
      </Steps>
      <p>Условный пример (цифры придуманы, это не реальная цена): пусть пакет — 600 Robux за 7 долларов. Тогда 100 Robux = 7 ÷ 600 × 100 ≈ 1,17 доллара.</p>
      <p>В сумах формула та же: сумма в сумах ÷ количество Robux × 100. Посчитав так цену Gift Card из бота, вы сравните её с официальной ценой в одних единицах.</p>
      <h2 id="400-800-va-1-000">Сколько сумов стоят 400, 800 и 1 000 Robux?</h2>
      <p>На вопросы вроде «400 робукс сколько сум» или «сколько стоит 800 робуксов» ответ можно найти двумя способами.</p>
      <h3>Перевод официальной цены в сумы</h3>
      <p>Если цена на странице в долларах, умножьте её на курс этого дня. Официальный курс берите на <a href={"https://cbu.uz"} target="_blank" rel="noopener noreferrer">сайте Центрального банка Узбекистана</a>. При оплате в долларах банк может добавить комиссию за конвертацию — уточните это в своём банке.</p>
      <p>Условный пример: пакет стоит 7 долларов, курс — 12 000 сумов (курс тоже условный, сегодняшний смотрите на cbu.uz). Расчёт: 7 × 12 000 = 84 000 сумов. Если в пакете 600 Robux, то 100 Robux = 84 000 ÷ 600 × 100 = 14 000 сумов. Комиссия банка, если она есть, прибавляется сверху.</p>
      <h3>Цена Gift Card в боте</h3>
      <p>В @StarsPaymee_bot цены номиналов Roblox Gift Card указаны в сумах, так что курс пересчитывать не придётся. Суммы в сумах в этой статье нет — <b>цена указана в боте</b> и со временем может меняться.</p>
      <p>Есть ли пакеты на 800 и 1 000 Robux и сколько они стоят, в этой статье не подтверждено. Сначала посмотрите, какие количества есть на странице, потом считайте.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Посмотреть номиналы Roblox Gift Card и цены в сумах</a> — перед оплатой проверьте цену в боте.</p>
      <h2 id="rasmiy-sahifa-yoki-gift-card">Официальная страница или Gift Card: где проще считать?</h2>
      <p>В обоих случаях считают по одной формуле. Разница в том, какие цифры вам нужно найти самостоятельно.</p>
      <CompareTable
        headers={["Вопрос", "Официальная страница", "Gift Card в боте"]}
        rows={[
          ["В какой валюте видна цена", "В валюте страницы", "В сумах"],
          ["Нужно ли пересчитывать по курсу", "Если в долларах — да, по cbu.uz", "Нет"],
          ["Комиссия банка", "Зависит от вашего банка, уточняется отдельно", "Сверх суммы в боте ничего не считаете"],
          ["Где указано количество Robux", "В карточке пакета", "В описании номинала или в балансе после ввода кода"],
          ["Как приходят Robux", "На аккаунт после покупки", "Код вводится на странице roblox.com/redeem"],
        ]}
      />
      <p>Используйте официальную страницу как эталон цены: с ней сравнивается любой другой способ. Если хотите платить в сумах, сопоставьте цену Gift Card в сумах с этим эталоном через стоимость 100 Robux.</p>
      <h2 id="karta-qiymati-va-akkauntga-tushadigan">Номинал карты и Robux на аккаунте — в чём разница?</h2>
      <p>У Gift Card есть два разных параметра:</p>
      <ul>
        <li><b>Денежная стоимость карты (номинал)</b> — сколько денег стоит карта.</li>
        <li><b>Количество Robux</b> — сколько Robux придёт на аккаунт после ввода кода.</li>
      </ul>
      <p>Это не одно и то же. «Сколько стоит карта» и «сколько Robux придёт на аккаунт» — два отдельных вопроса.</p>
      <p>Не считайте количество Robux на глаз. Если оно указано в описании номинала или на карте, опирайтесь на эту цифру. После ввода кода проверьте баланс. Для расчёта стоимости делите заплаченные сумы именно на то количество Robux, которое пришло.</p>
      <Notice label={"Важно"}>Код вводится только на официальной странице Roblox <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>. Разговоры о бонусных Robux или о переводе остатка карты в Robux в этой статье не подтверждены — не стройте на них расчёт.</Notice>
      <h2 id="100-ming-somim-bor-qaysi">У меня 100 тысяч сумов: какой пакет уложится в бюджет?</h2>
      <p>Ответ зависит от цен в сумах в боте, но порядок расчёта всегда один и тот же.</p>
      <Steps>
        <Step title={"Посмотрите номиналы"}>откройте раздел Roblox Gift Card в @StarsPaymee_bot и запишите цену каждого номинала в сумах. Если указано количество Robux, запишите и его.</Step>
        <Step title={"Выберите самый крупный"}>отметьте самый крупный номинал не дороже 100 000 сумов.</Step>
        <Step title={"Посчитайте остаток"}>вычтите цену номинала из 100 000. Если остатка хватает на номинал поменьше, можно взять и вторую карту.</Step>
        <Step title={"Сравните варианты"}>посчитайте по формуле стоимость 100 Robux для одной крупной карты и для нескольких мелких.</Step>
      </Steps>
      <p>Цифры ниже условные — номиналы и цены в боте будут другими:</p>
      <CompareTable
        headers={["Вариант (условно)", "Цена", "Robux", "Стоимость 100 Robux", "Остаток от 100 000"]}
        rows={[
          ["1 карта A", "85 000 сумов", "850", "10 000 сумов", "15 000 сумов"],
          ["2 карты B", "90 000 сумов", "800", "11 250 сумов", "10 000 сумов"],
        ]}
      />
      <p>В этом примере карта A лучше: она дешевле, а Robux в ней больше. С ценами из бота может выйти наоборот, поэтому каждый раз считайте сами.</p>
      <p>Совет родителям: договоритесь с ребёнком о сумме заранее и вводите код вместе. Как начать такой разговор, рассказано в статье <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">если ребёнок просит Stars</Link> — она подходит и для Robux.</p>
      <h2 id="robuxni-somda-gift-card-orqali">Как купить Robux за сумы через Gift Card?</h2>
      <Steps>
        <Step title={"Откройте бота"}>в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> выберите раздел Roblox Gift Card. Пункт меню «Roblox Gift card» на сайте открывает этого же бота.</Step>
        <Step title={"Выберите номинал"}>по расчёту из предыдущего раздела.</Step>
        <Step title={"Оплатите в сумах"}>доступные способы оплаты и сумма указаны в боте. Перед оплатой вспомните правила из статьи <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">о безопасности карты при онлайн-оплате</Link>.</Step>
        <Step title={"Получите код"}>порядок получения кода описан в боте.</Step>
        <Step title={"Введите код"}>на странице <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> войдите в свой аккаунт, введите код и проверьте баланс.</Step>
      </Steps>
      <p>Для Gift Card никому не нужно сообщать пароль, SMS-код или код двухэтапной проверки. Код вы тоже вводите сами и только на официальной странице.</p>
      <p>Если с заказом возникла проблема, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа. О пополнении баланса в других играх за сумы — в статье <Link href="/blog/oyin-hisobini-toldirish">о пополнении игрового счёта</Link>.</p>
      <h2 id="robux-narxini-hisoblashda-qanday-xatolar">Какие ошибки чаще всего допускают при расчёте цены Robux?</h2>
      <ul>
        <li><b>Путают денежный номинал с количеством Robux.</b> Стоимость считается не по номиналу карты, а по тому количеству Robux, которое реально пришло.</li>
        <li><b>Считают по старому курсу или старому скриншоту.</b> И курс, и цену берите только с датой. Вчерашний скриншот сегодня может уже устареть.</li>
        <li><b>Забывают о комиссии банка.</b> При оплате в долларах к сумме по курсу может добавиться комиссия банка.</li>
        <li><b>Думают, что на телефоне и в браузере цена одна.</b> Не решайте, не сравнив оба варианта.</li>
        <li><b>Верят обещаниям «бесплатных Robux».</b> Генераторы, чаты, где просят пароль или код, и предложения «удвоить Robux» — признаки мошенничества.</li>
        <li><b>Вводят код на другом сайте.</b> Подделка под официальную страницу redeem просто украдёт код.</li>
      </ul>
      <p>Когда расчёт готов, откройте <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, чтобы увидеть номиналы Gift Card в сумах, и перед оплатой проверьте цену в боте.</p>
    </>
  );
}

const faqRu = [
  { question: "У меня 100 тысяч сумов. Какой пакет Robux уложится в бюджет?", answer: "Возьмите из цен Roblox Gift Card в боте самую дорогую карту, которая укладывается в 100 000 сумов. Если остались деньги и их хватает на карту подешевле, добавьте и её. Потом сравните стоимость 100 Robux в обоих вариантах." },
  { question: "Сколько сумов стоят 400 Robux?", answer: "Цену возьмите на странице roblox.com/upgrades/robux и, если она в долларах, умножьте на сегодняшний курс с cbu.uz. При покупке через Gift Card цена в сумах указана в @StarsPaymee_bot — точная цифра в этой статье не подтверждена." },
  { question: "Сколько стоят 800 Robux?", answer: "Сначала проверьте, есть ли на официальной странице пакет на 800 Robux и сколько он стоит. Затем умножьте цену на курс или посмотрите цену подходящего номинала в боте." },
  { question: "Есть ли пакет на 1 000 Robux и сколько он стоит?", answer: "В этой статье не подтверждено ни наличие такого пакета, ни его цена. Смотрите официальный список. Если такого пакета нет, сравните близкие по объёму пакеты по стоимости 100 Robux." },
  { question: "Как посчитать стоимость 100 Robux?", answer: "Разделите заплаченную сумму на количество полученных Robux и умножьте на 100. Например, если условно за 84 000 сумов получено 600 Robux, то 100 Robux обходятся в 14 000 сумов." },
  { question: "Почему номинал Gift Card и количество Robux на аккаунте не совпадают?", answer: "Цена карты указана в деньгах, а Robux, которые придут на аккаунт, — отдельное количество. Если число Robux есть в описании, берите его, а после ввода кода сверьтесь с балансом." },
  { question: "Отличается ли цена Robux на телефоне и на компьютере?", answer: "Разница возможна, но в этой статье она не подтверждена. Откройте один и тот же пакет и в приложении, и в браузере и сравните цену и количество Robux." },
  { question: "По какому курсу переводить цену в долларах в сумы?", answer: "По официальному курсу Центрального банка (cbu.uz) на текущий день. При оплате картой в долларах банк может взять комиссию — точную сумму уточните в своём банке." },
  { question: "Куда вводить код Gift Card и нужен ли пароль?", answer: "Код вводится только на странице roblox.com/redeem после входа в свой аккаунт. Пароль, SMS-код или код подтверждения никому не сообщайте." },
  { question: "Меняется ли цена Roblox Gift Card в боте?", answer: "Да, со временем цена может меняться. Не полагайтесь на вчерашнюю цифру — перед каждой оплатой заново смотрите сумму в боте." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Which Robux pack you can get for 100 000 so‘m depends on the so‘m prices of the Roblox Gift Card denominations in @StarsPaymee_bot. Pick the largest one that doesn’t go over 100 000 so‘m, then add a smaller card if what’s left covers it. Robux prices in so‘m aren’t fixed, so compare your cost per 100 Robux with the official price on roblox.com. Below you’ll find the formula, a comparison table and worked examples.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#robux-narxi-qayerda-korinadi-va", label: "Where do you see the Robux price, and why can it differ from person to person?" },
          { href: "#robux-narxi-jadvali-paket-yakuniy", label: "Robux price table: pack, final total and cost per 100 Robux" },
          { href: "#100-robux-tannarxini-qanday-hisoblaysiz", label: "How do you work out the cost per 100 Robux?" },
          { href: "#400-800-va-1-000", label: "How much are 400, 800 and 1 000 Robux in so‘m?" },
          { href: "#rasmiy-sahifa-yoki-gift-card", label: "Official page or Gift Card: which route is easier to calculate?" },
          { href: "#karta-qiymati-va-akkauntga-tushadigan", label: "Card value vs Robux credited: what’s the difference?" },
          { href: "#100-ming-somim-bor-qaysi", label: "I have 100 000 so‘m: which pack fits my budget?" },
          { href: "#robuxni-somda-gift-card-orqali", label: "How do you buy Robux in so‘m with a Gift Card?" },
          { href: "#robux-narxini-hisoblashda-qanday-xatolar", label: "What mistakes do people often make when working out Robux prices?" },
        ]}
      />
      <h2 id="robux-narxi-qayerda-korinadi-va">Where do you see the Robux price, and why can it differ from person to person?</h2>
      <p>Official prices are listed on Roblox’s <a href={"https://www.roblox.com/upgrades/robux"} target="_blank" rel="noopener noreferrer">Robux purchase page</a>. Open the page while logged in to your own account. It lists the packs and the price of each one.</p>
      <p>As of 2026-12-11, we couldn’t confirm the exact list of packs on the official page with a direct quote. So this article gives no dollar figures. You copy them from the page yourself, and the table below is built for exactly that.</p>
      <p>The price you see may not match what someone else sees. Here’s why:</p>
      <ul>
        <li><b>Device.</b> The phone app and a desktop browser may show different prices for the same pack. We couldn’t confirm this, so compare the two yourself.</li>
        <li><b>Payment route.</b> The official page, the app store and a Gift Card are three different routes, and each can end at a different total.</li>
        <li><b>Account region.</b> Accounts in different countries don’t necessarily see the same price.</li>
      </ul>
      <p>You may also hear claims that some routes give “extra Robux”. We couldn’t confirm these for this article. Only trust the Robux amount written on the official page or in the card description.</p>
      <p>If you want the full rundown of ways to buy, read <Link href="/blog/robux-sotib-olish-ozbekistonda">Buying Robux in Uzbekistan</Link> first. This article only covers prices and the maths.</p>
      <h2 id="robux-narxi-jadvali-paket-yakuniy">Robux price table: pack, final total and cost per 100 Robux</h2>
      <p>The table below is a comparison sheet. Copy it into a notebook or a phone note and fill it in with the numbers from the official page and from the bot. It has two different prices: the price on the official page and the so‘m price of the Gift Card in the bot. Don’t treat them as the same thing.</p>
      <CompareTable
        headers={["Robux pack", "Official price", "Final total in so‘m", "Cost per 100 Robux", "Date checked"]}
        rows={[
          ["400 Robux (if listed)", "copy from roblox.com", "shown in the bot", "total ÷ 400 × 100", "fill in yourself"],
          ["800 Robux (if listed)", "copy from roblox.com", "shown in the bot", "total ÷ 800 × 100", "fill in yourself"],
          ["1 000 Robux (if listed)", "copy from roblox.com", "shown in the bot", "total ÷ 1 000 × 100", "fill in yourself"],
          ["Any other pack on the page", "copy from roblox.com", "shown in the bot", "total ÷ Robux amount × 100", "fill in yourself"],
        ]}
      />
      <Notice label={"Important"}>We checked this article on 2026-12-11, and on that date the official packs and prices couldn’t be confirmed. Copy the numbers yourself and write the date next to them, because prices can change later.</Notice>
      <p>It also isn’t confirmed that 400, 800 or 1 000 Robux are sold as packs of exactly those sizes. If the page shows other amounts, put those in the table.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="100-robux-tannarxini-qanday-hisoblaysiz">How do you work out the cost per 100 Robux?</h2>
      <p>The cost per 100 Robux tells you how much 100 Robux actually costs you. Packs come in different sizes, so this number is the only fair way to compare them.</p>
      <Steps>
        <Step title={"Pick a pack"}>write down its Robux amount (R) and its price (P) from the official page.</Step>
        <Step title={"Apply the formula"}>cost per 100 Robux = P ÷ R × 100.</Step>
        <Step title={"Work out every pack separately"}>don’t assume the bigger pack is the better deal. Put the numbers side by side.</Step>
        <Step title={"Mark the pack with the lowest cost"}>just make sure it fits your budget.</Step>
      </Steps>
      <p>A made-up example (the numbers are invented, not real prices): say a pack has 600 Robux and costs $7. Then 100 Robux = 7 ÷ 600 × 100 ≈ $1.17.</p>
      <p>The same formula works in so‘m: total in so‘m ÷ Robux amount × 100. Run the bot’s Gift Card price through it, and you can compare it with the official price in the same unit.</p>
      <h2 id="400-800-va-1-000">How much are 400, 800 and 1 000 Robux in so‘m?</h2>
      <p>There are two ways to answer “how much is 400 Robux in so‘m” or “how much do 800 Robux cost”.</p>
      <h3>Converting the official price to so‘m</h3>
      <p>If the page shows the price in dollars, multiply it by that day’s exchange rate. Get the official rate from the <a href={"https://cbu.uz"} target="_blank" rel="noopener noreferrer">Central Bank of Uzbekistan website</a>. When you pay in dollars, your bank may add a currency conversion fee, so check with your bank.</p>
      <p>A made-up example: the pack costs $7 and the rate is 12 000 so‘m (also made up; get today’s rate from cbu.uz). The maths: 7 × 12 000 = 84 000 so‘m. If the pack has 600 Robux, 100 Robux = 84 000 ÷ 600 × 100 = 14 000 so‘m. Add any bank fee on top.</p>
      <h3>The Gift Card price in the bot</h3>
      <p>@StarsPaymee_bot shows Roblox Gift Card prices in so‘m, so you don’t have to do the currency conversion yourself. This article gives no so‘m figure. <b>The price is shown in the bot</b>, and it can change over time.</p>
      <p>Whether 800 and 1 000 Robux packs exist, and what they cost, isn’t confirmed here. Check which amounts the page actually lists first, then do the maths.</p>
      <p><a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">See Roblox Gift Card denominations and prices in so‘m</a>. Check the price in the bot before you pay.</p>
      <h2 id="rasmiy-sahifa-yoki-gift-card">Official page or Gift Card: which route is easier to calculate?</h2>
      <p>Both routes use the same formula. The difference is which numbers you have to find yourself.</p>
      <CompareTable
        headers={["Question", "Official page", "Gift Card in the bot"]}
        rows={[
          ["What currency is the price shown in", "The page’s currency", "So‘m"],
          ["Do you need to convert currency", "Yes if it’s in dollars, using the cbu.uz rate", "No"],
          ["Bank fee", "Depends on your bank, so check separately", "Nothing to add beyond the total in the bot"],
          ["Where the Robux amount is shown", "On the pack card", "In the denomination description, or in your balance after you redeem the code"],
          ["How Robux arrive", "Credited to the account after purchase", "You redeem the code at roblox.com/redeem"],
        ]}
      />
      <p>Use the official page as your yardstick for price: compare any other route against it. If you want to pay in so‘m, compare the Gift Card’s so‘m price with that yardstick using the cost per 100 Robux.</p>
      <h2 id="karta-qiymati-va-akkauntga-tushadigan">Card value vs Robux credited: what’s the difference?</h2>
      <p>A Gift Card carries two separate pieces of information:</p>
      <ul>
        <li><b>The card’s money value (denomination)</b>: what the card is worth in money.</li>
        <li><b>The Robux amount</b>: how many Robux land in the account when you redeem the code.</li>
      </ul>
      <p>These aren’t the same. “How much does the card cost” and “how many Robux will I get” are two separate questions.</p>
      <p>Don’t guess how many Robux you’ll get. If the amount is in the denomination description or printed on the card, go by that number. After redeeming the code, check your balance. To work out your cost, divide the so‘m you paid by the exact number of Robux you received.</p>
      <Notice label={"Important"}>Only enter the code on Roblox’s official <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a> page. Claims about bonus Robux or converting leftover card credit into Robux are unconfirmed here, so don’t count on them in your calculations.</Notice>
      <h2 id="100-ming-somim-bor-qaysi">I have 100 000 so‘m: which pack fits my budget?</h2>
      <p>The answer depends on the so‘m prices in the bot, but the maths never changes.</p>
      <Steps>
        <Step title={"Look at the denominations"}>open the Roblox Gift Card section in @StarsPaymee_bot and write down the so‘m price of each denomination. If the Robux amount is shown, write that down too.</Step>
        <Step title={"Pick the largest one"}>mark the largest denomination that doesn’t go over 100 000 so‘m.</Step>
        <Step title={"Work out the remainder"}>subtract its price from 100 000. If what’s left covers a smaller denomination, you can buy a second card.</Step>
        <Step title={"Compare the options"}>use the formula to get the cost per 100 Robux for one big card and for several small ones.</Step>
      </Steps>
      <p>The numbers below are made up. The real denominations and prices in the bot will be different:</p>
      <CompareTable
        headers={["Option (made up)", "Price", "Robux", "Cost per 100 Robux", "Left from 100 000"]}
        rows={[
          ["1 × card A", "85 000 so‘m", "850", "10 000 so‘m", "15 000 so‘m"],
          ["2 × card B", "90 000 so‘m", "800", "11 250 so‘m", "10 000 so‘m"],
        ]}
      />
      <p>In this example card A wins: it’s cheaper and gives more Robux. With the real prices in the bot, it could go the other way, so do the maths each time.</p>
      <p>A tip for parents: agree on the amount with your child in advance and redeem the code together. Our article on <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">what to do when your child asks for Stars</Link> covers how to start that conversation, and the same advice works for Robux.</p>
      <h2 id="robuxni-somda-gift-card-orqali">How do you buy Robux in so‘m with a Gift Card?</h2>
      <Steps>
        <Step title={"Open the bot"}>in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>, choose the Roblox Gift Card section. The “Roblox Gift card” menu link on the website opens the same bot.</Step>
        <Step title={"Choose a denomination"}>base it on your maths from the previous section.</Step>
        <Step title={"Pay in so‘m"}>the bot shows the available payment methods and the total. Before you pay, go over the rules in <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety for online payments</Link>.</Step>
        <Step title={"Get the code"}>the bot explains how you receive the code.</Step>
        <Step title={"Redeem the code"}>log in to your account at <a href={"https://www.roblox.com/redeem"} target="_blank" rel="noopener noreferrer">roblox.com/redeem</a>, enter the code and check your balance.</Step>
      </Steps>
      <p>Nobody needs your password, SMS code or two-step verification code to sell you a Gift Card. You redeem the code yourself, and only on the official page.</p>
      <p>If something goes wrong with an order, contact <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> and include your order number. To top up balances in other games in so‘m, see <Link href="/blog/oyin-hisobini-toldirish">topping up your game account</Link>.</p>
      <h2 id="robux-narxini-hisoblashda-qanday-xatolar">What mistakes do people often make when working out Robux prices?</h2>
      <ul>
        <li><b>Mixing up money value and Robux amount.</b> Work out your cost from the Robux you actually got, not from the card’s face value.</li>
        <li><b>Using an old rate or an old screenshot.</b> Only use a rate or price when you know its date. A screenshot from yesterday may already be out of date.</li>
        <li><b>Forgetting the bank fee.</b> If you pay in dollars, your bank may add a fee on top of the converted amount.</li>
        <li><b>Assuming phone and browser prices match.</b> Compare both before you decide.</li>
        <li><b>Falling for “free Robux” promises.</b> Generators, chats asking for your password or a code, and “double Robux” offers are all signs of a scam.</li>
        <li><b>Entering the code on another site.</b> A fake copy of the official redeem page will steal your code.</li>
      </ul>
      <p>Once you’ve done the maths, open <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> to see Gift Card denominations in so‘m, and check the price in the bot before you pay.</p>
    </>
  );
}

const faqEn = [
  { question: "I have 100 000 so‘m. Which Robux pack fits my budget?", answer: "From the Roblox Gift Card prices in the bot, take the most expensive card that fits within 100 000 so‘m. If there’s money left and it covers a cheaper card, add that too. Then compare the cost per 100 Robux for both options." },
  { question: "How much is 400 Robux in so‘m?", answer: "Get the price from roblox.com/upgrades/robux and, if it’s in dollars, multiply it by today’s rate from cbu.uz. If you buy a Gift Card instead, @StarsPaymee_bot shows the price in so‘m. This article doesn’t confirm an exact figure." },
  { question: "How much do 800 Robux cost?", answer: "First check the official page to see whether an 800 Robux pack exists and what it costs. Then multiply that price by the exchange rate, or look up the matching denomination price in the bot." },
  { question: "Is there a 1 000 Robux pack, and how much is it?", answer: "This article can’t confirm whether such a pack exists or what it costs. Check the official list. If it isn’t there, compare the nearest amounts by their cost per 100 Robux." },
  { question: "How do I work out the cost per 100 Robux?", answer: "Divide what you paid by the number of Robux you got, then multiply by 100. For example, if a made-up 84 000 so‘m buys 600 Robux, 100 of them cost 14 000 so‘m." },
  { question: "Why doesn’t a Gift Card’s value match the Robux I receive?", answer: "The card’s price is a money amount, and the Robux credited to your account is a separate figure. Go by the Robux amount in the description if there is one, and check your balance after you redeem the code." },
  { question: "Is the Robux price different on phone and computer?", answer: "It might be, but this article couldn’t confirm it. Open the same pack in the app and in a browser and compare both the price and the Robux amount." },
  { question: "Which exchange rate should I use to convert the dollar price to so‘m?", answer: "Use that day’s official rate from the Central Bank (cbu.uz). Your bank may add a fee when you pay in dollars by card, so ask your bank for the exact amount." },
  { question: "Where do I redeem a Gift Card code, and do I need a password?", answer: "Redeem the code only at roblox.com/redeem, logged in to your own account. Never give anyone your password, SMS code or verification code." },
  { question: "Does the Roblox Gift Card price in the bot change?", answer: "Yes, it can change over time. Don’t go by a number you noted yesterday. Check the total in the bot again every time before you pay." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  keywords: ["robux narxi","400 robux qancha som","800 robux necha pul","1000 robux narxi","robux narxi somda","roblox gift card narxi","100 ming somga robux","robux sotib olish narxi","цена робуксов","сколько стоит 400 робуксов","800 робуксов цена в сумах","roblox gift card цена узбекистан"],
  howToSteps: [
    { name: "Paketni tanlang", text: "rasmiy sahifadagi Robux sonini (R) va narxini (P) yozib oling." },
    { name: "Formulani qo‘llang", text: "100 Robux tannarxi = P ÷ R × 100." },
    { name: "Har paketni alohida hisoblang", text: "katta paketni oldindan foydaliroq deb hisoblamang, raqamlarni yonma-yon qo‘ying." },
    { name: "Tannarxi pastroq paketni belgilang", text: "lekin u byudjetingizdan oshib ketmasin." },
  ],
  locales: {
    uz: {
      title: "Robux narxi qancha: 400, 800 va 1 000 Robux paketlarini so‘mda hisoblash",
      excerpt: "100 ming so‘mga botdagi narxlar orasidan byudjetdan oshmaydigan eng katta Roblox Gift Card sig‘adi. Maqolada rasmiy paketlarni tekshirish, 100 Robux tannarxi formulasi va dollarni so‘mga o‘girish misollari bor.",
      metaTitle: "Robux narxi qancha: 400, 800 va 1 000 Robux paketlarini",
      metaDescription: "100 ming so‘mga botdagi narxlar orasidan byudjetdan oshmaydigan eng katta Roblox Gift Card sig‘adi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько стоят Robux: пакеты 400, 800 и 1 000 Robux в сумах",
      excerpt: "На 100 тысяч сумов берётся самая крупная Roblox Gift Card из бота, которая не выходит за бюджет. В статье: как проверить официальные пакеты, формула цены 100 Robux и примеры перевода долларов в сумы.",
      metaTitle: "Сколько стоят Robux: пакеты 400, 800 и 1 000 Robux в сумах",
      metaDescription: "На 100 тысяч сумов берётся самая крупная Roblox Gift Card из бота, которая не выходит за бюджет.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How Much Does Robux Cost? 400, 800 and 1 000 Robux in So‘m",
      excerpt: "With 100 000 so‘m, take the largest Roblox Gift Card in the bot that fits your budget. This guide shows how to check official packs, work out the cost per 100 Robux and convert dollars to so‘m.",
      metaTitle: "How Much Does Robux Cost? 400, 800 and 1 000 Robux in So‘m",
      metaDescription: "With 100 000 so‘m, take the largest Roblox Gift Card in the bot that fits your budget. This guide shows how to check official packs, work out the cost per 100…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
