import type { PublicProduct } from "@/server/catalog-store";

export type ProductBuyBoxProps = {
  product: PublicProduct;
  buyFormId: string;
  descriptionParagraphs: string[];
  descriptionIsLong: boolean;
  quantity: number;
  onQuantityChange: (value: number) => void;
  variant: string;
  onVariantChange: (value: string) => void;
  variantError: boolean;
  added: boolean;
  needsSizeChoice: boolean;
  canBuy: boolean;
  sizeLabelCap: string;
  nextQuantity: number;
  capped: boolean;
  already: number;
  onAddToCart: () => void;
  onGoCheckout: () => void;
};
