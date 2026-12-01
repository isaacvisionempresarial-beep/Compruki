import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { highlightPieces } from "@/components/store/product-screen-shared";

export function productScreenDerived(product: PublicProduct, variant: string, cartQty: number, quantity: number) {
  const slides: PhotoSlide[] = product.images.map((image, index) => ({
    key: image.id,
    src: `/tienda/imagen/${product.sku}?m=${image.id}`,
    alt: index === 0 ? product.title : "",
  }));
  const descriptionParagraphs = product.description
    .split(/\r?\n\s*\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  const descriptionIsLong = descriptionParagraphs.length > 1 || product.description.trim().length > 220;
  const pieces = highlightPieces(product.highlights);
  const sizeLabelCap = product.sizeKind === "tamano" ? "Tamaño" : "Talla";
  const needsSizeChoice = product.variants.length > 0 && Boolean(product.sizeKind) && !product.variants.includes(variant);
  const canBuy = !needsSizeChoice;
  const nextQuantity = Math.min(5, cartQty + quantity);
  const capped = cartQty + quantity > 5;
  return {
    slides,
    descriptionParagraphs,
    descriptionIsLong,
    pieces,
    sizeLabelCap,
    needsSizeChoice,
    canBuy,
    nextQuantity,
    capped,
  };
}
