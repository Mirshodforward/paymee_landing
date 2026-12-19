import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "pubg-325-uc-yoki-660-uc";

/**
 * 325 UC yoki 660 UC: PUBG Mobile’da ikkita 325 olish foydaliroqmi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-14): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: PUBG Mobile o‘yinchisi ikkita 325 UC paketi bitta 660 UC paketidan foydaliroqmi, so‘mdagi jami va 100 UC narxi qanday chiqishini «325 uc yoki 660 uc» so‘zi bilan qidiradi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-14):
 *   (faqat brend faktlari)
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>325 UC yoki 660 UC degan tanlovda ikkita 325 olish UC bo‘yicha foydaliroq emas: jami 650 UC chiqadi, bitta 660 paketi esa 10 UC ko‘p beradi. Pul bo‘yicha javob botdagi ikki narxga bog‘liq. 660 narxi ikkita 325 narxidan oshmasa, 660 foydali. Oshsa, 100 UC tannarxini hisoblab, sizga aynan nechta UC kerakligiga qarang.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#325-uc-yoki-660-uc", label: "325 UC yoki 660 UC: ikki variant orasidagi farq nimada?" },
          { href: "#ikki-variantning-somdagi-jami-va", label: "Ikki variantning so‘mdagi jami va 100 UC narxi qanday hisoblanadi?" },
          { href: "#660-uc-qimmatroq-chiqsa-qaysi", label: "660 UC qimmatroq chiqsa, qaysi narxgacha foydali bo‘ladi?" },
          { href: "#qachon-325-ucni-ikki-marta", label: "Qachon 325 UC’ni ikki marta olish mantiqli?" },
          { href: "#royale-pass-uchun-650-uc", label: "Royale Pass uchun 650 UC yetadimi yoki 660 kerakmi?" },
          { href: "#ikkita-alohida-xaridda-nimalarga-etibor", label: "Ikkita alohida xaridda nimalarga e’tibor berish kerak?" },
          { href: "#botda-ikki-narxni-solishtirib-ucni", label: "Botda ikki narxni solishtirib, UC’ni qanday olish kerak?" },
          { href: "#arzon-uc-taklifini-100-uc", label: "Arzon UC taklifini 100 UC tannarxi bilan qanday tekshirish mumkin?" },
          { href: "#sizning-holatingizda-qaysi-paketni-tanlash", label: "Sizning holatingizda qaysi paketni tanlash kerak?" },
        ]}
      />
      <h2 id="325-uc-yoki-660-uc">325 UC yoki 660 UC: ikki variant orasidagi farq nimada?</h2>
      <p>GemPay sahifasidagi ro‘yxatda 325 UC paketi 300 asosiy va 25 bonus UC’dan iborat. 660 UC paketida 600 asosiy va 60 bonus UC bor. Ro‘yxat yangilanishi mumkin, shuning uchun xarid kuni paket tarkibini botda ko‘ring. Ikki variant yonma-yon shunday chiqadi:</p>
      <CompareTable
        headers={["Ko‘rsatkich", "2 × 325 UC", "1 × 660 UC"]}
        rows={[
          ["Asosiy UC", "600", "600"],
          ["Bonus UC", "50", "60"],
          ["Balansga tushadigan jami", "650", "660"],
          ["Buyurtmalar soni", "2", "1"],
          ["To‘lovlar soni", "2", "1"],
        ]}
      />
      <p>Asosiy UC ikkala holatda ham bir xil. 10 UC farq faqat bonusdan kelib chiqadi: ikkita kichik paket 25 + 25 = 50 bonus beradi, bitta katta paket — 60.</p>
      <p>Bonus balansga paket bilan birga tushadi. Shuning uchun hisobni 300 va 600 bilan emas, 325 va 660 bilan qiling.</p>
      <p>Bu yerda faqat shu ikki variant solishtiriladi. UC nima va qolgan paketlar nimasi bilan farq qilishi <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">GemPay’dagi UC va paketlar qo‘llanmasida</a> yozilgan.</p>
      <h2 id="ikki-variantning-somdagi-jami-va">Ikki variantning so‘mdagi jami va 100 UC narxi qanday hisoblanadi?</h2>
      <p>325 va 660 UC’ning so‘mdagi narxi botda ko‘rsatiladi va o‘zgarishi mumkin. Shu sababli maqolada tayyor narx emas, formula berilgan. Uchta amal yetadi:</p>
      <ul>
        <li><b>Ikkita 325 jami</b> = 325 UC narxi × 2.</li>
        <li><b>Bitta 660 jami</b> = 660 UC narxi.</li>
        <li><b>100 UC tannarxi</b> = yakuniy so‘m ÷ UC soni × 100.</li>
      </ul>
      <p>Endi formulani shartli raqamlarda ko‘ramiz. Faraz qilaylik, 325 UC 65 000 so‘m, 660 UC esa 130 000 so‘m turadi. Bu haqiqiy narx emas, faqat hisobni ko‘rsatish uchun olingan.</p>
      <CompareTable
        headers={["Variant", "UC", "Jami (shartli)", "100 UC hisobi", "100 UC tannarxi"]}
        rows={[
          ["2 × 325", "650", "130 000 so‘m", "130 000 ÷ 650 × 100", "20 000 so‘m"],
          ["1 × 660", "660", "130 000 so‘m", "130 000 ÷ 660 × 100", "≈ 19 697 so‘m"],
        ]}
      />
      <p>Bu misolda ikki variantga bir xil pul ketadi, lekin 660 paketi 10 UC ko‘p beradi. Demak, jami summa teng bo‘lganda bitta 660 foydaliroq.</p>
      <p>Hisobga to‘lov oynasidagi yakuniy summani qo‘ying. Agar tanlangan usulda qo‘shimcha haq ko‘rinsa, u ham jamiga kiradi. Ikkita alohida xaridda bunday haq ikki marta qo‘shilishi mumkin, shuning uchun ikkala to‘lovni to‘liq hisoblang.</p>
      <p>Bugungi ikki narxni shu yerdan olasiz: <a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">PUBG Mobile UC paketlari va narxlarini ko‘rish</a>.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="660-uc-qimmatroq-chiqsa-qaysi">660 UC qimmatroq chiqsa, qaysi narxgacha foydali bo‘ladi?</h2>
      <p>660 UC narxi ikkita 325 jamidan biroz yuqori bo‘lishi ham mumkin. Bu holda tenglik chegarasini toping, ya’ni 100 UC narxi ikkala variantda bir xil chiqadigan summani:</p>
      <p><b>Tenglik chegarasi = 325 UC narxi ÷ 325 × 660</b></p>
      <p>Shartli 65 000 so‘m bilan hisoblasak: 65 000 ÷ 325 × 660 = 132 000 so‘m. Chegara ikkita 325 jamidan, ya’ni 130 000 so‘mdan taxminan 1,5% yuqori. Bu nisbat narxga bog‘liq emas: u 660 ni 650 ga bo‘lishdan kelib chiqadi.</p>
      <p>Quyidagi jadvalda ikkita 325 jami 130 000 so‘m, 100 UC tannarxi 20 000 so‘m deb olingan. Barcha narxlar shartli.</p>
      <CompareTable
        headers={["660 UC narxi", "Ikkita 325 bilan farq", "660 paketida 100 UC", "Natija"]}
        rows={[
          ["128 000 so‘m", "2 000 so‘m kam", "≈ 19 394 so‘m", "660 jami bo‘yicha ham, 100 UC bo‘yicha ham arzon"],
          ["131 000 so‘m", "1 000 so‘m ko‘p", "≈ 19 848 so‘m", "Jami qimmatroq, lekin 100 UC arzonroq"],
          ["134 000 so‘m", "4 000 so‘m ko‘p", "≈ 20 303 so‘m", "Ikkita 325 arzonroq"],
        ]}
      />
      <p>Ikkinchi qatorda 100 UC arzonroq, ammo cho‘ntakdan 1 000 so‘m ko‘p chiqadi. Sizga 650 UC yetsa va ortiqcha 10 UC ishlatilmasa, bu farq sizga foyda bermaydi. Bunday holatda 100 UC tannarxiga emas, jami summaga qarang.</p>
      <h2 id="qachon-325-ucni-ikki-marta">Qachon 325 UC’ni ikki marta olish mantiqli?</h2>
      <p>Ikkita 325 quyidagi holatlarda o‘zini oqlaydi:</p>
      <ul>
        <li><b>Hozir pul bitta paketga yetadi.</b> Bugun 325 UC olasiz, ikkinchisini pul yig‘ilganda qo‘shasiz.</li>
        <li><b>Maqsadga 650 UC yetadi va jami arzonroq.</b> 660 narxi ikkita 325’dan qimmat bo‘lsa, ortiqcha 10 UC uchun to‘lash shart emas.</li>
        <li><b>Ikkinchi xarid kerakligi aniq emas.</b> Avval 325 UC olib, o‘yinda nima yetishmayotganini ko‘rasiz. Ehtimol, ikkinchi paketga ehtiyoj qolmaydi.</li>
        <li><b>UC ikki xil akkauntga kerak.</b> UC bir o‘yinchidan boshqasiga o‘tkazilmaydi. O‘zingizga va do‘stingizga 325 tadan kerak bo‘lsa, har Player ID’ga alohida paket olinadi. Bitta 660 paketini bo‘lib bo‘lmaydi.</li>
      </ul>
      <p>Xaridni ikki kunga bo‘lsangiz, ikkinchi paketgacha narx o‘zgarishi mumkin. Ikkinchi to‘lovdan oldin botdagi narxni qayta tekshiring.</p>
      <p>Aniq byudjetga paket sig‘dirish boshqa o‘yinlarda ham shunga o‘xshaydi. Masalan, <Link href="/blog/50-ming-somga-free-fire-olmos">50 ming so‘mga Free Fire olmosi hisobida</Link> qoldiq pulni qanday ishlatish ko‘rsatilgan.</p>
      <h2 id="royale-pass-uchun-650-uc">Royale Pass uchun 650 UC yetadimi yoki 660 kerakmi?</h2>
      <p>Javob pass narxi va balansingizdagi UC’ga bog‘liq:</p>
      <p><b>Kerakli UC = o‘yindagi pass narxi − balansingiz</b></p>
      <p>Joriy Royale Pass narxi bu maqolada tasdiqlanmagan, uni o‘yindagi pass oynasidan qarang. Quyidagi jadvalda pass shartli ravishda 720 UC deb olingan.</p>
      <CompareTable
        headers={["Balans", "Yetishmaydi", "2 × 325 olingandan keyin", "1 × 660 olingandan keyin"]}
        rows={[
          ["100 UC", "620 UC", "30 UC qoladi", "40 UC qoladi"],
          ["70 UC", "650 UC", "0 UC qoladi", "10 UC qoladi"],
          ["65 UC", "655 UC", "5 UC yetmaydi", "5 UC qoladi"],
        ]}
      />
      <p>Dastlabki ikki holatda ikkala variant ham passga yetadi, shuning uchun jami narxi pastini olasiz. Uchinchi holatda ikkita 325 yetmaydi. Yetmagan 5 UC uchun yana bitta paket olishga to‘g‘ri keladi, GemPay ro‘yxatidagi eng kichigi esa 60 UC. Bunda uchinchi buyurtma qo‘shiladi va jami summa oshadi.</p>
      <p>Ya’ni 10 UC farq aynan <b>651–660 UC yetishmaganda</b> hal qiluvchi bo‘ladi. Shu oraliqda 660 tanlanadi.</p>
      <p>325 UC yoki undan kam yetishmasa, bitta 325 paketi kifoya. Masalan, shu shartli 720 UC’lik pass uchun balansda 400 UC bo‘lsa, 320 UC yetishmaydi. Bitta 325 paketidan keyin 5 UC ortadi.</p>
      <p>Botda Royale Pass alohida mahsulot sifatida ham bor. U UC paketi emas, shuning uchun uning narxini 100 UC formulasiga qo‘ymang. Passning o‘zi bo‘yicha to‘liq hisob <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">Royale Pass uchun qancha UC kerakligi haqidagi maqolada</Link> berilgan.</p>
      <h2 id="ikkita-alohida-xaridda-nimalarga-etibor">Ikkita alohida xaridda nimalarga e’tibor berish kerak?</h2>
      <p>Ikkita 325 — bu ikki buyurtma va ikki to‘lov. Player ID va bot ko‘rsatgan nikni har ikkala safar ham tekshiring: birinchi buyurtma to‘g‘ri ketgan bo‘lsa ham, ikkinchisida raqam adashishi mumkin.</p>
      <p>UC odatda taxminan 2 daqiqada tushadi. Avval birinchi 325 UC balansga qo‘shilganini ko‘ring, keyin ikkinchisini to‘lang. Shunda qaysi buyurtma bajarilgani aniq bo‘ladi.</p>
      <Notice label={"Muhim"}>Birinchi paket kelmagan bo‘lsa, o‘sha buyurtma uchun qayta to‘lamang. Buyurtma raqamini olib, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga yozing. Tekshirish tartibi <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">GemPay’ning «UC kelmadi» qo‘llanmasida</a> bor.</Notice>
      <p>Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan UC esa qaytarilmaydi. Shuning uchun «avval 325 olay, yoqmasa 660 ga almashtiraman» degan reja ishlamaydi.</p>
      <p>O‘yindagi aksiyalarni ham alohida tekshiring. Birinchi xarid bonusi yoki boshqa taklif ikkita 325’ga qanday ta’sir qilishi bu maqolada tasdiqlanmagan. Shartni o‘yin ichidagi oynadan yoki <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">PUBG Mobile rasmiy saytidan</a> o‘qing. Aniq yozilmagan bonusni hisobga oldindan qo‘shmang.</p>
      <h2 id="botda-ikki-narxni-solishtirib-ucni">Botda ikki narxni solishtirib, UC’ni qanday olish kerak?</h2>
      <Steps>
        <Step title={"UC ehtiyojini yozing"}>o‘yindagi narxdan balansingizni ayiring. Natija 325 gachami, 650 gachami, 651–660 oralig‘idami yoki undan ham ko‘pmi, belgilab oling.</Step>
        <Step title={"Botni oching"}><a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> yoki GemPay’ning PUBG Mobile sahifasi orqali kiring.</Step>
        <Step title={"Ikki narxni yozib oling"}>325 UC narxini ikkiga ko‘paytiring va 660 narxi bilan solishtiring. 660 qimmatroq bo‘lsa, tenglik chegarasini hisoblang.</Step>
        <Step title={"Player ID kiriting"}>u 10–11 raqamdan iborat, server maydoni yo‘q. Raqamni topolmasangiz, <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">Player ID qayerda ko‘rinishi haqidagi qo‘llanmaga</a> qarang.</Step>
        <Step title={"Nikni solishtiring"}>bot shu ID’ga tegishli nikni bepul ko‘rsatadi. Boshqa nik chiqsa, to‘lamang va ID’ni qayta tekshiring.</Step>
        <Step title={"So‘mda to‘lang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Payme, Paynet va Visa/Mastercard bu yerda ishlamaydi.</Step>
        <Step title={"Balansni tekshiring"}>UC odatda taxminan 2 daqiqada tushadi. Ikkita 325 tanlagan bo‘lsangiz, shundan keyin ikkinchi buyurtmani boshlang.</Step>
      </Steps>
      <p>GemPay — mustaqil xizmat va faqat global versiya bilan ishlaydi: PUBG Mobile KR va BGMI hisoblari qo‘llab-quvvatlanmaydi. Parol, SMS kod yoki akkauntga kirish ma’lumoti so‘ralmaydi.</p>
      <p>UC xaridi haqida umumiy ma’lumot <Link href="/blog/pubg-mobile-uc-sotib-olish">PUBG Mobile UC sotib olish maqolasida</Link> ham bor. GemPay boti uchun esa yuqoridagi qadamlar va to‘lov usullari amal qiladi.</p>
      <h2 id="arzon-uc-taklifini-100-uc">Arzon UC taklifini 100 UC tannarxi bilan qanday tekshirish mumkin?</h2>
      <p>«Arzon yusi» degan e’lonlarda miqdor turlicha yoziladi: birida bonus qo‘shib, boshqasida ajratib. Solishtirishdan oldin hammasini bir xil ko‘rinishga keltiring.</p>
      <ul>
        <li><b>Jami UC’ni aniqlang.</b> «600 + 60» va «660» — bir xil miqdor. «660 + 60» deb yozilgan bo‘lsa, balansga aniq qancha tushishini to‘lovdan oldin so‘rang.</li>
        <li><b>Yakuniy summani oling.</b> E’londagi narx emas, to‘lov oynasida chiqqan raqam hisobga kiradi.</li>
        <li><b>Boshqa mahsulotni aralashtirmang.</b> Royale Pass va WOW Coins — alohida mahsulotlar. Ularning narxini UC paketi narxi bilan solishtirish noto‘g‘ri xulosa beradi.</li>
        <li><b>Nima so‘ralayotganiga qarang.</b> UC uchun Player ID yetadi. Parol, SMS kod yoki Google va Facebook orqali kirish so‘ralsa, narx qanchalik past bo‘lmasin, to‘xtang.</li>
      </ul>
      <p>Shundan keyin 100 UC formulasini qo‘llang. Ikki taklifda shu raqam yaqin chiqsa, maqsadga ortiqcha UC’siz yetkazadiganini oling.</p>
      <h2 id="sizning-holatingizda-qaysi-paketni-tanlash">Sizning holatingizda qaysi paketni tanlash kerak?</h2>
      <CompareTable
        headers={["Holat", "Tanlov"]}
        rows={[
          ["Pul hozir faqat 325 UC’ga yetadi", "Bitta 325, ikkinchisi keyin"],
          ["325 UC yoki undan kam yetishmaydi", "Bitta 325 kifoya"],
          ["326–650 UC kerak, ikkita 325 jami arzonroq", "2 × 325"],
          ["326–650 UC kerak, 660 narxi ikkita 325’ga teng yoki past", "1 × 660"],
          ["651–660 UC kerak", "1 × 660"],
          ["UC ikki akkauntga kerak", "Har Player ID’ga alohida 325"],
          ["660 UC’dan ko‘p kerak", "Botdagi kattaroq paketlar bilan qayta hisob"],
        ]}
      />
      <p>Bir nechta qator sizga mos kelsa, shu tartibda qaror qiling: avval maqsadga yetadigan UC, keyin jami so‘m, oxirida 100 UC tannarxi. Hisobni tannarxdan boshlasangiz, kerak bo‘lmagan UC uchun ham to‘lab qo‘yishingiz mumkin.</p>
      <p>O‘yinda paket va pass orasida tanlash bilan qiziqsangiz, <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Mobile Legends’da Weekly Pass va olmos paketi taqqoslovi</Link> shunga yaqin misol.</p>
      <p>Narxlar o‘zgarib turadi, shuning uchun hisobni xarid kuni qiling: <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">PUBG Mobile UC paketlari va narxlarini ko‘rish</a>.</p>
    </>
  );
}

const faqUz = [
  { question: "Ikkita 325 olsam ko‘proq foydami?", answer: "Miqdor jihatdan yo‘q: bitta 660 paketi 10 UC ortiq beradi. Ikkita 325 faqat jami narxi pastroq chiqsa va sizga 650 UC yetsa yutadi." },
  { question: "2 ta 325 UC paketi jami necha UC bo‘ladi?", answer: "650 UC. Shundan 600 tasi asosiy, 50 tasi bonus." },
  { question: "660 UC paketidagi 60 UC bonus alohida tushadimi?", answer: "Yo‘q, bonus paketga kiritilgan va hisobga birga qo‘shiladi. Ustiga yana 60 UC kelishini kutmang: 660 — yakuniy miqdor." },
  { question: "100 UC tannarxi qanday hisoblanadi?", answer: "To‘lanadigan so‘mni paketdagi jami UC’ga bo‘lib, 100 ga ko‘paytirasiz. Masalan, shartli 65 000 so‘mlik 325 UC paketida 100 UC 20 000 so‘mga tushadi." },
  { question: "325 va 660 UC bugun necha so‘m turadi?", answer: "Joriy narxlar @Gempayuz_bot’da ko‘rsatiladi. Ular o‘zgarib turgani uchun maqoladagi shartli raqamlarga emas, to‘lov oldidan botda chiqqan summaga tayaning." },
  { question: "Bugun 325 UC, ertaga yana 325 UC olsam bo‘ladimi?", answer: "Ha, bular ikkita mustaqil buyurtma. Faqat ertangi narx bugungidan farq qilishi mumkin." },
  { question: "Bitta 325 UC paketini o‘zimga, ikkinchisini do‘stimga olsam bo‘ladimi?", answer: "Bo‘ladi. Ikkinchi buyurtmada do‘stingizning Player ID’sini kiritasiz va chiqqan nikni to‘lovdan oldin u bilan tasdiqlaysiz." },
  { question: "Birinchi 325 UC hali tushmagan bo‘lsa, ikkinchisini to‘lasam bo‘ladimi?", answer: "Avval birinchisining natijasini kutgan ma’qul, aks holda qaysi biri kechikkanini ajratish qiyinlashadi. Kechikish cho‘zilsa, buyurtma raqami bilan @StarsPaymeeSupport’ga murojaat qiling." },
  { question: "Adashib 325 UC oldim, uni 660 UC paketiga almashtirsa bo‘ladimi?", answer: "UC hisobga tushgan bo‘lsa, yo‘q. Yetishmagan miqdor uchun yana bitta 325 olsangiz, jami 650 UC bo‘ladi." },
  { question: "UC’ni Payme yoki Telegram Stars bilan to‘lab olsa bo‘ladimi?", answer: "GemPay’da Payme orqali to‘lov yo‘q, Stars bilan to‘lash esa tasdiqlanmagan. Mavjud usullar — UzCard, HUMO, Click, Uzum Bank va GemPay bot balansi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Если выбирать между 325 UC и 660 UC, то по количеству UC два пакета по 325 не выгоднее: вместе они дают 650 UC, а один пакет 660 — на 10 UC больше. По деньгам всё решают две цены в боте. Если 660 стоит не дороже двух пакетов по 325, берите 660. Если дороже, посчитайте цену 100 UC и посмотрите, сколько UC вам нужно на самом деле.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#325-uc-yoki-660-uc", label: "325 UC или 660 UC: в чём разница между двумя вариантами?" },
          { href: "#ikki-variantning-somdagi-jami-va", label: "Как посчитать общую сумму в сумах и цену 100 UC?" },
          { href: "#660-uc-qimmatroq-chiqsa-qaysi", label: "Если 660 UC дороже, до какой цены пакет остаётся выгодным?" },
          { href: "#qachon-325-ucni-ikki-marta", label: "Когда есть смысл взять 325 UC два раза?" },
          { href: "#royale-pass-uchun-650-uc", label: "Хватит ли 650 UC на Royale Pass или нужно 660?" },
          { href: "#ikkita-alohida-xaridda-nimalarga-etibor", label: "На что обратить внимание при двух отдельных покупках?" },
          { href: "#botda-ikki-narxni-solishtirib-ucni", label: "Как сравнить две цены в боте и купить UC?" },
          { href: "#arzon-uc-taklifini-100-uc", label: "Как проверить предложение «дешёвые UC» по цене 100 UC?" },
          { href: "#sizning-holatingizda-qaysi-paketni-tanlash", label: "Какой пакет выбрать в вашей ситуации?" },
        ]}
      />
      <h2 id="325-uc-yoki-660-uc">325 UC или 660 UC: в чём разница между двумя вариантами?</h2>
      <p>По списку на странице GemPay пакет 325 UC состоит из 300 основных и 25 бонусных UC. В пакете 660 UC — 600 основных и 60 бонусных. Список может обновляться, поэтому в день покупки проверьте состав пакета в боте. Если поставить варианты рядом, получится так:</p>
      <CompareTable
        headers={["Показатель", "2 × 325 UC", "1 × 660 UC"]}
        rows={[
          ["Основные UC", "600", "600"],
          ["Бонусные UC", "50", "60"],
          ["Всего поступит на баланс", "650", "660"],
          ["Количество заказов", "2", "1"],
          ["Количество оплат", "2", "1"],
        ]}
      />
      <p>Основных UC в обоих случаях поровну. Разница в 10 UC возникает только из-за бонуса: два маленьких пакета дают 25 + 25 = 50 бонусных UC, один большой — 60.</p>
      <p>Бонус приходит на баланс вместе с пакетом. Поэтому считайте не по 300 и 600, а по 325 и 660.</p>
      <p>Здесь сравниваются только эти два варианта. Что такое UC и чем отличаются остальные пакеты, написано в <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">руководстве GemPay по UC и пакетам</a>.</p>
      <h2 id="ikki-variantning-somdagi-jami-va">Как посчитать общую сумму в сумах и цену 100 UC?</h2>
      <p>Цены 325 и 660 UC в сумах показывает бот, и они могут меняться. Поэтому вместо готовых цен здесь формулы. Хватит трёх действий:</p>
      <ul>
        <li><b>Два пакета по 325, всего</b> = цена 325 UC × 2.</li>
        <li><b>Один пакет 660, всего</b> = цена 660 UC.</li>
        <li><b>Цена 100 UC</b> = итоговая сумма ÷ количество UC × 100.</li>
      </ul>
      <p>Проверим формулу на условных числах. Допустим, 325 UC стоят 65 000 сумов, а 660 UC — 130 000 сумов. Это не реальные цены, они взяты только для примера.</p>
      <CompareTable
        headers={["Вариант", "UC", "Всего (условно)", "Расчёт 100 UC", "Цена 100 UC"]}
        rows={[
          ["2 × 325", "650", "130 000 сумов", "130 000 ÷ 650 × 100", "20 000 сумов"],
          ["1 × 660", "660", "130 000 сумов", "130 000 ÷ 660 × 100", "≈ 19 697 сумов"],
        ]}
      />
      <p>В этом примере на оба варианта уходит одинаковая сумма, но пакет 660 даёт на 10 UC больше. Значит, при равной стоимости выгоднее один пакет 660.</p>
      <p>Подставляйте в расчёт итоговую сумму из окна оплаты. Если у выбранного способа есть дополнительная комиссия, она тоже входит в итог. При двух отдельных покупках такая комиссия может добавиться дважды, поэтому считайте обе оплаты полностью.</p>
      <p>Обе цены на сегодня можно узнать здесь: <a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">посмотреть пакеты PUBG Mobile UC и цены</a>.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="660-uc-qimmatroq-chiqsa-qaysi">Если 660 UC дороже, до какой цены пакет остаётся выгодным?</h2>
      <p>Пакет 660 UC может стоить и чуть дороже двух по 325. Тогда найдите границу выгоды — сумму, при которой 100 UC обходятся одинаково в обоих вариантах:</p>
      <p><b>Граница выгоды = цена 325 UC ÷ 325 × 660</b></p>
      <p>Для условных 65 000 сумов получаем: 65 000 ÷ 325 × 660 = 132 000 сумов. Это примерно на 1,5% больше, чем стоят два пакета по 325, то есть 130 000 сумов. Соотношение не зависит от цены: оно получается от деления 660 на 650.</p>
      <p>В таблице ниже два пакета по 325 стоят 130 000 сумов, а 100 UC в них — 20 000 сумов. Все цены условные.</p>
      <CompareTable
        headers={["Цена 660 UC", "Разница с двумя по 325", "100 UC в пакете 660", "Итог"]}
        rows={[
          ["128 000 сумов", "на 2 000 сумов меньше", "≈ 19 394 сума", "660 дешевле и по общей сумме, и по цене 100 UC"],
          ["131 000 сумов", "на 1 000 сумов больше", "≈ 19 848 сумов", "Всего дороже, но 100 UC дешевле"],
          ["134 000 сумов", "на 4 000 сумов больше", "≈ 20 303 сума", "Два по 325 дешевле"],
        ]}
      />
      <p>Во второй строке 100 UC обходятся дешевле, но из кармана уходит на 1 000 сумов больше. Если вам хватает 650 UC, а лишние 10 UC не пригодятся, выгоды для вас здесь нет. В таком случае смотрите не на цену 100 UC, а на общую сумму.</p>
      <h2 id="qachon-325-ucni-ikki-marta">Когда есть смысл взять 325 UC два раза?</h2>
      <p>Два пакета по 325 оправданны в таких случаях:</p>
      <ul>
        <li><b>Сейчас денег хватает только на один пакет.</b> Сегодня берёте 325 UC, а второй пакет добавляете, когда накопите.</li>
        <li><b>Для цели достаточно 650 UC, и вместе это дешевле.</b> Если 660 стоит дороже двух по 325, переплачивать за лишние 10 UC незачем.</li>
        <li><b>Непонятно, нужна ли вторая покупка.</b> Сначала возьмите 325 UC и посмотрите, чего не хватает в игре. Возможно, второй пакет и не понадобится.</li>
        <li><b>UC нужны на два разных аккаунта.</b> UC не передаются от одного игрока другому. Если вам и другу нужно по 325, на каждый Player ID покупается отдельный пакет. Разделить один пакет 660 нельзя.</li>
      </ul>
      <p>Если растянуть покупку на два дня, цена второго пакета может измениться. Перед второй оплатой ещё раз проверьте её в боте.</p>
      <p>В других играх пакет под бюджет подбирают похожим образом. Например, в <Link href="/blog/50-ming-somga-free-fire-olmos">расчёте алмазов Free Fire на 50 тысяч сумов</Link> показано, как использовать остаток денег.</p>
      <h2 id="royale-pass-uchun-650-uc">Хватит ли 650 UC на Royale Pass или нужно 660?</h2>
      <p>Ответ зависит от цены пропуска и от того, сколько UC уже на балансе:</p>
      <p><b>Нужно UC = цена пропуска в игре − ваш баланс</b></p>
      <p>Текущая цена Royale Pass в этой статье не подтверждена, смотрите её в окне пропуска в игре. В таблице ниже пропуск условно стоит 720 UC.</p>
      <CompareTable
        headers={["Баланс", "Не хватает", "После покупки 2 × 325", "После покупки 1 × 660"]}
        rows={[
          ["100 UC", "620 UC", "останется 30 UC", "останется 40 UC"],
          ["70 UC", "650 UC", "останется 0 UC", "останется 10 UC"],
          ["65 UC", "655 UC", "не хватит 5 UC", "останется 5 UC"],
        ]}
      />
      <p>В первых двух случаях на пропуск хватает при любом варианте, поэтому берите тот, что дешевле в сумме. В третьем двух пакетов по 325 мало. Ради недостающих 5 UC придётся купить ещё один пакет, а самый маленький в списке GemPay — 60 UC. Это уже третий заказ и лишние расходы.</p>
      <p>То есть разница в 10 UC становится решающей, когда <b>не хватает именно 651–660 UC</b>. В этом диапазоне берите 660.</p>
      <p>Если не хватает 325 UC или меньше, достаточно одного пакета 325. Например, для того же условного пропуска за 720 UC при балансе 400 UC не хватает 320 UC. После одного пакета 325 останется ещё 5 UC.</p>
      <p>В боте Royale Pass есть и как отдельный товар. Это не пакет UC, поэтому не подставляйте его цену в формулу 100 UC. Полный расчёт по самому пропуску — в статье о том, <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">сколько UC нужно на Royale Pass</Link>.</p>
      <h2 id="ikkita-alohida-xaridda-nimalarga-etibor">На что обратить внимание при двух отдельных покупках?</h2>
      <p>Два пакета по 325 — это два заказа и две оплаты. Проверяйте Player ID и ник, который показал бот, оба раза: даже если первый заказ ушёл правильно, во втором можно ошибиться цифрой.</p>
      <p>UC обычно приходят примерно за 2 минуты. Сначала убедитесь, что первые 325 UC появились на балансе, и только потом оплачивайте вторые. Так будет понятно, какой заказ выполнен.</p>
      <Notice label={"Важно"}>Если первый пакет не пришёл, не оплачивайте этот заказ повторно. Возьмите номер заказа и напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. Порядок проверки есть в <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">руководстве GemPay «UC не пришли»</a>.</Notice>
      <p>Если заказ не выполнен, деньги полностью возвращаются в течение 3 рабочих дней. А вот UC, которые уже поступили на счёт, вернуть нельзя. Поэтому план «возьму 325, а не понравится — обменяю на 660» не сработает.</p>
      <p>Отдельно проверьте акции в игре. Как бонус за первую покупку или другое предложение влияет на два пакета по 325, в этой статье не подтверждено. Прочитайте условия в самой игре или на <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">официальном сайте PUBG Mobile</a>. Если бонус прямо не указан, не закладывайте его в расчёт заранее.</p>
      <h2 id="botda-ikki-narxni-solishtirib-ucni">Как сравнить две цены в боте и купить UC?</h2>
      <Steps>
        <Step title={"Запишите, сколько UC нужно"}>вычтите свой баланс из цены в игре. Отметьте, куда попал результат: до 325, до 650, в диапазон 651–660 или выше.</Step>
        <Step title={"Откройте бот"}>зайдите в <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> напрямую или через страницу PUBG Mobile на GemPay.</Step>
        <Step title={"Выпишите обе цены"}>умножьте цену 325 UC на два и сравните с ценой 660. Если 660 дороже, посчитайте границу выгоды.</Step>
        <Step title={"Введите Player ID"}>он состоит из 10–11 цифр, поля для сервера нет. Если не можете найти номер, посмотрите <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">руководство, где найти Player ID</a>.</Step>
        <Step title={"Сверьте ник"}>бот бесплатно показывает ник, привязанный к этому ID. Если ник чужой, не платите и проверьте ID ещё раз.</Step>
        <Step title={"Оплатите в сумах"}>через UzCard, HUMO, Click, Uzum Bank или с баланса бота GemPay. Payme, Paynet и Visa/Mastercard здесь не работают.</Step>
        <Step title={"Проверьте баланс"}>UC обычно приходят примерно за 2 минуты. Если вы выбрали два пакета по 325, после этого оформляйте второй заказ.</Step>
      </Steps>
      <p>GemPay — независимый сервис и работает только с глобальной версией: аккаунты PUBG Mobile KR и BGMI не поддерживаются. Пароль, SMS-код и данные для входа в аккаунт не запрашиваются.</p>
      <p>Общая информация о покупке есть и в статье <Link href="/blog/pubg-mobile-uc-sotib-olish">«Как купить UC в PUBG Mobile»</Link>. Для бота GemPay действуют шаги и способы оплаты, указанные выше.</p>
      <h2 id="arzon-uc-taklifini-100-uc">Как проверить предложение «дешёвые UC» по цене 100 UC?</h2>
      <p>В объявлениях о «дешёвых юси» количество пишут по-разному: где-то вместе с бонусом, где-то отдельно. Перед сравнением приведите всё к одному виду.</p>
      <ul>
        <li><b>Уточните общее количество UC.</b> «600 + 60» и «660» — это одно и то же. Если написано «660 + 60», до оплаты спросите, сколько точно поступит на баланс.</li>
        <li><b>Берите итоговую сумму.</b> В расчёт идёт не цена из объявления, а число в окне оплаты.</li>
        <li><b>Не смешивайте с другими товарами.</b> Royale Pass и WOW Coins — отдельные товары. Если сравнить их цену с ценой пакета UC, вывод будет неверным.</li>
        <li><b>Смотрите, что у вас просят.</b> Для UC достаточно Player ID. Если требуют пароль, SMS-код или вход через Google или Facebook, остановитесь, какой бы низкой ни была цена.</li>
      </ul>
      <p>После этого примените формулу 100 UC. Если в двух предложениях числа близки, берите то, которое закрывает вашу цель без лишних UC.</p>
      <h2 id="sizning-holatingizda-qaysi-paketni-tanlash">Какой пакет выбрать в вашей ситуации?</h2>
      <CompareTable
        headers={["Ситуация", "Выбор"]}
        rows={[
          ["Сейчас денег хватает только на 325 UC", "Один пакет 325, второй позже"],
          ["Не хватает 325 UC или меньше", "Достаточно одного пакета 325"],
          ["Нужно 326–650 UC, два по 325 в сумме дешевле", "2 × 325"],
          ["Нужно 326–650 UC, 660 стоит столько же, сколько два по 325, или меньше", "1 × 660"],
          ["Нужно 651–660 UC", "1 × 660"],
          ["UC нужны на два аккаунта", "Отдельный пакет 325 на каждый Player ID"],
          ["Нужно больше 660 UC", "Пересчитать с более крупными пакетами в боте"],
        ]}
      />
      <p>Если вам подходят несколько строк, решайте в таком порядке: сначала сколько UC хватит для цели, затем общая сумма и только в конце цена 100 UC. Если начать с цены 100 UC, можно заплатить за UC, которые вам не нужны.</p>
      <p>Если интересно, как выбирают между пакетом и пропуском, близкий пример — <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">сравнение Weekly Pass и пакета алмазов в Mobile Legends</Link>.</p>
      <p>Цены меняются, поэтому считайте в день покупки: <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">посмотреть пакеты PUBG Mobile UC и цены</a>.</p>
    </>
  );
}

const faqRu = [
  { question: "Выгоднее ли взять два пакета по 325 UC?", answer: "По количеству — нет: один пакет 660 даёт на 10 UC больше. Два по 325 выигрывают, только если вместе стоят дешевле и вам хватает 650 UC." },
  { question: "Сколько всего UC в двух пакетах по 325?", answer: "650 UC. Из них 600 основных и 50 бонусных." },
  { question: "Бонусные 60 UC из пакета 660 приходят отдельно?", answer: "Нет, бонус уже входит в пакет и зачисляется вместе с ним. Не ждите ещё 60 UC сверху: 660 — это итоговое количество." },
  { question: "Как посчитать цену 100 UC?", answer: "Разделите сумму к оплате на общее количество UC в пакете и умножьте на 100. Например, если пакет 325 UC условно стоит 65 000 сумов, 100 UC обойдутся в 20 000 сумов." },
  { question: "Сколько сумов стоят 325 и 660 UC сегодня?", answer: "Текущие цены показывает @Gempayuz_bot. Они меняются, поэтому ориентируйтесь не на условные числа из статьи, а на сумму в боте перед оплатой." },
  { question: "Можно взять 325 UC сегодня и ещё 325 UC завтра?", answer: "Да, это два независимых заказа. Только завтрашняя цена может отличаться от сегодняшней." },
  { question: "Можно купить один пакет 325 UC себе, а второй другу?", answer: "Можно. Во втором заказе укажите Player ID друга и до оплаты уточните у него, что ник в боте верный." },
  { question: "Первые 325 UC ещё не пришли. Можно оплатить вторые?", answer: "Лучше дождаться результата по первому заказу, иначе будет трудно понять, какой из них задержался. Если ожидание затянулось, напишите в @StarsPaymeeSupport и укажите номер заказа." },
  { question: "Я по ошибке купил 325 UC. Можно обменять их на пакет 660 UC?", answer: "Если UC уже поступили на счёт, нет. Можно докупить ещё один пакет 325 — всего получится 650 UC." },
  { question: "Можно ли оплатить UC через Payme или Telegram Stars?", answer: "Через Payme в GemPay оплатить нельзя, а оплата Stars не подтверждена. Доступны UzCard, HUMO, Click, Uzum Bank и баланс бота GemPay." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>If you’re choosing between 325 UC and 660 UC, buying two 325 packs doesn’t get you more UC: you end up with 650, while a single 660 pack gives 10 UC more. On cost, it comes down to the two prices in the bot. If 660 costs no more than two 325 packs, take the 660. If it costs more, work out the price per 100 UC and look at exactly how much UC you need.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#325-uc-yoki-660-uc", label: "325 UC or 660 UC: what’s the difference between the two options?" },
          { href: "#ikki-variantning-somdagi-jami-va", label: "How do you calculate the total in UZS and the price per 100 UC?" },
          { href: "#660-uc-qimmatroq-chiqsa-qaysi", label: "If 660 UC costs more, up to what price is it still worth it?" },
          { href: "#qachon-325-ucni-ikki-marta", label: "When does it make sense to buy 325 UC twice?" },
          { href: "#royale-pass-uchun-650-uc", label: "Is 650 UC enough for the Royale Pass, or do you need 660?" },
          { href: "#ikkita-alohida-xaridda-nimalarga-etibor", label: "What should you watch for when making two separate purchases?" },
          { href: "#botda-ikki-narxni-solishtirib-ucni", label: "How do you compare the two prices in the bot and buy UC?" },
          { href: "#arzon-uc-taklifini-100-uc", label: "How can you check a “cheap UC” offer using the cost per 100 UC?" },
          { href: "#sizning-holatingizda-qaysi-paketni-tanlash", label: "Which UC pack should you choose in your situation?" },
        ]}
      />
      <h2 id="325-uc-yoki-660-uc">325 UC or 660 UC: what’s the difference between the two options?</h2>
      <p>In the list on the GemPay page, the 325 UC pack is made up of 300 base UC and 25 bonus UC. The 660 UC pack has 600 base UC and 60 bonus UC. The list can change, so check what’s in the pack in the bot on the day you buy. Side by side, the two options look like this:</p>
      <CompareTable
        headers={["What you get", "2 × 325 UC", "1 × 660 UC"]}
        rows={[
          ["Base UC", "600", "600"],
          ["Bonus UC", "50", "60"],
          ["Total added to your balance", "650", "660"],
          ["Number of orders", "2", "1"],
          ["Number of payments", "2", "1"],
        ]}
      />
      <p>The base UC is the same either way. The 10 UC gap comes entirely from the bonus: two smaller packs give 25 + 25 = 50, and one larger pack gives 60.</p>
      <p>The bonus arrives together with the pack, so do your math with 325 and 660, not 300 and 600.</p>
      <p>This article compares only these two options. For what UC is and how the other packs differ, see <a href={"https://www.gempay.uz/blog/pubg-uc-nima-paketlar-royal-pass"} target="_blank" rel="noopener noreferrer">GemPay’s guide to UC and packs</a>.</p>
      <h2 id="ikki-variantning-somdagi-jami-va">How do you calculate the total in UZS and the price per 100 UC?</h2>
      <p>The prices of 325 and 660 UC in Uzbek so’m (UZS) are shown in the bot and can change. That’s why you’ll find a formula here rather than a fixed price. Three calculations are enough:</p>
      <ul>
        <li><b>Total for two 325 packs</b> = price of 325 UC × 2.</li>
        <li><b>Total for one 660 pack</b> = price of 660 UC.</li>
        <li><b>Cost per 100 UC</b> = final amount in UZS ÷ number of UC × 100.</li>
      </ul>
      <p>Now let’s run the formula on made-up numbers. Say 325 UC costs 65 000 UZS and 660 UC costs 130 000 UZS. These are not real prices; they’re only here to show the math.</p>
      <CompareTable
        headers={["Option", "UC", "Total (example)", "Calculation per 100 UC", "Cost per 100 UC"]}
        rows={[
          ["2 × 325", "650", "130 000 UZS", "130 000 ÷ 650 × 100", "20 000 UZS"],
          ["1 × 660", "660", "130 000 UZS", "130 000 ÷ 660 × 100", "≈ 19 697 UZS"],
        ]}
      />
      <p>In this example you spend the same amount either way, but the 660 pack gives you 10 UC more. So when the totals are equal, one 660 pack is the better deal.</p>
      <p>Use the final amount from the payment screen. If your payment method shows an extra fee, include it in the total. With two separate purchases that fee may be charged twice, so add up both payments in full.</p>
      <p>You can get today’s two prices here: <a href={"https://www.gempay.uz/oyinlar/pubg-mobile"} target="_blank" rel="noopener noreferrer">see PUBG Mobile UC packs and prices</a>.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="660-uc-qimmatroq-chiqsa-qaysi">If 660 UC costs more, up to what price is it still worth it?</h2>
      <p>The 660 UC pack may cost slightly more than two 325 packs. In that case, find the break-even price, the amount at which 100 UC costs the same in both options:</p>
      <p><b>Break-even price = price of 325 UC ÷ 325 × 660</b></p>
      <p>With our example price of 65 000 UZS: 65 000 ÷ 325 × 660 = 132 000 UZS. That is about 1.5% above the total for two 325 packs, which is 130 000 UZS. The ratio doesn’t depend on the price; it’s simply 660 divided by 650.</p>
      <p>The table below assumes two 325 packs cost 130 000 UZS in total, or 20 000 UZS per 100 UC. All prices are examples.</p>
      <CompareTable
        headers={["Price of 660 UC", "Compared with two 325 packs", "100 UC in the 660 pack", "Result"]}
        rows={[
          ["128 000 UZS", "2 000 UZS less", "≈ 19 394 UZS", "660 is cheaper both in total and per 100 UC"],
          ["131 000 UZS", "1 000 UZS more", "≈ 19 848 UZS", "Higher total, but cheaper per 100 UC"],
          ["134 000 UZS", "4 000 UZS more", "≈ 20 303 UZS", "Two 325 packs are cheaper"],
        ]}
      />
      <p>In the second row, 100 UC costs less, but you still pay 1 000 UZS more. If 650 UC is enough and the extra 10 UC would go unused, the lower unit price does nothing for you. In that case, go by the total, not the cost per 100 UC.</p>
      <h2 id="qachon-325-ucni-ikki-marta">When does it make sense to buy 325 UC twice?</h2>
      <p>Two 325 packs are a reasonable choice in these situations:</p>
      <ul>
        <li><b>You can only afford one pack right now.</b> Buy 325 UC today and add the second pack once you have the money.</li>
        <li><b>650 UC covers your goal and the total is lower.</b> If 660 costs more than two 325 packs, there’s no need to pay for 10 UC you won’t use.</li>
        <li><b>You’re not sure you’ll need the second purchase.</b> Start with 325 UC and see what you’re still short of in the game. You may not need another pack.</li>
        <li><b>You need UC on two different accounts.</b> UC can’t be transferred from one player to another. If you and a friend need 325 each, buy a separate pack for each Player ID. A single 660 pack can’t be split.</li>
      </ul>
      <p>If you spread the purchases over two days, the price may change before the second one. Check it in the bot again before you pay.</p>
      <p>Fitting packs into a fixed budget works much the same way in other games. For example, <Link href="/blog/50-ming-somga-free-fire-olmos">our Free Fire diamonds calculation for 50 000 UZS</Link> shows how to use the money left over.</p>
      <h2 id="royale-pass-uchun-650-uc">Is 650 UC enough for the Royale Pass, or do you need 660?</h2>
      <p>It depends on the price of the pass and the UC already on your balance:</p>
      <p><b>UC needed = pass price in the game − your balance</b></p>
      <p>This article doesn’t confirm the current Royale Pass price, so check it on the pass screen in the game. The table below uses 720 UC purely as an example.</p>
      <CompareTable
        headers={["Balance", "Short by", "After buying 2 × 325", "After buying 1 × 660"]}
        rows={[
          ["100 UC", "620 UC", "30 UC left", "40 UC left"],
          ["70 UC", "650 UC", "0 UC left", "10 UC left"],
          ["65 UC", "655 UC", "5 UC short", "5 UC left"],
        ]}
      />
      <p>In the first two cases both options cover the pass, so pick the one with the lower total. In the third, two 325 packs fall short. You’d have to buy another pack to cover the missing 5 UC, and the smallest one on GemPay’s list is 60 UC. That means a third order and a higher total.</p>
      <p>In other words, the 10 UC difference is decisive when you are <b>651–660 UC short</b>. In that range, choose 660.</p>
      <p>If you’re short by 325 UC or less, a single 325 pack is enough. Say the pass costs the same example 720 UC and you have 400 UC: you need 320 more. After one 325 pack, you’ll have 5 UC left.</p>
      <p>The bot also lists the Royale Pass as a separate product. It isn’t a UC pack, so don’t put its price into the per-100-UC formula. For the full pass calculation, see <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">how much UC you need for the Royale Pass</Link>.</p>
      <h2 id="ikkita-alohida-xaridda-nimalarga-etibor">What should you watch for when making two separate purchases?</h2>
      <p>Two 325 packs mean two orders and two payments. Check the Player ID and the nickname shown by the bot both times: even if the first order went through correctly, you can still mistype a digit in the second.</p>
      <p>UC usually arrives in about 2 minutes. Make sure the first 325 UC has been added to your balance before paying for the second pack. That way it’s clear which order has been completed.</p>
      <Notice label={"Important"}>If the first pack hasn’t arrived, don’t pay for that order again. Take the order number and message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>. The steps for checking are in <a href={"https://www.gempay.uz/blog/pubg-uc-kelmadi-nima-qilish"} target="_blank" rel="noopener noreferrer">GemPay’s guide to missing UC</a>.</Notice>
      <p>If an order isn’t fulfilled, the money is refunded in full within 3 business days. UC that has already reached the account is non-refundable. So a plan like “I’ll get 325 first and swap it for 660 if I change my mind” won’t work.</p>
      <p>Check in-game promotions separately too. This article doesn’t confirm how a first-purchase bonus or any other offer applies to two 325 packs. Read the terms on the in-game offer screen or on the <a href={"https://www.pubgmobile.com"} target="_blank" rel="noopener noreferrer">official PUBG Mobile website</a>. Don’t count on a bonus that isn’t clearly stated.</p>
      <h2 id="botda-ikki-narxni-solishtirib-ucni">How do you compare the two prices in the bot and buy UC?</h2>
      <Steps>
        <Step title={"Write down how much UC you need"}>subtract your balance from the in-game price. Note whether the result is up to 325, up to 650, between 651 and 660, or higher.</Step>
        <Step title={"Open the bot"}>go to <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> directly or through GemPay’s PUBG Mobile page.</Step>
        <Step title={"Note both prices"}>double the 325 UC price and compare it with the 660 price. If 660 costs more, calculate the break-even price.</Step>
        <Step title={"Enter your Player ID"}>it has 10–11 digits, and there is no server field. If you can’t find it, see the <a href={"https://www.gempay.uz/blog/pubg-mobile-player-id-qayerda"} target="_blank" rel="noopener noreferrer">guide on where to find your Player ID</a>.</Step>
        <Step title={"Check the nickname"}>the bot shows the nickname linked to that ID at no charge. If it’s a different one, don’t pay; check the ID again.</Step>
        <Step title={"Pay in UZS"}>use UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Payme, Paynet and Visa/Mastercard don’t work here.</Step>
        <Step title={"Check your balance"}>UC usually arrives in about 2 minutes. If you chose two 325 packs, start the second order only after that.</Step>
      </Steps>
      <p>GemPay is an independent service and works only with the global version: PUBG Mobile KR and BGMI accounts are not supported. You won’t be asked for a password, SMS code or account login details.</p>
      <p>There’s also general information in the <Link href="/blog/oyin-hisobini-toldirish#pubgm">PUBG Mobile UC and Player ID guide</Link>. For the GemPay bot, follow the steps and payment methods listed above.</p>
      <h2 id="arzon-uc-taklifini-100-uc">How can you check a “cheap UC” offer using the cost per 100 UC?</h2>
      <p>Ads for “cheap UC” state the amount in different ways: some include the bonus, others list it separately. Before comparing, put every offer into the same format.</p>
      <ul>
        <li><b>Work out the total UC.</b> “600 + 60” and “660” are the same amount. If an ad says “660 + 60”, ask exactly how much will reach your balance before you pay.</li>
        <li><b>Use the final amount.</b> What counts is the number on the payment screen, not the price in the ad.</li>
        <li><b>Don’t mix in other products.</b> The Royale Pass and WOW Coins are separate products. Comparing their prices with a UC pack will lead you to the wrong conclusion.</li>
        <li><b>Look at what you’re being asked for.</b> A Player ID is enough for UC. If someone wants your password, an SMS code or a Google or Facebook login, stop, however low the price is.</li>
      </ul>
      <p>Then apply the per-100-UC formula. If two offers come out close, take the one that covers your goal without leaving you with unneeded UC.</p>
      <h2 id="sizning-holatingizda-qaysi-paketni-tanlash">Which UC pack should you choose in your situation?</h2>
      <CompareTable
        headers={["Situation", "Choice"]}
        rows={[
          ["You can only afford 325 UC right now", "One 325 now, the second later"],
          ["You’re short by 325 UC or less", "One 325 is enough"],
          ["You need 326–650 UC, and two 325 packs cost less in total", "2 × 325"],
          ["You need 326–650 UC, and 660 costs the same as two 325 packs or less", "1 × 660"],
          ["You need 651–660 UC", "1 × 660"],
          ["You need UC on two accounts", "A separate 325 for each Player ID"],
          ["You need more than 660 UC", "Recalculate with the larger packs in the bot"],
        ]}
      />
      <p>If several rows apply to you, decide in this order: first, enough UC for your goal; then the total in UZS; and last, the cost per 100 UC. If you start with the unit cost, you may end up paying for UC you don’t need.</p>
      <p>If you’re also weighing up packs against passes in other games, our <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">comparison of the Mobile Legends Weekly Pass and diamond packs</Link> covers a similar choice.</p>
      <p>Prices change, so do the math on the day you buy: <a href={"https://t.me/Gempayuz_bot?start=g_pubgm"} target="_blank" rel="noopener noreferrer">see PUBG Mobile UC packs and prices</a>.</p>
    </>
  );
}

const faqEn = [
  { question: "Do I get more value from buying two 325 UC packs?", answer: "Not in terms of quantity: one 660 pack gives 10 UC more. Two 325 packs only win if their total price is lower and 650 UC is enough for you." },
  { question: "How much UC do two 325 packs give in total?", answer: "650 UC. Of that, 600 is base UC and 50 is bonus." },
  { question: "Does the 60 UC bonus in the 660 pack arrive separately?", answer: "No, the bonus is built into the pack and is credited together with the rest. Don’t expect another 60 UC on top: 660 is the final amount." },
  { question: "How do I calculate the cost per 100 UC?", answer: "Divide the amount you pay in UZS by the total UC in the pack, then multiply by 100. For example, if a 325 UC pack cost 65 000 UZS (an example price), 100 UC would work out at 20 000 UZS." },
  { question: "How much do 325 and 660 UC cost in UZS today?", answer: "Current prices are shown in @Gempayuz_bot. Because they change, rely on the amount the bot shows before payment, not on the example figures in this article." },
  { question: "Can I buy 325 UC today and another 325 UC tomorrow?", answer: "Yes, these are two independent orders. Just keep in mind that tomorrow’s price may differ from today’s." },
  { question: "Can I buy one 325 UC pack for myself and another for a friend?", answer: "Yes. For the second order, enter your friend’s Player ID and confirm the nickname that appears with them before you pay." },
  { question: "Can I pay for the second 325 UC pack if the first hasn’t arrived yet?", answer: "It’s better to wait for the first one, otherwise it will be harder to tell which order is delayed. If the delay drags on, contact @StarsPaymeeSupport with your order number." },
  { question: "I bought 325 UC by mistake. Can I exchange it for the 660 UC pack?", answer: "Not if the UC has already reached your account. If you buy another 325 pack to make up the difference, you’ll have 650 UC in total." },
  { question: "Can I pay for UC with Payme or Telegram Stars?", answer: "GemPay doesn’t accept Payme, and paying with Stars is not confirmed. The available methods are UzCard, HUMO, Click, Uzum Bank and your GemPay bot balance." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  keywords: ["325 uc yoki 660 uc","100 uc tannarxi","arzon yusi pubg","2 ta 325 uc necha uc","660 uc narxi so‘mda","325 uc narxi","pubg mobile uc paketlari","pubg uc qaysi paket foydali","royale pass uchun 660 uc yetadimi","325 uc или 660 uc","что выгоднее 325 или 660 uc","цена 100 uc pubg mobile в сумах"],
  howToSteps: [
    { name: "UC ehtiyojini yozing", text: "o‘yindagi narxdan balansingizni ayiring. Natija 325 gachami, 650 gachami, 651–660 oralig‘idami yoki undan ham ko‘pmi, belgilab oling." },
    { name: "Botni oching", text: "@Gempayuz_bot yoki GemPay’ning PUBG Mobile sahifasi orqali kiring." },
    { name: "Ikki narxni yozib oling", text: "325 UC narxini ikkiga ko‘paytiring va 660 narxi bilan solishtiring. 660 qimmatroq bo‘lsa, tenglik chegarasini hisoblang." },
    { name: "Player ID kiriting", text: "u 10–11 raqamdan iborat, server maydoni yo‘q. Raqamni topolmasangiz, Player ID qayerda ko‘rinishi haqidagi qo‘llanmaga qarang." },
    { name: "Nikni solishtiring", text: "bot shu ID’ga tegishli nikni bepul ko‘rsatadi. Boshqa nik chiqsa, to‘lamang va ID’ni qayta tekshiring." },
    { name: "So‘mda to‘lang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansi orqali. Payme, Paynet va Visa/Mastercard bu yerda ishlamaydi." },
    { name: "Balansni tekshiring", text: "UC odatda taxminan 2 daqiqada tushadi. Ikkita 325 tanlagan bo‘lsangiz, shundan keyin ikkinchi buyurtmani boshlang." },
  ],
  locales: {
    uz: {
      title: "325 UC yoki 660 UC: PUBG Mobile’da ikkita 325 olish foydaliroqmi?",
      excerpt: "660 UC paketi ikkita 325’dan 10 UC ko‘p beradi, arzonligi esa botdagi narxga bog‘liq. Maqolada so‘mdagi jami, 100 UC tannarxi, tenglik chegarasi va Royale Pass uchun qoldiq hisobi bor.",
      metaTitle: "325 UC yoki 660 UC: PUBG Mobile’da ikkita 325 olish",
      metaDescription: "660 UC paketi ikkita 325’dan 10 UC ko‘p beradi, arzonligi esa botdagi narxga bog‘liq. Maqolada so‘mdagi jami, 100 UC tannarxi, tenglik chegarasi va Royale…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "325 UC или 660 UC: выгоднее ли взять два пакета по 325 в PUBG Mobile?",
      excerpt: "Пакет 660 UC даёт на 10 UC больше, чем два по 325, а что дешевле — зависит от цен в боте. В статье: сумма в сумах, цена 100 UC, граница выгоды и расчёт остатка для Royale Pass.",
      metaTitle: "325 UC или 660 UC: выгоднее ли взять два пакета по 325 в",
      metaDescription: "Пакет 660 UC даёт на 10 UC больше, чем два по 325, а что дешевле — зависит от цен в боте. В статье: сумма в сумах, цена 100 UC, граница выгоды и расчёт…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "325 UC or 660 UC: Is Buying Two 325 Packs Better in PUBG Mobile?",
      excerpt: "One 660 UC pack gives 10 UC more than two 325 packs, but which is cheaper depends on the bot’s prices. See the total in UZS, cost per 100 UC, break-even price and Royale Pass math.",
      metaTitle: "325 UC or 660 UC: Is Buying Two 325 Packs Better in PUBG",
      metaDescription: "One 660 UC pack gives 10 UC more than two 325 packs, but which is cheaper depends on the bot’s prices.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
