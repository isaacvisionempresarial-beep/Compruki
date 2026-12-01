import type { BoardFilter } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export type FilterCustomersBoardTasksArgs = {
  openTasks: FollowupTask[];
  boardFilter: BoardFilter;
  actorUserId: string;
  today: string;
  panelQuery: string;
  panelDigits: string;
};