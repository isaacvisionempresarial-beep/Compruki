"use client";

import type { CampaignLinkFullLayoutProps } from "@/components/panel/catalog-campaign-link-full-props";

const btn = "inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle";

export function CampaignLinkFullNav({ product, path, copied, onCopy }: CampaignLinkFullLayoutProps) {
  return (
    <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
      <a href={path} target="_blank" rel="noreferrer" className={btn}>Abrir página</a>
      <button type="button" aria-label={`Copiar enlace de ${product.title}`} onClick={onCopy} className={btn}>{copied === "ok" ? "Enlace copiado" : "Copiar enlace"}</button>
    </nav>
  );
}
