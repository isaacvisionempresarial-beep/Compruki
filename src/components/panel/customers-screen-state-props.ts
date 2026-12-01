import type { CrmContact } from "@/lib/crm-contacts";
import type { BoardFilter } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export type UseCustomersScreenStateProps = {
  openTasks: FollowupTask[];
  contacts: CrmContact[];
  actorUserId: string;
  initialBoardFilter: BoardFilter;
  boardBadges: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  } | null;
};
