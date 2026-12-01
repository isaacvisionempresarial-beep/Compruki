import { sniffImage, type ProductImageType } from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store";
import { readCatalogActionVideo } from "@/server/catalog-actions-shared-video";

export async function readCatalogActionMedia(formData: FormData): Promise<MediaUpdate | { error: string }> {
  const addImages: { bytes: Buffer; type: ProductImageType }[] = [];
  for (const uploaded of formData.getAll("images")) {
    if (!(uploaded instanceof File) || uploaded.size === 0) continue;
    if (uploaded.size > 1_500_000) return { error: "Cada foto puede pesar hasta 1,5 MB." };
    const bytes = new Uint8Array(await uploaded.arrayBuffer()), type = sniffImage(bytes);
    if (!type) return { error: "Usa fotos JPG, PNG o WebP." };
    addImages.push({ bytes: Buffer.from(bytes), type });
  }
  const video = await readCatalogActionVideo(formData);
  if (video && "error" in video) return video;
  return { addImages, video, clearVideo: formData.get("clearVideo") === "on", removeIds: formData.getAll("removeAsset").map((value) => String(value)) };
}
