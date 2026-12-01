import type { ResolveApprovalState } from "@/server/approval-actions";

export type PendingApprovalsDraftFormActionsToolsProps = {
  pending: boolean;
  approveDisabled: boolean;
  canApproveCatalog: boolean;
  state: ResolveApprovalState;
};