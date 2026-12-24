import { Link } from "@/i18n/navigation";
import { CompareTable, InlineCta, Notice, Sources, Step, Steps, Toc } from "@/components/blog/aeo-blocks";
import type { AeoPost, HowToStep } from "@/lib/blog-aeo/types";

const SLUG = "nft-ijara-click-payme-orqali-tolash";

/**
 * NFT gift ijarasi: Click, Payme yoki QR bilan to‘lash
 *
 * Qo‘lda yozilgan (2026-12-24).
 * Niyat: gift ijarasini so‘mda to‘lamoqchi odam usulni tanlash, to‘lash va giftni profilida ko‘rishgacha bo‘lgan yo‘lni bilmoqchi.
 *
 * FAKTLAR TEKSHIRILGAN (2026-12-24):
 *   Ijara, to‘lov va uzaytirish ekranlari: web.starstg.uz (jonli matnlar, uch tilda) va to‘lov usullari ro‘yxati
 *   https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/
 *   https://help.payme.uz/cheki/
 *   https://click.uz/ru/faq
 */

const PAYME_QR = "https://help.payme.uz/oplata-na-mestakh/oplata-po-qr-kodu/";
const PAYME_RECEIPTS = "https://help.payme.uz/cheki/";
const CLICK_FAQ = "https://click.uz/ru/faq";
const SUPPORT = "https://t.me/StarsPaymeeSupport";

/* ---------------- UZ ---------------- */
const stepsUz: HowToStep[] = [
  { name: "Giftni tanlang", text: "Do‘konning bosh sahifasida «Gift ijara»ni bosing. Katalogda har bir giftning bir kunlik narxi yozilgan." },
  { name: "Kunlarni belgilang", text: "«1 oy», «3 oy», «MAX» yoki «Boshqa muddat»ni bosing. «Jami» qatori shunga qarab o‘zgaradi." },
  { name: "VPN’ni o‘chiring", text: "Click va Payme faqat O‘zbekiston internetidan ishlaydi. Telefon vaqti ham avtomatik turgan bo‘lsin." },
  { name: "To‘lov usulini tanlang", text: "«To‘lov usulini tanlang» ro‘yxatidan Click yoki Payme’ni bosing va yakuniy summani o‘qing." },
  { name: "Ilovada tasdiqlang", text: "Ochilgan to‘lov sahifasida kartangizni tanlang va to‘lovni tasdiqlang." },
  { name: "Do‘konga qayting", text: "Holat o‘zi yangilanadi. O‘zgarmasa, sahifani pastga torting." },
];

function UzAnswer() {
  return <p><b>NFT gift ijarasini so‘mda to‘laysiz, kripto hamyon kerak emas.</b> Do‘konda QR-kod, Uzcard/Humo o‘tkazmasi, Click, Payme, Uzum va Paynet bor. QR va karta o‘tkazmasida qo‘shimcha haq olinmaydi. Birinchi ijarada Telegram profilingizni bir marta ulaysiz. Pul tushgach, gift odatda bir-ikki daqiqada profilingizda chiqadi.</p>;
}

