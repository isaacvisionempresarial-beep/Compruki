import { formatCop } from "@/lib/format";
import { payableTotalLabel, type CustomerOrder } from "@/lib/store-order";
import type { CustomerImages } from "@/components/store/confirmation-shared";
import { ProductListLine } from "@/components/store/confirmation-product-line";

export function ProductList({ order, images }: { order: CustomerOrder; images: CustomerImages[] }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
      <ul className="mt-2 space-y-2 text-sm">
        {order.lines.map((line) => <ProductListLine key={`${line.sku}:${line.variant ?? ""}`} line={line} images={images} />)}
      </ul>
      <p className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-sm font-extrabold">
        <span>{payableTotalLabel(order.status)}</span><span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
    </section>
  );
}
