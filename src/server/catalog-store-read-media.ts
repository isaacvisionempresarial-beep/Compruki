import { downloadProductMedia } from "@/server/product-media";
import { findMediaProduct } from "@/server/catalog-store-read-media-find";
export async function loadProductImage(sku: string, publishedOnly: boolean, assetId?: string | null) {
  const product = await findMediaProduct(sku, publishedOnly);
  if (!product) return null;
  const images = product.assets.filter((asset) => asset.kind === "image"); const asset = assetId ? images.find((item) => item.id === assetId) : images[0];
  if (!asset || asset.type === "video/mp4") return null;
  return downloadProductMedia(product.id, asset.id, asset.type);
}
export async function loadProductVideo(sku: string, publishedOnly: boolean) {
  const product = await findMediaProduct(sku, publishedOnly), asset = product?.assets.find((item) => item.kind === "video");
  return product && asset ? downloadProductMedia(product.id, asset.id, "video/mp4") : null;
}
