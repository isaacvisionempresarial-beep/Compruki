"use server";
import { revalidatePath } from "next/cache";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { saveLoyaltySettings } from "@/server/loyalty-settings";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export type LoyaltySettingsState = { error: string | null; message: string | null };

export async function saveLoyaltySettingsAction(
  _prev: LoyaltySettingsState,
  formData: FormData,
): Promise<LoyaltySettingsState> {
  const access = await requirePanelAccess();
  if (!access || !hasPermission(access, "store_settings")) {
    return { error: "Sin permiso para ajustar puntos.", message: null };
  }
  const settings: LoyaltySettings = {
    enabled: formData.get("enabled") === "on",
    pointsPer1000Cop: Number(formData.get("pointsPer1000Cop") || 0),
    copPerPoint: Number(formData.get("copPerPoint") || 0),
    minRedeemPoints: Number(formData.get("minRedeemPoints") || 0),
    maxRedeemPercent: Number(formData.get("maxRedeemPercent") || 0),
    excludeShipping: formData.get("excludeShipping") === "on",
  };
  const result = await saveLoyaltySettings(settings, access.tenantId);
  if (result.error) return { error: result.error, message: null };
  revalidatePath("/panel/ajustes");
  revalidatePath("/tienda/pagar");
  revalidatePath("/tienda/cuenta");
  return { error: null, message: "Parámetros de puntos guardados." };
}
