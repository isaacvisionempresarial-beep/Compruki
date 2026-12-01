import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import type { OrderPreparePack } from "@/server/agent-order-prepare";
import type { OrderReading } from "@/server/agent-order-reading";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";

export type OrderEditorProps = {
  order: StoreOrder; orders: StoreOrder[]; products: OrderableProduct[]; sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[]; costGuides: CostGuide[]; canManageOrderMoney?: boolean;
  orderReading?: OrderReading | null; orderReadingEnabled?: boolean; orderReadingError?: string | null;
  orderPrepare?: OrderPreparePack | null; orderPrepareEnabled?: boolean; orderPrepareError?: string | null;
  customerDraft?: CustomerMessageDraft | null; customerDraftEnabled?: boolean; customerDraftError?: string | null;
  supportDraft?: SupportResolutionDraft | null; supportDraftEnabled?: boolean; supportDraftError?: string | null;
  followupFlash?: boolean; followupError?: string | null;
};
