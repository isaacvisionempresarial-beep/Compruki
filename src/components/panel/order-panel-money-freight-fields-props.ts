import type { StoreOrder } from "@/lib/store-order";

export type FreightFormFieldsProps = {
  order: StoreOrder;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  canManageOrderMoney: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  returnReady: boolean;
  shipping: string;
  setShipping: (value: string) => void;
  collection: string;
  setCollection: (value: string) => void;
  returning: string;
  setReturning: (value: string) => void;
};
