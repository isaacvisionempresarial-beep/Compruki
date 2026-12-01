import { type ContentDraft, type ProductFacts } from "@/server/agent-content-types";
import { templateHighlightLine, templateVariantLine } from "@/server/agent-content-generate-template-pack-lines";

export function buildTemplateDrafts(facts: ProductFacts): ContentDraft[] {
  const [variantLine, highlightLine] = [templateVariantLine(facts), templateHighlightLine(facts)];

  return [
    {
      channel: "ficha", title: facts.title, cta: "Ver producto", source: "plantilla",
      body: [
        facts.description.trim() || `${facts.title} en ${facts.category || "el catálogo"}.`,
        highlightLine, variantLine,
        `Precio: ${facts.priceLabel}. Pagas al recibir. El envío se acuerda aparte.`,
      ].join("\n\n"),
    },
    {
      channel: "anuncio", title: `${facts.title} · ${facts.priceLabel}`, cta: "Pedir ahora", source: "plantilla",
      body: [
        highlightLine, variantLine, `Precio ${facts.priceLabel}. Contra entrega. Envío por confirmar.`,
        "Información del catálogo local de COMPRUKI.",
      ].join(" "),
    },
    {
      channel: "whatsapp", title: `Consulta ${facts.sku}`, cta: "Quiero pedirlo", source: "plantilla",
      body: [
        `Hola, te escribo por ${facts.title} (${facts.sku}).`, `Va en ${facts.priceLabel}, pago contra entrega.`,
        variantLine, "¿Te confirmo disponibilidad y datos de envío?",
      ].join(" "),
    },
  ];
}
