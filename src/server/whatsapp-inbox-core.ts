export { mediaIdFromDetail } from "@/lib/whatsapp-media";
export type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core-types";
export {
  CUSTOMER_WINDOW_MS,
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
} from "@/server/whatsapp-inbox-core-types";
export { mapInboxMessage, mapConversation } from "@/server/whatsapp-inbox-core-map";
export { probeInboxTables } from "@/server/whatsapp-inbox-core-probe";
