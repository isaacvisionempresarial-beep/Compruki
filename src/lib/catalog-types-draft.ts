export type SizeKind = "talla" | "tamano";

export type ProductDraft = {
  id?: string;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
  variants: string[];
  sizeKind: SizeKind | "";
};
