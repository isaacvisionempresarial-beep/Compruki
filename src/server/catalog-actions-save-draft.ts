import { parsePesos, parseVariants, type ProductDraft } from "@/lib/catalog";

export { catalogSavePermissionError } from "@/server/catalog-actions-save-draft-permission";

export function readProductDraftFromForm(formData: FormData): ProductDraft {
  const [price, cost, shipping, commissions] = ["price", "cost", "shipping", "commissions"].map((key) => parsePesos(String(formData.get(key) ?? "")));
  return {
    id: String(formData.get("id") ?? "") || undefined,
    title: String(formData.get("title") ?? ""), description: String(formData.get("description") ?? ""),
    highlights: String(formData.get("highlights") ?? ""), answers: String(formData.get("answers") ?? ""),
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
