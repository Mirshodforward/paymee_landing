import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "begona-bot-nomimga-otkazildi-ban-xavfi";

/**
 * Nomimga begona bot o‘tkazildi: akkauntim bloklanadimi, nima qilaman?
 *
 * Avtoblogyoz yasagan maqola (2026-12-02): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Telegram foydalanuvchisi «nomimga notanish bot o‘tkazildi, akkauntim bloklanadimi?» deb qidiradi. U BotFather bildirishnomasini qanday tekshirishni, takliflarni qanday cheklashni va akkauntni muzlashdan qanday saqlashni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-02):
 *   https://core.telegram.org/bots/features
 *   https://core.telegram.org/bots/api-changelog
 *   https://telegram.org/faq
 *   https://core.telegram.org/api/privacy
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>Telegram’da bot egaligini boshqa foydalanuvchiga o‘tkazish mumkin, shuning uchun nomingizda notanish bot paydo bo‘lishi nazariy jihatdan mumkin. Lekin botdagi qoidabuzarlik uchun yangi egasining shaxsiy akkaunti muzlatilishi rasmiy manbalarda yozilmagan. Asosiy himoya choralari: @BotFather’dagi botlar ro‘yxatini tekshirish, notanish botlarning takliflariga javob bermaslik va ikki bosqichli tasdiqni yoqish.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#botni-boshqa-odamning-nomiga-otkazish", label: "Botni boshqa odamning nomiga o‘tkazish rostdan ham mumkinmi?" },
          { href: "#xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari", label: "Xabardagi qaysi gaplar tasdiqlangan, qaysilari yo‘q?" },
          { href: "#bot-bilan-shaxsiy-chatga-taklif", label: "Bot bilan shaxsiy chatga taklif qilish funksiyasi nima?" },
          { href: "#nomingizda-qaysi-botlar-borligini-qanday", label: "Nomingizda qaysi botlar borligini qanday tekshirasiz?" },
          { href: "#nomingizda-notanish-bot-chiqsa-nima", label: "Nomingizda notanish bot chiqsa, nima qilasiz?" },
          { href: "#notanish-takliflarni-qanday-cheklaysiz", label: "Notanish takliflarni qanday cheklaysiz?" },
          { href: "#akkaunt-muzlatilsa-yoki-cheklansa-nima", label: "Akkaunt muzlatilsa yoki cheklansa nima qilasiz?" },
          { href: "#akkauntni-bunday-sxemalardan-oldindan-qanday", label: "Akkauntni bunday sxemalardan oldindan qanday himoyalaysiz?" },
          { href: "#bot-egasi-bolsangiz-botni-otkazishdan", label: "Bot egasi bo‘lsangiz, botni o‘tkazishdan oldin nimani bilish kerak?" },
        ]}
      />
      <h2 id="botni-boshqa-odamning-nomiga-otkazish">Botni boshqa odamning nomiga o‘tkazish rostdan ham mumkinmi?</h2>
      <p>Telegram kanallarida tarqalgan bir xabarda shunday sxema tasvirlangan: firibgarlar taqiqlangan kontentli bot yaratadi, uni boshqa odamning nomiga o‘tkazadi, keyin botga o‘zlari shikoyat qiladi. Xabar muallifi buning oqibatida yangi «ega»ning akkaunti muzlatilishi mumkin, deb hisoblaydi.</p>
      <p>Sxemaning birinchi qismi, ya’ni egalikni o‘tkazish, Telegram’da haqiqatan bor funksiya. <a href={"https://core.telegram.org/bots/features"} target="_blank" rel="noopener noreferrer">Bot Features sahifasida</a> shunday yozilgan:</p>
      <ul>
        <li>bot egasi botga egalikni boshqa foydalanuvchiga o‘tkaza oladi;</li>
        <li>bu @BotFather’da bajariladi: /mybots buyrug‘i yuboriladi, bot tanlanadi, so‘ng transfer ownership bosiladi;</li>
        <li>botni faqat u bilan kamida bir marta muloqot qilgan foydalanuvchiga o‘tkazish mumkin;</li>
        <li>o‘tkazilgandan keyin bot ustidan to‘liq nazorat yangi egaga o‘tadi: u bot xabarlarini ko‘ra oladi, hatto botni o‘chira oladi;</li>
        <li>o‘tkazish doimiy, uni ortga qaytarib bo‘lmaydi.</li>
      </ul>
      <p>Uchinchi band siz uchun eng muhimi. Bot sizga o‘tishi uchun avval siz u bilan muloqot qilgan bo‘lishingiz kerak. Notanish botlarga yozmaslik shuning uchun ham himoya hisoblanadi.</p>
      <p>Oxirgi bandga ham e’tibor bering. Ro‘yxatingizda begona bot chiqsa, oldingi ega uni rasmiy yo‘l bilan qaytarib ololmaydi. Bot endi sizniki: uni boshqarish ham, o‘chirish ham sizning qo‘lingizda.</p>
      <h2 id="xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari">Xabardagi qaysi gaplar tasdiqlangan, qaysilari yo‘q?</h2>
      <p>Tarqalgan xabarni rasmiy hujjatlar bilan solishtirdik:</p>
      <CompareTable
        headers={["Da’vo", "Rasmiy manbada", "Nima qilish kerak"]}
        rows={[
          ["Botni boshqa odamga o‘tkazish mumkin", "Tasdiqlangan: Bot Features sahifasi", "@BotFather’da /mybots ro‘yxatini tekshiring"],
          ["Bot egasi odamlarni bot bilan shaxsiy chatga taklif qila oladi", "Tasdiqlangan: Bot API changelog", "Notanish taklifga javob bermang"],
          ["Shikoyatlar sabab cheklangan akkaunt muzlatiladi", "Umumiy qoida sifatida tasdiqlangan: Telegram FAQ", "Muzlatilsa, ilovaning o‘zidan apellyatsiya bering"],
          ["Bot shikoyati uchun egasining shaxsiy akkaunti muzlatiladi", "Rasmiy manbada topilmadi", "Ehtiyot choralarini baribir ko‘ring"],
          ["Sxema allaqachon yopilgan", "Rasmiy xabar topilmadi", "Tekshiruvni o‘tkazib yubormang"],
          ["Xabardagi sanalar va tafsilotlar", "Tasdiqlanmagan", "Ularga tayanib qaror qilmang"],
        ]}
      />
      <p>Xavotirga aniq dalil yo‘q, lekin tekshiruv bir-ikki daqiqa oladi. Uni bajarib qo‘yish taxmin qilib o‘tirishdan osonroq.</p>
      <InlineCta text={"Telegram Stars, Premium yoki sovg‘ani so‘mda oling — faqat @username kerak, buyurtma bir necha soniyada yetadi."} />
      <h2 id="bot-bilan-shaxsiy-chatga-taklif">Bot bilan shaxsiy chatga taklif qilish funksiyasi nima?</h2>
      <p><a href={"https://core.telegram.org/bots/api-changelog"} target="_blank" rel="noopener noreferrer">Bot API changelog</a>’ga ko‘ra, so‘nggi yangilanishlardan birida bot egalariga yangi imkoniyat berildi. Endi ular havolani bosib, bir martada 10 tagacha foydalanuvchini bot bilan shaxsiy chatga taklif qila oladi. Shu yangilanishda bot egasi taklif qilgan foydalanuvchilar haqidagi xizmat xabarlari ham qo‘shilgan.</p>
      <p>Oddiy qilib aytganda, bot egasi sizni o‘z boti bilan suhbatga chaqira oladi, taklif esa xizmat xabari ko‘rinishida iz qoldiradi. Tarqalgan xabar sxemani shu funksiyaga bog‘laydi. Rasmiy manbada esa bunday bog‘liqlik haqida gap yo‘q.</p>
      <p>Amaliy qoidalar:</p>
      <ul>
        <li>notanish botdan kelgan taklifga darhol javob bermang;</li>
        <li>bunday chatdagi tugma va havolalarni bosmang;</li>
        <li>bot nomi tanish xizmatnikiga o‘xshasa ham, @username’ini harfma-harf tekshiring;</li>
        <li>siz boshlamagan bot suhbati paydo bo‘lsa, uni keyingi bo‘limdagi tartibda tekshiring.</li>
      </ul>
      <p>Yana bir holatga e’tibor bering. Notanish odam «sizga bot sovg‘a qilaman, avval /start bosing» yoki «botni sizga o‘tkazishim uchun unga yozing» deb so‘rasa, rad eting. Bot faqat u bilan muloqot qilgan odamga o‘tkazilgani uchun bunday iltimos o‘tkazishga shart yaratadi.</p>
      <h2 id="nomingizda-qaysi-botlar-borligini-qanday">Nomingizda qaysi botlar borligini qanday tekshirasiz?</h2>
      <Steps>
        <Step title={"@BotFather’ni oching"}>qidiruvda @username aynan @BotFather ekanini harfma-harf tekshiring. Nomi o‘xshash soxta botlar ham uchraydi.</Step>
        <Step title={"/mybots buyrug‘ini yuboring"}>javobda sizga tegishli botlar ro‘yxati chiqadi.</Step>
        <Step title={"Ro‘yxatni solishtiring"}>o‘zingiz yaratmagan yoki tanimaydigan bot bor-yo‘qligini ko‘ring. Hech qachon bot yaratmagan va hech kimdan bot olmagan bo‘lsangiz, ro‘yxatda bot bo‘lmasligi kerak.</Step>
        <Step title={"@BotFather chatidagi eski xabarlarni o‘qing"}>@BotFather egalarga ayrim holatlarda bildirishnoma yuboradi, masalan bot g‘ayritabiiy past ko‘rsatkich qaytarganda. Egalik o‘tkazilganda alohida xabar kelishi esa rasman tasdiqlanmagan. Shuning uchun xabar kutib o‘tirmang, ro‘yxatni o‘zingiz tekshiring.</Step>
        <Step title={"Chatlar ro‘yxatini ko‘zdan kechiring"}>siz boshlamagan bot suhbati yoki taklif haqidagi xizmat xabari bo‘lsa, o‘sha botni alohida tekshiring.</Step>
      </Steps>
      <p>Bu tekshiruvni vaqti-vaqti bilan takrorlang, ayniqsa akkauntingizga shubhali xabarlar kela boshlasa. Bot yaratib, keyin unutib yuborgan dasturchilar uchun ham bu foydali: eski botlarni ko‘rib, kerakmaslarini o‘chirib qo‘yasiz.</p>
      <h2 id="nomingizda-notanish-bot-chiqsa-nima">Nomingizda notanish bot chiqsa, nima qilasiz?</h2>
      <Steps>
        <Step title={"Dalillarni saqlang"}>@BotFather’dagi ro‘yxatni, bot nomi va @username’ini skrinshot qilib oling. Apellyatsiya yoki murojaat yozganda kerak bo‘ladi.</Step>
        <Step title={"Botni o‘chiring"}>bot ustidan to‘liq nazorat endi sizda, demak uni o‘chirish huquqi ham bor. @BotFather’da /mybots orqali botni tanlang va boshqaruv menyusidan o‘chirish bandini qidiring. Bandlar nomi ilova versiyasiga qarab farq qilishi mumkin.</Step>
        <Step title={"Bot chatini bloklang va shikoyat qiling"}>ichidagi kontentni ochmang, havolalarni bosmang, fayllarni yuklab olmang.</Step>
        <Step title={"Bot asossiz bloklangan bo‘lsa, abuse@telegram.org manziliga yozing"}><a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a>’da bot, kanal yoki stikerlar to‘plami asossiz bloklangan holatlar uchun shu manzil ko‘rsatilgan. Botni o‘zingiz yaratmaganingizni yozing va skrinshotlarni ilova qiling.</Step>
        <Step title={"Kimdir o‘zini siz deb tanishtirayotgan bo‘lsa, @NoToScam’ga murojaat qiling"}>bu ham Telegram FAQ’dagi tavsiya.</Step>
      </Steps>
      <p>Botni o‘chirishdan oldin uning boshqa birovga «qaytarib berilishini» so‘ragan xabarlarga javob bermang. Begona odam sizga yozib, botni qaytarishni yoki biror havolani ochishni talab qilsa, bu ham firibgarlik belgisi bo‘lishi mumkin.</p>
      <Notice label={"Muhim"}>Bu qadamlar xavfni kamaytiradi, lekin muzlatishdan to‘liq himoya bermaydi: yakuniy qarorni Telegram qabul qiladi.</Notice>
      <h2 id="notanish-takliflarni-qanday-cheklaysiz">Notanish takliflarni qanday cheklaysiz?</h2>
      <p>Telegram’da kim sizga nima qila olishini maxfiylik qoidalari belgilaydi. <a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">Maxfiylik sozlamalari hujjatiga</a> ko‘ra, API’da chatlarga taklif qilish uchun alohida maxfiylik kaliti bor, botlarni taqiqlaydigan alohida qoida ham mavjud. Demak, takliflarni cheklash imkoniyati texnik jihatdan ko‘zda tutilgan.</p>
      <p>Ilovada buni taxminan shunday sozlaysiz:</p>
      <ul>
        <li>Sozlamalar ichidagi Maxfiylik bo‘limini oching;</li>
        <li>guruh va chatlarga taklif qilish bilan bog‘liq bandni toping;</li>
        <li>mavjud variantlar ichidan eng torini tanlang;</li>
        <li>istisnolar ro‘yxatiga faqat yaqinlaringiz va ishonchli hamkasblaringizni qo‘shing.</li>
      </ul>
      <p>Menyu nomi va variantlar platforma hamda ilova versiyasiga qarab farq qiladi. Tarqalgan xabarlardagi aniq menyu yo‘li bu maqolada tasdiqlanmagan. Bu sozlama bot egalarining yangi shaxsiy chat takliflariga ham ta’sir qilishi rasmiy manbada aytilmagan. Shuning uchun faqat sozlamaga tayanmang.</p>
      <p>Kundalik odatlar ham yordam beradi:</p>
      <ul>
        <li>notanish botlarga /start bosmang;</li>
        <li>«sovg‘a», «yutuq» yoki «akkauntni tasdiqlang» degan bot havolalarini ochmang (soxta sovg‘a havolasini qanday ajratish <Link href="/blog/telegram-gift-havolasini-tekshirish">bu maqolada</Link> yozilgan);</li>
        <li>sizni notanish guruhga qo‘shishsa, kim qo‘shganini ko‘ring va kerak bo‘lsa guruhdan chiqing.</li>
      </ul>
      <h2 id="akkaunt-muzlatilsa-yoki-cheklansa-nima">Akkaunt muzlatilsa yoki cheklansa nima qilasiz?</h2>
      <p>Telegram FAQ’da ikki xil holat bor. Birinchisi yengilroq: foydalanuvchilar akkauntdan kelgan keraksiz xabarlarga shikoyat qilsa, Telegram cheklov qo‘yadi. Shundan keyin akkaunt faqat raqamini kontaktga saqlagan odamlarga yoza oladi. Ikkinchisi og‘irroq: akkaunt boshqa foydalanuvchilarning shikoyatlari sabab cheklangan bo‘lsa, u muzlatiladi.</p>
      <p>Ikkala holatda ham shunday harakat qiling:</p>
      <Steps>
        <Step title={"Cheklov turini aniqlang"}>notanish odamlarga yoza olmayapsizmi yoki akkaunt muzlatilganmi, shuni bilib oling.</Step>
        <Step title={"Ilovaning o‘zidan apellyatsiya bering"}>FAQ’ga ko‘ra, cheklov ustidan to‘g‘ridan-to‘g‘ri ilovadan shikoyat qilish mumkin.</Step>
        <Step title={"Bot bo‘yicha alohida xat yuboring"}>gap bloklangan bot haqida bo‘lsa, abuse@telegram.org manziliga yozing.</Step>
        <Step title={"Pullik «tiklovchi»larga murojaat qilmang"}>akkauntni tez ochib berishni va’da qiladiganlar ko‘pincha kod yoki parol so‘raydi. Oqibatda akkauntdan butunlay ayrilib qolishingiz mumkin.</Step>
      </Steps>
      <p>Apellyatsiya matni qisqa bo‘lsin. Unda uchta narsani yozing: botni siz yaratmagansiz, u nomingizga sizning roziligingizsiz o‘tkazilgan, buni tasdiqlaydigan skrinshotlar bor. Botning @username’ini va uni qachon payqaganingizni ham ko‘rsating. Hissiyotga berilmang: fakt qancha aniq bo‘lsa, murojaatni ko‘rib chiqish shuncha oson bo‘ladi.</p>
      <p>Apellyatsiyani ko‘rib chiqish muddati va natijasi rasman e’lon qilinmagan. Aniq muddat va’da qilgan har qanday xabarga ehtiyot bo‘lib qarang.</p>
      <h2 id="akkauntni-bunday-sxemalardan-oldindan-qanday">Akkauntni bunday sxemalardan oldindan qanday himoyalaysiz?</h2>
      <ul>
        <li><b>Ikki bosqichli tasdiqni yoqing.</b> Uni sozlash va tiklash yo‘llari <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">akkauntni o‘g‘irlashdan himoya</Link> maqolasida batafsil yozilgan.</li>
        <li><b>Faol seanslarni muntazam ko‘rib chiqing.</b> Nomingizdan siz yozmagan xabarlar ketayotgan bo‘lsa, <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">bu yo‘riqnomadan</Link> foydalaning.</li>
        <li><b>SMS kod, parol va akkauntga kirishni hech kimga bermang.</b> «Akkauntingiz bloklanadi, tezda tasdiqlang» degan vahimali xabar ham firibgarlik usuli bo‘lishi mumkin. Haqiqiy cheklov haqidagi ma’lumotni ilovaning o‘zida ko‘rasiz, notanish odamning shaxsiy xabarida emas.</li>
        <li><b>Stars balansini o‘ylab saqlang.</b> Akkaunt yo‘qolsa yulduzlar bilan nima bo‘lishi <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">shu maqolada</Link> tushuntirilgan.</li>
        <li><b>Xarid paytida ham shu qoidaga amal qiling.</b> Stars yoki Premium’ni so‘mda olayotganda @StarsPaymee_bot faqat @username so‘raydi. Parol, SMS kod yoki akkauntga kirish so‘ralmaydi. Tafsilotlar <Link href="/stars">Stars</Link> va <Link href="/premium">Premium</Link> sahifalarida.</li>
      </ul>
      <h2 id="bot-egasi-bolsangiz-botni-otkazishdan">Bot egasi bo‘lsangiz, botni o‘tkazishdan oldin nimani bilish kerak?</h2>
      <p>Botingizni o‘zingiz boshqa odamga bermoqchi bo‘lsangiz, rasmiy hujjatdagi uchta qoidani yodda tuting:</p>
      <Notice label={"O‘tkazish qaytarilmaydi"}>Botni xato odamga bersangiz, uni rasmiy yo‘l bilan qaytarib ololmaysiz.</Notice>
      <Notice label={"Yangi ega hamma narsani oladi"}>U bot xabarlarini ko‘radi va botni o‘chira oladi, ya’ni foydalanuvchilaringiz bilan yozishmalar ham unga ochiladi.</Notice>
      <Notice label={"Oluvchi bot bilan muloqot qilgan bo‘lishi kerak"}>Bot faqat u bilan kamida bir marta muloqot qilgan foydalanuvchiga o‘tkaziladi, shuning uchun oluvchining @username’ini oldindan tekshiring.</Notice>
      <p>Botni sotayotgan yoki sotib olayotgan bo‘lsangiz, to‘lov va kelishuvni o‘tkazishdan oldin hal qiling. O‘tkazilgandan keyin bot ustidan nazorat to‘liq yangi egada bo‘ladi. Bot pullik xizmat ko‘rsatsa, bloklanish xavfi va to‘lov talablari haqida <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">bot bloklanishi va Stars qoidasi</Link> maqolasini o‘qib chiqing.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://core.telegram.org/bots/features", label: "Telegram Bot Features" },
          { href: "https://core.telegram.org/bots/api-changelog", label: "Bot API changelog" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (API)" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Men hech qachon yozmagan botni menga o‘tkazish mumkinmi?", answer: "Telegram hujjatiga ko‘ra, bot faqat u bilan kamida bir marta muloqot qilgan foydalanuvchiga o‘tkaziladi. Shuning uchun notanish botlarga umuman yozmaslik eng oddiy himoya." },
  { question: "Nomimdagi botlar ro‘yxatini qayerdan ko‘raman?", answer: "@BotFather chatiga /mybots buyrug‘ini yuboring, sizga tegishli botlar chiqadi. Tanimaydigan bot bo‘lsa, skrinshot oling va uni tekshiring." },
  { question: "Notanish botni o‘chirsam, akkauntimga ta’sir qiladimi?", answer: "Botni o‘chirishning shaxsiy akkauntga ta’siri haqida rasmiy hujjatda alohida gap yo‘q. Egasi siz bo‘lganingiz uchun o‘chirish huquqi ham sizda, faqat avval dalillarni saqlab qo‘ying." },
  { question: "Bot egasi meni shaxsiy chatga taklif qilsa, nima ko‘rinadi?", answer: "Bot API yangilanishida bunday takliflar uchun xizmat xabarlari qo‘shilgan, ularning ko‘rinishi ilovaga qarab farq qilishi mumkin. Taklif notanish botdan kelsa, javob bermang va tugmalarini bosmang." },
  { question: "Akkaunt muzlatilishi va oddiy spam cheklovi o‘rtasida qanday farq bor?", answer: "Spam cheklovida siz faqat raqamingizni kontaktga saqlagan odamlarga yoza olasiz. Muzlatish esa boshqa foydalanuvchilarning shikoyatlari sabab akkaunt cheklanganda qo‘llanadi, unga ilovaning o‘zidan apellyatsiya beriladi." },
  { question: "Muzlatilgan akkauntni qancha vaqtda ochishadi?", answer: "Telegram apellyatsiyani ko‘rib chiqish muddatini rasman e’lon qilmagan. Pul evaziga akkauntni tez ochib berishni va’da qiladiganlarga ishonmang." },
  { question: "Bu sxema yopilgan deyishyapti, endi tekshirish shartmi?", answer: "Sxema yopilgani rasman tasdiqlanmagan, bu faqat tarqalgan xabarlarda aytilgan. /mybots tekshiruvi bir-ikki daqiqa oladi, uni bajarib qo‘ygan ma’qul." },
  { question: "Botim asossiz bloklangan bo‘lsa, qayerga yozaman?", answer: "Telegram FAQ’ga ko‘ra, abuse@telegram.org manziliga. Xatda botning @username’ini va bloklashni nega asossiz deb hisoblashingizni ko‘rsating." },
  { question: "Stars yoki Premium olayotganda bot parol so‘rasa nima qilaman?", answer: "Xaridni to‘xtating, bu firibgarlik belgisi. @StarsPaymee_bot faqat @username so‘raydi, savollar bo‘lsa @StarsPaymeeSupport’ga yozing." },
  { question: "Kimdir mening nomimdan akkaunt ochib, odamlarni aldasa nima qilish kerak?", answer: "Telegram FAQ tavsiyasiga ko‘ra, @NoToScam’ga murojaat qiling. Soxta akkauntning skrinshotlarini saqlang va tanishlaringizni ogohlantiring." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>В Telegram права на бота можно передать другому пользователю, поэтому незнакомый бот в вашем списке теоретически может появиться. Но в официальных источниках не сказано, что за нарушения в боте замораживают личный аккаунт нового владельца. Как защититься: проверьте список ботов в @BotFather, не отвечайте на приглашения незнакомых ботов и включите двухэтапную аутентификацию.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#botni-boshqa-odamning-nomiga-otkazish", label: "Можно ли на самом деле переоформить бота на другого человека?" },
          { href: "#xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari", label: "Какие утверждения из сообщения подтверждены, а какие нет?" },
          { href: "#bot-bilan-shaxsiy-chatga-taklif", label: "Что такое приглашение в личный чат с ботом?" },
          { href: "#nomingizda-qaysi-botlar-borligini-qanday", label: "Как проверить, какие боты числятся за вами?" },
          { href: "#nomingizda-notanish-bot-chiqsa-nima", label: "Что делать, если за вами числится незнакомый бот?" },
          { href: "#notanish-takliflarni-qanday-cheklaysiz", label: "Как ограничить приглашения от незнакомцев?" },
          { href: "#akkaunt-muzlatilsa-yoki-cheklansa-nima", label: "Что делать, если аккаунт заморозили или ограничили?" },
          { href: "#akkauntni-bunday-sxemalardan-oldindan-qanday", label: "Как заранее защитить аккаунт от таких схем?" },
          { href: "#bot-egasi-bolsangiz-botni-otkazishdan", label: "Вы владелец бота: что нужно знать перед передачей?" },
        ]}
      />
      <h2 id="botni-boshqa-odamning-nomiga-otkazish">Можно ли на самом деле переоформить бота на другого человека?</h2>
      <p>По Telegram-каналам разошлось сообщение с такой схемой. Мошенники создают бота с запрещённым контентом, передают его другому человеку и сами же на этого бота жалуются. Автор сообщения считает, что после этого могут заморозить аккаунт нового «владельца».</p>
      <p>Первая часть схемы, передача прав, — это реальная функция Telegram. На <a href={"https://core.telegram.org/bots/features"} target="_blank" rel="noopener noreferrer">странице Bot Features</a> об этом написано следующее:</p>
      <ul>
        <li>владелец может передать права на бота другому пользователю;</li>
        <li>это делается в @BotFather: нужно отправить команду /mybots, выбрать бота и нажать transfer ownership;</li>
        <li>бота можно передать только тому, кто хотя бы раз с ним взаимодействовал;</li>
        <li>после передачи полный контроль над ботом получает новый владелец: он видит сообщения бота и может даже удалить его;</li>
        <li>передача окончательная, отменить её нельзя.</li>
      </ul>
      <p>Для вас важнее всего третий пункт. Чтобы бот перешёл к вам, вы сначала должны были с ним пообщаться. Поэтому лучшая защита — не писать незнакомым ботам.</p>
      <p>Обратите внимание и на последний пункт. Если в вашем списке появился чужой бот, прежний владелец не сможет вернуть его официальным путём. Теперь бот ваш, и только вы решаете, управлять им или удалить.</p>
      <h2 id="xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari">Какие утверждения из сообщения подтверждены, а какие нет?</h2>
      <p>Мы сверили разошедшееся сообщение с официальной документацией:</p>
      <CompareTable
        headers={["Утверждение", "В официальном источнике", "Что делать"]}
        rows={[
          ["Бота можно передать другому человеку", "Подтверждено: страница Bot Features", "Проверьте список /mybots в @BotFather"],
          ["Владелец бота может пригласить людей в личный чат с ботом", "Подтверждено: Bot API changelog", "Не отвечайте на незнакомые приглашения"],
          ["Аккаунт, ограниченный из-за жалоб, замораживается", "Подтверждено как общее правило: Telegram FAQ", "При заморозке подайте апелляцию прямо в приложении"],
          ["За жалобы на бота замораживают личный аккаунт владельца", "В официальных источниках не найдено", "Всё равно примите меры предосторожности"],
          ["Схему уже закрыли", "Официального сообщения нет", "Не пропускайте проверку"],
          ["Даты и подробности из сообщения", "Не подтверждены", "Не принимайте решения на их основе"],
        ]}
      />
      <p>Конкретных поводов для тревоги нет. Но проверка займёт пару минут, и проще её сделать, чем гадать.</p>
      <InlineCta text={"Telegram Stars, Premium и подарки за сумы — нужен только @username, заказ приходит за несколько секунд."} />
      <h2 id="bot-bilan-shaxsiy-chatga-taklif">Что такое приглашение в личный чат с ботом?</h2>
      <p>По данным <a href={"https://core.telegram.org/bots/api-changelog"} target="_blank" rel="noopener noreferrer">Bot API changelog</a>, в одном из последних обновлений у владельцев ботов появилась новая возможность. Теперь они могут по ссылке пригласить в личный чат с ботом до 10 пользователей за раз. В том же обновлении добавили служебные сообщения о пользователях, которых пригласил владелец.</p>
      <p>То есть владелец может позвать вас в диалог со своим ботом, и после приглашения останется служебное сообщение. В разошедшемся сообщении схему связывают именно с этой функцией. В официальных источниках о такой связи ничего нет.</p>
      <p>Что делать на практике:</p>
      <ul>
        <li>не отвечайте сразу на приглашение от незнакомого бота;</li>
        <li>не нажимайте кнопки и ссылки в таком чате;</li>
        <li>даже если название бота похоже на знакомый сервис, сверьте его @username буква за буквой;</li>
        <li>если появился диалог с ботом, который вы не начинали, проверьте его по шагам из следующего раздела.</li>
      </ul>
      <p>Ещё одна ситуация. Незнакомец пишет: «Дарю вам бота, сначала нажмите /start» или «Напишите боту, чтобы я мог его вам передать». Откажитесь. Бота передают только тому, кто с ним взаимодействовал, и такая просьба как раз создаёт это условие.</p>
      <h2 id="nomingizda-qaysi-botlar-borligini-qanday">Как проверить, какие боты числятся за вами?</h2>
      <Steps>
        <Step title={"Откройте @BotFather"}>в поиске сверьте буква за буквой, что это именно @BotFather. Встречаются поддельные боты с похожими именами.</Step>
        <Step title={"Отправьте команду /mybots"}>в ответ придёт список ваших ботов.</Step>
        <Step title={"Сверьте список"}>проверьте, нет ли там ботов, которых вы не создавали или не узнаёте. Если вы никогда не создавали ботов и ни от кого их не получали, список должен быть пустым.</Step>
        <Step title={"Перечитайте старые сообщения в чате @BotFather"}>иногда @BotFather присылает владельцам уведомления, например когда бот возвращает аномально низкий показатель. А вот что при передаче прав приходит отдельное сообщение, официально не подтверждено. Поэтому не ждите уведомления, проверяйте список сами.</Step>
        <Step title={"Просмотрите список чатов"}>если там есть диалог с ботом, который вы не начинали, или служебное сообщение о приглашении, проверьте этого бота отдельно.</Step>
      </Steps>
      <p>Время от времени повторяйте проверку, особенно если на аккаунт начали приходить подозрительные сообщения. Она пригодится и разработчикам, которые создали бота и забыли о нём: заодно найдёте старых ботов и удалите ненужных.</p>
      <h2 id="nomingizda-notanish-bot-chiqsa-nima">Что делать, если за вами числится незнакомый бот?</h2>
      <Steps>
        <Step title={"Сохраните доказательства"}>сделайте скриншоты списка в @BotFather, названия бота и его @username. Они понадобятся для апелляции или обращения.</Step>
        <Step title={"Удалите бота"}>полный контроль над ботом теперь у вас, а значит, и право на удаление тоже. Выберите бота через /mybots в @BotFather и найдите в меню управления пункт удаления. Названия пунктов могут отличаться в разных версиях приложения.</Step>
        <Step title={"Заблокируйте чат с ботом и пожалуйтесь на него"}>не открывайте контент внутри, не переходите по ссылкам и не скачивайте файлы.</Step>
        <Step title={"Если бота заблокировали без причины, напишите на abuse@telegram.org"}>в <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> этот адрес указан для случаев, когда бот, канал или набор стикеров заблокированы без видимых причин. Напишите, что не создавали бота, и приложите скриншоты.</Step>
        <Step title={"Если кто-то выдаёт себя за вас, обратитесь в @NoToScam"}>так тоже советует Telegram FAQ.</Step>
      </Steps>
      <p>Пока не удалили бота, не отвечайте на сообщения с просьбами «вернуть» его кому-то. Если незнакомец требует вернуть бота или открыть какую-то ссылку, это тоже может быть признаком мошенничества.</p>
      <Notice label={"Важно"}>Эти шаги снижают риск, но от заморозки полностью не защищают: окончательное решение принимает Telegram.</Notice>
      <h2 id="notanish-takliflarni-qanday-cheklaysiz">Как ограничить приглашения от незнакомцев?</h2>
      <p>Кто и что может делать по отношению к вам, в Telegram определяют правила конфиденциальности. Согласно <a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">документации по настройкам приватности</a>, в API есть отдельный ключ конфиденциальности для приглашений в чаты и отдельное правило, запрещающее ботов. Значит, технически возможность ограничить приглашения предусмотрена.</p>
      <p>В приложении это настраивается примерно так:</p>
      <ul>
        <li>откройте раздел «Конфиденциальность» в настройках;</li>
        <li>найдите пункт, связанный с приглашениями в группы и чаты;</li>
        <li>выберите самый строгий из доступных вариантов;</li>
        <li>в исключения добавьте только близких и коллег, которым доверяете.</li>
      </ul>
      <p>Названия меню и варианты зависят от платформы и версии приложения. Точный путь к настройке, который приводится в разошедшихся сообщениях, в этой статье не подтверждён. Влияет ли эта настройка на новые приглашения в личный чат от владельцев ботов, в официальных источниках тоже не сказано. Поэтому полагаться только на неё не стоит.</p>
      <p>Помогут и повседневные привычки:</p>
      <ul>
        <li>не нажимайте /start в незнакомых ботах;</li>
        <li>не открывайте ссылки на ботов с текстом «подарок», «выигрыш» или «подтвердите аккаунт» (как распознать поддельную ссылку на подарок, рассказано <Link href="/blog/telegram-gift-havolasini-tekshirish">в этой статье</Link>);</li>
        <li>если вас добавили в незнакомую группу, посмотрите, кто это сделал, и при необходимости выйдите из неё.</li>
      </ul>
      <h2 id="akkaunt-muzlatilsa-yoki-cheklansa-nima">Что делать, если аккаунт заморозили или ограничили?</h2>
      <p>В Telegram FAQ описаны два случая. Первый мягче: если пользователи жалуются на нежелательные сообщения с аккаунта, Telegram вводит ограничение. После этого аккаунт может писать только тем, у кого его номер сохранён в контактах. Второй серьёзнее: если аккаунт ограничен из-за жалоб других пользователей, его замораживают.</p>
      <p>В обоих случаях действуйте так:</p>
      <Steps>
        <Step title={"Определите тип ограничения"}>выясните, просто ли вы не можете писать незнакомым людям или аккаунт заморожен.</Step>
        <Step title={"Подайте апелляцию прямо в приложении"}>по данным FAQ, обжаловать ограничение можно непосредственно в приложении.</Step>
        <Step title={"По боту напишите отдельное письмо"}>если речь о заблокированном боте, пишите на abuse@telegram.org.</Step>
        <Step title={"Не обращайтесь к платным «восстановителям»"}>те, кто обещает быстро разблокировать аккаунт, часто просят код или пароль. В итоге можно потерять аккаунт насовсем.</Step>
      </Steps>
      <p>Текст апелляции должен быть коротким. Напишите в нём три вещи: вы не создавали бота, его переоформили на вас без вашего согласия, и у вас есть скриншоты, которые это подтверждают. Укажите @username бота и когда вы его заметили. Обойдитесь без эмоций: чем точнее факты, тем проще рассмотреть обращение.</p>
      <p>Сроки рассмотрения апелляции и её исход официально не объявлены. К любым сообщениям, где обещают конкретный срок, относитесь осторожно.</p>
      <h2 id="akkauntni-bunday-sxemalardan-oldindan-qanday">Как заранее защитить аккаунт от таких схем?</h2>
      <ul>
        <li><b>Включите двухэтапную аутентификацию.</b> Как её настроить и восстановить, подробно рассказано в статье о <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">защите аккаунта от взлома</Link>.</li>
        <li><b>Регулярно проверяйте активные сеансы.</b> Если от вашего имени уходят сообщения, которые вы не писали, воспользуйтесь <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">этой инструкцией</Link>.</li>
        <li><b>Никому не сообщайте SMS-код, пароль и не давайте доступ к аккаунту.</b> Паническое сообщение вроде «Ваш аккаунт заблокируют, срочно подтвердите» тоже может быть уловкой мошенников. Информацию о реальном ограничении вы увидите в самом приложении, а не в личном сообщении от незнакомца.</li>
        <li><b>Не держите на балансе лишние Stars.</b> Что будет со звёздами, если вы потеряете аккаунт, объясняется <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">в этой статье</Link>.</li>
        <li><b>Соблюдайте то же правило при покупках.</b> Если вы покупаете Stars или Premium за сумы, @StarsPaymee_bot спрашивает только @username. Пароль, SMS-код или доступ к аккаунту не нужны. Подробности — на страницах <Link href="/stars">Stars</Link> и <Link href="/premium">Premium</Link>.</li>
      </ul>
      <h2 id="bot-egasi-bolsangiz-botni-otkazishdan">Вы владелец бота: что нужно знать перед передачей?</h2>
      <p>Если вы сами хотите отдать бота другому человеку, помните три правила из официальной документации:</p>
      <Notice label={"Передача необратима"}>Если вы передадите бота не тому человеку, вернуть его официальным путём не получится.</Notice>
      <Notice label={"Новый владелец получает всё"}>Он видит сообщения бота и может его удалить, то есть ему откроется и переписка с вашими пользователями.</Notice>
      <Notice label={"Получатель должен был взаимодействовать с ботом"}>Бота передают только тому, кто хотя бы раз с ним общался, поэтому заранее проверьте @username получателя.</Notice>
      <p>Если вы продаёте или покупаете бота, решите вопросы оплаты и условий сделки до передачи. После неё весь контроль над ботом будет у нового владельца. Если бот оказывает платные услуги, прочитайте статью о <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">блокировке ботов и правиле Stars</Link>: там о риске блокировки и требованиях к платежам.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://core.telegram.org/bots/features", label: "Telegram Bot Features" },
          { href: "https://core.telegram.org/bots/api-changelog", label: "Bot API changelog" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (API)" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Можно ли передать мне бота, которому я никогда не писал?", answer: "По документации Telegram, бота можно передать только пользователю, который хотя бы раз с ним взаимодействовал. Поэтому самая простая защита — вообще не писать незнакомым ботам." },
  { question: "Где посмотреть список ботов, которые числятся за мной?", answer: "Отправьте команду /mybots в чат @BotFather: появится список ваших ботов. Если там есть незнакомый, сделайте скриншот и проверьте его." },
  { question: "Если я удалю незнакомого бота, это повлияет на мой аккаунт?", answer: "В официальной документации отдельно не сказано, как удаление бота влияет на личный аккаунт. Раз владелец вы, удалить бота тоже можете вы, только сначала сохраните доказательства." },
  { question: "Что я увижу, если владелец бота пригласит меня в личный чат?", answer: "В обновлении Bot API для таких приглашений добавили служебные сообщения, а выглядеть они могут по-разному в разных приложениях. Если приглашение пришло от незнакомого бота, не отвечайте и не нажимайте его кнопки." },
  { question: "Чем заморозка аккаунта отличается от обычного ограничения за спам?", answer: "При ограничении за спам писать можно только тем, у кого ваш номер сохранён в контактах. Заморозка применяется, когда аккаунт ограничен из-за жалоб других пользователей, и обжаловать её можно в самом приложении." },
  { question: "Через сколько разморозят аккаунт?", answer: "Telegram официально не называет сроки рассмотрения апелляции. Не верьте тем, кто за деньги обещает быстро разблокировать аккаунт." },
  { question: "Говорят, схему уже закрыли. Проверять всё равно нужно?", answer: "Это официально не подтверждено: о закрытии схемы говорится только в разошедшихся сообщениях. Проверка через /mybots займёт пару минут, лучше её сделать." },
  { question: "Куда писать, если моего бота заблокировали без причины?", answer: "Согласно Telegram FAQ, на abuse@telegram.org. В письме укажите @username бота и объясните, почему считаете блокировку необоснованной." },
  { question: "Что делать, если при покупке Stars или Premium бот просит пароль?", answer: "Прервите покупку: это признак мошенничества. @StarsPaymee_bot спрашивает только @username, а с вопросами можно обратиться в @StarsPaymeeSupport." },
  { question: "Что делать, если кто-то завёл аккаунт от моего имени и обманывает людей?", answer: "Как советует Telegram FAQ, обратитесь в @NoToScam. Сохраните скриншоты поддельного аккаунта и предупредите знакомых." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>Telegram lets bot owners transfer a bot to another user, so a bot you don’t recognize could end up under your name. Official sources don’t say that the new owner’s personal account gets frozen because of what that bot did. To protect yourself, check your bot list in @BotFather, ignore invites from unknown bots and turn on two-step verification.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#botni-boshqa-odamning-nomiga-otkazish", label: "Can someone really transfer a bot to another person?" },
          { href: "#xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari", label: "Which parts of the message are confirmed, and which aren’t?" },
          { href: "#bot-bilan-shaxsiy-chatga-taklif", label: "What is the feature that invites users to a private chat with a bot?" },
          { href: "#nomingizda-qaysi-botlar-borligini-qanday", label: "How do you check which bots are registered to you?" },
          { href: "#nomingizda-notanish-bot-chiqsa-nima", label: "What should you do if an unknown bot shows up under your name?" },
          { href: "#notanish-takliflarni-qanday-cheklaysiz", label: "How do you limit invites from strangers?" },
          { href: "#akkaunt-muzlatilsa-yoki-cheklansa-nima", label: "What should you do if your account is frozen or restricted?" },
          { href: "#akkauntni-bunday-sxemalardan-oldindan-qanday", label: "How do you protect your account from schemes like this in advance?" },
          { href: "#bot-egasi-bolsangiz-botni-otkazishdan", label: "If you own a bot, what should you know before transferring it?" },
        ]}
      />
      <h2 id="botni-boshqa-odamning-nomiga-otkazish">Can someone really transfer a bot to another person?</h2>
      <p>A message circulating in Telegram channels describes this scheme: scammers create a bot with banned content, transfer it to someone else, then report the bot themselves. The author of the message believes the new “owner” could have their account frozen as a result.</p>
      <p>The first part of the scheme, the ownership transfer, is a real Telegram feature. The <a href={"https://core.telegram.org/bots/features"} target="_blank" rel="noopener noreferrer">Bot Features page</a> says:</p>
      <ul>
        <li>a bot owner can transfer ownership of their bot to another user;</li>
        <li>you do this in @BotFather: send /mybots, select the bot, then tap transfer ownership;</li>
        <li>a bot can only be transferred to a user who has interacted with it at least once;</li>
        <li>after the transfer, the new owner gets full control of the bot, including access to its messages, and can even delete it;</li>
        <li>the transfer is permanent and can’t be reversed.</li>
      </ul>
      <p>The third point matters most for you. A bot can only be transferred to you if you’ve already interacted with it. That’s one more reason not to message bots you don’t know.</p>
      <p>The last point is worth noting too. If a stranger’s bot shows up in your list, the previous owner has no official way to take it back. The bot is now yours, so managing it or deleting it is up to you.</p>
      <h2 id="xabardagi-qaysi-gaplar-tasdiqlangan-qaysilari">Which parts of the message are confirmed, and which aren’t?</h2>
      <p>We checked the circulating message against official documentation:</p>
      <CompareTable
        headers={["Claim", "What official sources say", "What to do"]}
        rows={[
          ["A bot can be transferred to another person", "Confirmed: Bot Features page", "Check your list with /mybots in @BotFather"],
          ["A bot owner can invite people to a private chat with the bot", "Confirmed: Bot API changelog", "Don’t respond to invites from strangers"],
          ["Accounts restricted because of reports get frozen", "Confirmed as a general rule: Telegram FAQ", "If you’re frozen, appeal from inside the app"],
          ["The bot owner’s personal account is frozen over reports about the bot", "Not found in official sources", "Take the precautions anyway"],
          ["The scheme has already been fixed", "No official announcement found", "Don’t skip the check"],
          ["Dates and details in the message", "Unconfirmed", "Don’t base decisions on them"],
        ]}
      />
      <p>There’s no hard evidence you need to worry, but the check takes a minute or two. Running it is easier than guessing.</p>
      <InlineCta text={"Get Telegram Stars, Premium or gifts in som — only a @username is needed, delivered in seconds."} />
      <h2 id="bot-bilan-shaxsiy-chatga-taklif">What is the feature that invites users to a private chat with a bot?</h2>
      <p>According to the <a href={"https://core.telegram.org/bots/api-changelog"} target="_blank" rel="noopener noreferrer">Bot API changelog</a>, a recent update gave bot owners a new option: by pressing a link, they can invite up to 10 users at once to private chats with the bot. The same update added service messages about users the bot owner invited to the private chat.</p>
      <p>Put simply, a bot owner can call you into a conversation with their bot, and the invite leaves a trace as a service message. The circulating message ties the scheme to this feature. Official sources don’t mention any such link.</p>
      <p>Practical rules:</p>
      <ul>
        <li>don’t reply straight away to an invite from a bot you don’t know;</li>
        <li>don’t tap buttons or links in that chat;</li>
        <li>even if the bot’s name looks like a service you use, check its @username letter by letter;</li>
        <li>if a bot conversation appears that you didn’t start, check it as described in the next section.</li>
      </ul>
      <p>Watch for one more situation. If a stranger says “I’ll gift you a bot, just press /start first” or “message the bot so I can transfer it to you,” say no. Because a bot can only go to someone who has interacted with it, requests like these set up exactly the condition the transfer needs.</p>
      <h2 id="nomingizda-qaysi-botlar-borligini-qanday">How do you check which bots are registered to you?</h2>
      <Steps>
        <Step title={"Open @BotFather"}>when you search, make sure the @username is exactly @BotFather. Fake bots with similar names exist.</Step>
        <Step title={"Send /mybots"}>the reply lists the bots that belong to you.</Step>
        <Step title={"Compare the list"}>look for any bot you didn’t create or don’t recognize. If you’ve never made a bot and never received one from anyone, the list should be empty.</Step>
        <Step title={"Read older messages in the @BotFather chat"}>@BotFather sends owners notifications in some cases, for example when a bot returns an abnormally low number. There’s no official confirmation that it sends a separate message when ownership is transferred. So don’t wait for a notification. Check the list yourself.</Step>
        <Step title={"Scan your chat list"}>if there’s a bot conversation you didn’t start, or a service message about an invite, check that bot separately.</Step>
      </Steps>
      <p>Repeat this check from time to time, especially if suspicious messages start reaching your account. It’s also useful for developers who made a bot and forgot about it: you’ll see your old bots and can delete the ones you no longer need.</p>
      <h2 id="nomingizda-notanish-bot-chiqsa-nima">What should you do if an unknown bot shows up under your name?</h2>
      <Steps>
        <Step title={"Save evidence"}>take screenshots of the list in @BotFather and of the bot’s name and @username. You’ll need them for an appeal or a report.</Step>
        <Step title={"Delete the bot"}>you now have full control of the bot, which includes the right to delete it. In @BotFather, select the bot via /mybots and look for the delete option in its management menu. Option names may differ depending on your app version.</Step>
        <Step title={"Block and report the bot chat"}>don’t open its content, don’t tap links and don’t download files.</Step>
        <Step title={"If the bot was banned without reason, write to abuse@telegram.org"}>the <a href={"https://telegram.org/faq"} target="_blank" rel="noopener noreferrer">Telegram FAQ</a> gives this address for cases where a bot, channel or sticker set was banned for no apparent reason. Explain that you didn’t create the bot and attach your screenshots.</Step>
        <Step title={"If someone is pretending to be you, contact @NoToScam"}>this is also a recommendation from the Telegram FAQ.</Step>
      </Steps>
      <p>Before deleting the bot, don’t reply to messages asking you to “give it back” to someone. If a stranger messages you demanding that you return the bot or open a link, that may be another sign of a scam.</p>
      <Notice label={"Important"}>These steps lower the risk but don’t fully protect you from a freeze: Telegram makes the final decision.</Notice>
      <h2 id="notanish-takliflarni-qanday-cheklaysiz">How do you limit invites from strangers?</h2>
      <p>Privacy rules in Telegram decide who can do what to you. According to the <a href={"https://core.telegram.org/api/privacy"} target="_blank" rel="noopener noreferrer">privacy settings documentation</a>, the API has a separate privacy key for chat invites and a separate rule that blocks bots. So the option to restrict invites is built in at the technical level.</p>
      <p>In the app, the setup looks roughly like this:</p>
      <ul>
        <li>open the Privacy section in Settings;</li>
        <li>find the option related to inviting you to groups and chats;</li>
        <li>pick the most restrictive option available;</li>
        <li>add only close friends and trusted colleagues to the exceptions list.</li>
      </ul>
      <p>Menu names and options vary by platform and app version. The exact menu path given in circulating messages hasn’t been confirmed for this article. Official sources also don’t say whether this setting affects the new private chat invites from bot owners. So don’t rely on the setting alone.</p>
      <p>Everyday habits help too:</p>
      <ul>
        <li>don’t press /start in bots you don’t know;</li>
        <li>don’t open bot links that promise a “gift” or “prize” or ask you to “verify your account” (how to spot a fake gift link is explained <Link href="/blog/telegram-gift-havolasini-tekshirish">in this article</Link>);</li>
        <li>if someone adds you to an unknown group, check who added you and leave if needed.</li>
      </ul>
      <h2 id="akkaunt-muzlatilsa-yoki-cheklansa-nima">What should you do if your account is frozen or restricted?</h2>
      <p>The Telegram FAQ describes two situations. The first is milder: when users report unwanted messages from an account, Telegram applies a limit. After that, the account can only message people who have saved its number as a contact. The second is more serious: if an account has been restricted because of reports from other users, it gets frozen.</p>
      <p>In either case:</p>
      <Steps>
        <Step title={"Work out what kind of restriction it is"}>find out whether you just can’t message strangers or your account is frozen.</Step>
        <Step title={"Appeal from inside the app"}>the FAQ says you can appeal the restriction directly from the app.</Step>
        <Step title={"Send a separate email about the bot"}>if the issue is a banned bot, write to abuse@telegram.org.</Step>
        <Step title={"Don’t use paid “recovery” services"}>people who promise to unlock your account fast often ask for your code or password. You could lose the account entirely.</Step>
      </Steps>
      <p>Keep your appeal short and cover three things: you didn’t create the bot, it was transferred to you without your consent, and you have screenshots that show this. Include the bot’s @username and when you noticed it. Stay factual rather than emotional: the clearer the facts, the easier your appeal is to review.</p>
      <p>Telegram hasn’t published how long appeals take or what the outcome will be. Be careful with any message that promises a specific timeframe.</p>
      <h2 id="akkauntni-bunday-sxemalardan-oldindan-qanday">How do you protect your account from schemes like this in advance?</h2>
      <ul>
        <li><b>Turn on two-step verification.</b> How to set it up and recover access is covered in detail in the article on <Link href="/blog/telegram-akkauntni-ogirlashdan-himoya-2fa">protecting your account from theft</Link>.</li>
        <li><b>Review your active sessions regularly.</b> If messages you didn’t write are going out under your name, follow <Link href="/blog/telegram-nomimdan-xabar-yuborilyapti">this guide</Link>.</li>
        <li><b>Never give anyone your SMS code, password or access to your account.</b> A panicky message like “Your account will be blocked, confirm now” may be a scam too. You’ll see real restrictions inside the app itself, not in a private message from a stranger.</li>
        <li><b>Be deliberate about your Stars balance.</b> What happens to your Stars if you lose your account is explained <Link href="/blog/akkaunt-yoqolsa-stars-balansi-nima-boladi">in this article</Link>.</li>
        <li><b>Follow the same rule when you buy.</b> When you buy Stars or Premium in so‘m, @StarsPaymee_bot asks only for your @username. It never asks for a password, an SMS code or access to your account. Details are on the <Link href="/stars">Stars</Link> and <Link href="/premium">Premium</Link> pages.</li>
      </ul>
      <h2 id="bot-egasi-bolsangiz-botni-otkazishdan">If you own a bot, what should you know before transferring it?</h2>
      <p>If you plan to hand your own bot to someone else, keep three rules from the official documentation in mind:</p>
      <Notice label={"The transfer is permanent"}>If you give the bot to the wrong person, there’s no official way to get it back.</Notice>
      <Notice label={"The new owner gets everything"}>They can access the bot’s messages and delete the bot, which means your conversations with your users become visible to them too.</Notice>
      <Notice label={"The recipient must have interacted with the bot"}>A bot can only be transferred to a user who has interacted with it at least once, so double-check the recipient’s @username beforehand.</Notice>
      <p>If you’re selling or buying a bot, settle payment and terms before the transfer. Once it’s done, the new owner has full control of the bot. If your bot sells paid services, read the article on <Link href="/blog/telegram-bot-bloklanishi-stars-qoidasi">bot bans and the Stars rule</Link> to understand the ban risks and payment requirements.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://core.telegram.org/bots/features", label: "Telegram Bot Features" },
          { href: "https://core.telegram.org/bots/api-changelog", label: "Bot API changelog" },
          { href: "https://telegram.org/faq", label: "Telegram FAQ" },
          { href: "https://core.telegram.org/api/privacy", label: "Privacy settings (API)" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Can someone transfer a bot to me if I’ve never messaged it?", answer: "Telegram’s documentation says a bot can only go to a user who has interacted with it at least once. The simplest protection is to avoid messaging unknown bots at all." },
  { question: "Where can I see the bots registered to my account?", answer: "Send /mybots to @BotFather and it will list the bots that belong to you. If one looks unfamiliar, screenshot it and look into it." },
  { question: "Will deleting an unknown bot affect my account?", answer: "The official documentation doesn’t say anything specific about how deleting a bot affects your personal account. As the owner, you have the right to delete it. Just save your evidence first." },
  { question: "What do I see if a bot owner invites me to a private chat?", answer: "The Bot API update added service messages for these invites, and how they look may vary by app. If the invite comes from a bot you don’t know, don’t reply and don’t tap its buttons." },
  { question: "What’s the difference between a frozen account and a regular spam limit?", answer: "With a spam limit, you can only message people who have saved your number as a contact. A freeze happens when an account is restricted because of reports from other users, and you can appeal it from within the app." },
  { question: "How long does it take to unfreeze an account?", answer: "Telegram hasn’t published how long appeals take. Don’t trust anyone offering to unlock your account quickly for money." },
  { question: "People say this scheme has been fixed. Do I still need to check?", answer: "There’s no official confirmation of a fix, only claims in circulating messages. Checking /mybots takes a minute or two, so it’s worth doing." },
  { question: "Where do I write if my bot was banned for no reason?", answer: "The Telegram FAQ points to abuse@telegram.org. Include the bot’s @username and explain why you think the ban was unjustified." },
  { question: "What if a bot asks for my password while I’m buying Stars or Premium?", answer: "Stop the purchase, because that’s a sign of a scam. @StarsPaymee_bot asks only for your @username. If you have questions, message @StarsPaymeeSupport." },
  { question: "What should I do if someone opens an account pretending to be me and scams people?", answer: "The Telegram FAQ says to contact @NoToScam. Take screenshots of the fake account and warn the people you know." },
];

export const post: AeoPost = {
  slug: SLUG,
  category: "Xavfsizlik",
  type: "howto",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  keywords: ["nomimga begona bot o'tkazildi","telegram bot egaligini o'tkazish","botfather mybots tekshirish","telegram akkaunt muzlatildi","telegram akkaunt bloklanadimi bot","telegram takliflarni cheklash","telegram apellyatsiya muzlatish","на меня оформили чужого бота","передача бота telegram бан","аккаунт заморожен telegram бот","проверить ботов в BotFather","Telegram приглашения в чат с ботом"],
  howToSteps: [
    { name: "@BotFather’ni oching", text: "qidiruvda @username aynan @BotFather ekanini harfma-harf tekshiring. Nomi o‘xshash soxta botlar ham uchraydi." },
    { name: "/mybots buyrug‘ini yuboring", text: "javobda sizga tegishli botlar ro‘yxati chiqadi." },
    { name: "Ro‘yxatni solishtiring", text: "o‘zingiz yaratmagan yoki tanimaydigan bot bor-yo‘qligini ko‘ring. Hech qachon bot yaratmagan va hech kimdan bot olmagan bo‘lsangiz, ro‘yxatda bot bo‘lmasligi kerak." },
    { name: "@BotFather chatidagi eski xabarlarni o‘qing", text: "@BotFather egalarga ayrim holatlarda bildirishnoma yuboradi, masalan bot g‘ayritabiiy past ko‘rsatkich qaytarganda. Egalik o‘tkazilganda alohida xabar kelishi esa rasman tasdiqlanmagan. Shuning uchun xabar kutib o‘tirmang, ro‘yxatni o‘zingiz tekshiring." },
    { name: "Chatlar ro‘yxatini ko‘zdan kechiring", text: "siz boshlamagan bot suhbati yoki taklif haqidagi xizmat xabari bo‘lsa, o‘sha botni alohida tekshiring." },
  ],
  locales: {
    uz: {
      title: "Nomimga begona bot o‘tkazildi: akkauntim bloklanadimi, nima qilaman?",
      excerpt: "Begona bot nomingizga o‘tkazilsa, shaxsiy akkauntingiz muzlatilishi rasman tasdiqlanmagan. Maqolada @BotFather’da tekshirish, botdan qutulish, takliflarni cheklash va apellyatsiya tartibi bor.",
      metaTitle: "Nomimga begona bot o‘tkazildi",
      metaDescription: "Begona bot nomingizga o‘tkazilsa, shaxsiy akkauntingiz muzlatilishi rasman tasdiqlanmagan. Maqolada @BotFather’da tekshirish, botdan qutulish, takliflarni…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "Stars, Premium yoki sovg‘a kerakmi?",
      ctaBody: "@StarsPaymee_bot’da so‘mda to‘lang: Click, Payme, Uzum, Paynet yoki karta orqali. Faqat @username kerak — buyurtma bir necha soniyada yetadi.",
      faq: faqUz,
    },
    ru: {
      title: "На меня переоформили чужого бота: заблокируют ли аккаунт и что делать?",
      excerpt: "Официально не подтверждено, что ваш личный аккаунт заморозят, если на вас переоформят чужого бота. В статье: проверка в @BotFather, удаление бота, ограничение приглашений и апелляция.",
      metaTitle: "На меня переоформили чужого бота",
      metaDescription: "Официально не подтверждено, что ваш личный аккаунт заморозят, если на вас переоформят чужого бота.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Нужны Stars, Premium или подарок?",
      ctaBody: "Оплатите в сумах в @StarsPaymee_bot: Click, Payme, Uzum, Paynet или картой. Нужен только @username — заказ приходит за несколько секунд.",
      faq: faqRu,
    },
    en: {
      title: "Someone transferred a bot to me: will my Telegram account be frozen?",
      excerpt: "No official source says your personal account gets frozen over a bot someone moved to you. This guide covers checking @BotFather, deleting the bot, limiting invites and appealing restrictions.",
      metaTitle: "Someone transferred a bot to me",
      metaDescription: "No official source says your personal account gets frozen over a bot someone moved to you. This guide covers checking @BotFather, deleting the bot, limiting…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Need Stars, Premium or a gift?",
      ctaBody: "Pay in som in @StarsPaymee_bot via Click, Payme, Uzum, Paynet or card. Only a @username is needed — the order arrives in seconds.",
      faq: faqEn,
    },
  },
};
