"use server";

import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingIdentityColumns } from "@/server/store-identity-read";
import { getPilotTenantId } from "@/server/tenant";
import type { StoreIdentityState } from "@/server/store-identity-action-types";

export async function saveStoreIdentityFields(input: {
  name: string;
  tagline: string;
  whatsapp: string;
}): Promise<StoreIdentityState> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenants")
    .update({
      name: input.name,
      public_tagline: input.tagline,
      public_whatsapp: input.whatsapp,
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

  return {
    error: null,
    message: "Identidad pública guardada. Se ve en la tienda. No conecta Dropi ni envía WhatsApp.",
  };
}
