import type { PendingApprovalsDraftFormActionsToolsProps } from "@/components/panel/pending-approvals-draft-form-actions-tools-props";

export function PendingApprovalsDraftFormActionsMessages({
  state,
}: Pick<PendingApprovalsDraftFormActionsToolsProps, "state">) {
  return (
    <>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}
