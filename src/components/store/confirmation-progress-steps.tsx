"use client";
import { customerSteps, type CustomerOrder } from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { OrderProgressSection } from "@/components/store/confirmation-progress-section";
export function OrderProgressSteps({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  const steps = customerSteps(order.status);
  if (!steps) return null;
  return <OrderProgressSection order={order} sizes={sizes} steps={steps} />;
}
