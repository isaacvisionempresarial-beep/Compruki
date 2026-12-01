"use client";

import { inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { nextReplyLabel, nextReplyTitle } from "@/components/panel/inbox-composer-send-success-next-copy";

export function InboxComposerSendSuccessNext({ active, nextReply, filter, navIsCrm, openNextReply }: { active: InboxConversation; nextReply: InboxConversation | null; filter: InboxFilterId; navIsCrm: boolean; openNextReply: () => void; }) {
  if (!nextReply || nextReply.id === active.id) return null;
  return (<button type="button" className={btnDark} title={nextReplyTitle(filter, navIsCrm)} onClick={openNextReply}> {nextReplyLabel(filter, navIsCrm)} </button>);
}
