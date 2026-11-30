"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { parsePesos, parseVariants, productMargin, type CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import { formatCop, formatDay } from "@/lib/format";
import { type StoredSkuLine } from "@/lib/store-order";
import { CampaignLink, ProductMarks } from "@/components/panel/catalog-shared";
import { ProductEditorMediaSection } from "@/components/panel/product-editor-media";
import { ProductEditorPricingFields } from "@/components/panel/product-editor-pricing-fields";
import { ProductEditorProductFields } from "@/components/panel/product-editor-product-fields";
import { useProductEditorMedia } from "@/components/panel/use-product-editor-media";

export { ProductDangerZone } from "@/components/panel/product-danger-zone";

export function ProductEditor({
  product,
  formAction,
  pending,
  error,
  storedLines = [],
  costPreview = "",
  canManageCommerce = false,
}: {
  product: CatalogProduct | null;
  formAction: (formData: FormData) => void;
  pending: boolean;
  error: string | null;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const [title, setTitle] = useState(product?.title ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [highlights, setHighlights] = useState(product?.highlights ?? "");
  const [answers, setAnswers] = useState(product?.answers ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [externalRef, setExternalRef] = useState(product?.externalRef ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [variantsText, setVariantsText] = useState(product?.variants.join("\n") ?? "");
  const [sizeKind, setSizeKind] = useState(product?.sizeKind ?? "");
  const [published, setPublished] = useState(product?.published ?? false);
  const [unavailable, setUnavailable] = useState(product ? !product.available : false);
  const [amounts, setAmounts] = useState({
    price: product?.price.toString() ?? "",
    cost: product?.cost.toString() ?? "",
    shipping: product?.shipping.toString() ?? "",
    commissions: product?.commissions.toString() ?? "",
  });
  const media = useProductEditorMedia(product);
  const { pendingPreviews, videoPreview, removed, clearVideo } = media;

  const price = parsePesos(amounts.price);
  const cost = parsePesos(amounts.cost);
  const shipping = parsePesos(amounts.shipping);
  const commissions = parsePesos(amounts.commissions);
  const amountsReady = price !== null && cost !== null && shipping !== null && commissions !== null;
  const margin = amountsReady
    ? productMargin({ price: price!, cost: cost!, shipping: shipping!, commissions: commissions! })
    : null;
  const draftVariants = parseVariants(variantsText);
  const draftSizeKind = draftVariants.length > 0 ? sizeKind : "";
  const fieldsReady = Boolean(title.trim() && sku.trim() && amountsReady && (draftVariants.length === 0 || draftSizeKind));
  const unchanged = Boolean(
    product &&
      pendingPreviews.length === 0 &&
      !videoPreview &&
      removed.length === 0 &&
      !clearVideo &&
      title === product.title &&
      description === product.description &&
      highlights === product.highlights &&
      answers === product.answers &&
      sku === product.sku &&
      externalRef === product.externalRef &&
      category === product.category &&
      draftVariants.length === product.variants.length &&
      draftVariants.every((name, index) => name === product.variants[index]) &&
      draftSizeKind === (product.sizeKind ?? "") &&
      published === product.published &&
      unavailable === !product.available &&
      price === product.price &&
      cost === product.cost &&
      shipping === product.shipping &&
      commissions === product.commissions,
  );
  const canSave = fieldsReady && !unchanged;

  return (
    <div ref={panelRef} className="scroll-mt-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
            <ProductMarks product={{ published, available: !unavailable }} inline />
          </div>
          <h1 id="ficha-titulo" className="mt-0.5 text-[22px] leading-7 font-extrabold tracking-tight">
            {product ? product.title : "Nuevo producto"}
          </h1>
          <p className="mt-0.5 text-xs text-muted">
            {product ? `SKU ${product.sku}` : "Alta de producto"}
            {margin !== null ? (
              <>
                {" · "}
                <span className={cx("font-semibold tabular-nums", margin < 0 ? "text-warning" : "text-accent-strong")}>
                  margen {formatCop(margin)}
                </span>
              </>
            ) : null}
          </p>
          {product ? <CampaignLink product={product} compact /> : null}
        </div>
        <Link
          href="/panel/catalogo"
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
        >
          Volver al catálogo
        </Link>
      </div>

      <form action={formAction} className="mt-3 space-y-2.5">
        {product ? <input type="hidden" name="id" value={product.id} /> : null}
        {product ? <input type="hidden" name="previousSku" value={product.sku} /> : null}

        <ProductEditorProductFields
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          highlights={highlights}
          setHighlights={setHighlights}
          answers={answers}
          setAnswers={setAnswers}
          sku={sku}
          setSku={setSku}
          externalRef={externalRef}
          setExternalRef={setExternalRef}
          category={category}
          setCategory={setCategory}
          variantsText={variantsText}
          setVariantsText={setVariantsText}
          sizeKind={sizeKind}
          setSizeKind={setSizeKind}
          canManageCommerce={canManageCommerce}
        />

        <ProductEditorPricingFields
          amounts={amounts}
          setAmounts={setAmounts}
          margin={margin}
          published={published}
          setPublished={setPublished}
          unavailable={unavailable}
          setUnavailable={setUnavailable}
          canManageCommerce={canManageCommerce}
          storedLines={storedLines}
          product={product}
          costPreview={costPreview}
        />

        <ProductEditorMediaSection product={product} media={media} />

        {error ? (
          <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
            {error}
          </p>
        ) : null}

        {product && product.history.length > 0 ? (
          <details className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
            <summary className="cursor-pointer text-[11px] font-semibold text-ink">
              Historial ({product.history.length})
            </summary>
            <ol className="mt-2">
              {[...product.history].reverse().map((entry) => {
                const entryMargin = entry.price - entry.cost - entry.shipping - entry.commissions;
                return (
                  <li
                    key={entry.id}
                    className="grid gap-0.5 border-t border-line py-1.5 text-[12px] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-3"
                  >
                    <span className="text-muted">{formatDay(entry.changedAt.slice(0, 10))}</span>
                    <span>
                      <span className="font-medium">{entry.summary}</span>
                      <span className="text-muted"> · {entry.actorName}</span>
                    </span>
                    <span className={cx("tabular-nums", entryMargin < 0 ? "text-warning" : "text-accent-strong")}>
                      {formatCop(entry.price)} · {formatCop(entryMargin)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </details>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || !canSave}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft sm:min-w-48 ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
            }`}
          >
            {pending ? "Guardando…" : "Guardar producto"}
          </button>
          {!canSave && !pending ? (
            <span className="text-[11px] text-muted">
              {!fieldsReady ? "Completa nombre, SKU y cifras." : "Sin cambios."}
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}