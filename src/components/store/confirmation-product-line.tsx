import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { lineName, type CustomerOrder } from "@/lib/store-order";
import { photosOf, type CustomerImages } from "@/components/store/confirmation-shared";

export function ProductListLine({ line, images }: { line: CustomerOrder["lines"][number]; images: CustomerImages[] }) {
  const photos = photosOf(images, line.sku);
  return (
    <li>
      <LinePhotos sku={line.sku} title={line.title} images={photos} />
      <div className={`flex items-center gap-2.5 ${photos.length > 1 ? "mt-2" : ""}`}>
        <ProductThumb sku={line.sku} show={photos.length === 1} />
        <span className="min-w-0 flex-1 leading-5">
          <span className="font-semibold">{lineName(line)}</span>
          <span className="mt-0.5 block text-xs text-muted">{line.quantity} × {formatCop(line.unitPrice)}</span>
        </span>
        <span className="font-semibold tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
      </div>
    </li>
  );
}
