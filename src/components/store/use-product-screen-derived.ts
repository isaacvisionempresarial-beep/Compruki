import type { PublicProduct } from "@/server/catalog-store";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { highlightPieces } from "@/components/store/product-screen-shared";
import {
  productScreenDescription,
  productScreenSlides,
} from "@/components/store/use-product-screen-derived-parts";

export function productScreenDerived(
  product: PublicProduct,
  variant: string,
  cartQty: number,
  quantity: number,
) {
  const slides = productScreenSlides(product);
  const pieces = highlightPieces(product.highlights);
  const sizeLabelCap = product.sizeKind === "tamano" ? "Tamaño" : "Talla";
  const needsSizeChoice =
    product.variants.length > 0 && Boolean(product.sizeKind) && !product.variants.includes(variant);
  const maxQty = Math.max(
    1,
    Math.min(CART_QTY_HARD_MAX, Math.floor(product.maxOrderQty) || CART_QTY_HARD_MAX),
  );
  const canBuy = !needsSizeChoice;
  const nextQuantity = Math.min(maxQty, cartQty + quantity);
  const capped = cartQty + quantity > maxQty;
  return {
    slides,
    ...productScreenDescription(product.description),
    pieces,
    sizeLabelCap,
    needsSizeChoice,
    canBuy,
    nextQuantity,
    capped,
    maxOrderQty: maxQty,
  };
}
