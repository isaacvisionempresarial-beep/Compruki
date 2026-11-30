export type ContentChannel = "ficha" | "anuncio" | "whatsapp";

export type ProductFacts = {
  sku: string;
  title: string;
  category: string;
  price: number;
  priceLabel: string;
  margin: number;
  published: boolean;
  available: boolean;
  variants: string[];
  sizeKind: string | null;
  description: string;
  highlights: string;
  externalRef: string;
  brandNotes: string[];
};

export type ContentDraftSource = "plantilla" | "openai";

export type ContentDraft = {
  channel: ContentChannel;
  title: string;
  body: string;
  cta: string;
  source: ContentDraftSource;
};

export type DraftReviewStatus = "pending" | "approved" | "rejected";

export type SavedContentDraft = ContentDraft & {
  id: string;
  productSku: string;
  createdAt: string;
  reviewStatus: DraftReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  authorName: string | null;
};

export const BRAND_NOTES = [
  "Marca de trabajo COMPRUKI.",
  "No digas que el stock viene de un proveedor en vivo ni nombres plataformas de dropshipping.",
  "El precio se paga al recibir; el envío se confirma aparte.",
  "No inventes medidas, materiales ni promesas no escritas en la ficha.",
];

export type DraftPack = {
  facts: ProductFacts;
  drafts: ContentDraft[];
  costEstimateCop: number;
  via: ContentDraftSource;
};
