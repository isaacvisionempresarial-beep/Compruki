export type {
  CatalogAsset,
  CatalogProduct,
  PriceHistoryEntry,
  ProductDraft,
  ProductImageType,
  SizeKind,
} from "@/lib/catalog-types";

export {
  MAX_PRODUCT_IMAGES,
  MAX_PRODUCT_VIDEO_BYTES,
  PRODUCT_IMAGE_TYPES,
} from "@/lib/catalog-types";

export { normalizeAssets, sniffImage, sniffVideo } from "@/lib/catalog-assets";

export { productMargin, publicationLabel } from "@/lib/catalog-margin";

export { parsePesos, parseVariants } from "@/lib/catalog-parsers";

export {
  isSizeKind,
  sizeChoiceLabel,
  sizeChoiceSentence,
  validSizeName,
  variantFits,
} from "@/lib/catalog-sizes";

export { changeSummary, validateProduct } from "@/lib/catalog-validation";

export { bogotaNow } from "@/lib/catalog-time";

export { seedCatalog } from "@/lib/catalog-seed";