export type SizeDraft = { sku: string; variant: string; nextVariant: string };
export type SizeProduct = {
  sku: string;
  sizeKind?: "talla" | "tamano" | null;
  variants: string[];
};
