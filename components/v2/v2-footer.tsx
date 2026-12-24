import Image from "next/image";
import { LegalLinks } from "@/components/layout/legal-links";
import { Link } from "@/i18n/navigation";

export type V2FooterLabels = {
  tagline: string;
  sections: string;
  products: string;
  premium: string;
  gifts: string;
  blog: string;
  support: string;
  rights: string;
};

/** V2 (qorong‘u) footer. */
export function V2Footer({
  labels,
  botUrl,
  supportUrl,
}: {
  labels: V2FooterLabels;
  botUrl: string;
  supportUrl: string;
}) {
  const year = new Date().getFullYear();
  const linkCls = "foot-muted transition hover:text-white";

  return (
    <footer className="footer2">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link className="logo2" href="/" aria-label="StarsPaymee">
            <Image src="/shop/v1/star-120.webp" alt="" width={40} height={40} unoptimized />
            <span>StarsPaymee</span>
          </Link>
          <p className="foot-muted mt-4 max-w-sm">{labels.tagline}</p>
          <LegalLinks className={linkCls} />
        </div>

        <nav aria-label={labels.sections}>
          <p className="foot-head">{labels.sections}</p>
          <div className="mt-4 flex flex-col gap-2.5">
            <Link href="/stars" className={linkCls}>
              {labels.products}
            </Link>
            <Link href="/premium" className={linkCls}>
              {labels.premium}
            </Link>
            <Link href="/gifts" className={linkCls}>
              {labels.gifts}
            </Link>
            <Link href="/gampay" className={linkCls}>
              GamPay
            </Link>
            <Link href="/blog" className={linkCls}>
              {labels.blog}
            </Link>
          </div>
        </nav>

        <div>
          <p className="foot-head">Telegram</p>
          <div className="mt-4 flex flex-col gap-2.5">
            <a data-cta="footer" href={botUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
              @StarsPaymee_bot
            </a>
            <a href={supportUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {labels.support}
            </a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <p className="foot-muted mt-12 border-t border-white/[0.09] pt-6">
          © {year} StarsPaymee. {labels.rights}
        </p>
      </div>
    </footer>
  );
}
