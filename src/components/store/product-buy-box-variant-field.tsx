import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBoxVariantHint } from "@/components/store/product-buy-box-variant-hint";
import { ProductBuyBoxVariantLegend } from "@/components/store/product-buy-box-variant-legend";
import { ProductBuyBoxVariantOptions } from "@/components/store/product-buy-box-variant-options";
export function ProductBuyBoxVariantField({ product, variant, onVariantChange, variantError, needsSizeChoice, sizeLabelCap }: { product: PublicProduct; variant: string; onVariantChange: (value: string) => void; variantError: boolean; needsSizeChoice: boolean; sizeLabelCap: string; }) {
  if (product.variants.length === 0 || !product.sizeKind) return null;
  return (
    <fieldset>
      <ProductBuyBoxVariantLegend sizeLabelCap={sizeLabelCap} variant={variant} />
      <ProductBuyBoxVariantOptions product={product} variant={variant} onVariantChange={onVariantChange} />
      <ProductBuyBoxVariantHint product={product} variant={variant} variantError={variantError} needsSizeChoice={needsSizeChoice} />
    </fieldset>
  );
}
