import type { PublicProduct } from "@/server/catalog-store";
import { ProductBuyBoxIntroPrice } from "@/components/store/product-buy-box-intro-price";
import { ProductBuyBoxIntroDescription } from "@/components/store/product-buy-box-intro-description";
type Props = { product: PublicProduct; descriptionParagraphs: string[]; descriptionIsLong: boolean };
export function ProductBuyBoxIntro({ product, descriptionParagraphs, descriptionIsLong }: Props) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">{product.category ? product.category : "Ficha"}</p><h1 className="store-display mt-2 text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.03em] sm:text-[2rem]">{product.title}</h1><p className="mt-1 text-xs text-muted">SKU {product.sku}</p>
      <ProductBuyBoxIntroDescription product={product} descriptionParagraphs={descriptionParagraphs} descriptionIsLong={descriptionIsLong} />
      <ProductBuyBoxIntroPrice price={product.price} />
    </>
  );
}
