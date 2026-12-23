import type { AeoUiLocale, ArticleCover } from "@/lib/blog-aeo/types";

const CREDIT = { uz: "Surat", ru: "Фото", en: "Photo" };

type Props = { locale: string; slug: string; title: string; cover?: ArticleCover };

/**
 * Maqola muqovasi: surat berilgan bo‘lsa — public/covers/<slug>.webp, aks holda
 * `app/[locale]/blog/[slug]/opengraph-image.tsx` yaratgan rasm.
 * Oddiy <img>: ikkala rasm ham tayyor o‘lchamda, next/image optimizatsiyasi kerak emas.
 */
export function BlogCover({ locale, slug, title, cover }: Props) {
  const ui: AeoUiLocale = locale === "ru" ? "ru" : locale === "en" ? "en" : "uz";
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cover ? `/covers/${slug}.webp` : `/${locale}/blog/${slug}/opengraph-image`}
      width={1200}
      height={630}
      alt={cover ? cover.alt[ui] : title}
      loading="eager"
      fetchPriority="high"
      style={{ width: "100%", height: "auto", borderRadius: 16, marginTop: cover ? 0 : 26 }}
    />
  );
  if (!cover) return image;
  return (
    <figure style={{ margin: "26px 0 0" }}>
      {image}
      {cover.credit ? (
        <figcaption style={{ marginTop: 6, fontSize: 12, color: "var(--muted)" }}>
          {CREDIT[ui]}:{" "}
          <a href={cover.credit.href} target="_blank" rel="noopener noreferrer">
            {cover.credit.label}
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}
