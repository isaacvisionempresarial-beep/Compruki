import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";

export function productScreenSlides(product: PublicProduct): PhotoSlide[] {
  return product.images.map((image, index) => ({ key: image.id, src: `/tienda/imagen/${product.sku}?m=${image.id}`, alt: index === 0 ? product.title : "" }));
}

export function productScreenDescription(description: string) {
  const descriptionParagraphs = description.split(/\r?\n\s*\r?\n/).map((part) => part.trim()).filter(Boolean);
  return { descriptionParagraphs, descriptionIsLong: descriptionParagraphs.length > 1 || description.trim().length > 220 };
}
