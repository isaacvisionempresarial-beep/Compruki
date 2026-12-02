"use client";

import type { PendingApproval } from "@/server/agent-central";
import { PendingApprovalsDraftComparisonNote } from "@/components/panel/pending-approvals-draft-form-comparison-note";
import { PendingApprovalsDraftComparisonRow } from "@/components/panel/pending-approvals-draft-form-comparison-row";

export function PendingApprovalsDraftComparisonBody({ preview, canApproveCatalog, diffs }: { preview: NonNullable<PendingApproval["preview"]>; canApproveCatalog: boolean; diffs: Array<{ field: string; before: string; after: string; changed: boolean }> }) {
  return (
    <div className="mt-2 space-y-3">
      {preview.catalogError ? <p role="alert" className="font-medium text-danger">{preview.catalogError}</p>
        : diffs.map((diff) => <PendingApprovalsDraftComparisonRow key={diff.field} diff={diff} canApproveCatalog={canApproveCatalog} />)}
      <PendingApprovalsDraftComparisonNote canApproveCatalog={canApproveCatalog} />
    </div>
  );
}
