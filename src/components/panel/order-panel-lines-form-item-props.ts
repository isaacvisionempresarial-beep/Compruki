import type { Dispatch, SetStateAction } from "react";
import type { OrderableProduct } from "@/server/catalog-store";
import type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";

export type LinesFormItemProps = {
  line: DraftLine;
  index: number;
  orderId: string;
  products: OrderableProduct[];
  lines: DraftLine[];
  setLines: Dispatch<SetStateAction<DraftLine[]>>;
  canManageOrderMoney: boolean;
  choiceEpoch: number;
};