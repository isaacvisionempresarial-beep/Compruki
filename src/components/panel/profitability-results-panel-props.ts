import { type Period } from "@/lib/demo-data";
import type { SizeKind } from "@/lib/catalog";
import {
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export type ProfitabilityResultsPanelProps = {
  results: ProductResult[];
  visible: ProductResult[];
  wider: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  guides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  holds: Map<string, { orders: number; kind: SizeKind }>;
  periodShift: string;
  canManageOrderMoney: boolean;
};