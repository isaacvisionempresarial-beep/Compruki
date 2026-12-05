import { formatCop } from "@/lib/format";

export function CartSummarySectionHeader({
  rowCount,
  payableCount,
  total,
  shipmentCount = 1,
  sameShipDiscount = 0,
}: {
  rowCount: number;
  payableCount: number;
  total: number;
  shipmentCount?: number;
  sameShipDiscount?: number;
}) {
  const multi = shipmentCount > 1;
  const discount = Math.max(0, Math.floor(sameShipDiscount));
  const payable = Math.max(0, total - discount);
  return (
    <div className="border-b border-line px-5 py-4">
      <h2 className="store-display text-xl font-semibold tracking-tight">Resumen del pedido</h2>
      <p className="mt-0.5 text-xs text-muted">
        {rowCount === 0
          ? "Sin productos aún"
          : `${payableCount} de ${rowCount} ${rowCount === 1 ? "producto listo" : "productos listos"}`}
      </p>
      <dl className="mt-4 space-y-1.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-semibold tabular-nums">{formatCop(total)}</dd>
        </div>
        {discount > 0 ? (
          <div className="flex items-center justify-between">
            <dt className="text-muted">Descuento mismo envío</dt>
            <dd className="font-semibold tabular-nums text-accent-strong">−{formatCop(discount)}</dd>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted">Envío</dt>
          <dd className={`font-semibold text-right ${multi ? "text-warning" : ""}`}>
            {multi ? `${shipmentCount} envíos (orígenes distintos)` : "Incluido · 1 envío"}
          </dd>
        </div>
      </dl>
      {multi ? (
        <p className="mt-2 text-[11px] leading-4 text-muted">
          Hay productos de orígenes distintos: cada grupo sale en un envío aparte. El precio publicado sigue incluyendo el flete de cada uno.
        </p>
      ) : null}
      <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
        <p className="text-[11px] font-bold tracking-[0.06em] text-muted uppercase">Total al recibir</p>
        <p className="store-display text-[1.75rem] leading-none font-bold tracking-tight tabular-nums">
          {formatCop(payable)}
        </p>
      </div>
    </div>
  );
}
