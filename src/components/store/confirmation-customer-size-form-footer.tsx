"use client";

import { formatCop } from "@/lib/format";
import { orderCustomerPayable } from "@/lib/loyalty-math";
import { type CustomerOrder } from "@/lib/store-order";
import { CustomerSizeFormFooterTools } from "@/components/store/confirmation-customer-size-form-footer-tools";

export function CustomerSizeFormFooter({
  order,
  hint,
  preview,
  error,
  pending,
  canSave,
  saveLabel,
}: {
  order: CustomerOrder;
  hint: string;
  preview: string | null;
  error: string | null;
  pending: boolean;
  canSave: boolean;
  saveLabel: string;
}) {
  const payable = orderCustomerPayable(order.total, order.pointsDiscountCop, order.sameShipDiscountCop);
  return (
    <>
      <p className="mt-3 flex justify-between border-t border-line pt-3 font-extrabold">
        <span>Total al recibir</span>
        <span className="tabular-nums">{formatCop(payable)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">{hint}</p>
      {preview ? <p className="mt-2 text-sm leading-5 text-ink">{preview}</p> : null}
      {error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <CustomerSizeFormFooterTools pending={pending} canSave={canSave} saveLabel={saveLabel} />
    </>
  );
}
