"use server";

import { revalidatePath } from "next/cache";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { saveGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export type GroupedPurchaseSettingsState = { error: string | null; message: string | null };

export async function saveGroupedPurchaseSettingsAction(
  _prev: GroupedPurchaseSettingsState,
  formData: FormData,
): Promise<GroupedPurchaseSettingsState> {
  const access = await requirePanelAccess();
  if (!access || !hasPermission(access, "store_settings")) {
    return { error: "Sin permiso para ajustar compras agrupadas.", message: null };
  }
  const settings: GroupedPurchaseSettings = {
    enabled: formData.get("enabled") === "on",
    sameShipDiscountCop: Number(formData.get("sameShipDiscountCop") || 0),
  };
  const result = await saveGroupedPurchaseSettings(settings, access.tenantId);
  if (result.error) return { error: result.error, message: null };
  revalidatePath("/panel/ajustes");
  revalidatePath("/tienda");
  revalidatePath("/tienda/carrito");
  return { error: null, message: "Parámetros de compras agrupadas guardados." };
}
