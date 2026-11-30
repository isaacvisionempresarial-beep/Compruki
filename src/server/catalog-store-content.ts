import {
  isSizeKind,
  type CatalogProduct,
  type ProductDraft,
} from "@/lib/catalog";
import { DEMO_USER } from "@/lib/demo-account";
import { emptyMedia, readProducts } from "@/server/catalog-store-io";
import { getProductBySku } from "@/server/catalog-store-read";
import { saveProduct } from "@/server/catalog-store-mutate";

export async function appendProductAnswerLine(
  sku: string,
  line: string,
  actorName = DEMO_USER.name,
): Promise<{ error: string | null; product: CatalogProduct | null }> {
  const product = await getProductBySku(sku);
  if (!product) return { error: `No encontré ${sku.trim().toUpperCase() || "ese SKU"} en el catálogo.`, product: null };
  const trimmed = line.trim().replace(/\s+/g, " ").slice(0, 400);
  if (!trimmed) return { error: "Escribe la respuesta que quieres anotar en la ficha.", product: null };

  const nextAnswers = product.answers.trim() ? `${product.answers.trim()}\n${trimmed}` : trimmed;
  const draft: ProductDraft = {
    id: product.id,
    title: product.title,
    description: product.description,
    highlights: product.highlights,
    answers: nextAnswers.slice(0, 4000),
    sku: product.sku,
    externalRef: product.externalRef,
    category: product.category,
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? "",
  };
  return saveProduct(draft, actorName, emptyMedia(), "Anotó una respuesta para el comprador.");
}

export type ContentDraftApplyInput = {
  sku: string;
  channel: "ficha" | "anuncio" | "whatsapp";
  title: string;
  body: string;
  cta: string;
};

export type CatalogFieldDiff = {
  field: string;
  before: string;
  after: string;
  changed: boolean;
};

export type ContentDraftComparison = {
  error: string | null;
  diffs: CatalogFieldDiff[];
  applyTarget: string;
  /** Título actual del producto. Si el borrador deja el título vacío, se conserva este. */
  fallbackTitle: string;
};

/** Calcula el texto que quedaría en catálogo si se aprueba el borrador. */
export async function previewContentDraftAgainstCatalog(input: ContentDraftApplyInput): Promise<ContentDraftComparison> {
  return compareDraftToProduct(await getProductBySku(input.sku), input);
}

/** Una sola lectura del catálogo para varios borradores pendientes. */
export async function previewContentDraftsAgainstCatalog(
  inputs: ContentDraftApplyInput[],
): Promise<ContentDraftComparison[]> {
  if (inputs.length === 0) return [];
  const products = await readProducts();
  const bySku = new Map(products.map((product) => [product.sku, product]));
  return inputs.map((input) => compareDraftToProduct(bySku.get(input.sku.trim().toUpperCase()) ?? null, input));
}

function compareDraftToProduct(product: CatalogProduct | null, input: ContentDraftApplyInput): ContentDraftComparison {
  if (!product) {
    return {
      error: `No encontré ${input.sku} en el catálogo local.`,
      diffs: [],
      applyTarget: applyTargetLabel(input.channel),
      fallbackTitle: "",
    };
  }

  const proposed = proposeDraftFields(product, input);
  const diffs: CatalogFieldDiff[] =
    input.channel === "ficha"
      ? [
          fieldDiff("Título", product.title, proposed.title),
          fieldDiff("Descripción", product.description, proposed.description),
        ]
      : input.channel === "anuncio"
        ? [fieldDiff("Destacados", product.highlights, proposed.highlights)]
        : [fieldDiff("Respuestas / WhatsApp", product.answers, proposed.answers)];

  return { error: null, diffs, applyTarget: applyTargetLabel(input.channel), fallbackTitle: product.title };
}

/** Aplica un borrador aprobado al catálogo local (escritura supervisada). */
export async function applyApprovedContentDraft(
  input: ContentDraftApplyInput,
  actorName: string,
): Promise<{ error: string | null; applied: boolean }> {
  const product = await getProductBySku(input.sku);
  if (!product) return { error: `No encontré ${input.sku} en el catálogo local.`, applied: false };

  const proposed = proposeDraftFields(product, input);
  const sameText =
    proposed.title.trim() === product.title.trim() &&
    proposed.description.trim() === product.description.trim() &&
    proposed.highlights.trim() === product.highlights.trim() &&
    proposed.answers.trim() === product.answers.trim();
  if (sameText) return { error: null, applied: false };

  const draft: ProductDraft = {
    id: product.id,
    title: proposed.title,
    description: proposed.description,
    highlights: proposed.highlights,
    answers: proposed.answers,
    sku: product.sku,
    externalRef: product.externalRef,
    category: product.category,
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? "",
  };

  const lead =
    input.channel === "ficha"
      ? "Borrador de ficha aprobado."
      : input.channel === "anuncio"
        ? "Borrador de anuncio aprobado."
        : "Borrador de WhatsApp aprobado.";
  const result = await saveProduct(draft, actorName, emptyMedia(), lead);
  if (result.error || !result.product) {
    return { error: result.error ?? "No se pudo aplicar el borrador al catálogo.", applied: false };
  }
  return { error: null, applied: true };
}

function proposeDraftFields(product: CatalogProduct, input: ContentDraftApplyInput) {
  const title = input.title.trim().slice(0, 200) || product.title;
  const body = input.body.trim().slice(0, 4000);
  const cta = input.cta.trim().slice(0, 120);
  const next = {
    title: product.title,
    description: product.description,
    highlights: product.highlights,
    answers: product.answers,
  };

  if (input.channel === "ficha") {
    next.title = title;
    next.description = [body, cta ? `CTA: ${cta}` : ""].filter(Boolean).join("\n\n");
  } else if (input.channel === "anuncio") {
    next.highlights = [title, body, cta ? `CTA: ${cta}` : ""].filter(Boolean).join("\n");
  } else {
    next.answers = [title, body, cta ? `CTA: ${cta}` : ""].filter(Boolean).join("\n\n");
  }
  return next;
}

function applyTargetLabel(channel: ContentDraftApplyInput["channel"]) {
  if (channel === "ficha") return "título y descripción del producto";
  if (channel === "anuncio") return "destacados del producto";
  return "respuestas / WhatsApp del producto";
}

function fieldDiff(field: string, before: string, after: string): CatalogFieldDiff {
  const left = before.trim() || "(vacío)";
  const right = after.trim() || "(vacío)";
  return { field, before: left, after: right, changed: left !== right };
}
