import type { RecentWaMessage, WhatsAppConnectionState } from "@/server/whatsapp/connection";
import type { WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client";

export type WhatsAppTemplateRow = WhatsAppTemplateInfo;

export type WhatsAppActionState = {
  error: string | null;
  ok: string | null;
  connection: WhatsAppConnectionState | null;
  templates: WhatsAppTemplateRow[];
  recent: RecentWaMessage[];
};

export function emptyWhatsAppActionState(): WhatsAppActionState {
  return { error: null, ok: null, connection: null, templates: [], recent: [] };
}