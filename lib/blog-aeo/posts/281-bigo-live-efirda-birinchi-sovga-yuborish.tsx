import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "bigo-live-efirda-birinchi-sovga-yuborish";

/**
 * BIGO LIVE’da sovg‘a yuborish: efirda qaysi tugma olmosni sarflaydi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-14): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: BIGO LIVE’da olmosi bor, lekin hali sovg‘a yubormagan tomoshabin efirda sovg‘ani qanday yuborish va qaysi tugma olmosni sarflashini «bigoda sovga yuborish» so‘zi bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-14):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Bigoda sovg‘a yuborishda olmosni sovg‘a belgisi emas, tanlangan sovg‘ani jo‘natadigan Send tugmasi sarflaydi. Belgini ochish va narxlarni ko‘rish — hali faqat tanlov. Shuning uchun Send’dan oldin uch narsani tekshiring: bitta sovg‘a necha olmos, nechta tanlangan va u kimga ketadi. Birinchi safar arzon sovg‘adan bitta yuborish kifoya.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#bigoda-sovga-yuborish-qaysi-bosish", label: "Bigoda sovg‘a yuborish: qaysi bosish olmosni sarflaydi?" },
          { href: "#efirga-kirishdan-oldin-nimani-tekshirish", label: "Efirga kirishdan oldin nimani tekshirish kerak?" },
          { href: "#birinchi-arzon-sovgani-qanday-yuborasiz", label: "Birinchi arzon sovg‘ani qanday yuborasiz: 6 qadam" },
          { href: "#sovga-narxi-va-jami-olmos", label: "Sovg‘a narxi va jami olmos qanday hisoblanadi?" },
          { href: "#sonini-tanlashda-adashmaslik-uchun-nima", label: "Sonini tanlashda adashmaslik uchun nima qilish kerak?" },
          { href: "#kop-mehmonli-xonada-sovga-kimga", label: "Ko‘p mehmonli xonada sovg‘a kimga ketadi?" },
          { href: "#sovga-ketganini-qanday-bilasiz", label: "Sovg‘a ketganini qanday bilasiz?" },
          { href: "#send-bosildi-lekin-sovga-ketmadi", label: "Send bosildi, lekin sovg‘a ketmadi: sababi nimada?" },
          { href: "#sovga-yuborayotganda-olmosni-qanday-asrash", label: "Sovg‘a yuborayotganda olmosni qanday asrash kerak?" },
        ]}
      />
      <h2 id="bigoda-sovga-yuborish-qaysi-bosish">Bigoda sovg‘a yuborish: qaysi bosish olmosni sarflaydi?</h2>
      <p>Efirda sovg‘a yuborish bir necha bosishdan iborat. Ularning ko‘pi tanlovga tegishli, balansga esa oxirgisi ta’sir qiladi.</p>
      <CompareTable
        headers={["Harakat", "Nima uchun kerak", "Olmosga ta’siri"]}
        rows={[
          ["Sovg‘a belgisini ochish", "Sovg‘alar ro‘yxatini ko‘rish", "Sarflanmaydi"],
          ["Sovg‘ani belgilash", "Narxini o‘qish va tanlash", "Sarflanmaydi"],
          ["Sonni o‘zgartirish", "Nechta ketishini belgilash", "Hali sarflanmaydi, lekin jami summa o‘zgaradi"],
          ["Oluvchini tanlash", "Sovg‘a kimga borishini belgilash", "Sarflanmaydi"],
          ["Send", "Sovg‘ani jo‘natish", "Olmos shu yerda sarflanadi"],
        ]}
      />
      <Notice label={"Muhim"}>Jadvalda ilovadagi odatiy tartib berilgan. Uni BIGO’ning rasmiy sahifasidan tasdiqlay olmadik. Tugmaning joyi, ko‘rinishi va yozuvi ilova versiyasiga qarab farq qilishi mumkin.</Notice>
      <p>Send’dan keyin «Rostdan ham yuborasizmi?» degan oyna chiqishiga ishonmang: bunday oyna borligi tasdiqlanmagan. Send’ni oxirgi qadam deb biling va hamma narsani undan oldin tekshiring.</p>
      <h2 id="efirga-kirishdan-oldin-nimani-tekshirish">Efirga kirishdan oldin nimani tekshirish kerak?</h2>
      <p>Efir boshlangach, shoshib qolish oson. Quyidagilarni oldindan ko‘rib qo‘ysangiz, panel ochilganda faqat sovg‘ani tanlash qoladi.</p>
      <ul>
        <li><b>Balans.</b> Ilovada Me → Wallet bo‘limini oching va olmos sonini yozib qo‘ying. Bu raqam sovg‘a ketgan-ketmaganini aniqlashda kerak bo‘ladi.</li>
        <li><b>Akkaunt.</b> Bir nechta akkauntingiz bo‘lsa, olmos aynan hozir kirganingizda turganini tekshiring. BIGO ID Me bo‘limida, nik ostida yoziladi va 7–10 raqamdan iborat.</li>
        <li><b>Olmos kimda.</b> Sovg‘a yuborish uchun olmos sizning akkauntingizda turishi kerak. Boshlovchining ID’siga olingan olmos sovg‘a hisoblanmaydi va Beans’ga aylanmaydi. Bu farq <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">sovg‘a uchun olmos kimning ID’siga olinishi</Link> haqidagi maqolada misollar bilan tushuntirilgan.</li>
        <li><b>Limit.</b> Bugun ko‘pi bilan necha olmos sarflashingizni efirdan oldin hal qiling.</li>
        <li><b>Internet.</b> Aloqa uzilib tursa, sovg‘a ketgan-ketmaganini bilish qiyinlashadi. Barqaror tarmoqqa ulaning.</li>
      </ul>
      <p>Olmos va Beans’ni aralashtirmang. Olmos — siz sarflaydigan balans, Beans esa boshlovchi tomonidagi alohida hisob.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="birinchi-arzon-sovgani-qanday-yuborasiz">Birinchi arzon sovg‘ani qanday yuborasiz: 6 qadam</h2>
      <p>Misol uchun narxi 5 olmos bo‘lgan sovg‘ani olamiz. Bu shartli raqam: haqiqiy sovg‘alar va ularning narxini ilovadagi paneldan qarang.</p>
      <Steps>
        <Step title={"Efirga kiring"}>boshlovchining nomi va avatarini tekshiring. O‘xshash nikli boshqa odamning efiriga kirib qolmaganingizga ishonch hosil qiling.</Step>
        <Step title={"Sovg‘a belgisini bosing"}>sovg‘alar paneli ochiladi. Bu bosqichda hech narsa yuborilmaydi, ro‘yxatni bemalol ko‘rib chiqing.</Step>
        <Step title={"Arzon sovg‘ani belgilang va narxini o‘qing"}>narx so‘mda emas, olmosda bo‘ladi. Misolimizda bitta sovg‘a 5 olmos. Narxni topa olmasangiz, keyingi qadamga o‘tmang.</Step>
        <Step title={"Sonini tekshiring"}>birinchi marta 1 ta qoldiring. Boshqa raqam turgan bo‘lsa, uni o‘zgartiring.</Step>
        <Step title={"Oluvchini tekshiring"}>sovg‘a kimga ketayotganini ko‘ring. Efirda bir necha kishi bo‘lsa, bu qadamni o‘tkazib yubormang.</Step>
        <Step title={"Send’ni bir marta bosing"}>natijani kuting. Ekran darhol o‘zgarmasa ham, tugmani ketma-ket bosmang.</Step>
      </Steps>
      <p>Ilovangiz boshqa tilda bo‘lsa, Send o‘rnida shu ma’nodagi boshqa so‘z turishi mumkin. Yozuviga emas, vazifasiga qarang: bu tanlangan sovg‘ani jo‘natadigan tugma.</p>
      <p>Fikringizdan qaytsangiz, Send’ni bosmasdan panelni yoping. Sovg‘ani belgilab qo‘yishning o‘zi uni yuborish degani emas.</p>
      <h3>Arzon sovg‘ani qanday tanlaysiz?</h3>
      <p>Sovg‘aning rasmiga qarab narxini taxmin qilmang: oddiy ko‘ringan belgi ham siz kutgandan qimmat bo‘lishi mumkin. Bir nechta sovg‘aning olmosdagi narxini o‘qib, eng kichik raqamlisini oling.</p>
      <p>Ro‘yxat bir necha bo‘limga ajratilgan bo‘lsa, ularning hammasiga qarang. Birinchi ochilgan bo‘limda eng arzon sovg‘alar turgan bo‘lishi shart emas. Do‘stingiz aytgan narxga ham tayanmang, sovg‘alar va narxlar o‘zgarishi mumkin. Hisobni faqat o‘z ekraningizdagi raqam bilan qiling.</p>
      <h2 id="sovga-narxi-va-jami-olmos">Sovg‘a narxi va jami olmos qanday hisoblanadi?</h2>
      <p>Hisob ikki amaldan iborat:</p>
      <ul>
        <li>bitta sovg‘a narxi × soni = jami sarf;</li>
        <li>balans − jami sarf = qoldiq.</li>
      </ul>
      <p>Balansingizda 100 olmos bor, sovg‘a esa 5 olmos turadi, deylik. Ikkala raqam ham shartli.</p>
      <CompareTable
        headers={["Soni", "Jami sarf", "100 olmosdan qoldiq"]}
        rows={[
          ["1 ta", "5 olmos", "95 olmos"],
          ["3 ta", "15 olmos", "85 olmos"],
          ["10 ta", "50 olmos", "50 olmos"],
          ["20 ta", "100 olmos", "0"],
          ["21 ta", "105 olmos", "Balans yetmaydi, 5 olmos kam"],
        ]}
      />
      <p>Sovg‘a arzon bo‘lsa ham, sonini oshirish balansni tez kamaytiradi: 5 olmoslik sovg‘adan 10 tasi balansning yarmini oladi.</p>
      <p>Ikki xil sovg‘a yubormoqchi bo‘lsangiz, har birini alohida hisoblab, keyin qo‘shing. Masalan, 5 olmosdan 2 ta va 20 olmosdan 1 ta: 10 + 20 = 30 olmos. 100 olmosdan 70 tasi qoladi.</p>
      <p>Teskari hisob ham foydali. Limitingiz 30 olmos bo‘lsa, uni sovg‘a narxiga bo‘ling: 30 ÷ 5 = 6. Demak, bu sovg‘adan ko‘pi bilan 6 ta yuborasiz.</p>
      <p>Panelda jami summa ko‘rinmasligi mumkin. Unda narxni songa o‘zingiz ko‘paytiring va natijani Wallet’dagi balans bilan solishtiring.</p>
      <h2 id="sonini-tanlashda-adashmaslik-uchun-nima">Sonini tanlashda adashmaslik uchun nima qilish kerak?</h2>
      <p>Narxni o‘qib, sonini o‘qimaslik oson. Odam 5 olmos ketadi deb o‘ylaydi, panelda esa 10 ta tanlangan bo‘ladi. Natijada 50 olmos sarflanadi.</p>
      <p>Buning oldini olish uchun:</p>
      <ul>
        <li>har Send’dan oldin sonni qayta o‘qing, hatto hozirgina yuborgan bo‘lsangiz ham;</li>
        <li>boshqa sovg‘ani tanlasangiz, narx va sonni yangidan tekshiring;</li>
        <li>birinchi sovg‘a qanday ketganini ko‘rmaguncha sonni oshirmang;</li>
        <li>birinchi bosishdan keyin balansni ko‘rmasdan Send’ni takrorlamang.</li>
      </ul>
      <p>Send’ni ikkinchi marta bosish oldingi urinishni tezlashtirmaydi, yangi sovg‘a bo‘lib ketishi mumkin. Unda misolimizdagi sarf 5 emas, 10 olmos bo‘ladi.</p>
      <p>Son tanlanadigan joy ilova versiyasiga qarab turlicha ko‘rinishi mumkin. Uni topa olmasangiz va nechta sovg‘a ketishi noma’lum bo‘lsa, Send’ni bosmay turing.</p>
      <h2 id="kop-mehmonli-xonada-sovga-kimga">Ko‘p mehmonli xonada sovg‘a kimga ketadi?</h2>
      <p>Bitta boshlovchi olib borayotgan efirda adashish ehtimoli kam. Bir necha kishi o‘tirgan xonada esa sovg‘a xona egasiga ham, mehmonlardan biriga ham mo‘ljallangan bo‘lishi mumkin. Shuning uchun oluvchi alohida tekshiriladi.</p>
      <p>Masalan, xonada «Madina» va «Madina_07» degan ikki ishtirokchi bor. Nikning boshigagina qarasangiz, sovg‘ani boshqa odamga yuborib qo‘yishingiz hech gap emas. Send’dan oldin nikni oxirigacha o‘qing, keyin avatarni efirdagi odam bilan solishtiring.</p>
      <p>Oluvchi qaysi tugma bilan tanlanishi rasmiy manbada tasdiqlanmagan, shu sabab aniq nom yozmaymiz. Amaliy qoida bunday: panelda kimga ketayotgani ko‘rinmasa, Send’ni bosmang. Avval efirdagi chatda boshlovchidan so‘rang yoki ilovaning yordam bo‘limiga murojaat qiling.</p>
      <p>Birinchi sovg‘ani bitta boshlovchili efirda yuborgan qulayroq. Unda narx, son va Send bilan tanishib olasiz, oluvchini tanlash esa keyingi safarga qoladi.</p>
      <h2 id="sovga-ketganini-qanday-bilasiz">Sovg‘a ketganini qanday bilasiz?</h2>
      <p>Ikki xil belgi bor: efirdagi ko‘rinish va balansdagi raqam.</p>
      <ul>
        <li><b>Efirda.</b> Sovg‘a animatsiyasi va chatda yuboruvchining nomi ko‘rinishi mumkin. Lekin bu har bir sovg‘ada bir xil bo‘lishi tasdiqlanmagan. Chat tez oqayotgan bo‘lsa, yozuvni payqamay qolish ham oson.</li>
        <li><b>Balansda.</b> Me → Wallet’ni ochib, olmos sonini oldin yozib qo‘ygan raqam bilan solishtiring. Bu ishonchliroq tekshiruv.</li>
      </ul>
      <p>Shartli misol: balans 100 edi, hozir 95. Demak, 5 olmoslik sovg‘adan bittasi ketgan. Balans 90 bo‘lsa, ikkita ketgan: yo son 2 turgan, yo Send ikki marta bosilgan.</p>
      <p>Animatsiyani ko‘rmadingiz, lekin balans kamaygan bo‘lsa, sovg‘ani qayta yubormang. Efirdan chiqib qayta kiring va balansni yana bir marta tekshiring.</p>
      <h2 id="send-bosildi-lekin-sovga-ketmadi">Send bosildi, lekin sovg‘a ketmadi: sababi nimada?</h2>
      <p>Avval balansga qarang. U o‘zgarmagan bo‘lsa, sovg‘a, ehtimol, jo‘natilmagan va sababini xotirjam izlash mumkin.</p>
      <CompareTable
        headers={["Holat", "Ehtimoliy sabab", "Nima qilinadi"]}
        rows={[
          ["Olmos yetmaydi", "Jami sarf balansdan katta", "Sonni kamaytiring yoki arzonroq sovg‘a tanlang"],
          ["Balans nol ko‘rinadi", "Boshqa akkauntga kirilgan", "Me bo‘limidagi BIGO ID’ni olmos olingan ID bilan solishtiring"],
          ["Ekran qotib qoldi", "Aloqa uzilgan", "Internetni tiklang, balansni ko‘ring, keyin qayta urining"],
          ["Balans kamaydi, animatsiya yo‘q", "Ekran yoki chat kechikkan", "Qayta yubormang, efirga yangidan kiring"],
          ["Sovg‘a boshqa odamga yoki ko‘p sonda ketdi", "Oluvchi yoki son tekshirilmagan", "Ilova yordamiga yozing, lekin olmos qaytishiga tayanmang"],
        ]}
      />
      <p>Yuborilgan sovg‘ani bekor qilish imkoniyati rasmiy manbada tasdiqlanmagan. Shuning uchun «xato bo‘lsa, qaytarib olaman» degan hisob bilan Send’ni bosmang.</p>
      <p>Yordamga yozganda sovg‘a yuborilgan vaqt, oluvchining nomi yoki ID’si, sovg‘a soni va sarflangan olmosni ko‘rsating. Balansning oldingi va keyingi holatini ham qo‘shing.</p>
      <p>Kimga yozish vaziyatga bog‘liq:</p>
      <ul>
        <li><b>sovg‘a efirda noto‘g‘ri ketgan bo‘lsa</b> — BIGO ilovasining o‘z yordamiga. Olmos sotgan bot efirda yuborilgan sovg‘ani qaytara olmaydi;</li>
        <li><b>@Gempayuz_bot’da olingan olmos balansga tushmagan bo‘lsa</b> — <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga, buyurtma raqami bilan.</li>
      </ul>
      <h2 id="sovga-yuborayotganda-olmosni-qanday-asrash">Sovg‘a yuborayotganda olmosni qanday asrash kerak?</h2>
      <p>Sovg‘a yuborish uchun parol, SMS kod yoki akkauntga kirish ma’lumotini hech kimga berish kerak emas. Chatda yoki shaxsiy xabarda «sovg‘ani tasdiqlash uchun kod yuboring» deyishsa, javob bermang. «Menga sovg‘a tashlang, ikki baravar qilib qaytaraman» degan va’daga ham ishonmang.</p>
      <p>Olmosni efirning qizg‘in paytida emas, oldindan belgilangan limit bo‘yicha sarflang. Limit tugadimi, panelni yoping. O‘smirlar xarajatni ota-onasi bilan oldindan kelishib olgani ma’qul.</p>
      <p>Interfeys yangilansa, o‘zgarishlarni <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">BIGO’ning rasmiy blogidan</a> yoki ilovaning yordam bo‘limidan tekshiring.</p>
      <h3>Olmos yetmay qolsa</h3>
      <p>Olmosni o‘z BIGO ID’ingizga so‘mda olish mumkin: <a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">BIGO Diamond paketlarini ko‘rish</a>. Bot ID bo‘yicha nikni ko‘rsatadi, uni to‘lovdan oldin o‘zingizniki bilan solishtiring. Nominallar va narx botda ko‘rsatiladi, olmos odatda taxminan 3 daqiqada tushadi. To‘lov UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali qilinadi.</p>
      <p>Xarid haqida batafsilroq <Link href="/blog/bigo-live-olmos-sotib-olish">BIGO LIVE olmosini sotib olish</Link> maqolasida, boshqa ilova va o‘yinlar haqida esa <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> qo‘llanmasida o‘qing.</p>
    </>
  );
}

const faqUz = [
  { question: "Sovg‘a belgisi ochildi. Qaysi tugma olmosni sarflaydi?", answer: "Olmosni Send sarflaydi, ya’ni tanlangan sovg‘ani jo‘natadigan tugma. Ilova boshqa tilda bo‘lsa, yozuvi farq qilishi mumkin, shuning uchun vazifasiga qarab toping." },
  { question: "Sovg‘ani tanlab, yubormasdan panelni yopsam, olmos ketadimi?", answer: "Odatda yo‘q, chunki sovg‘a hali jo‘natilmagan. Ishonch hosil qilish uchun Me → Wallet’da olmos soni o‘zgarmaganini ko‘ring." },
  { question: "BIGO LIVE’da eng arzon sovg‘a necha olmos turadi?", answer: "Aniq raqam bu maqolada tasdiqlanmagan. Efirdagi sovg‘alar panelini ochib, narxlarni solishtiring: ro‘yxatni ko‘rishning o‘zi olmos sarflamaydi." },
  { question: "Birinchi marta nechta sovg‘a yuborgan ma’qul?", answer: "Bitta. Shunda balansdan qancha ketgani darhol bilinadi, xato bo‘lsa ham yo‘qotish kichik bo‘ladi." },
  { question: "Xato yuborilgan sovg‘ani qaytarib olsa bo‘ladimi?", answer: "Bunday imkoniyat borligi tasdiqlanmagan, shuning uchun unga tayanmang. BIGO ilovasining yordamiga vaqt, oluvchi va miqdorni yozib murojaat qiling, qarorni ularning o‘zi beradi." },
  { question: "Boshlovchi sovg‘ani kim yuborganini ko‘radimi?", answer: "Yuboruvchining nomi efirda ko‘rinishi mumkin, lekin bu har bir sovg‘a uchun tasdiqlanmagan. Nomingiz ko‘rinishini istamasangiz, sovg‘a yashirin ketadi deb hisoblamang va avval ilova yordamidan aniqlang." },
  { question: "Olmosim bor, lekin efirda balans nol ko‘rinyapti. Nega?", answer: "Ehtimol, boshqa akkauntdan kirgansiz. Profilingizdagi BIGO ID’ni olmos olingan ID bilan solishtiring. Ular bir xil bo‘lsa, ilovani yopib qayta oching." },
  { question: "Boshlovchining ID’siga olmos olsam, bu sovg‘a hisoblanadimi?", answer: "Yo‘q. U boshlovchining oddiy olmos balansiga qo‘shiladi va yechib olinmaydi. Sovg‘a qilish uchun olmosni o‘zingizga olib, efirda yuboring." },
  { question: "Bigo podarka yuborish uchun parol yoki SMS kod kerakmi?", answer: "Yo‘q, sovg‘a o‘z akkauntingizdan, ilovaning ichida yuboriladi. Shu bahonada kod yoki parol so‘ragan odamni firibgar deb biling." },
  { question: "Likee’dagi balans bilan BIGO LIVE’da sovg‘a yuborsa bo‘ladimi?", answer: "Yo‘q, bular alohida ilovalar va balanslari umumiy emas. BIGO LIVE efiri uchun olmos aynan BIGO akkauntingizda bo‘lishi kerak." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Когда вы отправляете подарок в BIGO LIVE, алмазы тратит не значок подарка, а кнопка Send, которая отправляет выбранное. Открыть панель и посмотреть цены — это ещё только выбор. Поэтому до Send проверьте три вещи: сколько алмазов стоит один подарок, сколько штук выбрано и кому он уйдёт. Для первого раза хватит одного недорогого подарка.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#bigoda-sovga-yuborish-qaysi-bosish", label: "Подарок в BIGO LIVE: какое нажатие списывает алмазы?" },
          { href: "#efirga-kirishdan-oldin-nimani-tekshirish", label: "Что проверить до входа в эфир?" },
          { href: "#birinchi-arzon-sovgani-qanday-yuborasiz", label: "Как отправить первый недорогой подарок: 6 шагов" },
          { href: "#sovga-narxi-va-jami-olmos", label: "Как посчитать цену подарка и общий расход алмазов?" },
          { href: "#sonini-tanlashda-adashmaslik-uchun-nima", label: "Как не ошибиться с количеством?" },
          { href: "#kop-mehmonli-xonada-sovga-kimga", label: "Кому уйдёт подарок в комнате с несколькими гостями?" },
          { href: "#sovga-ketganini-qanday-bilasiz", label: "Как понять, что подарок отправлен?" },
          { href: "#send-bosildi-lekin-sovga-ketmadi", label: "Нажали Send, а подарок не ушёл: в чём причина?" },
          { href: "#sovga-yuborayotganda-olmosni-qanday-asrash", label: "Как не потерять алмазы, отправляя подарки?" },
        ]}
      />
      <h2 id="bigoda-sovga-yuborish-qaysi-bosish">Подарок в BIGO LIVE: какое нажатие списывает алмазы?</h2>
      <p>Отправка подарка в эфире состоит из нескольких нажатий. Почти все они относятся к выбору, а на баланс влияет последнее.</p>
      <CompareTable
        headers={["Действие", "Зачем оно нужно", "Что с алмазами"]}
        rows={[
          ["Открыть значок подарка", "Посмотреть список подарков", "Не тратятся"],
          ["Выделить подарок", "Узнать цену и выбрать", "Не тратятся"],
          ["Изменить количество", "Указать, сколько штук уйдёт", "Пока не тратятся, но общая сумма меняется"],
          ["Выбрать получателя", "Указать, кому достанется подарок", "Не тратятся"],
          ["Send", "Отправить подарок", "Алмазы списываются здесь"],
        ]}
      />
      <Notice label={"Важно"}>В таблице показан обычный для приложения порядок. Подтвердить его по официальной странице BIGO нам не удалось. Расположение, вид и название кнопок могут отличаться в зависимости от версии приложения.</Notice>
      <p>Не рассчитывайте, что после Send появится окно «Вы точно хотите отправить?»: его наличие не подтверждено. Считайте Send последним шагом и проверяйте всё до него.</p>
      <h2 id="efirga-kirishdan-oldin-nimani-tekshirish">Что проверить до входа в эфир?</h2>
      <p>Когда эфир уже идёт, легко поторопиться. Если заранее проверить эти пункты, в панели останется только выбрать подарок.</p>
      <ul>
        <li><b>Баланс.</b> Откройте в приложении Me → Wallet и запишите количество алмазов. По этому числу вы потом поймёте, ушёл ли подарок.</li>
        <li><b>Аккаунт.</b> Если аккаунтов несколько, убедитесь, что алмазы лежат именно на том, в который вы сейчас вошли. BIGO ID указан в разделе Me под ником и состоит из 7–10 цифр.</li>
        <li><b>У кого алмазы.</b> Чтобы отправить подарок, алмазы должны быть на вашем аккаунте. Алмазы, купленные на ID ведущего, подарком не считаются и в Beans не превращаются. Разница разобрана на примерах в статье о том, <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">на чей ID покупать алмазы для подарка</Link>.</li>
        <li><b>Лимит.</b> Ещё до эфира решите, сколько алмазов максимум вы готовы сегодня потратить.</li>
        <li><b>Интернет.</b> Если связь обрывается, трудно понять, ушёл подарок или нет. Подключитесь к стабильной сети.</li>
      </ul>
      <p>Не путайте алмазы и Beans. Алмазы — это баланс, который тратите вы, а Beans — отдельный счёт на стороне ведущего.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="birinchi-arzon-sovgani-qanday-yuborasiz">Как отправить первый недорогой подарок: 6 шагов</h2>
      <p>Для примера возьмём подарок за 5 алмазов. Это условная цифра: реальные подарки и цены смотрите в панели приложения.</p>
      <Steps>
        <Step title={"Зайдите в эфир"}>проверьте имя и аватар ведущего. Убедитесь, что не попали к другому человеку с похожим ником.</Step>
        <Step title={"Нажмите на значок подарка"}>откроется панель. На этом этапе ничего не отправляется, список можно спокойно изучить.</Step>
        <Step title={"Выделите недорогой подарок и посмотрите цену"}>она указана в алмазах, а не в сумах. В нашем примере один подарок стоит 5 алмазов. Если цену найти не удалось, к следующему шагу не переходите.</Step>
        <Step title={"Проверьте количество"}>в первый раз оставьте 1 штуку. Если стоит другое число, измените его.</Step>
        <Step title={"Проверьте получателя"}>посмотрите, кому уйдёт подарок. Если в эфире несколько человек, этот шаг не пропускайте.</Step>
        <Step title={"Нажмите Send один раз"}>и дождитесь результата. Даже если экран изменился не сразу, не жмите на кнопку снова и снова.</Step>
      </Steps>
      <p>Если приложение на другом языке, вместо Send может стоять другое слово с тем же смыслом. Ориентируйтесь не на надпись, а на функцию: это кнопка, которая отправляет выбранный подарок.</p>
      <p>Передумали — закройте панель, не нажимая Send. Выделить подарок ещё не значит его отправить.</p>
      <h3>Как выбрать недорогой подарок?</h3>
      <p>Не угадывайте цену по картинке: даже простой на вид значок может стоить больше, чем вы ожидали. Сравните цены нескольких подарков в алмазах и возьмите тот, у которого число меньше.</p>
      <p>Если список разбит на разделы, просмотрите их все. Самые дешёвые подарки не обязательно лежат в том разделе, который открылся первым. На цену, которую назвал друг, тоже не полагайтесь: подарки и цены могут меняться. Считайте только по числам на своём экране.</p>
      <h2 id="sovga-narxi-va-jami-olmos">Как посчитать цену подарка и общий расход алмазов?</h2>
      <p>Расчёт состоит из двух действий:</p>
      <ul>
        <li>цена одного подарка × количество = общий расход;</li>
        <li>баланс − общий расход = остаток.</li>
      </ul>
      <p>Допустим, на балансе 100 алмазов, а подарок стоит 5 алмазов. Оба числа условные.</p>
      <CompareTable
        headers={["Количество", "Общий расход", "Остаток от 100 алмазов"]}
        rows={[
          ["1 шт.", "5 алмазов", "95 алмазов"],
          ["3 шт.", "15 алмазов", "85 алмазов"],
          ["10 шт.", "50 алмазов", "50 алмазов"],
          ["20 шт.", "100 алмазов", "0"],
          ["21 шт.", "105 алмазов", "Баланса не хватит, недостаёт 5 алмазов"],
        ]}
      />
      <p>Даже с дешёвым подарком баланс быстро тает, если увеличить количество: 10 подарков по 5 алмазов заберут половину.</p>
      <p>Если хотите отправить два разных подарка, посчитайте каждый отдельно, а потом сложите. Например, 2 штуки по 5 алмазов и 1 за 20: 10 + 20 = 30 алмазов. Из 100 останется 70.</p>
      <p>Полезен и обратный расчёт. Если ваш лимит — 30 алмазов, разделите его на цену подарка: 30 ÷ 5 = 6. Значит, таких подарков можно отправить не больше 6.</p>
      <p>Общая сумма в панели может и не отображаться. Тогда сами умножьте цену на количество и сравните результат с балансом в Wallet.</p>
      <h2 id="sonini-tanlashda-adashmaslik-uchun-nima">Как не ошибиться с количеством?</h2>
      <p>Легко посмотреть на цену и не заметить количество. Человек думает, что потратит 5 алмазов, а в панели выбрано 10 штук. В итоге уходит 50 алмазов.</p>
      <p>Чтобы этого избежать:</p>
      <ul>
        <li>перечитывайте количество перед каждым Send, даже если только что уже отправляли подарок;</li>
        <li>выбрали другой подарок — заново проверьте и цену, и количество;</li>
        <li>не увеличивайте количество, пока не увидите, как ушёл первый подарок;</li>
        <li>после первого нажатия не повторяйте Send, не посмотрев на баланс.</li>
      </ul>
      <p>Второе нажатие Send не ускоряет предыдущую попытку: оно может отправить ещё один подарок. Тогда в нашем примере вы потратите не 5, а 10 алмазов.</p>
      <p>Место, где выбирают количество, в разных версиях приложения может выглядеть по-разному. Если вы его не нашли и непонятно, сколько подарков уйдёт, пока не нажимайте Send.</p>
      <h2 id="kop-mehmonli-xonada-sovga-kimga">Кому уйдёт подарок в комнате с несколькими гостями?</h2>
      <p>В эфире с одним ведущим ошибиться сложно. А в комнате, где сидят несколько человек, подарок может предназначаться и владельцу комнаты, и кому-то из гостей. Поэтому получателя проверяют отдельно.</p>
      <p>Например, в комнате есть два участника: «Madina» и «Madina_07». Если взглянуть только на начало ника, подарок легко отправить не тому человеку. До Send прочитайте ник до конца, а затем сравните аватар с человеком в эфире.</p>
      <p>Какой кнопкой выбирают получателя, официальный источник не подтверждает, поэтому точного названия мы не приводим. Правило на практике простое: если в панели не видно, кому уходит подарок, не нажимайте Send. Сначала спросите ведущего в чате эфира или обратитесь в раздел помощи приложения.</p>
      <p>Первый подарок удобнее отправить в эфире с одним ведущим. Там вы освоитесь с ценой, количеством и кнопкой Send, а выбор получателя останется на следующий раз.</p>
      <h2 id="sovga-ketganini-qanday-bilasiz">Как понять, что подарок отправлен?</h2>
      <p>Есть два признака: то, что видно в эфире, и число на балансе.</p>
      <ul>
        <li><b>В эфире.</b> Могут появиться анимация подарка и имя отправителя в чате. Но не подтверждено, что так бывает с каждым подарком. К тому же в быстром чате запись легко пропустить.</li>
        <li><b>На балансе.</b> Откройте Me → Wallet и сравните количество алмазов с числом, которое записали заранее. Этот способ надёжнее.</li>
      </ul>
      <p>Условный пример: на балансе было 100, теперь 95. Значит, ушёл один подарок за 5 алмазов. Если осталось 90, ушло два: либо стояло количество 2, либо Send нажали дважды.</p>
      <p>Если анимации вы не увидели, но баланс уменьшился, не отправляйте подарок повторно. Выйдите из эфира, зайдите снова и ещё раз проверьте баланс.</p>
      <h2 id="send-bosildi-lekin-sovga-ketmadi">Нажали Send, а подарок не ушёл: в чём причина?</h2>
      <p>Сначала посмотрите на баланс. Если он не изменился, подарок, скорее всего, не отправлен, и причину можно искать спокойно.</p>
      <CompareTable
        headers={["Ситуация", "Вероятная причина", "Что делать"]}
        rows={[
          ["Не хватает алмазов", "Общий расход больше баланса", "Уменьшите количество или выберите подарок дешевле"],
          ["Баланс показывает ноль", "Вы вошли в другой аккаунт", "Сравните BIGO ID в разделе Me с тем, на который покупали алмазы"],
          ["Экран завис", "Пропала связь", "Восстановите интернет, проверьте баланс и только потом пробуйте снова"],
          ["Баланс уменьшился, анимации нет", "Экран или чат отстаёт", "Не отправляйте повторно, зайдите в эфир заново"],
          ["Подарок ушёл не тому человеку или в большем количестве", "Не проверили получателя или число", "Напишите в поддержку приложения, но на возврат алмазов не рассчитывайте"],
        ]}
      />
      <p>Возможность отменить отправленный подарок официальным источником не подтверждена. Поэтому не нажимайте Send с мыслью «если ошибусь, верну обратно».</p>
      <p>В обращении в поддержку укажите время отправки, имя или ID получателя, количество подарков и сколько алмазов потрачено. Добавьте, каким был баланс до и после.</p>
      <p>Куда писать, зависит от ситуации:</p>
      <ul>
        <li><b>подарок в эфире ушёл не туда</b> — в поддержку самого приложения BIGO. Бот, в котором вы купили алмазы, не может вернуть подарок, отправленный в эфире;</li>
        <li><b>алмазы, купленные в @Gempayuz_bot, не пришли на баланс</b> — в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>, с номером заказа.</li>
      </ul>
      <h2 id="sovga-yuborayotganda-olmosni-qanday-asrash">Как не потерять алмазы, отправляя подарки?</h2>
      <p>Чтобы отправить подарок, никому не нужно сообщать пароль, SMS-код или данные для входа в аккаунт. Если в чате или личных сообщениях просят «прислать код для подтверждения подарка», не отвечайте. Не верьте и обещаниям вроде «кинь мне подарок, верну вдвое больше».</p>
      <p>Тратьте алмазы не на эмоциях в разгар эфира, а по заранее установленному лимиту. Лимит закончился — закройте панель. Подросткам лучше заранее согласовать расходы с родителями.</p>
      <p>Если интерфейс обновился, проверьте изменения в <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">официальном блоге BIGO</a> или в разделе помощи приложения.</p>
      <h3>Если алмазов не хватило</h3>
      <p>Алмазы можно купить за сумы на свой BIGO ID: <a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">посмотреть пакеты BIGO Diamond</a>. Бот показывает ник по ID — сверьте его со своим до оплаты. Номиналы и цены указаны в боте, алмазы обычно приходят примерно за 3 минуты. Оплатить можно через UzCard, HUMO, Click, Uzum Bank или с баланса бота GemPay.</p>
      <p>Подробнее о покупке читайте в статье <Link href="/blog/bigo-live-olmos-sotib-olish">как купить алмазы BIGO LIVE</Link>, а о других приложениях и играх — в руководстве <Link href="/blog/oyin-hisobini-toldirish">по пополнению игрового счёта</Link>.</p>
    </>
  );
}

const faqRu = [
  { question: "Панель подарков открылась. Какая кнопка тратит алмазы?", answer: "Алмазы тратит Send — кнопка, которая отправляет выбранный подарок. В приложении на другом языке надпись может отличаться, поэтому ищите кнопку по её функции." },
  { question: "Если выбрать подарок и закрыть панель без отправки, алмазы спишутся?", answer: "Обычно нет, ведь подарок ещё не отправлен. Чтобы убедиться, откройте Me → Wallet и проверьте, что количество алмазов не изменилось." },
  { question: "Сколько алмазов стоит самый дешёвый подарок в BIGO LIVE?", answer: "Точная цифра в этой статье не подтверждена. Откройте панель подарков в эфире и сравните цены: сам просмотр списка алмазы не тратит." },
  { question: "Сколько подарков лучше отправить в первый раз?", answer: "Один. Так сразу видно, сколько ушло с баланса, и даже при ошибке потеря будет небольшой." },
  { question: "Можно ли вернуть подарок, отправленный по ошибке?", answer: "Такая возможность не подтверждена, поэтому не рассчитывайте на неё. Напишите в поддержку приложения BIGO, укажите время, получателя и количество — решение принимают там." },
  { question: "Видит ли ведущий, кто отправил подарок?", answer: "Имя отправителя может появиться в эфире, но для каждого подарка это не подтверждено. Если не хотите, чтобы его увидели, не считайте отправку анонимной и сначала уточните это в поддержке приложения." },
  { question: "Алмазы у меня есть, но в эфире баланс показывает ноль. Почему?", answer: "Возможно, вы вошли в другой аккаунт. Сравните BIGO ID в профиле с тем, на который покупали алмазы. Если они совпадают, закройте приложение и откройте снова." },
  { question: "Если купить алмазы на ID ведущего, это будет подарком?", answer: "Нет. Они попадут на обычный алмазный баланс ведущего, и вывести их он не сможет. Чтобы сделать подарок, купите алмазы себе и отправьте его в эфире." },
  { question: "Нужен ли пароль или SMS-код, чтобы отправить подарок в BIGO?", answer: "Нет, подарок отправляется с вашего аккаунта внутри приложения. Того, кто под этим предлогом просит код или пароль, считайте мошенником." },
  { question: "Можно ли отправить подарок в BIGO LIVE с баланса Likee?", answer: "Нет, это отдельные приложения, и общего баланса у них нет. Для эфира в BIGO LIVE алмазы должны быть именно на вашем аккаунте BIGO." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>When you send a gift on BIGO LIVE, the gift icon doesn’t spend your diamonds. The Send button does, because it sends the gift you’ve selected. Opening the panel and browsing prices is still just choosing. So check three things before you tap Send: how many diamonds one gift costs, how many are selected, and who will receive them. For your first time, one cheap gift is enough.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#bigoda-sovga-yuborish-qaysi-bosish", label: "Sending a gift on BIGO LIVE: which tap spends diamonds?" },
          { href: "#efirga-kirishdan-oldin-nimani-tekshirish", label: "What should you check before joining a live stream?" },
          { href: "#birinchi-arzon-sovgani-qanday-yuborasiz", label: "How to send your first cheap gift in 6 steps" },
          { href: "#sovga-narxi-va-jami-olmos", label: "How do you work out the gift price and total diamonds?" },
          { href: "#sonini-tanlashda-adashmaslik-uchun-nima", label: "How do you avoid sending the wrong quantity?" },
          { href: "#kop-mehmonli-xonada-sovga-kimga", label: "Who gets the gift in a multi-guest room?" },
          { href: "#sovga-ketganini-qanday-bilasiz", label: "How do you know the gift was sent?" },
          { href: "#send-bosildi-lekin-sovga-ketmadi", label: "You tapped Send but the gift didn’t go: what’s wrong?" },
          { href: "#sovga-yuborayotganda-olmosni-qanday-asrash", label: "How do you protect your diamonds when sending gifts?" },
        ]}
      />
      <h2 id="bigoda-sovga-yuborish-qaysi-bosish">Sending a gift on BIGO LIVE: which tap spends diamonds?</h2>
      <p>Sending a gift during a live stream takes several taps. Most of them are about choosing, and only the last one affects your balance.</p>
      <CompareTable
        headers={["Action", "What it’s for", "Effect on diamonds"]}
        rows={[
          ["Opening the gift icon", "Seeing the list of gifts", "Nothing spent"],
          ["Selecting a gift", "Reading the price and choosing", "Nothing spent"],
          ["Changing the quantity", "Setting how many will go", "Nothing spent yet, but the total changes"],
          ["Choosing the recipient", "Setting who gets the gift", "Nothing spent"],
          ["Send", "Sending the gift", "Diamonds are spent here"],
        ]}
      />
      <Notice label={"Important"}>The table describes the usual order in the app. We couldn’t confirm it on an official BIGO page. The button’s position, look and label may differ depending on your app version.</Notice>
      <p>Don’t count on an “Are you sure?” window after Send: we have no confirmation that one exists. Treat Send as the final step and check everything before it.</p>
      <h2 id="efirga-kirishdan-oldin-nimani-tekshirish">What should you check before joining a live stream?</h2>
      <p>It’s easy to rush once a stream is under way. If you go through this list beforehand, all that’s left to do in the panel is pick a gift.</p>
      <ul>
        <li><b>Balance.</b> Open Me → Wallet in the app and write down your diamond count. You’ll need this number to tell whether a gift was actually sent.</li>
        <li><b>Account.</b> If you have more than one account, make sure the diamonds are in the one you’re logged in to now. Your BIGO ID is in the Me section, under your nickname, and has 7–10 digits.</li>
        <li><b>Who holds the diamonds.</b> To send a gift, you need the diamonds in your own account. Diamonds bought for the host’s ID don’t count as a gift and don’t turn into Beans. Our article on <Link href="/blog/bigo-live-sovga-uchun-kimning-id-siga-olmos">whose ID to use when buying diamonds for a gift</Link> explains the difference with examples.</li>
        <li><b>Limit.</b> Decide before the stream how many diamonds you’re willing to spend today.</li>
        <li><b>Internet.</b> If your connection keeps dropping, it’s harder to tell whether a gift went through. Use a stable network.</li>
      </ul>
      <p>Don’t mix up diamonds and Beans. Diamonds are the balance you spend, while Beans are a separate count on the host’s side.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="birinchi-arzon-sovgani-qanday-yuborasiz">How to send your first cheap gift in 6 steps</h2>
      <p>Let’s take a gift that costs 5 diamonds. This is a made-up number: check the panel in your app for real gifts and their prices.</p>
      <Steps>
        <Step title={"Join the stream"}>check the host’s name and avatar. Make sure you haven’t ended up in the stream of someone with a similar nickname.</Step>
        <Step title={"Tap the gift icon"}>the gift panel opens. Nothing is sent at this stage, so take your time looking through the list.</Step>
        <Step title={"Select a cheap gift and read its price"}>it’s shown in diamonds, not in so‘m. In our example, one gift costs 5 diamonds. If you can’t find the price, don’t move on to the next step.</Step>
        <Step title={"Check the quantity"}>leave it at 1 the first time. If it shows another number, change it.</Step>
        <Step title={"Check the recipient"}>see who the gift is going to. Don’t skip this step if there are several people in the stream.</Step>
        <Step title={"Tap Send once"}>then wait for the result. Even if the screen doesn’t change right away, don’t keep tapping.</Step>
      </Steps>
      <p>If your app is in another language, you may see a different word with the same meaning instead of Send. Go by what the button does, not by its label: it’s the one that sends the selected gift.</p>
      <p>If you change your mind, close the panel without tapping Send. Selecting a gift isn’t the same as sending it.</p>
      <h3>How do you pick a cheap gift?</h3>
      <p>Don’t guess the price from the picture: even a plain-looking icon can cost more than you expect. Read the diamond prices of several gifts and take the one with the lowest number.</p>
      <p>If the list is split into several tabs, look through all of them. The tab that opens first won’t necessarily have the cheapest gifts. Don’t rely on a price a friend told you either, because gifts and prices can change. Use only the number on your own screen.</p>
      <h2 id="sovga-narxi-va-jami-olmos">How do you work out the gift price and total diamonds?</h2>
      <p>The math takes two steps:</p>
      <ul>
        <li>price of one gift × quantity = total spent;</li>
        <li>balance − total spent = what’s left.</li>
      </ul>
      <p>Say you have 100 diamonds and the gift costs 5. Both numbers are only examples.</p>
      <CompareTable
        headers={["Quantity", "Total spent", "Left from 100 diamonds"]}
        rows={[
          ["1", "5 diamonds", "95 diamonds"],
          ["3", "15 diamonds", "85 diamonds"],
          ["10", "50 diamonds", "50 diamonds"],
          ["20", "100 diamonds", "0"],
          ["21", "105 diamonds", "Not enough, 5 diamonds short"],
        ]}
      />
      <p>Even with a cheap gift, raising the quantity drains your balance quickly: ten 5-diamond gifts take half of it.</p>
      <p>If you want to send two different gifts, work out each one separately and then add them up. For example, 2 gifts at 5 diamonds and 1 gift at 20 diamonds: 10 + 20 = 30 diamonds. That leaves 70 out of 100.</p>
      <p>It also helps to count backwards. If your limit is 30 diamonds, divide it by the gift price: 30 ÷ 5 = 6. So you can send this gift 6 times at most.</p>
      <p>The panel may not show the total. In that case, multiply the price by the quantity yourself and compare the result with your Wallet balance.</p>
      <h2 id="sonini-tanlashda-adashmaslik-uchun-nima">How do you avoid sending the wrong quantity?</h2>
      <p>It’s easy to read the price and miss the quantity. You think you’re spending 5 diamonds, but the panel is set to 10 gifts, and 50 diamonds are gone.</p>
      <p>To prevent this:</p>
      <ul>
        <li>read the quantity again before every Send, even if you sent a gift just a moment ago;</li>
        <li>if you switch to another gift, check both the price and the quantity again;</li>
        <li>don’t raise the quantity until you’ve seen how the first gift went;</li>
        <li>don’t tap Send again after the first tap without checking your balance.</li>
      </ul>
      <p>A second tap on Send won’t speed up the first attempt. It may go out as a new gift. In our example, you’d then spend 10 diamonds instead of 5.</p>
      <p>The place where you set the quantity may look different depending on the app version. If you can’t find it and don’t know how many gifts will go, hold off on Send.</p>
      <h2 id="kop-mehmonli-xonada-sovga-kimga">Who gets the gift in a multi-guest room?</h2>
      <p>In a stream with a single host, there’s little chance of a mix-up. In a room with several people, a gift may be meant for the room owner or for one of the guests, so the recipient needs a separate check.</p>
      <p>For example, a room has two participants called “Madina” and “Madina_07”. If you only look at the start of the nickname, you can easily send the gift to the wrong person. Before you tap Send, read the nickname to the end, then compare the avatar with the person in the stream.</p>
      <p>No official source we could check confirms which button selects the recipient, so we don’t give an exact name. The practical rule is this: if the panel doesn’t show who the gift is going to, don’t tap Send. Ask the host in the stream chat first, or contact the app’s help section.</p>
      <p>It’s easier to send your first gift in a single-host stream. You’ll get used to the price, the quantity and Send, and you can leave choosing a recipient for next time.</p>
      <h2 id="sovga-ketganini-qanday-bilasiz">How do you know the gift was sent?</h2>
      <p>There are two signs: what you see in the stream and the number in your balance.</p>
      <ul>
        <li><b>In the stream.</b> You may see a gift animation and the sender’s name in the chat. We can’t confirm that this works the same way for every gift, though. If the chat is moving fast, it’s also easy to miss the message.</li>
        <li><b>In your balance.</b> Open Me → Wallet and compare the diamond count with the number you wrote down earlier. This is the more reliable check.</li>
      </ul>
      <p>A sample case: your balance was 100 and now it’s 95. That means one 5-diamond gift was sent. If it’s 90, two were sent: either the quantity was set to 2 or Send was tapped twice.</p>
      <p>If you didn’t see an animation but your balance went down, don’t send the gift again. Leave the stream, rejoin it and check your balance once more.</p>
      <h2 id="send-bosildi-lekin-sovga-ketmadi">You tapped Send but the gift didn’t go: what’s wrong?</h2>
      <p>Look at your balance first. If it hasn’t changed, the gift probably wasn’t sent, and you can calmly look for the reason.</p>
      <CompareTable
        headers={["Situation", "Likely cause", "What to do"]}
        rows={[
          ["Not enough diamonds", "The total is higher than your balance", "Lower the quantity or choose a cheaper gift"],
          ["Balance shows zero", "You’re logged in to another account", "Compare the BIGO ID in the Me section with the ID the diamonds were bought for"],
          ["The screen froze", "The connection dropped", "Restore your internet, check the balance, then try again"],
          ["Balance went down, no animation", "The screen or chat is lagging", "Don’t resend, rejoin the stream"],
          ["The gift went to the wrong person or in the wrong quantity", "Recipient or quantity wasn’t checked", "Write to the app’s support, but don’t count on getting the diamonds back"],
        ]}
      />
      <p>We found no official confirmation that a sent gift can be canceled. So don’t tap Send thinking, “If it’s wrong, I’ll just take it back.”</p>
      <p>When you write to support, include the time the gift was sent, the recipient’s name or ID, the quantity and the diamonds spent. Add your balance before and after as well.</p>
      <p>Who to write to depends on what happened:</p>
      <ul>
        <li><b>if a gift went wrong during a stream</b> — contact support in the BIGO app itself. The bot that sold you the diamonds can’t return a gift sent in a stream;</li>
        <li><b>if diamonds bought through @Gempayuz_bot haven’t reached your balance</b> — write to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number.</li>
      </ul>
      <h2 id="sovga-yuborayotganda-olmosni-qanday-asrash">How do you protect your diamonds when sending gifts?</h2>
      <p>You never need to give anyone your password, an SMS code or your login details to send a gift. If someone in the chat or in a private message says, “Send me the code to confirm the gift,” don’t reply. Don’t believe promises like “Send me a gift and I’ll return double” either.</p>
      <p>Spend diamonds within a limit you set in advance, not in the heat of the stream. Once you reach the limit, close the panel. Teenagers should agree on spending with their parents beforehand.</p>
      <p>If the interface is updated, check what changed on <a href={"https://www.bigo.tv/blog"} target="_blank" rel="noopener noreferrer">BIGO’s official blog</a> or in the app’s help section.</p>
      <h3>If you run out of diamonds</h3>
      <p>You can buy diamonds for your own BIGO ID and pay in Uzbek so‘m: <a href={"https://www.gempay.uz/oyinlar/bigo-live"} target="_blank" rel="noopener noreferrer">see BIGO Diamond packages</a>. The bot shows the nickname linked to the ID, so compare it with yours before you pay. Package sizes and prices are shown in the bot, and diamonds usually arrive in about 3 minutes. You can pay with UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance.</p>
      <p>For more on the purchase itself, read <Link href="/blog/oyin-hisobini-toldirish#bigo">the BIGO Live ID and top-up guide</Link>. For other apps and games, see our <Link href="/blog/oyin-hisobini-toldirish">game top-up guide</Link>.</p>
    </>
  );
}

const faqEn = [
  { question: "I opened the gift icon. Which button spends my diamonds?", answer: "Send does, meaning the button that sends the selected gift. The label may be different if your app is in another language, so look for the button by what it does." },
  { question: "If I select a gift but close the panel without sending it, do I lose diamonds?", answer: "Normally no, because the gift hasn’t been sent yet. To be sure, open Me → Wallet and check that your diamond count is the same." },
  { question: "How many diamonds does the cheapest gift on BIGO LIVE cost?", answer: "We couldn’t confirm an exact number for this article. Open the gift panel during a stream and compare prices: just viewing the list doesn’t spend diamonds." },
  { question: "How many gifts should I send the first time?", answer: "One. You’ll see right away how much left your balance, and if something goes wrong, the loss will be small." },
  { question: "Can I get back a BIGO LIVE gift I sent by mistake?", answer: "There’s no confirmation that this is possible, so don’t rely on it. Write to support in the BIGO app with the time, recipient and amount. The decision is theirs." },
  { question: "Can the host see who sent the gift?", answer: "The sender’s name may appear in the stream, but this isn’t confirmed for every gift. If you don’t want your name shown, don’t assume the gift is anonymous, and ask the app’s support first." },
  { question: "I have diamonds, but my balance shows zero in the stream. Why?", answer: "You may be logged in to a different account. Compare the BIGO ID in your profile with the ID the diamonds were bought for. If they match, close the app and open it again." },
  { question: "If I buy diamonds for the host’s ID, does that count as a gift?", answer: "No. They’re added to the host’s regular diamond balance and can’t be withdrawn. To give a gift, buy the diamonds for yourself and send it during the stream." },
  { question: "Do I need a password or SMS code to send a gift on BIGO LIVE?", answer: "No, gifts are sent from your own account, inside the app. Treat anyone who uses a gift as an excuse to ask for a code or password as a scammer." },
  { question: "Can I use my Likee balance to send gifts on BIGO LIVE?", answer: "No, they’re separate apps and don’t share a balance. For a BIGO LIVE stream, the diamonds must be in your BIGO account." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  keywords: ["bigoda sovga yuborish","bigo gift tashlash","bigo podarka yuborish","bigo live sovg‘a yuborish","bigo live efirda sovg‘a","bigo olmos qanday sarflanadi","bigo live send tugmasi","как отправить подарок в bigo live","подарки bigo live","как тратить алмазы в bigo live","бриллианты bigo live подарок стримеру"],
  howToSteps: [
    { name: "Efirga kiring", text: "boshlovchining nomi va avatarini tekshiring. O‘xshash nikli boshqa odamning efiriga kirib qolmaganingizga ishonch hosil qiling." },
    { name: "Sovg‘a belgisini bosing", text: "sovg‘alar paneli ochiladi. Bu bosqichda hech narsa yuborilmaydi, ro‘yxatni bemalol ko‘rib chiqing." },
    { name: "Arzon sovg‘ani belgilang va narxini o‘qing", text: "narx so‘mda emas, olmosda bo‘ladi. Misolimizda bitta sovg‘a 5 olmos. Narxni topa olmasangiz, keyingi qadamga o‘tmang." },
    { name: "Sonini tekshiring", text: "birinchi marta 1 ta qoldiring. Boshqa raqam turgan bo‘lsa, uni o‘zgartiring." },
    { name: "Oluvchini tekshiring", text: "sovg‘a kimga ketayotganini ko‘ring. Efirda bir necha kishi bo‘lsa, bu qadamni o‘tkazib yubormang." },
    { name: "Send’ni bir marta bosing", text: "natijani kuting. Ekran darhol o‘zgarmasa ham, tugmani ketma-ket bosmang." },
  ],
  locales: {
    uz: {
      title: "BIGO LIVE’da sovg‘a yuborish: efirda qaysi tugma olmosni sarflaydi?",
      excerpt: "Olmos sovg‘alar paneli ochilganda emas, Send bosilganda ketadi. Maqolada birinchi arzon sovg‘a uchun 6 qadam, narx va son hisobi, oluvchini tekshirish hamda xato holatlar jadvali bor.",
      metaTitle: "BIGO LIVE’da sovg‘a yuborish",
      metaDescription: "Olmos sovg‘alar paneli ochilganda emas, Send bosilganda ketadi. Maqolada birinchi arzon sovg‘a uchun 6 qadam, narx va son hisobi, oluvchini tekshirish hamda…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Как отправить подарок в BIGO LIVE: какая кнопка тратит алмазы?",
      excerpt: "Алмазы уходят не при открытии панели подарков, а при нажатии Send. В статье — 6 шагов для первого недорогого подарка, расчёт цены и количества, проверка получателя и таблица ошибок.",
      metaTitle: "Как отправить подарок в BIGO LIVE",
      metaDescription: "Алмазы уходят не при открытии панели подарков, а при нажатии Send. В статье — 6 шагов для первого недорогого подарка, расчёт цены и количества, проверка…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "How to Send a Gift on BIGO LIVE: Which Button Spends Your Diamonds?",
      excerpt: "Diamonds leave your balance when you tap Send, not when the gift panel opens. Inside: 6 steps for a cheap first gift, price and quantity math, recipient checks and a table of common problems.",
      metaTitle: "How to Send a Gift on BIGO LIVE",
      metaDescription: "Diamonds leave your balance when you tap Send, not when the gift panel opens. Inside: 6 steps for a cheap first gift, price and quantity math, recipient…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
