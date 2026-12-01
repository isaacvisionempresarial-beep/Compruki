import type { Dispatch, SetStateAction } from "react";

export type ProductEditorPricingAmounts = {
  price: string;
  cost: string;
  shipping: string;
  commissions: string;
};

export type ProductEditorPricingAmountsFieldsProps = {
  amounts: ProductEditorPricingAmounts;
  setAmounts: Dispatch<SetStateAction<ProductEditorPricingAmounts>>;
  canManageCommerce: boolean;
};