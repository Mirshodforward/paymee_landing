import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const at = (p: string) => new URL(`../../${p}`, import.meta.url);

/** `cover` berilgan har maqolaning ikkala surat fayli joyida va yengil bo‘lsin. */
for (const file of readdirSync(at("lib/blog-aeo/posts"))) {
  const source = readFileSync(at(`lib/blog-aeo/posts/${file}`), "utf8");
  if (!/^  cover: \{/m.test(source)) continue;
  const slug = file.replace(/^\d+-/, "").replace(/\.tsx$/, "");
  test(`cover photo: ${slug}`, () => {
    const webp = readFileSync(at(`public/covers/${slug}.webp`));
    const jpg = readFileSync(at(`public/covers/${slug}.jpg`));
    assert.equal(webp.toString("latin1", 8, 12), "WEBP");
    assert.equal(jpg.readUInt16BE(0), 0xffd8);
    assert.ok(webp.length < 150_000, `webp ${webp.length} bayt`);
    assert.ok(jpg.length < 300_000, `jpg ${jpg.length} bayt`);
  });
}
