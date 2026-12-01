import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";

export type CheckoutDerivedInput = {
  products: PublicProduct[];
  lines: CartLine[];
  idempotencyKey: string;
  customerName: string;
  phone: string;
  documentId: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  accepted: boolean;
};
