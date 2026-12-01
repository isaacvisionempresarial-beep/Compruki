import { inboxConversationPhoneVariants } from "@/server/whatsapp-inbox-read-conversations-list-phones";
import {
  queryInboxConversationList,
  queryInboxConversationOne,
  queryInboxConversationsByPhones,
} from "@/server/whatsapp-inbox-read-conversations-query";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

export async function listInboxConversations(tenantId: string, limit = 80): Promise<InboxConversation[]> {
  return queryInboxConversationList(tenantId, limit);
}

/** Chats por celular (10 dígitos o 57…); sirve para anclar CRM frío fuera del top reciente. */
export async function listInboxConversationsByPhones(
  tenantId: string,
  phones: string[],
): Promise<InboxConversation[]> {
  const list = inboxConversationPhoneVariants(phones);
  if (list.length === 0) return [];
  return queryInboxConversationsByPhones(tenantId, list);
}

export async function getInboxConversation(tenantId: string, conversationId: string): Promise<InboxConversation | null> {
  return queryInboxConversationOne(tenantId, conversationId);
}