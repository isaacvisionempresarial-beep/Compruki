import type { WhatsAppActionState, WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export type WhatsAppTemplatesPanelProps = {
  connection: WhatsAppConnectionState;
  templates: WhatsAppTemplateRow[];
  tplAction: (payload: FormData) => void;
  tplBusy: boolean;
  tplState: WhatsAppActionState;
  listAction: (payload: FormData) => void;
  listing: boolean;
  listState: WhatsAppActionState;
};