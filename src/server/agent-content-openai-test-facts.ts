export const openaiPreviewTestFacts = {
  sku: "AUD-INAL-01",
  title: "Audífonos inalámbricos",
  category: "Tecnología",
  price: 129000,
  priceLabel: "$129.000",
  margin: 1,
  published: true,
  available: true,
  variants: [] as string[],
  sizeKind: null as null,
  description: "Audífonos con estuche.",
  highlights: "",
  externalRef: "",
  brandNotes: ["Marca de trabajo COMPRUKI."],
};

export function openaiPreviewTestPack(facts: typeof openaiPreviewTestFacts) {
  return {
    facts,
    via: "openai" as const,
    costEstimateCop: 12,
    drafts: [
      {
        channel: "ficha" as const,
        title: facts.title,
        body: `Precio ${facts.priceLabel}. Pagas al recibir.`,
        cta: "Ver producto",
        source: "openai" as const,
      },
      {
        channel: "anuncio" as const,
        title: `${facts.title} · ${facts.priceLabel}`,
        body: `Oferta ${facts.priceLabel}`,
        cta: "Pedir ahora",
        source: "openai" as const,
      },
      {
        channel: "whatsapp" as const,
        title: `Consulta ${facts.sku}`,
        body: `Hola por ${facts.title}`,
        cta: "Quiero pedirlo",
        source: "openai" as const,
      },
    ],
  };
}
