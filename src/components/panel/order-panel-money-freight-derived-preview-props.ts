import type { StoreOrder } from "@/lib/store-order";

export type FreightFormPreviewsInput = {
  order: StoreOrder;
  showShipping: boolean;
  showReturn: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  canSaveDelivered: boolean;
  returnAmount: number | null;
  shipAmount: number | null;
  collectionAmount: number | null;
  showCollection: boolean;
};