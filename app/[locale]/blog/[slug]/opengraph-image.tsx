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

function resolveCover(locale: string, slug: string): { title: string; keywords: readonly string[] } {
  const aeo = getAeoPostBySlug(slug);
  if (aeo) {
    const c = resolveAeoContent(aeo, locale === "ru" ? "ru" : locale === "en" ? "en" : "uz");
    return { title: c.title, keywords: aeo.keywords };
  }
  const post = getPostBySlug(slug);
  if (post) return { title: localizeBlogPost(post, locale).title, keywords: post.seoKeywords ?? [] };
  return notFound();
}

export default async function Image({ params }: Props) {
  const { locale, slug } = await params;
  const { title, keywords } = resolveCover(locale, slug);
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
