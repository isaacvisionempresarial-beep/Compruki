import { MAX_PRODUCT_VIDEO_BYTES, sniffVideo } from "@/lib/catalog";

export async function readCatalogActionVideo(formData: FormData): Promise<Buffer | null | { error: string }> {
  const uploadedVideo = formData.get("video");
  if (!(uploadedVideo instanceof File) || uploadedVideo.size === 0) return null;
  if (uploadedVideo.size > MAX_PRODUCT_VIDEO_BYTES) return { error: "El video puede pesar hasta 8 MB." };
  const bytes = new Uint8Array(await uploadedVideo.arrayBuffer());
  if (!sniffVideo(bytes)) return { error: "El video tiene que ser MP4." };
  return Buffer.from(bytes);
}
