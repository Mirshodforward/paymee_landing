import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "brawl-stars-skin-gems-yoki-brawl-pass";

/**
 * Brawl Stars Gems yoki Pass: aniq skin uchun qaysi birini olish kerak?
 *
 * Avtoblogyoz yasagan maqola (2026-12-12): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Bitta aniq skinni xohlagan Brawl Stars o‘yinchisi (ko‘pincha o‘smir) «bs gem yoki pass», «brawl stars skin olish» yoki «bravl pass skin beradimi» deb qidiradi. U skinni gemga to‘g‘ridan-to‘g‘ri sotib olish kerakmi yoki pass olsa ham shu skin chiqadimi, bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-12):
 *   https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/
 *   https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>«Bs gem yoki pass» degan savolga javob skin qayerdan chiqishiga bog‘liq. Skin Gems’ga sotilsa, narxdan balansingizni ayiring: skin 149 Gems, sizda 53 ta bo‘lsa, yana 96 Gems kerak. Paketlarni shu miqdorga qarab solishtiring. Skin Brawl Pass mukofoti bo‘lsa, Gems bilan to‘g‘ridan-to‘g‘ri olinmaydi: pass va kerakli bosqich kerak. Skin do‘konning Bling bo‘limida chiqsa, Bling balansini ham tekshiring.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#skin-qayerdan-chiqadi-dokondanmi-yoki", label: "Skin qayerdan chiqadi: do‘kondanmi yoki mavsum mukofotidanmi?" },
          { href: "#skin-gemsga-sotilsa-yana-qancha", label: "Skin Gems’ga sotilsa, yana qancha Gems kerak?" },
          { href: "#brawl-stars-gems-yoki-pass", label: "Brawl Stars Gems yoki Pass: yonma-yon solishtirish jadvali" },
          { href: "#skin-brawl-pass-mukofoti-bolsa", label: "Skin Brawl Pass mukofoti bo‘lsa, pass oynasida nimani tekshirasiz?" },
          { href: "#bling-bilan-skin-olsa-boladimi", label: "Bling bilan skin olsa bo‘ladimi?" },
          { href: "#brawl-stars-gemsni-somda-qanday", label: "Brawl Stars Gems’ni so‘mda qanday olasiz?" },
          { href: "#supercell-kodi-nega-soraladi-va", label: "Supercell kodi nega so‘raladi va kimga berilmaydi?" },
          { href: "#skin-uchun-pul-sarflashda-qanday", label: "Skin uchun pul sarflashda qanday xatolar ko‘p uchraydi?" },
        ]}
      />
      <h2 id="skin-qayerdan-chiqadi-dokondanmi-yoki">Skin qayerdan chiqadi: do‘kondanmi yoki mavsum mukofotidanmi?</h2>
      <p>Istagan skiningiz nomini ikki joydan izlang: skinlar katalogidan va mavsum mukofotlaridan, ya’ni pass oynasidan. Qaysi yo‘ldan borishni skin qayerda turgani hal qiladi.</p>
      <p>Supercell yangilanish e’lonlarida yangi skinlar ro‘yxatini beradi. Har bir skin yonida yo Gems narxi, yo «Brawl Pass» yozuvi turadi. Masalan, <a href={"https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/"} target="_blank" rel="noopener noreferrer">2026-yil aprel yangilanishi e’lonida</a> (tekshirilgan: 2026-12-12) ikki xil qator bor:</p>
      <ul>
        <li><b>Starr Patrol Bea</b>, Epic — 149 Gems. Bu skin Gems’ga sotiladi.</li>
        <li><b>Starr Patrol Spike</b>, Epic — «Brawl Pass». Bu skin pass mukofoti, Gems narxi ko‘rsatilmagan.</li>
      </ul>
      <p>Yana ikkita narsani tekshiring:</p>
      <ul>
        <li><b>Mavsum.</b> Bitta yangilanishda ikki mavsum bo‘lishi mumkin: aprel e’lonida Starr Patrol va Brawl Strikers mavsumlari bor, har birining o‘z skinlari bor. Skin nomi bilan birga uning qaysi mavsumga tegishli ekanini ham yozib oling.</li>
        <li><b>Katalog.</b> Supercell skinlar katalogi doim ochiq ekanini aytgan. Lekin katalogda Gems narxi qanday ko‘rinishi bu maqolada tasdiqlanmagan. Shuning uchun o‘yinda skinni ochib, undagi narx yoki pass belgisini o‘zingiz tekshiring.</li>
      </ul>
      <p>Brawl Stars’ning umumiy rasmiy sahifasi — <a href={"https://supercell.com/brawlstars/en/"} target="_blank" rel="noopener noreferrer">supercell.com/brawlstars</a>. Yangi skinlar haqidagi e’lonlar Supercell’ning Brawl Stars blogida chiqadi.</p>
      <Notice label={"Muhim"}>E’londagi narx keyinchalik o‘zgargan bo‘lishi mumkin. Bugungi narx va amaldagi taklifni o‘yinning o‘zida tekshiring.</Notice>
      <h2 id="skin-gemsga-sotilsa-yana-qancha">Skin Gems’ga sotilsa, yana qancha Gems kerak?</h2>
      <p>Hisob oddiy: skin narxidan balansingizni ayirasiz. Faqat narxni to‘g‘ri olish kerak.</p>
      <Steps>
        <Step title={"Skinni oching"}>do‘kon yoki katalogda istagan skiningizni toping, nomi va rang variantini yozib oling.</Step>
        <Step title={"Gems narxini yozing"}>o‘yinda ko‘rsatilgan raqamni oling. Narxni noyoblikka qarab taxmin qilmang: aprel e’lonida Mythic darajali Starr Patrol Juju ham, Epic darajali Starr Patrol Bea ham 149 Gems turadi.</Step>
        <Step title={"Balansni ayiring"}>skin narxidan hozirgi Gems balansini ayirsangiz, yetishmagan miqdor chiqadi.</Step>
        <Step title={"Paketni tanlang"}>yetishmagan miqdordan kam bo‘lmagan paketni yoki paketlar yig‘indisini oling. Ortib qolgan Gems balansda qoladi.</Step>
        <Step title={"Muddatni tekshiring"}>skin vaqtincha taklifda bo‘lsa, tugash vaqtini o‘yinda ko‘ring va Toshkent vaqtiga (UTC+5) o‘girib yozib qo‘ying.</Step>
      </Steps>
      <p>Quyida ishlangan hisob bor. Balansingiz 53 Gems deb olingan. Narxlar aprel 2026 e’lonidan olingan (tekshirilgan: 2026-12-12), joriy narxni o‘yinda tekshiring.</p>
      <CompareTable
        headers={["Skin (masalan)", "Noyoblik", "E’londagi narx", "Balans", "Yetishmaydi"]}
        rows={[
          ["Starr Patrol Bea", "Epic", "149 Gems", "53", "96 Gems"],
          ["Starr Patrol Juju", "Mythic", "149 Gems", "53", "96 Gems"],
          ["Void Master Finx", "Mythic", "199 Gems", "53", "146 Gems"],
          ["Starr Patrol Amber", "Legendary", "299 Gems", "53", "246 Gems"],
        ]}
      />
      <p>Ikki Mythic skinning narxi turlicha: Juju — 149, Finx — 199. Shuning uchun har bir skin narxini alohida tekshiring. Amber uchun esa 53 Gems narxning beshdan biriga ham yetmaydi: bunday holatda katta paket yoki bir nechta paket kerak bo‘ladi.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="brawl-stars-gems-yoki-pass">Brawl Stars Gems yoki Pass: yonma-yon solishtirish jadvali</h2>
      <p>Qaror qilish uchun uchta ustun yetarli: bevosita xarid narxi, kerakli pass va bosqich hamda qolgan vaqt. Jadvalda aprel e’lonidagi skinlar misol qilib olingan.</p>
      <CompareTable
        headers={["Skin (masalan)", "Qayerdan chiqadi", "Bevosita xarid narxi", "Kerakli pass va bosqich", "Qolgan vaqt"]}
        rows={[
          ["Starr Patrol Bea (Epic)", "Gems narxi bilan", "149 Gems", "Pass kerak emas", "Taklif bo‘lsa, muddati o‘yinda"],
          ["Void Master Finx (Mythic)", "Gems narxi bilan", "199 Gems", "Pass kerak emas", "O‘yinda tekshiriladi"],
          ["Starr Patrol Spike (Epic)", "Brawl Pass mukofoti", "Gems’ga to‘g‘ridan-to‘g‘ri yo‘q", "Brawl Pass, bosqich pass oynasida", "Mavsum tugashigacha"],
          ["Starr Scout Spike (Epic)", "Brawl Pass, Chroma #1", "Gems’ga to‘g‘ridan-to‘g‘ri yo‘q", "Pass oynasida aniqlanadi", "Mavsum tugashigacha"],
          ["Starr Guardian Spike (Epic)", "Brawl Pass, Chroma #2", "Gems’ga to‘g‘ridan-to‘g‘ri yo‘q", "Pass oynasida aniqlanadi", "Mavsum tugashigacha"],
        ]}
      />
      <p>Jadvalni bunday o‘qing:</p>
      <ul>
        <li><b>Gems narxi bor skin uchun Gems olinadi.</b> Faqat shu skin uchun pass olish shart emas.</li>
        <li><b>«Brawl Pass» yozuvli skin uchun pass kerak.</b> Uni Gems bilan to‘g‘ridan-to‘g‘ri sotib ololmaysiz, bunda bosqich va vaqt hal qiladi.</li>
        <li><b>Bo‘sh ustunlarni o‘zingiz to‘ldirasiz.</b> Skin qaysi bosqichda ochilishi va mavsum qancha davom etishi rasmiy manbada tasdiqlanmagan.</li>
      </ul>
      <p>O‘zingizga bitta qator yozing: «Skin: ___; Gems narxi: ___ yoki Brawl Pass; skin bosqichi: ___; mening bosqichim: ___; mavsum tugashiga: ___ kun». Qator to‘lgach, qaysi yo‘l kerakligi aniq ko‘rinadi.</p>
      <h2 id="skin-brawl-pass-mukofoti-bolsa">Skin Brawl Pass mukofoti bo‘lsa, pass oynasida nimani tekshirasiz?</h2>
      <p>«Bravl pass skin beradimi?» degan savolga qisqa javob: pass faqat o‘z mukofotlar qatoridagi skinlarni beradi, u ham kerakli bosqichga yetgandagina. Pass olishdan oldin quyidagilarni tekshiring.</p>
      <Steps>
        <Step title={"Pass oynasini oching"}>mukofotlar qatoridan aynan o‘sha nomli skinni toping. Nomlari o‘xshash skinlar ko‘p: Starr Patrol Spike, Starr Scout Spike va Starr Guardian Spike — uch xil skin.</Step>
        <Step title={"Rang variantini solishtiring"}>aprel e’lonida Starr Scout Spike «Chroma #1», Starr Guardian Spike esa «Chroma #2» deb belgilangan. Sizga yoqqan rang qaysi biri ekanini aniqlang.</Step>
        <Step title={"Qaysi pass kerakligini ko‘ring"}>mukofot passning bepul tomonidami yoki pullik qismidami, shuni bilib oling. Brawl Pass, Pass Plus va Pro Pass farqlari bu maqolada tasdiqlanmagan, shuning uchun skin qatoridagi belgini o‘yinda tekshiring.</Step>
        <Step title={"Bosqich raqamini yozing"}>skin qaysi bosqichda ochilishini va hozir o‘zingiz qaysi bosqichda ekaningizni yozing.</Step>
        <Step title={"Vaqtni solishtiring"}>mavsum tugashiga qancha qolganini o‘yindan va rasmiy e’lonlardan tekshiring. Shu muddatda kerakli bosqichga yeta olasizmi, baholang.</Step>
      </Steps>
      <p>Shartli misol: skin 60-bosqichda, siz 25-bosqichdasiz, mavsum tugashiga 10 kun qoldi. Demak, 35 bosqich ochish kerak, ya’ni kuniga o‘rtacha 3,5 bosqich. Oxirgi kunlarda kuniga nechta bosqich ochganingizni eslang. Natijangiz bundan past bo‘lsa, passni sotib olsangiz ham skin chiqmasligi mumkin.</p>
      <p>Pass skini keyinchalik do‘konda Gems’ga sotuvga chiqishi rasmiy manbada topilmadi. «Hozir passsiz qolaman, keyin do‘kondan olaman» deb reja tuzmang.</p>
      <h2 id="bling-bilan-skin-olsa-boladimi">Bling bilan skin olsa bo‘ladimi?</h2>
      <p>Gems sarflashdan oldin Bling’ni ham hisobga oling. Supercell <a href={"https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/"} target="_blank" rel="noopener noreferrer">Bling, do‘kon va kosmetika o‘zgarishlari haqidagi e’lonida</a> shularni yozgan:</p>
      <ul>
        <li>Bling endi katalogda ishlatilmaydi, u do‘konning yangi bo‘limida sarflanadi.</li>
        <li>Bling to‘plamlarida Mythic va Legendary skinlar ham bo‘lishi mumkin.</li>
        <li>Brawl Pass’ning bepul tomoniga ko‘proq Bling qo‘shilgan, ya’ni pullik pass olmasangiz ham Bling yig‘asiz.</li>
      </ul>
      <p>Amalda: Bling balansingizni va do‘kondagi Bling bo‘limini oching. Istagan skiningiz o‘sha bo‘limda bo‘lsa, Gems’ni tejab qolasiz. Bu bo‘limdagi takliflar qanchalik tez-tez yangilanishi va qanday chegirmalar bo‘lishi bu maqolada tasdiqlanmagan. Shuning uchun skin u yerda albatta chiqadi deb kutib o‘tirmang.</p>
      <h2 id="brawl-stars-gemsni-somda-qanday">Brawl Stars Gems’ni so‘mda qanday olasiz?</h2>
      <p>Yetishmagan miqdor aniq bo‘lsa, Gems’ni <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App’ida so‘mda olish mumkin. Brawl Stars bo‘limi Mini App’dagi o‘yinlar ro‘yxatida turadi. Paketlar ro‘yxati va so‘mdagi narx botda ko‘rsatiladi.</p>
      <p>Brawl Stars boshqa o‘yinlardan farq qiladi: oluvchi Player Tag bilan emas, Supercell ID’ga bog‘langan email bilan belgilanadi.</p>
      <Steps>
        <Step title={"Paketni tanlang"}>yetishmagan miqdorga qarab tanlang. Shartli misol: 96 Gems kerak, ro‘yxatda 80 va 170 Gems’lik paketlar bor deylik. Bunda 80 Gems yetmaydi, 170 Gems yetadi va 74 Gems ortib qoladi. Ikkita kichik paket bitta kattasidan arzonmi, buni so‘mdagi jami summa bo‘yicha botda solishtiring.</Step>
        <Step title={"Emailni kiriting"}>Supercell ID’ingizga bog‘langan emailni yozing, Player Tag’ni emas. Email to‘lovdan oldin tasdiqlanadi.</Step>
        <Step title={"To‘lang"}>Mini App’dagi to‘lov oynasida usulni tanlaysiz (quyidagi jadvalga qarang).</Step>
        <Step title={"Kodni kiriting"}>to‘lovdan keyin Supercell shu emailga bir martalik kod yuboradi, odatda 1–5 daqiqada. Kelmasa, «Spam» papkasini tekshiring. Kod buyurtma oynasiga kiritiladi, pastdagi promokod maydoniga emas. Kiritish uchun 3 ta urinish bor. Supercell yangi kod so‘rasa, kiritish oynasi yana chiqadi. Sahifa yopilib qolsa, bot xabaridagi «🔑 Kodni kiritish» tugmasini bosing.</Step>
        <Step title={"Gems tushishini kuting"}>kod qabul qilingach, Gems odatda 5–30 daqiqada akkauntga tushadi. Tayyor bo‘lganda botga xabar keladi.</Step>
      </Steps>
      <CompareTable
        headers={["To‘lov usuli", "Qanday ishlaydi", "Usul haqi"]}
        rows={[
          ["«QR code bilan to‘lash»", "QR saqlanadi va bank ilovasidagi QR skaneri → «Galereya» orqali ochiladi; faqat UzCard/HUMO; aynan ko‘rsatilgan summa to‘lanadi", "Yo‘q"],
          ["Click SuperApp, Payme, Uzum Bank, Paynet (ilova yoki terminal)", "Tanlangan ilova yoki terminal orqali", "Tasdiqlash oynasida alohida qatorda"],
          ["«Balansdan to‘lash»", "Bot balansidan", "Yo‘q"],
        ]}
      />
      <p>QR orqali to‘lasangiz, boshqa summa o‘tkazmang: u avtomatik topilmaydi. QR muddati tugasa, u bilan to‘lab bo‘lmaydi, yangi buyurtma ochiladi. Telegram Stars bilan to‘lash imkoni tasdiqlanmagan.</p>
      <p>Brawl Pass, Pass Plus yoki Pro Pass Mini App ro‘yxatida bo‘lsa, ular o‘sha yerda ko‘rinadi. Ro‘yxatda bo‘lmasa, rasmiy yo‘l — o‘yin ichidagi xarid. Mini App «Hozircha mavjud emas» desa, to‘lov qilmang: demak, ta’minotchi bo‘limni vaqtincha to‘xtatgan. StarsPaymee — mustaqil servis, Supercell hamkori emas.</p>
      <p>Yetishmagan miqdorni hisoblab bo‘lgan bo‘lsangiz: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Brawl Stars Gems paketlarini ko‘rish</a>.</p>
      <h2 id="supercell-kodi-nega-soraladi-va">Supercell kodi nega so‘raladi va kimga berilmaydi?</h2>
      <p>Ko‘p o‘yinlarda faqat o‘yinchi ID yetarli. Brawl Stars’da esa StarsPaymee Mini App’i Supercell ID email va Supercell yuborgan bir martalik kodni so‘raydi. Parol so‘ralmaydi.</p>
      <p>Kod Supercell ID’ga kirishni tasdiqlaydi. Shuning uchun uni faqat o‘zingiz ochib to‘lagan buyurtmaning Mini App oynasiga kiritasiz. Servis xaridni shu Supercell ID’da bajaradi.</p>
      <Notice label={"Muhim"}>Mini App’ning o‘zi shunday ogohlantiradi: «Kodni hech kimga bermang — faqat shu yerda kiriting». Chatda, shaxsiy xabarda, boshqa saytda yoki «tekin Gems» va’dasi bilan kod so‘ragan har qanday odam — firibgar.</Notice>
      <p>Farzandingiz Gems so‘rasa, email kimniki ekanini va kod qaysi pochtaga kelishini birga tekshiring. Bolaning to‘lov so‘rovlari bo‘yicha ota-onalar uchun umumiy maslahatlar <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">bu qo‘llanmada</Link> bor.</p>
      <p>Kod kelmasa yoki kod qabul qilinganiga 30 daqiqadan oshsa-yu, Gems tushmasa, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga buyurtma raqami bilan yozing. Ungacha qayta to‘lov qilmang.</p>
      <h2 id="skin-uchun-pul-sarflashda-qanday">Skin uchun pul sarflashda qanday xatolar ko‘p uchraydi?</h2>
      <ul>
        <li><b>Narxni noyoblikka qarab taxmin qilish.</b> Bir Mythic skin 149 Gems, boshqasi 199 Gems turishi mumkin.</li>
        <li><b>«Brawl Pass» yozuvli skinni Gems’ga sotib olmoqchi bo‘lish.</b> Bunday skin pass mukofoti, uni to‘g‘ridan-to‘g‘ri sotib bo‘lmaydi.</li>
        <li><b>Rang variantini adashtirish.</b> Chroma #1 va Chroma #2 alohida nomga ega, sizga kerakli rang qaysi ekanini oldindan aniqlang.</li>
        <li><b>Mavsumni chalkashtirish.</b> Bitta yangilanishda ikki mavsum bo‘lishi mumkin, skin boshqa mavsum passida turgan bo‘lishi mumkin.</li>
        <li><b>Passni mavsum oxirida olish.</b> Kerakli bosqichga ulgurmasangiz, pass skinni bermaydi.</li>
        <li><b>Bling’ni katalogdan qidirish.</b> Endi u do‘kondagi alohida bo‘limda sarflanadi.</li>
        <li><b>Email o‘rniga Player Tag yozish yoki kodni promokod maydoniga kiritish.</b> Ikkala holatda ham buyurtma oldinga siljimaydi.</li>
      </ul>
      <p>Pass va valyuta orasida tanlash boshqa o‘yinlarda ham uchraydi: <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Mobile Legends’da Weekly Pass yoki olmos</Link>, <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">PUBG’da Royale Pass uchun UC hisobi</Link>. O‘yin hisobini to‘ldirishning umumiy tartibi <Link href="/blog/oyin-hisobini-toldirish">alohida qo‘llanmada</Link> yozilgan.</p>
      <p>Skinning Gems narxini bilsangiz va yetishmagan miqdorni hisoblab olgan bo‘lsangiz, @StarsPaymee_bot Mini App’ida <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">Brawl Stars Gems paketlarini ko‘rish</a> mumkin. To‘lov so‘mda qilinadi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/", label: "Release Notes April 2026 × Brawl Stars" },
          { href: "https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/", label: "Changes to Bling, Shop, and Cosmetics! × Brawl Stars" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Menga bitta aniq skin yoqdi. Gems olaymi yoki pass olsam ham shu skin chiqadimi?", answer: "Avval skin Gems’ga sotiladimi yoki pass mukofotimi, shuni aniqlang. Gems narxi bo‘lsa, yetishmagan Gems’ni olasiz. Pass mukofoti bo‘lsa, uni faqat o‘sha mavsum passida, kerakli bosqichga yetib ochasiz." },
  { question: "Brawl Pass olsam istalgan skinni tanlay olamanmi?", answer: "Yo‘q. Supercell e’lonlarida pass skinlari aniq nomi bilan ko‘rsatiladi. Kerakli skin pass mukofotlari orasida bo‘lmasa, pass uni bermaydi." },
  { question: "Pass skini keyinroq do‘konda Gems’ga sotiladimi?", answer: "Rasmiy manbalarda bunga tasdiq topilmadi. Pass skinini xohlasangiz, uni mavsum davomida ochishni rejalashtiring." },
  { question: "Mythic skin har doim Epic’dan qimmatmi?", answer: "Shart emas. Supercell’ning 2026-yil aprel e’lonida Mythic Starr Patrol Juju ham, Epic Starr Patrol Bea ham 149 Gems turadi (tekshirilgan: 2026-12-12)." },
  { question: "Skin narxini qayerdan aniq bilaman?", answer: "O‘yinning o‘zidan. Yangilanish e’lonidagi narx keyinchalik o‘zgargan bo‘lishi mumkin, shuning uchun Gems olishdan oldin o‘yindagi narxni qayta ko‘ring." },
  { question: "Chroma #1 va Chroma #2 nima degani?", answer: "Bu skinning rang variantlari, har birining o‘z nomi bor. Masalan, aprel e’lonida Starr Scout Spike — Chroma #1, Starr Guardian Spike — Chroma #2." },
  { question: "Gems olish uchun Player Tag kerakmi yoki email?", answer: "StarsPaymee Mini App’ida Supercell ID’ga bog‘langan email kerak, Player Tag emas. Email to‘lovdan oldin tasdiqlanadi, parol so‘ralmaydi." },
  { question: "Supercell kodi kelmasa nima qilaman?", answer: "Kod odatda 1–5 daqiqada keladi, shuning uchun biroz kuting va «Spam» papkasini ko‘ring. Baribir kelmasa, buyurtma raqami bilan @StarsPaymeeSupport’ga yozing." },
  { question: "Kodni kiritgach Gems qancha vaqtda tushadi?", answer: "Odatda 5–30 daqiqada. Gems akkauntga tushgach, botga xabar keladi." },
  { question: "Brawl Pass’ni StarsPaymee botida olsa bo‘ladimi?", answer: "Pass Mini App ro‘yxatida bo‘lsa, o‘sha yerdan olasiz. Ro‘yxatda bo‘lmasa, rasmiy yo‘l — o‘yin ichidagi xarid." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>Что брать, гемы или пасс, зависит от того, откуда выдаётся скин. Если скин продаётся за гемы, вычтите баланс из цены. Например, скин стоит 149 гемов, у вас 53, значит, не хватает 96. Под эту сумму и подбирайте пакет. Если скин — награда Brawl Pass, напрямую за гемы его не купить: нужны пасс и нужный уровень. Если скин появился в разделе Bling в магазине, проверьте и баланс Bling.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#skin-qayerdan-chiqadi-dokondanmi-yoki", label: "Откуда выдаётся скин: из магазина или из наград сезона?" },
          { href: "#skin-gemsga-sotilsa-yana-qancha", label: "Скин продаётся за гемы: сколько ещё нужно?" },
          { href: "#brawl-stars-gems-yoki-pass", label: "Гемы или Brawl Pass: таблица сравнения" },
          { href: "#skin-brawl-pass-mukofoti-bolsa", label: "Скин — награда Brawl Pass: что проверить в окне пасса?" },
          { href: "#bling-bilan-skin-olsa-boladimi", label: "Можно ли купить скин за Bling?" },
          { href: "#brawl-stars-gemsni-somda-qanday", label: "Как купить гемы Brawl Stars в сумах?" },
          { href: "#supercell-kodi-nega-soraladi-va", label: "Зачем нужен код Supercell и кому его нельзя давать?" },
          { href: "#skin-uchun-pul-sarflashda-qanday", label: "Какие ошибки чаще всего совершают, покупая скин?" },
        ]}
      />
      <h2 id="skin-qayerdan-chiqadi-dokondanmi-yoki">Откуда выдаётся скин: из магазина или из наград сезона?</h2>
      <p>Ищите нужный скин в двух местах: в каталоге скинов и в наградах сезона, то есть в окне пасса. Где он находится, там и ответ, что покупать.</p>
      <p>В анонсах обновлений Supercell публикует список новых скинов. Рядом с каждым стоит либо цена в гемах, либо пометка «Brawl Pass». Например, в <a href={"https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/"} target="_blank" rel="noopener noreferrer">анонсе апрельского обновления 2026 года</a> (проверено: 2026-12-12) встречаются оба варианта:</p>
      <ul>
        <li><b>Starr Patrol Bea</b>, Epic — 149 гемов. Этот скин продаётся за гемы.</li>
        <li><b>Starr Patrol Spike</b>, Epic — «Brawl Pass». Это награда пасса, цены в гемах у него нет.</li>
      </ul>
      <p>Проверьте ещё две вещи:</p>
      <ul>
        <li><b>Сезон.</b> В одном обновлении может быть два сезона. В апрельском анонсе это Starr Patrol и Brawl Strikers, и у каждого свои скины. Записывайте не только название скина, но и его сезон.</li>
        <li><b>Каталог.</b> Supercell сообщает, что каталог скинов открыт всегда. Как в каталоге отображается цена в гемах, в этой статье не подтверждено. Поэтому откройте скин в игре и сами посмотрите, что там указано: цена или значок пасса.</li>
      </ul>
      <p>Общая официальная страница Brawl Stars — <a href={"https://supercell.com/brawlstars/en/"} target="_blank" rel="noopener noreferrer">supercell.com/brawlstars</a>. Анонсы новых скинов выходят в блоге Brawl Stars на сайте Supercell.</p>
      <Notice label={"Важно"}>Цена из анонса могла измениться. Актуальную цену и текущее предложение смотрите в самой игре.</Notice>
      <h2 id="skin-gemsga-sotilsa-yana-qancha">Скин продаётся за гемы: сколько ещё нужно?</h2>
      <p>Считать просто: из цены скина вычтите свой баланс. Главное — взять правильную цену.</p>
      <Steps>
        <Step title={"Откройте скин"}>найдите его в магазине или каталоге, запишите название и цветовой вариант.</Step>
        <Step title={"Запишите цену в гемах"}>берите число, которое показывает игра. Не прикидывайте цену по редкости: в апрельском анонсе мифический Starr Patrol Juju и эпический Starr Patrol Bea стоят одинаково, по 149 гемов.</Step>
        <Step title={"Вычтите баланс"}>цена скина минус текущий баланс гемов даёт недостающую сумму.</Step>
        <Step title={"Выберите пакет"}>нужен пакет или несколько пакетов, которые в сумме дают не меньше недостающего. Остаток останется на балансе.</Step>
        <Step title={"Проверьте срок"}>если скин в предложении с ограниченным сроком, посмотрите в игре, когда оно заканчивается, переведите время в ташкентское (UTC+5) и запишите.</Step>
      </Steps>
      <p>Ниже готовый расчёт. Баланс взят условно — 53 гема. Цены из анонса за апрель 2026 года (проверено: 2026-12-12), актуальную цену смотрите в игре.</p>
      <CompareTable
        headers={["Скин (пример)", "Редкость", "Цена в анонсе", "Баланс", "Не хватает"]}
        rows={[
          ["Starr Patrol Bea", "Epic", "149 гемов", "53", "96 гемов"],
          ["Starr Patrol Juju", "Mythic", "149 гемов", "53", "96 гемов"],
          ["Void Master Finx", "Mythic", "199 гемов", "53", "146 гемов"],
          ["Starr Patrol Amber", "Legendary", "299 гемов", "53", "246 гемов"],
        ]}
      />
      <p>Два мифических скина стоят по-разному: Juju — 149, Finx — 199. Поэтому цену каждого скина проверяйте отдельно. Для Amber 53 гема не дотягивают даже до пятой части цены. Тут понадобится крупный пакет или несколько пакетов.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="brawl-stars-gems-yoki-pass">Гемы или Brawl Pass: таблица сравнения</h2>
      <p>Для решения хватит трёх колонок: цена при прямой покупке, нужный пасс с уровнем и оставшееся время. В качестве примера взяты скины из апрельского анонса.</p>
      <CompareTable
        headers={["Скин (пример)", "Откуда выдаётся", "Цена при прямой покупке", "Нужный пасс и уровень", "Оставшееся время"]}
        rows={[
          ["Starr Patrol Bea (Epic)", "Продаётся за гемы", "149 гемов", "Пасс не нужен", "Если это предложение, срок — в игре"],
          ["Void Master Finx (Mythic)", "Продаётся за гемы", "199 гемов", "Пасс не нужен", "Проверяется в игре"],
          ["Starr Patrol Spike (Epic)", "Награда Brawl Pass", "Напрямую за гемы нельзя", "Brawl Pass, уровень — в окне пасса", "До конца сезона"],
          ["Starr Scout Spike (Epic)", "Brawl Pass, Chroma #1", "Напрямую за гемы нельзя", "Уточняется в окне пасса", "До конца сезона"],
          ["Starr Guardian Spike (Epic)", "Brawl Pass, Chroma #2", "Напрямую за гемы нельзя", "Уточняется в окне пасса", "До конца сезона"],
        ]}
      />
      <p>Как читать таблицу:</p>
      <ul>
        <li><b>Если у скина есть цена в гемах, покупайте гемы.</b> Ради одного такого скина брать пасс не нужно.</li>
        <li><b>Если у скина пометка «Brawl Pass», нужен пасс.</b> За гемы его напрямую не купить, всё решают уровень и время.</li>
        <li><b>Пустые колонки заполняете сами.</b> На каком уровне открывается скин и сколько длится сезон, официальный источник не подтверждает.</li>
      </ul>
      <p>Напишите для себя одну строку: «Скин: ___; цена в гемах: ___ или Brawl Pass; уровень скина: ___; мой уровень: ___; до конца сезона: ___ дн.». Когда строка заполнена, сразу ясно, какой путь нужен.</p>
      <h2 id="skin-brawl-pass-mukofoti-bolsa">Скин — награда Brawl Pass: что проверить в окне пасса?</h2>
      <p>Если коротко отвечать на вопрос «бравл пасс даёт скин?»: пасс даёт только скины из своей линейки наград и только после того, как вы дошли до нужного уровня. Перед покупкой пасса проверьте следующее.</p>
      <Steps>
        <Step title={"Откройте окно пасса"}>найдите в линейке наград скин с точно таким же названием. Похожих названий много: Starr Patrol Spike, Starr Scout Spike и Starr Guardian Spike — это три разных скина.</Step>
        <Step title={"Сверьте цветовой вариант"}>в апрельском анонсе Starr Scout Spike отмечен как «Chroma #1», а Starr Guardian Spike — как «Chroma #2». Определите, какой цвет вам нравится.</Step>
        <Step title={"Посмотрите, какой пасс нужен"}>выясните, на какой стороне пасса награда: на бесплатной или на платной. Различия Brawl Pass, Pass Plus и Pro Pass в этой статье не подтверждены, поэтому смотрите пометку в строке скина в игре.</Step>
        <Step title={"Запишите номер уровня"}>на каком уровне открывается скин и на каком уровне вы сейчас.</Step>
        <Step title={"Сравните со временем"}>сколько осталось до конца сезона, проверьте в игре и в официальных анонсах. Оцените, успеете ли дойти до нужного уровня.</Step>
      </Steps>
      <p>Условный пример: скин на 60-м уровне, вы на 25-м, до конца сезона 10 дней. Нужно открыть 35 уровней, то есть в среднем 3,5 в день. Вспомните, сколько уровней в день вы открывали в последнее время. Если меньше, то даже с купленным пассом скин можно не получить.</p>
      <p>Подтверждения, что скин из пасса позже появляется в магазине за гемы, в официальных источниках нет. Не стройте план вида «сейчас обойдусь без пасса, потом куплю в магазине».</p>
      <h2 id="bling-bilan-skin-olsa-boladimi">Можно ли купить скин за Bling?</h2>
      <p>Прежде чем тратить гемы, учтите Bling. В <a href={"https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/"} target="_blank" rel="noopener noreferrer">анонсе Supercell об изменениях Bling, магазина и косметики</a> сказано:</p>
      <ul>
        <li>Bling больше нельзя тратить в каталоге, теперь для этого есть новый раздел магазина.</li>
        <li>В наборах за Bling могут быть и мифические, и легендарные скины.</li>
        <li>На бесплатную сторону Brawl Pass добавили больше Bling, так что копить его можно и без платного пасса.</li>
      </ul>
      <p>На практике откройте баланс Bling и раздел Bling в магазине. Если нужный скин там есть, гемы останутся при вас. Как часто обновляются предложения в этом разделе и какие там бывают скидки, в этой статье не подтверждено. Поэтому не ждите, что скин там обязательно появится.</p>
      <h2 id="brawl-stars-gemsni-somda-qanday">Как купить гемы Brawl Stars в сумах?</h2>
      <p>Когда недостающая сумма известна, гемы можно купить в сумах в Mini App <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a>. Раздел Brawl Stars находится в списке игр Mini App. Список пакетов и цены в сумах показаны в боте.</p>
      <p>От других игр Brawl Stars отличается тем, что получатель определяется не по Player Tag, а по email, привязанному к Supercell ID.</p>
      <Steps>
        <Step title={"Выберите пакет"}>по недостающей сумме. Условный пример: не хватает 96 гемов, а в списке, допустим, есть пакеты на 80 и 170 гемов. 80 не хватит, 170 хватит, и 74 гема останутся сверху. Выгоднее ли два маленьких пакета, чем один крупный, сравните в боте по итоговой сумме в сумах.</Step>
        <Step title={"Введите email"}>тот, что привязан к вашему Supercell ID, а не Player Tag. Email подтверждается до оплаты.</Step>
        <Step title={"Оплатите"}>способ выбирается в окне оплаты Mini App (см. таблицу ниже).</Step>
        <Step title={"Введите код"}>после оплаты Supercell присылает на этот email одноразовый код, обычно за 1–5 минут. Если его нет, загляните в папку «Спам». Код вводится в окне заказа, а не в поле промокода внизу. На ввод даётся 3 попытки. Если Supercell запросит новый код, окно ввода появится снова. Если страница закрылась, нажмите кнопку «🔑 Kodni kiritish» («Ввести код») в сообщении бота.</Step>
        <Step title={"Дождитесь гемов"}>после того как код принят, гемы обычно поступают на аккаунт за 5–30 минут. Когда всё готово, бот присылает сообщение.</Step>
      </Steps>
      <CompareTable
        headers={["Способ оплаты", "Как работает", "Комиссия способа"]}
        rows={[
          ["«QR code bilan to‘lash» (оплата по QR-коду)", "QR сохраняется и открывается через QR-сканер банковского приложения → «Галерея»; только UzCard/HUMO; оплачивается ровно указанная сумма", "Нет"],
          ["Click SuperApp, Payme, Uzum Bank, Paynet (приложение или терминал)", "Через выбранное приложение или терминал", "Отдельной строкой в окне подтверждения"],
          ["«Balansdan to‘lash» (оплата с баланса)", "С баланса бота", "Нет"],
        ]}
      />
      <p>При оплате по QR не переводите другую сумму: автоматически она не найдётся. Если срок QR истёк, оплатить по нему уже нельзя — открывается новый заказ. Возможность оплаты Telegram Stars не подтверждена.</p>
      <p>Если Brawl Pass, Pass Plus или Pro Pass есть в списке Mini App, они будут видны там. Если их в списке нет, официальный путь — покупка внутри игры. Если Mini App пишет «Hozircha mavjud emas» («Пока недоступно»), не платите: поставщик временно приостановил раздел. StarsPaymee — независимый сервис и не является партнёром Supercell.</p>
      <p>Если недостающая сумма уже посчитана: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты гемов Brawl Stars</a>.</p>
      <h2 id="supercell-kodi-nega-soraladi-va">Зачем нужен код Supercell и кому его нельзя давать?</h2>
      <p>Во многих играх достаточно ID игрока. В Brawl Stars Mini App StarsPaymee просит email Supercell ID и одноразовый код, который присылает Supercell. Пароль не запрашивается.</p>
      <p>Код подтверждает вход в Supercell ID. Поэтому его вводят только в окне Mini App того заказа, который вы сами открыли и оплатили. По этому Supercell ID сервис и выполняет покупку.</p>
      <Notice label={"Важно"}>Mini App сам предупреждает: «Kodni hech kimga bermang — faqat shu yerda kiriting» («Никому не давайте код — вводите только здесь»). Любой, кто просит код в чате, в личных сообщениях, на другом сайте или обещая «бесплатные гемы», — мошенник.</Notice>
      <p>Если гемы просит ребёнок, вместе проверьте, чей это email и на какую почту придёт код. Общие советы родителям о платёжных просьбах детей — в <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">этом руководстве</Link>.</p>
      <p>Если код не пришёл или после его принятия прошло больше 30 минут, а гемов нет, напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> с номером заказа. До ответа повторно не платите.</p>
      <h2 id="skin-uchun-pul-sarflashda-qanday">Какие ошибки чаще всего совершают, покупая скин?</h2>
      <ul>
        <li><b>Прикидывают цену по редкости.</b> Один мифический скин может стоить 149 гемов, другой — 199.</li>
        <li><b>Пытаются купить за гемы скин с пометкой «Brawl Pass».</b> Это награда пасса, напрямую он не продаётся.</li>
        <li><b>Путают цветовые варианты.</b> У Chroma #1 и Chroma #2 разные названия, нужный цвет определите заранее.</li>
        <li><b>Путают сезоны.</b> В одном обновлении может быть два сезона, и скин может оказаться в пассе другого сезона.</li>
        <li><b>Берут пасс в конце сезона.</b> Если не успеть до нужного уровня, скина не будет.</li>
        <li><b>Ищут Bling в каталоге.</b> Теперь он тратится в отдельном разделе магазина.</li>
        <li><b>Вписывают Player Tag вместо email или вводят код в поле промокода.</b> В обоих случаях заказ не двигается.</li>
      </ul>
      <p>Выбор между пассом и валютой бывает и в других играх: <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Weekly Pass или алмазы в Mobile Legends</Link>, <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">расчёт UC на Royale Pass в PUBG</Link>. Общий порядок пополнения игровых аккаунтов описан в <Link href="/blog/oyin-hisobini-toldirish">отдельном руководстве</Link>.</p>
      <p>Если вы знаете цену скина в гемах и уже посчитали, сколько не хватает, в Mini App @StarsPaymee_bot можно <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">посмотреть пакеты гемов Brawl Stars</a>. Оплата — в сумах.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/", label: "Release Notes April 2026 × Brawl Stars" },
          { href: "https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/", label: "Changes to Bling, Shop, and Cosmetics! × Brawl Stars" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Мне понравился конкретный скин. Брать гемы или он выпадет и с пассом?", answer: "Сначала выясните, продаётся ли скин за гемы или это награда пасса. Если есть цена в гемах, докупите недостающие гемы. Если это награда, её открывают только в пассе того сезона, дойдя до нужного уровня." },
  { question: "С Brawl Pass можно выбрать любой скин?", answer: "Нет. В анонсах Supercell скины пасса перечислены поимённо. Если нужного скина среди наград нет, пасс его не даст." },
  { question: "Скин из пасса потом появится в магазине за гемы?", answer: "Подтверждения этому в официальных источниках нет. Если хотите скин из пасса, планируйте открыть его в течение сезона." },
  { question: "Мифический скин всегда дороже эпического?", answer: "Не обязательно. В апрельском анонсе Supercell за 2026 год мифический Starr Patrol Juju и эпический Starr Patrol Bea стоят одинаково — 149 гемов (проверено: 2026-12-12)." },
  { question: "Где узнать точную цену скина?", answer: "В самой игре. Цена из анонса обновления могла с тех пор измениться, поэтому перед покупкой гемов ещё раз посмотрите цену в игре." },
  { question: "Что значат Chroma #1 и Chroma #2?", answer: "Это цветовые варианты скина, и у каждого своё название. Например, в апрельском анонсе Starr Scout Spike — Chroma #1, а Starr Guardian Spike — Chroma #2." },
  { question: "Для покупки гемов нужен Player Tag или email?", answer: "В Mini App StarsPaymee нужен email, привязанный к Supercell ID, а не Player Tag. Email подтверждается до оплаты, пароль не запрашивается." },
  { question: "Что делать, если код от Supercell не приходит?", answer: "Обычно код приходит за 1–5 минут, так что немного подождите и проверьте папку «Спам». Если его так и нет, напишите в @StarsPaymeeSupport с номером заказа." },
  { question: "Через сколько придут гемы после ввода кода?", answer: "Обычно через 5–30 минут. Когда гемы поступят на аккаунт, бот пришлёт сообщение." },
  { question: "Можно ли купить Brawl Pass в боте StarsPaymee?", answer: "Если пасс есть в списке Mini App, его можно взять там. Если нет, официальный путь — покупка внутри игры." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Whether you need Gems or a pass depends on where the skin comes from. If it sells for Gems, take your balance away from its price. For example, the skin costs 149 Gems and you have 53, so you need 96 more. If it’s a Brawl Pass reward, you can’t buy it with Gems. You need the pass and the right tier. If it shows up in the Shop’s Bling section, check your Bling as well.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#skin-qayerdan-chiqadi-dokondanmi-yoki", label: "Where does the skin come from: the Shop or a season reward?" },
          { href: "#skin-gemsga-sotilsa-yana-qancha", label: "If the skin sells for Gems, how many more Gems do you need?" },
          { href: "#brawl-stars-gems-yoki-pass", label: "Brawl Stars Gems or Pass: side-by-side comparison" },
          { href: "#skin-brawl-pass-mukofoti-bolsa", label: "If the skin is a Brawl Pass reward, what should you check on the pass screen?" },
          { href: "#bling-bilan-skin-olsa-boladimi", label: "Can you get a skin with Bling?" },
          { href: "#brawl-stars-gemsni-somda-qanday", label: "How do you buy Brawl Stars Gems in soums?" },
          { href: "#supercell-kodi-nega-soraladi-va", label: "Why is a Supercell code required, and who should never get it?" },
          { href: "#skin-uchun-pul-sarflashda-qanday", label: "What are the most common mistakes when spending money on a skin?" },
        ]}
      />
      <h2 id="skin-qayerdan-chiqadi-dokondanmi-yoki">Where does the skin come from: the Shop or a season reward?</h2>
      <p>Look up the skin you want in two places: the skins Catalog and the season rewards (the pass screen). Where the skin is listed tells you which route to take.</p>
      <p>Supercell lists new skins in its update announcements. Each skin has either a Gems price or the label “Brawl Pass” next to it. The <a href={"https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/"} target="_blank" rel="noopener noreferrer">April 2026 update notes</a> (checked: 2026-12-12) have both kinds of entries:</p>
      <ul>
        <li><b>Starr Patrol Bea</b>, Epic: 149 Gems. You can buy this skin with Gems.</li>
        <li><b>Starr Patrol Spike</b>, Epic: “Brawl Pass”. This skin is a pass reward, and no Gems price is listed.</li>
      </ul>
      <p>Check two more things:</p>
      <ul>
        <li><b>The season.</b> One update can have two seasons. The April notes cover the Starr Patrol and Brawl Strikers seasons, and each has its own skins. Write down which season your skin belongs to as well as its name.</li>
        <li><b>The Catalog.</b> Supercell says the skins Catalog is always available. This article hasn’t confirmed how Gems prices appear there, though. Open the skin in the game and check the price or pass label yourself.</li>
      </ul>
      <p>The official Brawl Stars page is <a href={"https://supercell.com/brawlstars/en/"} target="_blank" rel="noopener noreferrer">supercell.com/brawlstars</a>. Supercell announces new skins on its Brawl Stars blog.</p>
      <Notice label={"Important"}>A price in an announcement may have changed since then. Check today’s price and the current offer in the game.</Notice>
      <h2 id="skin-gemsga-sotilsa-yana-qancha">If the skin sells for Gems, how many more Gems do you need?</h2>
      <p>The math is simple: subtract your balance from the skin’s price. You just need the right price.</p>
      <Steps>
        <Step title={"Open the skin"}>find it in the Shop or Catalog and note its name and color variant.</Step>
        <Step title={"Write down the Gems price"}>use the number shown in the game. Don’t guess the price from the rarity. In the April notes, Starr Patrol Juju (Mythic) and Starr Patrol Bea (Epic) both cost 149 Gems.</Step>
        <Step title={"Subtract your balance"}>the skin price minus your current Gems is the amount you’re short.</Step>
        <Step title={"Pick a pack"}>choose one pack, or a few packs, that adds up to at least the missing amount. Any leftover Gems stay in your balance.</Step>
        <Step title={"Check the deadline"}>if the skin is a limited-time offer, look up when it ends in the game and convert that to Tashkent time (UTC+5).</Step>
      </Steps>
      <p>Here’s a worked example with a balance of 53 Gems. Prices are from the April 2026 notes (checked: 2026-12-12), so check the current price in the game.</p>
      <CompareTable
        headers={["Skin (example)", "Rarity", "Price in the notes", "Balance", "Still needed"]}
        rows={[
          ["Starr Patrol Bea", "Epic", "149 Gems", "53", "96 Gems"],
          ["Starr Patrol Juju", "Mythic", "149 Gems", "53", "96 Gems"],
          ["Void Master Finx", "Mythic", "199 Gems", "53", "146 Gems"],
          ["Starr Patrol Amber", "Legendary", "299 Gems", "53", "246 Gems"],
        ]}
      />
      <p>The two Mythic skins cost different amounts: Juju is 149 and Finx is 199. That’s why you should check each skin’s price on its own. For Amber, 53 Gems isn’t even a fifth of the price, so you’d need a big pack or several packs.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="brawl-stars-gems-yoki-pass">Brawl Stars Gems or Pass: side-by-side comparison</h2>
      <p>Three things settle the choice: the direct purchase price, which pass and tier you need, and how much time is left. The table uses skins from the April notes as examples.</p>
      <CompareTable
        headers={["Skin (example)", "Where it comes from", "Direct purchase price", "Pass and tier needed", "Time left"]}
        rows={[
          ["Starr Patrol Bea (Epic)", "Gems price", "149 Gems", "No pass needed", "If it’s an offer, the end date is in the game"],
          ["Void Master Finx (Mythic)", "Gems price", "199 Gems", "No pass needed", "Check in the game"],
          ["Starr Patrol Spike (Epic)", "Brawl Pass reward", "Can’t buy it with Gems", "Brawl Pass, tier shown on the pass screen", "Until the season ends"],
          ["Starr Scout Spike (Epic)", "Brawl Pass, Chroma #1", "Can’t buy it with Gems", "Check on the pass screen", "Until the season ends"],
          ["Starr Guardian Spike (Epic)", "Brawl Pass, Chroma #2", "Can’t buy it with Gems", "Check on the pass screen", "Until the season ends"],
        ]}
      />
      <p>How to read it:</p>
      <ul>
        <li><b>A skin with a Gems price needs Gems.</b> You don’t have to buy a pass just for that skin.</li>
        <li><b>A skin labeled “Brawl Pass” needs the pass.</b> You can’t buy it with Gems, so your tier and the time left matter.</li>
        <li><b>You fill in the blank columns yourself.</b> Official sources don’t confirm which tier unlocks the skin or how long the season lasts.</li>
      </ul>
      <p>Fill in this line for yourself: “Skin: ___; Gems price: ___ or Brawl Pass; skin’s tier: ___; my tier: ___; days until the season ends: ___.” Once it’s complete, you’ll know which route to take.</p>
      <h2 id="skin-brawl-pass-mukofoti-bolsa">If the skin is a Brawl Pass reward, what should you check on the pass screen?</h2>
      <p>Does the Brawl Pass give skins? Yes, but only the skins in its own reward track, and only once you reach the right tier. Before you buy the pass, check the following.</p>
      <Steps>
        <Step title={"Open the pass screen"}>find the skin with that exact name in the reward track. Many skins have similar names. Starr Patrol Spike, Starr Scout Spike and Starr Guardian Spike are three different skins.</Step>
        <Step title={"Compare the color variants"}>in the April notes, Starr Scout Spike is labeled “Chroma #1” and Starr Guardian Spike “Chroma #2”. Work out which color you actually want.</Step>
        <Step title={"See which pass you need"}>find out whether the reward is on the free side or the paid side. This article hasn’t confirmed the differences between Brawl Pass, Pass Plus and Pro Pass, so check the label on the skin’s row in the game.</Step>
        <Step title={"Write down the tier numbers"}>note which tier unlocks the skin and which tier you’re on now.</Step>
        <Step title={"Compare against the time left"}>check how long the season has left in the game and in official announcements. Then decide honestly whether you can reach the tier in time.</Step>
      </Steps>
      <p>Hypothetical example: the skin is at tier 60, you’re at tier 25, and the season ends in 10 days. That’s 35 tiers to go, or 3.5 a day on average. Think about how many tiers a day you’ve been clearing lately. If it’s fewer than that, the skin may not unlock even if you buy the pass.</p>
      <p>Official sources don’t say whether pass skins are later sold for Gems in the Shop. Don’t plan on skipping the pass now and buying the skin later.</p>
      <h2 id="bling-bilan-skin-olsa-boladimi">Can you get a skin with Bling?</h2>
      <p>Check your Bling before you spend Gems. In its <a href={"https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/"} target="_blank" rel="noopener noreferrer">announcement about changes to Bling, the Shop and cosmetics</a>, Supercell said:</p>
      <ul>
        <li>Bling can no longer be used in the Catalog. You now spend it in a new section of the Shop.</li>
        <li>Bling bundles can also contain Mythic and Legendary skins.</li>
        <li>More Bling has been added to the free side of the Brawl Pass, so you earn Bling even without a paid pass.</li>
      </ul>
      <p>In practice, check your Bling balance and the Bling section of the Shop. If the skin you want is there, you keep your Gems. This article hasn’t confirmed how often that section refreshes or what discounts it offers, so don’t wait and assume your skin will turn up there.</p>
      <h2 id="brawl-stars-gemsni-somda-qanday">How do you buy Brawl Stars Gems in soums?</h2>
      <p>Once you know how many Gems you’re short, you can buy them in soums in the <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">@StarsPaymee_bot</a> Mini App. The Brawl Stars section is in the Mini App’s list of games. The bot shows the packs and their prices in soums.</p>
      <p>Brawl Stars works differently from other games. The order goes to the email linked to your Supercell ID, not to your Player Tag.</p>
      <Steps>
        <Step title={"Pick a pack"}>base it on how many Gems you’re short. Hypothetical example: you need 96 Gems and the list has 80-Gem and 170-Gem packs. 80 isn’t enough. 170 covers it and leaves you 74 Gems. Compare the total in soums in the bot to see whether two small packs cost less than one big one.</Step>
        <Step title={"Enter your email"}>type the email linked to your Supercell ID, not your Player Tag. The email is confirmed before you pay.</Step>
        <Step title={"Pay"}>choose a payment method in the Mini App’s payment screen (see the table below).</Step>
        <Step title={"Enter the code"}>after you pay, Supercell sends a one-time code to that email, usually within 1–5 minutes. If it doesn’t arrive, check your Spam folder. Type the code into the order window, not the promo code field at the bottom. You get 3 attempts. If Supercell asks for a new code, the entry window opens again. If the page closes, tap the “🔑 Kodni kiritish” (Enter code) button in the bot’s message.</Step>
        <Step title={"Wait for the Gems"}>once the code is accepted, the Gems usually reach your account within 5–30 minutes. The bot messages you when they’re delivered.</Step>
      </Steps>
      <CompareTable
        headers={["Payment method", "How it works", "Method fee"]}
        rows={[
          ["“QR code bilan to‘lash” (Pay with QR code)", "Save the QR and open it with your banking app’s QR scanner → “Gallery”; UzCard/HUMO only; pay the exact amount shown", "None"],
          ["Click SuperApp, Payme, Uzum Bank, Paynet (app or terminal)", "Through the app or terminal you choose", "Listed as a separate line on the confirmation screen"],
          ["“Balansdan to‘lash” (Pay from balance)", "From your bot balance", "None"],
        ]}
      />
      <p>If you pay by QR, don’t send a different amount, because it won’t be matched automatically. Once a QR code expires, you can’t pay with it. You’ll need to place a new order. Paying with Telegram Stars isn’t confirmed.</p>
      <p>If Brawl Pass, Pass Plus or Pro Pass are in the Mini App’s list, you’ll see them there. If not, the official way to buy them is in the game. If the Mini App says “Hozircha mavjud emas” (Not available yet), don’t pay. It means the supplier has paused the section for now. StarsPaymee is an independent service and isn’t a Supercell partner.</p>
      <p>If you’ve already worked out how many you need: <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">see Brawl Stars Gems packs</a>.</p>
      <h2 id="supercell-kodi-nega-soraladi-va">Why is a Supercell code required, and who should never get it?</h2>
      <p>Many games only need a player ID. For Brawl Stars, though, the StarsPaymee Mini App asks for your Supercell ID email and the one-time code Supercell sends you. It never asks for a password.</p>
      <p>The code confirms a login to your Supercell ID. Enter it only in the Mini App window of an order you opened and paid for yourself. The service then makes the purchase on that Supercell ID.</p>
      <Notice label={"Important"}>The Mini App warns you itself: “Kodni hech kimga bermang — faqat shu yerda kiriting” (“Don’t give the code to anyone. Enter it only here.”). If anyone asks for the code in a chat, a direct message or on another site, or promises “free Gems”, they’re a scammer.</Notice>
      <p>If your child asks for Gems, check together whose email it is and which inbox the code goes to. Parents can find general advice on kids’ payment requests in <Link href="/blog/farzandingiz-stars-sorasa-ota-onalar">this guide</Link>.</p>
      <p>If the code never arrives, or it’s been more than 30 minutes since the code was accepted and the Gems still haven’t arrived, message <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> with your order number. Don’t pay again in the meantime.</p>
      <h2 id="skin-uchun-pul-sarflashda-qanday">What are the most common mistakes when spending money on a skin?</h2>
      <ul>
        <li><b>Guessing the price from the rarity.</b> One Mythic skin can cost 149 Gems and another 199.</li>
        <li><b>Trying to buy a “Brawl Pass” skin with Gems.</b> It’s a pass reward and isn’t sold directly.</li>
        <li><b>Mixing up color variants.</b> Chroma #1 and Chroma #2 have their own names, so decide which color you want first.</li>
        <li><b>Confusing seasons.</b> One update can have two seasons, and the skin may be in the other season’s pass.</li>
        <li><b>Buying the pass at the end of the season.</b> If you can’t reach the tier in time, the pass won’t give you the skin.</li>
        <li><b>Looking for Bling in the Catalog.</b> You now spend it in a separate section of the Shop.</li>
        <li><b>Entering your Player Tag instead of your email, or typing the code into the promo code field.</b> Either way, the order won’t go through.</li>
      </ul>
      <p>Other games have the same pass-or-currency choice: <Link href="/blog/mlbb-weekly-pass-yoki-olmos-paketi">Weekly Pass or diamonds in Mobile Legends</Link> and <Link href="/blog/pubg-royale-pass-uchun-qancha-uc-kerak">how much UC you need for the Royale Pass in PUBG</Link>. A <Link href="/blog/oyin-hisobini-toldirish">separate guide</Link> covers topping up game accounts in general.</p>
      <p>If you know the skin’s Gems price and how many you’re short, you can <a href={"https://t.me/StarsPaymee_bot"} target="_blank" rel="noopener noreferrer">see Brawl Stars Gems packs</a> in the @StarsPaymee_bot Mini App and pay in soums.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://supercell.com/en/games/brawlstars/blog/release-notes/release-notes-april-2026/", label: "Release Notes April 2026 × Brawl Stars" },
          { href: "https://supercell.com/en/games/brawlstars/blog/news/changes-to-bling-shop-and-cosmetics/", label: "Changes to Bling, Shop, and Cosmetics! × Brawl Stars" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "I like one specific skin. Should I buy Gems, or will the pass give me that skin too?", answer: "First check whether the skin sells for Gems or is a pass reward. If it has a Gems price, buy the Gems you’re short. If it’s a pass reward, you only get it through that season’s pass by reaching the tier that unlocks it." },
  { question: "If I buy the Brawl Pass, can I choose any skin I want?", answer: "No. Supercell’s announcements name each pass skin. If the skin you want isn’t one of the pass rewards, the pass won’t give it to you." },
  { question: "Will a pass skin be sold for Gems in the Shop later?", answer: "Official sources don’t confirm this. If you want a pass skin, plan to unlock it during the season." },
  { question: "Is a Mythic skin always more expensive than an Epic one?", answer: "No. In Supercell’s April 2026 notes, the Mythic Starr Patrol Juju and the Epic Starr Patrol Bea both cost 149 Gems (checked: 2026-12-12)." },
  { question: "Where can I find the exact price of a skin?", answer: "In the game. Prices in update announcements can change later, so check the price in the game again before you buy Gems." },
  { question: "What do Chroma #1 and Chroma #2 mean?", answer: "They’re color variants of a skin, and each one has its own name. In the April notes, for example, Starr Scout Spike is Chroma #1 and Starr Guardian Spike is Chroma #2." },
  { question: "Do I need my Player Tag or my email to buy Gems?", answer: "In the StarsPaymee Mini App you need the email linked to your Supercell ID, not your Player Tag. The email is confirmed before you pay, and you’re never asked for a password." },
  { question: "What if the Supercell code doesn’t arrive?", answer: "It usually takes 1–5 minutes, so give it a moment and check your Spam folder. If it still doesn’t arrive, message @StarsPaymeeSupport with your order number." },
  { question: "How long after I enter the code do the Gems arrive?", answer: "Usually within 5–30 minutes. The bot sends you a message once the Gems reach your account." },
  { question: "Can I buy the Brawl Pass in the StarsPaymee bot?", answer: "If the pass is in the Mini App’s list, you can buy it there. If it isn’t, the official way is to buy it in the game." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  keywords: ["bs gem yoki pass","brawl stars skin olish","bravl pass skin beradimi","brawl stars gems sotib olish","brawl stars gems so‘mda","brawl pass skin","brawl stars skin narxi gem","скин бравл старс за гемы или пасс","бравл пасс скин","купить гемы бравл старс Узбекистан","гемы бравл старс в сумах"],
  howToSteps: [
    { name: "Skinni oching", text: "do‘kon yoki katalogda istagan skiningizni toping, nomi va rang variantini yozib oling." },
    { name: "Gems narxini yozing", text: "o‘yinda ko‘rsatilgan raqamni oling. Narxni noyoblikka qarab taxmin qilmang: aprel e’lonida Mythic darajali Starr Patrol Juju ham, Epic darajali Starr Patrol Bea ham 149 Gems turadi." },
    { name: "Balansni ayiring", text: "skin narxidan hozirgi Gems balansini ayirsangiz, yetishmagan miqdor chiqadi." },
    { name: "Paketni tanlang", text: "yetishmagan miqdordan kam bo‘lmagan paketni yoki paketlar yig‘indisini oling. Ortib qolgan Gems balansda qoladi." },
    { name: "Muddatni tekshiring", text: "skin vaqtincha taklifda bo‘lsa, tugash vaqtini o‘yinda ko‘ring va Toshkent vaqtiga (UTC+5) o‘girib yozib qo‘ying." },
  ],
  locales: {
    uz: {
      title: "Brawl Stars Gems yoki Pass: aniq skin uchun qaysi birini olish kerak?",
      excerpt: "Gems narxi ko‘rsatilgan skinni Gems bilan olasiz, Brawl Pass mukofoti bo‘lgan skin esa faqat pass va kerakli bosqich bilan ochiladi. Ichida hisob, solishtirish jadvali va Gems’ni so‘mda olish tartibi bor.",
      metaTitle: "Brawl Stars Gems yoki Pass",
      metaDescription: "Gems narxi ko‘rsatilgan skinni Gems bilan olasiz, Brawl Pass mukofoti bo‘lgan skin esa faqat pass va kerakli bosqich bilan ochiladi.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "Гемы или Brawl Pass в Brawl Stars: что брать ради конкретного скина?",
      excerpt: "Скин с ценой в гемах покупается за гемы, а награду Brawl Pass открывают только пасс и нужный уровень. Внутри: расчёт, таблица сравнения и порядок покупки гемов в сумах.",
      metaTitle: "Гемы или Brawl Pass в Brawl Stars",
      metaDescription: "Скин с ценой в гемах покупается за гемы, а награду Brawl Pass открывают только пасс и нужный уровень.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Brawl Stars Gems or Brawl Pass: Which Should You Buy for a Specific Skin?",
      excerpt: "If a skin has a Gems price, buy it with Gems. If it’s a Brawl Pass reward, you only get it with the pass by reaching the right tier. This guide covers the math, a comparison table and how to buy Gems in soums.",
      metaTitle: "Brawl Stars Gems or Brawl Pass",
      metaDescription: "If a skin has a Gems price, buy it with Gems. If it’s a Brawl Pass reward, you only get it with the pass by reaching the right tier.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
