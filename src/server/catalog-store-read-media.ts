import { downloadProductMedia } from "@/server/product-media";
import { readProducts } from "@/server/catalog-store-io";

export async function loadProductImage(sku: string, publishedOnly: boolean, assetId?: string | null) {
  const product = (await readProducts()).find((item) => item.sku === sku.toUpperCase());
  if (!product) return null;
  if (publishedOnly && !product.published) return null;
  const images = product.assets.filter((asset) => asset.kind === "image");
  const asset = assetId ? images.find((item) => item.id === assetId) : images[0];
  if (!asset || asset.type === "video/mp4") return null;
  return downloadProductMedia(product.id, asset.id, asset.type);
}

export async function loadProductVideo(sku: string, publishedOnly: boolean) {
  const product = (await readProducts()).find((item) => item.sku === sku.toUpperCase());
  if (!product) return null;
  if (publishedOnly && !product.published) return null;
  const asset = product.assets.find((item) => item.kind === "video");
  if (!asset) return null;
  return downloadProductMedia(product.id, asset.id, "video/mp4");
}