import { type SizeGuide, type StoreOrder } from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;

export type OrderEditorToolsProps = {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  action: ActionFn;
  pending: boolean;
  error: string | null; };