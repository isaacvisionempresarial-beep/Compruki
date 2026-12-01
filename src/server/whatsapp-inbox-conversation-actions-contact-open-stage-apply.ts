import { revalidatePath } from "next/cache";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import { updateConversationPipeline } from "@/server/whatsapp-inbox";

export async function updateInboxPipeline(
  tenantId: string,
  conversationId: string,
  stage: FollowupStageId,
  statusRaw: string,
) {
  const pipeline = await updateConversationPipeline(
    tenantId,
    conversationId,
    stage,
    statusRaw === "closed" || statusRaw === "pending" || statusRaw === "open" ? statusRaw : undefined,
  );
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  return pipeline;
}
