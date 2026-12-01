export const MAX_BYTES = 1_200_000;

export async function compress(bitmap: ImageBitmap, name: string) {
  for (const edge of [1600, 1280, 1024, 800]) {
    for (const quality of [0.85, 0.7, 0.55, 0.4]) {
      const blob = await draw(bitmap, edge, quality);
      if (blob && blob.size > 0 && blob.size <= MAX_BYTES) {
        return new File([blob], name, { type: "image/jpeg" });
      }
    }
  }
  return null;
}

function draw(bitmap: ImageBitmap, edge: number, quality: number) {
  const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) return Promise.resolve(null);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
}
