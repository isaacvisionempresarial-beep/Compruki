import { type SizeGuide, type StoreOrder } from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;

export type OrderEditorToolsActionsProps = {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  action: ActionFn;
  pending: boolean;
  error: string | null;
};