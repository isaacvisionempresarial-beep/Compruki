"use client";

import type { CatalogProduct } from "@/lib/catalog";

export function CampaignLinkCompactLayout({
  product,
  path,
  copied,
  onCopy,
}: {
  product: Pick<CatalogProduct, "title" | "available">;
  path: string;
  copied: "ok" | "fail" | null;
  onCopy: () => void;
}) {
  return (
    <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
      <a
        href={path}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Abrir
      </a>
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        aria-label={`Copiar enlace de ${product.title}`}
        onClick={onCopy}
      >
        {copied === "ok" ? "Copiado" : "Copiar enlace"}
      </button>
      {copied === "ok" ? (
        <span className="text-xs text-accent-strong">No cambia el precio ni crea la campaña.</span>
      ) : null}
      {product.available ? null : <span className="text-xs text-warning">Se abre, pero no se puede pedir.</span>}
      {copied === "fail" ? (
        <span role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </span>
      ) : null}
    </nav>
  );
}
