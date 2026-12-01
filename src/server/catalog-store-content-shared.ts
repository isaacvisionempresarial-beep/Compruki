import type { CatalogProduct } from "@/lib/catalog";
import type {
  CatalogFieldDiff,
  ContentDraftApplyInput,
  ContentDraftComparison,
} from "@/server/catalog-store-content-types";

export function proposeDraftFields(product: CatalogProduct, input: ContentDraftApplyInput) {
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

export function compareDraftToProduct(
  product: CatalogProduct | null,
  input: ContentDraftApplyInput,
): ContentDraftComparison {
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