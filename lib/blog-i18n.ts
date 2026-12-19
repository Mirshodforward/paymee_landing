import type { BlogPost } from "@/lib/blog-posts";

export type UiLocale = "uz" | "ru" | "en";

export function resolveUiLocale(locale: string): UiLocale {
  if (locale === "ru" || locale === "en") return locale;
  return "uz";
}

/** Tarjimasiz eski manzil ochilsa, asl matn noindex bilan saqlanadi. */
export function localizeBlogPost(post: BlogPost, locale: string) {
  const ui = resolveUiLocale(locale);
  const translation = ui === "uz" ? undefined : post.translations?.[ui];
  return translation ?? {
    title: post.title,
    excerpt: post.excerpt,
    paragraphs: post.paragraphs,
    dateModified: post.datePublished,
  };
}
