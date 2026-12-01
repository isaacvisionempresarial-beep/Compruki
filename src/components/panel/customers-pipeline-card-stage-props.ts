import type { ReactNode } from "react";
import type { FollowupTask } from "@/server/followups";

export type PipelineCardStageControlsProps = {
  task: FollowupTask;
  pipelineReady: boolean;
  boardFilterField: ReactNode;
};