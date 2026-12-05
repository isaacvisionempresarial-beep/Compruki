import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";
import { CheckoutSummaryLine } from "@/components/store/checkout-summary-line";
import { CheckoutSummarySectionFoot } from "@/components/store/checkout-summary-section-foot";

export function CheckoutSummarySection({
  payable,
  total,
  merchandiseTotal,
  discountCop = 0,
  sameShipDiscount = 0,
}: {
  payable: CheckoutPayableRow[];
  total: number;
  merchandiseTotal?: number;
  discountCop?: number;
  sameShipDiscount?: number;
}) {
  return (
    <section className="rounded-[24px] border border-line bg-card p-5" aria-labelledby="pago-resumen">
      <h2 id="pago-resumen" className="store-display text-xl font-semibold tracking-tight">Tu pedido</h2>
      <ul className="mt-3 space-y-3">
        {payable.map((row) => (
          <CheckoutSummaryLine key={`${row.line.sku}:${row.line.variant}`} {...row} />
        ))}
      </ul>
      <CheckoutSummarySectionFoot
        total={total}
        merchandiseTotal={merchandiseTotal}
        discountCop={discountCop}
        sameShipDiscount={sameShipDiscount}
      />
    </section>
  );
}
