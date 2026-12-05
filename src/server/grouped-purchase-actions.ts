"use server";

import { revalidatePath } from "next/cache";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { saveGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { syncGroupedPurchaseFaqAnswers } from "@/server/tenant-faq-seeds-ensure-sync-grouped";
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
  const modeRaw = String(formData.get("mode") || "fixed");
  const settings: GroupedPurchaseSettings = {
    enabled: formData.get("enabled") === "on",
    mode: modeRaw === "percent" ? "percent" : "fixed",
    sameShipDiscountCop: Number(formData.get("sameShipDiscountCop") || 0),
    sameShipDiscountPercent: Number(formData.get("sameShipDiscountPercent") || 5),
  };
  const result = await saveGroupedPurchaseSettings(settings, access.tenantId);
  if (result.error) return { error: result.error, message: null };
  await syncGroupedPurchaseFaqAnswers(access.tenantId, settings).catch(() => null);
  revalidatePath("/panel/ajustes");
  revalidatePath("/tienda");
  revalidatePath("/tienda/carrito");
  revalidatePath("/tienda/pagar");
  revalidatePath("/panel/whatsapp");
  return { error: null, message: "Parámetros de compras agrupadas guardados." };
}
