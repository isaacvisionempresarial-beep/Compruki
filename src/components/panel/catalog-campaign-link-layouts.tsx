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

export function CampaignLinkFullLayout({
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
    <div className="mt-1">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Campaña</p>
      <p className="mt-0.5 text-sm font-semibold">Enlace de campaña</p>
      <p className="mt-1 text-xs leading-5 break-all text-muted" title={path}>
        {path}
      </p>
      {product.available ? null : (
        <p className="text-xs leading-5 text-warning">La página se abre, pero ahora no se puede pedir.</p>
      )}
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a
          href={path}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir página
        </a>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar enlace de ${product.title}`}
          onClick={onCopy}
        >
          {copied === "ok" ? "Enlace copiado" : "Copiar enlace"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="mt-1 text-xs leading-5 text-accent-strong">
          Pégalo en el anuncio. No crea la campaña, no cambia el precio publicado y no es gasto.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-xs leading-5 text-danger">
          No se pudo copiar. Selecciona el enlace y cópialo a mano. No cobra.
        </p>
      ) : null}
    </div>
  );
}