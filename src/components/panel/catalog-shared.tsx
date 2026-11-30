"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { parsePesos, productMargin, type CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  fichaDrift,
  fichaDriftNote,
  orderFocusHref,
  outsideCostCopyNote,
  skuCostGroupNote,
  skuCostGroups,
  type StoredSkuLine,
} from "@/lib/store-order";
import { applySkuCatalogCostAction, type SkuCostState } from "@/server/store-actions";

export const skuCostInitial: SkuCostState = { error: null, saved: 0, scope: null };

export function driftLinkTitle(
  number: string,
  hold: { pending: string[]; cancel: string[]; incidence: string[]; returned: string[] },
) {
  if (hold.pending.includes(number) || hold.cancel.includes(number)) {
    return "No entra al margen ni a la utilidad.";
  }
  if (hold.incidence.includes(number)) {
    return "No suma como venta confirmada mientras dure.";
  }
  if (hold.returned.includes(number)) {
    return "El total guardado no entra a la utilidad.";
  }
  return "";
}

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
    return <p className="mt-1 text-xs leading-5 text-muted">Sin publicar: no tiene enlace para una campaña. No cobra.</p>;
  }

  if (compact) {
    return (
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href={path} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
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
        {copied === "ok" ? <span className="text-xs text-accent-strong">No cambia el precio ni crea la campaña.</span> : null}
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

export function ProductMarks({ product, inline = false }: { product: { published: boolean; available: boolean }; inline?: boolean }) {
  const mark = catalogMark(product);
  return (
    <span
      className={cx(
        "inline-flex shrink-0 rounded-[8px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        mark.tone === "on" && "bg-accent-tint text-accent-strong",
        mark.tone === "off" && "bg-subtle text-ink",
        mark.tone === "warn" && "bg-warning-tint text-warning",
        !inline && "mt-1",
      )}
    >
      {mark.label}
    </span>
  );
}

export function catalogMark(product: { published: boolean; available: boolean }) {
  if (product.published && product.available) return { label: "En tienda", tone: "on" as const };
  if (product.published && !product.available) return { label: "Publicado no pedible", tone: "warn" as const };
  return { label: "Borrador", tone: "off" as const };
}

export function SkuCostApply({
  product,
  lines,
  amounts,
  costPreview,
  canManageCommerce,
}: {
  product: CatalogProduct;
  lines: StoredSkuLine[];
  amounts: { cost: string; shipping: string; commissions: string };
  costPreview: string;
  canManageCommerce: boolean;
}) {
  const [state, action, pending] = useActionState(applySkuCatalogCostAction, skuCostInitial);
  const saved = fichaDrift(lines, {
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  if (saved.costNumbers.length === 0 && state.saved === 0) return null;
  const dirty =
    parsePesos(amounts.cost) !== product.cost ||
    parsePesos(amounts.shipping) !== product.shipping ||
    parsePesos(amounts.commissions) !== product.commissions;
  const groups = skuCostGroups(lines, { cost: product.cost, shipping: product.shipping, commissions: product.commissions });
  const plan = skuCostGroupNote(groups);
  const outsideCopy = outsideCostCopyNote(lines, { cost: product.cost, shipping: product.shipping, commissions: product.commissions });
  const countedLabel = groups.counted.length === 1 ? "1 pedido que ya cuenta" : `${groups.counted.length} pedidos que ya cuentan`;
  const outsideLabel = groups.outside.length === 1 ? "1 pedido que sigue fuera" : `${groups.outside.length} pedidos que siguen fuera`;
  return (
    <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos con otra cifra</p>
      <p className="mt-0.5 text-[11px] text-muted">
        {canManageCommerce
          ? "Copia el costo guardado a pedidos. No cambia el precio de cada pedido."
          : "Solo el propietario puede copiar estas cifras a los pedidos."}
      </p>
      {plan ? <p className="mt-1 text-[11px] text-warning">{plan}</p> : null}
      {outsideCopy ? <p className="mt-1 text-[11px]">{outsideCopy}</p> : null}
      {costPreview ? <p className="mt-1 text-[11px]">{costPreview}</p> : null}
      {dirty ? (
        <p className="mt-1 text-[11px] text-warning">Guarda la ficha primero; usa lo ya guardado.</p>
      ) : null}
      {saved.costNumbers.length > 0 ? (
        <p className="mt-1 text-sm leading-5">
          {saved.costNumbers.map((number) => (
            <Link
              key={number}
              href={orderFocusHref(number)}
              className="mr-2 font-semibold text-accent-strong"
            >
              {number}
            </Link>
          ))}
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="mt-1 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      {state.saved > 0 ? (
        <p role="status" className="mt-1 text-sm text-accent-strong">
          {state.scope === "fuera"
            ? `Quedó anotado en ${state.saved === 1 ? "1 pedido que sigue fuera" : `${state.saved} pedidos que siguen fuera`}. No entran al margen ni a la utilidad. El precio y el total guardado no cambiaron.`
            : `Quedó anotado en ${state.saved === 1 ? "1 pedido que ya cuenta" : `${state.saved} pedidos que ya cuentan`}. Los que siguen fuera no cambiaron. El precio y el total guardado no cambiaron.`}
        </p>
      ) : null}
      {canManageCommerce ? (
        <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
          <button
            type="button"
            title="No toca a los que siguen fuera. El precio y el total guardado no cambian."
            disabled={pending || dirty || groups.counted.length === 0}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            }`}
            onClick={() => {
              const data = new FormData();
              data.set("sku", product.sku);
              data.set("scope", "cuentan");
              action(data);
            }}
          >
            {pending ? "…" : `Usar las cifras de hoy en ${countedLabel}`}
          </button>
          <button
            type="button"
            title="No los mete al margen ni a la utilidad. El precio y el total guardado no cambian."
            disabled={pending || dirty || groups.outside.length === 0}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            }`}
            onClick={() => {
              const data = new FormData();
              data.set("sku", product.sku);
              data.set("scope", "fuera");
              action(data);
            }}
          >
            {pending ? "…" : `Usarlas en ${outsideLabel}`}
          </button>
        </nav>
      ) : null}
    </div>
  );
}

export function FichaDriftNotice({
  lines,
  amounts,
}: {
  lines: StoredSkuLine[];
  amounts: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null };
}) {
  const drift = fichaDrift(lines, amounts);
  const note = fichaDriftNote(drift, amounts.price);
  if (!note) return null;
  const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
  const hold = {
    pending: drift.pendingNumbers,
    cancel: drift.cancelNumbers,
    incidence: drift.incidenceNumbers,
    returned: drift.returnedNumbers,
  };
  return (
    <div className="mt-2 text-sm leading-5 text-warning">
      <p>{note}</p>
      {numbers.length > 0 ? (
        <p className="mt-1">
          {numbers.map((number) => (
            <Link
              key={number}
              href={orderFocusHref(number)}
              title={driftLinkTitle(number, hold)}
              className="mr-2 font-semibold text-accent-strong"
            >
              {number}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}

