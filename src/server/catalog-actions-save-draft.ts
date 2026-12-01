import { parsePesos, parseVariants, type CatalogProduct, type ProductDraft } from "@/lib/catalog";
import type { PanelAccess } from "@/server/panel-auth";
import { hasPermission } from "@/server/panel-auth";
import { commercialChanges } from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";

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

export function catalogSavePermissionError(
  access: PanelAccess,
  before: CatalogProduct | null,
  draft: ProductDraft,
): SaveProductState | null {
  if (hasPermission(access, "catalog_manage")) return null;
  if (!before) {
    return { error: "Tu rol no permite crear productos.", productId: null, message: null };
  }
  const blocked = commercialChanges(before, draft);
  if (blocked.length > 0) {
    return {
      error: `Tu rol no permite cambiar ${blocked.join(", ")}.`,
      productId: null,
      message: null,
    };
  }
  return null;
}
