import { revalidatePath } from "next/cache";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import { updateConversationPipeline } from "@/server/whatsapp-inbox";

export async function updateInboxPipeline(tenantId: string, conversationId: string, stage: FollowupStageId, statusRaw: string) {
  const status = statusRaw === "closed" || statusRaw === "pending" || statusRaw === "open" ? statusRaw : undefined;
  const pipeline = await updateConversationPipeline(tenantId, conversationId, stage, status);
  revalidatePath("/panel/inbox"); revalidatePath("/panel/clientes");
  return pipeline;
}
