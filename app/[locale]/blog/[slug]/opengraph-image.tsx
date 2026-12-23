import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/blog-posts";
import { localizeBlogPost } from "@/lib/blog-i18n";
import { getAeoPostBySlug } from "@/lib/blog-aeo";
import { resolveAeoContent } from "@/lib/blog-aeo/types";
import { coverKeyOf, coverTitle, type CoverKey } from "@/lib/og/cover-key";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Sahifa bilan bir xil to‘plam; ro‘yxatda yo‘q slug — 404. */
export const dynamicParams = false;
export { generateStaticParams } from "./page";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Shrift va ikonkalar jarayon davomida bir marta o‘qiladi (har renderda emas). */
let fontData: Promise<Buffer> | undefined;
const icons = new Map<CoverKey, Promise<string>>();

const loadFont = () =>
  (fontData ??= readFile(path.join(process.cwd(), "public/og/fonts/DejaVuSans-Bold.ttf")));

function loadIcon(key: CoverKey): Promise<string> {
  let p = icons.get(key);
  if (!p) {
    p = readFile(path.join(process.cwd(), "public/og/games", `${key}.png`)).then(
      (b) => `data:image/png;base64,${b.toString("base64")}`,
    );
    icons.set(key, p);
  }
  return p;
}

/** Maqola surati — ulashish rasmining foni. */
const loadPhoto = (slug: string) =>
  readFile(path.join(process.cwd(), "public/covers", `${slug}.jpg`)).then(
    (b) => `data:image/jpeg;base64,${b.toString("base64")}`,
  );

function resolveCover(locale: string, slug: string): { title: string; keywords: readonly string[]; photo?: boolean } {
  const aeo = getAeoPostBySlug(slug);
  if (aeo) {
    const c = resolveAeoContent(aeo, locale === "ru" ? "ru" : locale === "en" ? "en" : "uz");
    return { title: c.title, keywords: aeo.keywords, photo: !!aeo.cover };
  }
  const post = getPostBySlug(slug);
  if (post) return { title: localizeBlogPost(post, locale).title, keywords: post.seoKeywords ?? [] };
  return notFound();
}

/** Suratli maqola: suratning chap yarmi ochiq qoladi, sarlavha o‘ngdagi qoramtir qismda. */
function PhotoCard({ photo, title }: { photo: string; title: string }) {
  // «3 rasmiy yo‘l» — raqam qator oxirida yolg‘iz qolmasin
  const text = title.replace(/(\d) (?=\p{L})/gu, "$1\u00a0");
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "DejaVu Sans" }}>
      <img src={photo} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          display: "flex",
          background:
            "linear-gradient(90deg, rgba(24,8,56,0) 36%, rgba(24,8,56,0.9) 55%, rgba(24,8,56,0.96) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 540,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 40px 60px 0",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
          Starstg.uz
        </div>
        <div style={{ display: "block", fontSize: 46, fontWeight: 700, lineHeight: 1.22, color: "#fff", lineClamp: 6 }}>
          {text}
        </div>
        <div style={{ display: "flex", height: 28 }} />
      </div>
    </div>
  );
}

export default async function Image({ params }: Props) {
  const { locale, slug } = await params;
  const { title, keywords, photo } = resolveCover(locale, slug);
  if (photo) {
    const [font, src] = await Promise.all([loadFont(), loadPhoto(slug)]);
    return new ImageResponse(<PhotoCard photo={src} title={coverTitle(title)} />, {
      ...size,
      fonts: [{ name: "DejaVu Sans", data: font, style: "normal", weight: 700 }],
    });
  }
  const key = coverKeyOf(slug, keywords);

  const [font, icon] = await Promise.all([loadFont(), key ? loadIcon(key) : null]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          fontFamily: "DejaVu Sans",
          background:
            "linear-gradient(145deg, #020617 0%, #082f49 42%, #0c4a6e 72%, #229ED9 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
          Starstg.uz
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
          <div style={{ display: "flex", flex: 1 }}>
            <div
              style={{
                display: "block",
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.2,
                color: "#fff",
                lineClamp: 4,
              }}
            >
              {coverTitle(title)}
            </div>
          </div>
          {icon ? (
            <img src={icon} width={220} height={220} alt="" style={{ borderRadius: 44, flexShrink: 0 }} />
          ) : null}
        </div>
        <div style={{ display: "flex", height: 28 }} />
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "DejaVu Sans", data: font, style: "normal", weight: 700 }],
    },
  );
}
