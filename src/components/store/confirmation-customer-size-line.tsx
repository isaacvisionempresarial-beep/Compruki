import { LinePhotos } from "@/components/store/product-thumb";
import { type CustomerOrder } from "@/lib/store-order";
import { photosOf, type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormLinePick } from "@/components/store/confirmation-customer-size-line-pick";
import { CustomerSizeFormLineRow } from "@/components/store/confirmation-customer-size-line-row";

export function CustomerSizeFormLine({ line, index, choice, images, picked, onPick }: {
  line: CustomerOrder["lines"][number]; index: number; choice: CustomerSizeChoice | null; images: CustomerImages[]; picked: string; onPick: (value: string) => void;
}) {
  const linePhotos = photosOf(images, line.sku);
  return (
    <li className="text-sm">
      <input type="hidden" name="sku" value={line.sku} /><input type="hidden" name="variant" value={line.variant ?? ""} />
      <LinePhotos sku={line.sku} title={line.title} images={linePhotos} />
      <CustomerSizeFormLineRow line={line} photoCount={linePhotos.length} />
      {choice ? <CustomerSizeFormLinePick index={index} choice={choice} picked={picked} onPick={onPick} /> : <input type="hidden" name="next" value={line.variant ?? ""} />}
    </li>
  );
}
