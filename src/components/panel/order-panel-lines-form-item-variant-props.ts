import type { Dispatch, SetStateAction } from "react"; import type { OrderableProduct } from "@/server/catalog-store";
import type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";
export type LinesFormItemVariantProps = {
  line: DraftLine;
  index: number;
  orderId: string;
  product: OrderableProduct;
  choiceEpoch: number;
  setLines: Dispatch<SetStateAction<DraftLine[]>>; };
