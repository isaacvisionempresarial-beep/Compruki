import type { UseInboxScreenActiveThreadUiCrm } from "@/components/panel/use-inbox-screen-active-thread-ui-types-crm";
import type { UseInboxScreenActiveThreadUiEphemeral } from "@/components/panel/use-inbox-screen-active-thread-ui-types-ephemeral";
import type { UseInboxScreenActiveThreadUiStates } from "@/components/panel/use-inbox-screen-active-thread-ui-types-states";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";

export type UseInboxScreenActiveThreadUiInput = UseInboxScreenActiveThreadUiStates & UseInboxScreenActiveThreadUiEphemeral & UseInboxScreenActiveThreadUiCrm & {
  bootError: string | null; activeId: string | null; active: InboxConversation | null; activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[]; nowTick: number;
  nextReply: InboxConversation | null | undefined; prevReply: InboxConversation | null | undefined;
  openNextReply: () => void; openPrevReply: () => void;
};
