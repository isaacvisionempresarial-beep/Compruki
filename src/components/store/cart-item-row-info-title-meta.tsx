import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";

export function CartItemRowInfoTitleMeta({
  line,
  product,
  unit,
}: {
  line: CartLine;
  product: PublicProduct | null;
  unit: number | null;
}) {
  return (
    <>
      <p className="mt-0.5 text-[11px] text-muted">
        SKU {line.sku}
        {line.variant ? ` · ${sizeChoiceLabel(line.sizeKind ?? product?.sizeKind ?? undefined, line.variant)}` : ""}
      </p>
      {unit !== null ? (
        <p className="mt-1 text-xs font-semibold tabular-nums text-ink">
          Precio publicado: {formatCop(unit)}
          <span className="font-normal text-muted"> c/u</span>
        </p>
      ) : null}
    </>
  );
}
