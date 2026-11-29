import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/lib/site";

export type LegalLocale = "uz" | "ru" | "en";

/** Sahifa tili — ro‘yxatda bo‘lmasa uz (blog bilan bir xil zaxira qoidasi). */
export function legalLocale(locale: string): LegalLocale {
  return locale === "ru" || locale === "en" ? locale : "uz";
}

/** Hujjat bo‘limi: sarlavha + bloklar. Satr → <p>, satrlar ro‘yxati → <ul>. */
export type LegalSection = { title: string; blocks: Array<string | string[]> };

export function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={i} style={{ display: "grid", gap: 14 }}>
          <h2 id={`s${i + 1}`} style={{ marginBottom: 0 }}>
            {i + 1}. {s.title}
          </h2>
          {s.blocks.map((b, j) =>
            Array.isArray(b) ? (
              <ul key={j}>
                {b.map((li, k) => (
                  <li key={k}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={j}>{b}</p>
            ),
          )}
        </section>
      ))}
    </>
  );
}

const HOME = { uz: "Bosh sahifa", ru: "Главная", en: "Home" } as const;

/**
 * Huquqiy sahifalarning umumiy ramkasi: breadcrumb, H1, kirish, tana va
 * BreadcrumbList + WebPage JSON-LD. Blog maqolasi bilan bir xil o‘lcham (820px)
 * va `prose-v2` tipografiyasi — alohida CSS yozilmagan.
 */
export function LegalFrame({
  locale,
  path,
  title,
  intro,
  meta,
  pageType = "WebPage",
  children,
}: {
  locale: string;
  path: "/aloqa" | "/oferta" | "/maxfiylik";
  title: string;
  intro?: string;
  /** Sarlavha ostidagi kichik qator — masalan «Amal qiladi: 2026-10-20 dan» */
  meta?: string;
  pageType?: "WebPage" | "ContactPage";
  children: ReactNode;
}) {
  const base = getSiteUrl();
  const url = `${base}/${locale}${path}`;
  const l = legalLocale(locale);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: HOME[l], item: `${base}/${locale}` },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  };
  const pageLd = {
    "@context": "https://schema.org",
    "@type": pageType,
    name: title,
    url,
    inLanguage: locale,
    isPartOf: { "@id": `${base}/#website` },
    about: { "@id": `${base}/#organization` },
    publisher: { "@type": "Organization", name: siteConfig.name, url: base },
  };

  return (
    <section className="sec v2-blog-page">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={pageLd} />
      <article className="wrap" style={{ maxWidth: 820 }}>
        <nav
          aria-label="Breadcrumb"
          className="rv"
          style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", fontSize: 13.5, color: "var(--muted)" }}
        >
          <Link href="/">{HOME[l]}</Link>
          <span>/</span>
          <span style={{ color: "var(--text)", fontWeight: 600 }}>{title}</span>
        </nav>
        <header className="rv" style={{ marginTop: 30 }}>
          <h1
            style={{
              fontFamily: "var(--disp)",
              fontWeight: 800,
              fontSize: "clamp(1.9rem,4vw,2.8rem)",
              lineHeight: 1.15,
              letterSpacing: "-.01em",
            }}
          >
            {title}
          </h1>
          {meta ? (
            <p style={{ marginTop: 14, fontFamily: "var(--mono2)", fontSize: 12.5, color: "var(--muted)" }}>{meta}</p>
          ) : null}
          {intro ? (
            <p className="sec-sub" style={{ marginTop: 18 }}>
              {intro}
            </p>
          ) : null}
        </header>
        <div className="prose-v2 rv" style={{ marginTop: 36 }}>
          {children}
        </div>
      </article>
    </section>
  );
}
