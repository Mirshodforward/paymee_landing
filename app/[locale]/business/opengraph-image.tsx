import { landingCard } from "@/lib/og/landing-card";

export { generateStaticParams } from "@/lib/og/landing-card";
export const dynamicParams = false;
export const alt = "StarsPaymee Business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return landingCard("business", locale);
}
