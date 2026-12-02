import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenSessionBundleInput = { actions: InboxScreenSessionActions; initialConversations: InboxConversation[]; initialActiveId: string | null; initialMessages: InboxMessage[]; initialActiveOrders?: PhoneOrderChip[]; initialActiveOrderExtra?: number; initialActiveFollowup?: PhoneFollowupChip | null; initialActiveFollowups?: PhoneFollowupChip[]; initialCrmById?: Record<string, PhoneFollowupChip>; activeStampRef: MutableRefObject<string>; prevActiveForStampRef: MutableRefObject<string | null>; setMobilePane: Dispatch<SetStateAction<"list" | "thread">>; };
