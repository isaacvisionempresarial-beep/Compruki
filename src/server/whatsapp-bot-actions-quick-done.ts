import { revalidatePath } from "next/cache";
import type { BotPanelState } from "@/server/whatsapp-bot-actions-shared";

export const quickReplyDenied: BotPanelState = { error: "Sin permiso WhatsApp.", ok: null };

export function finishQuickReply(error: string | null | undefined, ok: string, paths = ["/panel/whatsapp", "/panel/inbox"]): BotPanelState {
  if (error) return { error, ok: null };
  for (const path of paths) revalidatePath(path);
  return { error: null, ok };
}
