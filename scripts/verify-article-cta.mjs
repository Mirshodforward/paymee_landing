/**
 * Run after next build. Validates the links that are present in the server HTML.
 * Optional --csv writes an article-to-source lookup for the ad links report.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL("../.next/server/app/" + name, import.meta.url), "utf8");
const paths = Array.from(read("sitemap.xml.body").matchAll(/<loc>([^<]+\/blog\/[^<]+)<\/loc>/g), (m) => new URL(m[1]));
const slugs = new Map();
const ids = new Map();
const counts = { pages: 0, mid: 0, end: 0, prefilled: 0, sections: 0, general: 0 };
const rows = [];
const plans = { p3: "159900", p6: "216000", p12: "388000" };

for (const url of paths) {
  const path = url.pathname;
  const [, lang, , slug] = path.split("/");
  const html = read(path.slice(1) + ".html");
  assert.doesNotMatch(html, /-w_blog_article\b/, path);
  const positions = { mid: [], end: [] };
  const links = Array.from(html.matchAll(/<a\b([^>]*\bdata-cta="article"[^>]*)>(.*?)<\/a>/gs));
  for (const [, attrs, body] of links) {
    const pos = attrs.match(/data-position="(mid|end)"/)?.[1];
    const href = attrs.match(/href="([^"]+)"/)?.[1];
    const label = body.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    assert.ok(pos && href && label && !label.includes("@StarsPaymee_bot"), path);
    const link = new URL(href);
    assert.equal(link.origin + link.pathname, "https://t.me/StarsPaymee_bot", path);
    const payload = link.searchParams.get("start");
    const match = payload?.match(/^([a-z0-9]+)-0-0-(w_b([1-9]\d*)_(mid|end))$/);
    assert.ok(match && payload.length <= 64, href);
    const [, product, source, id, placement] = match;
    assert.equal(pos, placement, path);
    assert.ok(source.length <= 32, href);
    assert.equal(slugs.get(slug) ?? id, id, "ID changed between translations: " + path);
    assert.equal(ids.get(id) ?? slug, slug, "ID collision: " + path);
    slugs.set(slug, id);
    ids.set(id, slug);
    if (product === "ref") {
      counts.general++;
    } else if (product.startsWith("x")) {
      assert.match(product, /^x(gifts|games|boost|nft|numbers)$/, path);
      counts.sections++;
    } else {
      counts.prefilled++;
      if (product.startsWith("p")) {
        assert.ok(plans[product] && label.includes(product.slice(1)) && label.replace(/\D/g, "").endsWith(plans[product]), href);
      } else if (product.startsWith("s")) {
        assert.match(product, /^s[1-9]\d{0,5}$/, href);
        assert.ok(label.includes("Stars") && label.includes(product.slice(1)), href);
      } else assert.match(product, /^g[a-z0-9]{1,24}$/, href);
    }
    positions[pos].push(product);
    counts[pos]++;
  }
  assert.equal(positions.end.length, 1, path);
  const id = slugs.get(slug);
  const mid = positions.mid.length ? "w_b" + id + "_mid" : "";
  rows.push([id, lang, url.href, mid, positions.mid.join(" / "), "w_b" + id + "_end", positions.end[0]]);
  counts.pages++;
}
assert.ok(counts.pages && counts.mid);
assert.equal(slugs.get("ozbekistonda-oylik-premium-uza-humo"), "164");
if (process.argv.includes("--csv")) {
  const quote = (s) => '"' + String(s).replaceAll('"', '""') + '"';
  console.log("\uFEFFID,Til,Maqola,O‘rta yorliq,O‘rta mahsulot,Oxirgi yorliq,Oxirgi mahsulot");
  for (const row of rows) console.log(row.map(quote).join(","));
} else {
  console.log({ articles: ids.size, ...counts });
}
