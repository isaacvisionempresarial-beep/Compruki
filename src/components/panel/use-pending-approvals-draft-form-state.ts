"use client";

import { useActionState, useState } from "react";
import type { PendingApproval } from "@/server/agent-central";
import { resolvePendingApprovalAction, type ResolveApprovalState } from "@/server/approval-actions";
import { liveDiffs } from "@/components/panel/pending-approvals-draft-form-helpers";

const initial: ResolveApprovalState = { error: null, message: null };

export function usePendingApprovalsDraftFormState(preview: NonNullable<PendingApproval["preview"]>) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, initial);
  const [title, setTitle] = useState(preview.title === "(sin título)" ? "" : preview.title); const [body, setBody] = useState(preview.body === "(sin cuerpo)" ? "" : preview.body);
  const [cta, setCta] = useState(preview.cta); const diffs = liveDiffs(preview, title, body, cta);
  return { state, action, pending, title, setTitle, body, setBody, cta, setCta, diffs };
}
