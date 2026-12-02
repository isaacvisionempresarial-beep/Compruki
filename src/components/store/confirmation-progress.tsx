"use client";

import { customerSteps, type CustomerOrder } from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { OrderProgressNote } from "@/components/store/confirmation-progress-missing";
import { OrderProgressSteps } from "@/components/store/confirmation-progress-steps";

export { deliveryFollowUp, nextStepCopy } from "@/components/store/confirmation-progress-copy";

export function OrderProgress({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  if (!customerSteps(order.status)) return <OrderProgressNote order={order} />;
  return <OrderProgressSteps order={order} sizes={sizes} />; }
