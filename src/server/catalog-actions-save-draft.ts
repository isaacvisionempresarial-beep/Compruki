import { parsePesos, parseVariants, type ProductDraft } from "@/lib/catalog";

export { catalogSavePermissionError } from "@/server/catalog-actions-save-draft-permission";

export function readProductDraftFromForm(formData: FormData): ProductDraft {
  const price = parsePesos(String(formData.get("price") ?? ""));
  const cost = parsePesos(String(formData.get("cost") ?? ""));
  const shipping = parsePesos(String(formData.get("shipping") ?? ""));
  const commissions = parsePesos(String(formData.get("commissions") ?? ""));
  return {
    id: String(formData.get("id") ?? "") || undefined,
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    highlights: String(formData.get("highlights") ?? ""),
    answers: String(formData.get("answers") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    externalRef: String(formData.get("externalRef") ?? ""),
    category: String(formData.get("category") ?? ""),
    price: price ?? Number.NaN,
    cost: cost ?? Number.NaN,
    shipping: shipping ?? Number.NaN,
    commissions: commissions ?? Number.NaN,
    published: formData.get("published") === "on",
    available: formData.get("unavailable") !== "on",
    variants: parseVariants(String(formData.get("variants") ?? "")),
    sizeKind: formData.get("sizeKind") === "tamano" ? "tamano" : formData.get("sizeKind") === "talla" ? "talla" : "",
  };
}
