import type { HealthChecks } from "@/server/health-types";
import { probeTenantFaqTable } from "@/server/tenant-faq";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies";
import { probeOrdersIndexedColumns } from "@/server/pg-persistence";
import { probePushSubscriptionsTable } from "@/server/push/subscriptions";
import { probeCoreTables } from "@/server/health-snapshot-probes-run-core";

export async function assignTableHealthProbes(checks: HealthChecks): Promise<void> {
  const [core, whatsappBotFaq, quickReplies, pushSubscriptions, ordersIndexed] = await Promise.all([probeCoreTables(), probeTenantFaqTable(), probeTenantQuickRepliesTable(), probePushSubscriptionsTable(), probeOrdersIndexedColumns()]);
  Object.assign(checks, core, { whatsappBotFaq, quickReplies, pushSubscriptions, ordersIndexed });
}
