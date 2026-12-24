import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_GAMES_ALL } from "@/components/v2/v2-nav-menus";
import { GAMES } from "@/lib/games";
import { GEMPAY_URL } from "@/lib/site";
import { botDeepLink, type DeepLinkProduct } from "@/lib/telegram-deeplink";

/** Do'konning o'z ikonkalari: tashrif buyuruvchi botda aynan shularni ko'radi. */
const icon = (name: string) => `/shop/v1/${name}.webp`;
const card = (product?: DeepLinkProduct) => botDeepLink({ page: "home", placement: "card", product });
const game = (code: string) => {
  const slug = GAMES.find((g) => g.code === code)?.gempaySlug;
  return slug ? `${GEMPAY_URL.replace(/\/+$/, "")}/oyinlar/${slug}` : card({ kind: "section", key: "games" });
};

export type MainProduct = {
  icon: "stars" | "premium" | "gifts";
  href: "/stars" | "/premium" | "/gifts";
  title: string;
  desc: string;
  bullets: string[];
};

/** «Nimalarni xarid qilish mumkin?»: uchta asosiy mahsulot va do'kondagi qolgan bo'limlar. */
export function Catalogue({ products, cta }: { products: MainProduct[]; cta: string }) {
  const t = useTranslations("v2");
  const more = [
    { icon: "nft", name: "NFT Market", href: card({ kind: "section", key: "nft" }) },
    { icon: "rent", name: t("catRent"), href: card({ kind: "section", key: "nft" }) },
    { icon: "boost", name: t("catBoost"), href: card({ kind: "section", key: "boost" }) },
    { icon: "numbers", name: t("catNumbers"), href: card({ kind: "section", key: "numbers" }) },
    { icon: "esim", name: "eSIM", href: card() },
    { icon: "steam", name: t("catSteam"), href: `${GEMPAY_URL.replace(/\/+$/, "")}/oyinlar/steam` },
    { icon: "pubgm", name: "PUBG Mobile", href: game("pubgm") },
    { icon: "mlbb", name: "Mobile Legends", href: game("mlbb_global") },
    { icon: "freefire", name: "Free Fire", href: game("freefire_global") },
    { icon: "standoff2", name: "Standoff 2", href: game("standoff2") },
    { icon: "brawlstars", name: "Brawl Stars", href: game("brawlstars") },
    { icon: "roblox", name: "Roblox", href: game("gc_roblox") },
  ];

  return (
    <>
      <div className="cat-main">
        {products.map((p) => (
          <article className="cat-item" key={p.icon}>
            <Image className={`cat-art cat-art-${p.icon}`} src={icon(p.icon)} alt="" width={128} height={128} unoptimized />
            <h3>
              <Link href={p.href}>{p.title}</Link>
            </h3>
            <p>{p.desc}</p>
            <ul>
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <a className="btn btn-ghost" href={card()} target="_blank" rel="noopener noreferrer">
              {cta}
            </a>
          </article>
        ))}
      </div>

      <div className="cat-more" id="gampay">
        <div className="cat-more-head">
          <h3>{t("catMore")}</h3>
          <a className="lnk" href={NAV_GAMES_ALL} target="_blank" rel="noopener noreferrer">
            {t("navGamesAll")}
          </a>
        </div>
        <ul className="cat-tiles">
          {more.map((m) => (
            <li key={m.icon}>
              <a href={m.href} target="_blank" rel="noopener noreferrer">
                <Image src={icon(m.icon)} alt="" width={80} height={80} unoptimized />
                <span>{m.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
