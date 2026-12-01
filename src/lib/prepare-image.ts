import { sniffImage } from "@/lib/catalog";
import { MAX_BYTES, compress } from "@/lib/prepare-image-compress";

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

async function sniffFile(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  return sniffImage(bytes) !== null;
}

function jpegName(original: string) {
  const base = original.replace(/\.[^.]+$/, "").trim() || "producto";
  return `${base.slice(0, 80)}.jpg`;
}
