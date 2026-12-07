import { formatCop } from "@/lib/format";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CartSummarySectionHeader({
  rowCount,
  payableCount,
  total,
  shipmentCount = 1,
  sameShipDiscount = 0,
  prepaidDiscount = 0,
  paymentMethod = "contra_entrega",
}: {
  rowCount: number;
  payableCount: number;
  total: number;
  shipmentCount?: number;
  sameShipDiscount?: number;
  prepaidDiscount?: number;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  const multi = shipmentCount > 1;
  const sameShip = Math.max(0, Math.floor(sameShipDiscount));
  const prepaid = paymentMethod === "prepago" ? Math.max(0, Math.floor(prepaidDiscount)) : 0;
  const payable = Math.max(0, total - sameShip - prepaid);
  const prepago = paymentMethod === "prepago";
  return (
    <div className="border-b border-line px-5 py-4">
      <h2 className="text-base font-semibold tracking-tight">Resumen del pedido</h2>
      <p className="mt-0.5 text-xs text-muted">
        {rowCount === 0
          ? "Sin productos aún"
          : `${payableCount} de ${rowCount} ${rowCount === 1 ? "producto listo" : "productos listos"}`}
      </p>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-semibold tabular-nums">{formatCop(total)}</dd>
        </div>
        {sameShip > 0 ? (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Descuento mismo envío</dt>
            <dd className="font-semibold tabular-nums text-accent-strong">−{formatCop(sameShip)}</dd>
          </div>
        ) : null}
        {prepaid > 0 ? (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Descuento pago anticipado</dt>
            <dd className="font-semibold tabular-nums text-accent-strong">−{formatCop(prepaid)}</dd>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted">Envío</dt>
          <dd className={`font-semibold text-right ${multi ? "text-warning" : "text-ink"}`}>
            {multi ? `${shipmentCount} envíos (orígenes distintos)` : "Incluido · 1 envío"}
          </dd>
        </div>
      </dl>
      {multi ? (
        <p className="mt-2 text-[11px] leading-4 text-muted">
          Hay productos de orígenes distintos: cada grupo sale en un envío aparte. El precio publicado
          sigue incluyendo el flete de cada uno.
        </p>
      ) : null}
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
        <p className="text-[11px] font-bold tracking-[0.06em] text-muted uppercase">
          {prepago ? "Total a pagar ahora" : "Total al recibir"}
        </p>
        <p className="text-2xl font-bold tracking-tight tabular-nums text-ink">{formatCop(payable)}</p>
      </div>
    </div>
  );
}
