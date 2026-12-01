"use server";

import { pack, type InboxActionState } from "@/server/whatsapp-inbox-pack";
import { draftInboxReplyAfterPolicy } from "@/server/whatsapp-inbox-message-actions-draft-run-record";

type Access = {
  tenantId: string;
  user: { id: string };
  actorName: string;
};

export async function runDraftInboxReply(
  access: Access,
  conversationId: string,
): Promise<InboxActionState> {
  const { evaluateAgentPolicy } = await import("@/server/agent-policy");
  const { recordAgentRun } = await import("@/server/agent-runs");
  const policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-07",
      status: "cancelled",
      summary: `Inbox borrador · ${policy.reason}`,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    const data = await pack(access.tenantId, conversationId);
    return { ...data, error: policy.reason, ok: null, draft: null };
  }

  return draftInboxReplyAfterPolicy(access, conversationId);
}
