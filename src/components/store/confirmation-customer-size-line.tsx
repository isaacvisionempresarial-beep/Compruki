import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";
import { photosOf, type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormLinePick } from "@/components/store/confirmation-customer-size-line-pick";

export function CustomerSizeFormLine({
  line,
  index,
  choice,
  images,
  picked,
  onPick,
}: {
  line: CustomerOrder["lines"][number];
  index: number;
  choice: CustomerSizeChoice | null;
  images: CustomerImages[];
  picked: string;
  onPick: (value: string) => void;
}) {
  const linePhotos = photosOf(images, line.sku);
  return (
    <li className="text-sm">
      <input type="hidden" name="sku" value={line.sku} />
      <input type="hidden" name="variant" value={line.variant ?? ""} />
      <LinePhotos sku={line.sku} title={line.title} images={linePhotos} />
      <div className={`flex items-center gap-3 ${linePhotos.length > 1 ? "mt-3" : ""}`}>
        <ProductThumb sku={line.sku} show={linePhotos.length === 1} />
        <span className="min-w-0 flex-1">
          {line.title} · {line.quantity}
        </span>
        <span className="tabular-nums">{formatCop(line.unitPrice * line.quantity)}</span>
      </div>
      {choice ? (
        <CustomerSizeFormLinePick index={index} choice={choice} picked={picked} onPick={onPick} />
      ) : (
        <input type="hidden" name="next" value={line.variant ?? ""} />
      )}
    </li>
  );
}
