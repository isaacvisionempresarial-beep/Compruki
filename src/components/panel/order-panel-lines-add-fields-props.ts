import type { OrderableProduct } from "@/server/catalog-store";

export type AddProductFormFieldsProps = {
  orderId: string;
  products: OrderableProduct[];
  sku: string;
  setSku: (value: string) => void;
  variant: string;
  setVariant: (value: string) => void;
  quantity: string;
  setQuantity: (value: string) => void;
  chosen: OrderableProduct | undefined;
  quantityReady: boolean;
  alreadyOnOrder: boolean;
  preview: number | null;
};