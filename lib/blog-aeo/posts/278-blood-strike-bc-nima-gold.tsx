import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "blood-strike-bc-nima-gold";

/**
 * Blood Strike BC nima: Gold bilan bir xil valyutami yoki boshqami?
 *
 * Avtoblogyoz yasagan maqola (2026-12-14): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: O‘zbekistonlik Blood Strike o‘yinchisi do‘konlarda «105 BC» va «105 Gold» yozuvlarini ko‘rib, bu bitta valyutami va xariddan oldin nimani tekshirish kerakligini «blood strike bc nima» so‘rovi bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-14):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Blood Strike BC nima? Bu odatda o‘yindagi Gold’ning mahalliy do‘konlardagi yozuvi. Akkauntga sotib olinadigan valyutaning rasmiy nomi — Gold, o‘yinda ham shu nomni qidirasiz. Bir sotuvchi «105 BC», boshqasi «105 Gold» deb yozishi mumkin. Solishtirganda uch qatorga qarang: o‘yin nomi Blood Strike bo‘lsin, hisobga tushadigan jami miqdor yozilsin va yakuniy narx so‘mda ko‘rinsin.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#blood-strike-bc-nima-va", label: "Blood Strike BC nima va o‘yinda qaysi nom ko‘rinadi?" },
          { href: "#105-bc-va-105-gold", label: "«105 BC» va «105 Gold»: ikki katalog yozuvini qanday solishtirish kerak?" },
          { href: "#105-raqami-qayerdan-chiqadi-asosiy", label: "105 raqami qayerdan chiqadi: asosiy Gold va bonus" },
          { href: "#gold-paketi-strike-passdan-nimasi", label: "Gold paketi Strike Pass’dan nimasi bilan farq qiladi?" },
          { href: "#tolovdan-oldin-nimani-tekshirish-kerak", label: "To‘lovdan oldin nimani tekshirish kerak?" },
          { href: "#mini-appda-blood-strike-gold", label: "Mini App’da Blood Strike Gold qanday buyurtma qilinadi?" },
          { href: "#netease-uchinchi-tomon-orqali-toldirish", label: "NetEase uchinchi tomon orqali to‘ldirish haqida nima deydi?" },
          { href: "#gold-tushganini-qanday-tekshirish-va", label: "Gold tushganini qanday tekshirish va xato bo‘lsa nima qilish kerak?" },
        ]}
      />
      <h2 id="blood-strike-bc-nima-va">Blood Strike BC nima va o‘yinda qaysi nom ko‘rinadi?</h2>
      <p>Blood Strike — NetEase o‘yini, uning rasmiy sayti <a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">blood-strike.com</a> manzilida. NetEase valyutani Gold deb ataydi, to‘ldirish qoidalari haqidagi e’lonida ham shu nomni ishlatadi.</p>
      <p>«BC» esa savdo yozuvi. Uni ba’zi mahalliy do‘konlar paket nomida ishlatadi, ba’zan yoniga qavsda «Gold» deb qo‘shib qo‘yadi. Bu harflar qaysi so‘zlarning qisqartmasi ekani haqida rasmiy izoh topilmadi. Shuning uchun taxminiy kengaytma yozmaymiz.</p>
      <p>Amalda bu shuni anglatadi:</p>
      <ul>
        <li>O‘yin ichida «BC» nomli alohida balans qidirmang. To‘ldirish natijasini Gold balansidan tekshirasiz.</li>
        <li>Do‘konda «BC (Gold)» yozuvi tursa, bu ikki valyuta emas. Bitta valyuta ikki xil nomlangan.</li>
        <li>Sotuvchi «BC va Gold — boshqa-boshqa narsa» desa, aynan nima sotayotganini so‘rang. Aniq javob olmaguncha to‘lamang.</li>
      </ul>
      <p>Qidiruvda o‘yin nomi «blad strik» deb ham yoziladi. Xarid paytida esa to‘liq nomga qarang: Blood Strike.</p>
      <h2 id="105-bc-va-105-gold">«105 BC» va «105 Gold»: ikki katalog yozuvini qanday solishtirish kerak?</h2>
      <p>Quyidagi jadvalda NetEase ishlatadigan nom va ikki do‘kondagi yozuv yonma-yon turibdi. Do‘konlar misoli shartli: u muayyan sotuvchini yoki narxni bildirmaydi.</p>
      <CompareTable
        headers={["Qator", "NetEase’da", "Birinchi do‘kon", "Ikkinchi do‘kon", "Nimani aniqlashtirasiz"]}
        rows={[
          ["Valyuta nomi", "Gold", "BC", "Gold", "BC deganda Blood Strike Gold nazarda tutilganmi"],
          ["O‘yin nomi", "Blood Strike", "Sarlavhada bo‘lishi kerak", "Sarlavhada bo‘lishi kerak", "Paket boshqa o‘yinniki emasmi"],
          ["Miqdor", "Asosiy Gold va bonus", "105", "105", "105 — balansga tushadigan jami sonmi"],
          ["Oluvchi", "Rasmiy sahifada tekshiriladi", "UID so‘ralishi kerak", "UID so‘ralishi kerak", "Parol yoki kod talab qilinmaydimi"],
          ["Yakuniy narx", "Rasmiy sahifada tekshiriladi", "So‘mda", "So‘mda", "To‘lov usuli haqi qo‘shilganmi"],
        ]}
      />
      <p>O‘yin ham, jami miqdor ham bir xil bo‘lsa, «105 BC» va «105 Gold» bir xil to‘ldirishni bildiradi. Bunday holda nomga emas, yakuniy summaga va xarid shartlariga qarab tanlaysiz.</p>
      <p>Bitta qator bo‘sh qolsa, taqqoslash tugamagan bo‘ladi. Masalan, birinchi do‘kon faqat «105 BC» deb yozgan, o‘yin nomi esa yo‘q. Avval shu qatorni aniqlang, narxni keyin solishtiring.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="105-raqami-qayerdan-chiqadi-asosiy">105 raqami qayerdan chiqadi: asosiy Gold va bonus</h2>
      <p>Mahalliy savdoda 105 odatda 100 asosiy Gold va 5 bonus yig‘indisi deb tushuntiriladi. Buni o‘zgarmas qoida deb qabul qilmang: bonus miqdori farq qilishi mumkin. Bitta paketning yozuvi ham do‘konga qarab o‘zgaradi: biri jami sonni, boshqasi asosiy miqdor va bonusni alohida ko‘rsatadi.</p>
      <CompareTable
        headers={["Katalogdagi yozuv", "Qanday o‘qiladi", "Nima qilasiz"]}
        rows={[
          ["«105 BC» yoki «105 Gold»", "Ehtimol, jami miqdor", "105 ichida bonus bor-yo‘qligini so‘raysiz"],
          ["«100 + 5»", "100 asosiy, 5 bonus, jami 105", "Bevosita «105» bilan solishtirasiz"],
          ["«100 + bonus»", "Bonus soni aytilmagan", "Jami miqdorni aniqlashtirasiz"],
          ["«100 Gold»", "Bonus bor-yo‘qligi noma’lum", "Balansga aynan nechta tushishini so‘raysiz"],
        ]}
      />
      <h3>Balansni oldindan hisoblash</h3>
      <p>Shartli misol: hisobingizda 40 Gold bor va jami 105 Gold tushadigan paket olyapsiz. To‘ldirishdan keyin balans 40 + 105 = 145 Gold bo‘lishi kerak.</p>
      <p>Agar sotuvchi 105 ustiga yana bonus va’da qilgan bo‘lsa, kutiladigan son boshqacha chiqadi. Bu savolga javobni to‘lovdan oldin oling.</p>
      <h3>Bitta Gold necha so‘mga tushadi?</h3>
      <p>Formula oddiy: <b>yakuniy so‘m ÷ jami Gold</b>. Yakuniy so‘mga to‘lov usuli haqi ham kiradi, jami Gold’ga esa bonus ham.</p>
      <p>Bu yerda xato qilish oson: bir do‘konda narx asosiy 100 ga, boshqasida jami 105 ga bo‘linadi. Bunday natijalarni solishtirib bo‘lmaydi. Ikkala tomonda ham balansga tushadigan jami sonni oling.</p>
      <h2 id="gold-paketi-strike-passdan-nimasi">Gold paketi Strike Pass’dan nimasi bilan farq qiladi?</h2>
      <p>Bitta katalogda Gold, pass va boshqa takliflar yonma-yon turishi mumkin. Ular bir xil mahsulot emas:</p>
      <ul>
        <li><b>Gold paketi</b> — valyuta balansini to‘ldiradi. Uni nimaga sarflashni keyin o‘zingiz tanlaysiz.</li>
        <li><b>Strike Pass</b> — o‘z shartlari bo‘yicha mavsum mukofotlarini ochadi. Joriy mukofotlar ro‘yxatini o‘yin ichidagi pass oynasidan tekshiring.</li>
        <li><b>Level Up paketi</b> — alohida taklif. Mini App ro‘yxatida u bo‘lsa, bitta akkauntga faqat bir marta beriladi.</li>
      </ul>
      <p>Demak, «BC» so‘zini ko‘rgach, yonidagi yozuvni ham o‘qing. «105 BC» — miqdor. «Pass» yoki «Level Up» yozuvi bo‘lsa, gap shartlari boshqa mahsulot haqida ketyapti.</p>
      <p>StarsPaymee’da Strike Pass sotilishi tasdiqlanmagan. Hozir nimalar borligini Mini App ro‘yxatidan ko‘rasiz. Valyuta va pass orasida tanlash boshqa o‘yinlarda ham uchraydi: <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">Brawl Stars’da Gems yoki Brawl Pass tanlash</Link> maqolasida bu aniq skin misolida ko‘rsatilgan.</p>
      <h2 id="tolovdan-oldin-nimani-tekshirish-kerak">To‘lovdan oldin nimani tekshirish kerak?</h2>
      <p>To‘rtta band bor, hammasi to‘lovdan oldin aniq bo‘lsin:</p>
      <ul>
        <li><b>O‘yin.</b> Sahifada aynan Blood Strike yozilgan bo‘lsin. NetEase’ning boshqa o‘yini yoki nomi o‘xshash o‘yin to‘g‘ri kelmaydi.</li>
        <li><b>Jami Gold.</b> Balansga bonus bilan birga nechta tushishi ko‘rinsin.</li>
        <li><b>Oluvchi UID.</b> Raqam Gold tushishi kerak bo‘lgan profilniki bo‘lsin.</li>
        <li><b>Yakuniy so‘m.</b> To‘lov usuli haqi bo‘lsa, u ham hisobga olinsin.</li>
      </ul>
      <p>«Gold» so‘zining o‘zi yetarli belgi emas. Standoff 2’da ham valyuta Gold deb ataladi, lekin u boshqa o‘yin va boshqa balans. Uning hisobi <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold narxi</Link> maqolasida alohida yozilgan.</p>
      <p>Ayrim o‘yinlarda nom to‘g‘ri bo‘lsa ham, versiya mos kelmay qoladi. Bunga misol — <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">Call of Duty: Mobile’ning Garena va Global versiyalari</Link>.</p>
      <h3>Sotuvchiga yuboriladigan tayyor savol</h3>
      <Notice label={"Muhim"}>Bu Blood Strike uchunmi, balansga jami nechta Gold tushadi va yakuniy summa necha so‘m?</Notice>
      <p>Javob yozma bo‘lsin. Keyin miqdor bo‘yicha tortishuv chiqsa, nimaga kelishilganini ko‘rsatishingiz oson bo‘ladi.</p>
      <h3>Qachon to‘xtash kerak?</h3>
      <ul>
        <li>Sizdan parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralsa.</li>
        <li>Sotuvchi BC deganda qaysi valyutani nazarda tutganini ayta olmasa.</li>
        <li>Jami miqdor o‘rniga «bonusi bor» degan umumiy gap aytilsa.</li>
        <li>Yakuniy summa to‘lovdan oldin ko‘rsatilmasa.</li>
      </ul>
      <p>Gold do‘stingizga olinayotgan bo‘lsa, UID va nikni uning o‘zidan so‘rang. Eski skrinshotdagi yoki xotiradagi raqamga tayanmang.</p>
      <h2 id="mini-appda-blood-strike-gold">Mini App’da Blood Strike Gold qanday buyurtma qilinadi?</h2>
      <p>StarsPaymee’da Blood Strike Gold @StarsPaymee_bot Mini App’ida sotiladi. Buyurtma uchun o‘yinchi ID (UID) kerak. Parol, SMS kod yoki akkauntga kirish so‘ralmaydi.</p>
      <Steps>
        <Step title={"Bo‘limni oching"}>@StarsPaymee_bot Mini App’iga kiring va o‘yinlar ro‘yxatidan Blood Strike’ni tanlang. «Bu o‘yin hozircha mavjud emas» yozuvi chiqsa, to‘lov qilmang.</Step>
        <Step title={"UID’ni ko‘chiring"}>raqamni o‘yin ichidagi profilingizdan oling va Mini App’ga kiriting. Nik bilan UID’ni adashtirmang.</Step>
        <Step title={"«ID ni tekshirish»ni bosing"}>nik chiqsa, uni o‘yindagi nik bilan solishtiring. «Bu o‘yinda nik tekshirilmaydi» degan ogohlantirish chiqsa, ID’ni raqamma-raqam qayta o‘qing. Noto‘g‘ri ID’ga yuborilgan to‘ldirish qaytarilmaydi.</Step>
        <Step title={"Paketni tanlang"}>«Paketni tanlang» qismida kerakli Gold miqdorini belgilang.</Step>
        <Step title={"Buyurtmani tasdiqlang"}>«Buyurtmani tasdiqlang» oynasida paket va narxni o‘qing. Ayrim to‘lov usullarida «To‘lov haqi» qatori ham chiqadi.</Step>
        <Step title={"To‘lang"}>to‘lov avtomatik aniqlanadi va paket yuboriladi. Odatdagi yetkazish vaqti buyurtma oynasida ko‘rsatiladi. Oynani yopsangiz ham buyurtma davom etadi, natija botga keladi.</Step>
      </Steps>
      <h3>Qaysi usulda to‘lash mumkin?</h3>
      <CompareTable
        headers={["To‘lov usuli", "Usul haqi", "Nimaga e’tibor berasiz"]}
        rows={[
          ["«QR code bilan to‘lash»", "Yo‘q", "UzCard yoki HUMO kartasi, aynan ko‘rsatilgan summa"],
          ["«Balansdan to‘lash»", "Yo‘q", "Bot balansida yetarli mablag‘ bo‘lishi kerak"],
          ["Click, Payme, Uzum Bank, Paynet", "Bor", "Haq tasdiqlash oynasida alohida qatorda turadi"],
        ]}
      />
      <p>QR kodni telefonga saqlab, bank ilovasining QR skanerida «Galereya» orqali ochasiz. Boshqa summa yuborilsa, to‘lov avtomatik topilmaydi. QR muddati tugagan bo‘lsa, eskisiga to‘lamang, yangi buyurtma oching.</p>
      <p>Paketning so‘mdagi narxi botda ko‘rsatiladi, shuning uchun bu yerda raqam yozmadik. Taqqoslash uchun tasdiqlash oynasidagi yakuniy summani oling: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Blood Strike Gold paketlarini ko‘rish</a>.</p>
      <p>Boshqa o‘yinlar uchun umumiy tartib kerak bo‘lsa, <Link href="/blog/oyin-hisobini-toldirish">o‘yin hisobini to‘ldirish</Link> qo‘llanmasiga qarang.</p>
      <h2 id="netease-uchinchi-tomon-orqali-toldirish">NetEase uchinchi tomon orqali to‘ldirish haqida nima deydi?</h2>
      <p>StarsPaymee — mustaqil servis. U NetEase’ning rasmiy to‘ldirish kanali yoki hamkori emas.</p>
      <Notice label={"Muhim"}>NetEase <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">2024-yil 18-dekabr e’lonida</a> ruxsatsiz uchinchi tomon to‘ldirishlari uchun shubhali to‘ldirishdan olingan Gold yoki buyumlarni olib qo‘yish va akkauntni vaqtincha yoki butunlay bloklash mumkinligini yozgan (tekshirilgan: 2026-12-09).</Notice>
      <p>Shu e’londa faqat rasmiy kanallardan to‘ldirish tavsiya qilinadi. Rasmiy yo‘llar — o‘yin ichidagi do‘kon va <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">NetEase to‘ldirish markazi</a>.</p>
      <p>Qaysi yo‘lni tanlashni shu ma’lumotga qarab o‘zingiz hal qilasiz. To‘lovdan oldin e’lonning o‘zini ham o‘qib chiqing, chunki qoidalar yangilanishi mumkin.</p>
      <h2 id="gold-tushganini-qanday-tekshirish-va">Gold tushganini qanday tekshirish va xato bo‘lsa nima qilish kerak?</h2>
      <p>To‘lovdan oldin o‘yindagi Gold balansini yozib qo‘ying. Keyin unga paketdagi jami miqdorni qo‘shing va natijani yangi balans bilan solishtiring. Orada Gold sarflagan bo‘lsangiz, o‘sha sonni ayirib tashlang.</p>
      <p>Yuqoridagi misolda 40 Gold bor edi, paket 105 Gold. Balans 145 chiqsa, hammasi joyida. 140 chiqsa, avval 5 Gold sarflanmaganini, so‘ng buyurtmadagi jami miqdorni tekshiring.</p>
      <CompareTable
        headers={["Vaziyat", "Nima qilasiz"]}
        rows={[
          ["Buyurtma hali jarayonda", "Oynadagi yetkazish vaqtini kutasiz, qayta to‘lamaysiz"],
          ["5 daqiqada yetkazilmadi", "Buyurtma raqami bilan @StarsPaymeeSupport’ga yozasiz"],
          ["Bajarilgan, lekin balans o‘zgarmagan", "O‘yindan chiqib qayta kirasiz va UID’ni buyurtmadagi bilan solishtirasiz"],
          ["UID xato kiritilgan, hali to‘lanmagan", "To‘lamaysiz, to‘g‘ri UID bilan yangi buyurtma ochasiz"],
          ["UID xato kiritilgan, to‘lov o‘tgan", "Darhol yordamga yozasiz, lekin yuborilgan Gold qaytarilmaydi"],
          ["Bonus kutilgandan kam", "Buyurtmadagi jami miqdorni balans farqi bilan solishtirasiz"],
        ]}
      />
      <p><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">Yordamga yozganda</a> buyurtma raqami, UID va paket miqdorini yuboring. Parol yoki tasdiqlash kodini hech kimga yubormang: muammoni tekshirish uchun ular kerak emas.</p>
      <p>Katalogda BC yozuvini ko‘rsangiz, to‘rt narsani tekshiring: o‘yin, jami Gold, UID va yakuniy so‘m. Amaldagi ro‘yxat botda: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Blood Strike Gold paketlarini ko‘rish</a>.</p>
    </>
  );
}

const faqUz = [
  { question: "Bir saytda 105 BC, boshqasida 105 Gold deyilgan. O‘yinda qaysi nomni ko‘raman?", answer: "O‘yinda Gold nomiga qaraysiz. BC — ayrim do‘konlarning paketga qo‘ygan yozuvi, shu sababli to‘ldirishdan keyin ham Gold balansi o‘zgarganini tekshirasiz." },
  { question: "BC harflari nimaning qisqartmasi?", answer: "Buning rasmiy izohi topilmadi, shuning uchun aniq kengaytma aytib bo‘lmaydi. Xaridda sotuvchi aynan Blood Strike Gold’ni nazarda tutganini aniqlashtirish kifoya." },
  { question: "Do‘konda «BC (Gold)» deb yozilgan bo‘lsa, bu ikki xil valyutami?", answer: "Yo‘q, qavs ichida o‘sha valyutaning o‘yindagi nomi berilgan. Faqat yonidagi son bonusni ham o‘z ichiga olishini aniqlab oling." },
  { question: "105 Gold paketida bonus alohida tushadimi yoki jami miqdorga kiradimi?", answer: "Mahalliy savdoda 105 odatda bonus qo‘shilgan jami son sifatida yoziladi. Har do‘konda shunday bo‘lishi shart emas, shuning uchun buyurtmadan oldin balansga nechta Gold tushishini so‘rang." },
  { question: "BC yoki Gold — qaysi yozuvli paket arzonroq chiqishini qanday hisoblayman?", answer: "Har bir taklifda to‘lanadigan oxirgi summani hisobga tushadigan jami Gold’ga bo‘ling. Natijasi kichikrog‘ida bitta Gold arzonroq tushadi, paket BC yoki Gold deb atalgani hisobga ta’sir qilmaydi." },
  { question: "Blood Strike Gold olish uchun parol yoki SMS kod kerakmi?", answer: "Yo‘q. @StarsPaymee_bot Mini App’ida oluvchi sifatida faqat o‘yinchi ID kiritiladi. Gold bahonasida parol yoki kod so‘ragan odamga javob bermang." },
  { question: "UID’ni xato kiritsam, Gold qaytariladimi?", answer: "Mini App noto‘g‘ri ID’ga yuborilgan to‘ldirish qaytarilmasligini ogohlantiradi. Xatoni to‘lovdan oldin ko‘rsangiz, buyurtmani to‘lamang va to‘g‘ri ID bilan yangisini oching." },
  { question: "Blood Strike Gold’ni do‘stimning akkauntiga olsam bo‘ladimi?", answer: "Ha, oluvchi maydoniga do‘stingizning UID’si kiritiladi. Raqamni undan matn ko‘rinishida oling. Nik chiqsa, to‘lovdan oldin uni do‘stingizga tasdiqlating." },
  { question: "Blood Strike Gold’ni Standoff 2 yoki boshqa o‘yinda ishlatsa bo‘ladimi?", answer: "Yo‘q, nomi o‘xshash bo‘lsa ham, bular alohida o‘yinlarning valyutalari. Paket tanlashdan oldin bo‘lim nomida Blood Strike turganiga qarang." },
  { question: "Blood Strike Gold so‘mda qancha turadi va narxni qayerda ko‘raman?", answer: "Joriy narx @StarsPaymee_bot Mini App’idagi Blood Strike bo‘limida ko‘rsatiladi. Click, Payme, Uzum Bank yoki Paynet tanlansa, usul haqi ham qo‘shiladi, shuning uchun tasdiqlash oynasidagi yakuniy summaga qarang." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Что такое BC в Blood Strike? Обычно так местные магазины обозначают игровую валюту Gold. Её официальное название — Gold, его и ищите в игре. Один продавец пишет «105 BC», другой — «105 Gold». Сравнивая предложения, проверьте три вещи: указана ли игра Blood Strike, сколько всего Gold придёт на счёт и какова итоговая цена в сумах.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#blood-strike-bc-nima-va", label: "Что такое BC в Blood Strike и какое название видно в игре?" },
          { href: "#105-bc-va-105-gold", label: "«105 BC» и «105 Gold»: как сравнить записи в двух каталогах?" },
          { href: "#105-raqami-qayerdan-chiqadi-asosiy", label: "Откуда берётся число 105: основной Gold и бонус" },
          { href: "#gold-paketi-strike-passdan-nimasi", label: "Чем пакет Gold отличается от Strike Pass?" },
          { href: "#tolovdan-oldin-nimani-tekshirish-kerak", label: "Что проверить перед оплатой?" },
          { href: "#mini-appda-blood-strike-gold", label: "Как заказать Blood Strike Gold в Mini App?" },
          { href: "#netease-uchinchi-tomon-orqali-toldirish", label: "Что NetEase говорит о пополнении через третьих лиц?" },
          { href: "#gold-tushganini-qanday-tekshirish-va", label: "Как проверить, что Gold пришёл, и что делать при ошибке?" },
        ]}
      />
      <h2 id="blood-strike-bc-nima-va">Что такое BC в Blood Strike и какое название видно в игре?</h2>
      <p>Blood Strike — игра компании NetEase, её официальный сайт — <a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">blood-strike.com</a>. NetEase называет валюту Gold и использует это же слово в объявлении о правилах пополнения.</p>
      <p>«BC» — торговое обозначение. Некоторые местные магазины ставят его в название пакета, а иногда добавляют рядом в скобках «Gold». Официального пояснения, от каких слов образовано это сокращение, найти не удалось. Поэтому гадать о расшифровке не будем.</p>
      <p>На практике это означает следующее:</p>
      <ul>
        <li>Не ищите в игре отдельный баланс «BC». Результат пополнения проверяют по балансу Gold.</li>
        <li>Если в магазине написано «BC (Gold)», это не две валюты, а два названия одной.</li>
        <li>Если продавец уверяет, что BC и Gold — разные вещи, спросите, что именно он продаёт. Не платите, пока не получите ясный ответ.</li>
      </ul>
      <p>В поиске игру часто пишут по-русски: «блад страйк». При покупке смотрите на полное название — Blood Strike.</p>
      <h2 id="105-bc-va-105-gold">«105 BC» и «105 Gold»: как сравнить записи в двух каталогах?</h2>
      <p>В таблице рядом стоят название, которое использует NetEase, и записи двух магазинов. Магазины условные: пример не указывает на конкретного продавца или цену.</p>
      <CompareTable
        headers={["Строка", "У NetEase", "Первый магазин", "Второй магазин", "Что уточнить"]}
        rows={[
          ["Название валюты", "Gold", "BC", "Gold", "Имеется ли в виду под BC именно Blood Strike Gold"],
          ["Название игры", "Blood Strike", "Должно быть в заголовке", "Должно быть в заголовке", "Не относится ли пакет к другой игре"],
          ["Количество", "Основной Gold и бонус", "105", "105", "105 — это всё, что придёт на баланс?"],
          ["Получатель", "Проверяется на официальной странице", "Должны спросить UID", "Должны спросить UID", "Не требуют ли пароль или код"],
          ["Итоговая цена", "Проверяется на официальной странице", "В сумах", "В сумах", "Включена ли комиссия за способ оплаты"],
        ]}
      />
      <p>Если совпадают и игра, и общее количество, «105 BC» и «105 Gold» означают одно и то же пополнение. Тогда выбирайте не по названию, а по итоговой сумме и условиям покупки.</p>
      <p>Если хотя бы одна строка пустая, сравнение не закончено. Допустим, первый магазин написал только «105 BC», а игру не указал. Сначала выясните это, а уже потом сравнивайте цены.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="105-raqami-qayerdan-chiqadi-asosiy">Откуда берётся число 105: основной Gold и бонус</h2>
      <p>В местной торговле 105 обычно объясняют как сумму: 100 основного Gold и 5 бонусного. Не считайте это постоянным правилом: размер бонуса может отличаться. Один и тот же пакет магазины тоже записывают по-разному: кто-то показывает общее число, кто-то — основное количество и бонус отдельно.</p>
      <CompareTable
        headers={["Запись в каталоге", "Как её читать", "Что делать"]}
        rows={[
          ["«105 BC» или «105 Gold»", "Вероятно, общее количество", "Спросить, входит ли бонус в эти 105"],
          ["«100 + 5»", "100 основных, 5 бонусных, всего 105", "Сравнивать напрямую со «105»"],
          ["«100 + бонус»", "Размер бонуса не назван", "Уточнить общее количество"],
          ["«100 Gold»", "Неизвестно, есть ли бонус", "Спросить, сколько именно придёт на баланс"],
        ]}
      />
      <h3>Как заранее посчитать баланс</h3>
      <p>Условный пример: у вас на счету 40 Gold, и вы берёте пакет, по которому всего приходит 105 Gold. После пополнения на балансе должно быть 40 + 105 = 145 Gold.</p>
      <p>Если продавец обещал ещё и бонус сверх 105, ожидаемое число будет другим. Выясните это до оплаты.</p>
      <h3>Во сколько сумов обходится один Gold?</h3>
      <p>Формула простая: <b>итоговая сумма в сумах ÷ общее количество Gold</b>. В итоговую сумму входит и комиссия за способ оплаты, а в общее количество — и бонус.</p>
      <p>Ошибиться здесь легко: цену одного магазина делят на основные 100, а другого — на общие 105. Такие результаты сравнивать нельзя. В обоих случаях берите полное количество, которое придёт на баланс.</p>
      <h2 id="gold-paketi-strike-passdan-nimasi">Чем пакет Gold отличается от Strike Pass?</h2>
      <p>В одном каталоге могут стоять рядом Gold, пропуск и другие предложения. Это разные товары:</p>
      <ul>
        <li><b>Пакет Gold</b> пополняет баланс валюты. На что её потратить, вы решаете потом сами.</li>
        <li><b>Strike Pass</b> открывает сезонные награды на своих условиях. Актуальный список наград смотрите в окне пропуска в самой игре.</li>
        <li><b>Пакет Level Up</b> — отдельное предложение. Если он есть в списке Mini App, то выдаётся на один аккаунт только один раз.</li>
      </ul>
      <p>Поэтому, увидев «BC», прочитайте и то, что написано рядом. «105 BC» — это количество. А если указано «Pass» или «Level Up», речь о другом товаре со своими условиями.</p>
      <p>Продажа Strike Pass в StarsPaymee не подтверждена. Что доступно сейчас, видно в списке Mini App. Выбирать между валютой и пропуском приходится и в других играх: в статье <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">Gems или Brawl Pass в Brawl Stars</Link> это разобрано на примере конкретного скина.</p>
      <h2 id="tolovdan-oldin-nimani-tekshirish-kerak">Что проверить перед оплатой?</h2>
      <p>Пунктов четыре, и все они должны быть ясны до оплаты:</p>
      <ul>
        <li><b>Игра.</b> На странице указана именно Blood Strike. Другая игра NetEase или игра с похожим названием не подойдёт.</li>
        <li><b>Всего Gold.</b> Видно, сколько придёт на баланс вместе с бонусом.</li>
        <li><b>UID получателя.</b> Номер принадлежит тому профилю, на который должен прийти Gold.</li>
        <li><b>Итог в сумах.</b> Учтена и комиссия за способ оплаты, если она есть.</li>
      </ul>
      <p>Одного слова «Gold» недостаточно. В Standoff 2 валюта тоже называется Gold, но это другая игра и другой баланс. Расчёты для неё — в отдельной статье о <Link href="/blog/standoff-2-gold-narxi-somda">цене Standoff 2 Gold</Link>.</p>
      <p>Бывает и так, что название игры верное, а версия не подходит. Пример — <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">версии Garena и Global в Call of Duty: Mobile</Link>.</p>
      <h3>Готовый вопрос продавцу</h3>
      <Notice label={"Важно"}>Это для Blood Strike? Сколько всего Gold придёт на баланс и какова итоговая сумма в сумах?</Notice>
      <p>Попросите ответить письменно. Если потом возникнет спор о количестве, вам будет проще показать, о чём договорились.</p>
      <h3>Когда лучше остановиться?</h3>
      <ul>
        <li>У вас просят пароль, SMS-код или данные для входа в аккаунт.</li>
        <li>Продавец не может сказать, какую валюту он называет BC.</li>
        <li>Вместо общего количества звучит расплывчатое «бонус есть».</li>
        <li>Итоговую сумму не показывают до оплаты.</li>
      </ul>
      <p>Если покупаете Gold другу, попросите UID и ник у него самого. Не полагайтесь на старый скриншот или на память.</p>
      <h2 id="mini-appda-blood-strike-gold">Как заказать Blood Strike Gold в Mini App?</h2>
      <p>В StarsPaymee Blood Strike Gold продаётся в Mini App бота @StarsPaymee_bot. Для заказа нужен ID игрока (UID). Пароль, SMS-код и доступ к аккаунту не запрашиваются. Названия кнопок ниже даны на узбекском, перевод — в скобках.</p>
      <Steps>
        <Step title={"Откройте раздел"}>зайдите в Mini App бота @StarsPaymee_bot и выберите Blood Strike в списке игр. Если появилась надпись «Bu o‘yin hozircha mavjud emas» («Эта игра пока недоступна»), не платите.</Step>
        <Step title={"Скопируйте UID"}>возьмите номер из своего профиля в игре и введите его в Mini App. Не перепутайте UID с ником.</Step>
        <Step title={"Нажмите «ID ni tekshirish» («Проверить ID»)"}>если появился ник, сравните его с ником в игре. Если вышло предупреждение «Bu o‘yinda nik tekshirilmaydi» («В этой игре ник не проверяется»), сверьте ID цифра за цифрой. Пополнение, отправленное на неверный ID, не возвращается.</Step>
        <Step title={"Выберите пакет"}>в блоке «Paketni tanlang» («Выберите пакет») отметьте нужное количество Gold.</Step>
        <Step title={"Подтвердите заказ"}>в окне «Buyurtmani tasdiqlang» («Подтвердите заказ») проверьте пакет и цену. Для некоторых способов оплаты появляется строка «To‘lov haqi» («Комиссия за оплату»).</Step>
        <Step title={"Оплатите"}>платёж определяется автоматически, после чего пакет отправляется. Обычный срок доставки указан в окне заказа. Если закрыть окно, заказ всё равно продолжит выполняться, а результат придёт в бот.</Step>
      </Steps>
      <h3>Какими способами можно оплатить?</h3>
      <CompareTable
        headers={["Способ оплаты", "Комиссия за способ", "На что обратить внимание"]}
        rows={[
          ["«QR code bilan to‘lash» (оплата по QR-коду)", "Нет", "Карта UzCard или HUMO, сумма — ровно та, что указана"],
          ["«Balansdan to‘lash» (оплата с баланса)", "Нет", "На балансе бота должно хватать средств"],
          ["Click, Payme, Uzum Bank, Paynet", "Есть", "Комиссия стоит отдельной строкой в окне подтверждения"],
        ]}
      />
      <p>Сохраните QR-код на телефон и откройте его через «Галерею» в QR-сканере банковского приложения. Если отправить другую сумму, платёж не найдётся автоматически. Если срок действия QR истёк, не платите по старому коду — создайте новый заказ.</p>
      <p>Цена пакета в сумах показана в боте, поэтому здесь мы её не приводим. Для сравнения берите итоговую сумму из окна подтверждения: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Blood Strike Gold</a>.</p>
      <p>Общий порядок для других игр описан в инструкции о том, <Link href="/blog/oyin-hisobini-toldirish">как пополнить игровой счёт</Link>.</p>
      <h2 id="netease-uchinchi-tomon-orqali-toldirish">Что NetEase говорит о пополнении через третьих лиц?</h2>
      <p>StarsPaymee — независимый сервис. Он не является официальным каналом пополнения или партнёром NetEase.</p>
      <Notice label={"Важно"}>В <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">объявлении от 18 декабря 2024 года</a> NetEase пишет, что за несанкционированные пополнения через третьих лиц может изъять Gold или предметы, полученные с подозрительного пополнения, и временно или навсегда заблокировать аккаунт (проверено: 2026-12-09).</Notice>
      <p>Там же рекомендуется пополнять счёт только через официальные каналы. Это внутриигровой магазин и <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">центр пополнения NetEase</a>.</p>
      <p>Какой путь выбрать, решайте сами с учётом этой информации. Перед оплатой прочитайте и само объявление: правила могли обновиться.</p>
      <h2 id="gold-tushganini-qanday-tekshirish-va">Как проверить, что Gold пришёл, и что делать при ошибке?</h2>
      <p>Перед оплатой запишите баланс Gold в игре. Затем прибавьте к нему общее количество из пакета и сравните результат с новым балансом. Если за это время вы тратили Gold, вычтите потраченное.</p>
      <p>В примере выше было 40 Gold, а пакет — 105 Gold. Если на балансе 145, всё в порядке. Если 140, сначала проверьте, не потратили ли вы 5 Gold, а потом — общее количество в заказе.</p>
      <CompareTable
        headers={["Ситуация", "Что делать"]}
        rows={[
          ["Заказ ещё выполняется", "Ждать в пределах срока, указанного в окне, и не платить повторно"],
          ["Не доставлено за 5 минут", "Написать в @StarsPaymeeSupport и указать номер заказа"],
          ["Заказ выполнен, но баланс не изменился", "Выйти из игры, зайти снова и сверить UID с указанным в заказе"],
          ["UID введён неверно, оплаты ещё не было", "Не платить, создать новый заказ с правильным UID"],
          ["UID введён неверно, оплата прошла", "Сразу написать в поддержку, но отправленный Gold не возвращается"],
          ["Бонус меньше ожидаемого", "Сравнить общее количество в заказе с разницей балансов"],
        ]}
      />
      <p><a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">Обращаясь в поддержку</a>, отправьте номер заказа, UID и размер пакета. Пароль и коды подтверждения не присылайте никому: для проверки они не нужны.</p>
      <p>Увидели в каталоге BC — проверьте четыре вещи: игру, общее количество Gold, UID и итог в сумах. Актуальный список — в боте: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты Blood Strike Gold</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "На одном сайте написано 105 BC, на другом — 105 Gold. Какое название я увижу в игре?", answer: "В игре ищите Gold. BC — обозначение, которое некоторые магазины дают пакетам, поэтому и после пополнения проверяйте, изменился ли баланс Gold." },
  { question: "Как расшифровывается BC в Blood Strike?", answer: "Официального пояснения найти не удалось, поэтому точную расшифровку назвать нельзя. При покупке достаточно уточнить, что продавец имеет в виду именно Blood Strike Gold." },
  { question: "Если в магазине написано «BC (Gold)», это две разные валюты?", answer: "Нет, в скобках указано игровое название той же валюты. Уточните только, входит ли бонус в число, которое стоит рядом." },
  { question: "В пакете 105 Gold бонус приходит отдельно или уже входит в общее количество?", answer: "В местной торговле 105 обычно пишут как общее число вместе с бонусом. Но так бывает не в каждом магазине, поэтому до заказа спросите, сколько Gold придёт на баланс." },
  { question: "Как посчитать, какой пакет выгоднее — с надписью BC или Gold?", answer: "В каждом предложении разделите окончательную сумму к оплате на всё количество Gold, которое поступит на счёт. Где результат меньше, там один Gold обходится дешевле, а название пакета на расчёт не влияет." },
  { question: "Нужен ли пароль или SMS-код, чтобы купить Blood Strike Gold?", answer: "Нет. В Mini App бота @StarsPaymee_bot в качестве получателя указывают только ID игрока. Если кто-то под предлогом покупки Gold просит пароль или код, не отвечайте." },
  { question: "Вернут ли Gold, если я ошибусь в UID?", answer: "Mini App предупреждает, что пополнение, отправленное на неверный ID, не возвращается. Если заметили ошибку до оплаты, не оплачивайте этот заказ и создайте новый с правильным ID." },
  { question: "Можно ли купить Blood Strike Gold на аккаунт друга?", answer: "Да, в поле получателя вводят UID друга. Попросите прислать номер текстом, а если появится ник, пусть друг подтвердит его до оплаты." },
  { question: "Можно ли использовать Blood Strike Gold в Standoff 2 или другой игре?", answer: "Нет, это валюты разных игр, хотя названия и совпадают. Прежде чем выбирать пакет, убедитесь, что в названии раздела стоит Blood Strike." },
  { question: "Сколько стоит Blood Strike Gold в сумах и где посмотреть цену?", answer: "Текущая цена указана в разделе Blood Strike в Mini App бота @StarsPaymee_bot. При оплате через Click, Payme, Uzum Bank или Paynet добавляется комиссия за способ оплаты, поэтому смотрите на итог в окне подтверждения." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>What is BC in Blood Strike? It’s usually what local shops in Uzbekistan call the game’s Gold. The official name of the currency you buy for your account is Gold, and that’s the name to look for in the game. One seller may write “105 BC” and another “105 Gold”. To compare them, check three things: the game is Blood Strike, the total amount credited is stated, and the final price is shown in soum (UZS).</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#blood-strike-bc-nima-va", label: "What is Blood Strike BC, and which name appears in the game?" },
          { href: "#105-bc-va-105-gold", label: "“105 BC” vs “105 Gold”: how do you compare two listings?" },
          { href: "#105-raqami-qayerdan-chiqadi-asosiy", label: "Where does 105 come from? Base Gold and bonus" },
          { href: "#gold-paketi-strike-passdan-nimasi", label: "How is a Gold pack different from Strike Pass?" },
          { href: "#tolovdan-oldin-nimani-tekshirish-kerak", label: "What should you check before paying?" },
          { href: "#mini-appda-blood-strike-gold", label: "How do you order Blood Strike Gold in the Mini App?" },
          { href: "#netease-uchinchi-tomon-orqali-toldirish", label: "What does NetEase say about third-party top-ups?" },
          { href: "#gold-tushganini-qanday-tekshirish-va", label: "How do you check that Gold has arrived, and what if something goes wrong?" },
        ]}
      />
      <h2 id="blood-strike-bc-nima-va">What is Blood Strike BC, and which name appears in the game?</h2>
      <p>Blood Strike is a NetEase game, and its official website is <a href={"https://www.blood-strike.com/"} target="_blank" rel="noopener noreferrer">blood-strike.com</a>. NetEase calls the currency Gold and uses the same name in its announcement about top-up rules.</p>
      <p>“BC” is a sales label. Some local shops use it in pack names, sometimes with “Gold” added in brackets. We found no official explanation of what the letters stand for, so we won’t guess at a full form.</p>
      <p>In practice, this means:</p>
      <ul>
        <li>Don’t look for a separate “BC” balance in the game. Check your Gold balance to see whether a top-up has arrived.</li>
        <li>If a shop writes “BC (Gold)”, that isn’t two currencies. It’s one currency with two names.</li>
        <li>If a seller says “BC and Gold are different things”, ask exactly what they’re selling. Don’t pay until you get a clear answer.</li>
      </ul>
      <p>You may also see the game’s name spelled in other ways in local searches. When you buy, look for the full name: Blood Strike.</p>
      <h2 id="105-bc-va-105-gold">“105 BC” vs “105 Gold”: how do you compare two listings?</h2>
      <p>The table below puts the name NetEase uses next to the labels from two shops. The shops are hypothetical and don’t represent any particular seller or price.</p>
      <CompareTable
        headers={["Item", "NetEase", "Shop one", "Shop two", "What to clarify"]}
        rows={[
          ["Currency name", "Gold", "BC", "Gold", "Does BC mean Blood Strike Gold?"],
          ["Game name", "Blood Strike", "Should be in the title", "Should be in the title", "Could the pack be for another game?"],
          ["Amount", "Base Gold plus bonus", "105", "105", "Is 105 the total credited to the balance?"],
          ["Recipient", "Check on the official page", "Should ask for a UID", "Should ask for a UID", "Is a password or code being requested?"],
          ["Final price", "Check on the official page", "In UZS", "In UZS", "Is the payment method fee included?"],
        ]}
      />
      <p>If both the game and the total amount match, “105 BC” and “105 Gold” mean the same top-up. At that point, choose by the final price and the purchase terms, not by the label.</p>
      <p>If even one row is blank, the comparison isn’t finished. Say the first shop lists only “105 BC” and doesn’t name the game. Clear that up first, then compare prices.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="105-raqami-qayerdan-chiqadi-asosiy">Where does 105 come from? Base Gold and bonus</h2>
      <p>Local sellers usually explain 105 as 100 base Gold plus a bonus of 5. Don’t treat that as a fixed rule, because bonus amounts can vary. The same pack can also be written differently from shop to shop: one shows the total, while another lists the base amount and the bonus separately.</p>
      <CompareTable
        headers={["Listing", "How to read it", "What to do"]}
        rows={[
          ["“105 BC” or “105 Gold”", "Probably the total amount", "Ask whether the 105 includes a bonus"],
          ["“100 + 5”", "100 base, 5 bonus, 105 total", "Compare it directly with “105”"],
          ["“100 + bonus”", "Bonus amount not stated", "Ask for the total"],
          ["“100 Gold”", "Unclear whether there’s a bonus", "Ask exactly how much will reach the balance"],
        ]}
      />
      <h3>Work out your balance in advance</h3>
      <p>Here’s a made-up example. You have 40 Gold and buy a pack that credits 105 Gold in total. After the top-up, your balance should be 40 + 105 = 145 Gold.</p>
      <p>If the seller promised a bonus on top of the 105, the expected figure will be different. Settle that question before you pay.</p>
      <h3>How much does one Gold cost in UZS?</h3>
      <p>The formula is simple: <b>final price in UZS ÷ total Gold</b>. The final price includes any payment method fee, and the total Gold includes any bonus.</p>
      <p>It’s easy to slip up here by dividing one shop’s price by the base 100 and the other’s by the total 105. Those results can’t be compared. Use the total credited to the balance on both sides.</p>
      <h2 id="gold-paketi-strike-passdan-nimasi">How is a Gold pack different from Strike Pass?</h2>
      <p>Gold, passes and other offers can sit side by side in the same catalogue. They aren’t the same product:</p>
      <ul>
        <li><b>Gold pack</b> — tops up your currency balance. You decide later what to spend it on.</li>
        <li><b>Strike Pass</b> — unlocks seasonal rewards under its own terms. Check the current reward list on the pass screen in the game.</li>
        <li><b>Level Up pack</b> — a separate offer. If it’s listed in the Mini App, each account can receive it only once.</li>
      </ul>
      <p>So when you see “BC”, read the words around it too. “105 BC” is an amount. If the listing says “Pass” or “Level Up”, it’s a different product with its own terms.</p>
      <p>We can’t confirm that StarsPaymee sells Strike Pass. The Mini App list shows what’s available right now. Other games make you choose between currency and a pass as well: our article on <Link href="/blog/brawl-stars-skin-gems-yoki-brawl-pass">choosing Gems or Brawl Pass in Brawl Stars</Link> works through it using a specific skin.</p>
      <h2 id="tolovdan-oldin-nimani-tekshirish-kerak">What should you check before paying?</h2>
      <p>There are four points, and all of them should be clear before any money leaves your account:</p>
      <ul>
        <li><b>Game.</b> The page should say Blood Strike. Another NetEase game, or one with a similar name, won’t do.</li>
        <li><b>Total Gold.</b> You should see how much will reach your balance, bonus included.</li>
        <li><b>Recipient UID.</b> The number must belong to the profile that should receive the Gold.</li>
        <li><b>Final price in UZS.</b> If the payment method has a fee, count that too.</li>
      </ul>
      <p>The word “Gold” isn’t enough on its own. Standoff 2 also calls its currency Gold, but that’s a different game with a different balance. We cover it separately in our <Link href="/blog/standoff-2-gold-narxi-somda">Standoff 2 Gold price guide</Link>.</p>
      <p>In some games, the name can be right and the version still wrong. One example is <Link href="/blog/codm-garena-yoki-global-versiyani-aniqlash">the Garena and Global versions of Call of Duty: Mobile</Link>.</p>
      <h3>A ready-made question for the seller</h3>
      <Notice label={"Important"}>Is this for Blood Strike, how much Gold will reach my balance in total, and what is the final price in UZS?</Notice>
      <p>Get the answer in writing. If there’s a dispute about the amount later, you’ll be able to show what was agreed.</p>
      <h3>When should you stop?</h3>
      <ul>
        <li>You’re asked for a password, an SMS code or account login details.</li>
        <li>The seller can’t say which currency they mean by BC.</li>
        <li>You hear a vague “there’s a bonus” instead of a total amount.</li>
        <li>The final price isn’t shown before payment.</li>
      </ul>
      <p>If you’re buying Gold for a friend, ask them directly for their UID and nickname. Don’t rely on an old screenshot or your memory.</p>
      <h2 id="mini-appda-blood-strike-gold">How do you order Blood Strike Gold in the Mini App?</h2>
      <p>StarsPaymee sells Blood Strike Gold in the @StarsPaymee_bot Mini App. You need a player ID (UID) to order. You won’t be asked for a password, an SMS code or access to your account. The button names below are given in Uzbek, with a translation.</p>
      <Steps>
        <Step title={"Open the section"}>go to the @StarsPaymee_bot Mini App and choose Blood Strike from the list of games. If you see “Bu o‘yin hozircha mavjud emas” (“This game is currently unavailable”), don’t pay.</Step>
        <Step title={"Copy the UID"}>take the number from your in-game profile and enter it in the Mini App. Don’t confuse your nickname with your UID.</Step>
        <Step title={"Tap “ID ni tekshirish” (“Check ID”)"}>if a nickname appears, compare it with the one in the game. If you see the warning “Bu o‘yinda nik tekshirilmaydi” (“Nicknames aren’t checked for this game”), reread the ID digit by digit. A top-up sent to the wrong ID can’t be returned.</Step>
        <Step title={"Choose a pack"}>under “Paketni tanlang” (“Choose a pack”), select the amount of Gold you need.</Step>
        <Step title={"Confirm the order"}>read the pack and price in the “Buyurtmani tasdiqlang” (“Confirm your order”) window. Some payment methods also show a “To‘lov haqi” (“Payment fee”) line.</Step>
        <Step title={"Pay"}>the payment is detected automatically and the pack is sent. The usual delivery time is shown in the order window. The order continues even if you close it, and the result arrives in the bot.</Step>
      </Steps>
      <h3>Which payment methods can you use?</h3>
      <CompareTable
        headers={["Payment method", "Method fee", "What to watch for"]}
        rows={[
          ["“QR code bilan to‘lash” (pay by QR code)", "No", "UzCard or HUMO card, exactly the amount shown"],
          ["“Balansdan to‘lash” (pay from balance)", "No", "Your bot balance must cover the order"],
          ["Click, Payme, Uzum Bank, Paynet", "Yes", "The fee has its own line in the confirmation window"],
        ]}
      />
      <p>Save the QR code to your phone, then open it through “Gallery” in your banking app’s QR scanner. If you send a different amount, the payment won’t be found automatically. If the QR code has expired, don’t pay with it. Create a new order instead.</p>
      <p>Pack prices in UZS are shown in the bot, so we haven’t quoted any figures here. For your comparison, use the final amount in the confirmation window: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">see Blood Strike Gold packs</a>.</p>
      <p>If you need the general process for other games, see our guide to <Link href="/blog/oyin-hisobini-toldirish">topping up a game account</Link>.</p>
      <h2 id="netease-uchinchi-tomon-orqali-toldirish">What does NetEase say about third-party top-ups?</h2>
      <p>StarsPaymee is an independent service. It is not an official NetEase top-up channel or a NetEase partner.</p>
      <Notice label={"Important"}>In its <a href={"https://www.blood-strike.com/news/update/20241218/39377_1200721.html"} target="_blank" rel="noopener noreferrer">announcement of 18 December 2024</a>, NetEase said that unauthorised third-party top-ups can lead to the removal of Gold or items obtained through suspicious top-ups, and to a temporary or permanent account ban (checked: 2026-12-09).</Notice>
      <p>The same announcement recommends topping up only through official channels. These are the in-game store and the <a href={"https://pay.neteasegames.com/BloodStrike/topup"} target="_blank" rel="noopener noreferrer">NetEase top-up centre</a>.</p>
      <p>Use this information to decide which route is right for you. Read the announcement itself before paying too, since the rules may be updated.</p>
      <h2 id="gold-tushganini-qanday-tekshirish-va">How do you check that Gold has arrived, and what if something goes wrong?</h2>
      <p>Write down your in-game Gold balance before you pay. Afterwards, add the pack’s total to it and compare the result with your new balance. If you spent any Gold in the meantime, subtract that amount.</p>
      <p>In the example above, you had 40 Gold and bought a pack of 105. A balance of 145 means everything is in order. If it shows 140, first check whether you spent 5 Gold, then check the total amount in your order.</p>
      <CompareTable
        headers={["Situation", "What to do"]}
        rows={[
          ["The order is still in progress", "Wait for the delivery time shown in the window and don’t pay again"],
          ["Not delivered within 5 minutes", "Message @StarsPaymeeSupport with your order number"],
          ["Completed, but the balance hasn’t changed", "Exit the game, log back in and compare your UID with the one in the order"],
          ["Wrong UID entered, not paid yet", "Don’t pay; create a new order with the correct UID"],
          ["Wrong UID entered, payment made", "Contact support immediately, although Gold already sent can’t be returned"],
          ["Bonus smaller than expected", "Compare the total in your order with the change in your balance"],
        ]}
      />
      <p>When you <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">contact support</a>, send your order number, UID and pack amount. Never send anyone your password or a confirmation code: they aren’t needed to look into the problem.</p>
      <p>When you see BC in a catalogue, check four things: the game, the total Gold, the UID and the final price in UZS. The current list is in the bot: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">see Blood Strike Gold packs</a>.</p>
    </>
  );
}

const faqEn = [
  { question: "One site says 105 BC and another says 105 Gold. Which name will I see in the game?", answer: "Look for Gold. BC is a label some shops put on their packs, so after a top-up it’s still your Gold balance that should change." },
  { question: "What does BC stand for in Blood Strike?", answer: "We found no official explanation, so we can’t give a definite full form. When buying, it’s enough to confirm that the seller means Blood Strike Gold." },
  { question: "If a shop writes “BC (Gold)”, are those two different currencies?", answer: "No, the brackets simply give the in-game name of the same currency. Just check whether the number next to it already includes the bonus." },
  { question: "In a 105 Gold pack, is the bonus extra or part of the total?", answer: "Local sellers usually write 105 as a total with the bonus already added. Not every shop has to do it that way, so ask how much Gold will reach your balance before ordering." },
  { question: "How do I work out whether the BC or the Gold listing is cheaper?", answer: "For each offer, divide the final amount you pay by the total Gold credited. The lower result means a cheaper Gold, and whether the pack is called BC or Gold makes no difference to the calculation." },
  { question: "Do I need to give a password or SMS code to buy Blood Strike Gold?", answer: "No. The @StarsPaymee_bot Mini App asks only for a player ID to identify the recipient. Don’t reply to anyone who uses Gold as an excuse to ask for your password or a code." },
  { question: "If I enter the wrong UID, can the Gold be returned?", answer: "The Mini App warns that top-ups sent to the wrong ID are not returned. If you spot the mistake before paying, leave that order unpaid and open a new one with the correct ID." },
  { question: "Can I buy Blood Strike Gold for a friend’s account?", answer: "Yes, enter your friend’s UID in the recipient field. Ask them to send the number as text, and if a nickname appears, have them confirm it before you pay." },
  { question: "Can I use Blood Strike Gold in Standoff 2 or another game?", answer: "No. The names may be alike, but these currencies belong to separate games. Make sure the section is titled Blood Strike before you choose a pack." },
  { question: "How much does Blood Strike Gold cost in Uzbek soum, and where can I see the price?", answer: "The current price is shown in the Blood Strike section of the @StarsPaymee_bot Mini App. Click, Payme, Uzum Bank and Paynet add a method fee, so go by the final amount in the confirmation window." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  keywords: ["blood strike bc nima","blood strike gold nima","bc yoki gold","blood strike 105 bc","blood strike 105 gold","blood strike gold sotib olish","blood strike bc gold farqi","blood strike gold narxi so‘mda","blood strike bc что это","блад страйк голд что это","купить голд blood strike узбекистан","bc или gold blood strike"],
  howToSteps: [
    { name: "Bo‘limni oching", text: "@StarsPaymee_bot Mini App’iga kiring va o‘yinlar ro‘yxatidan Blood Strike’ni tanlang. «Bu o‘yin hozircha mavjud emas» yozuvi chiqsa, to‘lov qilmang." },
    { name: "UID’ni ko‘chiring", text: "raqamni o‘yin ichidagi profilingizdan oling va Mini App’ga kiriting. Nik bilan UID’ni adashtirmang." },
    { name: "«ID ni tekshirish»ni bosing", text: "nik chiqsa, uni o‘yindagi nik bilan solishtiring. «Bu o‘yinda nik tekshirilmaydi» degan ogohlantirish chiqsa, ID’ni raqamma-raqam qayta o‘qing. Noto‘g‘ri ID’ga yuborilgan to‘ldirish qaytarilmaydi." },
    { name: "Paketni tanlang", text: "«Paketni tanlang» qismida kerakli Gold miqdorini belgilang." },
    { name: "Buyurtmani tasdiqlang", text: "«Buyurtmani tasdiqlang» oynasida paket va narxni o‘qing. Ayrim to‘lov usullarida «To‘lov haqi» qatori ham chiqadi." },
    { name: "To‘lang", text: "to‘lov avtomatik aniqlanadi va paket yuboriladi. Odatdagi yetkazish vaqti buyurtma oynasida ko‘rsatiladi. Oynani yopsangiz ham buyurtma davom etadi, natija botga keladi." },
  ],
  locales: {
    uz: {
      title: "Blood Strike BC nima: Gold bilan bir xil valyutami yoki boshqami?",
      excerpt: "BC — do‘konlarning o‘z yozuvi, o‘yindagi valyuta esa Gold deb ataladi. Maqolada «105 BC» va «105 Gold» takliflarini solishtirish jadvali, to‘lovdan oldingi tekshiruv va so‘mda buyurtma berish tartibi bor.",
      metaTitle: "Blood Strike BC nima: Gold bilan bir xil valyutami",
      metaDescription: "BC — do‘konlarning o‘z yozuvi, o‘yindagi valyuta esa Gold deb ataladi. Maqolada «105 BC» va «105 Gold» takliflarini solishtirish jadvali, to‘lovdan oldingi…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "BC в Blood Strike — что это: та же валюта, что и Gold, или другая?",
      excerpt: "BC — обозначение, которое придумали магазины, а валюта в игре называется Gold. В статье — таблица для сравнения «105 BC» и «105 Gold», проверка перед оплатой и порядок заказа за сумы.",
      metaTitle: "BC в Blood Strike — что это: та же валюта, что и Gold",
      metaDescription: "BC — обозначение, которое придумали магазины, а валюта в игре называется Gold. В статье — таблица для сравнения «105 BC» и «105 Gold», проверка перед оплатой…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "What Is BC in Blood Strike? Is It the Same Currency as Gold?",
      excerpt: "“BC” is a label used by shops, while the in-game currency is called Gold. See a table comparing “105 BC” with “105 Gold”, the checks to make before paying and how to order in Uzbek soum.",
      metaTitle: "What Is BC in Blood Strike? Is It the Same Currency as Gold?",
      metaDescription: "“BC” is a label used by shops, while the in-game currency is called Gold. See a table comparing “105 BC” with “105 Gold”, the checks to make before paying and…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
