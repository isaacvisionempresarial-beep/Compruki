"use client";

import { createInboxCrmQueueAdvance } from "@/components/panel/inbox-crm-queue-advance";
import { createInboxCrmMutations } from "@/components/panel/use-inbox-crm-mutations";
import type { UseInboxCrmProps } from "@/components/panel/use-inbox-crm-props";

/** Acciones CRM del hilo activo + avance de cola tras resolver/posponer. */
export function useInboxCrm({
  activeId,
  active,
  activeFollowup,
  messages,
  filter,
  actorUserId,
  following,
  savingCrmMeta,
  movingCrmStage,
  followAction,
  crmMetaAction,
  crmStageAction,
  crmTriageAdvanceIntentRef,
  crmQueueAdvanceRef,
  setCrmFocusId,
  setQueueNotice,
  openCrmQueue,
}: UseInboxCrmProps) {
  const mutations = createInboxCrmMutations({
    activeId,
    active,
    activeFollowup,
    messages,
    following,
    savingCrmMeta,
    movingCrmStage,
    followAction,
    crmMetaAction,
    crmStageAction,
    crmTriageAdvanceIntentRef,
  });

  crmQueueAdvanceRef.current = createInboxCrmQueueAdvance({
    filter,
    actorUserId,
    setCrmFocusId: (id) => setCrmFocusId(id),
    setQueueNotice,
    openCrmQueue,
  });

  return mutations;
}
