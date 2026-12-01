"use server";

import { revalidatePath } from "next/cache";
import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";
import { probeStoreIdentityColumns } from "@/server/store-identity-read";

export type StoreIdentityState = {
  error: string | null;
  message: string | null;
};

function missingIdentityColumns(message: string) {
  return (
    message.includes("public_tagline") ||
    message.includes("public_whatsapp") ||
    ((message.includes("schema cache") || message.includes("does not exist") || message.includes("column")) &&
      (message.includes("tagline") || message.includes("whatsapp")))
  );
}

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

  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenants")
    .update({
      name,
      public_tagline: tagline,
      public_whatsapp: whatsapp,
    })
    .eq("id", tenantId);

  if (error) {
    if (missingIdentityColumns(error.message)) {
      return {
        error: "Falta la migración 015_store_identity.sql. Ejecútala en Supabase SQL Editor.",
        message: null,
      };
    }
    return { error: error.message.slice(0, 280), message: null };
  }

  revalidatePath("/panel/ajustes");
  revalidatePath("/panel");
  revalidatePath("/tienda");
  revalidatePath("/tienda", "layout");

  return { error: null, message: "Identidad pública guardada. Se ve en la tienda. No conecta Dropi ni envía WhatsApp." };
}