import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutSummarySectionFoot({
  total,
  merchandiseTotal,
  discountCop = 0,
  sameShipDiscount = 0,
  prepaidDiscount = 0,
  paymentMethod = "contra_entrega",
}: {
  total: number;
  merchandiseTotal?: number;
  discountCop?: number;
  sameShipDiscount?: number;
  prepaidDiscount?: number;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  const showBreakdown =
    typeof merchandiseTotal === "number" &&
    (discountCop > 0 || sameShipDiscount > 0 || prepaidDiscount > 0);
  const prepago = paymentMethod === "prepago";
  return (
    <>
      {showBreakdown ? (
        <dl className="mt-3 space-y-1 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Productos</dt>
            <dd className="font-semibold tabular-nums">{formatCop(merchandiseTotal)}</dd>
          </div>
          {sameShipDiscount > 0 ? (
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Descuento mismo envío</dt>
              <dd className="font-semibold tabular-nums text-accent-strong">
                −{formatCop(sameShipDiscount)}
              </dd>
            </div>
          ) : null}
          {prepaidDiscount > 0 ? (
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Descuento pago anticipado</dt>
              <dd className="font-semibold tabular-nums text-accent-strong">
                −{formatCop(prepaidDiscount)}
              </dd>
            </div>
          ) : null}
          {discountCop > 0 ? (
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Puntos</dt>
              <dd className="font-semibold tabular-nums text-accent-strong">−{formatCop(discountCop)}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      <p className="mt-3 flex items-baseline justify-between gap-2 border-t border-line pt-3">
        <span className="text-xs text-muted">{prepago ? "Total a pagar ahora" : "Total al recibir"}</span>
        <span className="store-display text-2xl font-bold tabular-nums">{formatCop(total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">
        {prepago ? "Pago anticipado · Envío incluido." : "Pagas al recibir · Envío incluido."}

      </p>
      <Link
        href="/tienda/carrito"
        className="mt-3 inline-flex h-10 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Volver al carrito
      </Link>
    </>
  );
}
