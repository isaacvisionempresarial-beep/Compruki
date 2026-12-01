"use client";

import type { PendingApproval } from "@/server/agent-central";
import { PendingApprovalsDraftFormActions } from "@/components/panel/pending-approvals-draft-form-actions";
import { PendingApprovalsDraftComparison } from "@/components/panel/pending-approvals-draft-form-comparison";
import { PendingApprovalsDraftFormFields } from "@/components/panel/pending-approvals-draft-form-fields";
import { usePendingApprovalsDraftFormState } from "@/components/panel/use-pending-approvals-draft-form-state";

export function PendingApprovalsDraftForm({ id, preview, approveDisabled, canApproveCatalog }: { id: string; preview: NonNullable<PendingApproval["preview"]>; approveDisabled: boolean; canApproveCatalog: boolean; }) {
  const { state, action, pending, title, setTitle, body, setBody, cta, setCta, diffs } = usePendingApprovalsDraftFormState(preview);

  return (
    <form action={action} className="mt-2 grid gap-2">
      <PendingApprovalsDraftComparison preview={preview} canApproveCatalog={canApproveCatalog} diffs={diffs} />
      <input type="hidden" name="kind" value="borrador" /><input type="hidden" name="id" value={id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Edición</p>
      <PendingApprovalsDraftFormFields title={title} setTitle={setTitle} body={body} setBody={setBody} cta={cta} setCta={setCta} canApproveCatalog={canApproveCatalog} />
      <PendingApprovalsDraftFormActions pending={pending} approveDisabled={approveDisabled} canApproveCatalog={canApproveCatalog} state={state} />
    </form>
  );
}
