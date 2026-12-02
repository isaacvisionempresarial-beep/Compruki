import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export type WhatsAppSendTestPanelProps = {
  connection: WhatsAppConnectionState; templates: WhatsAppTemplateRow[]; sendAction: (payload: FormData) => void;
  sending: boolean; feedbackError: string | null; feedbackOk: string | null;
};
