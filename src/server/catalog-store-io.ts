import { randomUUID } from "node:crypto";
import { existsSync, unlinkSync } from "node:fs";
import {
  isSizeKind,
  MAX_PRODUCT_IMAGES,
  normalizeAssets,
  PRODUCT_IMAGE_TYPES,
  type CatalogProduct,
  type ProductImageType,
} from "@/lib/catalog";
import { loadProducts, saveProducts } from "@/server/pg-persistence";
import {
  localAssetPath,
  mediaObjectKey,
  removeProductMediaKeys,
  uploadProductMedia,
  type MediaContentType,
} from "@/server/product-media";
import { getPilotTenantId } from "@/server/tenant";

export type ImageUpdate = { kind: "keep" } | { kind: "clear" } | { kind: "set"; bytes: Buffer; type: ProductImageType };

export type MediaUpdate = {
  addImages: { bytes: Buffer; type: ProductImageType }[];
  video: Buffer | null;
  clearVideo: boolean;
  removeIds: string[];
};

export function emptyMedia(): MediaUpdate {
  return { addImages: [], video: null, clearVideo: false, removeIds: [] };
}

type MediaWrite = { assetId: string; bytes: Buffer; contentType: MediaContentType };
type MediaRemove = { assetId: string; contentType: MediaContentType };

export function applyMedia(current: CatalogProduct | undefined, productId: string, media: MediaUpdate) {
  const removeIds = new Set(media.removeIds);
  let assets = (current?.assets ?? []).filter((asset) => !removeIds.has(asset.id));
  if (media.clearVideo || media.video) assets = assets.filter((asset) => asset.kind !== "video");
  const notes: string[] = [];
  const writes: MediaWrite[] = [];
  const removes: MediaRemove[] = [];
  for (const asset of current?.assets ?? []) {
    if (!removeIds.has(asset.id) && !(asset.kind === "video" && (media.clearVideo || media.video))) continue;
    removes.push({ assetId: asset.id, contentType: asset.type });
  }
  if (removeIds.size > 0) notes.push(removeIds.size === 1 ? "Quitó un archivo del producto." : "Quitó archivos del producto.");

  const room = MAX_PRODUCT_IMAGES - assets.filter((asset) => asset.kind === "image").length;
  if (media.addImages.length > room) {
    return { error: `Puedes publicar hasta ${MAX_PRODUCT_IMAGES} fotos.`, assets, image: null, notes, writes, removes };
  }
  if (!/^prd_[a-z0-9]+$/i.test(productId)) {
    return { error: "No se pudo guardar la imagen.", assets, image: null, notes, writes, removes };
  }
  for (const image of media.addImages) {
    const id = assets.some((asset) => asset.kind === "image") ? `ast_${randomUUID().slice(0, 8)}` : "portada";
    assets.push({ id, kind: "image", type: image.type });
    writes.push({ assetId: id, bytes: image.bytes, contentType: image.type });
  }
  if (media.addImages.length === 1) notes.push("Quedó una imagen del producto.");
  else if (media.addImages.length > 1) notes.push(`Quedaron ${media.addImages.length} imágenes del producto.`);

  if (media.video) {
    assets.push({ id: "video", kind: "video", type: "video/mp4" });
    writes.push({ assetId: "video", bytes: media.video, contentType: "video/mp4" });
    notes.push("Quedó un video del producto.");
  } else if (media.clearVideo && current?.assets.some((asset) => asset.kind === "video")) notes.push("Quitó el video del producto.");

  const cover = assets.find((asset) => asset.kind === "image");
  return {
    error: null,
    assets,
    image: cover && cover.type !== "video/mp4" ? cover.type : null,
    notes,
    writes,
    removes,
  };
}

export async function readProducts() {
  const parsed = await loadProducts();
  return parsed.map((product) => ({
    ...product,
    category: typeof product.category === "string" ? product.category : "",
    highlights: typeof product.highlights === "string" ? product.highlights : "",
    answers: typeof product.answers === "string" ? product.answers : "",
    image: PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null,
    assets: normalizeAssets(product.assets, PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null),
    variants: Array.isArray(product.variants)
      ? product.variants.filter((name): name is string => typeof name === "string" && name.trim().length > 0).map((name) => name.trim())
      : [],
    sizeKind:
      Array.isArray(product.variants) && product.variants.length > 0 && isSizeKind(product.sizeKind) ? product.sizeKind : undefined,
  }));
}

export async function writeProducts(products: CatalogProduct[]) {
  await saveProducts(products);
}
