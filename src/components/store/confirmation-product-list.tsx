import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { lineName, payableTotalLabel, type CustomerOrder } from "@/lib/store-order";
import { photosOf, type CustomerImages } from "@/components/store/confirmation-shared";

export function ProductList({ order, images }: { order: CustomerOrder; images: CustomerImages[] }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
      <ul className="mt-2 space-y-2 text-sm">
        {order.lines.map((line) => {
          const photos = photosOf(images, line.sku);
          return (
            <li key={`${line.sku}:${line.variant ?? ""}`}>
              <LinePhotos sku={line.sku} title={line.title} images={photos} />
              <div className={`flex items-center gap-2.5 ${photos.length > 1 ? "mt-2" : ""}`}>
                <ProductThumb sku={line.sku} show={photos.length === 1} />
                <span className="min-w-0 flex-1 leading-5">
                  <span className="font-semibold">{lineName(line)}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {line.quantity} × {formatCop(line.unitPrice)}
                  </span>
                </span>
                <span className="font-semibold tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-sm font-extrabold">
        <span>{payableTotalLabel(order.status)}</span>
        <span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
    </section>
  );
}