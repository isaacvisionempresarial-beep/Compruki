import { LinePhotos, ProductThumb } from "@/components/store/product-thumb";
import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";
import { fieldClass, photosOf, type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";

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
        <label className="mt-2 block font-semibold" htmlFor={`linea-talla-${index}`}>
          {choice.sizeKind === "tamano" ? "Tamaño" : "Talla"}
          <select
            id={`linea-talla-${index}`}
            title={choice.sizeKind === "tamano" ? "Elegirlo no cambia el total guardado ni cobra." : "Elegirla no cambia el total guardado ni cobra."}
            name="next"
            value={picked}
            onChange={(event) => onPick(event.target.value)}
            className={`mt-1 ${fieldClass}`}
          >
            <option value="">{choice.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
            {choice.variants.map((name) => (
              <option key={name} value={name}>
                {sizeChoiceLabel(choice.sizeKind, name)}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="next" value={line.variant ?? ""} />
      )}
    </li>
  );
}