import { INBOX_QUICK_REPLIES, type InboxQuickReply } from "@/lib/inbox-quick-replies";

export type TenantQuickReplyAll = InboxQuickReply & { enabled: boolean; sortOrder: number };

export function defaultQuickRepliesAll(): TenantQuickReplyAll[] {
  return INBOX_QUICK_REPLIES.map((row, i) => ({
    ...row,
    enabled: true,
    sortOrder: (i + 1) * 10,
  }));
}
