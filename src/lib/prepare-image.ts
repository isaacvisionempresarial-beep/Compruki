import { MAX_BYTES, compress } from "@/lib/prepare-image-compress";
import { jpegName, sniffFile } from "@/lib/prepare-image-names";

export async function prepareProductImage(file: File): Promise<{ file: File; reduced: boolean } | { error: string }> {
  if (file.size === 0) return { error: "Ese archivo está vacío." };

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { error: "No pude abrir esa imagen. Elige un JPG, PNG o WebP." };
  }

  try {
    if (file.size <= MAX_BYTES && (await sniffFile(file))) return { file, reduced: false };
    const prepared = await compress(bitmap, jpegName(file.name));
    if (!prepared) return { error: "Esa imagen sigue pesando demasiado. Elige una más pequeña." };
    return { file: prepared, reduced: true };
  } finally {
    bitmap.close();
  }
}
