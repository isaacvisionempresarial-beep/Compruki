import { countOpenFollowupOps } from "@/server/followups";
import { countInboxOpsPressure, probeInboxTables } from "@/server/whatsapp-inbox";
import type { OpsSnapshot } from "@/server/ops-snapshot-types";
import {
  buildOpsSnapshot,
  emptyCrmPressure,
  emptyInboxPressure,
} from "@/server/ops-snapshot-build";

export type { NavInboxAttention, OpsSnapshot } from "@/server/ops-snapshot-types";
export { pickNavInboxAttention } from "@/server/ops-snapshot-nav";

export async function getOpsSnapshot(tenantId: string, actorUserId: string): Promise<OpsSnapshot> {
  const inboxReady = await probeInboxTables();

  const [wa, crm] = await Promise.all([
    inboxReady
      ? countInboxOpsPressure(tenantId, actorUserId).catch(() => emptyInboxPressure)
      : Promise.resolve(emptyInboxPressure),
    countOpenFollowupOps(actorUserId).catch(() => emptyCrmPressure),
  ]);

  return buildOpsSnapshot(inboxReady, wa, crm);
}
