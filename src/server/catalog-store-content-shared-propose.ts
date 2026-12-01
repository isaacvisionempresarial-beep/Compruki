import type { CatalogProduct } from "@/lib/catalog";
import type { ContentDraftApplyInput } from "@/server/catalog-store-content-types";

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
