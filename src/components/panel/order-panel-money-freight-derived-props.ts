import type { StoreOrder } from "@/lib/store-order";

export type FreightFormDerivedInput = {
  order: StoreOrder;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  shipping: string;
  returning: string;
  collection: string;
};