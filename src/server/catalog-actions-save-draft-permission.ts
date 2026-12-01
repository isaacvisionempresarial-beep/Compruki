import type { CatalogProduct, ProductDraft } from "@/lib/catalog";
import type { PanelAccess } from "@/server/panel-auth";
import { hasPermission } from "@/server/panel-auth";
import { commercialChanges } from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";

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
