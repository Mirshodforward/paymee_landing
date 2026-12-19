import { getSiteUrl } from "@/lib/site";

/**
 * Barcha botlar uchun ochiq. AI/qidiruv kraulerlari (GPTBot, ClaudeBot,
 * PerplexityBot, Google-Extended, YandexBot va h.k.) aniq ko‘rsatilgan —
 * bu AEO/LLM SEO uchun ravshan signal beradi.
 */
const AI_AND_SEARCH_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Googlebot",
  "Googlebot-Image",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "YandexBot",
  "CCBot",
  "Amazonbot",
  "meta-externalagent",
];

// Next.js robots.ts o‘zi max-age=0 beradi. Bu yo‘l bir kunlik keshni saqlaydi.
export const dynamic = "force-static";

export function GET() {
  const base = getSiteUrl();
  const rules = ["*", ...AI_AND_SEARCH_BOTS]
    .map((agent) => `User-Agent: ${agent}\nAllow: /\n`)
    .join("\n");
  const body = `${rules}\nHost: ${new URL(base).host}\nSitemap: ${base}/sitemap.xml\n`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
