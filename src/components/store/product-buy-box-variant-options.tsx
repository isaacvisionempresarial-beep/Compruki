import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBoxVariantOption } from "@/components/store/product-buy-box-variant-option";
export function ProductBuyBoxVariantOptions({ product, variant, onVariantChange }: { product: PublicProduct; variant: string; onVariantChange: (value: string) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {product.variants.map((name) => <ProductBuyBoxVariantOption key={name} name={name} selected={variant === name} sizeKind={product.sizeKind} onSelect={() => onVariantChange(name)} />)}
    </div>
  );
}
