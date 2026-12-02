import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";
import { CheckoutSummaryLine } from "@/components/store/checkout-summary-line";
import { CheckoutSummarySectionFoot } from "@/components/store/checkout-summary-section-foot";

export function CheckoutSummarySection({ payable, total }: { payable: CheckoutPayableRow[]; total: number }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="pago-resumen">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="pago-resumen" className="mt-0.5 text-sm font-semibold">Lo que pides</h2>
      <ul className="mt-2 space-y-2">{payable.map((row) => <CheckoutSummaryLine key={`${row.line.sku}:${row.line.variant}`} {...row} />)}</ul>
      <CheckoutSummarySectionFoot total={total} />
    </section>
  );
}
