import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";
import { blogRedirects, legacyBlogRedirects } from "./lib/blog/redirects";
import { routing } from "./i18n/routing";
import { GEMPAY_URL } from "./lib/site";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // O'z serverimizda (nginx + pm2) ishlaydi: build natijasi .next/standalone — o'zi ishlaydigan server
  output: "standalone",
  // Sahifa keshi RAM'da emas, diskda (.next/server): jarayon xotirasi o'smaydi
  cacheMaxMemorySize: 0,
  // gzip nginx'da
  compress: false,
  // Rasm optimizatsiyasi: AVIF/WebP (kichikroq hajm), uzoq muddatli kesh.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 kun — logotip kabi o‘zgarmas rasmlar uchun
  },

  /** Telefon suratlari va do'kon ikonkalari: papkada versiya bor (`v1`), fayl hech qachon o'zgarmaydi. */
  async headers() {
    return ["/phone/:path*", "/shop/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }));
  },

  /**
   * Birlashtirilgan bloglarning eski URL’lari — doimiy yo‘naltirish.
   *
   * Ro‘yxat `lib/blog/redirects.ts` da; shu bitta manbadan ham HTTP
   * redirect, ham sitemap/RSS filtri oziqlanadi. Har bir slug uchun uchala
   * til alohida yoziladi, chunki `localePrefix: "always"` — URL doim
   * `/uz/...`, `/ru/...` yoki `/en/...` bilan boshlanadi va yo‘naltirish
   * til ichida qoladi.
   *
   * Bu redirect’lar Proxy’dan (next-intl middleware) OLDIN ishlaydi, ya’ni
   * eski havola bitta qadamda yakuniy URL’ga tushadi — zanjir hosil
   * bo‘lmaydi.
   */
  async redirects() {
    return [
      /**
       * Apex → www, 308 (doimiy). Vercel domen sozlamasi bu redirectni
       * chekkada o'zi qiladi va odatda 307 beradi — dashboard'da 308 ga
       * o'tkazilsa yoki apex ham loyihaga to'g'ridan-to'g'ri ulansa, shu
       * qoida ishlaydi va kod Vercel sozlamasiga bog'liq bo'lmay qoladi.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "starstg.uz" }],
        destination: "https://www.starstg.uz/:path*",
        permanent: true,
      },
      // Til prefiksi bo‘lmasa, eski manzildan o‘zbekcha sahifaga bir qadamda.
      ...legacyBlogRedirects.map(({ from, to, toPath }) => ({
        source: `/blog/${encodeURI(from)}`,
        destination: `/${routing.defaultLocale}${toPath ?? `/blog/${to}`}`,
        permanent: true,
      })),
      ...routing.locales.flatMap((locale) =>
        blogRedirects.map(({ from, to, toPath }) => ({
          // ⚠️ Next `source` — path-to-regexp: lotin bo'lmagan belgili slug (masalan ʻ) kodlangan holda
          source: `/${locale}/blog/${encodeURI(from)}`,
          destination: toPath ? `/${locale}${toPath}` : `/${locale}/blog/${to}`,
          permanent: true,
        })),
      ),
      /* O'yin bo'limi alohida saytga ko'chdi — indekslangan eski manzillar
         yo'qolmasligi uchun doimiy yo'naltirish. */
      ...routing.locales.map((locale) => ({
        source: `/${locale}/gampay`,
        destination: GEMPAY_URL,
        permanent: true,
      })),
      { source: "/gampay", destination: GEMPAY_URL, permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
