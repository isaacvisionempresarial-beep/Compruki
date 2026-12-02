import { revalidatePath } from "next/cache";
import { assignConversation } from "@/server/whatsapp-inbox";
import { pack, type InboxActionState } from "@/server/whatsapp-inbox-pack";
import { readPressureFilter } from "@/server/whatsapp-inbox-conversation-actions-shared";
export async function runTakeOverInboxBot(access: { tenantId: string; user: { id: string } }, conversationId: string, formData: FormData): Promise<InboxActionState> {
  try {
    await (await import("@/server/whatsapp-bot")).markHumanTookOverWhatsApp(access.tenantId, conversationId);
    if (!String(formData.get("skipAssign") || "")) await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined); revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversationId, { pressureFilter: readPressureFilter(String(formData.get("filter") || "")), actorUserId: access.user.id });
    return { error: null, ok: "Bot pausado. Este chat es tuyo; el bot ya no responde aquí.", ...data };
  } catch (error) {
    return { error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo tomar el chat.", ok: null, ...(await pack(access.tenantId, conversationId)) };
  }
}
