"use server";

import { createAdminSupabase } from "@/lib/supabase/admin";
import { assertPanelAccess } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";

export async function recordDropiAdvertisement(detail: string) {
  const text = detail.trim().slice(0, 400);
  if (!text) return;
  try {
    const access = await assertPanelAccess();
    if (!access) return;
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    await supabase
      .from("provider_connections")
      .update({
        status: "sin_autorizacion",
        credential_ref: null,
        scopes: "",
        last_checked_at: new Date().toISOString(),
        detail: text,
      })
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi");
  } catch {
    return;
  }
}
