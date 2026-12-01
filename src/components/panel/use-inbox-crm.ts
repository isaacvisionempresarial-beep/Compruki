"use client";

import { createInboxCrmQueueAdvance } from "@/components/panel/inbox-crm-queue-advance";
import { createInboxCrmMutations } from "@/components/panel/use-inbox-crm-mutations";
import type { UseInboxCrmProps } from "@/components/panel/use-inbox-crm-props";

/** Acciones CRM del hilo activo + avance de cola tras resolver/posponer. */
export function useInboxCrm(props: UseInboxCrmProps) {
  const {
    filter,
    actorUserId,
    crmQueueAdvanceRef,
    setCrmFocusId,
    setQueueNotice,
    openCrmQueue,
  } = props;
  const mutations = createInboxCrmMutations(props);

  crmQueueAdvanceRef.current = createInboxCrmQueueAdvance({
    filter,
    actorUserId,
    setCrmFocusId: (id) => setCrmFocusId(id),
    setQueueNotice,
    openCrmQueue,
  });

  return mutations;
}
