"use server";

import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveStoreIdentityFields } from "@/server/store-identity-action-save";
import type { StoreIdentityState } from "@/server/store-identity-action-types";
import { probeStoreIdentityColumns } from "@/server/store-identity-read";

export type { StoreIdentityState } from "@/server/store-identity-action-types";

export async function updateStoreIdentityAction(
  _prev: StoreIdentityState,
  formData: FormData,
): Promise<StoreIdentityState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Sesión vencida. Vuelve a ingresar.", message: null };
  if (!hasPermission(access, "store_settings")) {
    return { error: "Tu rol no permite guardar el nombre y el contacto públicos.", message: null };
  }

  const name = String(formData.get("name") ?? "").trim().slice(0, 80);
  const tagline = String(formData.get("tagline") ?? "").trim().slice(0, 220);
  const whatsappRaw = String(formData.get("whatsapp") ?? "").trim();
  const whatsapp = normalizeCrmPhone(whatsappRaw);

  if (name.length < 2) return { error: "El nombre de la tienda debe tener al menos 2 caracteres.", message: null };
  if (whatsappRaw && !/^3\d{9}$/.test(whatsapp)) {
    return { error: "El WhatsApp debe ser un celular Colombia de 10 dígitos que empiece en 3.", message: null };
  }

  const ready = await probeStoreIdentityColumns();
  if (!ready) {
    return {
      error: "Falta la migración 015_store_identity.sql. Ejecútala en Supabase SQL Editor.",
      message: null,
    };
  }

  return saveStoreIdentityFields({ name, tagline, whatsapp });
}
