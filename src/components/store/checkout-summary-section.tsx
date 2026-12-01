import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";
import { CheckoutSummaryLine } from "@/components/store/checkout-summary-line";

export function CheckoutSummarySection({ payable, total }: { payable: CheckoutPayableRow[]; total: number }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="pago-resumen">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="pago-resumen" className="mt-0.5 text-sm font-semibold">Lo que pides</h2>
      <ul className="mt-2 space-y-2">
        {payable.map((row) => <CheckoutSummaryLine key={`${row.line.sku}:${row.line.variant}`} {...row} />)}
      </ul>
      <p className="mt-3 flex items-baseline justify-between gap-2 border-t border-line pt-3">
        <span className="text-xs text-muted">Total al recibir</span><span className="text-lg font-extrabold tabular-nums">{formatCop(total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">Pagas al recibir · Envío aparte · Nadie cobra aquí.</p>
      <Link href="/tienda/carrito" title="Volver no confirma el pedido ni cobra." className="mt-3 inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Volver al carrito</Link>
    </section>
  );
}
