"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { parsePesos, parseVariants, productMargin, type CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import { formatCop, formatDay } from "@/lib/format";
import { type StoredSkuLine } from "@/lib/store-order";
import {
  CampaignLink,
  FichaDriftNotice,
  ProductMarks,
  SkuCostApply,
} from "@/components/panel/catalog-shared";
import {
  AnswersBuyerPreview,
  Field,
  inputClass,
  MoneyField,
} from "@/components/panel/product-editor-shared";
import { ProductEditorMediaSection } from "@/components/panel/product-editor-media";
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
  const margin = amountsReady ? productMargin({ price: price!, cost: cost!, shipping: shipping!, commissions: commissions! }) : null;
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

        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Producto</p>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <Field label="Nombre" htmlFor="title">
                <input
                  id="title"
                  name="title"
                  required
                  value={title}
                  maxLength={120}
                  className={inputClass}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </Field>
            </div>
            <Field label="SKU" htmlFor="sku" hint={canManageCommerce ? undefined : "Solo propietario"}>
              <input
                id="sku"
                name="sku"
                required
                readOnly={!canManageCommerce}
                value={sku}
                autoCapitalize="characters"
                className={canManageCommerce ? inputClass : `${inputClass} bg-subtle`}
                onChange={(event) => setSku(event.target.value)}
              />
            </Field>
            <Field label="Categoría" htmlFor="category">
              <input
                id="category"
                name="category"
                value={category}
                maxLength={40}
                className={inputClass}
                onChange={(event) => setCategory(event.target.value)}
              />
            </Field>
            <Field label="Ref. proveedor" htmlFor="externalRef">
              <input
                id="externalRef"
                name="externalRef"
                value={externalRef}
                className={inputClass}
                onChange={(event) => setExternalRef(event.target.value)}
              />
            </Field>
            <div className="sm:col-span-2 lg:col-span-3">
              <Field label="Tallas o tamaños" htmlFor="variants" hint="Opcional · una por línea">
                <input
                  id="variants"
                  name="variants"
                  value={variantsText.replace(/\n/g, ", ")}
                  className={inputClass}
                  placeholder="S, M, L…"
                  onChange={(event) =>
                    setVariantsText(
                      event.target.value
                        .split(",")
                        .map((part) => part.trim())
                        .filter(Boolean)
                        .join("\n"),
                    )
                  }
                />
              </Field>
              {variantsText.trim() ? (
                <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
                  <label className="inline-flex items-center gap-1.5">
                    <input type="radio" name="sizeKind" value="talla" checked={sizeKind === "talla"} onChange={() => setSizeKind("talla")} />
                    Tallas
                  </label>
                  <label className="inline-flex items-center gap-1.5">
                    <input type="radio" name="sizeKind" value="tamano" checked={sizeKind === "tamano"} onChange={() => setSizeKind("tamano")} />
                    Tamaños
                  </label>
                </div>
              ) : null}
            </div>
          </div>
          <div className="mt-2 grid gap-2 xl:grid-cols-2">
            <Field label="Descripción" htmlFor="description">
              <textarea
                id="description"
                name="description"
                rows={3}
                value={description}
                maxLength={2000}
                className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                onChange={(event) => setDescription(event.target.value)}
              />
            </Field>
            <Field label="Beneficios" htmlFor="highlights" hint="Una idea por línea">
              <textarea
                id="highlights"
                name="highlights"
                rows={3}
                value={highlights}
                maxLength={2000}
                className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                onChange={(event) => setHighlights(event.target.value)}
              />
            </Field>
          </div>
          <details className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-1.5">
            <summary className="cursor-pointer text-[11px] font-semibold text-ink">
              Respuestas para comprador / bot
            </summary>
            <div className="mt-1.5 pb-1">
              <Field label="P: pregunta · R: respuesta" htmlFor="answers">
                <textarea
                  id="answers"
                  name="answers"
                  rows={3}
                  value={answers}
                  maxLength={2000}
                  className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                  onChange={(event) => setAnswers(event.target.value)}
                />
              </Field>
              <AnswersBuyerPreview answers={answers} />
            </div>
          </details>
        </div>

        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio y estado</p>
            <p className={cx("text-sm font-bold tabular-nums", margin !== null && margin < 0 ? "text-warning" : "text-accent-strong")}>
              Margen {margin === null ? "—" : formatCop(margin)}
            </p>
          </div>
          {!canManageCommerce ? (
            <p className="mt-1 text-[11px] text-muted">Precio y publicación: solo propietario. Puedes cambiar disponibilidad.</p>
          ) : null}
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <MoneyField label="Precio" name="price" title="Precio de venta" value={amounts.price} readOnly={!canManageCommerce} onValue={(price) => setAmounts((current) => ({ ...current, price }))} />
            <MoneyField label="Costo" name="cost" title="Costo del producto" value={amounts.cost} readOnly={!canManageCommerce} onValue={(cost) => setAmounts((current) => ({ ...current, cost }))} />
            <MoneyField label="Envío" name="shipping" title="Envío estimado" value={amounts.shipping} readOnly={!canManageCommerce} onValue={(shipping) => setAmounts((current) => ({ ...current, shipping }))} />
            <MoneyField label="Comisiones" name="commissions" title="Comisiones estimadas" value={amounts.commissions} readOnly={!canManageCommerce} onValue={(commissions) => setAmounts((current) => ({ ...current, commissions }))} />
          </div>
          {margin !== null && margin < 0 ? (
            <p className="mt-1.5 text-[11px] text-warning">Margen negativo: revísalo antes de publicar.</p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-2 text-sm">
            {canManageCommerce ? (
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" name="published" checked={published} className="h-4 w-4" onChange={(event) => setPublished(event.target.checked)} />
                Publicado en tienda
              </label>
            ) : (
              <span className="text-muted">
                {published ? <input type="hidden" name="published" value="on" /> : null}
                {published ? "Publicado" : "Sin publicar"}
              </span>
            )}
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                name="unavailable"
                checked={unavailable}
                className="h-4 w-4"
                onChange={(event) => setUnavailable(event.target.checked)}
              />
              No disponible para pedir
            </label>
          </div>
          <FichaDriftNotice
            lines={storedLines}
            amounts={{
              price: parsePesos(amounts.price),
              cost: parsePesos(amounts.cost),
              shipping: parsePesos(amounts.shipping),
              commissions: parsePesos(amounts.commissions),
            }}
          />
          {product ? (
            <SkuCostApply
              product={product}
              lines={storedLines}
              amounts={amounts}
              costPreview={costPreview}
              canManageCommerce={canManageCommerce}
            />
          ) : null}
        </div>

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
                  <li key={entry.id} className="grid gap-0.5 border-t border-line py-1.5 text-[12px] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-3">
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

