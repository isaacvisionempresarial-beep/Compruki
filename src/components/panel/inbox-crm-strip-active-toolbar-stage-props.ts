import type { MutableRefObject } from "react";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-props";

export type InboxCrmStripActiveToolbarStageProps = {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  crmStageAction: InboxComposerActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
};