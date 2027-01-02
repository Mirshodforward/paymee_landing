import type { AeoPost } from "./types";
import { post as p03 } from "./posts/03-starspaymee-ishonchli-xavfsizmi";
import { post as p04 } from "./posts/04-telegram-premium-eng-oson-usul";
import { post as p05 } from "./posts/05-telegram-gifts-qanday-yuboriladi";
import { post as p06 } from "./posts/06-telegram-stars-ishlatish-usullari";
import { post as p08 } from "./posts/08-telegram-premium-arziydimi-foydalari";
import { post as p09 } from "./posts/09-telegram-stars-kelmadi-nima-qilish";
import { post as p11 } from "./posts/11-telegram-premium-narxi-ozbekistonda";
import { post as p13 } from "./posts/13-telegram-premium-sovga-username-orqali";
import { post as p14 } from "./posts/14-telegram-gifts-narxlari-royxati";
import { post as p15 } from "./posts/15-telegram-stars-qanday-ishlaydi";
import { post as p18 } from "./posts/18-telegram-stars-eng-yaxshi-botlar";
import { post as p21 } from "./posts/21-telegram-kanal-stars-monetizatsiya";
import { post as p22 } from "./posts/22-telegram-stars-daromad-qilish-mumkinmi";
import { post as p23 } from "./posts/23-telegram-stars-app-store-narx-farqi";
import { post as p24 } from "./posts/24-telegram-stars-sotib-olishda-xatolar";
import { post as p25 } from "./posts/25-telegram-gifts-kolleksiya-rare-sovgalar";
import { post as p31 } from "./posts/31-telegram-premium-bepul-olish-haqiqat";
import { post as p33 } from "./posts/33-telegram-premium-avtotolovni-ochirish";
import { post as p34 } from "./posts/34-telegramda-reklamani-ochirish";
import { post as p36 } from "./posts/36-telegramda-4gb-fayl-yuborish";
import { post as p37 } from "./posts/37-telegram-emoji-status-ornatish";
import { post as p38 } from "./posts/38-telegram-premium-yashirin-funksiyalari";
import { post as p39 } from "./posts/39-telegram-premium-sovga-qilishdi-nima-qilish";
import { post as p40 } from "./posts/40-telegram-premium-kompyuterdan-sotib-olish";
import { post as p41 } from "./posts/41-telegram-premium-avtomatik-tarjima";
import { post as p43 } from "./posts/43-telegram-stars-bepul-olish-mumkinmi";
import { post as p44 } from "./posts/44-telegram-stars-eng-kam-nechta";
import { post as p47 } from "./posts/47-telegram-sovgani-profilga-qoyish";
import { post as p48 } from "./posts/48-telegram-gift-stars-ga-aylantirish";
import { post as p50 } from "./posts/50-eng-qimmat-telegram-sovgalari-reytingi";
import { post as p52 } from "./posts/52-telegram-botga-stars-tolovini-ulash";
import { post as p54 } from "./posts/54-telegram-pulli-xabarlar-paid-messages";
import { post as p55 } from "./posts/55-nega-telegram-hammasini-stars-ga-otkazmoqda";
import { post as p56 } from "./posts/56-telegram-akkauntni-ogirlashdan-himoya-2fa";
import { post as p57 } from "./posts/57-onlayn-tolovda-karta-xavfsizligi";
import { post as p58 } from "./posts/58-farzandingiz-stars-sorasa-ota-onalar";
import { post as p59 } from "./posts/59-telegram-business-nima";
import { post as p60 } from "./posts/60-telegram-kanal-boost-nima";
import { post as p61 } from "./posts/61-telegram-stars-api-nima-ulanish";
import { post as p63 } from "./posts/63-eng-arzon-telegram-api-xizmati-ozbekiston";
import { post as p68 } from "./posts/68-sbp-tolov-tizimi-qanday-ishlaydi";
import { post as p70 } from "./posts/70-telegram-gifts-api-avtomatik-sovga";
import { post as p72 } from "./posts/72-telegram-reseller-dasturi-qanday-boshlash";
import { post as p73 } from "./posts/73-telegram-stars-api-webhook-integratsiya";
import { post as p76 } from "./posts/76-botga-tolov-api-ulash-qollanma";
import { post as p80 } from "./posts/80-telegram-raqam-sotib-olish";
import { post as p83 } from "./posts/83-telegram-akkaunt-sotib-olish";
import { post as p84 } from "./posts/84-telegram-biznes-akkaunt-ochish";
import { post as p88 } from "./posts/88-telegram-username-sotib-olish";
import { post as p90 } from "./posts/90-telegram-nft-gift-nima";
import { post as p94 } from "./posts/94-telegram-gift-price";
import { post as p95 } from "./posts/95-telegram-nft-investitsiya";
import { post as p97 } from "./posts/97-telegram-gift-sotish";
import { post as p99 } from "./posts/99-starspaymee-nft-market";
import { post as p100 } from "./posts/100-telegram-kanalga-boost-sotib-olish";
import { post as p103 } from "./posts/103-telegram-kanal-reytingi";
import { post as p105 } from "./posts/105-telegram-kanal-rivojlantirish";
import { post as p106 } from "./posts/106-telegram-boost-narxlari";
import { post as p111 } from "./posts/111-steam-wallet-nima";
import { post as p113 } from "./posts/113-steam-login-nima";
import { post as p117 } from "./posts/117-steam-balansi-tushmadi";
import { post as p118 } from "./posts/118-steam-wallet-xavfsizmi";
import { post as p119 } from "./posts/119-steam-hisobini-himoya-qilish-10-maslahat";
import { post as p125 } from "./posts/125-yulduz-olish";
import { post as p133 } from "./posts/133-telegram-yulduz-kerak";
import { post as p135 } from "./posts/135-telegram-stars-narxi";
import { post as p138 } from "./posts/138-telegram-stars-kartasiz-sotib-olish";
import { post as p139 } from "./posts/139-telegram-premium-kerak";
import { post as p140 } from "./posts/140-telegram-premium-narxi";
import { post as p146 } from "./posts/146-telegram-stars-xavfsizmi";
import { post as p147 } from "./posts/147-ozbekistonda-telegram-stars-sotib-olish";
import { post as p150 } from "./posts/150-ishonchli-stars-xizmatini-tanlash";
// GamPay — o'yin to'ldirish seriyasi (hub + 9 o'yin)
import { post as p151 } from "./posts/151-pubgm";
import { post as p152 } from "./posts/152-mlbb-global";
import { post as p153 } from "./posts/153-freefire-global";
import { post as p154 } from "./posts/154-codm-sgmy";
import { post as p155 } from "./posts/155-hok";
import { post as p156 } from "./posts/156-magic-chess-gogo";
import { post as p157 } from "./posts/157-deltaforce";
import { post as p158 } from "./posts/158-asphalt9";
import { post as p159 } from "./posts/159-bigo";
import { post as p160 } from "./posts/160-oyin-hisobini-toldirish";
// «Kupit» seriyasi — Stars, Premium va sovg‘alarni so‘m/rublda sotib olish
import { post as p161 } from "./posts/161-click-payme-orqali-telegram-stars-sotib-olish";
import { post as p163 } from "./posts/163-telegram-sovga-va-nft-sovga-sotib-olish";
// Konsolidatsiya: eski flat maqola AEO ga o‘tkazildi, URL saqlandi
import { post as p164 } from "./posts/164-ozbekistonda-oylik-premium-uza-humo";
// Nuqtali savollar seriyasi — har biri bitta aniq muammoni yechadi
import { post as p165 } from "./posts/165-telegram-xabar-yuborish-stars";
import { post as p166 } from "./posts/166-telegram-gift-yuborilmayapti";
import { post as p167 } from "./posts/167-premium-bor-odamga-premium-sovga";
import { post as p168 } from "./posts/168-telegram-premium-bir-nechta-akkaunt";
import { post as p169 } from "./posts/169-telegram-premium-tugasa-nima-boladi";
import { post as p170 } from "./posts/170-telegramga-kirishda-premium-sms-tolov";
import { post as p171 } from "./posts/171-telegram-gift-havolasini-tekshirish";
import { post as p172 } from "./posts/172-telegram-gift-sotilmayapti";
// Yangi xizmatlar: NFT ijara, qat'iy kursda Steam, taymerli sovg'a
import { post as p173 } from "./posts/173-telegram-nft-sovga-ijarasi";
import { post as p175 } from "./posts/175-taymer-bilan-sovga-yuborish";
// Limited sovg'alar botlarga berilmaydi (14-sentabr); kolleksion NFT — NFT Market'da (21-sentabrdan)
import { post as p176 } from "./posts/176-kolleksion-gift-bot-orqali-olinmaydi";
// Yangi narxlar va to'lov usullari (naqd Paynet, rubl SBP) + Steam hamyon valyutasi
// To'lov usullari bo'yicha alohida qo'llanmalar (Payme, naqd pul)
import { post as p179 } from "./posts/179-payme-orqali-stars-va-premium-sotib-olish";
import { post as p180 } from "./posts/180-naqd-pul-bilan-telegram-stars-sotib-olish";
import { post as p181 } from "./posts/181-telegram-stars-sotish-premium-pubg-uc";
import { post as p182 } from "./posts/182-starspaymee-1-5-yoshda";
import { post as p183 } from "./posts/183-tez-premium-olish";
import { post as p184 } from "./posts/184-1000-stars-olish-click-payme";
// 2026-10-15: tor niyatli qo'llanmalar — username, boshqa odamga Stars,
// balansni tekshirish, Premium muddati, Stars va Premium taqqosi
import { post as p185 } from "./posts/185-telegram-stars-username-qanday-topiladi";
import { post as p186 } from "./posts/186-boshqa-odamga-telegram-stars-sotib-olish";
import { post as p187 } from "./posts/187-telegram-stars-balansini-tekshirish";
import { post as p188 } from "./posts/188-telegram-premium-tugash-sanasini-tekshirish";
import { post as p189 } from "./posts/189-telegram-stars-yoki-premium";
// 2026-10-22: Toncoin → Gram rebrendingi (yangilik niyati, firibgarlik ogohlantirishi)
import { post as p190 } from "./posts/190-toncoin-endi-gram";
// 2026-10-23: Stars obunali pullik kanal — kreator qo'llanmasi (sozlash, narx, yechish)
import { post as p191 } from "./posts/191-telegram-pullik-kanal-stars-obuna";
// 2026-10-23: Stars refund qoidalari — Telegram ichida sarflangan Stars (bot, xabar, auksion, do'kon refundi)
import { post as p192 } from "./posts/192-telegram-stars-qaytarib-olish";
// 2026-10-23: boost darajalari jadvali 1–10 (kanal/guruh), boost manbalari
import { post as p193 } from "./posts/193-telegram-boost-darajalari";
// 2026-10-23: Premium muddatini uzaytirish — faol obuna ustiga qo'shilmaydi (bot qoidasi)
import { post as p194 } from "./posts/194-telegram-premium-muddatini-uzaytirish";
// 2026-10-25: Star reaksiyalari — yoqish, daromad, maxfiylik, so'mdagi narx
import { post as p195 } from "./posts/195-telegram-star-reaksiyalari";
// 2026-10-27: kanal Stars'ini Telegram Ads'ga sarflash yoki yechib olish
import { post as p196 } from "./posts/196-telegram-ads-stars-sarflash";
import { post as p197 } from "./posts/197-telegram-id-orqali-sovga-yuborish";
// 2026-11-06 (Avtoblogyoz): Telegram Wallet va Stars farqi: hamyondagi Gram va yulduzlar bir balansmi?
import { post as p198 } from "./posts/198-telegram-wallet-va-stars-farqi";
// 2026-11-06 (Avtoblogyoz): Fragment’da verifikatsiya endi shart emasmi va nechta akkaunt ulash mumkin?
import { post as p199 } from "./posts/199-fragment-verifikatsiya-shartmi-akkaunt-ulash";
// 2026-11-06 (Avtoblogyoz): Sotib olingan raqamda eski Telegram akkaunt chiqdi: nima qilish kerak?
import { post as p200 } from "./posts/200-auksiondan-olingan-raqamda-telegram-akkaunt";
// 2026-11-06 (Avtoblogyoz): Telegram gift xarid taklifi kelmayapti: sabab va xaridor topish yo‘llari
import { post as p201 } from "./posts/201-nft-gift-xarid-taklifi-kelmayapti";
// 2026-11-06 (Avtoblogyoz): Telegram stiker xatosi: Stars balansi, Premium va sovg‘alarga xavf bormi?
import { post as p202 } from "./posts/202-telegram-stiker-xatosi-stars-akkaunt-himoyasi";
// 2026-11-06 (Avtoblogyoz): Sotishdan oldin NFT sovg‘adan imzoni olib tashlash: kim qiladi, necha Stars?
import { post as p203 } from "./posts/203-nft-sovgadan-imzoni-olib-tashlash";
// 2026-11-06 (Avtoblogyoz): Telegram nomimdan xabar yuborilyapti: seans va botlarni tekshirish
import { post as p204 } from "./posts/204-telegram-nomimdan-xabar-yuborilyapti";
// 2026-11-06 (Avtoblogyoz): Telegram proksi ulash: qo‘shish, o‘chirish va operator nimani ko‘radi
import { post as p205 } from "./posts/205-telegram-proksi-ulash-xavfsizmi";
// 2026-11-06 (Avtoblogyoz): Telegram sovg‘a tiraji: «X/Y» nimani bildiradi va qayerda tekshiriladi
import { post as p206 } from "./posts/206-telegram-sovga-tiraji-nechta-chiqarilgan";
// 2026-11-06 (Avtoblogyoz): NFT sovg‘ani blokcheynga o‘tkazish: TON hamyonga chiqarish mumkinmi?
import { post as p207 } from "./posts/207-nft-sovgani-blokcheynga-otkazish-fragmentsiz";
// 2026-11-06 (Avtoblogyoz): Telegram profilidagi balans tugmasi: Stars balansini hamma ko‘radimi?
import { post as p208 } from "./posts/208-telegram-profil-balans-tugmasi-qr-kod";
// 2026-11-06 (Avtoblogyoz): Telegram bot nomi «ai» bilan tugashi mumkinmi? AI bot uchun nom tanlash
import { post as p209 } from "./posts/209-telegram-ai-bot-nomi-qoshimcha-tanlash";
// 2026-11-07 (Avtoblogyoz): Gram hamyon kartasini bezash: NFT sovg‘ani hozir hamyonga chiqarish kerakmi?
import { post as p210 } from "./posts/210-gram-hamyon-kartasi-nft-sovga-dizayn";
// 2026-11-07 (Avtoblogyoz): Stars yechib oldim: gram.org eksplorerda Gram tushganini qanday ko‘raman?
import { post as p211 } from "./posts/211-stars-yechish-gram-eksplorerda-tekshirish";
// 2026-11-07 (Avtoblogyoz): Telegram «Money» bo‘limi va GRAM Wallet: Stars balansiga aloqasi bormi?
import { post as p212 } from "./posts/212-telegram-money-bolimi-gram-wallet";
// 2026-11-07 (Avtoblogyoz): +888 akkauntga kirishga urinishyapti: Stars va Premium’ni qanday asrayman
import { post as p213 } from "./posts/213-888-akkauntga-kirish-urinishlari-himoya";
// 2026-11-08 (Avtoblogyoz): Tug‘ilgan kunga Telegram sovg‘a: gift, NFT, Premium yoki Stars tanlash
import { post as p214 } from "./posts/214-tugilgan-kunga-telegram-sovga-tanlash";
// 2026-11-08 (Avtoblogyoz): NFT sovg‘a tarixini xariddan oldin qanday tekshirish mumkin?
import { post as p215 } from "./posts/215-nft-sovga-tarixini-xariddan-oldin-tekshirish";
// 2026-11-08 (Avtoblogyoz): Durovga sovg‘a yuborish mumkinmi: mashhur akkauntga gift qanday boradi
import { post as p216 } from "./posts/216-durovga-telegram-sovga-yuborish";
// 2026-11-09 (Avtoblogyoz): Telegram Desktop’da @wallet havolasi hamyon ochsa: Stars va Premium olinadimi?
import { post as p217 } from "./posts/217-telegram-desktop-wallet-havolasi-ichki-hamyon";
// 2026-11-09 (Avtoblogyoz): Tonnel Cash Out 80 foiz: kanal qoldig‘ini rasmiy yechishdan foydalimi?
import { post as p218 } from "./posts/218-gram-earnings-qoldigi-tonnel-cash-out";
// 2026-11-09 (Avtoblogyoz): Stars bilan Telegram reytingi qanday oshadi: to‘ldirish, Premium va refund
import { post as p219 } from "./posts/219-telegram-reyting-stars-sarfi-hisoblash";
// 2026-11-09 (Avtoblogyoz): Walt Telegram Stars: @wallet o‘rniga Stars va Premium’ni so‘mda qanday olish
import { post as p220 } from "./posts/220-walt-wallet-stars-premium-xaridi";
// 2026-11-11 (Avtoblogyoz): Getgems muqobili: NFT sovg‘ani VPN’siz, so‘mda qaysi bozordan olsa bo‘ladi?
import { post as p221 } from "./posts/221-getgems-muqobili-nft-sovga-bozori";
// 2026-11-11 (Avtoblogyoz): Fragment’dagi hamyon ulanishi Stars balansiga xavf tug‘diradimi?
import { post as p222 } from "./posts/222-fragment-hamyon-ulanishi-stars-xavfi";
// 2026-11-12 (Avtoblogyoz): .tg domenga pul tikish arziydimi: qayta sotib foyda qilsa bo‘ladimi?
import { post as p223 } from "./posts/223-tg-domen-investitsiya-arziydimi";
// 2026-11-12 (Avtoblogyoz): macOS Telegram hamyonidagi Gram bilan Stars olaymi yoki so‘mda olgan qulaymi?
import { post as p224 } from "./posts/224-macos-telegram-hamyoni-stars-gram-yoki-som";
// 2026-11-12 (Avtoblogyoz): Hamyonni Telegram akkauntga bog‘lash: Stars va Premium olish uchun kerakmi?
import { post as p225 } from "./posts/225-hamyonni-telegram-akkauntga-boglash-username";
// 2026-11-12 (Avtoblogyoz): Gram hamyon zaxira so‘zlari: kalitni kim saqlaydi va yo‘qolsa nima bo‘ladi?
import { post as p226 } from "./posts/226-non-custodial-gram-hamyon-zaxira-sozlari";
// 2026-11-13 (Avtoblogyoz): Qora fonli NFT sovg‘a: Black fonni topish, narxini baholash va so‘mda olish
import { post as p227 } from "./posts/227-qora-fonli-nft-sovga-topish-olish";
// 2026-11-13 (Avtoblogyoz): Bag Stars bilan sotilgan NFT sovg‘a: tushgan yulduzlar bekor bo‘ladimi?
import { post as p228 } from "./posts/228-bag-stars-bilan-sotilgan-nft-sovga";
// 2026-11-13 (Avtoblogyoz): NFT sovg‘ani do‘stga o‘tkazish: tartib, Stars narxi va oluvchiga nima kerak
import { post as p229 } from "./posts/229-nft-sovgani-dostga-otkazish-tartibi";
// 2026-11-14 (Avtoblogyoz): ton.org Telegram mahsulotlari: qaysi biriga TON hamyon kerak?
import { post as p230 } from "./posts/230-ton-org-telegram-mahsulotlari-hamyon-kerakmi";
// 2026-11-14 (Avtoblogyoz): Spam NFT sovg‘alarimga xavflimi: hamyondagi gift, Stars va Premium
import { post as p231 } from "./posts/231-spam-nft-hamyonda-telegram-sovga-xavfi";
// 2026-11-14 (Avtoblogyoz): Plush Pepe narxi oshadimi: «kit qaytdi» postidan keyin hozir olish kerakmi?
import { post as p232 } from "./posts/232-plush-pepe-kit-xaridi-narx-oshadimi";
// 2026-11-15 (Avtoblogyoz): Fragment’dagi «Telegram Messenger» hamyoni: Stars uchun qaysini tanlaysiz?
import { post as p233 } from "./posts/233-fragment-telegram-messenger-hamyon-stars-xaridi";
// 2026-11-16 (Avtoblogyoz): Sotuvdan yashirilgan Telegram sovg‘ani sotib olsa bo‘ladimi: o‘rniga nima?
import { post as p234 } from "./posts/234-yashirilgan-telegram-sovgani-sotib-olish";
// 2026-11-16 (Avtoblogyoz): +888 raqam narxi tushadimi: Fragment’da floor va sotuvlarni o‘qish
import { post as p235 } from "./posts/235-888-raqam-narxi-fragment-floor-tushadimi";
// 2026-11-16 (Avtoblogyoz): Username flip qilish: «endi 20 ta» limiti rostmi va nom narxini oshiradimi?
import { post as p236 } from "./posts/236-username-flip-20-ta-limit-narx";
// 2026-11-17 (Avtoblogyoz): «Durov qidiruvda» xabari: Stars balansi va Premium’ni saqlaymi yoki sarflaymi?
import { post as p237 } from "./posts/237-durov-qidiruv-stars-balansi-premium";
// 2026-11-17 (Avtoblogyoz): Guruhga spam akkauntlar kirishini to‘xtatish: AI qo‘riqchimi yoki Stars?
import { post as p238 } from "./posts/238-guruhga-spam-akkauntlar-kirishini-toxtatish";
// 2026-11-18 (Avtoblogyoz): Telegram Rich Messages nima: boy xabar Telegraph o‘rnini bosadimi?
import { post as p239 } from "./posts/239-telegram-rich-messages-boy-xabar-nima";
// 2026-11-18 (Avtoblogyoz): Bot rich xabarida Stars to‘lov: katalog va invoice birga ishlaydimi?
import { post as p240 } from "./posts/240-bot-rich-xabar-stars-tolov-katalog";
// 2026-11-18 (Avtoblogyoz): Telegram bot bloklanishi: «faqat Stars» qoidasi va endi qanday to‘lanadi?
import { post as p241 } from "./posts/241-telegram-bot-bloklanishi-stars-qoidasi";
// 2026-11-19 (Avtoblogyoz): Gram Wallet chiqdi: Stars va Premium uchun MyTonWallet’dan ko‘chish kerakmi?
import { post as p242 } from "./posts/242-gram-wallet-mytonwallet-stars-premium-xaridi";
// 2026-11-19 (Avtoblogyoz): Fragment’da stablecoin to‘lov: Stars va Premium uchun kutish kerakmi?
import { post as p243 } from "./posts/243-fragment-stablecoin-tolov-stars-kutish-kerakmi";
// 2026-11-20 (Avtoblogyoz): Telegram reklamasidagi do‘kon aldadi: pulni qaytarsa bo‘ladimi?
import { post as p244 } from "./posts/244-telegram-reklama-dokoni-aldasa-pul-qaytarish";
// 2026-11-20 (Avtoblogyoz): Bot vidjetida Stars to‘lov olsa bo‘ladimi: vitrina, invoice va TON so‘rovi
import { post as p245 } from "./posts/245-bot-html-vidjet-stars-tolov-dokon";
// 2026-11-20 (Avtoblogyoz): Telegram Desktop orqali story qo‘yish: kanal admini hozir nima qila oladi
import { post as p246 } from "./posts/246-telegram-desktop-kanalga-story-qoyish";
// 2026-11-23 (Avtoblogyoz): Bot uchun Stars obuna: qanday tarif, narx va muddat qo‘yiladi?
import { post as p247 } from "./posts/247-bot-mini-ilova-stars-obuna-biznes-model";
// 2026-11-23 (Avtoblogyoz): Biznes uchun Telegram Stars ko‘p miqdorda: byudjetdan hisobotgacha
import { post as p248 } from "./posts/248-biznes-uchun-stars-kop-miqdorda-tarqatish";
// 2026-11-24 (Avtoblogyoz): Telegram kanalda direct messages: qanday yoqiladi va xabarga qancha Stars?
import { post as p249 } from "./posts/249-kanal-direct-messages-stars-narxi";
// 2026-11-30 (Avtoblogyoz): Botga Stars bilan to‘lash xavfsizmi: to‘lovdan oldin nimani tekshirasiz
import { post as p250 } from "./posts/250-botga-stars-bilan-tolashdan-oldin-tekshiruv";
// 2026-12-01 (Avtoblogyoz): Telegram Stars maxfiyligi: to‘lasangiz bot, kanal va do‘st nimani ko‘radi?
import { post as p251 } from "./posts/251-telegram-stars-maxfiylik-kim-nimani-koradi";
// 2026-12-01 (Avtoblogyoz): Telegram akkaunt yo‘qolsa Stars balansi nima bo‘ladi: telefon, SIM, o‘g‘irlik
import { post as p252 } from "./posts/252-akkaunt-yoqolsa-stars-balansi-nima-boladi";
// 2026-12-02 (Avtoblogyoz): Telegram Stars 21 kunlik kutish muddati: Stars qachon yechiladi?
import { post as p253 } from "./posts/253-telegram-stars-21-kunlik-kutish-muddati";
// 2026-12-02 (Avtoblogyoz): Telegram kanalga sovg‘a yuborish: tugma qayerda, ismni yashirish va upgrade
import { post as p254 } from "./posts/254-telegram-kanalga-sovga-yuborish";
// 2026-12-02 (Avtoblogyoz): Botda Stars to‘lovidan keyin nima qilinadi: yetkazish, takror va qaytarish
import { post as p255 } from "./posts/255-bot-stars-tolovidan-keyin-yetkazish-qaytarish";
// 2026-12-02 (Avtoblogyoz): XTR, /paysupport, Star reaksiya nima? Telegram Stars atamalari lug‘ati
import { post as p256 } from "./posts/256-telegram-stars-atamalari-lugati";
// 2026-12-02 (Avtoblogyoz): «Bepul Telegram Stars» firibgarlikmi? 6 afsona va balansni himoyalash
import { post as p257 } from "./posts/257-bepul-telegram-stars-firibgarlik-afsonalar";
// 2026-12-02 (Avtoblogyoz): Telegram sovg‘asini Gram yoki Stars evaziga sotish: qaysi biri foydaliroq?
import { post as p258 } from "./posts/258-sovgani-gram-yoki-stars-evaziga-sotish";
// 2026-12-02 (Avtoblogyoz): Telegram sovg‘a qidiruv filtri: model, fon va belgi bo‘yicha NFT topish
import { post as p259 } from "./posts/259-telegram-sovga-bozori-yangi-qidiruv-filtrlar";
// 2026-12-02 (Avtoblogyoz): Nomimga begona bot o‘tkazildi: akkauntim bloklanadimi, nima qilaman?
import { post as p260 } from "./posts/260-begona-bot-nomimga-otkazildi-ban-xavfi";
// 2026-12-07 (Avtoblogyoz): Telegram ovozli xabar zaifligi: ovozli xabar telefonni buza oladimi?
import { post as p261 } from "./posts/261-telegram-ovozli-xabar-zaiflik-yangilash";
// 2026-12-07 (Avtoblogyoz): Oyiga qancha Telegram Stars kerak: obuna, reaksiya va sovg‘a uchun byudjet
import { post as p262 } from "./posts/262-oyiga-qancha-telegram-stars-kerak-byudjet";
// 2026-12-07 (Avtoblogyoz): Telegram ilovasida Stars sotib oldim, balans yangilanmadi: nima qilaman?
import { post as p263 } from "./posts/263-ilovada-stars-tolov-balans-yangilanmadi";
// 2026-12-07 (Avtoblogyoz): Telegram akkauntni tiklash: telegram.org/restore, SMS yordami va Stars
import { post as p264 } from "./posts/264-telegram-restore-akkauntni-tiklash-sahifasi";
// 2026-12-09 (Avtoblogyoz): Robux sotib olish O‘zbekistonda: birinchi xarid nimadan boshlanadi?
import { post as p265 } from "./posts/265-robux-sotib-olish-ozbekistonda";
// 2026-12-10 (Avtoblogyoz): Standoff 2 Gold sotib olish: telefonda birinchi xarid nimadan boshlanadi?
import { post as p266 } from "./posts/266-standoff-2-gold-sotib-olish";
// 2026-12-10 (Avtoblogyoz): 50 mingga Free Fire olmosi: qancha chiqadi, 30–100 ming so‘m hisobi
import { post as p267 } from "./posts/267-50-ming-somga-free-fire-olmos";
// 2026-12-10 (Avtoblogyoz): PUBG RP qancha UC: Royale Pass uchun yana nechta UC kerak?
import { post as p268 } from "./posts/268-pubg-royale-pass-uchun-qancha-uc-kerak";
// 2026-12-11 (Avtoblogyoz): Robux narxi qancha: 400, 800 va 1 000 Robux paketlarini so‘mda hisoblash
import { post as p269 } from "./posts/269-robux-narxi-paketlar-somda";
// 2026-12-11 (Avtoblogyoz): CODM Garena yoki Global? Call of Duty: Mobile versiyasini tekshirish
import { post as p270 } from "./posts/270-codm-garena-yoki-global-versiyani-aniqlash";
// 2026-12-11 (Avtoblogyoz): Standoff 2 Gold narxi: 100, 500 va 1 000 Gold necha so‘m turadi?
import { post as p271 } from "./posts/271-standoff-2-gold-narxi-somda";
// 2026-12-12 (Avtoblogyoz): BIGO LIVE’da sovg‘a uchun olmos kimning ID’siga olinadi?
import { post as p272 } from "./posts/272-bigo-live-sovga-uchun-kimning-id-siga-olmos";
// 2026-12-12 (Avtoblogyoz): Mobile Legends Weekly Pass yoki olmos: bugungi skin uchun qaysi biri?
import { post as p273 } from "./posts/273-mlbb-weekly-pass-yoki-olmos-paketi";
// 2026-12-12 (Avtoblogyoz): Steam balans 1 ga 1: $10 tanlasam hamyonga qancha tushadi?
import { post as p274 } from "./posts/274-steam-balans-1-ga-1-10-dollar";
// 2026-12-12 (Avtoblogyoz): Brawl Stars Gems yoki Pass: aniq skin uchun qaysi birini olish kerak?
import { post as p275 } from "./posts/275-brawl-stars-skin-gems-yoki-brawl-pass";
// 2026-12-13 (Avtoblogyoz): NFT ijara narxi: botdagi summa bir kunlikmi yoki butun muddatlikmi?
import { post as p276 } from "./posts/276-nft-ijara-narxi-somda-hisoblash";
// 2026-12-13 (Avtoblogyoz): Turkiya eSIM raqam beradimi: +90 raqam va qo‘ng‘iroq qachon bo‘ladi?
import { post as p277 } from "./posts/277-turkiya-esim-raqam-beradimi";
// 2026-12-14 (Avtoblogyoz): Blood Strike BC nima: Gold bilan bir xil valyutami yoki boshqami?
import { post as p278 } from "./posts/278-blood-strike-bc-nima-gold";
// 2026-12-14 (Avtoblogyoz): Free Fire olmos narxi: 110, 341 va 572 olmos necha so‘m turadi?
import { post as p279 } from "./posts/279-free-fire-olmos-narxi-110-341-572";
// 2026-12-14 (Avtoblogyoz): 325 UC yoki 660 UC: PUBG Mobile’da ikkita 325 olish foydaliroqmi?
import { post as p280 } from "./posts/280-pubg-325-uc-yoki-660-uc";
// 2026-12-14 (Avtoblogyoz): BIGO LIVE’da sovg‘a yuborish: efirda qaysi tugma olmosni sarflaydi?
import { post as p281 } from "./posts/281-bigo-live-efirda-birinchi-sovga-yuborish";
// 2026-12-20 (Avtoblogyoz): Mobile Legends ID qayerda? 2 ta maydonga nima yozaman?
import { post as p282 } from "./posts/282-mobile-legends-id-qayerda-server-id";
// 2026-12-21 (Avtoblogyoz): eSIM nima va plastik SIM kartasiz internet qanday ishlaydi?
import { post as p285 } from "./posts/285-esim-nima-qanday-ishlaydi";
// 2026-12-23 (Avtoblogyoz): UzCard bilan Steam balansini $5 ga qanday to‘ldiraman?
import { post as p291 } from "./posts/291-uzcard-humo-steam-balans-toldirish";
// 2026-12-24 (qo‘lda yozilgan): Roblox kodi, xorijiy raqam (eSIM), NFT gift ijarasi to‘lovi
import { post as p292 } from "./posts/292-roblox-redeem-kod-telefonda-kiritish";
import { post as p293 } from "./posts/293-xorijiy-raqam-sotib-olish-esim";
import { post as p294 } from "./posts/294-nft-ijara-click-payme-orqali-tolash";
import { post as p295 } from "./posts/295-yangi-yilga-telegram-premium-sovga";
import { post as p296 } from "./posts/296-telegram-premium-3-oylik-yoki-6-oylik";
import { post as p297 } from "./posts/297-rossiyadan-telegram-premium-sbp";
// 2026-12-25 (qo‘lda yozilgan): Premium — iPhone, Android, PremiumBot, Uzum Bank
import { post as p298 } from "./posts/298-iphone-telegram-premium-olish";
import { post as p299 } from "./posts/299-android-telegram-premium-olish";
import { post as p300 } from "./posts/300-premiumbot-ishlamayapti";
import { post as p301 } from "./posts/301-uzum-bank-orqali-telegram-premium";
import { post as p302 } from "./posts/302-telegram-premium-tolovda-ustama";
import { post as p303 } from "./posts/303-chet-elga-telegram-premium-sovga";
import { post as p304 } from "./posts/304-talabaga-telegram-premium-kerakmi";
// 2026-12-31 (Avtoblogyoz): Username’siz odamga Telegram Premium sovg‘a qilish
import { post as p305 } from "./posts/305-usernamesiz-premium-sovga";
// 2026-12-31 (Avtoblogyoz): Telegram Premiumni kafolat bilan sotib olish
import { post as p306 } from "./posts/306-telegram-premium-to-lovdan-oldin-tekshirish-pul-qaytarish";
// 2026-12-31 (Avtoblogyoz): Click orqali Telegram Premium: qaysi summani tasdiqlaysiz?
import { post as p307 } from "./posts/307-click-orqali-telegram-premium";
// 2026-12-31 (Avtoblogyoz): Xodimlarga Telegram Premium: kimdan boshlash kerak?
import { post as p308 } from "./posts/308-xodimlarga-telegram-premium-olinganda-qaysi-boshlash";
// 2027-01-01 (Avtoblogyoz): Blood Strike donat Uzbekistan — Gold olishning 7 qadami
import { post as p309 } from "./posts/309-blood-strike-gold-sotib-olish";
// 2027-01-01 (Avtoblogyoz): Skin uchun olmos hisoblash — 899 ga qancha yetmaydi?
import { post as p310 } from "./posts/310-mobile-legends-skin-uchun-olmos-hisoblash";
// 2027-01-01 (Avtoblogyoz): Brawl Stars donat Uzbekistan — xaridning 7 qadami qanday?
import { post as p311 } from "./posts/311-brawl-stars-donat-uzbekistan";
// 2027-01-01 (Avtoblogyoz): Brawl Pass Plus farqi — mavsum skini uchun Plus shartmi?
import { post as p312 } from "./posts/312-brawl-pass-plus-farqi";
// 2027-01-02 (Avtoblogyoz): CODM Player ID: 4 qadam va UID bilan adashmaslik
import { post as p313 } from "./posts/313-codm-player-id-qayerda-uid-farqi";
// 2027-01-02 (Avtoblogyoz): StarsPaymee Roblox Gift Card: botda 6 qadamda olish
import { post as p314 } from "./posts/314-roblox-gift-card-starspaymee-bot";
// 2027-01-02 (Avtoblogyoz): Standoff 2 ID qayerda? Nikdan ajratishning 5 qadami
import { post as p315 } from "./posts/315-standoff-2-id-qayerda-nik-farqi";
// Gift marketlar nomidan yozadigan soxta akkauntlar (Telegram ogohlantirishi)

