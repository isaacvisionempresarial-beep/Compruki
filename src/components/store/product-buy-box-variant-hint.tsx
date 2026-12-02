import type { PublicProduct } from "@/server/catalog-store";
import { sizeChoiceSentence } from "@/lib/catalog";

export function ProductBuyBoxVariantHint({ product, variant, variantError, needsSizeChoice }: { product: PublicProduct; variant: string; variantError: boolean; needsSizeChoice: boolean }) {
  if (!product.sizeKind) return null;
  return (
    <>
      <p className="mt-2 text-xs leading-5 text-muted" role="status">
        {needsSizeChoice ? `Elige ${product.sizeKind === "tamano" ? "el tamaño" : "la talla"} para poder pedir. El precio no cambia. Todavía no es un pedido.` : sizeChoiceSentence(product.sizeKind, variant)}
      </p>
      {variantError ? <p role="alert" className="mt-1.5 text-sm font-medium text-danger">{product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla."}</p> : null}
    </>
  );
}
