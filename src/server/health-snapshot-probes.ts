import { createAdminSupabase } from "@/lib/supabase/admin";
import { probeCustomerProfilesTable } from "@/server/customer-auth";
import { probeFollowupsTable } from "@/server/followups";
import type { HealthChecks } from "@/server/health-types";
import { probeProductQuestionsTable } from "@/server/product-questions";
import { probeTenantFaqTable } from "@/server/tenant-faq";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies";
import { probeWhatsAppTables } from "@/server/whatsapp/connection";
import { probeOrdersIndexedColumns } from "@/server/pg-persistence";
import { probePushSubscriptionsTable } from "@/server/push/subscriptions";
import { probeInboxTables } from "@/server/whatsapp-inbox";

/** Completa checks que requieren probes a Supabase/tablas. */
export async function fillHealthProbes(checks: HealthChecks): Promise<void> {
  if (!(checks.supabaseUrl && checks.serviceRole)) return;

  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase.from("tenants").select("id").eq("slug", "tienda-piloto").maybeSingle();
    checks.tenantPilot = !error && Boolean(data?.id);
  } catch {
    checks.tenantPilot = false;
  }

  const [
    productQuestions,
    followupTasks,
    customerProfiles,
    whatsappTables,
    whatsappInbox,
    whatsappBotFaq,
    quickReplies,
    pushSubscriptions,
    ordersIndexed,
  ] = await Promise.all([
    probeProductQuestionsTable(),
    probeFollowupsTable(),
    probeCustomerProfilesTable(),
    probeWhatsAppTables(),
    probeInboxTables(),
    probeTenantFaqTable(),
    probeTenantQuickRepliesTable(),
    probePushSubscriptionsTable(),
    probeOrdersIndexedColumns(),
  ]);
  checks.productQuestions = productQuestions;
  checks.followupTasks = followupTasks;
  checks.customerProfiles = customerProfiles;
  checks.whatsappTables = whatsappTables;
  checks.whatsappInbox = whatsappInbox;
  checks.whatsappBotFaq = whatsappBotFaq;
  checks.quickReplies = quickReplies;
  checks.pushSubscriptions = pushSubscriptions;
  checks.ordersIndexed = ordersIndexed;
}
