"use client";

import { AttentionSheet } from "@/components/panel/attention-sheet";
import { DashboardAttentionHeader } from "@/components/panel/dashboard-attention-header";
import { DashboardAttentionList } from "@/components/panel/dashboard-attention-list";
import type { DashboardAttentionSectionProps } from "@/components/panel/dashboard-attention-props";

export function DashboardAttentionSection({ waiting, attentionEmpty, storeOrders, sizeGuides, priceGuides, costGuides, canManageOrderMoney }: DashboardAttentionSectionProps) {
  return (
    <section className="mt-4" aria-labelledby="por-atender">
      <DashboardAttentionHeader count={waiting.length} canManageOrderMoney={canManageOrderMoney} />
      <DashboardAttentionList waiting={waiting} attentionEmpty={attentionEmpty} storeOrders={storeOrders} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
      <AttentionSheet orders={storeOrders} guides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
    </section>
  );
}