function UzBody() {
  return (
    <>
      <Toc
        label={"Mundarija"}
        items={[
          { href: "#usullar", label: "Gift ijarasini qaysi usulda to‘lasa bo‘ladi?" },
          { href: "#profil", label: "To‘lovdan oldin: profilni bir marta ulang" },
          { href: "#click", label: "Click yoki Payme bilan to‘lash: 6 qadam" },
          { href: "#qr", label: "QR-kodni o‘sha telefonning o‘zida qanday skanerlayman?" },
          { href: "#jami", label: "«Jami» qatori nimadan yig‘iladi?" },
          { href: "#keyin", label: "To‘lovdan keyin nima bo‘ladi?" },
          { href: "#muammo", label: "Pul yechildi, gift chiqmadi: nima qilaman?" },
          { href: "#uzaytirish", label: "Muddat tugayapti: ijarani uzaytirsa bo‘ladimi?" },
        ]}
      />
      <h2 id="usullar">Gift ijarasini qaysi usulda to‘lasa bo‘ladi?</h2>
      <p>Ijara narxi do‘konda so‘mda turadi. TON sotib olish yoki kripto hamyon ochish shart emas. To‘lov oynasida quyidagi usullar chiqadi:</p>
      <CompareTable
        headers={["Usul", "Qo‘shimcha haq", "Nimaga e’tibor berasiz"]}
        rows={[
          ["QR-kod", "Yo‘q", "Faqat Uzcard yoki Humo, summa aynan yoziladi"],
          ["Uzcard / Humo o‘tkazma", "Yo‘q", "Ko‘rsatilgan summadan bir so‘m ham farq qilmasin"],
          ["Click, Payme", "Bor", "Faqat O‘zbekiston internetidan, VPN o‘chiq"],
          ["Uzum Bank, Paynet", "Bor", "To‘lov o‘sha ilovaning ichida tasdiqlanadi"],
          ["Do‘kondagi balans", "Yo‘q", "Balansda pul yetarli bo‘lsin"],
        ]}
      />
      <p>Qo‘shimcha haqni o‘zingiz hisoblab o‘tirmaysiz: usulni bosganingizda yakuniy summa ekranda chiqadi. Tejamoqchi bo‘lsangiz, avval QR yoki karta o‘tkazmasini tanlab, summani solishtiring.</p>
      <h3>Qaysi birini tanlagan ma’qul?</h3>
      <ul>
        <li>Eng arzoni kerak: QR-kod yoki kartadan o‘tkazma.</li>
        <li>Click yoki Payme’ga o‘rgangansiz, tezroq bo‘lsin: o‘sha ilovani bosing, qo‘shimcha haqini ekranda ko‘rasiz.</li>
        <li>Oldingi buyurtmadan pul qaytgan: avval balansdagi pulni ishlating.</li>
      </ul>
      <h2 id="profil">To‘lovdan oldin: profilni bir marta ulang</h2>
      <p>Do‘kon giftni qaysi akkauntga qo‘yishni bilishi kerak. Shuning uchun birinchi ijarada Telegram profilingizni ulaysiz. Keyingi safar bu qadam qaytarilmaydi.</p>
      <ul>
        <li>Gift sahifasida «Profilni ulab davom etish» tugmasini bosing.</li>
        <li>«Havolani ochish»ni darhol bosing: havola bor-yo‘g‘i 1 daqiqa ishlaydi.</li>
        <li>Telegram «Log in to fragment.com» deb so‘raydi. Tasdiqlang va do‘konga qayting.</li>
      </ul>
      <p>Fragment — kolleksion giftlar aylanadigan maydon, ijara ham u orqali rasmiylashadi. Do‘kon sizdan Telegram paroli yoki kirish kodini so‘ramaydi. Ulanish shifrlangan holda saqlanadi, uni istagan paytda uzib qo‘yasiz.</p>
      <Notice label={"Ehtiyot bo‘ling"}>Fragment’ga kirish so‘rovini faqat do‘kondan o‘zingiz boshlagan bo‘lsangiz tasdiqlang. Notanish odam yuborgan xuddi shunday havola unga Fragment hisobingizni ochib beradi.</Notice>
      <InlineCta text={"Gift ijarasini do‘kondan oching"} product={{ kind: "open" }} />
      <h2 id="click">Click yoki Payme bilan to‘lash: 6 qadam</h2>
      <Steps>
        {stepsUz.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>To‘lov uchun qolgan vaqt sahifada sanab turadi. U tugab qolsa, eski oynada to‘lamang, yangi buyurtma oching. Giftni shu orada boshqa odam olgan bo‘lishi ham mumkin.</p>
      <h2 id="qr">QR-kodni o‘sha telefonning o‘zida qanday skanerlayman?</h2>
      <p>QR ham, bank ilovasi ham bitta telefonda bo‘lsa, kamera yordam bermaydi. Rasmni saqlab, ilova ichidan ochasiz:</p>
      <Steps>
        <Step title={"Rasmni saqlang"}>To‘lov sahifasida «QR’ni saqlash» tugmasini bosing. Kod galereyangizga tushadi.</Step>
        <Step title={"Bank ilovasida skanerni oching"}>Click, Payme, Uzum yoki bankingiz ilovasi to‘g‘ri keladi. <a href={PAYME_QR} target="_blank" rel="noopener noreferrer">Payme’da</a> skaner bosh menyuda turadi.</Step>
        <Step title={"Galereyadan tanlang"}>Kamera o‘rniga rasm tanlash belgisini bosing va saqlangan QR’ni ko‘rsating.</Step>
        <Step title={"Summani aynan yozing"}>Tizim buyurtmangizni summa orqali taniydi. 45 312 so‘m yozilgan bo‘lsa, 45 000 yoki 45 500 yubormang.</Step>
        <Step title={"Tasdiqlang va chekni saqlang"}>Pul yetib kelishi bilan buyurtma o‘zi tasdiqlanadi.</Step>
      </Steps>
      <p>Har bir QR bitta buyurtmaniki. Kechagi rasm bilan bugungi ijarani to‘lab bo‘lmaydi.</p>
      <h3>Kartadan o‘tkazma qilsangiz</h3>
      <p>Buyurtma sahifasida karta raqami va aniq summa chiqadi. Ikkalasini nusxalab, bank ilovangizdan o‘tkazing. Karta raqamini har safar o‘z buyurtmangizdan oling: chatda kimdir yuborgan raqamga pul o‘tkazmang, u do‘konniki bo‘lmasligi mumkin.</p>
      <h2 id="jami">«Jami» qatori nimadan yig‘iladi?</h2>
      <p>Katalogdagi narx bir kun uchun. Unga ikki narsa qo‘shiladi: kunlar soni va «Bir martalik ustama». Ustama blokcheyndagi o‘tkazma xarajatini qoplaydi, shuning uchun u bir kunga ham, bir oyga ham bir marta olinadi.</p>
      <ul>
        <li>kunlik narx × kunlar soni + bir martalik ustama = «Jami»</li>
        <li>«Jami» + to‘lov usulining qo‘shimcha haqi = kartangizdan yechiladigan pul</li>
      </ul>
      <p>Bundan bitta foydali xulosa chiqadi: muddat qancha uzun bo‘lsa, ustama har bir kunga shuncha kam tushadi. Raqamli misollar <Link href="/blog/nft-ijara-narxi-somda-hisoblash">NFT ijara narxini hisoblash</Link> maqolasida.</p>
      <h3>To‘lashdan oldin beshta narsaga qarang</h3>
      <ul>
        <li>giftning nomi va raqami siz tanlaganiga mos;</li>
        <li>kunlar soni to‘g‘ri belgilangan;</li>
        <li>ulangan profil aynan gift chiqishi kerak bo‘lgan akkaunt;</li>
        <li>yakuniy summa «Jami»dan nega farq qilishini tushundingiz;</li>
        <li>to‘lov vaqti tugashiga kamida besh daqiqa bor.</li>
      </ul>
      <h2 id="keyin">To‘lovdan keyin nima bo‘ladi?</h2>
      <p>Qolgan ishni do‘kon o‘zi qiladi. Ekranda bosqichlar birma-bir belgilanadi:</p>
      <CompareTable
        headers={["Bosqich", "Odatda qancha vaqt", "Sizdan nima kerak"]}
        rows={[
          ["To‘lov qabul qilinadi", "Pul yetib kelishi bilan", "Hech narsa"],
          ["Ijara faollashadi", "30–60 soniya", "Hech narsa"],
          ["Gift profilga qo‘yiladi", "10–40 soniya", "Hech narsa"],
        ]}
      />
      <p>Oynani yopsangiz ham jarayon to‘xtamaydi, natija botga yoziladi. Gift Telegram profilingizdagi «Sovg‘alar» bo‘limida chiqadi. Qolgan muddat ijara sahifasidagi «Tarix» tugmasi ichida turadi.</p>
      <p>Ijaradagi gift sizniki bo‘lib qolmaydi: uni sotish, sovg‘a qilish yoki boshqaga o‘tkazish mumkin emas. Muddat tugagach, u o‘zi qaytib ketadi. Ijara va xaridning farqini <Link href="/blog/telegram-nft-sovga-ijarasi">NFT sovg‘a ijarasi</Link> maqolasida tushuntirganmiz.</p>
      <h2 id="muammo">Pul yechildi, gift chiqmadi: nima qilaman?</h2>
      <p>Avval besh daqiqa kuting. Keyin tartib bilan tekshiring:</p>
      <ul>
        <li><b>Ijara sahifasida «Tarix»ni oching.</b> «Ijara faollashtirilmoqda» yozuvi tursa, ish hali davom etyapti.</li>
        <li><b>Profil ulanganini ko‘ring.</b> «Telegram profilingizni ulang» yozuvi chiqsa, ulanish uzilgan. «Qayta ulash»ni bosing. Ikkinchi marta to‘lash kerak emas.</li>
        <li><b>Balansni tekshiring.</b> Giftni shu orada boshqa odam olib ulgurgan bo‘lsa, pul do‘kondagi balansingizga qaytadi. Unga boshqa giftni ijaraga olasiz.</li>
        <li><b>Qayta to‘lamang.</b> Sababi aniq bo‘lmaguncha yangi buyurtma ochmang.</li>
      </ul>
      <p>Hal bo‘lmasa, <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>’ga uchta narsani yuboring: buyurtma raqami, to‘lov cheki, giftning nomi va raqami. Payme <a href={PAYME_RECEIPTS} target="_blank" rel="noopener noreferrer">chekni to‘lovlar monitoringida</a> saqlaydi, uni telefonga yuklab olsa bo‘ladi. Click’da chekni to‘lovlar tarixidan topasiz.</p>
      <h3>Buyurtma raqami qayerda yozilgan?</h3>
      <p>U to‘lov sahifasining tepasida # belgisi bilan turadi. Sahifani yopib qo‘ygan bo‘lsangiz, do‘kon menyusidan «Buyurtmalar»ni oching: gift ijarasi u yerda boshqa xaridlaringiz bilan birga ko‘rinadi. Eng qulayi, to‘lashdan oldin sahifani skrinshot qilib qo‘ying. Unda raqam ham, summa ham bo‘ladi.</p>
      <h2 id="uzaytirish">Muddat tugayapti: ijarani uzaytirsa bo‘ladimi?</h2>
      <p>Ha. Muddat tugashiga oz qolganda bot eslatadi. Ijara sahifasida «Tarix»ni oching, giftni toping, «Uzaytirish»ni bosing va qo‘shimcha kunlar uchun to‘lang. Gift profilingizda turaveradi, faqat tugash vaqti suriladi.</p>
      <p>Kartangizdan pul o‘z-o‘zidan yechilmaydi. Hech narsa qilmasangiz, ijara vaqtida tugaydi. Uzaytirish ba’zan vaqtincha yopiq bo‘lishi mumkin, shuning uchun uni oxirgi soatga qoldirmang. Bayram uchun necha kun olish kerakligini <Link href="/blog/telegram-nft-sovga-ijarasi#tugilgan-kun">tug‘ilgan kunga NFT ijara</Link> maqolasida hisoblab berganmiz.</p>
      <Sources
        label={"Manbalar"}
        items={[
          { href: PAYME_QR, label: "Payme yordami: QR-kod orqali to‘lash", note: "rus tilida" },
          { href: PAYME_RECEIPTS, label: "Payme yordami: cheklar", note: "rus tilida" },
          { href: CLICK_FAQ, label: "Click: savol-javoblar", note: "rus tilida" },
        ]}
      />
    </>
  );
}

const faqUz = [
  { question: "Click yoki Payme tugmasi bosilmayapti. Sababi nima?", answer: "Ko‘pincha VPN yoqilgan yoki telefon vaqti noto‘g‘ri bo‘ladi. VPN’ni o‘chiring, vaqtni avtomatik qiling va «Qayta tekshirish»ni bosing. Baribir ochilmasa, QR bilan to‘lang." },
  { question: "QR summasini yaxlitlab yuborsam bo‘ladimi?", answer: "Yo‘q. Buyurtma aynan summa orqali taniladi, bir so‘m farq ham uni topishga xalaqit beradi. Adashib yuborgan bo‘lsangiz, chekni yordamga yuboring." },
  { question: "Ijarani do‘stim to‘lab bersa bo‘ladimi?", answer: "Ha. QR yoki karta o‘tkazmasini boshqa karta egasi ham to‘lay oladi, faqat summa aniq va vaqt tugamagan bo‘lsin. Gift baribir siz ulagan profilga chiqadi." },
  { question: "Xorijdaman. Gift ijarasini qanday to‘layman?", answer: "Click va Payme u yerdan ochilmaydi. Uzcard yoki Humo kartangiz bo‘lsa, QR yoki o‘tkazmani tanlang. Rossiyada ro‘yxatda СБП chiqsa, undan ham foydalanasiz." },
  { question: "Vaqt tugagandan keyin pul o‘tkazib qo‘ydim. Nima bo‘ladi?", answer: "Yana to‘lamang. Chek va buyurtma raqamini @StarsPaymeeSupport’ga yuboring, to‘lovni qo‘lda tekshirib berishadi." },
  { question: "Giftni ikkinchi akkauntimda ko‘rsatsam bo‘ladimi?", answer: "Ha. «Qayta ulash» orqali kerakli akkauntni ulang va giftni yana biriktiring. Bir kunda ulash soni cheklangan, shuning uchun akkauntni bejiz almashtirmang." },
  { question: "Balansga qaytgan pulni kartaga chiqarsa bo‘ladimi?", answer: "Yo‘q. U do‘kon ichida qoladi va istalgan xizmatga sarflanadi, masalan, boshqa gift ijarasiga yoki Stars’ga." },
  { question: "Ijara o‘zi uzayib, kartamdan yana pul yechiladimi?", answer: "Yo‘q. Uzaytirish uchun har safar o‘zingiz to‘laysiz. Aks holda ijara tugaydi va gift qaytadi." },
  { question: "Gift ijarasi uchun TON yoki kripto hamyon kerakmi?", answer: "Yo‘q. Siz so‘mda to‘laysiz, blokcheyndagi qismini do‘kon o‘zi bajaradi. Sizdan faqat Telegram profilini ulash so‘raladi." },
  { question: "Profilni ulash akkauntim uchun xavfsizmi?", answer: "Parol va kirish kodi so‘ralmaydi: Fragment’ga kirishni Telegram ichida o‘zingiz tasdiqlaysiz. Ijara tugagach, «Uzish» tugmasi bilan ulanishni olib tashlasangiz bo‘ladi." },
];

/* ---------------- RU ---------------- */
const stepsRu: HowToStep[] = [
  { name: "Выберите подарок", text: "На главной странице магазина нажмите «Аренда подарков». В каталоге у каждого подарка указана цена за один день." },
  { name: "Укажите срок", text: "Нажмите «1 мес.», «3 мес.», «МАКС» или «Другой срок». Строка «Итого» изменится сама." },
  { name: "Отключите VPN", text: "Click и Payme работают только через интернет Узбекистана. Время на телефоне должно определяться автоматически." },
  { name: "Выберите способ оплаты", text: "В списке «Выберите способ оплаты» нажмите Click или Payme и прочитайте итоговую сумму." },
  { name: "Подтвердите в приложении", text: "На открывшейся странице выберите карту и подтвердите платёж." },
  { name: "Вернитесь в магазин", text: "Статус обновится сам. Если этого не произошло, потяните страницу вниз." },
];

function RuAnswer() {
  return <p><b>Аренду NFT-подарка оплачивают в сумах, криптокошелёк не нужен.</b> В магазине есть QR-код, перевод с Uzcard/Humo, Click, Payme, Uzum и Paynet. За QR и перевод с карты доплаты нет. При первой аренде вы один раз подключаете профиль Telegram. После оплаты подарок обычно появляется в профиле за одну-две минуты.</p>;
}

function RuBody() {
  return (
    <>
      <Toc
        label={"Содержание"}
        items={[
          { href: "#usullar", label: "Чем можно оплатить аренду подарка" },
          { href: "#profil", label: "До оплаты: подключите профиль один раз" },
          { href: "#click", label: "Оплата через Click или Payme: 6 шагов" },
          { href: "#qr", label: "Как отсканировать QR-код на том же телефоне" },
          { href: "#jami", label: "Из чего складывается строка «Итого»" },
          { href: "#keyin", label: "Что происходит после оплаты" },
          { href: "#muammo", label: "Деньги списались, а подарка нет: что делать" },
          { href: "#uzaytirish", label: "Срок заканчивается: можно ли продлить аренду" },
        ]}
      />
      <h2 id="usullar">Чем можно оплатить аренду подарка</h2>
      <p>Цена аренды в магазине указана в сумах. Покупать TON и открывать криптокошелёк не нужно. В окне оплаты доступны такие способы:</p>
      <CompareTable
        headers={["Способ", "Доплата", "На что обратить внимание"]}
        rows={[
          ["QR-код", "Нет", "Только Uzcard или Humo, сумму вводят точно"],
          ["Перевод с Uzcard / Humo", "Нет", "Сумма не должна отличаться ни на один сум"],
          ["Click, Payme", "Есть", "Только через интернет Узбекистана, без VPN"],
          ["Uzum Bank, Paynet", "Есть", "Платёж подтверждают внутри этого приложения"],
          ["Баланс в магазине", "Нет", "На балансе должно хватать денег"],
        ]}
      />
      <p>Считать доплату самому не придётся: нажмите на способ, и на экране появится итоговая сумма. Хотите сэкономить? Сначала выберите QR или перевод с карты и сравните суммы.</p>
      <h3>Что выбрать</h3>
      <ul>
        <li>Хотите дешевле всего: QR-код или перевод с карты.</li>
        <li>Привыкли к Click или Payme и хотите быстрее: нажмите на своё приложение, доплату увидите на экране.</li>
        <li>После прошлого заказа вернулись деньги: сначала потратьте баланс.</li>
      </ul>
      <h2 id="profil">До оплаты: подключите профиль один раз</h2>
      <p>Магазин должен знать, в каком аккаунте показать подарок. Поэтому при первой аренде вы подключаете свой профиль Telegram. В следующий раз этот шаг не повторяется.</p>
      <ul>
        <li>На странице подарка нажмите «Подключить профиль и продолжить».</li>
        <li>Сразу нажмите «Открыть ссылку»: она действует всего 1 минуту.</li>
        <li>Telegram спросит Log in to fragment.com. Подтвердите и вернитесь в магазин.</li>
      </ul>
      <p>Fragment — это площадка для коллекционных подарков, аренда тоже оформляется через неё. Магазин не спрашивает пароль от Telegram и код входа. Подключение хранится в зашифрованном виде, отключить его можно в любой момент.</p>
      <Notice label={"Будьте осторожны"}>Подтверждайте вход на Fragment, только если сами начали его в магазине. Такая же ссылка от незнакомца откроет ему ваш профиль Fragment.</Notice>
      <InlineCta text={"Откройте аренду подарков в магазине"} product={{ kind: "open" }} />
      <h2 id="click">Оплата через Click или Payme: 6 шагов</h2>
      <Steps>
        {stepsRu.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>Оставшееся время на оплату видно на странице. Если оно вышло, не платите в старом окне, а создайте новый заказ. За это время подарок мог взять кто-то другой.</p>
      <h2 id="qr">Как отсканировать QR-код на том же телефоне</h2>
      <p>Когда и QR, и приложение банка на одном телефоне, камера не поможет. Сохраните картинку и откройте её внутри приложения:</p>
      <Steps>
        <Step title={"Сохраните картинку"}>На странице оплаты нажмите «Сохранить QR». Код попадёт в галерею.</Step>
        <Step title={"Откройте сканер в приложении банка"}>Подойдёт Click, Payme, Uzum или приложение вашего банка. <a href={PAYME_QR} target="_blank" rel="noopener noreferrer">В Payme</a> сканер находится в главном меню.</Step>
        <Step title={"Выберите из галереи"}>Вместо камеры нажмите значок выбора изображения и укажите сохранённый QR.</Step>
        <Step title={"Введите точную сумму"}>Система узнаёт заказ по сумме. Если указано 45 312 сумов, не отправляйте 45 000 или 45 500.</Step>
        <Step title={"Подтвердите и сохраните чек"}>Как только деньги поступят, заказ подтвердится сам.</Step>
      </Steps>
      <p>Каждый QR относится к одному заказу. Вчерашней картинкой нельзя оплатить сегодняшнюю аренду.</p>
      <h3>Если переводите с карты</h3>
      <p>На странице заказа появятся номер карты и точная сумма. Скопируйте оба и сделайте перевод в приложении банка. Каждый раз берите номер карты из своего заказа. Не переводите деньги на номер, который вам прислали в чате: он может не принадлежать магазину.</p>
      <h2 id="jami">Из чего складывается строка «Итого»</h2>
      <p>Цена в каталоге указана за один день. К ней добавляются две вещи: количество дней и «Разовая наценка». Она покрывает расход на перевод в блокчейне, поэтому её берут один раз и за день, и за месяц.</p>
      <ul>
        <li>цена за день × количество дней + разовая наценка = «Итого»</li>
        <li>«Итого» + доплата за способ оплаты = сумма, которую спишут с карты</li>
      </ul>
      <p>Отсюда полезный вывод: чем длиннее срок, тем меньше наценка в пересчёте на день. Примеры с числами есть в статье <Link href="/blog/nft-ijara-narxi-somda-hisoblash">как посчитать цену аренды NFT</Link>.</p>
      <h3>Пять проверок перед оплатой</h3>
      <ul>
        <li>название и номер подарка совпадают с выбранными;</li>
        <li>количество дней указано верно;</li>
        <li>подключён тот аккаунт, где должен появиться подарок;</li>
        <li>вы понимаете, почему итоговая сумма отличается от строки «Итого»;</li>
        <li>до конца времени на оплату осталось хотя бы пять минут.</li>
      </ul>
      <h2 id="keyin">Что происходит после оплаты</h2>
      <p>Остальное магазин делает сам. На экране по очереди отмечаются этапы:</p>
      <CompareTable
        headers={["Этап", "Сколько обычно занимает", "Что нужно от вас"]}
        rows={[
          ["Оплата получена", "Как только придут деньги", "Ничего"],
          ["Аренда активируется", "30–60 секунд", "Ничего"],
          ["Подарок ставится в профиль", "10–40 секунд", "Ничего"],
        ]}
      />
      <p>Если закрыть окно, процесс не остановится, а результат придёт в бот. Подарок появится в вашем профиле Telegram в разделе «Подарки». Сколько дней осталось, видно на странице аренды, если нажать «История».</p>
      <p>Арендованный подарок не становится вашим: его нельзя продать, подарить или передать. По окончании срока он возвращается сам. Чем аренда отличается от покупки, мы объяснили в статье <Link href="/blog/telegram-nft-sovga-ijarasi">аренда NFT-подарков</Link>.</p>
      <h2 id="muammo">Деньги списались, а подарка нет: что делать</h2>
      <p>Сначала подождите пять минут. Потом проверьте по порядку:</p>
      <ul>
        <li><b>Нажмите «История» на странице аренды.</b> Если там написано «Активируем аренду», процесс ещё идёт.</li>
        <li><b>Проверьте, подключён ли профиль.</b> Надпись «Подключите профиль Telegram» означает, что связь прервалась. Нажмите «Переподключить». Платить второй раз не нужно.</li>
        <li><b>Посмотрите баланс.</b> Если подарок за это время взял другой человек, деньги вернутся на баланс в магазине. На них можно арендовать другой подарок.</li>
        <li><b>Не платите повторно.</b> Не создавайте новый заказ, пока не выясните причину.</li>
      </ul>
      <p>Если не помогло, отправьте в <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a> три вещи: номер заказа, чек об оплате, название и номер подарка. Payme хранит <a href={PAYME_RECEIPTS} target="_blank" rel="noopener noreferrer">чеки в мониторинге платежей</a>, их можно сохранить в телефон. В Click чек находится в истории платежей.</p>
      <h3>Где найти номер заказа</h3>
      <p>Он указан вверху страницы оплаты со знаком #. Если вы её закрыли, откройте в меню магазина «Заказы»: аренда подарка видна там вместе с другими покупками. Удобнее всего сделать скриншот до оплаты: на нём будут и номер, и сумма.</p>
      <h2 id="uzaytirish">Срок заканчивается: можно ли продлить аренду</h2>
      <p>Да. Незадолго до конца срока бот пришлёт напоминание. На странице аренды нажмите «История», найдите подарок, выберите «Продлить» и оплатите дополнительные дни. Подарок останется в профиле, сдвинется только дата окончания.</p>
      <p>Деньги с карты сами не списываются. Если ничего не делать, аренда закончится в срок. Иногда продление временно недоступно, поэтому не откладывайте его на последний час. Сколько дней брать к празднику, мы посчитали в статье <Link href="/blog/telegram-nft-sovga-ijarasi#tugilgan-kun">аренда NFT на день рождения</Link>.</p>
      <Sources
        label={"Источники"}
        items={[
          { href: PAYME_QR, label: "Справка Payme: оплата по QR-коду" },
          { href: PAYME_RECEIPTS, label: "Справка Payme: чеки" },
          { href: CLICK_FAQ, label: "Click: вопросы и ответы" },
        ]}
      />
    </>
  );
}

const faqRu = [
  { question: "Кнопка Click или Payme не нажимается. Почему?", answer: "Чаще всего включён VPN или на телефоне неверное время. Отключите VPN, поставьте автоматическое время и нажмите «Проверить снова». Если не помогло, оплатите по QR." },
  { question: "Можно ли округлить сумму при оплате по QR?", answer: "Нет. Заказ узнают именно по сумме, и разница даже в один сум помешает его найти. Если ошиблись, отправьте чек в поддержку." },
  { question: "Может ли аренду оплатить мой друг?", answer: "Да. По QR или переводом с карты может заплатить и другой человек, если сумма точная и время не вышло. Подарок всё равно появится в профиле, который подключили вы." },
  { question: "Я за границей. Как оплатить аренду подарка?", answer: "Click и Payme оттуда не откроются. Если у вас есть карта Uzcard или Humo, выберите QR или перевод. В России можно заплатить и через СБП, если она есть в списке." },
  { question: "Я перевёл деньги, когда время уже вышло. Что будет?", answer: "Не платите ещё раз. Отправьте чек и номер заказа в @StarsPaymeeSupport, платёж проверят вручную." },
  { question: "Можно ли показать подарок на втором аккаунте?", answer: "Да. Подключите нужный аккаунт кнопкой «Переподключить» и привяжите подарок заново. Количество подключений в день ограничено, поэтому не меняйте аккаунт без причины." },
  { question: "Можно ли вывести на карту деньги, которые вернулись на баланс?", answer: "Нет. Они остаются внутри магазина, и их можно потратить на любую услугу, например на другую аренду или Stars." },
  { question: "Продлится ли аренда сама и спишутся ли деньги снова?", answer: "Нет. За продление вы каждый раз платите сами. Иначе аренда закончится, и подарок вернётся." },
  { question: "Нужен ли для аренды TON или криптокошелёк?", answer: "Нет. Вы платите в сумах, а всё, что связано с блокчейном, делает магазин. От вас нужно только подключить профиль Telegram." },
  { question: "Безопасно ли подключать профиль?", answer: "Пароль и код входа не спрашивают: вход на Fragment вы подтверждаете сами внутри Telegram. Когда аренда закончится, связь можно убрать кнопкой «Отключить»." },
];

/* ---------------- EN ---------------- */
const stepsEn: HowToStep[] = [
  { name: "Choose a gift", text: "On the store’s home page, tap “Gift rental”. The catalog shows each gift’s price for one day." },
  { name: "Set the number of days", text: "Tap “1 mo”, “3 mo”, “MAX” or “Custom”. The “Total” line changes with it." },
  { name: "Turn off your VPN", text: "Click and Payme work only over an internet connection in Uzbekistan. Your phone’s clock should be set automatically." },
  { name: "Choose the payment method", text: "In the “Choose payment method” list, tap Click or Payme and read the final amount." },
  { name: "Confirm in the app", text: "On the payment page that opens, pick your card and confirm the payment." },
  { name: "Return to the store", text: "The status updates on its own. If it does not, pull the page down." },
];

function EnAnswer() {
  return <p><b>You pay for an NFT gift rental in soms, with no crypto wallet.</b> The store accepts a QR code, Uzcard/Humo transfers, Click, Payme, Uzum and Paynet. QR and card transfers have no extra charge. On your first rental you connect your Telegram profile once. After payment, the gift usually appears on your profile within one or two minutes.</p>;
}

function EnBody() {
  return (
    <>
      <Toc
        label={"Contents"}
        items={[
          { href: "#usullar", label: "How can you pay for a gift rental?" },
          { href: "#profil", label: "Before you pay: connect your profile once" },
          { href: "#click", label: "Paying with Click or Payme: 6 steps" },
          { href: "#qr", label: "How to scan a QR code on the same phone" },
          { href: "#jami", label: "What makes up the “Total” line?" },
          { href: "#keyin", label: "What happens after you pay?" },
          { href: "#muammo", label: "The money is gone but there is no gift: what now?" },
          { href: "#uzaytirish", label: "Time is running out: can you extend the rental?" },
        ]}
      />
      <h2 id="usullar">How can you pay for a gift rental?</h2>
      <p>The store shows rental prices in soms. You do not need to buy TON or open a crypto wallet. The payment window offers these methods:</p>
      <CompareTable
        headers={["Method", "Extra charge", "What to watch for"]}
        rows={[
          ["QR code", "No", "Uzcard or Humo only, and the amount must be exact"],
          ["Uzcard / Humo transfer", "No", "The amount must not differ by even one som"],
          ["Click, Payme", "Yes", "Only from an Uzbek connection, with the VPN off"],
          ["Uzum Bank, Paynet", "Yes", "You confirm the payment inside that app"],
          ["Store balance", "No", "The balance must cover the price"],
        ]}
      />
      <p>You do not have to work out the extra charge yourself. Tap a method and the final amount appears on the screen. To save money, choose QR or a card transfer first and compare.</p>
      <h3>Which one should you choose?</h3>
      <ul>
        <li>You want the cheapest: QR code or a card transfer.</li>
        <li>You are used to Click or Payme and want it quick: tap your app and see the extra charge on the screen.</li>
        <li>Money came back from an earlier order: spend your balance first.</li>
      </ul>
      <h2 id="profil">Before you pay: connect your profile once</h2>
      <p>The store needs to know which account will show the gift, so you connect your Telegram profile on the first rental. You will not repeat this step next time.</p>
      <ul>
        <li>On the gift page, tap “Connect your profile to continue”.</li>
        <li>Tap “Open link” right away, because it works for only 1 minute.</li>
        <li>Telegram asks “Log in to fragment.com”. Confirm and go back to the store.</li>
      </ul>
      <p>Fragment is a marketplace for collectible gifts, and the rental is arranged through it. The store never asks for your Telegram password or login code. The connection is stored encrypted, and you can remove it at any time.</p>
      <Notice label={"Be careful"}>Confirm a Fragment login only if you started it in the store yourself. The same kind of link from a stranger would open your Fragment profile to them.</Notice>
      <InlineCta text={"Open gift rentals in the store"} product={{ kind: "open" }} />
      <h2 id="click">Paying with Click or Payme: 6 steps</h2>
      <Steps>
        {stepsEn.map((s) => (
          <Step key={s.name} title={s.name}>{s.text}</Step>
        ))}
      </Steps>
      <p>The page counts down the time left to pay. If it runs out, do not pay in the old window. Create a new order instead. Someone else may have taken the gift in the meantime.</p>
      <h2 id="qr">How to scan a QR code on the same phone</h2>
      <p>When the QR code and your banking app are on one phone, the camera cannot help. Save the picture and open it inside the app:</p>
      <Steps>
        <Step title={"Save the picture"}>On the payment page, tap “Save QR”. The code goes to your gallery.</Step>
        <Step title={"Open the scanner in your banking app"}>Click, Payme, Uzum or your own bank’s app will do. <a href={PAYME_QR} target="_blank" rel="noopener noreferrer">In Payme</a>, the scanner is in the main menu.</Step>
        <Step title={"Pick it from the gallery"}>Instead of using the camera, tap the image icon and choose the saved QR code.</Step>
        <Step title={"Enter the exact amount"}>The system recognises your order by the amount. If it says 45,312 soms, do not send 45,000 or 45,500.</Step>
        <Step title={"Confirm and keep the receipt"}>The order confirms itself as soon as the money arrives.</Step>
      </Steps>
      <p>Each QR code belongs to one order. You cannot pay for today’s rental with yesterday’s picture.</p>
      <h3>If you transfer from a card</h3>
      <p>The order page shows a card number and the exact amount. Copy both and make the transfer in your banking app. Take the card number from your own order every time. Do not send money to a number someone gave you in a chat, because it may not belong to the store.</p>
      <h2 id="jami">What makes up the “Total” line?</h2>
      <p>The catalog price is for one day. Two things are added: the number of days and the “One-time fee”. The fee covers the blockchain transfer, so it is charged once whether you rent for a day or a month.</p>
      <ul>
        <li>daily price × number of days + one-time fee = “Total”</li>
        <li>“Total” + the extra charge of the payment method = what your card is charged</li>
      </ul>
      <p>That leads to a useful rule: the longer the rental, the smaller the fee per day. For worked examples, see <Link href="/blog/nft-ijara-narxi-somda-hisoblash">how to calculate an NFT rental price</Link>.</p>
      <h3>Five checks before you pay</h3>
      <ul>
        <li>the gift’s name and number match the one you chose;</li>
        <li>the number of days is right;</li>
        <li>the connected profile is the account that should show the gift;</li>
        <li>you understand why the final amount differs from the “Total” line;</li>
        <li>at least five minutes are left to pay.</li>
      </ul>
      <h2 id="keyin">What happens after you pay?</h2>
      <p>The store does the rest. The screen ticks off the stages one by one:</p>
      <CompareTable
        headers={["Stage", "Usual time", "What you need to do"]}
        rows={[
          ["Payment received", "As soon as the money arrives", "Nothing"],
          ["Rental activated", "30–60 seconds", "Nothing"],
          ["Gift placed on your profile", "10–40 seconds", "Nothing"],
        ]}
      />
      <p>Closing the window does not stop the process, and the bot sends you the result. The gift appears in the Gifts section of your Telegram profile. The time left is shown under “History” on the rental page.</p>
      <p>A rented gift does not become yours. You cannot sell it, give it away or transfer it, and it goes back on its own when the term ends. We explain how renting differs from buying in <Link href="/blog/telegram-nft-sovga-ijarasi">NFT gift rental</Link>.</p>
      <h2 id="muammo">The money is gone but there is no gift: what now?</h2>
      <p>Wait five minutes first. Then check in this order:</p>
      <ul>
        <li><b>Open “History” on the rental page.</b> If it says “Activating your rental”, the process is still running.</li>
        <li><b>See whether your profile is connected.</b> “Connect your Telegram profile” means the connection was lost. Tap “Reconnect”. You do not need to pay again.</li>
        <li><b>Check your balance.</b> If someone else took the gift in the meantime, the money returns to your store balance. You can rent another gift with it.</li>
        <li><b>Do not pay twice.</b> Do not create a new order until you know the reason.</li>
      </ul>
      <p>If that does not help, send three things to <a href={SUPPORT} target="_blank" rel="noopener noreferrer">@StarsPaymeeSupport</a>: the order number, the payment receipt, and the gift’s name and number. Payme keeps <a href={PAYME_RECEIPTS} target="_blank" rel="noopener noreferrer">receipts in its payment history</a>, and you can save them to your phone. In Click, look in the payment history.</p>
      <h3>Where to find the order number</h3>
      <p>It is at the top of the payment page, after the # sign. If you closed the page, open “Orders” in the store menu, where the rental is listed with your other purchases. The easiest way is to take a screenshot before you pay, because it shows both the number and the amount.</p>
      <h2 id="uzaytirish">Time is running out: can you extend the rental?</h2>
      <p>Yes. The bot reminds you shortly before the term ends. On the rental page, open “History”, find the gift, tap “Extend” and pay for the extra days. The gift stays on your profile, and only the end date moves.</p>
      <p>Your card is never charged automatically. If you do nothing, the rental ends on time. Extending is sometimes unavailable for a while, so do not leave it to the last hour. For how many days to book for a party, see <Link href="/blog/telegram-nft-sovga-ijarasi#tugilgan-kun">renting an NFT for a birthday</Link>.</p>
      <Sources
        label={"Sources"}
        items={[
          { href: PAYME_QR, label: "Payme Help: paying by QR code", note: "in Russian" },
          { href: PAYME_RECEIPTS, label: "Payme Help: receipts", note: "in Russian" },
          { href: CLICK_FAQ, label: "Click: questions and answers", note: "in Russian" },
        ]}
      />
    </>
  );
}

const faqEn = [
  { question: "The Click or Payme button does not respond. Why?", answer: "Usually a VPN is on or the phone’s clock is wrong. Turn off the VPN, set the time to automatic and tap “Check again”. If that fails, pay by QR code." },
  { question: "Can I round the amount when paying by QR?", answer: "No. The order is recognised by its exact amount, and a difference of even one som gets in the way. If you made a mistake, send the receipt to support." },
  { question: "Can a friend pay for my rental?", answer: "Yes. Another person can pay by QR or card transfer if the amount is exact and the time has not run out. The gift still appears on the profile you connected." },
  { question: "I am abroad. How do I pay for a gift rental?", answer: "Click and Payme will not open there. If you have an Uzcard or Humo card, choose QR or a transfer. In Russia you can also use SBP if it is on the list." },
  { question: "I sent the money after the time ran out. What happens?", answer: "Do not pay again. Send the receipt and order number to @StarsPaymeeSupport, and the payment will be checked by hand." },
  { question: "Can I show the gift on my second account?", answer: "Yes. Connect that account with “Reconnect” and attach the gift again. The number of connections per day is limited, so do not switch without a reason." },
  { question: "Can I withdraw money returned to my balance to a card?", answer: "No. It stays in the store, and you can spend it on any service, such as another rental or Stars." },
  { question: "Will the rental renew itself and charge me again?", answer: "No. You pay for each extension yourself. Otherwise the rental ends and the gift goes back." },
  { question: "Do I need TON or a crypto wallet to rent a gift?", answer: "No. You pay in soms, and the store handles everything on the blockchain. You only connect your Telegram profile." },
  { question: "Is it safe to connect my profile?", answer: "You are not asked for a password or login code. You confirm the Fragment login yourself inside Telegram. When the rental ends, you can remove the link with “Disconnect”." },
];

export const post: AeoPost & { articleId: number } = {
  articleId: 294,
  slug: SLUG,
  cover: {
    alt: {
      uz: "Havorang lentali sovg‘a qutisini uzatayotgan qo‘llar",
      ru: "Руки протягивают подарочную коробку с голубой лентой",
      en: "Hands holding out a gift box with a light blue ribbon",
    },
    credit: { label: "Shopify Photos / Burst", href: "https://www.shopify.com/stock-photos/photos/gift-package-in-hand" },
  },
  category: "Gifts",
  type: "howto",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keywords: ["nft ijara click","nft gift ijarasi","gift ijarasini to‘lash","nft ijara payme","gift ijara qr kod","telegram gift ijara humo","nft ijarani uzaytirish","аренда nft подарка телеграм","аренда подарка через click","оплатить аренду nft payme","rent telegram nft gift","nft gift rental uzbekistan"],
  locales: {
    uz: {
      title: "NFT gift ijarasi: Click, Payme yoki QR bilan to‘lash",
      excerpt: "Ijarani so‘mda to‘laysiz, TON ham, kripto hamyon ham kerak emas. Qaysi usulda ustama yo‘q, QR’ni bitta telefonda qanday skanerlash va pul yechilib, gift chiqmasa nima qilish kerakligi.",
      metaTitle: { absolute: "NFT gift ijarasi: Click, Payme yoki QR bilan to‘lash" },
      metaDescription: "NFT gift ijarasini Click, Payme, QR yoki Humo bilan so‘mda to‘lash: 6 qadam, qaysi usulda qo‘shimcha haq yo‘q va gift chiqmasa nima qilish kerak.",
      answerTitle: "Qisqa javob",
      Answer: UzAnswer,
      Body: UzBody,
      howToSteps: stepsUz,
      ctaHeading: "NFT giftni so‘mda ijaraga oling",
      ctaBody: "Do‘konda «Gift ijara»ni oching, kunlarni belgilang va «Jami» summani to‘lovdan oldin tekshiring.",
      faq: faqUz,
    },
    ru: {
      title: "Аренда NFT-подарка: оплата через Click, Payme, QR",
      excerpt: "Аренду оплачивают в сумах, TON и криптокошелёк не нужны. Где нет доплаты, как отсканировать QR на том же телефоне и что делать, если деньги списались, а подарка нет.",
      metaTitle: { absolute: "Аренда NFT-подарка: оплата через Click, Payme, QR" },
      metaDescription: "Как оплатить аренду NFT-подарка в сумах через Click, Payme, QR или Humo: 6 шагов, способы без доплаты и что делать, если подарок не появился.",
      answerTitle: "Краткий ответ",
      Answer: RuAnswer,
      Body: RuBody,
      howToSteps: stepsRu,
      ctaHeading: "Возьмите NFT-подарок в аренду за сумы",
      ctaBody: "Откройте в магазине «Аренда подарков», укажите срок и проверьте строку «Итого» до оплаты.",
      faq: faqRu,
    },
    en: {
      title: "NFT Gift Rental: Pay with Click, Payme or a QR Code",
      excerpt: "You pay for the rental in soms, with no TON and no crypto wallet. See which methods have no extra charge, how to scan a QR code on the same phone and what to do if the gift does not appear.",
      metaTitle: { absolute: "NFT Gift Rental: Pay with Click, Payme or a QR Code" },
      metaDescription: "How to pay for an NFT gift rental in soms with Click, Payme, QR or Humo: 6 steps, methods with no extra charge and what to do if the gift is missing.",
      answerTitle: "Short answer",
      Answer: EnAnswer,
      Body: EnBody,
      howToSteps: stepsEn,
      ctaHeading: "Rent an NFT gift in soms",
      ctaBody: "Open “Gift rental” in the store, set the number of days and check the “Total” line before you pay.",
      faq: faqEn,
    },
  },
};
