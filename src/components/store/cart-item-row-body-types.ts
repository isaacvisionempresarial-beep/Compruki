import type { PublicProduct } from "@/server/catalog-store"; import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";

export type CartItemRowBodyProps = { line: CartLine; product: PublicProduct | null; onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void; onSetQuantity: (sku: string, variant: string, amount: number) => void };
