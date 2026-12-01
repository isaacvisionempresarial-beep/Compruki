import type { PublicProduct } from "@/server/catalog-store";
import { sizeChoiceSentence } from "@/lib/catalog";
import { ProductBuyBoxVariantOptions } from "@/components/store/product-buy-box-variant-options";

export function ProductBuyBoxVariantField({
  product,
  variant,
  onVariantChange,
  variantError,
  needsSizeChoice,
  sizeLabelCap,
}: {
  product: PublicProduct;
  variant: string;
  onVariantChange: (value: string) => void;
  variantError: boolean;
  needsSizeChoice: boolean;
  sizeLabelCap: string;
}) {
  if (product.variants.length === 0 || !product.sizeKind) return null;

  return (
    <fieldset>
      <legend className="w-full">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Elección</span>
        <span className="mt-0.5 flex items-baseline justify-between gap-3">
          <span className="text-sm font-bold">
            {sizeLabelCap}:{" "}
            <span className="font-semibold text-muted">{variant || "elige uno"}</span>
          </span>
          <span className="text-[11px] font-normal text-muted">El precio no cambia.</span>
        </span>
      </legend>
      <ProductBuyBoxVariantOptions product={product} variant={variant} onVariantChange={onVariantChange} />
      <p className="mt-2 text-xs leading-5 text-muted" role="status">
        {needsSizeChoice
          ? `Elige ${product.sizeKind === "tamano" ? "el tamaño" : "la talla"} para poder pedir. El precio no cambia. Todavía no es un pedido.`
          : sizeChoiceSentence(product.sizeKind, variant)}
      </p>
      {variantError ? (
        <p role="alert" className="mt-1.5 text-sm font-medium text-danger">
          {product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla."}
        </p>
      ) : null}
    </fieldset>
  );
}
