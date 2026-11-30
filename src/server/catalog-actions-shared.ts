import {
  MAX_PRODUCT_VIDEO_BYTES,
  sniffImage,
  sniffVideo,
  type CatalogProduct,
  type ProductDraft,
  type ProductImageType,
} from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store";

export function savedProductMessage(before: CatalogProduct | null, saved: CatalogProduct) {
  const priceSame = !!before && before.price === saved.price;
  const publishedSame = !!before && before.published === saved.published;
  const kept = "El margen de la ficha no es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";
  if (priceSame && publishedSame) {
    return `Producto guardado. El precio y la publicación no cambiaron. ${kept}`;
  }
  if (!priceSame && !publishedSame) {
    return `Producto guardado. Cambiaron el precio y la publicación de la ficha. ${kept}`;
  }
  if (!priceSame) {
    return `Producto guardado. Cambió el precio de la ficha. La publicación no cambió. ${kept}`;
  }
  return `Producto guardado. Cambió la publicación de la ficha. El precio no cambió. ${kept}`;
}

export function commercialChanges(current: CatalogProduct, draft: ProductDraft) {
  const blocked: string[] = [];
  if (draft.price !== current.price) blocked.push("el precio");
  if (draft.cost !== current.cost) blocked.push("el costo");
  if (draft.shipping !== current.shipping) blocked.push("el envío");
  if (draft.commissions !== current.commissions) blocked.push("las comisiones");
  if (draft.published !== current.published) blocked.push("la publicación");
  if (draft.sku.trim().toUpperCase() !== current.sku) blocked.push("el SKU");
  return blocked;
}

export async function readCatalogActionMedia(formData: FormData): Promise<MediaUpdate | { error: string }> {
  const addImages: { bytes: Buffer; type: ProductImageType }[] = [];
  for (const uploaded of formData.getAll("images")) {
    if (!(uploaded instanceof File) || uploaded.size === 0) continue;
    if (uploaded.size > 1_500_000) return { error: "Cada foto puede pesar hasta 1,5 MB." };
    const bytes = new Uint8Array(await uploaded.arrayBuffer());
    const type = sniffImage(bytes);
    if (!type) return { error: "Usa fotos JPG, PNG o WebP." };
    addImages.push({ bytes: Buffer.from(bytes), type });
  }

  const uploadedVideo = formData.get("video");
  let video: Buffer | null = null;
  if (uploadedVideo instanceof File && uploadedVideo.size > 0) {
    if (uploadedVideo.size > MAX_PRODUCT_VIDEO_BYTES) return { error: "El video puede pesar hasta 8 MB." };
    const bytes = new Uint8Array(await uploadedVideo.arrayBuffer());
    if (!sniffVideo(bytes)) return { error: "El video tiene que ser MP4." };
    video = Buffer.from(bytes);
  }

  return {
    addImages,
    video,
    clearVideo: formData.get("clearVideo") === "on",
    removeIds: formData.getAll("removeAsset").map((value) => String(value)),
  };
}