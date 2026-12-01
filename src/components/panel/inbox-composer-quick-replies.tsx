"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxComposerQuickRepliesActions } from "@/components/panel/inbox-composer-quick-replies-actions";
import { InboxComposerQuickRepliesPicks } from "@/components/panel/inbox-composer-quick-replies-picks";

type ActionFn = (payload: FormData) => void;

export function InboxComposerQuickReplies({
  active,
  drafting,
  draftAction,
  maybeSignalTyping,
  shownOrders,
  setDraft,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: {
  active: InboxConversation;
  drafting: boolean;
  draftAction: ActionFn;
  maybeSignalTyping: () => void;
  shownOrders: PhoneOrderChip[];
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      <InboxComposerQuickRepliesActions
        active={active}
        drafting={drafting}
        draftAction={draftAction}
        maybeSignalTyping={maybeSignalTyping}
        shownOrders={shownOrders}
        setDraft={setDraft}
      />
      <InboxComposerQuickRepliesPicks
        active={active}
        maybeSignalTyping={maybeSignalTyping}
        setDraft={setDraft}
        quickCategory={quickCategory}
        setQuickCategory={setQuickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
      />
    </div>
  );
}