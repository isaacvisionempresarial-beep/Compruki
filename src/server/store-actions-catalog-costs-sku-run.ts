import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { applySkuCatalogCosts } from "@/server/order-store";
import { revalidateCatalogCostPaths } from "@/server/store-actions-catalog-costs-paths";
import type { SkuCostState } from "@/server/store-actions-types";

export async function runApplySkuCatalogCost(formData: FormData): Promise<SkuCostState> {
  const sku = String(formData.get("sku") ?? ""), access = await assertPanelAccess(), scope = formData.get("scope") === "fuera" ? "fuera" : formData.get("scope") === "cuentan" ? "cuentan" : null;
  if (!access) return { error: "Tu sesión no permite copiar el costo.", saved: 0, scope };
  if (!hasPermission(access, "orders_money")) return { error: "Tu rol no permite copiar el costo de la ficha a los pedidos.", saved: 0, scope };
  if (!scope) return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0, scope: null };
  const result = await applySkuCatalogCosts(sku, access.actorName, scope);
  if (result.error) return { error: result.error, saved: 0, scope };
  if (result.saved !== 0) revalidateCatalogCostPaths(sku);
  return { error: null, saved: result.saved, scope };
}
