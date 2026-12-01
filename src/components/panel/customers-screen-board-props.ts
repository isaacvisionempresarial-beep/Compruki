import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { FollowupTask } from "@/server/followups";

export type CustomersScreenBoardProps = {
  openTasks: FollowupTask[];
  filteredTasks: FollowupTask[];
  byStage: Record<FollowupStageId, FollowupTask[]>;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: (userId: string) => string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
};
