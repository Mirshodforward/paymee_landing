/**
 * Maqola muqovasi — `app/[locale]/blog/[slug]/opengraph-image.tsx` yaratgan rasm.
 * Oddiy <img>: rasm marshrut orqali tayyorlanadi, next/image optimizatsiyasi kerak emas.
 */
export function BlogCover({ locale, slug, title }: { locale: string; slug: string; title: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/${locale}/blog/${slug}/opengraph-image`}
      width={1200}
      height={630}
      alt={title}
      loading="eager"
      fetchPriority="high"
      style={{ width: "100%", height: "auto", borderRadius: 16, marginTop: 26 }}
    />
  );
}
