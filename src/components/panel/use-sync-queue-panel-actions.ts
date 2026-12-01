"use client";

import { useActionState } from "react";
import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { enqueueDropiSend, recordOperationalNotice } from "@/server/dropi-connection";

const queueInitial: DropiEnqueueState = { error: null, message: null };

export function useSyncQueuePanelActions() {
  const [queueState, queueAction, queuePending] = useActionState(enqueueDropiSend, queueInitial);
  const [noticeState, noticeAction, noticePending] = useActionState(recordOperationalNotice, queueInitial);
  return { queueState, queueAction, queuePending, noticeState, noticeAction, noticePending };
}
