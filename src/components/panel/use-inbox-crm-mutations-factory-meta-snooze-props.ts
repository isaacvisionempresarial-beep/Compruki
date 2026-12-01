import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export type CreateInboxCrmSnoozeAdvanceHelpersInput = Pick<
  CreateInboxCrmMutationsInput,
  | "active"
  | "activeFollowup"
  | "savingCrmMeta"
  | "movingCrmStage"
  | "crmMetaAction"
  | "crmStageAction"
  | "crmTriageAdvanceIntentRef"
>;