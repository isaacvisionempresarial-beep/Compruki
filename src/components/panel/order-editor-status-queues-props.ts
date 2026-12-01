import { type SizeGuide, type StoreOrder } from "@/lib/store-order";

export type OrderEditorStatusQueuesProps = {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  actionError: string | null;
};