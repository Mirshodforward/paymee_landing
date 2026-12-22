import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost } from "@/lib/blog-aeo/types";

const SLUG = "free-fire-100-10-olmos-nima";

/**
 * Free Fire’da «100+10 almaz nima»? Jami 110 olmosmi?
 *
 * Avtoblogyoz yasagan maqola (2026-12-22): kanal postidan yoki g'oyadan, faktlar rasmiy manbalardan.
 * Niyat: Free Fire o‘yinchisi «100+10 almaz nima» deb qidirib, balansiga jami qancha olmos tushishini va paket bonusi tadbir sovrinidan qanday farqlanishini bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-22):
 *   https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada
 */

/* ---------------- UZ ---------------- */
function UzAnswer() {
  return <p>GemPay’dagi 100+10 paketini olsangiz, Free Fire balansingizga jami <b>110 olmos tushadi</b>. «100+10 almaz nima» degan savolga javob paketning o‘zida yozilgan. Birinchi son 100 ta asosiy olmosni, ikkinchisi 10 ta bonus olmosni bildiradi. O‘yindagi vaqtinchalik tadbir sovrini esa alohida shartlarga bog‘liq.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#free-fireda-100-10-almaz", label: "Free Fire’da «100+10 almaz nima» degani?" },
          { href: "#310-31-va-520-52", label: "310+31 va 520+52 paketlarida jami nechta olmos bor?" },
          { href: "#paket-bonusi-va-top-up", label: "Paket bonusi va top-up tadbiri sovrini qanday farqlanadi?" },
          { href: "#100-10-olsam-tadbir-hisobiga", label: "100+10 olsam, tadbir hisobiga 100 yoki 110 yoziladimi?" },
          { href: "#kerakli-skin-uchun-qaysi-paket", label: "Kerakli skin uchun qaysi paket yetadi?" },
          { href: "#xariddan-keyin-balansda-qancha-olmos", label: "Xariddan keyin balansda qancha olmos bo‘lishi kerak?" },
          { href: "#100-10-olmos-paketini-somda", label: "100+10 olmos paketini so‘mda qanday sotib olish mumkin?" },
          { href: "#110-olmos-orniga-100-tushgandek", label: "110 olmos o‘rniga 100 tushgandek ko‘rinsa, nima qilish kerak?" },
        ]}
      />
      <h2 id="free-fireda-100-10-almaz">Free Fire’da «100+10 almaz nima» degani?</h2>
      <p>GemPay’da Free Fire olmos paketlari asosiy miqdor va bonus bilan ko‘rsatiladi. Paket nomidagi «+» belgisining ikki tomonida turgan sonlarni qo‘shsangiz, hisobingizga qancha olmos tushishini bilasiz.</p>
      <p>100+10 paketida hisob quyidagicha chiqadi.</p>
      <ul>
        <li><b>100 olmos</b> — paketning asosiy qismi.</li>
        <li><b>10 olmos</b> — paket tarkibidagi bonus.</li>
        <li><b>110 olmos</b> — balansga qo‘shiladigan jami miqdor.</li>
      </ul>
      <p>Masalan, o‘yinda biror buyum olish uchun sizga aynan 110 olmos yetishmayapti. GemPay’dagi 100+10 paketi bu ehtiyojni to‘liq qoplaydi. Yetishmayotgan 10 olmos uchun yana boshqa paket qidirishingizga hojat yo‘q.</p>
      <p>Paket tanlashda ikkita hisob xatosi uchrashi mumkin. Birinchisi, faqat dastlabki 100 soniga qarab, bonusni hisobga olmaslik. Ikkinchisi, jami 110 olmosga bonusni yana bir marta qo‘shib, 120 olmos kutish.</p>
      <p>Paketdagi 10 ta bonus olmos 110 ning ichiga kiradi. Xariddan keyingi balansni hisoblashda shu 110 olmosni bir marta qo‘shasiz.</p>
      <Notice label={"Muhim"}>Bu hisob GemPay’da ko‘rsatilgan paketlarga tegishli. Boshqa savdo joylaridagi paketlar tarkibi ham aynan shunday ekani tasdiqlanmagan.</Notice>
      <h2 id="310-31-va-520-52">310+31 va 520+52 paketlarida jami nechta olmos bor?</h2>
      <p>Kattaroq paketlarda ham asosiy olmos bilan bonusni qo‘shasiz. GemPay’dagi uchta paketni jami miqdori bo‘yicha solishtirib ko‘ring.</p>
      <CompareTable
        headers={["Paket", "Asosiy olmos", "Paket bonusi", "Balansga jami"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>],
        ]}
      />
      <p><b>310+31 olmos</b> paketida hisob 310 + 31 = 341 bo‘ladi. Masalan, o‘yindagi xaridingizga 340 olmos yetishmayotgan bo‘lsa, bu paket yetadi va yana bitta olmos qoladi.</p>
      <p><b>520+52 olmos</b> paketida 520 ta asosiy olmosga 52 ta bonus qo‘shiladi. Jami 572 olmos olasiz. Bu 310+31 paketidan 572 − 341 = 231 olmos ko‘p.</p>
      <h3>Bir nechta kichik paket olinsa</h3>
      <p>Har bir buyurtmada 100+10 tarkibi ko‘rsatilgan deb olaylik. Unda ikki paketdan 110 × 2 = 220 olmos, uch paketdan 110 × 3 = 330 olmos chiqadi.</p>
      <p>Bitta 310+31 paketi esa 341 olmos beradi. Demak, uchta kichik paket bilan bitta 310+31 paketi orasidagi farq 11 olmos.</p>
      <p>Qaysi variantga kamroq pul ketishini aniqlash uchun kichik paketning botdagi narxini uchga ko‘paytirib, 310+31 paketining narxi bilan solishtiring. Olmos sonining o‘zi qaysi xarid arzonroq tushishini ko‘rsatmaydi.</p>
      <p>So‘mdagi xarajatni solishtirish uchun <Link href="/blog/free-fire-olmos-narxi-110-341-572">110, 341 va 572 olmos narxlari haqidagi qo‘llanma</Link> yordam beradi. Amaldagi paketlar va narxlar botda ko‘rsatiladi.</p>
      <InlineCta text={"O‘yin uchun paket tanlash"} />
      <h2 id="paket-bonusi-va-top-up">Paket bonusi va top-up tadbiri sovrini qanday farqlanadi?</h2>
      <p>Free Fire’da hisobni olmos bilan to‘ldirishga bog‘liq tadbirlar ham bo‘lishi mumkin. O‘yinchilar bunday tadbirlarni «top-up» deb atashadi.</p>
      <p>GemPay’dagi 100+10 yozuvidan paket tarkibini bilasiz. O‘yinda shu xarid uchun qo‘shimcha sovrin berilishini aniqlash uchun esa tegishli tadbir qoidalarini o‘qish kerak.</p>
      <CompareTable
        headers={["Paket bonusi", "Vaqtinchalik tadbir sovrini"]}
        rows={[
          ["GemPay’dagi paket tarkibida ko‘rsatiladi.", "O‘yindagi tadbir tavsifida ko‘rsatiladi."],
          ["100+10 paketida 10 ta bonus olmos bor.", "Sovrin turi va miqdori tadbir shartlariga bog‘liq."],
          ["Har bir xaridda tanlangan paket tarkibiga qarab hisoblanadi.", "Sovrin olish uchun tegishli tadbir talablari bajarilishi kerak."],
          ["Asosiy olmosga qo‘shilib, paketning jami miqdorini beradi.", "Alohida hisoblanadi va oldindan balansga qo‘shilmaydi."],
          ["Buyurtma berishdan oldin botda tekshiriladi.", "Akkauntingizdagi tadbir qoidalaridan tekshiriladi."],
        ]}
      />
      <p>Garena’ning <a href={"https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada"} target="_blank" rel="noopener noreferrer">jamlanma hisob to‘ldirish tadbiri haqidagi izohida</a> oy davomida xarid qilingan olmoslar miqdoriga qarab sovrin berilishi tushuntirilgan. Ma’lumot 2026-yil 22-dekabrda tekshirilgan.</p>
      <p>Bu izohda tasvirlangan tadbir O‘zbekistondagi akkauntlarda ham amal qilishi tasdiqlanmagan. Shuning uchun xariddan oldin o‘z akkauntingizda qanday tadbir mavjudligini tekshiring.</p>
      <p>Masalan, do‘stingiz hisobini to‘ldirib, qo‘shimcha sovrin olgan bo‘lishi mumkin. Siz ham xuddi shu paketni tanlasangiz, avval uning akkauntidagi tadbir sizda ham borligini va shartlari mos kelishini aniqlang.</p>
      <h2 id="100-10-olsam-tadbir-hisobiga">100+10 olsam, tadbir hisobiga 100 yoki 110 yoziladimi?</h2>
      <p>GemPay’dagi paket bo‘yicha balansga 110 olmos qo‘shiladi. Tadbir hisoblagichida qancha olmos qayd etilishi hozircha aniq emas. Garena’ning jamlanma hisob to‘ldirish haqidagi izohida paket bonusi qanday hisoblanishi ko‘rsatilmagan.</p>
      <h3>Sovringacha 110 olmos qolgan bo‘lsa</h3>
      <p>Shartli misolda tadbirning keyingi sovriniga yetish uchun yana 110 olmoslik hisob to‘ldirish kerak deb olaylik. Siz GemPay’da 100+10 paketini tanladingiz.</p>
      <p>Tadbir qoidasiga qarab ikki xil hisob chiqishi mumkin.</p>
      <ul>
        <li>Agar faqat asosiy miqdor hisobga olinsa, 100 olmos qayd etiladi. Sovringacha yana 10 olmos yetishmaydi.</li>
        <li>Agar paket bonusi ham hisobga olinsa, 110 olmos qayd etiladi. Misoldagi talab to‘liq bajariladi.</li>
      </ul>
      <p>Bu ikki holat hisoblashni tushuntirish uchun keltirilgan. Ularning qaysi biri sizdagi tadbirga tegishli ekanini o‘yin qoidalaridan aniqlang.</p>
      <h3>Tadbir uchun xarid qilishdan oldin</h3>
      <ul>
        <li>Tadbir akkauntingizda mavjudligini tekshiring.</li>
        <li>Boshlanish va tugash vaqtiga qarang.</li>
        <li>Qaysi turdagi hisob to‘ldirishlar qabul qilinishini o‘qing.</li>
        <li>Bonus olmoslar haqida alohida band borligini tekshiring.</li>
        <li>Hisoblagich mavjud bo‘lsa, xariddan oldingi ko‘rsatkichni yozib oling.</li>
      </ul>
      <p>Agar bonus hisobga olinishi haqida aniq ma’lumot topilmasa, sovringa yetish uchun faqat «+10» yozuviga tayanib xarid qilmang.</p>
      <p>Birinchi marta hisob to‘ldirayotgan bo‘lsangiz ham shu tartib amal qiladi. O‘zbekiston uchun birinchi xaridga qo‘shimcha bonus beradigan aksiyaning amaldagi shartlari tasdiqlanmagan.</p>
      <h2 id="kerakli-skin-uchun-qaysi-paket">Kerakli skin uchun qaysi paket yetadi?</h2>
      <p>Avval o‘yinda kerakli skin qancha olmos turishini va hisobingizda qancha olmos borligini tekshiring. Keyin yetishmayotgan miqdorni toping.</p>
      <p><b>Yetishmayotgan olmos = skin narxi − mavjud balans.</b></p>
      <p>Natijani paketning jami miqdori bilan solishtiring. Hali olinmagan tadbir sovrinini hisobga kiritmang.</p>
      <h3>Skin 350 olmos tursa</h3>
      <p>Shartli misolda skin narxi 350 olmos, hisobingizda esa 20 olmos bor. Sizga yana 350 − 20 = 330 olmos kerak.</p>
      <CompareTable
        headers={["Paket", "To‘ldirilgandan keyingi balans", "Skin uchun natija"]}
        rows={[
          ["100+10", "130", "220 olmos yetishmaydi"],
          ["310+31", "361", "11 olmos qoladi"],
          ["520+52", "592", "242 olmos qoladi"],
        ]}
      />
      <p>Ushbu uchta variant orasida kerakli miqdorni qoplaydigan eng kichik paket 310+31 bo‘ladi. Hisobingizda 361 olmos yig‘iladi. Skinni olganingizdan keyin 11 olmos qoladi.</p>
      <p>Aynan shu misolda uchta 100+10 paketidan ham 330 olmos chiqadi. Avvalgi 20 olmos bilan hisobingiz 350 ga yetadi. Skinni olganingizdan keyin qoldiq bo‘lmaydi.</p>
      <h3>Yana 342 olmos kerak bo‘lsa</h3>
      <p>Bu safar buyum olishga 342 olmos yetishmayapti deb olaylik. 310+31 paketi 341 olmos beradi. Demak, bitta olmos kamlik qiladi.</p>
      <p>520+52 paketini tanlasangiz, 572 − 342 = 230 olmos ortib qoladi. 310+31 va 100+10 paketlarining yig‘indisi esa 451 olmos bo‘ladi. Buyumni olganingizdan keyin 109 olmos qoladi.</p>
      <p>Xarajat uchun oldindan mablag‘ ajratgan bo‘lsangiz, <Link href="/blog/50-ming-somga-free-fire-olmos">byudjetga qarab Free Fire olmos paketlarini tanlash</Link> usulidan foydalanishingiz mumkin. Har bir variantning jami to‘lovini botdagi amaldagi narxlar bilan hisoblang.</p>
      <h2 id="xariddan-keyin-balansda-qancha-olmos">Xariddan keyin balansda qancha olmos bo‘lishi kerak?</h2>
      <p>Paketdagi jami miqdor balansingiz qancha oshishini bildiradi. Yakuniy balansni topish uchun xariddan oldin hisobingizda turgan olmoslarni ham qo‘shing.</p>
      <p><b>Kutiladigan balans = oldingi balans + paketdagi jami olmos.</b></p>
      <p>Shartli misolda hisobingizda 35 olmos bor. Uchta paketdan birini tanlasangiz, natija quyidagicha chiqadi.</p>
      <CompareTable
        headers={["Paket", "Oldingi balans", "Hisob", "Kutiladigan balans"]}
        rows={[
          ["100+10", "35", "35 + 110", "145"],
          ["310+31", "35", "35 + 341", "376"],
          ["520+52", "35", "35 + 572", "607"],
        ]}
      />
      <p>Jadvaldagi har bir qator alohida xarid misoli. Hisob davomida boshqa olmos kelmagan va mavjud olmoslar sarflanmagan deb olindi.</p>
      <h3>Orada olmos sarflasangiz</h3>
      <p>Aytaylik, balansingizda 35 olmos bor edi. 100+10 paketini oldingiz. Olmos tushgach, o‘yinda 20 olmos sarfladingiz.</p>
      <p>Yakuniy balans 35 + 110 − 20 = 125 olmos bo‘ladi.</p>
      <p>Keyinroq hisobingizni ochganingizda 145 o‘rniga 125 olmos ko‘rasiz. Paket qancha olmos berganini tekshirish uchun sarflagan 20 olmosni ham hisobga qaytarib qo‘shing.</p>
      <p>125 − 35 + 20 = 110 olmos. Demak, paket to‘liq tushgan.</p>
      <p>Tekshiruvni osonlashtirish uchun to‘lovdan oldingi balansni yozib oling. Buyurtma natijasini tekshirib bo‘lguningizcha olmos sarflamasangiz, ikkita ko‘rsatkich orasidagi farqni hisoblash kifoya qiladi.</p>
      <h2 id="100-10-olmos-paketini-somda">100+10 olmos paketini so‘mda qanday sotib olish mumkin?</h2>
      <p>Starstg.uz menyusidagi «Free Fire Olmos» havolasi GemPay’ning Free Fire sahifasini ochadi. Buyurtma Telegram botida beriladi. Oldindan o‘yinchi ID’ingizni tayyorlab, balansingizdagi olmos sonini yozib oling.</p>
      <Steps>
        <Step title={"Free Fire bo‘limini oching"}>saytdagi «Free Fire Olmos» menyusidan yoki <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a> orqali kiring.</Step>
        <Step title={"O‘yin versiyasini tekshiring"}>GemPay global versiyadagi akkauntlarni qo‘llaydi. Vetnam, Tailand va Indoneziya hisoblari qo‘llab-quvvatlanmaydi.</Step>
        <Step title={"UID’ingizni kiriting"}>Free Fire’dagi 9–11 raqamli Player ID’ni yozing. Alohida server maydoni yo‘q.</Step>
        <Step title={"Nikni tekshiring"}>bot ko‘rsatgan o‘yinchi nomini profilingizdagi nom bilan solishtiring. Boshqa nik chiqsa, to‘lovga o‘tmasdan UID’ni qayta tekshiring.</Step>
        <Step title={"Paketni tanlang"}>100+10 yozuvi va so‘mdagi narxga qarang. Tanlangan paket bo‘yicha balansga jami 110 olmos tushishini hisobga oling.</Step>
        <Step title={"To‘lovni tasdiqlang"}>UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning. Tasdiqlashdan oldin oluvchi va yakuniy summani yana bir bor tekshiring.</Step>
      </Steps>
      <p>Olmos odatda taxminan 2 daqiqada o‘yin balansiga tushadi. Xarid uchun parol, SMS kodi yoki Google, Apple va Facebook akkauntlariga kirish ma’lumotlarini hech kimga bermang.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Free Fire olmos paketlari va narxlarini ko‘rish</a></p>
      <p>Birinchi buyurtmangiz bo‘lsa, <Link href="/blog/free-fire-olmos-sotib-olish">Free Fire olmos sotib olish bo‘yicha qo‘llanma</Link> orqali xarid tartibi bilan batafsil tanishishingiz mumkin.</p>
      <h2 id="110-olmos-orniga-100-tushgandek">110 olmos o‘rniga 100 tushgandek ko‘rinsa, nima qilish kerak?</h2>
      <p>Avval o‘yin balansidagi o‘zgarishni hisoblang. Tadbir hisoblagichidagi raqamni alohida tekshiring.</p>
      <p>Masalan, xariddan oldin hisobingizda 40 olmos bo‘lgan, to‘lovdan keyin esa 150 olmos ko‘rinyapti. Boshqa tushum yoki xarajat bo‘lmagan bo‘lsa, 150 − 40 = 110 olmos kelgan. Bu 100+10 paketining to‘liq miqdori.</p>
      <p>Agar balans 40 dan 140 ga ko‘tarilgan bo‘lsa, farq 100 olmos bo‘ladi. Bunday vaziyatda quyidagilarni tekshiring.</p>
      <ul>
        <li>Buyurtmada aynan 100+10 paketi tanlanganini ko‘ring.</li>
        <li>To‘lov tasdiqlanganini tekshiring.</li>
        <li>Buyurtmadagi UID va nikni o‘yin profilingiz bilan solishtiring.</li>
        <li>Olmos kelganidan keyin biror buyumga 10 olmos sarflagan bo‘lsangiz, hisobga kiriting.</li>
        <li>O‘yin balansi bilan tadbir hisoblagichini adashtirmaganingizga ishonch hosil qiling.</li>
      </ul>
      <p>Free Fire MAX’da ham bir xil akkaunt uchun o‘sha UID va umumiy balans ishlatiladi. Free Fire va Free Fire MAX’da ko‘ringan olmoslarni bir-biriga qo‘shib hisoblamang.</p>
      <h3>Farq saqlanib qolsa</h3>
      <p>Qayta to‘lov qilishga shoshilmang. Buyurtma raqami, paket nomi, xariddan oldingi va keyingi balans miqdorini tayyorlab, <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> manziliga yozing.</p>
      <p>Murojaat matnini, masalan, shunday yozishingiz mumkin.</p>
      <Notice label={"Muhim"}>Free Fire uchun 100+10 paketini oldim. Xariddan oldin 40 olmos bor edi, hozir 140 olmos ko‘rinyapti. Orada olmos sarflamadim. Buyurtma raqamini ilova qildim. Tushgan miqdorni tekshirib berishingizni so‘rayman.</Notice>
      <p>Buyurtma bajarilmasa, pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushgan olmos qaytarilmaydi.</p>
      <p>Yangi xaridni rejalashtirayotganda 100+10 uchun 110, 310+31 uchun 341 va 520+52 uchun 572 olmosni hisobga oling. Tadbir sovrinini alohida tekshiring. Paketlarning joriy tarkibi va so‘mdagi narxi <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">GemPay’ning Free Fire bo‘limida</a> ko‘rsatiladi.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: "https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada", label: "Mi compra no apareció en la recarga acumulada – Garena Free Fire" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "100+10 yozilgan paket olsam balansga 100 tushadimi yoki 110?", answer: "GemPay’dagi bu paket hisobingizni 110 olmosga ko‘paytiradi. Shundan 100 tasi asosiy miqdor, 10 tasi paket bonusidir." },
  { question: "310+31 olmos olsam, jami 341 olmos bo‘ladimi?", answer: "Ha, 310 ta asosiy olmos va 31 ta bonus birgalikda 341 olmos beradi. Avvalgi balansingiz ham saqlanib qoladi." },
  { question: "520+52 paketida 572 olmosdan tashqari yana bonus bormi?", answer: "52 ta bonus olmos 572 ning tarkibiga kiradi. Qo‘shimcha tadbir sovrini mavjudligi va uni olish tartibini o‘yinda alohida tekshiring." },
  { question: "100+10 paketini ikki marta olsam, qancha olmos tushadi?", answer: "Ikkala buyurtmada ham shu tarkib ko‘rsatilgan bo‘lsa, hisobingizga jami 220 olmos qo‘shiladi." },
  { question: "Paketdagi +10 faqat birinchi xaridda beriladimi?", answer: "GemPay’da 100+10 deb ko‘rsatilgan paketning o‘zida 10 ta bonus olmos bor. Keyingi buyurtmada ham shu tarkib saqlanganini tekshiring. Birinchi xaridga tegishli alohida aksiya shartlari tasdiqlanmagan." },
  { question: "Paket bonusi top-up tadbiri hisobiga kiradimi?", answer: "Garena’ning jamlanma hisob to‘ldirish haqidagi izohida bu masala aniqlashtirilmagan. Akkauntingizdagi tadbir tavsifidan bonus olmoslarga tegishli bandni qidiring." },
  { question: "Tadbir tugagan bo‘lsa ham 100+10 paketidan 110 olmos olamanmi?", answer: "GemPay’da paket hali ham 100+10 tarkibida taklif qilinayotgan bo‘lsa, uning jami miqdori 110 olmos. Tugagan tadbir sovrinini ushbu hisobga qo‘shmang." },
  { question: "Free Fire MAX uchun ham 100+10 paketini olish mumkinmi?", answer: "Bir xil akkauntdan foydalansangiz, Free Fire va Free Fire MAX’da UID hamda olmos balansi umumiy. Paketdagi 110 olmos bitta hisobga tushadi." },
  { question: "100+10 olmosning bugungi narxini qayerdan bilaman?", answer: "GemPay botining Free Fire bo‘limidan 100+10 paketini tanlang. So‘mdagi amaldagi narxni to‘lovni tasdiqlashdan oldin ko‘rasiz." },
  { question: "Balansga 110 olmos tushdi, lekin tadbir sovrini chiqmadi. Nima qilaman?", answer: "Tadbir muddati, hududga oid talablar va hisobga olinadigan xaridlar ro‘yxatini tekshiring. Balansga to‘liq miqdor kelgani tadbir hisoblagichiga ham 110 olmos yozilganini anglatmaydi." },
];

