import { OrdersSummaryCardsEstimated } from "@/components/panel/orders-summary-cards-estimated";
import { OrdersSummaryCardsRegistered } from "@/components/panel/orders-summary-cards-registered";
import { OrdersSummaryRealizedCard } from "@/components/panel/orders-summary-cards-realized";
import { summarizeStoreOrders, type StoreOrder } from "@/lib/store-order";

export function OrdersSummaryCards({ spanOrders }: { spanOrders: StoreOrder[] }) {
  const summary = summarizeStoreOrders(spanOrders);

  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <OrdersSummaryCardsRegistered summary={summary} />
      <OrdersSummaryCardsEstimated summary={summary} />
      <OrdersSummaryRealizedCard summary={summary} />
    </dl>
  );
}