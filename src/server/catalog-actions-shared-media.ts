import type { MediaUpdate } from "@/server/catalog-store";
import { readCatalogActionImages } from "@/server/catalog-actions-shared-media-images";
import { readCatalogActionVideo } from "@/server/catalog-actions-shared-video";
export async function readCatalogActionMedia(formData: FormData): Promise<MediaUpdate | { error: string }> {
  const images = await readCatalogActionImages(formData);
  if ("error" in images) return images;
  const video = await readCatalogActionVideo(formData);
  if (video && "error" in video) return video;
  return { addImages: images.addImages, video, clearVideo: formData.get("clearVideo") === "on", removeIds: formData.getAll("removeAsset").map((value) => String(value)) };
}
