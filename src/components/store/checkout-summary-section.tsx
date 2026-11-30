import Link from "next/link";
import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/store-order";
import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";

export function CheckoutSummarySection({ payable, total }: { payable: CheckoutPayableRow[]; total: number }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="pago-resumen">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
      <h2 id="pago-resumen" className="mt-0.5 text-sm font-semibold">Lo que pides</h2>
      <ul className="mt-2 space-y-2">
        {payable.map(({ line, product }) => (
          <li key={`${line.sku}:${line.variant}`} className="text-xs">
            <LinePhotos sku={line.sku} title={product?.title ?? line.sku} images={product?.images ?? []} />
            <div className={`flex items-start gap-2 ${(product?.images.length ?? 0) > 1 ? "mt-2" : ""}`}>
              <ProductThumb sku={line.sku} show={product?.images.length === 1} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-5">
                  {lineName({
                    title: product?.title ?? line.sku,
                    variant: line.variant,
                    sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined,
                  })}
                </span>
                <span className="mt-0.5 block text-muted">
                  {line.quantity} × {formatCop(product?.price ?? 0)}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums">{formatCop((product?.price ?? 0) * line.quantity)}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-baseline justify-between gap-2 border-t border-line pt-3">
        <span className="text-xs text-muted">Total al recibir</span>
        <span className="text-lg font-extrabold tabular-nums">{formatCop(total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">Pagas al recibir · Envío aparte · Nadie cobra aquí.</p>
      <Link
        href="/tienda/carrito"
        title="Volver no confirma el pedido ni cobra."
        className="mt-3 inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
      >
        Volver al carrito
      </Link>
    </section>
  );
}