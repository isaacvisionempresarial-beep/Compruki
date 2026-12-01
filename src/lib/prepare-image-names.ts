import { sniffImage } from "@/lib/catalog";

export async function sniffFile(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  return sniffImage(bytes) !== null;
}

export function jpegName(original: string) {
  const base = original.replace(/\.[^.]+$/, "").trim() || "producto";
  return `${base.slice(0, 80)}.jpg`;
}
