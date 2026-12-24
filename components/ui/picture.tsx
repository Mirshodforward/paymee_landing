type Props = {
  /** Kengaytmasiz manzil va kenglik: `/phone/v1/hero-uz-1400` → `.avif` va `.webp`. */
  files: readonly { path: string; width: number }[];
  width: number;
  height: number;
  alt: string;
  /** Rasm sahifada egallaydigan joy — brauzer shunga qarab faylni tanlaydi. */
  sizes: string;
  className?: string;
  /** Birinchi ekrandagi rasm: kechiktirilmaydi va birinchi navbatda yuklanadi. */
  eager?: boolean;
  /** Ustma-ust turgan ekranlardan ko'rinmayotgani: ekran o'quvchi o'tkazib yuboradi. */
  hidden?: boolean;
};

/**
 * Oldindan siqilgan AVIF/WebP rasm. `next/image` ishlatilmaydi: fayllar tayyor,
 * serverda birinchi ochilishda qayta ishlash shart emas.
 */
export function Picture({ files, width, height, alt, sizes, className, eager = false, hidden }: Props) {
  const set = (ext: string) => files.map((f) => `${f.path}.${ext} ${f.width}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        className={className}
        src={`${files[0].path}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        aria-hidden={hidden || undefined}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
