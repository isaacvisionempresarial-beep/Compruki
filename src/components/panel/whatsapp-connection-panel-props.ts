import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export type WhatsAppConnectionPanelProps = {
  connection: WhatsAppConnectionState;
  verifyAction: (payload: FormData) => void;
  verifying: boolean;
};