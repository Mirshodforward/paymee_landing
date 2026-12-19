/**
 * npm run build && node scripts/verify-landing.mjs [http://127.0.0.1:3000]
 * Mahalliy HTML, ulashish rasmlari va robots.txt. URL bilan HTTP javoblari ham tekshiriladi.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../.next/server/app/", import.meta.url);
const read = (file) => readFileSync(new URL(file, root));
const text = (file) => read(file).toString();
const sitemap = text("sitemap.xml.body");
const origin = new URL(sitemap.match(/<loc>([^<]+)/)[1]).origin;
const articles = Array.from(sitemap.matchAll(/<loc>([^<]+\/blog\/[^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname);
const langs = ["uz", "ru", "en"];
const topics = ["stars", "premium", "gifts", "about", "business", "apk"];
const base = process.argv[2] ? new URL(process.argv[2]).origin : null;

async function get(path) {
  const res = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, path);
  return res;
}

const metadata = (html) => new Map(Array.from(
  html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g), (m) => [m[1], m[2]],
));
const clean = (s) => s.replace(/<[^>]+>|\s|\+/g, "");
const images = [];
function checkPage(path, html) {
  const meta = metadata(html);
  const title = meta.get("og:title");
  assert.ok(title && meta.get("og:description"), path);
  assert.equal(meta.get("twitter:title"), title, path);
  assert.equal(meta.get("twitter:description"), meta.get("og:description"), path);
  assert.equal(meta.get("twitter:card"), "summary_large_image", path);
  const image = new URL(meta.get("og:image"));
  assert.equal(image.origin, origin, path);
  assert.equal(image.pathname, path + "/opengraph-image", path);
  assert.equal(meta.get("twitter:image"), image.href, path);
  return image;
}

for (const path of articles) {
  checkPage(path, text(path.slice(1) + ".html"));
}
assert.ok(articles.length > 0);
for (const lang of langs) {
  const html = async (suffix) => base
    ? (await get("/" + lang + suffix)).text()
    : text(lang + suffix + ".html");
  const home = await html("");
  const targets = Array.from(home.matchAll(/class="cnt" data-target="([^"]+)"/g), (m) => m[1]).slice(2);
  assert.equal(targets.length, 2, "API hisoblarini tekshiring: " + lang);
  for (const topic of topics) {
    const path = "/" + lang + "/" + topic;
    const page = await html("/" + topic);
    if (topic === "about") {
      const values = Array.from(page.matchAll(/<dd\b[^>]*>(.*?)<\/dd>/gs), (m) => clean(m[1]));
      assert.deepEqual(values, targets, path);
    }
    const image = checkPage(path, page);
    let data;
    if (base) {
      const res = await get(image.pathname + image.search);
      assert.match(res.headers.get("content-type") ?? "", /^image\/png/);
      data = Buffer.from(await res.arrayBuffer());
    } else {
      data = read(image.pathname.slice(1) + ".body");
    }
    assert.equal(data.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", path);
    assert.equal(data.readUInt32BE(16), 1200, path);
    assert.equal(data.readUInt32BE(20), 630, path);
    assert.ok(!images.some((other) => data.equals(other)), "Takroriy rasm: " + path);
    images.push(data);
  }
  console.log(lang, "· foydalanuvchilar va buyurtmalar", ...targets);
}
const robots = text("robots.txt.body");
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
for (const bot of ["*", "Googlebot", "OAI-SearchBot", "GPTBot", "ClaudeBot"]) {
  assert.ok(robots.includes("User-Agent: " + bot + "\nAllow: /\n"), bot);
}
const headers = new Headers(JSON.parse(text("robots.txt.meta")).headers);
assert.match(headers.get("cache-control"), /\bmax-age=86400\b/);
if (base) {
  const res = await get("/robots.txt");
  assert.match(res.headers.get("cache-control"), /\bmax-age=86400\b/);
  assert.equal(await res.text(), robots);
}
console.log("OK ·", articles.length, "maqola ·", images.length, "rasm · robots.txt 86400");
