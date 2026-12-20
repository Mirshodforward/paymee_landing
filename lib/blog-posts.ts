export type BlogCategory = "Stars" | "Premium" | "Gifts" | "Biznes" | "Steam" | "O‘yinlar" | "Telegram" | "Xavfsizlik";

export type BlogTranslation = {
  title: string;
  excerpt: string;
  paragraphs: string[];
  dateModified: string;
};

export interface BlogPost {
  /** Qo‘lda yozilgan maqolalar uchun ajratilgan doimiy raqam. */
  articleId: number;
  translations?: Partial<Record<"ru" | "en", BlogTranslation>>;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  /** ISO yyyy-mm-dd */
  datePublished: string;
  paragraphs: string[];
  /** Meta keywords (qo'shimcha SEO) */
  seoKeywords?: string[];
}

/** Maqolalar mavzusi [StarsJoy blog](https://www.starsjoy.uz/blog) dagi strukturaga oʻxshash; matnlar StarsPaymee uchun asl yozuv. */
export const blogPosts: BlogPost[] = ([
  {
    articleId: 1000001,
    slug: "telegram-premium-muddati-yangilash-2026",
    category: "Premium",
    datePublished: "2026-05-05",
    title: "Telegram Premium muddati tugadi: yangilash yo‘llari va nima qilish kerak",
    excerpt:
      "Premium tugagach akkaunt rejimi o‘zgarmaydi, lekin ayrim imtiyozlar chiqadi. Muddatni qanday tekshirish va UzCard/HUMO orqali eng tez yangilash.",
    paragraphs: [
      "Telegram Premium muddati tugaganda ijtimoiy tarmoq sizni darhol bloklamaydi: chatlar va kanallar qoladi, biroq kattaroq fayl yuborish, tezkor yuklash va vizual sozlamalar cheklanishi mumkin.",
      "Muddatingizni iOS, Android yoki desktop sozlamalaridagi «Telegram Premium» bo‘limidan ko‘rishingiz mumkin. Agar avtomatik uzaytirish yoqilmagan bo‘lsa, har biri alohida xarid talab qilinadi.",
      "O‘zbekistonda bank kartasi bilan xarid qilganda bot yoki Mini App ichida foydalanuvchini tekshirish va paketni (3, 6 yoki 12 oy) tanlash muhim. StarsPaymee buyurtma statusini real vaqtda ko‘rsatadi.",
      "Uzaytirishdan oldin aksiya kodini tekshirish va boshqa obuna bo‘lsa, yangi muddat ustma-usta qolishiga qarab qaror qiling.",
    ],
  },
  {
    articleId: 1000002,
    slug: "telegram-stars-balans-qanday-korish-2026",
    category: "Stars",
    datePublished: "2026-05-02",
    title: "Telegram Stars balansini qanday ko‘rish va tekshirish (2026)",
    excerpt:
      "Mobil ilova, desktop va @PremiumBot kabi vositalar orqali qoldiq va tarixni aniqlash.",
    paragraphs: [
      "Stars balansi odatda sozlamalar yoki akkaunt bo‘limida ko‘rinadi; platforma yangilanganda uning joylashuvi o‘zgarishi mumkin.",
      "Tranzaksiya tarixini koʻrish noqulay toʻlovlar uchun foydali.",
      "Agar boshqa xizmat orqali yulduz olgan boʻlsangiz, buyurtma ID bilan supportga murojaat qilish tezlashadi.",
    ],
  },
  {
    articleId: 1000003,
    slug: "telegram-sms-kod-kelmayotganda",
    translations: {
      ru: {
        title: "Не приходит код Telegram по СМС. Где его искать?",
        excerpt: "Проверьте номер, способ доставки и уже открытые сеансы Telegram. Код для входа может появиться в приложении на другом устройстве.",
        dateModified: "2026-12-19",
        paragraphs: [
          "Проверьте номер на экране входа, включая код страны. Если в телефоне две SIM-карты, убедитесь, что нужная SIM активна и принимает сообщения.",
          "Посмотрите, куда Telegram отправил код. Если вы уже вошли в аккаунт на компьютере или другом телефоне, откройте там служебный чат Telegram. Код мог прийти в приложение.",
          "Если на экране указано СМС, дождитесь окончания таймера и воспользуйтесь доступным способом повторной отправки. Если не приходят и другие сообщения, обратитесь к оператору связи.",
          "Вводите код только в приложении, где сами начали вход. Никому его не пересылайте. Если войти по-прежнему не получается, воспользуйтесь формой поддержки на telegram.org/support.",
        ],
      },
      en: {
        title: "Telegram login code missing? Where to check before retrying",
        excerpt: "Check the phone number, the delivery method and your other signed-in devices. Telegram may send the code to an existing session instead of an SMS.",
        dateModified: "2026-12-19",
        paragraphs: [
          "Check the number on the sign-in screen, including the country code. If your phone has two SIM cards, make sure the right one is active and can receive texts.",
          "Read the delivery message on the sign-in screen. If you already use Telegram on another phone or computer, open the verified Telegram service chat there. Your login code may be waiting in that chat.",
          "If the screen says the code was sent by SMS, wait for the timer and use the retry option when it appears. If other text messages are missing too, ask your mobile carrier to check the line.",
          "Only enter the code where you started the login. Never forward it to anyone. If you still cannot sign in, use Telegram’s support form at telegram.org/support.",
        ],
      },
    },
    category: "Telegram",
    datePublished: "2026-04-11",
    title: "Telegram SMS kodi koʻrinmayapti: yoʻnalish va tuzatish yoʻllari",
    excerpt:
      "SIM, tarmoq yoki taʼqiq — birinchi qoʻngʻiroqlar roʻyxati va operator bilan aloqa.",
    paragraphs: [
      "SMS kechiktirilishi tarmoq yukidagi vaqtinchalik hodisalar bilan bog‘liq boʻlishi mumkin.",
      "Ilova yoʻnalgan raqami oʻzgagan boʻlsa, akkauntni qayta ulash zarur boʻladi.",
      "Premium yoki boshqa rasmiy yoʻllar aksariyat yoʻnalishlarida qoʻshimcha imkoniyat beradi — Telegram dokumentatsiyasini kuzating.",
    ],
  },
] as BlogPost[]).sort((a, b) =>
  a.datePublished < b.datePublished ? 1 : a.datePublished > b.datePublished ? -1 : 0,
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: BlogCategory | "hammasi"): BlogPost[] {
  if (category === "hammasi") return blogPosts;
  return blogPosts.filter((p) => p.category === category);
}

export const blogCategories: BlogCategory[] = ["Stars", "Premium", "Gifts", "Biznes", "Steam", "O‘yinlar", "Telegram", "Xavfsizlik"];
