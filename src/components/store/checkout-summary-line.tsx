import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { lineName } from "@/lib/store-order";
import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";

export function CheckoutSummaryLine({ line, product }: CheckoutPayableRow) {
  return (
    <li className="text-xs">
      <LinePhotos sku={line.sku} title={product?.title ?? line.sku} images={product?.images ?? []} />
      <div className={`flex items-start gap-2 ${(product?.images.length ?? 0) > 1 ? "mt-2" : ""}`}>
        <ProductThumb sku={line.sku} show={product?.images.length === 1} />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-5">{lineName({ title: product?.title ?? line.sku, variant: line.variant, sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined })}</span>
          <span className="mt-0.5 block text-muted">{line.quantity} × {formatCop(product?.price ?? 0)}</span>
        </span>
        <span className="text-sm font-semibold tabular-nums">{formatCop((product?.price ?? 0) * line.quantity)}</span>
      </div>
    </li>
  );
}
