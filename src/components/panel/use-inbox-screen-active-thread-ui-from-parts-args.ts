import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";

export type BuildInboxScreenActiveThreadUiFromPartsArgs = {
  input: UseInboxScreenActiveThreadInput;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
};
