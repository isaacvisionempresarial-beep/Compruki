import type { PublicProduct } from "@/server/catalog-store"; import { highlightPieces } from "@/components/store/product-screen-shared";
import { productScreenDescription, productScreenSlides } from "@/components/store/use-product-screen-derived-parts";

export function productScreenDerived(product: PublicProduct, variant: string, cartQty: number, quantity: number) {
  const slides = productScreenSlides(product), pieces = highlightPieces(product.highlights);
  const sizeLabelCap = product.sizeKind === "tamano" ? "Tamaño" : "Talla";
  const needsSizeChoice = product.variants.length > 0 && Boolean(product.sizeKind) && !product.variants.includes(variant);
  const canBuy = !needsSizeChoice, nextQuantity = Math.min(5, cartQty + quantity), capped = cartQty + quantity > 5;
  return { slides, ...productScreenDescription(product.description), pieces, sizeLabelCap, needsSizeChoice, canBuy, nextQuantity, capped };
}
