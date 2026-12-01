import type { WhatsAppActionState } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export type WhatsAppTemplatesCreateFormProps = {
  connection: WhatsAppConnectionState;
  tplAction: (payload: FormData) => void;
  tplBusy: boolean;
  tplState: WhatsAppActionState;
  listState: WhatsAppActionState;
  draftBody: string;
  setDraftBody: (value: string) => void;
  draftPositions: number[];
};