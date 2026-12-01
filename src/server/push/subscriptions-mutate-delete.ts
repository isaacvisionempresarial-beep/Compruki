import { createAdminSupabase } from "@/lib/supabase/admin";

export async function deletePushSubscription(input: {
  tenantId: string;
  userId: string;
  endpoint: string;
}): Promise<void> {
  const endpoint = input.endpoint.trim();
  if (!endpoint) return;
  const supabase = createAdminSupabase();
  await supabase
    .from("panel_push_subscriptions")
    .delete()
    .eq("tenant_id", input.tenantId)
    .eq("user_id", input.userId)
    .eq("endpoint", endpoint);
}

export async function deletePushSubscriptionByEndpoint(endpoint: string): Promise<void> {
  const value = endpoint.trim();
  if (!value) return;
  const supabase = createAdminSupabase();
  await supabase.from("panel_push_subscriptions").delete().eq("endpoint", value);
}
