import type { PublicProduct } from "@/server/catalog-store";
import { sizeChoiceSentence } from "@/lib/catalog";
import { ProductBuyBoxVariantLegend } from "@/components/store/product-buy-box-variant-legend";
import { ProductBuyBoxVariantOptions } from "@/components/store/product-buy-box-variant-options";
type Props = { product: PublicProduct; variant: string; onVariantChange: (value: string) => void; variantError: boolean; needsSizeChoice: boolean; sizeLabelCap: string; };
export function ProductBuyBoxVariantField({ product, variant, onVariantChange, variantError, needsSizeChoice, sizeLabelCap }: Props) {
  if (product.variants.length === 0 || !product.sizeKind) return null;
  return (
    <fieldset>
      <ProductBuyBoxVariantLegend sizeLabelCap={sizeLabelCap} variant={variant} />
      <ProductBuyBoxVariantOptions product={product} variant={variant} onVariantChange={onVariantChange} />
      <p className="mt-2 text-xs leading-5 text-muted" role="status">
        {needsSizeChoice ? `Elige ${product.sizeKind === "tamano" ? "el tamaño" : "la talla"} para poder pedir. El precio no cambia. Todavía no es un pedido.` : sizeChoiceSentence(product.sizeKind, variant)}
      </p>
      {variantError ? <p role="alert" className="mt-1.5 text-sm font-medium text-danger">{product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla."}</p> : null}
    </fieldset>
  );
}
