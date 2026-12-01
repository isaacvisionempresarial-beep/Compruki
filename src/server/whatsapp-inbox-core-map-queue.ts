import type { InboxConversation } from "@/server/whatsapp-inbox-core-types";

export function inboxBotQueue(row: Record<string, unknown>): InboxConversation["botQueue"] {
  const botMode = String(row.bot_mode ?? "auto");
  const human = Boolean(row.human_took_over_at) || botMode === "human";
  if (human || row.status === "closed") return null;
  if (row.bot_escalated_at || botMode === "paused") return "escalated";
  return row.bot_handoff_started_at ? "handoff" : null;
}
