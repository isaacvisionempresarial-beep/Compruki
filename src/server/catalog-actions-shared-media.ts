import {
  MAX_PRODUCT_VIDEO_BYTES,
  sniffImage,
  sniffVideo,
  type ProductImageType,
} from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store";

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
