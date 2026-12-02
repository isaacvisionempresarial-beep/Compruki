import { AttentionSheet } from "@/components/panel/attention-sheet";
import { OrdersAttentionSectionIntro } from "@/components/panel/orders-attention-section-intro";
import { OrdersAttentionSectionQueues } from "@/components/panel/orders-attention-section-queues";
import { workQueues } from "@/components/panel/orders-screen-shared";
import type { OrdersAttentionSectionProps } from "@/components/panel/orders-attention-section-props";

export function OrdersAttentionSectionBody({ orders, sizeGuides, priceGuides, costGuides, canManageOrderMoney }: OrdersAttentionSectionProps) { const work = workQueues(orders, sizeGuides, canManageOrderMoney, costGuides);
  return (
    <>
      <OrdersAttentionSectionIntro canManageOrderMoney={canManageOrderMoney} />
      <OrdersAttentionSectionQueues work={work} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
      <AttentionSheet orders={orders} guides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
    </>);
}
