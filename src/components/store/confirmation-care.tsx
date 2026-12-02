"use client";

import { ConfirmationCareNav } from "@/components/store/confirmation-care-nav";
import { ConfirmationCareNote } from "@/components/store/confirmation-care-note";
import { customerPayLine, type CustomerOrder } from "@/lib/store-order";

export function ConfirmationCare({ order, token }: { order: CustomerOrder; token: string }) {
  return (
    <>
      <p className="px-0.5 text-xs leading-5 text-muted">{customerPayLine(order.status, order.collected)} Sin guía ni fecha exacta.</p>
      <ConfirmationCareNote order={order} token={token} />
      <ConfirmationCareNav />
    </>
  );
}
