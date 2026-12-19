/**
 * npm run build && node scripts/verify-localized-links.mjs [http://127.0.0.1:3000]
 * URL berilsa, HTTP redirectlar va proxy sarlavhalari ham tekshiriladi.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../.next/server/app/", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const sitemap = read("sitemap.xml.body");
const origin = new URL(sitemap.match(/<loc>([^<]+)/)[1]).origin;
const locales = ["uz", "ru", "en"];
const paths = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) =>
  new URL(m[1]).pathname).filter((p) => /^\/(uz|ru|en)\b/.test(p)));
const ids = new Map();
const fragments = [];
const legal = ["aloqa", "oferta", "maxfiylik"];
const articles = [...paths].filter((p) => p.includes("/blog/"));
const priceGuide = "/blog/telegram-premium-narxi-ozbekistonda-2026";
const legacy = new Map([
  ["telegram-premium-uzcard-2026", "/premium"],
  ["telegram-premium-1-3-6-oy-taqqoslash", priceGuide],
  ["telegram-premium-narxlari-arzon-qulay-2026", priceGuide],
  ["telegram-gifts-uzcard-bot", "/gifts"],
  ["starspaymee-mini-app-may-2026-yangilik", "/about"],
]);

for (const lang of locales) {
  for (const suffix of ["/blog", ...legacy.values(), ...legal.map((p) => "/" + p)]) {
    assert.ok(paths.has("/" + lang + suffix), "Sitemap: " + lang + suffix);
  }
}

function checkMetadata(path, html) {
  assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), "canonical " + path);
  assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/, path);
  const alternates = Array.from(html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi),
    (m) => [m[1], m[2]]);
  const suffix = path.slice(3);
  const expected = locales.filter((l) => paths.has("/" + l + suffix))
    .map((l) => [l, origin + "/" + l + suffix]);
  expected.push(["x-default", origin + "/uz" + suffix]);
  assert.deepEqual(alternates.sort(), expected.sort(), "hreflang " + path);
}

function checkFooter(path, html) {
  const footer = html.match(/<footer\b[^>]*>.*?<\/footer>/gs)?.at(-1);
  for (const page of legal) {
    assert.ok(footer?.includes('href="' + path.slice(0, 3) + "/" + page + '"'), path + " → " + page);
  }
}

for (const path of paths) {
  const html = read(path.slice(1) + ".html");
  checkMetadata(path, html);
  checkFooter(path, html);
  ids.set(path, new Set(Array.from(html.matchAll(/ id="([^"]+)"/g), (m) => m[1])));
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const url = new URL(href, origin + path);
    if (url.origin !== origin && url.hostname !== "starstg.uz") continue;
    const dest = url.pathname;
    // /{til}/gampay saytdan tashqari katalogga yo‘naltiriladi.
    if (dest === path.slice(0, 3) + "/gampay") continue;
    const detail = path + " → " + href;
    assert.ok(paths.has(dest), "Sitemapda yo‘q: " + detail);
    assert.ok(dest.slice(0, 3) === path.slice(0, 3) || dest.slice(3) === path.slice(3), "Til: " + detail);
    if (url.hash) fragments.push([dest, decodeURIComponent(url.hash.slice(1)), detail]);
  }
}
for (const [path, id, detail] of fragments) assert.ok(ids.get(path)?.has(id), detail);
for (const lang of locales) checkFooter("/" + lang + "/instagram", read(lang + "/instagram.html"));
console.log("SEO OK ·", paths.size, "HTML ·", articles.length, "maqola ·", fragments.length, "bo‘lim havolasi");

if (process.argv[2]) {
  const base = new URL(process.argv[2]).origin;
  const request = (path) => fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  const destinations = new Set();
  for (const prefix of ["", "/uz", "/ru", "/en"]) {
    for (const [slug, target] of legacy) {
      const path = prefix + "/blog/" + slug;
      const query = "?utm_source=seo_check&lang=test";
      const response = await request(path + query);
      await response.body?.cancel();
      assert.equal(response.status, 308, path);
      const destination = (prefix || "/uz") + target;
      assert.equal(new URL(response.headers.get("location"), base).href, base + destination + query, path);
      destinations.add(destination);
    }
  }
  for (const lang of locales) {
    for (const suffix of ["", "/blog", "/blog/telegram-sms-kod-kelmayotganda"]) {
      destinations.add("/" + lang + suffix);
    }
  }
  for (const path of destinations) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.doesNotMatch(response.headers.get("link") ?? "", /hreflang/i, path);
    const html = await response.text();
    checkMetadata(path, html);
    checkFooter(path, html);
  }
  console.log("HTTP OK ·", legacy.size * 4, "redirect ·", destinations.size, "sahifa");
}