/* ---------------- RU ---------------- */
function RuAnswer() {
  return <p>При покупке пакета 100+10 через GemPay на баланс Free Fire поступит <b>110 алмазов</b>. Первое число обозначает основное количество алмазов, второе — бонус, который входит в пакет. Дополнительная награда за участие во временном игровом событии зависит от условий самого события.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#free-fireda-100-10-almaz", label: "Что означает «100+10 алмазов» в Free Fire?" },
          { href: "#310-31-va-520-52", label: "Сколько алмазов в пакетах 310+31 и 520+52?" },
          { href: "#paket-bonusi-va-top-up", label: "Чем бонус пакета отличается от награды за пополнение?" },
          { href: "#100-10-olsam-tadbir-hisobiga", label: "Сколько алмазов зачтут в событии за пакет 100+10 — 100 или 110?" },
          { href: "#kerakli-skin-uchun-qaysi-paket", label: "Какого пакета хватит на нужный скин?" },
          { href: "#xariddan-keyin-balansda-qancha-olmos", label: "Сколько алмазов должно быть на балансе после покупки?" },
          { href: "#100-10-olmos-paketini-somda", label: "Как купить пакет 100+10 алмазов за сумы?" },
          { href: "#110-olmos-orniga-100-tushgandek", label: "Что делать, если вместо 110 алмазов пришло только 100?" },
        ]}
      />
      <h2 id="free-fireda-100-10-almaz">Что означает «100+10 алмазов» в Free Fire?</h2>
      <p>В GemPay количество алмазов в пакетах Free Fire указывается с учётом основной части и бонуса. Чтобы узнать, сколько алмазов поступит на ваш счёт, сложите числа по обе стороны от знака «+».</p>
      <p>Разберём состав пакета 100+10.</p>
      <ul>
        <li><b>100 алмазов</b> — основная часть пакета.</li>
        <li><b>10 алмазов</b> — бонус, включённый в пакет.</li>
        <li><b>110 алмазов</b> — общая сумма пополнения игрового баланса.</li>
      </ul>
      <p>Допустим, для покупки предмета в игре вам не хватает ровно 110 алмазов. Пакет 100+10 в GemPay полностью покрывает эту сумму. Искать ещё один пакет ради недостающих 10 алмазов не придётся.</p>
      <p>При выборе пакета легко допустить одну из двух ошибок. Первая — ориентироваться только на число 100 и забыть про бонус. Вторая — прибавить бонус к итоговым 110 алмазам ещё раз и ожидать зачисления 120 алмазов.</p>
      <p>Бонусные 10 алмазов уже входят в общее количество. Когда будете рассчитывать баланс после покупки, прибавьте к нему 110 алмазов один раз.</p>
      <Notice label={"Важно"}>Этот расчёт относится к пакетам, представленным в GemPay. Совпадает ли их состав с предложениями в других магазинах, не подтверждено.</Notice>
      <h2 id="310-31-va-520-52">Сколько алмазов в пакетах 310+31 и 520+52?</h2>
      <p>В пакетах большего размера действует тот же принцип. Сложите основное количество алмазов и бонус. В таблице можно сравнить три пакета GemPay по итоговому количеству алмазов.</p>
      <CompareTable
        headers={["Пакет", "Основные алмазы", "Бонус пакета", "Всего на баланс"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>],
        ]}
      />
      <p><b>Пакет 310+31</b> даёт 310 + 31 = 341 алмаз. Если для покупки в игре вам не хватает 340 алмазов, этого пакета хватит, а на балансе останется один алмаз.</p>
      <p><b>Пакет 520+52</b> содержит 520 основных и 52 бонусных алмаза. Всего вы получите 572 алмаза. Это на 572 − 341 = 231 алмаз больше, чем в пакете 310+31.</p>
      <h3>Если купить несколько маленьких пакетов</h3>
      <p>Предположим, что при оформлении каждого заказа указан один и тот же состав 100+10. Тогда два пакета дадут 110 × 2 = 220 алмазов, а три — 110 × 3 = 330 алмазов.</p>
      <p>Один пакет 310+31 даёт 341 алмаз. Разница между тремя маленькими пакетами и одним пакетом 310+31 составляет 11 алмазов.</p>
      <p>Чтобы узнать, какой вариант обойдётся дешевле, умножьте цену маленького пакета в боте на три и сравните результат с ценой пакета 310+31. По одному лишь количеству алмазов определить стоимость покупки нельзя.</p>
      <p>Сравнить расходы в сумах поможет <Link href="/blog/free-fire-olmos-narxi-110-341-572">руководство по ценам на 110, 341 и 572 алмаза</Link>. Актуальный список пакетов и их стоимость указаны в боте.</p>
      <InlineCta text={"Подбор пакета для игры"} />
      <h2 id="paket-bonusi-va-top-up">Чем бонус пакета отличается от награды за пополнение?</h2>
      <p>В Free Fire могут проходить события, в которых игроки получают награды за пополнение баланса алмазами. Такие события часто называют top-up.</p>
      <p>По надписи 100+10 в GemPay можно определить состав пакета. Чтобы выяснить, полагается ли за эту покупку дополнительная награда в игре, нужно прочитать правила конкретного события.</p>
      <CompareTable
        headers={["Бонус пакета", "Награда за временное событие"]}
        rows={[
          ["Указан в составе пакета в GemPay.", "Указана в описании события в игре."],
          ["В пакет 100+10 входят 10 бонусных алмазов.", "Вид и размер награды зависят от условий события."],
          ["Рассчитывается по составу пакета, выбранного при оформлении заказа.", "Для получения награды нужно выполнить требования события."],
          ["Складывается с основной частью пакета и входит в общую сумму пополнения.", "Учитывается отдельно. Заранее прибавлять её к балансу не стоит."],
          ["Состав пакета проверяют в боте перед покупкой.", "Условия проверяют в описании события на своём аккаунте."],
        ]}
      />
      <p>В <a href={"https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada"} target="_blank" rel="noopener noreferrer">справке Garena о накопительном пополнении</a> говорится, что награда зависит от количества алмазов, приобретённых в течение месяца. Информация проверена 22 декабря 2026 года.</p>
      <p>Доступность описанного в справке события для аккаунтов из Узбекистана не подтверждена. Перед покупкой проверьте, какие события доступны именно на вашем аккаунте.</p>
      <p>Например, ваш друг пополнил баланс и получил дополнительную награду. Прежде чем покупать такой же пакет, посмотрите, есть ли у вас это событие и совпадают ли условия участия.</p>
      <h2 id="100-10-olsam-tadbir-hisobiga">Сколько алмазов зачтут в событии за пакет 100+10 — 100 или 110?</h2>
      <p>При покупке пакета 100+10 в GemPay игровой баланс увеличится на 110 алмазов. Сколько из них засчитает счётчик события, пока неизвестно. В справке Garena о накопительном пополнении не уточняется, как учитываются бонусные алмазы из пакета.</p>
      <h3>Если до следующей награды осталось 110 алмазов</h3>
      <p>Рассмотрим условный пример. Для получения следующей награды за пополнение вам нужно приобрести ещё 110 алмазов. Вы выбрали в GemPay пакет 100+10.</p>
      <p>В зависимости от правил события возможны два варианта расчёта.</p>
      <ul>
        <li>Если учитывается только основная часть пакета, счётчик прибавит 100 алмазов. До награды останется ещё 10.</li>
        <li>Если учитывается и бонус пакета, счётчик прибавит 110 алмазов. В нашем примере этого достаточно для выполнения условия.</li>
      </ul>
      <p>Оба варианта приведены для наглядности. Какой из них применяется в доступном вам событии, нужно выяснить по его правилам в игре.</p>
      <h3>Что проверить перед пополнением ради награды</h3>
      <ul>
        <li>Убедитесь, что событие доступно на вашем аккаунте.</li>
        <li>Посмотрите время его начала и окончания.</li>
        <li>Прочитайте, какие способы пополнения засчитываются.</li>
        <li>Найдите пункт, посвящённый бонусным алмазам.</li>
        <li>Если у события есть счётчик, запишите его показания до покупки.</li>
      </ul>
      <p>Если в правилах нет точной информации об учёте бонуса, не рассчитывайте на «+10» при покупке пакета ради награды.</p>
      <p>Это касается и первого пополнения. Действующие условия акции с дополнительным бонусом за первую покупку для игроков из Узбекистана не подтверждены.</p>
      <h2 id="kerakli-skin-uchun-qaysi-paket">Какого пакета хватит на нужный скин?</h2>
      <p>Сначала посмотрите, сколько алмазов стоит нужный скин в игре и сколько уже есть на вашем балансе. Затем рассчитайте недостающую сумму.</p>
      <p><b>Сколько алмазов не хватает = цена скина − текущий баланс.</b></p>
      <p>Сравните результат с общим количеством алмазов в каждом пакете. Награду за событие, которую вы ещё не получили, в расчёт не включайте.</p>
      <h3>Если скин стоит 350 алмазов</h3>
      <p>Допустим, скин стоит 350 алмазов, а на вашем балансе есть 20. Для покупки потребуется ещё 350 − 20 = 330 алмазов.</p>
      <CompareTable
        headers={["Пакет", "Баланс после пополнения", "Хватит ли на скин"]}
        rows={[
          ["100+10", "130", "Не хватает 220 алмазов"],
          ["310+31", "361", "Останется 11 алмазов"],
          ["520+52", "592", "Останется 242 алмаза"],
        ]}
      />
      <p>Из трёх вариантов самый маленький пакет, которого хватит на покупку, — 310+31. После пополнения на счёте будет 361 алмаз. Когда вы купите скин, останется 11 алмазов.</p>
      <p>В этом же примере можно получить ровно 330 алмазов из трёх пакетов 100+10. Вместе с прежними 20 алмазами на балансе будет 350. После покупки скина остаток составит ноль.</p>
      <h3>Если не хватает 342 алмазов</h3>
      <p>Теперь предположим, что для покупки предмета вам нужно ещё 342 алмаза. Пакет 310+31 даёт 341 алмаз. До нужной суммы не хватит всего одного алмаза.</p>
      <p>Если выбрать пакет 520+52, после покупки предмета останется 572 − 342 = 230 алмазов. А пакеты 310+31 и 100+10 вместе дадут 451 алмаз. В этом случае остаток составит 109 алмазов.</p>
      <p>Если вы заранее определили сумму, которую готовы потратить, пригодится <Link href="/blog/50-ming-somga-free-fire-olmos">руководство по выбору пакетов Free Fire под свой бюджет</Link>. Рассчитайте общую стоимость каждого варианта по актуальным ценам в боте.</p>
      <h2 id="xariddan-keyin-balansda-qancha-olmos">Сколько алмазов должно быть на балансе после покупки?</h2>
      <p>Общее количество алмазов в пакете показывает, на сколько увеличится ваш баланс. Чтобы узнать итоговый остаток, прибавьте к этой сумме алмазы, которые уже были на счёте.</p>
      <p><b>Ожидаемый баланс = прежний баланс + все алмазы из пакета.</b></p>
      <p>Предположим, до покупки у вас было 35 алмазов. Посмотрим, какой баланс получится при выборе каждого из трёх пакетов.</p>
      <CompareTable
        headers={["Пакет", "Прежний баланс", "Расчёт", "Ожидаемый баланс"]}
        rows={[
          ["100+10", "35", "35 + 110", "145"],
          ["310+31", "35", "35 + 341", "376"],
          ["520+52", "35", "35 + 572", "607"],
        ]}
      />
      <p>Каждая строка таблицы — отдельный пример покупки. В расчётах предполагается, что за это время других пополнений и расходов не было.</p>
      <h3>Если вы успели потратить часть алмазов</h3>
      <p>Допустим, на балансе было 35 алмазов. Вы купили пакет 100+10, дождались зачисления и потратили в игре 20 алмазов.</p>
      <p>Итоговый баланс составит 35 + 110 − 20 = 125 алмазов.</p>
      <p>Если проверить счёт позже, вы увидите 125 алмазов вместо ожидаемых 145. Чтобы узнать, сколько алмазов поступило из пакета, учтите и потраченные 20 алмазов.</p>
      <p>125 − 35 + 20 = 110 алмазов. Значит, пакет зачислен полностью.</p>
      <p>Для удобства запишите свой баланс перед оплатой. Если до проверки результата заказа вы ничего не потратите, достаточно будет вычислить разницу между двумя показаниями баланса.</p>
      <h2 id="100-10-olmos-paketini-somda">Как купить пакет 100+10 алмазов за сумы?</h2>
      <p>Пункт «Free Fire Olmos» в меню Starstg.uz открывает страницу Free Fire на сайте GemPay. Сам заказ оформляется в Telegram-боте. Заранее подготовьте свой игровой ID и запишите количество алмазов на балансе.</p>
      <Steps>
        <Step title={"Откройте раздел Free Fire"}>выберите «Free Fire Olmos» в меню сайта или перейдите в <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Проверьте версию игры"}>GemPay поддерживает аккаунты глобальной версии. Аккаунты Вьетнама, Таиланда и Индонезии не поддерживаются.</Step>
        <Step title={"Введите свой UID"}>укажите Player ID из Free Fire, состоящий из 9–11 цифр. Отдельного поля для сервера нет.</Step>
        <Step title={"Сверьте ник"}>сравните имя игрока, которое покажет бот, с именем в вашем игровом профиле. Если ник чужой, вернитесь к проверке UID до оплаты.</Step>
        <Step title={"Выберите пакет"}>найдите обозначение 100+10 и проверьте стоимость в сумах. Этот пакет добавит на игровой баланс 110 алмазов.</Step>
        <Step title={"Подтвердите оплату"}>воспользуйтесь UzCard, HUMO, Click, Uzum Bank или балансом бота GemPay. Перед подтверждением ещё раз проверьте получателя и итоговую сумму.</Step>
      </Steps>
      <p>Обычно алмазы поступают на игровой баланс примерно за 2 минуты. Для покупки никому не передавайте пароль, код из SMS или данные для входа в аккаунты Google, Apple и Facebook.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">Посмотреть пакеты алмазов Free Fire и цены</a></p>
      <p>Если оформляете заказ впервые, подробный порядок действий можно посмотреть в <Link href="/blog/free-fire-olmos-sotib-olish">руководстве по покупке алмазов Free Fire</Link>.</p>
      <h2 id="110-olmos-orniga-100-tushgandek">Что делать, если вместо 110 алмазов пришло только 100?</h2>
      <p>Сначала посчитайте, на сколько изменился игровой баланс. Показания счётчика события проверьте отдельно.</p>
      <p>Например, до покупки на счёте было 40 алмазов, а после оплаты стало 150. Если других поступлений и расходов не было, вы получили 150 − 40 = 110 алмазов. Это полный объём пакета 100+10.</p>
      <p>Если баланс вырос с 40 до 140 алмазов, разница составляет 100. В такой ситуации проверьте несколько деталей.</p>
      <ul>
        <li>Убедитесь, что в заказе указан именно пакет 100+10.</li>
        <li>Проверьте, подтверждена ли оплата.</li>
        <li>Сверьте UID и ник в заказе с данными игрового профиля.</li>
        <li>Если после пополнения вы потратили 10 алмазов на предмет в игре, учтите этот расход.</li>
        <li>Убедитесь, что смотрите на игровой баланс и не перепутали его со счётчиком события.</li>
      </ul>
      <p>В Free Fire и Free Fire MAX у одного аккаунта общий UID и единый баланс. Складывать количество алмазов, которое вы видите в двух версиях игры, не нужно.</p>
      <h3>Если расхождение осталось</h3>
      <p>Не спешите платить повторно. Подготовьте номер заказа, название пакета, баланс до и после покупки и напишите в <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p>Можно воспользоваться таким примером обращения.</p>
      <Notice label={"Важно"}>Купил пакет 100+10 для Free Fire. До покупки на балансе было 40 алмазов, сейчас отображается 140. За это время алмазы не тратил. Номер заказа прилагаю. Пожалуйста, проверьте, сколько алмазов поступило на счёт.</Notice>
      <p>Если заказ не выполнен, деньги возвращаются в полном объёме в течение 3 рабочих дней. Уже зачисленные на игровой счёт алмазы возврату не подлежат.</p>
      <p>При расчёте следующего пополнения ориентируйтесь на 110 алмазов для пакета 100+10, 341 для 310+31 и 572 для 520+52. Награды за события учитывайте отдельно. Актуальный состав пакетов и стоимость в сумах указаны в <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">разделе Free Fire в боте GemPay</a>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: "https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada", label: "Mi compra no apareció en la recarga acumulada – Garena Free Fire" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Если купить пакет 100+10, на баланс придёт 100 или 110 алмазов?", answer: "В GemPay такой пакет пополнит счёт на 110 алмазов. В эту сумму входят 100 основных и 10 бонусных алмазов." },
  { question: "Если купить 310+31, я получу 341 алмаз?", answer: "Да, вместе с 31 бонусным алмазом пакет даёт 341 алмаз. Они прибавятся к тому количеству, которое уже есть на счёте." },
  { question: "В пакете 520+52 есть ещё какой-то бонус сверх 572 алмазов?", answer: "Все 52 бонусных алмаза уже учтены в числе 572. Доступность дополнительной награды за событие и условия её получения проверяйте отдельно в игре." },
  { question: "Сколько алмазов придёт, если дважды купить 100+10?", answer: "Если в обоих заказах указан одинаковый состав пакета, в общей сложности на баланс поступит 220 алмазов." },
  { question: "Бонус +10 дают только за первое пополнение?", answer: "В GemPay эти 10 алмазов входят в состав пакета с обозначением 100+10. При следующем заказе проверьте, сохранился ли такой состав. Условия отдельной акции за первое пополнение не подтверждены." },
  { question: "Засчитываются ли бонусные алмазы в событии top-up?", answer: "В справке Garena о накопительном пополнении этот вопрос не уточняется. Поищите пункт о бонусных алмазах в правилах события на своём аккаунте." },
  { question: "Получу ли я 110 алмазов за пакет 100+10, если событие уже закончилось?", answer: "Если в GemPay по-прежнему указан состав 100+10, общее количество алмазов в пакете составляет 110. Награду за завершившееся событие к этой сумме не прибавляйте." },
  { question: "Можно ли купить пакет 100+10 для Free Fire MAX?", answer: "Если вы используете один аккаунт, в Free Fire и Free Fire MAX у вас общий UID и баланс алмазов. Все 110 алмазов поступят на единый счёт." },
  { question: "Где посмотреть сегодняшнюю цену 100+10 алмазов?", answer: "Откройте раздел Free Fire в боте GemPay и выберите пакет 100+10. Актуальную стоимость в сумах вы увидите до подтверждения оплаты." },
  { question: "На баланс пришло 110 алмазов, но награды за событие нет. Что делать?", answer: "Проверьте сроки события, требования к региону и перечень пополнений, которые участвуют в акции. Даже если пакет поступил полностью, счётчик события может учитывать другое количество алмазов." },
];