/** Barcha AEO-optimized maqolalar (sana bo‘yicha yangidan eskiga). */
// Eski maqolalarda fayl raqami doimiy ID. Yangi maqolalarga uni avtoblogning o‘zi yozadi.
export type RegisteredPost = AeoPost & { articleId: number; legacyCopy?: boolean };

function legacy(articleId: number, post: AeoPost): RegisteredPost {
  // Avtoblog eski faylni qayta yozganda ham yangi, ruknga mos matnni olamiz.
  return { ...post, articleId, legacyCopy: !("articleId" in post) };
}

export const aeoPosts: RegisteredPost[] = [
  legacy(3, p03),
  legacy(4, p04),
  legacy(5, p05),
  legacy(6, p06),
  legacy(8, p08),
  legacy(9, p09),
  legacy(11, p11),
  legacy(13, p13),
  legacy(14, p14),
  legacy(15, p15),
  legacy(18, p18),
  legacy(21, p21),
  legacy(22, p22),
  legacy(23, p23),
  legacy(24, p24),
  legacy(25, p25),
  legacy(31, p31),
  legacy(33, p33),
  legacy(34, p34),
  legacy(36, p36),
  legacy(37, p37),
  legacy(38, p38),
  legacy(39, p39),
  legacy(40, p40),
  legacy(41, p41),
  legacy(43, p43),
  legacy(44, p44),
  legacy(47, p47),
  legacy(48, p48),
  legacy(50, p50),
  legacy(52, p52),
  legacy(54, p54),
  legacy(55, p55),
  legacy(56, p56),
  legacy(57, p57),
  legacy(58, p58),
  legacy(59, p59),
  legacy(60, p60),
  legacy(61, p61),
  legacy(63, p63),
  legacy(68, p68),
  legacy(70, p70),
  legacy(72, p72),
  legacy(73, p73),
  legacy(76, p76),
  legacy(80, p80),
  legacy(83, p83),
  legacy(84, p84),
  legacy(88, p88),
  legacy(90, p90),
  legacy(94, p94),
  legacy(95, p95),
  legacy(97, p97),
  legacy(99, p99),
  legacy(100, p100),
  legacy(103, p103),
  legacy(105, p105),
  legacy(106, p106),
  legacy(111, p111),
  legacy(113, p113),
  legacy(117, p117),
  legacy(118, p118),
  legacy(119, p119),
  legacy(125, p125),
  legacy(133, p133),
  legacy(135, p135),
  legacy(138, p138),
  legacy(139, p139),
  legacy(140, p140),
  legacy(146, p146),
  legacy(147, p147),
  legacy(150, p150),
  legacy(151, p151),
  legacy(152, p152),
  legacy(153, p153),
  legacy(154, p154),
  legacy(155, p155),
  legacy(156, p156),
  legacy(157, p157),
  legacy(158, p158),
  legacy(159, p159),
  legacy(160, p160),
  legacy(161, p161),
  legacy(163, p163),
  legacy(164, p164),
  legacy(165, p165),
  legacy(166, p166),
  legacy(167, p167),
  legacy(168, p168),
  legacy(169, p169),
  legacy(170, p170),
  legacy(171, p171),
  legacy(172, p172),
  legacy(173, p173),
  legacy(175, p175),
  legacy(176, p176),
  legacy(179, p179),
  legacy(180, p180),
  legacy(181, p181),
  legacy(182, p182),
  legacy(183, p183),
  legacy(184, p184),
  legacy(185, p185),
  legacy(186, p186),
  legacy(187, p187),
  legacy(188, p188),
  legacy(189, p189),
  legacy(190, p190),
  legacy(191, p191),
  legacy(192, p192),
  legacy(193, p193),
  legacy(194, p194),
  legacy(195, p195),
  legacy(196, p196),
  legacy(197, p197),
  legacy(198, p198),
  legacy(199, p199),
  legacy(200, p200),
  legacy(201, p201),
  legacy(202, p202),
  legacy(203, p203),
  legacy(204, p204),
  legacy(205, p205),
  legacy(206, p206),
  legacy(207, p207),
  legacy(208, p208),
  legacy(209, p209),
  legacy(210, p210),
  legacy(211, p211),
  legacy(212, p212),
  legacy(213, p213),
  legacy(214, p214),
  legacy(215, p215),
  legacy(216, p216),
  legacy(217, p217),
  legacy(218, p218),
  legacy(219, p219),
  legacy(220, p220),
  legacy(221, p221),
  legacy(222, p222),
  legacy(223, p223),
  legacy(224, p224),
  legacy(225, p225),
  legacy(226, p226),
  legacy(227, p227),
  legacy(228, p228),
  legacy(229, p229),
  legacy(230, p230),
  legacy(231, p231),
  legacy(232, p232),
  legacy(233, p233),
  legacy(234, p234),
  legacy(235, p235),
  legacy(236, p236),
  legacy(237, p237),
  legacy(238, p238),
  legacy(239, p239),
  legacy(240, p240),
  legacy(241, p241),
  legacy(242, p242),
  legacy(243, p243),
  legacy(244, p244),
  legacy(245, p245),
  legacy(246, p246),
  legacy(247, p247),
  legacy(248, p248),
  legacy(249, p249),
  legacy(250, p250),
  legacy(251, p251),
  legacy(252, p252),
  legacy(253, p253),
  legacy(254, p254),
  legacy(255, p255),
  legacy(256, p256),
  legacy(257, p257),
  legacy(258, p258),
  legacy(259, p259),
  legacy(260, p260),
  legacy(261, p261),
  legacy(262, p262),
  legacy(263, p263),
  legacy(264, p264),
  legacy(265, p265),
  legacy(266, p266),
  legacy(267, p267),
  legacy(268, p268),
  legacy(269, p269),
  legacy(270, p270),
  legacy(271, p271),
  legacy(272, p272),
  legacy(273, p273),
  legacy(274, p274),
  legacy(275, p275),
  legacy(276, p276),
  legacy(277, p277),
  legacy(278, p278),
  legacy(279, p279),
  legacy(280, p280),
  legacy(281, p281),
  p282,
  p285,
  p291,
  p292,
  p293,
  p294,
  p295,
  p296,
  p297,
  p298,
  p299,
  p300,
  p301,
  p302,
  p303,
  p304,
  p305,
  p306,
  p307,
  p308,
  p309,
  p310,
  p311,
  p312,
  p313,
  p314,
  p315,
].sort((a, b) => (a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : 0));

const bySlug = new Map(aeoPosts.map((p) => [p.slug, p]));

export const aeoSlugs: string[] = aeoPosts.map((p) => p.slug);

export function getAeoPostBySlug(slug: string): RegisteredPost | undefined {
  return bySlug.get(slug);
}
