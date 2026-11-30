"use client";

import { useActionState, useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import { MAX_PRODUCT_IMAGES, parsePesos, parseVariants, productMargin, type CatalogProduct } from "@/lib/catalog";
import { prepareProductImage } from "@/lib/prepare-image";
import { cx } from "@/lib/cx";
import { formatCop, formatDay } from "@/lib/format";
import { formatAnswersForDisplay } from "@/lib/product-answers";
import { type StoredSkuLine } from "@/lib/store-order";
import { PhotoCarousel } from "@/components/photo-carousel";
import {
  CampaignLink,
  FichaDriftNotice,
  ProductMarks,
  SkuCostApply,
} from "@/components/panel/catalog-shared";
import {
  deactivateProductAction,
  deleteProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };
const inputClass =
  "h-8 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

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
  const imagesRef = useRef<HTMLInputElement>(null);
  const imagePickerRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const videoPickerRef = useRef<HTMLInputElement>(null);
  const previewsRef = useRef<string[]>([]);
  const [pendingPreviews, setPendingPreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [clearVideo, setClearVideo] = useState(false);
  const videoUrlRef = useRef<string | null>(null);
  useEffect(() => {
    const previews = previewsRef;
    const videoUrl = videoUrlRef;
    return () => {
      for (const url of previews.current) URL.revokeObjectURL(url);
      if (videoUrl.current) URL.revokeObjectURL(videoUrl.current);
    };
  }, []);

  const savedImages = product?.assets.filter((asset) => asset.kind === "image") ?? [];
  const savedVideo = product?.assets.some((asset) => asset.kind === "video") ?? false;

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    const picked = [...(event.target.files ?? [])];
    event.target.value = "";
    if (picked.length === 0) return;
    const kept = savedImages.filter((asset) => !removed.includes(asset.id)).length;
    const queued = imagesRef.current?.files?.length ?? 0;
    if (kept + queued + picked.length > MAX_PRODUCT_IMAGES) {
      setImageError(`Puedes guardar hasta ${MAX_PRODUCT_IMAGES} fotos.`);
      return;
    }
    const prepared: File[] = [];
    let reduced = false;
    for (const file of picked) {
      const result = await prepareProductImage(file);
      if ("error" in result) {
        setImageError(result.error);
        return;
      }
      prepared.push(result.file);
      reduced = reduced || result.reduced;
    }
    const transfer = new DataTransfer();
    if (imagesRef.current?.files) {
      for (const file of imagesRef.current.files) transfer.items.add(file);
    }
    for (const file of prepared) transfer.items.add(file);
    if (imagesRef.current) imagesRef.current.files = transfer.files;
    const urls = prepared.map((file) => URL.createObjectURL(file));
    previewsRef.current.push(...urls);
    setPhotoIndex(savedImages.length + pendingPreviews.length);
    setPendingPreviews((current) => [...current, ...urls]);
    setImageError(null);
    setImageNote(savedMediaNote("fotos", reduced));
  }

  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    if (picked.size > 8_000_000) {
      setImageError("El video puede pesar hasta 8 MB.");
      return;
    }
    if (picked.type && picked.type !== "video/mp4") {
      setImageError("El video tiene que ser MP4.");
      return;
    }
    const transfer = new DataTransfer();
    transfer.items.add(picked);
    if (videoRef.current) videoRef.current.files = transfer.files;
    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
    const url = URL.createObjectURL(picked);
    videoUrlRef.current = url;
    setVideoPreview(url);
    setClearVideo(false);
    setImageError(null);
    setImageNote(savedMediaNote("video", false));
  }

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

  function savedMediaNote(kind: "fotos" | "video", reduced: boolean) {
    if (kind === "fotos" && reduced) return "Fotos listas (alguna se redujo). Guarda para aplicar.";
    return kind === "fotos" ? "Fotos listas. Guarda para aplicar." : "Video listo. Guarda para aplicar.";
  }
  const photoCount = savedImages.length + pendingPreviews.length;
  const shownPhoto = photoCount === 0 ? 0 : ((photoIndex % photoCount) + photoCount) % photoCount;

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

        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
              Fotos · hasta {MAX_PRODUCT_IMAGES} · video MP4
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
                onClick={() => imagePickerRef.current?.click()}
              >
                Agregar fotos
              </button>
              <button
                type="button"
                className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
                onClick={() => videoPickerRef.current?.click()}
              >
                {savedVideo || videoPreview ? "Cambiar video" : "Agregar video"}
              </button>
            </div>
          </div>
          <input
            ref={imagePickerRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            className="sr-only"
            onChange={onPickImages}
          />
          <input ref={imagesRef} name="images" type="file" multiple className="hidden" tabIndex={-1} aria-hidden="true" />
          <input ref={videoPickerRef} type="file" accept="video/mp4,.mp4" className="sr-only" onChange={onPickVideo} />
          <input ref={videoRef} name="video" type="file" accept="video/mp4,.mp4" className="hidden" tabIndex={-1} aria-hidden="true" />

          {savedImages.length === 0 && pendingPreviews.length === 0 ? (
            <p className="mt-2 text-[11px] text-muted">Sin fotos todavía.</p>
          ) : (
            <div className="mt-2">
              <PhotoCarousel
                slides={[
                  ...savedImages.map((asset) => ({
                    key: asset.id,
                    src: `/panel/imagen/${product?.sku}?m=${asset.id}`,
                    alt: "",
                  })),
                  ...pendingPreviews.map((url) => ({
                    key: url,
                    src: url,
                    alt: "Vista previa de una foto nueva",
                  })),
                ]}
                label="Fotos del producto"
                photoTitle="Foto del producto"
                moveTitle="Pasar foto"
                brokenNote="No se pudo cargar"
                frameClassName="h-[min(16rem,40vh)] w-full max-w-md"
                singleClassName="max-h-[16rem] w-full object-contain"
                roundedClassName="rounded-[10px]"
                index={shownPhoto}
                onIndexChange={setPhotoIndex}
              />
              {savedImages.map((asset) => (
                <label
                  key={asset.id}
                  className={savedImages[shownPhoto]?.id === asset.id ? "mt-1.5 flex items-center gap-2 text-[11px]" : "hidden"}
                >
                  <input
                    type="checkbox"
                    name="removeAsset"
                    value={asset.id}
                    checked={removed.includes(asset.id)}
                    className="h-3.5 w-3.5"
                    onChange={(event) =>
                      setRemoved((current) =>
                        event.target.checked ? [...current, asset.id] : current.filter((id) => id !== asset.id),
                      )
                    }
                  />
                  Quitar esta foto al guardar
                </label>
              ))}
            </div>
          )}

          {videoPreview || (savedVideo && !clearVideo) ? (
            <video
              src={videoPreview ?? `/panel/video/${product?.sku}`}
              controls
              className="mt-2 max-h-48 w-full max-w-md rounded-[10px] bg-canvas"
            />
          ) : null}
          {savedVideo ? (
            <label className="mt-1.5 flex items-center gap-2 text-[11px]">
              <input
                type="checkbox"
                name="clearVideo"
                checked={clearVideo}
                className="h-3.5 w-3.5"
                onChange={(event) => setClearVideo(event.target.checked)}
              />
              Quitar video al guardar
            </label>
          ) : null}
          {imageNote ? <p className="mt-1.5 text-[11px] text-ink">{imageNote}</p> : null}
          {imageError ? (
            <p role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
              {imageError}
            </p>
          ) : null}
        </div>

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

function AnswersBuyerPreview({ answers }: { answers: string }) {
  const display = formatAnswersForDisplay(answers);
  if (!display.prose && display.pairs.length === 0) return null;

  return (
    <div className="mt-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista comprador</p>
      {display.prose ? (
        <p className="mt-1 text-[11px] leading-snug whitespace-pre-line text-ink">{display.prose}</p>
      ) : null}
      {display.pairs.length > 0 ? (
        <ul className="mt-1 divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-card">
          {display.pairs.map((pair) => (
            <li key={`${pair.question}-${pair.answer}`} className="px-2 py-1">
              <p className="text-[11px] font-bold text-ink">{pair.question}</p>
              <p className="text-[11px] leading-snug text-muted">{pair.answer}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-0.5 block text-[11px] font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-0.5 text-[10px] leading-tight text-muted">{hint}</p> : null}
    </div>
  );
}

function MoneyField({
  label,
  name,
  value,
  onValue,
  readOnly = false,
  title,
}: {
  label: string;
  name: string;
  value: string;
  onValue: (value: string) => void;
  readOnly?: boolean;
  title: string;
}) {
  return (
    <Field label={label} htmlFor={name}>
      <input
        id={name}
        name={name}
        title={title}
        inputMode="numeric"
        required
        readOnly={readOnly}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        className={readOnly ? `${inputClass} bg-subtle` : inputClass}
      />
    </Field>
  );
}

export function ProductDangerZone({
  product,
  relatedOrderCount,
  canManageCommerce = false,
}: {
  product: CatalogProduct;
  relatedOrderCount: number;
  canManageCommerce?: boolean;
}) {
  const canDelete = relatedOrderCount === 0;
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="peligro-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</p>
      <h2 id="peligro-titulo" className="mt-0.5 text-sm font-semibold">
        Eliminar o desactivar
      </h2>
      {canDelete && canManageCommerce ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Puedes eliminarlo del catálogo. Esto no se puede deshacer. No cobra ni confirma un pedido.
        </p>
      ) : canDelete ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Solo el propietario puede eliminarlo. Puedes marcarlo como no disponible. No cobra ni confirma un pedido.
        </p>
      ) : (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          Hay {relatedOrderCount === 1 ? "1 pedido" : `${relatedOrderCount} pedidos`} con este producto. No se puede
          eliminar; solo puedes marcarlo como no disponible para que no se pida. No cobra ni confirma un pedido.
        </p>
      )}

      {deleteState.error || deactivateState.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {deleteState.error ?? deactivateState.error}
        </p>
      ) : null}
      {deactivateState.message ? (
        <p role="status" className="mt-2 text-sm font-semibold text-accent-strong">
          {deactivateState.message}
        </p>
      ) : null}

      {canDelete && canManageCommerce && confirmDelete ? (
        <p className="mt-2 text-sm font-semibold text-danger">¿Eliminar {product.title}?</p>
      ) : null}
      {!canDelete || !canManageCommerce ? (
        product.available ? (
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted">
            Marcarlo como no disponible no cambia el precio ni la publicación. No cobra.
            {product.published ? " Sigue publicado, pero no se puede pedir." : " Sigue sin publicar."}
          </p>
        ) : (
          <p className="mt-2 text-sm font-semibold text-muted">
            Ya está marcado como no disponible. No cambia el precio ni la publicación. No cobra.
          </p>
        )
      ) : null}

      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        {canDelete && canManageCommerce ? (
          confirmDelete ? (
            <form action={deleteAction} className="contents">
              <input type="hidden" name="id" value={product.id} />
              <button
                type="submit"
                title="Eliminarlo quita la ficha. No cobra."
                disabled={deletePending}
                className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-danger px-3 text-sm font-semibold text-on-dark ${
                  deletePending ? "cursor-wait opacity-70" : ""
                }`}
              >
                {deletePending ? "Eliminando…" : "Sí, eliminar"}
              </button>
              <button
                type="button"
                title="Cancelar no elimina el producto ni cobra."
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
                onClick={() => setConfirmDelete(false)}
              >
                Cancelar
              </button>
            </form>
          ) : (
            <button
              type="button"
              title="Todavía no elimina. No cobra."
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Eliminar producto
            </button>
          )
        ) : product.available ? (
          <form action={deactivateAction} className="contents">
            <input type="hidden" name="id" value={product.id} />
            <button
              type="submit"
              title="No cambia el precio ni la publicación. No cobra."
              disabled={deactivatePending}
              className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
                deactivatePending ? "cursor-wait opacity-70" : ""
              }`}
            >
              {deactivatePending ? "Guardando…" : "Marcar como no disponible"}
            </button>
          </form>
        ) : null}
      </nav>
    </section>
  );
}

