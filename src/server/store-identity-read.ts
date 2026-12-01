import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreIdentity } from "@/lib/store-identity";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapBasicStoreIdentity,
  mapStoreIdentityRow,
} from "@/server/store-identity-read-map";

export function missingIdentityColumns(message: string) {
  return (
    message.includes("public_tagline") ||
    message.includes("public_whatsapp") ||
    ((message.includes("schema cache") || message.includes("does not exist") || message.includes("column")) &&
      (message.includes("tagline") || message.includes("whatsapp")))
  );
}

export async function probeStoreIdentityColumns(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("tenants")
      .select("public_tagline, public_whatsapp")
      .eq("id", tenantId)
      .limit(1);
    if (!error) return true;
    return !missingIdentityColumns(error.message);
  } catch {
    return false;
  }
}

export async function getStoreIdentity(): Promise<StoreIdentity> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();

  const withIdentity = await supabase
    .from("tenants")
    .select("name, slug, public_tagline, public_whatsapp")
    .eq("id", tenantId)
    .maybeSingle();

  if (!withIdentity.error && withIdentity.data) {
    return mapStoreIdentityRow(withIdentity.data, true);
  }

  if (withIdentity.error && missingIdentityColumns(withIdentity.error.message)) {
    const basic = await supabase.from("tenants").select("name, slug").eq("id", tenantId).maybeSingle();
    return mapBasicStoreIdentity(basic.data);
  }

  throw new Error(withIdentity.error?.message || "No se pudo leer la identidad de la tienda.");
}