/* ---------------- EN ---------------- */
function EnAnswer() {
  return <p>GemPay’s 100+10 Free Fire pack gives you <b>110 diamonds in total</b>. The first number represents the 100 base diamonds, and the second represents the 10 bonus diamonds included in the pack. Any extra rewards from a limited-time in-game event depend on that event’s rules.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#free-fireda-100-10-almaz", label: "What does 100+10 mean in Free Fire?" },
          { href: "#310-31-va-520-52", label: "How many diamonds do the 310+31 and 520+52 packs give you?" },
          { href: "#paket-bonusi-va-top-up", label: "How is a pack bonus different from a top-up event reward?" },
          { href: "#100-10-olsam-tadbir-hisobiga", label: "Does a 100+10 pack count as 100 or 110 diamonds toward an event?" },
          { href: "#kerakli-skin-uchun-qaysi-paket", label: "Which diamond pack is enough for the skin you want?" },
          { href: "#xariddan-keyin-balansda-qancha-olmos", label: "What should your diamond balance be after a top-up?" },
          { href: "#100-10-olmos-paketini-somda", label: "How do you buy a 100+10 diamond pack in Uzbek soums?" },
          { href: "#110-olmos-orniga-100-tushgandek", label: "What if you seem to have received 100 diamonds instead of 110?" },
        ]}
      />
      <h2 id="free-fireda-100-10-almaz">What does 100+10 mean in Free Fire?</h2>
      <p>GemPay lists Free Fire diamond packs with a base amount and a bonus. Add the numbers on either side of the plus sign to find out how many diamonds the pack adds to your account.</p>
      <p>Here’s how the 100+10 pack breaks down.</p>
      <ul>
        <li><b>100 diamonds</b> — the base amount in the pack.</li>
        <li><b>10 diamonds</b> — the bonus included in the pack.</li>
        <li><b>110 diamonds</b> — the total added to your balance.</li>
      </ul>
      <p>Suppose you need exactly 110 more diamonds to buy an item in Free Fire. GemPay’s 100+10 pack covers the full amount. You won’t need another pack for those last 10 diamonds.</p>
      <p>There are two easy mistakes to make when reading the pack name. You might look at the first number and count only 100 diamonds. Or you might add the bonus to the total of 110 a second time and expect 120 diamonds.</p>
      <p>The 10 bonus diamonds are already included in the total of 110. When calculating your balance after the purchase, add 110 just once.</p>
      <Notice label={"Important"}>These calculations apply to the packs listed by GemPay. Packs offered elsewhere may have different contents.</Notice>
      <h2 id="310-31-va-520-52">How many diamonds do the 310+31 and 520+52 packs give you?</h2>
      <p>The same calculation works for larger packs. Add the base diamonds and the bonus to compare the total amount you’ll receive from each GemPay pack.</p>
      <CompareTable
        headers={["Pack", "Base diamonds", "Pack bonus", "Total added to balance"]}
        rows={[
          ["100+10", "100", "10", <span key="r0c3"><b>110</b></span>],
          ["310+31", "310", "31", <span key="r1c3"><b>341</b></span>],
          ["520+52", "520", "52", <span key="r2c3"><b>572</b></span>],
        ]}
      />
      <p>The <b>310+31 pack</b> gives you 310 + 31 = 341 diamonds. If you need another 340 diamonds for an in-game purchase, this pack covers it with one diamond left over.</p>
      <p>The <b>520+52 pack</b> includes 520 base diamonds and 52 bonus diamonds. That brings the total to 572, which is 572 − 341 = 231 more diamonds than the 310+31 pack.</p>
      <h3>What if you buy several smaller packs?</h3>
      <p>Suppose each order still lists the 100+10 pack with the same contents. Two packs would give you 110 × 2 = 220 diamonds, while three would give you 110 × 3 = 330 diamonds.</p>
      <p>A single 310+31 pack gives you 341 diamonds. That’s 11 more than you’d get from three smaller packs.</p>
      <p>To find out which option costs less, multiply the current price of the small pack in the bot by three. Compare that amount with the price of the 310+31 pack. The number of diamonds alone won’t tell you which purchase is cheaper.</p>
      <p>The <Link href="/blog/free-fire-olmos-narxi-110-341-572">guide to prices for 110, 341 and 572 diamonds</Link> explains how to compare costs in Uzbek soums. Check the bot for the current selection of packs and prices.</p>
      <InlineCta text={"Find a game pack"} />
      <h2 id="paket-bonusi-va-top-up">How is a pack bonus different from a top-up event reward?</h2>
      <p>Free Fire may run events that offer rewards for adding diamonds to your account. Players often call these “top-up events.”</p>
      <p>The 100+10 label on GemPay tells you what’s included in the pack. To find out whether the purchase also earns an in-game reward, you’ll need to read the rules for the specific event.</p>
      <CompareTable
        headers={["Pack bonus", "Limited-time event reward"]}
        rows={[
          ["Listed as part of the pack on GemPay.", "Described in the in-game event details."],
          ["The 100+10 pack includes 10 bonus diamonds.", "The event rules determine the type and amount of the reward."],
          ["Calculated from the contents shown for the pack you select on each order.", "Requires you to meet the event’s eligibility conditions."],
          ["Added to the base diamonds to give you the pack total.", "Calculated separately. Leave it out of your expected balance until you receive it."],
          ["Check the pack details in the bot before ordering.", "Check the event rules on your Free Fire account."],
        ]}
      />
      <p>Garena’s <a href={"https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada"} target="_blank" rel="noopener noreferrer">explanation of cumulative top-up events</a> describes an event that awards rewards based on how many diamonds players purchase during the month. This information was checked on December 22, 2026.</p>
      <p>The availability of the event described in that article hasn’t been confirmed for accounts in Uzbekistan. Check which events are available on your own account before making a purchase.</p>
      <p>For example, a friend might have received an extra reward after topping up. Before choosing the same pack, check whether you have access to the same event and whether the conditions match.</p>
      <h2 id="100-10-olsam-tadbir-hisobiga">Does a 100+10 pack count as 100 or 110 diamonds toward an event?</h2>
      <p>GemPay’s pack adds 110 diamonds to your balance. How many diamonds the event counter will record is unclear. Garena’s explanation of cumulative top-ups doesn’t specify how pack bonuses count toward event progress.</p>
      <h3>If you need 110 more diamonds to earn a reward</h3>
      <p>Imagine you need to top up another 110 diamonds to reach the next event reward. You select the 100+10 pack on GemPay.</p>
      <p>Depending on the event rules, there are two possible calculations.</p>
      <ul>
        <li>If only the base amount counts, the event records 100 diamonds. You’re still 10 diamonds short of the reward.</li>
        <li>If the pack bonus also counts, the event records 110 diamonds. You’ve reached the target in this example.</li>
      </ul>
      <p>These are hypothetical examples of how the calculation could work. Check the rules of the event on your account to see which applies.</p>
      <h3>What to check before topping up for an event</h3>
      <ul>
        <li>Make sure the event is available on your account.</li>
        <li>Check the start and end times.</li>
        <li>Read which types of top-ups qualify.</li>
        <li>Look for a rule that specifically mentions bonus diamonds.</li>
        <li>If the event has a progress counter, note the current figure before paying.</li>
      </ul>
      <p>If the rules don’t explain whether bonus diamonds count, avoid relying on the “+10” alone to reach the reward target.</p>
      <p>The same advice applies to your first top-up. The current terms of any separate first-purchase bonus for players in Uzbekistan haven’t been confirmed.</p>
      <h2 id="kerakli-skin-uchun-qaysi-paket">Which diamond pack is enough for the skin you want?</h2>
      <p>First, check the skin’s price in Free Fire and your current diamond balance. Then calculate how many more diamonds you need.</p>
      <p><b>Diamonds needed = skin price − current balance.</b></p>
      <p>Compare the result with the total number of diamonds in each pack. Leave out any event rewards you haven’t received yet.</p>
      <h3>If the skin costs 350 diamonds</h3>
      <p>Suppose the skin costs 350 diamonds and you already have 20. You need another 350 − 20 = 330 diamonds.</p>
      <CompareTable
        headers={["Pack", "Balance after top-up", "Result for the skin purchase"]}
        rows={[
          ["100+10", "130", "220 diamonds short"],
          ["310+31", "361", "11 diamonds left"],
          ["520+52", "592", "242 diamonds left"],
        ]}
      />
      <p>Of these three options, 310+31 is the smallest single pack that covers the amount you need. Your balance reaches 361 diamonds, leaving you with 11 after you buy the skin.</p>
      <p>In this example, three 100+10 packs would also give you the 330 diamonds you need. Together with your existing 20 diamonds, that brings your balance to exactly 350. You’d have no diamonds left after buying the skin.</p>
      <h3>If you need another 342 diamonds</h3>
      <p>Now suppose you’re 342 diamonds short of buying an item. The 310+31 pack gives you 341 diamonds, leaving you just one diamond short.</p>
      <p>With the 520+52 pack, you’d have 572 − 342 = 230 diamonds left after the purchase. Combining a 310+31 pack with a 100+10 pack would give you 451 diamonds, leaving you with 109.</p>
      <p>If you’ve set a spending limit, the <Link href="/blog/50-ming-somga-free-fire-olmos">guide to choosing Free Fire diamond packs on a budget</Link> can help you compare options. Use the current prices in the bot to calculate the total cost of each combination.</p>
      <h2 id="xariddan-keyin-balansda-qancha-olmos">What should your diamond balance be after a top-up?</h2>
      <p>The pack total tells you how much your balance should increase. To calculate your expected balance after the purchase, include the diamonds you already had.</p>
      <p><b>Expected balance = previous balance + total diamonds in the pack.</b></p>
      <p>Suppose you start with 35 diamonds. Here’s what your balance would look like after buying any one of the three packs.</p>
      <CompareTable
        headers={["Pack", "Previous balance", "Calculation", "Expected balance"]}
        rows={[
          ["100+10", "35", "35 + 110", "145"],
          ["310+31", "35", "35 + 341", "376"],
          ["520+52", "35", "35 + 572", "607"],
        ]}
      />
      <p>Each row represents a separate purchase. The calculations assume you haven’t spent any diamonds or received diamonds from another source in the meantime.</p>
      <h3>If you spend diamonds before checking your balance</h3>
      <p>Say you had 35 diamonds and bought the 100+10 pack. After the diamonds arrived, you spent 20 on an in-game item.</p>
      <p>Your final balance would be 35 + 110 − 20 = 125 diamonds.</p>
      <p>When you check your account later, you’ll see 125 diamonds instead of the expected 145. To work out how many diamonds the pack delivered, add the 20 you spent back into your calculation.</p>
      <p>125 − 35 + 20 = 110 diamonds. The full pack arrived.</p>
      <p>For an easier check, write down your balance before paying. If you wait until you’ve verified the top-up before spending any diamonds, you’ll only need to subtract your previous balance from your new one.</p>
      <h2 id="100-10-olmos-paketini-somda">How do you buy a 100+10 diamond pack in Uzbek soums?</h2>
      <p>The “Free Fire Olmos” menu link on Starstg.uz opens GemPay’s Free Fire page. You place your order through the Telegram bot. Have your Player ID ready and note your current diamond balance before you start.</p>
      <Steps>
        <Step title={"Open the Free Fire section"}>use the “Free Fire Olmos” menu link on the website or open <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">@Gempayuz_bot</a>.</Step>
        <Step title={"Check your game version"}>GemPay supports accounts on the global version. Accounts from Vietnam, Thailand and Indonesia aren’t supported.</Step>
        <Step title={"Enter your UID"}>type your 9–11 digit Free Fire Player ID. There’s no separate server field.</Step>
        <Step title={"Verify your nickname"}>compare the player name shown by the bot with the name on your game profile. If the names differ, check your UID again before paying.</Step>
        <Step title={"Select the pack"}>look for the 100+10 label and check the price in Uzbek soums. This pack adds a total of 110 diamonds to your balance.</Step>
        <Step title={"Confirm payment"}>pay using UzCard, HUMO, Click, Uzum Bank or your GemPay bot balance. Double-check the recipient and final amount before confirming.</Step>
      </Steps>
      <p>Diamonds usually arrive in your game account in about 2 minutes. Never share your password, SMS verification code or Google, Apple or Facebook login details with anyone to complete a purchase.</p>
      <p><a href={"https://www.gempay.uz/oyinlar/free-fire"} target="_blank" rel="noopener noreferrer">View Free Fire diamond packs and prices</a></p>
      <p>If this is your first purchase, the <Link href="/blog/oyin-hisobini-toldirish">game account top-up guide</Link> covers the basics of placing an order and checking the recipient’s details.</p>
      <h2 id="110-olmos-orniga-100-tushgandek">What if you seem to have received 100 diamonds instead of 110?</h2>
      <p>Start by calculating the change in your in-game diamond balance. Check the event progress counter separately.</p>
      <p>For example, suppose you had 40 diamonds before paying and now see 150. If you haven’t received or spent any other diamonds, the increase is 150 − 40 = 110 diamonds. That’s the full amount included in the 100+10 pack.</p>
      <p>If your balance went from 40 to 140, the increase is 100 diamonds. Here’s what to check.</p>
      <ul>
        <li>Confirm that your order lists the 100+10 pack.</li>
        <li>Make sure the payment was confirmed.</li>
        <li>Compare the UID and nickname on the order with your game profile.</li>
        <li>Account for any purchases you made after the top-up, such as an item costing 10 diamonds.</li>
        <li>Make sure you’re looking at your diamond balance rather than the event progress counter.</li>
      </ul>
      <p>Free Fire and Free Fire MAX share the same UID and diamond balance when you use the same account. Avoid adding together the diamonds displayed in the two games.</p>
      <h3>If the numbers still don’t match</h3>
      <p>Hold off on making another payment. Gather your order number, pack name and diamond balances before and after the purchase. Send those details to <a href={"https://t.me/StarsPaymeeSupport"} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>.</p>
      <p>You can use a message like this.</p>
      <Notice label={"Important"}>I bought the 100+10 diamond pack for Free Fire. My balance was 40 diamonds before the purchase and now shows 140. I haven’t spent any diamonds in between. I’ve included my order number. Could you check how many diamonds were delivered?</Notice>
      <p>If the order isn’t fulfilled, you’ll receive a full refund within 3 business days. Diamonds already credited to your account are non-refundable.</p>
      <p>When planning your next purchase, count 110 diamonds for 100+10, 341 for 310+31 and 572 for 520+52. Check any event rewards separately. <a href={"https://t.me/Gempayuz_bot?start=g_freefire_global"} target="_blank" rel="noopener noreferrer">GemPay’s Free Fire section</a> shows the current pack contents and prices in Uzbek soums.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: "https://ffsoporte.garena.com/hc/es-419/articles/360031231792-Mi-compra-no-apareci%C3%B3-en-la-recarga-acumulada", label: "Mi compra no apareció en la recarga acumulada – Garena Free Fire" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "Will a 100+10 pack add 100 or 110 diamonds to my balance?", answer: "GemPay’s 100+10 pack increases your balance by 110 diamonds. That includes 100 base diamonds and a bonus of 10." },
  { question: "Do I get 341 diamonds if I buy the 310+31 pack?", answer: "Yes. The 310 base diamonds and 31 bonus diamonds add up to 341. You also keep the diamonds you already had." },
  { question: "Does the 520+52 pack give me a bonus on top of 572 diamonds?", answer: "The 52 bonus diamonds are already included in the 572 total. Check the game separately for any additional event rewards and their requirements." },
  { question: "How many diamonds will I get if I buy 100+10 twice?", answer: "If both orders show the same 100+10 pack contents, the two purchases will add 220 diamonds to your account." },
  { question: "Is the +10 bonus only available on my first purchase?", answer: "The 10 bonus diamonds are part of the pack GemPay lists as 100+10. Check that the same contents are listed when you order again. The terms of any separate first-purchase promotion haven’t been confirmed." },
  { question: "Do bonus diamonds count toward Free Fire top-up events?", answer: "Garena’s explanation of cumulative top-ups doesn’t settle this question. Look for a section about bonus diamonds in the event rules on your account." },
  { question: "Will I still get 110 diamonds after a top-up event ends?", answer: "If GemPay still lists the pack as 100+10, its total is 110 diamonds. Leave any rewards from the expired event out of your calculation." },
  { question: "Can I buy the 100+10 pack for Free Fire MAX?", answer: "Free Fire and Free Fire MAX share your UID and diamond balance when you use the same account. The 110 diamonds go into that shared balance." },
  { question: "Where can I check today’s price for 100+10 diamonds?", answer: "Select the 100+10 pack in the Free Fire section of the GemPay bot. You’ll see the current price in Uzbek soums before confirming payment." },
  { question: "I received 110 diamonds but didn’t get the event reward. What should I do?", answer: "Check the event dates, regional requirements and list of eligible purchases. Receiving all 110 diamonds in your balance doesn’t necessarily mean the event counter credited all 110 toward your reward." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 288,
  slug: SLUG,
  category: "O‘yinlar",
  type: "howto",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  keywords: ["100+10 almaz nima","Free Fire 100+10 olmos nima","100+10 olmos jami qancha","310+31 olmos","520+52 ff diamond","Free Fire paket bonusi","Free Fire top up tadbiri","100+10 алмазов фри фаер что значит","310+31 алмазов сколько придет","520+52 алмазов Free Fire","бонус за пополнение Free Fire","учитываются ли бонусные алмазы в событии"],
  howToSteps: [
    { name: "Free Fire bo‘limini oching", text: "saytdagi «Free Fire Olmos» menyusidan yoki @Gempayuz_bot orqali kiring." },
    { name: "O‘yin versiyasini tekshiring", text: "GemPay global versiyadagi akkauntlarni qo‘llaydi. Vetnam, Tailand va Indoneziya hisoblari qo‘llab-quvvatlanmaydi." },
    { name: "UID’ingizni kiriting", text: "Free Fire’dagi 9–11 raqamli Player ID’ni yozing. Alohida server maydoni yo‘q." },
    { name: "Nikni tekshiring", text: "bot ko‘rsatgan o‘yinchi nomini profilingizdagi nom bilan solishtiring. Boshqa nik chiqsa, to‘lovga o‘tmasdan UID’ni qayta tekshiring." },
    { name: "Paketni tanlang", text: "100+10 yozuvi va so‘mdagi narxga qarang. Tanlangan paket bo‘yicha balansga jami 110 olmos tushishini hisobga oling." },
    { name: "To‘lovni tasdiqlang", text: "UzCard, HUMO, Click, Uzum Bank yoki GemPay bot balansidan foydalaning. Tasdiqlashdan oldin oluvchi va yakuniy summani yana bir bor tekshiring." },
  ],
  locales: {
    uz: {
      title: "Free Fire’da «100+10 almaz nima»? Jami 110 olmosmi?",
      excerpt: "GemPay’dagi 100+10 paketi balansga jami 110 olmos qo‘shadi. 310+31 va 520+52 paketlarini hisoblash, paket bonusini tadbir sovrinidan ajratish va balansni tekshirish tartibi.",
      metaTitle: "Free Fire’da «100+10 almaz nima»? Jami 110 olmosmi?",
      metaDescription: "GemPay’dagi 100+10 paketi balansga jami 110 olmos qo‘shadi. 310+31 va 520+52 paketlarini hisoblash, paket bonusini tadbir sovrinidan ajratish va balansni…",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      ctaHeading: "O‘yin uchun paket tanlash",
      ctaBody: "O‘yin nomi, hudud va o‘yinchi ID’sini tekshiring. Kerakli paket borligini botdan aniqlang.",
      faq: faqUz,
    },
    ru: {
      title: "Что значит «100+10 алмазов» в Free Fire?",
      excerpt: "Пакет 100+10 в GemPay даёт 110 алмазов на баланс Free Fire. Разбираем расчёт пакетов 310+31 и 520+52, разницу между бонусом и наградой за пополнение, а также проверку баланса.",
      metaTitle: "Что значит «100+10 алмазов» в Free Fire?",
      metaDescription: "Пакет 100+10 в GemPay даёт 110 алмазов на баланс Free Fire. Разбираем расчёт пакетов 310+31 и 520+52, разницу между бонусом и наградой за пополнение, а также…",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      ctaHeading: "Подбор пакета для игры",
      ctaBody: "Проверьте название игры, регион и ID игрока. Уточните доступность пакета в боте.",
      faq: faqRu,
    },
    en: {
      title: "What does 100+10 mean in Free Fire? Is it 110 diamonds?",
      excerpt: "GemPay’s 100+10 pack adds 110 diamonds to your Free Fire balance. Learn how the 310+31 and 520+52 packs add up, how to check your balance and how event rewards work.",
      metaTitle: "What does 100+10 mean in Free Fire? Is it 110 diamonds?",
      metaDescription: "GemPay’s 100+10 pack adds 110 diamonds to your Free Fire balance. Learn how the 310+31 and 520+52 packs add up, how to check your balance and how event…",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      ctaHeading: "Find a game pack",
      ctaBody: "Check the game, region and player ID. Look up the available packs in the bot.",
      faq: faqEn,
    },
  },
};
