import { LinePhotos } from "@/components/store/product-thumb";
import { CheckoutSummaryLineRow } from "@/components/store/checkout-summary-line-row";
import type { CheckoutPayableRow } from "@/components/store/checkout-screen-shared";

export function CheckoutSummaryLine({ line, product }: CheckoutPayableRow) {
  return (
    <li className="text-xs">
      <LinePhotos sku={line.sku} title={product?.title ?? line.sku} images={product?.images ?? []} />
      <CheckoutSummaryLineRow line={line} product={product} />
    </li>
  );
}
