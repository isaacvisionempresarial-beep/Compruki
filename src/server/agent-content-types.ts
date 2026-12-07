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
  warehouseCity: string;
  /** Stock manual; 0 = sin control de inventario en tienda. */
  stock: number;
  dropiShipGroupLabel: string;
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
export { BRAND_NOTES } from "@/server/agent-content-brand-notes";
export type DraftPack = {
  facts: ProductFacts;
  drafts: ContentDraft[];
  costEstimateCop: number;
  via: ContentDraftSource;
};
