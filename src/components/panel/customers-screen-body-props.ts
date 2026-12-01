import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { CrmContact } from "@/lib/crm-contacts";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import type { RegisteredStoreAccount } from "@/server/customer-auth";
import type { FollowupTask } from "@/server/followups";

export type CustomersScreenBodyProps = {
  accounts: RegisteredStoreAccount[];
  openTasks: FollowupTask[];
  filteredTasks: FollowupTask[];
  visibleContacts: CrmContact[];
  contacts: CrmContact[];
  byStage: Record<FollowupStageId, FollowupTask[]>;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: (userId: string) => string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
  tableReady: boolean;
  priority: AgentPriority | null;
  ag07Enabled: boolean;
};
