import { type ContentDraft, type ProductFacts } from "@/server/agent-content-types";
import { templateHighlightLine, templateVariantLine } from "@/server/agent-content-generate-template-pack-lines";

export function buildTemplateDrafts(facts: ProductFacts): ContentDraft[] {
  const variantLine = templateVariantLine(facts);
  const highlightLine = templateHighlightLine(facts);

  return [
    {
      channel: "ficha",
      title: facts.title,
      body: [
        facts.description.trim() || `${facts.title} en ${facts.category || "el catálogo"}.`,
        highlightLine,
        variantLine,
        `Precio: ${facts.priceLabel}. Pagas al recibir. El envío se acuerda aparte.`,
      ].join("\n\n"),
      cta: "Ver producto",
      source: "plantilla",
    },
    {
      channel: "anuncio",
      title: `${facts.title} · ${facts.priceLabel}`,
      body: [
        highlightLine,
        variantLine,
        `Precio ${facts.priceLabel}. Contra entrega. Envío por confirmar.`,
        "Información del catálogo local de COMPRUKI.",
      ].join(" "),
      cta: "Pedir ahora",
      source: "plantilla",
    },
    {
      channel: "whatsapp",
      title: `Consulta ${facts.sku}`,
      body: [
        `Hola, te escribo por ${facts.title} (${facts.sku}).`,
        `Va en ${facts.priceLabel}, pago contra entrega.`,
        variantLine,
        "¿Te confirmo disponibilidad y datos de envío?",
      ].join(" "),
      cta: "Quiero pedirlo",
      source: "plantilla",
    },
  ];
}
