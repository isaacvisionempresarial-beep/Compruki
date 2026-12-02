import type { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow, RECONCILED_DETAIL } from "@/server/dropi-connection-core";
import { writeBlockedJob } from "@/server/dropi-connection-reconcile-job";
import { settleNotedLink } from "@/server/dropi-connection-reconcile-apply-link";

type Supabase = ReturnType<typeof createAdminSupabase>;

export { clearNotedDropiNumber } from "@/server/dropi-connection-reconcile-apply-clear";

export async function applyNotedDropiNumber(supabase: Supabase, tenantId: string, order: { id: string; number: string }, noted: string, link: LinkRow | undefined, idempotencyKey: string) {
  if (await settleNotedLink(supabase, tenantId, order, noted, link, idempotencyKey)) await writeBlockedJob(supabase, tenantId, order.id, order.number, idempotencyKey, RECONCILED_DETAIL);
}
