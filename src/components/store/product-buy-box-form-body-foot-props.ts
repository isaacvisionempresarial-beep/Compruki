import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

export type ProductBuyBoxFormBodyFootProps = Pick<
  ProductBuyBoxFormProps,
  | "product"
  | "canBuy"
  | "nextQuantity"
  | "already"
  | "capped"
  | "needsSizeChoice"
  | "onGoCheckout"
  | "onAddToCart"
  | "added"
> & { cartReady: boolean };
