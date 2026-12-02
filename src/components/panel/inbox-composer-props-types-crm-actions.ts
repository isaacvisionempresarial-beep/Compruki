import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-action-fn";
import { type FollowupStageId } from "@/lib/crm-pipeline";

export type InboxComposerPropsCrmActions = {
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  resolvingFollow: boolean;
  resolveFollowAction: InboxComposerActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
};
