import type { SizeKind } from "@/lib/catalog";
import type { CartLine } from "@/components/store/cart-state-storage";

export type CartApi = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  add: (sku: string, quantity?: number, variant?: string, sizeKind?: SizeKind, maxQty?: number) => void;
  setQuantity: (sku: string, variant: string, quantity: number, maxQty?: number) => void;
  setVariant: (sku: string, from: string, to: string, sizeKind?: SizeKind, maxQty?: number) => void;
  remove: (sku: string, variant: string) => void;
  clear: () => void;
};
