"use client";

import { useActionState, useState } from "react";
import type { PendingApproval } from "@/server/agent-central";
import { resolvePendingApprovalAction, type ResolveApprovalState } from "@/server/approval-actions";
import { PendingApprovalsDraftFormActions } from "@/components/panel/pending-approvals-draft-form-actions";
import { PendingApprovalsDraftComparison } from "@/components/panel/pending-approvals-draft-form-comparison";
import { PendingApprovalsDraftFormFields } from "@/components/panel/pending-approvals-draft-form-fields";
import { liveDiffs } from "@/components/panel/pending-approvals-draft-form-helpers";

const initial: ResolveApprovalState = { error: null, message: null };

export function PendingApprovalsDraftForm({
  id,
  preview,
  approveDisabled,
  canApproveCatalog,
}: {
  id: string;
  preview: NonNullable<PendingApproval["preview"]>;
  approveDisabled: boolean;
  canApproveCatalog: boolean;
}) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, initial);
  const [title, setTitle] = useState(preview.title === "(sin título)" ? "" : preview.title);
  const [body, setBody] = useState(preview.body === "(sin cuerpo)" ? "" : preview.body);
  const [cta, setCta] = useState(preview.cta);
  const diffs = liveDiffs(preview, title, body, cta);

  return (
    <form action={action} className="mt-2 grid gap-2">
      <PendingApprovalsDraftComparison preview={preview} canApproveCatalog={canApproveCatalog} diffs={diffs} />
      <input type="hidden" name="kind" value="borrador" />
      <input type="hidden" name="id" value={id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Edición</p>
      <PendingApprovalsDraftFormFields
        title={title}
        setTitle={setTitle}
        body={body}
        setBody={setBody}
        cta={cta}
        setCta={setCta}
        canApproveCatalog={canApproveCatalog}
      />
      <PendingApprovalsDraftFormActions
        pending={pending}
        approveDisabled={approveDisabled}
        canApproveCatalog={canApproveCatalog}
        state={state}
      />
    </form>
  );
}