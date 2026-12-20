/** Run after next build. Keep price expectations independent of the rendering code. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => readFileSync(new URL("../.next/server/app/" + file, import.meta.url), "utf8");
const urls = [...read("sitemap.xml.body").matchAll(/<loc>([^<]+\/blog\/[^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const premium = { p3: 159900, p6: 216000, p12: 388000 };
const expected = new Map([
  ["/uz/blog/telegram-premium-eng-oson-usul", [4, premium]],
  ["/uz/blog/telegram-premium-narxi-ozbekistonda-2026", [11, premium]],
]);
const sources = new Set();
const clean = html => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
for (const url of urls) {
  const path = url.pathname;
  const lang = path.split("/")[1];
  const html = read(path.slice(1) + ".html");
  const links = [...html.matchAll(/<a\b([^>]*data-cta="article-top"[^>]*)>(.*?)<\/a>/gs)];
  if (!expected.has(path)) {
    assert.equal(links.length, 0, path);
    continue;
  }
  const [id, amounts] = expected.get(path);
  expected.delete(path);
  const title = html.match(/<title>(.*?)<\/title>/s)[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
  const heading = clean(html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]);
  assert.ok(/\d/.test(title) && title.length <= 60, title);
  assert.ok(description.length >= 140 && description.length <= 160, description);
  assert.ok(html.includes('rel="canonical" href="' + url.href + '"'), path);
  const json = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  const post = json.find(node => node["@type"] === "BlogPosting");
  assert.equal(post.headline, heading);
  assert.equal(post.description, description);
  assert.ok(json.some(node => node["@type"] === "FAQPage"), path);
  const start = html.indexOf('class="answer-box');
  const end = html.indexOf('class="prose-v2', start);
  assert.ok(start > 0 && end > start, path);
  const answer = clean(html.slice(start, end));
  assert.match(answer, /1 oylik Premium hozircha sotuvda yo‘q/, path);
  assert.match(title, /159 900/, path);
  if (id === 11) {
    assert.match(title, /388 000/);
    assert.match(answer, /32 333/);
  }
  assert.equal(links.length, Object.keys(amounts).length, path);
  for (const [i, [, attrs, body]] of links.entries()) {
    const product = Object.keys(amounts)[i];
    const value = product.slice(1);
    const source = "w_b" + id + "_top" + value + "_" + lang;
    const payload = product + "-0-0-" + source;
    assert.ok(links[i].index > start && links[i].index < end, path);
    assert.ok(source.length <= 32 && payload.length <= 64 && !sources.has(source), source);
    sources.add(source);
    assert.equal(attrs.match(/href="([^"]+)"/)[1], "https://t.me/StarsPaymee_bot?start=" + payload);
    assert.ok(attrs.includes('aria-label="') && attrs.includes('data-position="top"'), path);
    assert.equal(clean(body).replace(/\D/g, ""), value + amounts[product], path);
  }
  for (const placement of ["mid", "end"]) assert.ok(html.includes("-w_b" + id + "_" + placement + '"'), path);
  console.log(path, "·", title.length, "·", links.length, "tarif");
}
assert.equal(expected.size, 0, "Sitemapda maqola yetishmayapti");
console.log("OK ·", sources.size, "yangi manba");
