import { PRODUCT_IMAGE_TYPES, type CatalogAsset } from "@/lib/catalog-types";

/** Un activo guardado válido (portada/ast_ o video), o null si no cumple. */
export function parseAsset(item: unknown): CatalogAsset | null {
  if (!item || typeof item !== "object") return null;
  const record = item as { id?: unknown; kind?: unknown; type?: unknown };
  const id = typeof record.id === "string" ? record.id : "";
  if (record.kind === "video" && record.type === "video/mp4" && id === "video") return { id, kind: "video", type: "video/mp4" };
  const type = PRODUCT_IMAGE_TYPES.find((entry) => entry === record.type);
  if (record.kind === "image" && type && (id === "portada" || /^ast_[a-z0-9]+$/i.test(id))) return { id, kind: "image", type };
  return null;
}
