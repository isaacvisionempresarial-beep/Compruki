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