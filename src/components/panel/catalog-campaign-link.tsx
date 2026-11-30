"use client";

import { useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";

export function CampaignLink({
  product,
  compact = false,
}: {
  product: Pick<CatalogProduct, "title" | "sku" | "published" | "available">;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const path = campaignPath(product.sku);

  function copy() {
    const url = `${window.location.origin}${path}`;
    const area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    area.remove();
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(url).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  if (!product.published) {
    if (compact) return null;
    return (
      <p className="mt-1 text-xs leading-5 text-muted">
        Sin publicar: no tiene enlace para una campaña. No cobra.
      </p>
    );
  }

  if (compact) {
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
          onClick={copy}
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
          onClick={copy}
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