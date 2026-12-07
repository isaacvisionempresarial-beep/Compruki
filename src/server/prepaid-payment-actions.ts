"use server";

import { revalidatePath } from "next/cache";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { savePrepaidPaymentSettings } from "@/server/prepaid-payment-settings";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export type PrepaidPaymentSettingsState = { error: string | null; message: string | null };

export async function savePrepaidPaymentSettingsAction(
  _prev: PrepaidPaymentSettingsState,
  formData: FormData,
): Promise<PrepaidPaymentSettingsState> {
  const access = await requirePanelAccess();
  if (!access || !hasPermission(access, "store_settings")) {
    return { error: "Sin permiso para ajustar el pago anticipado.", message: null };
  }
  const settings: PrepaidPaymentSettings = {
    enabled: formData.get("enabled") === "on",
    discountPercent: Number(formData.get("discountPercent") || 5),
  };
  const result = await savePrepaidPaymentSettings(settings, access.tenantId);
  if (result.error) return { error: result.error, message: null };
  revalidatePath("/panel/ajustes");
  revalidatePath("/tienda/pagar");
  revalidatePath("/tienda/carrito");
  return { error: null, message: "Parámetros de pago anticipado guardados." };
}
