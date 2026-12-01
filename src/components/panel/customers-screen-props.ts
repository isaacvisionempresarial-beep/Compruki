import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { CrmContact } from "@/lib/crm-contacts";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import type { RegisteredStoreAccount } from "@/server/customer-auth";
import type { FollowupTask } from "@/server/followups";

export type CustomersScreenProps = {
  accounts?: RegisteredStoreAccount[];
  contacts: CrmContact[];
  openTasks: FollowupTask[];
  assignees?: CrmAssignee[];
  actorUserId?: string;
  initialBoardFilter?: BoardFilter;
  tableReady: boolean;
  pipelineReady?: boolean;
  crmProReady?: boolean;
  priority?: AgentPriority | null;
  ag07Enabled?: boolean;
  flash?: string | null;
  error?: string | null;
  policyError?: string | null;
  /** Quién tiene whatsapp_manage; sin eso el Inbox redirige y frustra. */
  canOpenInbox?: boolean;
  /** Conteos exactos del tablero (DB); el listado local puede ser un subset del tope 400. */
  boardBadges?: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  } | null;
};
