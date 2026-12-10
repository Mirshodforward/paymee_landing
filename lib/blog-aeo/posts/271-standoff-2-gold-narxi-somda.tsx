import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "standoff-2-gold-narxi-somda";

/**
 * Standoff 2 Gold narxi: 100, 500 va 1 000 Gold necha so‘m turadi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-11): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistondagi Standoff 2 o‘yinchisi yoki ota-onasi 100, 500 yoki 1 000 Gold so‘mda qancha turishini va kartada qancha pul bo‘lishi kerakligini bilmoqchi. U «standoff 2 gold narxi» yoki «100 gold necha som» deb qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-11):
 *   https://standoff2.com/en/privacy-policy.html
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>500 Gold uchun kartangizda botdagi tasdiqlash oynasida chiqadigan jami summa turishi kerak. Bu summa paket narxidan va usul haqidan (agar tanlangan to‘lov usulida haq bo‘lsa) iborat. Standoff 2 Gold narxi so‘mda @StarsPaymee_bot’da ko‘rsatiladi va o‘zgarib turadi. Aynan 500 G paketi bo‘lmasa, undan kattaroq eng yaqin paketning jami summasiga qarang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#standoff-2-gold-narxi-qayerda", label: "Standoff 2 Gold narxi qayerda ko‘rinadi va nega maqolada raqam yo‘q?" },
          { href: "#100-500-1-000-va", label: "100, 500, 1 000 va 3 000 Gold: narx jadvalini qanday to‘ldirasiz?" },
          { href: "#100-g-narxini-qanday-hisoblaysiz", label: "100 G narxini qanday hisoblaysiz?" },
          { href: "#kerakli-nominal-bolmasa-qaysi-paketni", label: "Kerakli nominal bo‘lmasa qaysi paketni tanlash kerak?" },
          { href: "#500-gold-uchun-kartada-qancha", label: "500 Gold uchun kartada qancha pul bo‘lishi kerak?" },
          { href: "#tolov-usuli-jami-summani-ozgartiradimi", label: "To‘lov usuli jami summani o‘zgartiradimi?" },
          { href: "#botda-gold-sotib-olish-qanday", label: "Botda Gold sotib olish qanday bajariladi?" },
          { href: "#ota-onalar-uchun-farzand-gold", label: "Ota-onalar uchun: farzand Gold so‘rasa byudjetni qanday belgilash mumkin?" },
          { href: "#xatoga-yol-qoymaslik-uchun-nimalarga", label: "Xatoga yo‘l qo‘ymaslik uchun nimalarga e’tibor berish kerak?" },
        ]}
      />
      <h2 id="standoff-2-gold-narxi-qayerda">Standoff 2 Gold narxi qayerda ko‘rinadi va nega maqolada raqam yo‘q?</h2>
      <p>Gold’ning so‘mdagi narxi <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>’da paket tanlaganingizda chiqadi. Narx o‘zgarib turadi, bugun yozilgan raqam ertaga eskirishi mumkin. Shuning uchun bu maqolada so‘mdagi narx yozilmagan: aniq summani faqat bot ko‘rsatadi.</p>
      <p>«100 gold necha som» deb qidirsangiz, turli saytlarda har xil raqamlar chiqadi. Ular qachon yozilgani noma’lum va to‘lov paytida ko‘radigan summangizga to‘g‘ri kelmasligi mumkin. Bu yerda ular ko‘chirilmaydi va solishtirilmaydi.</p>
      <p>O‘yin ichidagi chegirma va aksiyalar bu maqolada tekshirilmagan. Shu sababli chegirma foizi yoki bonus haqida raqam yozilmagan.</p>
      <p>Gold’ni o‘yindan tashqarida olsa bo‘ladimi? Standoff 2 egasi Axlebolt’ning <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">maxfiylik siyosatida</a> o‘yin ichidagi narsalarni faqat o‘yinning o‘zida emas, boshqa yo‘llar bilan ham sotib olish mumkinligi aytilgan (tekshirilgan: 2026-12-11). Lekin bu jumla qaysi yo‘llarga ruxsat borligini aniq aytmaydi. Uchinchi tomon to‘ldirishi haqidagi o‘yin qoidalari bu maqolada tekshirilmagan. StarsPaymee — mustaqil xizmat va Axlebolt bilan hamkorlik qilaman demaydi.</p>
      <h2 id="100-500-1-000-va">100, 500, 1 000 va 3 000 Gold: narx jadvalini qanday to‘ldirasiz?</h2>
      <p>Quyidagi jadvalda narx yo‘q. U botdan aynan nimani yozib olish kerakligini ko‘rsatadi. 100, 500, 1 000 va 3 000 G paketlari rasmiy do‘kon sahifasida tasdiqlanmadi. Sotuvdagi paketlar ham o‘zgarib turadi, shuning uchun amaldagi ro‘yxatni botdan ko‘ring.</p>
      <CompareTable
        headers={["Kerakli miqdor", "Botda qaysi paket olinadi", "Jami summa", "100 G narxi", "Sana"]}
        rows={[
          ["100 G", "100 G bo‘lsa — o‘sha, bo‘lmasa eng kichik paket", "Botda ko‘rsatiladi", "Jami summa ÷ G × 100", "Xarid kuni"],
          ["500 G", "500 G bo‘lsa — o‘sha, bo‘lmasa undan kattaroq eng yaqin paket", "Botda ko‘rsatiladi", "Jami summa ÷ G × 100", "Xarid kuni"],
          ["1 000 G", "1 000 G bo‘lsa — o‘sha, bo‘lmasa undan kattaroq eng yaqin paket", "Botda ko‘rsatiladi", "Jami summa ÷ G × 100", "Xarid kuni"],
          ["3 000 G", "3 000 G bo‘lsa — o‘sha, bo‘lmasa yaqin katta paket yoki bir nechta paket", "Botda ko‘rsatiladi", "Jami summa ÷ G × 100", "Xarid kuni"],
        ]}
      />
      <Notice label={"Muhim"}>Jadval holati: 2026-12-11. So‘mdagi narx maqolaga kiritilmagan — to‘lashdan oldin botda tekshiring.</Notice>
      <p>Jadvalni o‘zingiz bir necha daqiqada to‘ldirasiz:</p>
      <Steps>
        <Step title={"Ro‘yxatni oching"}>botdagi Standoff 2 bo‘limida paketlar va narxlarni ko‘ring.</Step>
        <Step title={"Ikki raqamni yozib oling"}>paketdagi Gold soni va tasdiqlash oynasidagi jami summa.</Step>
        <Step title={"100 G narxini hisoblang"}>keyingi bo‘limdagi formula bilan.</Step>
        <Step title={"Sanani yozing"}>bir necha kundan keyin narx o‘zgargan bo‘lishi mumkin, shuning uchun xariddan oldin qayta qarang.</Step>
      </Steps>
      <p>Narxlarni hoziroq ko‘rmoqchi bo‘lsangiz: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="100-g-narxini-qanday-hisoblaysiz">100 G narxini qanday hisoblaysiz?</h2>
      <p>Har xil paketlarni solishtirish uchun ularni bir xil miqdorga keltirasiz. Buning uchun bitta formula yetadi:</p>
      <Notice label={"Muhim"}>100 G narxi = paket narxi ÷ paketdagi Gold × 100</Notice>
      <p>Haqiqiy narx botda bo‘lgani uchun misolda raqam o‘rniga harf ishlatilgan.</p>
      <ul>
        <li>500 G paketi botda <b>A</b> so‘m bo‘lsin. 100 G narxi: A ÷ 500 × 100 = <b>A ÷ 5</b>.</li>
        <li>1 000 G paketi <b>B</b> so‘m bo‘lsin. 100 G narxi: B ÷ 1 000 × 100 = <b>B ÷ 10</b>.</li>
        <li>3 000 G paketi <b>C</b> so‘m bo‘lsin. 100 G narxi: C ÷ 3 000 × 100 = <b>C ÷ 30</b>.</li>
      </ul>
      <p>Bundan oddiy qoida chiqadi: B 2A dan kam bo‘lsa, 1 000 G paketida har 100 G arzonroq tushadi. B aynan 2A ga teng bo‘lsa, ikkala yo‘lda ham 100 G narxi bir xil.</p>
      <p>Hisoblashda ikki narsani unutmang:</p>
      <ul>
        <li><b>Arzonroq har doim foydaliroq degani emas.</b> Sizga 500 G kerak bo‘lsa-yu, 1 000 G olsangiz, 100 G narxi past bo‘lsa ham ortiqcha Gold uchun to‘laysiz. Avval kerakli miqdorni aniqlang.</li>
        <li><b>Jami summadan hisoblang.</b> To‘lov usulida haq bo‘lsa, u tasdiqlash oynasida alohida qatorda chiqadi. Paketlarni bitta to‘lov usuli bilan solishtiring, aks holda hisob chalkashadi.</li>
      </ul>
      <h2 id="kerakli-nominal-bolmasa-qaysi-paketni">Kerakli nominal bo‘lmasa qaysi paketni tanlash kerak?</h2>
      <p>Botdagi ro‘yxatda siz qidirgan miqdor bo‘lmasligi mumkin. Bunday holatda uchta qoida yordam beradi.</p>
      <ul>
        <li><b>Qoida 1.</b> Kerakli miqdordan kam bo‘lmagan eng kichik paketni oling. Masalan, 500 G paketi bo‘lmasa, ro‘yxatda 500 dan keyin turgan paketni tanlaysiz.</li>
        <li><b>Qoida 2.</b> Ikki kichik paket bitta katta paketdan arzon tushmaydimi, tekshiring. Ikkala variantning jami summasini solishtiring yoki 100 G narxini hisoblang.</li>
        <li><b>Qoida 3.</b> Balansingizdagi Gold’ni hisobga oling. Kerakli miqdordan balansni ayirib, faqat yetishmayotgan qismini oling.</li>
      </ul>
      <p>Shartli misol (raqamlar namuna uchun): skin uchun 430 G kerak, balansda 80 G bor. 430 − 80 = 350, demak yana 350 G kerak. Botdagi ro‘yxatdan 350 dan kam bo‘lmagan eng kichik paketni topasiz. Ro‘yxatda kichikroq paketlar ham bo‘lsa, ularning yig‘indisini Qoida 2 bo‘yicha o‘sha paket bilan solishtiring.</p>
      <p>Gold’ni boshqa o‘yinchiga o‘tkazish mumkinligi tasdiqlanmagan. Do‘stingizga sovg‘a qilmoqchi bo‘lsangiz, buyurtmani to‘g‘ridan-to‘g‘ri uning o‘yinchi ID’siga bering.</p>
      <h2 id="500-gold-uchun-kartada-qancha">500 Gold uchun kartada qancha pul bo‘lishi kerak?</h2>
      <p>Kartada tasdiqlash oynasidagi jami summa turishi kerak. Bankingiz yoki to‘lov ilovangiz o‘tkazma uchun o‘z haqini olsa, uni ham qo‘shing — bu tarifingizga bog‘liq. Aniq raqamni shunday bilasiz:</p>
      <Steps>
        <Step title={"Paketni tanlang"}>botdagi Standoff 2 bo‘limida 500 G yoki unga eng yaqin kattaroq paketni bosing.</Step>
        <Step title={"To‘lov usulini tanlang"}>jami summa usulga qarab farq qilishi mumkin.</Step>
        <Step title={"Jami summani o‘qing"}>tasdiqlash oynasida paket narxi, usul haqi bo‘lsa uning qatori va jami summa ko‘rinadi.</Step>
        <Step title={"Kartani tekshiring"}>balansda kamida shu summa bo‘lsin.</Step>
        <Step title={"Aynan ko‘rsatilgan summani to‘lang"}>QR orqali to‘lovda boshqa summa avtomatik topilmaydi.</Step>
      </Steps>
      <p>Kartadagi pul aynan yetadigan darajada bo‘lsa, haqsiz usulni tanlang. Bunday usullar keyingi bo‘limdagi jadvalda.</p>
      <h2 id="tolov-usuli-jami-summani-ozgartiradimi">To‘lov usuli jami summani o‘zgartiradimi?</h2>
      <p>Ha, o‘zgartirishi mumkin. Paket narxi o‘zgarmaydi, lekin ayrim usullarda ustiga usul haqi qo‘shiladi. Quyidagi jadvalda StarsPaymee Mini App to‘lov oynasidagi usullar berilgan (2026-12-09 holati). Standoff 2 buyurtmangizda qaysi usullar chiqishini to‘lov oynasidan tekshiring.</p>
      <CompareTable
        headers={["To‘lov usuli", "Usul haqi", "Nimaga e’tibor berish kerak"]}
        rows={[
          ["QR code bilan to‘lash", "Haqsiz", "Faqat UzCard yoki HUMO kartasi bilan. QR’ni saqlab, bank ilovasidagi QR skaneri → «Galereya» orqali ochasiz va aynan ko‘rsatilgan summani to‘laysiz"],
          ["Click SuperApp", "Usul haqi bilan", "Haq tasdiqlash oynasida alohida qatorda ko‘rinadi"],
          ["Payme", "Usul haqi bilan", "Haq tasdiqlash oynasida alohida qatorda ko‘rinadi"],
          ["Uzum Bank", "Usul haqi bilan", "Haq tasdiqlash oynasida alohida qatorda ko‘rinadi"],
          ["Paynet (ilova yoki terminal)", "Usul haqi bilan", "Terminalda naqd pul bilan ham to‘lash mumkin"],
          ["Balansdan to‘lash", "Haqsiz", "Bot balansi oldindan to‘ldirilgan bo‘lishi kerak"],
        ]}
      />
      <p>To‘lov so‘mda qilinadi: xalqaro karta, kripto hamyon yoki VPN kerak emas. QR muddati tugasa, o‘sha QR bilan to‘lamang — yangi buyurtma oching. Gold’ni Telegram Stars bilan to‘lash mumkinligi tasdiqlanmagan.</p>
      <p>To‘lovda muammo chiqsa, kimga yozasiz? Axlebolt <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">maxfiylik siyosatida</a> to‘lov operatsiyalari haqida ma’lumot yig‘masligini va to‘lov ma’lumotlarini ko‘ra olmasligini yozgan (tekshirilgan: 2026-12-11). Shuning uchun to‘lov masalasida o‘yin supportiga emas, botning yordam xizmatiga yoki to‘lov ilovangiz supportiga murojaat qiling.</p>
      <h2 id="botda-gold-sotib-olish-qanday">Botda Gold sotib olish qanday bajariladi?</h2>
      <p>Bu yerda faqat qisqa tartib bor. Birinchi marta sotib olayotgan bo‘lsangiz, batafsil yo‘riqnomani <Link href="/blog/standoff-2-gold-sotib-olish">Standoff 2 Gold sotib olish haqidagi maqoladan</Link> o‘qing.</p>
      <Steps>
        <Step title={"ID’ni ko‘chiring"}>Standoff 2 har bir akkauntga avtomatik ravishda noyob raqamli ID beradi va akkauntni shu raqam orqali taniydi (<a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">Axlebolt maxfiylik siyosati</a>). Uni o‘yindan ko‘chirib oling.</Step>
        <Step title={"Botni oching"}>@StarsPaymee_bot’da o‘yinlar bo‘limidan Standoff 2 ni tanlang.</Step>
        <Step title={"ID va paketni kiriting"}>ID’ni o‘yindagi bilan solishtirib, kerakli paketni tanlang.</Step>
        <Step title={"To‘lang"}>tasdiqlash oynasidagi jami summani to‘laysiz. To‘lov tasdiqlangach, Gold odatda taxminan bir daqiqada o‘yin balansiga avtomatik tushadi.</Step>
      </Steps>
      <p>Gold uchun faqat o‘yinchi ID kerak. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi.</p>
      <p>Narxni hozir bilmoqchi bo‘lsangiz: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <h2 id="ota-onalar-uchun-farzand-gold">Ota-onalar uchun: farzand Gold so‘rasa byudjetni qanday belgilash mumkin?</h2>
      <p>Farzandingiz «500 Gold kerak» desa, avval raqam haqida emas, maqsad haqida gaplashing. Bola o‘zi hisoblashni o‘rgansa, keyingi safar so‘rovlari aniqroq bo‘ladi.</p>
      <ul>
        <li><b>Nima uchun kerakligini so‘rang.</b> Qaysi narsa, u necha Gold turadi va balansda qancha bor — yetishmayotgan miqdorni birga hisoblang.</li>
        <li><b>Summani birga ko‘ring.</b> Botda paketni tanlab, jami summani ekrandan birga o‘qing.</li>
        <li><b>Chegara qo‘ying.</b> Masalan, oyiga bitta paket yoki oldindan kelishilgan summa. Shunda har safar bahslashishga to‘g‘ri kelmaydi.</li>
        <li><b>To‘lovni o‘zingiz qiling.</b> Karta raqami va SMS kodni farzandga bermang. Batafsil — <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">onlayn to‘lovda karta xavfsizligi</Link> maqolasida.</li>
        <li><b>Firibgarlikdan ogohlantiring.</b> «Tekin Gold» va’da qilgan yoki parol so‘ragan odam — firibgar.</li>
      </ul>
      <p>Farzandingiz Telegram Stars ham so‘rasa, <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">ota-onalar uchun alohida maslahatlar</Link> bor.</p>
      <h2 id="xatoga-yol-qoymaslik-uchun-nimalarga">Xatoga yo‘l qo‘ymaslik uchun nimalarga e’tibor berish kerak?</h2>
      <p>Muammolarning ko‘pi uch joyda chiqadi: ID, summa va shoshqaloqlik.</p>
      <ul>
        <li><b>Noto‘g‘ri ID.</b> Bitta raqam xato bo‘lsa, Gold boshqa akkauntga tushishi mumkin. To‘lashdan oldin ID’ni o‘yindagi bilan yana bir bor solishtiring.</li>
        <li><b>Boshqa summa.</b> QR orqali to‘lovda aynan ko‘rsatilgan summani to‘lang, yaxlitlab o‘tkazmang.</li>
        <li><b>Ikkinchi marta to‘lash.</b> Gold odatdagi vaqtda kelmasa, qayta to‘lamang. Buyurtma raqami bilan <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing.</li>
        <li><b>O‘yin qoidalari.</b> O‘yindan tashqarida to‘ldirishga oid qoidalar bu maqolada tekshirilmagan. Savolingiz bo‘lsa, o‘yinning rasmiy saytida (<a href={"https://standoff2.com"} target="_blank" rel="noopener noreferrer">standoff2.com</a>) tekshiring.</li>
      </ul>
      <p>Boshqa o‘yinlarni so‘mda to‘ldirish yo‘llari <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> maqolasida jamlangan. Standoff 2 uchun narxni botda ko‘rib, so‘mda to‘laysiz: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Gold paketlari va so‘mdagi narxlarni ko‘rish</a>.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://standoff2.com/en/privacy-policy.html", label: "Privacy Policy (Axlebolt)" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "500 Gold uchun kartamda qancha pul bo‘lishi kerak?", answer: "Tasdiqlash oynasida chiqqan jami summa. Bankingiz o‘tkazma uchun alohida haq olsa, uni ham qo‘shasiz. Raqamni bilish uchun @StarsPaymee_bot’da 500 G yoki unga eng yaqin kattaroq paketni tanlang." },
  { question: "100 Gold necha so‘m turadi?", answer: "So‘mdagi narx botda ko‘rsatiladi va vaqti-vaqti bilan o‘zgaradi. 100 G alohida paket bo‘lmasa, istalgan paket narxini undagi Gold soniga bo‘lib, 100 ga ko‘paytiring." },
  { question: "1 000 Gold narxini qayerdan bilsam bo‘ladi?", answer: "@StarsPaymee_bot’dagi Standoff 2 bo‘limidan. Boshqa saytlar yoki eski postlardagi raqamlar to‘lov paytidagi summaga mos kelmasligi mumkin." },
  { question: "Botda 500 G paketi bo‘lmasa nima qilaman?", answer: "Ro‘yxatda 500 dan keyin turgan paketni oling yoki kichik paketlar yig‘indisi bilan solishtiring. Qaysi biri arzon chiqsa, o‘shani tanlang." },
  { question: "Katta paket olish har doim arzonroq chiqadimi?", answer: "Buni oldindan aytib bo‘lmaydi, 100 G narxini hisoblab ko‘rasiz. 100 G arzon chiqsa ham, ortiqcha Gold kerak bo‘lmasa, pul behuda ketadi." },
  { question: "Click yoki Payme orqali to‘lasam qimmatroq bo‘ladimi?", answer: "StarsPaymee Mini App to‘lov oynasida bu usullarda usul haqi bor va u alohida qatorda ko‘rinadi. QR code bilan to‘lash (UzCard yoki HUMO) va balansdan to‘lash haqsiz." },
  { question: "Gold sotib olish uchun parol yoki SMS kod kerakmi?", answer: "Yo‘q, faqat o‘yinchi ID kerak. Kimdir parol, SMS kod yoki akkauntga kirishni so‘rasa, u bilan muloqotni to‘xtating." },
  { question: "Do‘stimga Gold sovg‘a qilsam bo‘ladimi?", answer: "Ha, buyurtmada do‘stingizning o‘yinchi ID’sini kiritasiz. ID’ni u bilan qayta tekshiring: xato kiritilsa, Gold begona akkauntga tushishi mumkin." },
  { question: "To‘laganimdan keyin Gold qancha vaqtda tushadi?", answer: "To‘lov tasdiqlangach, odatda taxminan bir daqiqada. Kechiksa, qayta to‘lamang — buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "StarsPaymee Standoff 2 ning rasmiy do‘konimi?", answer: "Yo‘q, StarsPaymee — mustaqil xizmat va Axlebolt bilan hamkorlik qilaman demaydi. O‘yin qoidalari bo‘yicha savollarni standoff2.com saytida tekshiring." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Чтобы купить 500 Gold, на карте должна быть итоговая сумма, которую бот покажет в окне подтверждения. Она складывается из цены пакета и комиссии за способ оплаты, если такая есть. Цена Gold в Standoff 2 в сумах указана в @StarsPaymee_bot и меняется. Если пакета на 500 G нет, смотрите на ближайший пакет побольше.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#standoff-2-gold-narxi-qayerda", label: "Где посмотреть цену Gold в Standoff 2 и почему в статье нет цифр?" },
          { href: "#100-500-1-000-va", label: "100, 500, 1 000 и 3 000 Gold: как заполнить таблицу цен?" },
          { href: "#100-g-narxini-qanday-hisoblaysiz", label: "Как посчитать цену за 100 G?" },
          { href: "#kerakli-nominal-bolmasa-qaysi-paketni", label: "Какой пакет выбрать, если нужного номинала нет?" },
          { href: "#500-gold-uchun-kartada-qancha", label: "Сколько денег должно быть на карте, чтобы купить 500 Gold?" },
          { href: "#tolov-usuli-jami-summani-ozgartiradimi", label: "Зависит ли итоговая сумма от способа оплаты?" },
          { href: "#botda-gold-sotib-olish-qanday", label: "Как купить Gold через бота?" },
          { href: "#ota-onalar-uchun-farzand-gold", label: "Родителям: как определить бюджет, если ребёнок просит голду?" },
          { href: "#xatoga-yol-qoymaslik-uchun-nimalarga", label: "На что обратить внимание, чтобы не ошибиться?" },
        ]}
      />
      <h2 id="standoff-2-gold-narxi-qayerda">Где посмотреть цену Gold в Standoff 2 и почему в статье нет цифр?</h2>
      <p>Цена Gold в сумах появляется, когда вы выбираете пакет в <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Она меняется: цифра, записанная сегодня, завтра может устареть. Поэтому цен в сумах здесь нет — точную сумму показывает только бот.</p>
      <p>Если искать «сколько стоит 100 голды», разные сайты выдадут разные числа. Когда их опубликовали, неизвестно, и при оплате сумма может оказаться другой. Мы их не копируем и не сравниваем.</p>
      <p>Внутриигровые скидки и акции для этой статьи не проверялись. Поэтому ни процентов скидки, ни размеров бонуса в тексте нет.</p>
      <p>Можно ли покупать Gold вне игры? В <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">политике конфиденциальности</a> Axlebolt, владельца Standoff 2, сказано, что внутриигровые предметы покупают не только в самой игре, но и другими способами (проверено: 2026-12-11). Какие именно способы разрешены, эта фраза не уточняет. Правила игры о пополнении через сторонние сервисы в этой статье не проверялись. StarsPaymee — независимый сервис и не заявляет о партнёрстве с Axlebolt.</p>
      <h2 id="100-500-1-000-va">100, 500, 1 000 и 3 000 Gold: как заполнить таблицу цен?</h2>
      <p>Цен в таблице ниже нет: она подсказывает, что именно выписать из бота. Пакеты на 100, 500, 1 000 и 3 000 G не подтверждены на странице официального магазина. К тому же набор пакетов в продаже меняется, так что актуальный список смотрите в боте.</p>
      <CompareTable
        headers={["Сколько нужно", "Какой пакет брать в боте", "Итоговая сумма", "Цена за 100 G", "Дата"]}
        rows={[
          ["100 G", "Пакет на 100 G, а если его нет — самый маленький", "Показана в боте", "Итоговая сумма ÷ G × 100", "День покупки"],
          ["500 G", "Пакет на 500 G, а если его нет — ближайший побольше", "Показана в боте", "Итоговая сумма ÷ G × 100", "День покупки"],
          ["1 000 G", "Пакет на 1 000 G, а если его нет — ближайший побольше", "Показана в боте", "Итоговая сумма ÷ G × 100", "День покупки"],
          ["3 000 G", "Пакет на 3 000 G, а если его нет — ближайший побольше или несколько пакетов", "Показана в боте", "Итоговая сумма ÷ G × 100", "День покупки"],
        ]}
      />
      <Notice label={"Важно"}>Таблица актуальна на 2026-12-11. Цены в сумах в статью не включены — проверьте их в боте перед оплатой.</Notice>
      <p>Заполнить таблицу можно за несколько минут:</p>
      <Steps>
        <Step title={"Откройте список"}>посмотрите пакеты и цены в разделе Standoff 2 в боте.</Step>
        <Step title={"Выпишите два числа"}>количество Gold в пакете и итоговую сумму из окна подтверждения.</Step>
        <Step title={"Посчитайте цену за 100 G"}>по формуле из следующего раздела.</Step>
        <Step title={"Запишите дату"}>через несколько дней цена может измениться, поэтому перед покупкой проверьте её ещё раз.</Step>
      </Steps>
      <p>Если хотите узнать цены прямо сейчас: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Gold и цены в сумах</a>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="100-g-narxini-qanday-hisoblaysiz">Как посчитать цену за 100 G?</h2>
      <p>Чтобы сравнить разные пакеты, приведите их к одному количеству. Хватит одной формулы:</p>
      <Notice label={"Важно"}>Цена за 100 G = цена пакета ÷ количество Gold в пакете × 100</Notice>
      <p>Настоящие цены есть только в боте, поэтому в примере вместо чисел стоят буквы.</p>
      <ul>
        <li>Пусть пакет на 500 G стоит <b>A</b> сумов. Тогда 100 G обойдутся в A ÷ 500 × 100 = <b>A ÷ 5</b>.</li>
        <li>Пусть пакет на 1 000 G стоит <b>B</b> сумов. Тогда 100 G обойдутся в B ÷ 1 000 × 100 = <b>B ÷ 10</b>.</li>
        <li>Пусть пакет на 3 000 G стоит <b>C</b> сумов. Тогда 100 G обойдутся в C ÷ 3 000 × 100 = <b>C ÷ 30</b>.</li>
      </ul>
      <p>Отсюда простое правило: если B меньше 2A, то в пакете на 1 000 G каждые 100 G дешевле. Если B ровно равно 2A, разницы нет.</p>
      <p>При расчёте помните о двух вещах:</p>
      <ul>
        <li><b>Дешевле — не всегда выгоднее.</b> Если нужно 500 G, а вы берёте 1 000 G, то переплачиваете за лишний Gold, даже когда 100 G в большом пакете стоят меньше. Сначала определите, сколько вам нужно.</li>
        <li><b>Считайте от итоговой суммы.</b> Если у способа оплаты есть комиссия, в окне подтверждения она идёт отдельной строкой. Сравнивайте пакеты при одном и том же способе оплаты, иначе расчёт собьётся.</li>
      </ul>
      <h2 id="kerakli-nominal-bolmasa-qaysi-paketni">Какой пакет выбрать, если нужного номинала нет?</h2>
      <p>Нужного количества в списке бота может не оказаться. Тогда помогут три правила.</p>
      <ul>
        <li><b>Правило 1.</b> Берите самый маленький пакет из тех, что не меньше нужного количества. Например, если пакета на 500 G нет, выбирайте следующий после 500.</li>
        <li><b>Правило 2.</b> Проверьте, не выйдут ли два маленьких пакета дешевле одного большого. Сравните итоговые суммы или цену за 100 G.</li>
        <li><b>Правило 3.</b> Учтите Gold, который уже есть на балансе. Вычтите его из нужного количества и докупите только недостающее.</li>
      </ul>
      <p>Условный пример (числа взяты для наглядности): скин стоит 430 G, на балансе 80 G. 430 − 80 = 350, значит, не хватает 350 G. Находите в боте самый маленький пакет, в котором не меньше 350 G. Если есть пакеты поменьше, сравните их сумму с этим пакетом по правилу 2.</p>
      <p>Возможность передать Gold другому игроку не подтверждена. Если хотите сделать подарок другу, сразу указывайте в заказе его ID игрока.</p>
      <h2 id="500-gold-uchun-kartada-qancha">Сколько денег должно быть на карте, чтобы купить 500 Gold?</h2>
      <p>На карте нужна итоговая сумма из окна подтверждения. Если банк или платёжное приложение берёт свою комиссию за перевод, прибавьте и её — это зависит от вашего тарифа. Точную цифру узнаете так:</p>
      <Steps>
        <Step title={"Выберите пакет"}>в разделе Standoff 2 в боте нажмите на 500 G или ближайший пакет побольше.</Step>
        <Step title={"Выберите способ оплаты"}>от него может зависеть итоговая сумма.</Step>
        <Step title={"Прочитайте итог"}>в окне подтверждения видны цена пакета, строка с комиссией (если она есть) и итоговая сумма.</Step>
        <Step title={"Проверьте карту"}>на балансе должно быть не меньше этой суммы.</Step>
        <Step title={"Оплатите ровно столько, сколько указано"}>при оплате по QR другая сумма автоматически не распознаётся.</Step>
      </Steps>
      <p>Если денег на карте впритык, выбирайте способ без комиссии. Какие это способы, видно из таблицы в следующем разделе.</p>
      <h2 id="tolov-usuli-jami-summani-ozgartiradimi">Зависит ли итоговая сумма от способа оплаты?</h2>
      <p>Да, может зависеть. Цена самого пакета не меняется, но при некоторых способах к ней прибавляется комиссия. В таблице — способы из окна оплаты Mini App StarsPaymee (по состоянию на 2026-12-09). Какие из них доступны для вашего заказа Standoff 2, проверьте в самом окне оплаты.</p>
      <CompareTable
        headers={["Способ оплаты", "Комиссия", "На что обратить внимание"]}
        rows={[
          ["Оплата по QR-коду («QR code bilan to‘lash»)", "Нет", "Только с карты UzCard или HUMO. Сохраните QR, откройте его через QR-сканер банковского приложения → «Галерея» и оплатите ровно указанную сумму"],
          ["Click SuperApp", "Есть", "Комиссия указана отдельной строкой в окне подтверждения"],
          ["Payme", "Есть", "Комиссия указана отдельной строкой в окне подтверждения"],
          ["Uzum Bank", "Есть", "Комиссия указана отдельной строкой в окне подтверждения"],
          ["Paynet (приложение или терминал)", "Есть", "В терминале можно заплатить и наличными"],
          ["Оплата с баланса", "Нет", "Баланс бота нужно пополнить заранее"],
        ]}
      />
      <p>Оплата идёт в сумах: международная карта, криптокошелёк или VPN не нужны. Если срок действия QR истёк, не платите по нему — создайте новый заказ. Возможность оплатить Gold с помощью Telegram Stars не подтверждена.</p>
      <p>Куда писать, если с оплатой что-то не так? В <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">политике конфиденциальности</a> Axlebolt указано, что компания не собирает данные о платежах и не имеет доступа к платёжной информации (проверено: 2026-12-11). Поэтому с вопросами об оплате обращайтесь не в поддержку игры, а в поддержку бота или своего платёжного приложения.</p>
      <h2 id="botda-gold-sotib-olish-qanday">Как купить Gold через бота?</h2>
      <p>Здесь только краткий порядок. Если покупаете впервые, прочитайте подробную инструкцию — <Link href="/blog/standoff-2-gold-sotib-olish">как купить Gold в Standoff 2</Link>.</p>
      <Steps>
        <Step title={"Скопируйте ID"}>Standoff 2 автоматически присваивает каждому аккаунту уникальный числовой ID и по нему определяет аккаунт (<a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">политика конфиденциальности Axlebolt</a>). Скопируйте его из игры.</Step>
        <Step title={"Откройте бота"}>в @StarsPaymee_bot выберите Standoff 2 в разделе игр.</Step>
        <Step title={"Укажите ID и пакет"}>сверьте ID с тем, что в игре, и выберите нужный пакет.</Step>
        <Step title={"Оплатите"}>переведите итоговую сумму из окна подтверждения. После подтверждения оплаты Gold автоматически поступает на игровой баланс, обычно примерно за минуту.</Step>
      </Steps>
      <p>Для покупки Gold нужен только ID игрока. Пароль, SMS-код и доступ к аккаунту не запрашиваются.</p>
      <p>Хотите узнать цену сейчас: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Gold и цены в сумах</a>.</p>
      <h2 id="ota-onalar-uchun-farzand-gold">Родителям: как определить бюджет, если ребёнок просит голду?</h2>
      <p>Если ребёнок говорит «мне нужно 500 голды», начните не с суммы, а с цели. Когда он научится считать сам, в следующий раз попросит конкретнее.</p>
      <ul>
        <li><b>Спросите, для чего.</b> Что он хочет купить, сколько Gold это стоит и сколько уже есть на балансе — вместе посчитайте, чего не хватает.</li>
        <li><b>Посмотрите сумму вместе.</b> Выберите пакет в боте и прочитайте итог на экране.</li>
        <li><b>Установите лимит.</b> Например, один пакет в месяц или заранее оговорённая сумма. Тогда не придётся спорить каждый раз.</li>
        <li><b>Платите сами.</b> Не давайте ребёнку номер карты и SMS-код. Подробнее — в статье о <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">безопасности карты при онлайн-оплате</Link>.</li>
        <li><b>Предупредите о мошенниках.</b> Тот, кто обещает «бесплатную голду» или просит пароль, — мошенник.</li>
      </ul>
      <p>Если ребёнок просит ещё и Telegram Stars, для этого есть <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">отдельные советы родителям</Link>.</p>
      <h2 id="xatoga-yol-qoymaslik-uchun-nimalarga">На что обратить внимание, чтобы не ошибиться?</h2>
      <p>Чаще всего проблемы возникают из-за трёх вещей: ID, суммы и спешки.</p>
      <ul>
        <li><b>Неверный ID.</b> Из-за одной неправильной цифры Gold может уйти на чужой аккаунт. Перед оплатой ещё раз сверьте ID с игрой.</li>
        <li><b>Другая сумма.</b> При оплате по QR платите ровно столько, сколько указано, не округляйте.</li>
        <li><b>Повторная оплата.</b> Если Gold не пришёл в обычный срок, не платите второй раз. Напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> и укажите номер заказа.</li>
        <li><b>Правила игры.</b> Правила о пополнении вне игры в этой статье не проверялись. Если есть вопросы, загляните на официальный сайт игры (<a href={"https://standoff2.com"} target="_blank" rel="noopener noreferrer">standoff2.com</a>).</li>
      </ul>
      <p>Как пополнить другие игры в сумах, читайте в статье о <Link href="/blog/oyin-hisobini-toldirish">пополнении игрового счёта</Link>. А для Standoff 2 цена видна в боте, оплата — в сумах: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Gold и цены в сумах</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://standoff2.com/en/privacy-policy.html", label: "Privacy Policy (Axlebolt)" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Сколько денег нужно на карте, чтобы купить 500 Gold?", answer: "Столько, сколько указано в итоговой строке окна подтверждения. Если банк берёт отдельную комиссию за перевод, прибавьте и её. Чтобы узнать цифру, выберите в @StarsPaymee_bot пакет на 500 G или ближайший побольше." },
  { question: "Сколько сумов стоит 100 голды в Standoff 2?", answer: "Цену в сумах показывает бот, и время от времени она меняется. Если отдельного пакета на 100 G нет, разделите цену любого пакета на количество Gold в нём и умножьте на 100." },
  { question: "Где узнать цену 1 000 Gold?", answer: "В разделе Standoff 2 в @StarsPaymee_bot. Числа с других сайтов и из старых постов могут не совпасть с суммой при оплате." },
  { question: "Что делать, если в боте нет пакета на 500 G?", answer: "Возьмите следующий пакет после 500 или сравните его с суммой нескольких маленьких. Выбирайте тот вариант, который выйдет дешевле." },
  { question: "Большой пакет всегда выгоднее?", answer: "Заранее сказать нельзя — посчитайте цену за 100 G. И даже если она ниже, лишний Gold, который вам не нужен, — это потраченные впустую деньги." },
  { question: "Через Click или Payme выйдет дороже?", answer: "В окне оплаты Mini App StarsPaymee у этих способов есть комиссия, она видна отдельной строкой. Оплата по QR-коду (UzCard или HUMO) и с баланса бота — без комиссии." },
  { question: "Нужен ли пароль или SMS-код, чтобы купить Gold?", answer: "Нет, достаточно ID игрока. Если кто-то просит пароль, SMS-код или доступ к аккаунту, прекратите общение." },
  { question: "Можно ли подарить Gold другу?", answer: "Да, для этого укажите в заказе ID игрока вашего друга. Перепроверьте номер вместе с ним: при ошибке Gold может попасть на чужой аккаунт." },
  { question: "Через сколько придёт Gold после оплаты?", answer: "Обычно примерно через минуту после подтверждения оплаты. Если задерживается, не платите повторно — напишите в @StarsPaymeeSupport с номером заказа." },
  { question: "StarsPaymee — это официальный магазин Standoff 2?", answer: "Нет, это независимый сервис, который не заявляет о партнёрстве с Axlebolt. Вопросы о правилах игры уточняйте на сайте standoff2.com." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>To buy 500 Gold, your card needs to cover the total on the bot’s confirmation screen: the package price plus a payment fee, if your method has one. @StarsPaymee_bot shows the Standoff 2 Gold price in Uzbek so’m (UZS), and it changes over time. No exact 500 G package? Check the total for the next size up.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#standoff-2-gold-narxi-qayerda", label: "Where can you see the Standoff 2 Gold price, and why is there no figure here?" },
          { href: "#100-500-1-000-va", label: "100, 500, 1 000 and 3 000 Gold: how do you fill in the price table?" },
          { href: "#100-g-narxini-qanday-hisoblaysiz", label: "How do you calculate the price per 100 G?" },
          { href: "#kerakli-nominal-bolmasa-qaysi-paketni", label: "Which package should you choose if your amount isn’t listed?" },
          { href: "#500-gold-uchun-kartada-qancha", label: "How much money do you need on your card for 500 Gold?" },
          { href: "#tolov-usuli-jami-summani-ozgartiradimi", label: "Does the payment method change the total?" },
          { href: "#botda-gold-sotib-olish-qanday", label: "How do you buy Gold in the bot?" },
          { href: "#ota-onalar-uchun-farzand-gold", label: "For parents: how do you set a budget when your child asks for Gold?" },
          { href: "#xatoga-yol-qoymaslik-uchun-nimalarga", label: "What should you watch out for to avoid mistakes?" },
        ]}
      />
      <h2 id="standoff-2-gold-narxi-qayerda">Where can you see the Standoff 2 Gold price, and why is there no figure here?</h2>
      <p>The price in so’m appears in <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> when you select a package. It changes from time to time, so a number written today could be out of date tomorrow. That’s why this article doesn’t quote a price in so’m: only the bot shows the exact amount.</p>
      <p>Search for “100 Gold price in Uzbekistan” and you’ll find different numbers on different sites. There’s often no way to tell when they were written, and they may not match what you see at checkout. We don’t copy or compare them here.</p>
      <p>We haven’t checked in-game discounts or promotions for this article either, so you won’t find any discount percentages or bonus amounts below.</p>
      <p>Can you buy Gold outside the game? The <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">privacy policy</a> of Axlebolt, the company behind Standoff 2, says in-game items can be purchased in ways other than through the game itself (checked: 2026-12-11). However, that sentence doesn’t spell out which ways are allowed. We haven’t verified the game’s rules on third-party top-ups for this article. StarsPaymee is an independent service and doesn’t claim any partnership with Axlebolt.</p>
      <h2 id="100-500-1-000-va">100, 500, 1 000 and 3 000 Gold: how do you fill in the price table?</h2>
      <p>The table below has no prices. It shows exactly what to write down from the bot. We couldn’t confirm the 100, 500, 1 000 and 3 000 G packages on the official store page. The packages on sale also change, so check the bot for the current list.</p>
      <CompareTable
        headers={["Gold you need", "Which package to choose in the bot", "Total", "Price per 100 G", "Date"]}
        rows={[
          ["100 G", "The 100 G package if there is one; otherwise the smallest package", "Shown in the bot", "Total ÷ G × 100", "Day of purchase"],
          ["500 G", "The 500 G package if there is one; otherwise the next size up", "Shown in the bot", "Total ÷ G × 100", "Day of purchase"],
          ["1 000 G", "The 1 000 G package if there is one; otherwise the next size up", "Shown in the bot", "Total ÷ G × 100", "Day of purchase"],
          ["3 000 G", "The 3 000 G package if there is one; otherwise the next size up or several packages", "Shown in the bot", "Total ÷ G × 100", "Day of purchase"],
        ]}
      />
      <Notice label={"Important"}>Table status: 2026-12-11. Prices in so’m are not included in this article, so check the bot before you pay.</Notice>
      <p>You can fill it in yourself in a few minutes:</p>
      <Steps>
        <Step title={"Open the list"}>look at the packages and prices in the bot’s Standoff 2 section.</Step>
        <Step title={"Write down two numbers"}>the amount of Gold in the package and the total on the confirmation screen.</Step>
        <Step title={"Work out the price per 100 G"}>use the formula in the next section.</Step>
        <Step title={"Note the date"}>the price may be different in a few days, so look again before you buy.</Step>
      </Steps>
      <p>Want to see the prices right now? <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Gold packages and prices in so’m</a>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="100-g-narxini-qanday-hisoblaysiz">How do you calculate the price per 100 G?</h2>
      <p>To compare packages of different sizes, convert them all to the same amount. One formula does the job:</p>
      <Notice label={"Important"}>Price per 100 G = package price ÷ Gold in the package × 100</Notice>
      <p>Since the real prices are in the bot, the examples use letters instead of numbers.</p>
      <ul>
        <li>Say a 500 G package costs <b>A</b> so’m in the bot. Price per 100 G: A ÷ 500 × 100 = <b>A ÷ 5</b>.</li>
        <li>Say a 1 000 G package costs <b>B</b> so’m. Price per 100 G: B ÷ 1 000 × 100 = <b>B ÷ 10</b>.</li>
        <li>Say a 3 000 G package costs <b>C</b> so’m. Price per 100 G: C ÷ 3 000 × 100 = <b>C ÷ 30</b>.</li>
      </ul>
      <p>This gives you a simple rule: if B is less than 2A, each 100 G is cheaper in the 1 000 G package. If B is exactly 2A, the price per 100 G is the same either way.</p>
      <p>Keep two things in mind when you do the math:</p>
      <ul>
        <li><b>Cheaper per 100 G isn’t always the better deal.</b> If you need 500 G but buy 1 000 G, you’re paying for extra Gold even though the price per 100 G is lower. Work out how much you need first.</li>
        <li><b>Use the total.</b> If your payment method has a fee, it appears on a separate line on the confirmation screen. Compare packages using the same payment method, or the numbers won’t line up.</li>
      </ul>
      <h2 id="kerakli-nominal-bolmasa-qaysi-paketni">Which package should you choose if your amount isn’t listed?</h2>
      <p>The bot may not have the exact amount you’re looking for. Three rules help here.</p>
      <ul>
        <li><b>Rule 1.</b> Buy the smallest package that covers the amount you need. For example, if there’s no 500 G package, pick the next one above 500 on the list.</li>
        <li><b>Rule 2.</b> Check whether two small packages cost less than one large one. Compare the totals for both options or work out the price per 100 G.</li>
        <li><b>Rule 3.</b> Count the Gold you already have. Subtract your balance from the amount you need and buy only what’s missing.</li>
      </ul>
      <p>Here’s a hypothetical example (the numbers are just for illustration): a skin costs 430 G and you have 80 G. 430 − 80 = 350, so you need another 350 G. Find the smallest package in the bot with at least 350 G. If there are smaller packages too, use Rule 2 to compare their combined cost with that one.</p>
      <p>We can’t confirm that Gold can be transferred to another player. If you’re buying it as a gift, place the order directly to your friend’s player ID.</p>
      <h2 id="500-gold-uchun-kartada-qancha">How much money do you need on your card for 500 Gold?</h2>
      <p>Your card needs to hold the total shown on the confirmation screen. If your bank or payment app charges its own transfer fee, add that too; it depends on your plan. Here’s how to find the exact figure:</p>
      <Steps>
        <Step title={"Choose a package"}>in the bot’s Standoff 2 section, tap 500 G or the next size up.</Step>
        <Step title={"Choose a payment method"}>the total may vary depending on the method.</Step>
        <Step title={"Read the total"}>the confirmation screen shows the package price, a separate line for the payment fee if there is one, and the total.</Step>
        <Step title={"Check your card"}>make sure the balance is at least that amount.</Step>
        <Step title={"Pay the exact amount shown"}>with QR payments, any other amount won’t be matched automatically.</Step>
      </Steps>
      <p>If you have only just enough on your card, pick a method with no fee. The table in the next section shows which ones those are.</p>
      <h2 id="tolov-usuli-jami-summani-ozgartiradimi">Does the payment method change the total?</h2>
      <p>Yes, it can. The package price stays the same, but some methods add a fee on top. The table below lists the methods in the StarsPaymee Mini App payment window (as of 2026-12-09). Check the payment window to see which ones are available for your Standoff 2 order.</p>
      <CompareTable
        headers={["Payment method", "Fee", "What to know"]}
        rows={[
          ["Pay with QR code", "No fee", "UzCard or HUMO cards only. Save the QR code, open it in your banking app through QR scanner → “Gallery”, and pay the exact amount shown"],
          ["Click SuperApp", "Fee applies", "The fee appears on a separate line on the confirmation screen"],
          ["Payme", "Fee applies", "The fee appears on a separate line on the confirmation screen"],
          ["Uzum Bank", "Fee applies", "The fee appears on a separate line on the confirmation screen"],
          ["Paynet (app or terminal)", "Fee applies", "You can also pay in cash at a terminal"],
          ["Pay from balance", "No fee", "You need to top up your bot balance first"],
        ]}
      />
      <p>You pay in so’m, with no need for an international card, a crypto wallet or a VPN. If the QR code expires, don’t pay with it; open a new order instead. We can’t confirm that Gold can be paid for with Telegram Stars.</p>
      <p>Who do you contact if something goes wrong with a payment? Axlebolt’s <a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">privacy policy</a> says the company doesn’t collect data about payment transactions and can’t access your payment information (checked: 2026-12-11). So for payment issues, contact the bot’s support team or your payment app’s support rather than the game’s.</p>
      <h2 id="botda-gold-sotib-olish-qanday">How do you buy Gold in the bot?</h2>
      <p>This is just the short version. If it’s your first purchase, read the full <Link href="/blog/standoff-2-gold-sotib-olish">guide to buying Standoff 2 Gold</Link>.</p>
      <Steps>
        <Step title={"Copy your ID"}>Standoff 2 automatically gives every account a unique numeric ID and uses it to identify that account (<a href={"https://standoff2.com/en/privacy-policy.html"} target="_blank" rel="noopener noreferrer">Axlebolt privacy policy</a>). Copy it from the game.</Step>
        <Step title={"Open the bot"}>go to the games section in @StarsPaymee_bot and choose Standoff 2.</Step>
        <Step title={"Enter your ID and pick a package"}>check the ID against the one in the game, then select the package you need.</Step>
        <Step title={"Pay"}>pay the total on the confirmation screen. Once payment is confirmed, Gold usually reaches your in-game balance automatically in about a minute.</Step>
      </Steps>
      <p>All you need to buy Gold is a player ID. You won’t be asked for a password, SMS code or account login.</p>
      <p>To check today’s price: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Gold packages and prices in so’m</a>.</p>
      <h2 id="ota-onalar-uchun-farzand-gold">For parents: how do you set a budget when your child asks for Gold?</h2>
      <p>If your child says “I need 500 Gold”, start by talking about what it’s for rather than the number. Once kids learn to do the math themselves, their next request will be more specific.</p>
      <ul>
        <li><b>Ask what it’s for.</b> Which item is it, how much Gold does it cost, and how much is already in the account? Work out the missing amount together.</li>
        <li><b>Look at the price together.</b> Choose the package in the bot and read the total on the screen together.</li>
        <li><b>Set a limit.</b> For example, one package a month or an amount agreed in advance. That way you won’t have the same argument every time.</li>
        <li><b>Make the payment yourself.</b> Don’t give your child your card number or SMS codes. There’s more in our article on <Link href="/blog/onlayn-tolovda-karta-xavfsizligi">card safety when paying online</Link>.</li>
        <li><b>Warn them about scams.</b> Anyone who promises “free Gold” or asks for a password is a scammer.</li>
      </ul>
      <p>If your child is asking for Telegram Stars too, we have <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">separate advice for parents</Link>.</p>
      <h2 id="xatoga-yol-qoymaslik-uchun-nimalarga">What should you watch out for to avoid mistakes?</h2>
      <p>Most problems come down to three things: the ID, the amount and rushing.</p>
      <ul>
        <li><b>Wrong ID.</b> One wrong digit and the Gold could end up in someone else’s account. Check the ID against the game once more before you pay.</li>
        <li><b>Wrong amount.</b> With QR payments, pay the exact amount shown and don’t round it.</li>
        <li><b>Paying twice.</b> If the Gold doesn’t arrive in the usual time, don’t pay again. Message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</li>
        <li><b>Game rules.</b> We haven’t verified the rules on topping up outside the game for this article. If you have questions, check the game’s official site (<a href={"https://standoff2.com"} target="_blank" rel="noopener noreferrer">standoff2.com</a>).</li>
      </ul>
      <p>For ways to top up other games in so’m, see our article on <Link href="/blog/oyin-hisobini-toldirish">topping up your game account</Link>. For Standoff 2, check the price in the bot and pay in so’m: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">View Gold packages and prices in so’m</a>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://standoff2.com/en/privacy-policy.html", label: "Privacy Policy (Axlebolt)" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "How much money do I need on my card for 500 Gold?", answer: "The total shown on the confirmation screen, plus your bank’s transfer fee if it charges one. To see the figure, choose 500 G or the next size up in @StarsPaymee_bot." },
  { question: "How much is 100 Gold in so’m?", answer: "The bot shows the price in so’m, and it changes from time to time. If there’s no separate 100 G package, divide any package’s price by the Gold in it and multiply by 100." },
  { question: "Where can I check the price of 1 000 Gold?", answer: "In the Standoff 2 section of @StarsPaymee_bot. Figures on other sites or in old posts may not match the amount at checkout." },
  { question: "What if the bot doesn’t have a 500 G package?", answer: "Take the next package above 500 on the list, or compare it with the combined cost of smaller packages. Go with whichever is cheaper." },
  { question: "Is a bigger package always cheaper?", answer: "There’s no way to know in advance, so work out the price per 100 G. Even if it’s lower, you’re wasting money if you don’t need the extra Gold." },
  { question: "Will it cost more if I pay with Click or Payme?", answer: "In the StarsPaymee Mini App payment window, these methods carry a fee, shown on a separate line. Paying with a QR code (UzCard or HUMO) or from your balance has no fee." },
  { question: "Do I need a password or SMS code to buy Gold?", answer: "No, only a player ID. If anyone asks for your password, an SMS code or access to your account, stop talking to them." },
  { question: "Can I buy Gold as a gift for a friend?", answer: "Yes, just enter your friend’s player ID in the order. Double-check it with them first: if it’s wrong, the Gold could go to a stranger’s account." },
  { question: "How long does Gold take to arrive after I pay?", answer: "Usually about a minute after the payment is confirmed. If it’s late, don’t pay again; message @StarsPaymeeSupport with your order number." },
  { question: "Is StarsPaymee the official Standoff 2 store?", answer: "No, StarsPaymee is an independent service and doesn’t claim any partnership with Axlebolt. For questions about the game’s rules, check standoff2.com." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  keywords: ["standoff 2 gold narxi","100 gold necha som","500 gold necha som","1000 gold necha som","standoff 2 gold somda","standoff 2 gold sotib olish","standof 2 golda narxi","1000 голды в сумах","стандофф 2 голда цена","сколько стоит 100 голды","голда стандофф 2 купить узбекистан"],
  howToSteps: [
    { name: "Ro‘yxatni oching", text: "botdagi Standoff 2 bo‘limida paketlar va narxlarni ko‘ring." },
    { name: "Ikki raqamni yozib oling", text: "paketdagi Gold soni va tasdiqlash oynasidagi jami summa." },
    { name: "100 G narxini hisoblang", text: "keyingi bo‘limdagi formula bilan." },
    { name: "Sanani yozing", text: "bir necha kundan keyin narx o‘zgargan bo‘lishi mumkin, shuning uchun xariddan oldin qayta qarang." },
  ],
  locales: {
    uz: {
      title: "Standoff 2 Gold narxi: 100, 500 va 1 000 Gold necha so‘m turadi?",
      excerpt: "Standoff 2 Gold’ning so‘mdagi narxi @StarsPaymee_bot’da paket tanlanganda chiqadi, kartada esa tasdiqlash oynasidagi jami summa turishi kerak. Maqolada 100 G hisobi va paket tanlash qoidasi bor.",
      metaTitle: "Standoff 2 Gold narxi: 100, 500",
      metaDescription: "Standoff 2 Gold’ning so‘mdagi narxi @StarsPaymee_bot’da paket tanlanganda chiqadi, kartada esa tasdiqlash oynasidagi jami summa turishi kerak.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Сколько стоит Gold в Standoff 2: цена 100, 500 и 1 000 Gold в сумах",
      excerpt: "Цена Gold в Standoff 2 в сумах появляется в @StarsPaymee_bot при выборе пакета, а на карте нужна итоговая сумма из окна подтверждения. В статье — расчёт цены за 100 G и правила выбора пакета.",
      metaTitle: "Сколько стоит Gold в Standoff 2",
      metaDescription: "Цена Gold в Standoff 2 в сумах появляется в @StarsPaymee_bot при выборе пакета, а на карте нужна итоговая сумма из окна подтверждения.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Standoff 2 Gold Price: How Much Are 100, 500 and 1 000 Gold in So’m?",
      excerpt: "@StarsPaymee_bot shows the Standoff 2 Gold price in so’m once you pick a package, and your card must cover the total on the confirmation screen. Includes the 100 G formula and package rules.",
      metaTitle: "Standoff 2 Gold Price: How Much Are 100, 500",
      metaDescription: "@StarsPaymee_bot shows the Standoff 2 Gold price in so’m once you pick a package, and your card must cover the total on the confirmation screen.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
