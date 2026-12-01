import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingIdentityColumns } from "@/server/store-identity-read-missing";

export async function probeStoreIdentityColumns(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const { error } = await createAdminSupabase().from("tenants").select("public_tagline, public_whatsapp").eq("id", tenantId).limit(1);
    return !error || !missingIdentityColumns(error.message);
  } catch { return false; }
}
