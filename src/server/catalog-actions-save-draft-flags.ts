import { parseVariants } from "@/lib/catalog";
export function readDraftFlags(formData: FormData) {
  return {
    published: formData.get("published") === "on", available: formData.get("unavailable") !== "on",
    variants: parseVariants(String(formData.get("variants") ?? "")),
    sizeKind: formData.get("sizeKind") === "tamano" ? ("tamano" as const) : formData.get("sizeKind") === "talla" ? ("talla" as const) : ("" as const),
  };
}
