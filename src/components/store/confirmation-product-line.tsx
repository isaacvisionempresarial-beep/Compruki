import { LinePhotos } from "@/components/store/product-thumb";
import { type CustomerOrder } from "@/lib/store-order";
import { photosOf, type CustomerImages } from "@/components/store/confirmation-shared";
import { ProductListLineRow } from "@/components/store/confirmation-product-line-row";

export function ProductListLine({ line, images }: { line: CustomerOrder["lines"][number]; images: CustomerImages[] }) {
  const photos = photosOf(images, line.sku);
  return (
    <li>
      <LinePhotos sku={line.sku} title={line.title} images={photos} />
      <ProductListLineRow line={line} photoCount={photos.length} />
    </li>
  );
}
