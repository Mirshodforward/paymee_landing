"use client";

import { createContext, useContext, type ReactNode } from "react";
import { TelegramIcon } from "@/components/v2/icons";
import { articleOffer, type ArticleContext } from "@/lib/blog/article-offer";
import type { DeepLinkProduct } from "@/lib/telegram-deeplink";

const Scope = createContext<ArticleContext | null>(null);

export function ArticleScope({ value, children }: { value: ArticleContext; children: ReactNode }) {
  return <Scope.Provider value={value}>{children}</Scope.Provider>;
}

export function InlineCta({ text, product }: { text?: string; product?: DeepLinkProduct }) {
  const ctx = useContext(Scope);
  if (!ctx) throw new Error("InlineCta requires ArticleScope");
  const offer = articleOffer(ctx, "mid", product);
  return (
    <div className="inline-cta">
      <p>{ctx.usePostCopy && text ? text : offer.detail}</p>
      <a className="btn btn-grad btn-sm mag article-action" data-cta="article" data-position="mid"
        href={offer.href} target="_blank" rel="noopener noreferrer">
        <TelegramIcon />
        {offer.label}
      </a>
    </div>
  );
}
