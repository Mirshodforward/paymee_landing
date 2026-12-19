import { STATS } from "@/lib/products";
import { PUBLIC_API_BASE } from "@/lib/site";

/** Faqat backend tasdiqlagan hisoblar ko‘rsatiladi. */
export type LandingStats = {
  yearsInService: number;
  deliverySeconds: number;
  /** Bloklanmagan foydalanuvchilar soni. API faollik davrini o‘lchamaydi. */
  users: number | null;
  /** Yakunlangan buyurtmalar. Balans to‘ldirish hisobga kirmaydi. */
  orders: number | null;
  starsDelivered: number | null;
  updatedAt: string | null;
};

/** Bot backend'ining bazasi. Deploy paytida o'zgarishi mumkin. */
const API_BASE = (process.env.STATS_API_URL || PUBLIC_API_BASE).replace(/\/+$/, "");

// 6 soat (2026-11-14): sahifa ISR muddati shu fetch'ning eng qisqasiga teng bo'ladi — 15 daqiqa
// Vercel bepul ISR yozish limitini oshirib yubordi.
const REVALIDATE_SECONDS = 21_600;

/** Backend sekinlashsa, build yoki sahifa render'i muddatsiz kutib turmasin. */
const TIMEOUT_MS = 4000;

type RawStats = {
  ok?: boolean;
  users?: unknown;
  ordersCompleted?: unknown;
  starsDelivered?: unknown;
  avgDeliverySeconds?: unknown;
  updatedAt?: unknown;
};

/** API raqam yoki o‘nlik sanoq tizimida butun sonli matn qaytarishi mumkin. */
function acceptNumber(value: unknown, max: number): number | null {
  const n = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value;
  return typeof n === "number" && Number.isSafeInteger(n) && n > 0 && n <= max ? n : null;
}

export async function getLandingStats(): Promise<LandingStats> {
  const fallback: LandingStats = {
    yearsInService: STATS.yearsInService,
    deliverySeconds: STATS.deliverySeconds,
    users: null,
    orders: null,
    starsDelivered: null,
    updatedAt: null,
  };

  let raw: RawStats | null = null;
  try {
    const res = await fetch(`${API_BASE}/api/public/stats`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { accept: "application/json" },
    });
    if (!res.ok) return fallback;
    raw = (await res.json()) as RawStats;
  } catch {
    // Tarmoq xatosi, timeout yoki buzuq JSON — jim zaxiraga tushamiz.
    // Bu yo'l build paytida ham ishlaydi: API o'chiq bo'lsa build buzilmaydi.
    return fallback;
  }

  if (raw?.ok !== true) return fallback;

  // Chegaralar: hozirgi qiymatdan ancha yuqori, lekin cheksiz emas.
  const users = acceptNumber(raw.users, 100_000_000);
  const orders = acceptNumber(raw.ordersCompleted, 1_000_000_000);
  const seconds = acceptNumber(raw.avgDeliverySeconds, 3600);
  const stars = acceptNumber(raw.starsDelivered, 100_000_000_000);
  /**
   * `yearsInService` backendda `users` jadvalidagi eng eski `created_at` dan
   * hisoblanadi. Baza 2026-03-12 da yangilangan, shuning uchun API xizmat
   * yoshini haqiqiydan kichik qaytaradi (`Math.max(1, ...)` → doim 1).
   * Xizmat qachon boshlangani kodda qo'lda yuritiladi — `STATS.yearsInService`.
   */

  return {
    yearsInService: fallback.yearsInService,
    deliverySeconds: seconds ?? fallback.deliverySeconds,
    users,
    orders,
    starsDelivered: stars,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
  };
}

/**
 * Raqamni landing uslubida formatlash: 100000 → «100 000».
 *
 * `v2-effects.tsx` dagi hisoblagich ham xuddi shu formatdan foydalanadi —
 * shuning uchun JS yuklanmaganda ham, yuklangandan keyin ham bir xil
 * ko'rinadi va raqam «sakramaydi».
 */
export function formatStatNumber(value: number, locale?: string): string {
  const text = value.toLocaleString("en-US").replace(/,/g, " ");
  // `yearsInService` kasr bo'lishi mumkin (1.5). Ingliz tilidan boshqasida
  // kasr ajratgich — vergul: «1,5», «1.5» emas.
  return locale && locale !== "en" ? text.replace(".", ",") : text;
}
