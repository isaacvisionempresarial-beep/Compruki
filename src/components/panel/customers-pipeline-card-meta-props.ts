import type { ReactNode } from "react";
import type { CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export type PipelineCardMetaFormProps = {
  task: FollowupTask;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  boardFilterField: ReactNode;
};