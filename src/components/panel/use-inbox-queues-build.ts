"use client";

import { useInboxQueuesBuildNav } from "@/components/panel/use-inbox-queues-build-nav";
import { useInboxQueuesBuildPressure } from "@/components/panel/use-inbox-queues-build-pressure";
import type { UseInboxQueuesBuildInput } from "@/components/panel/use-inbox-queues-build-types";

export type { UseInboxQueuesBuildInput } from "@/components/panel/use-inbox-queues-build-types";

/** Colas derivadas del Inbox (presión, CRM y navegación). */
export function useInboxQueuesBuild(input: UseInboxQueuesBuildInput) {
  const pressure = useInboxQueuesBuildPressure(input);
  const { conversations, crmById, actorUserId, filter, activeId } = input;
  const nav = useInboxQueuesBuildNav({ conversations, crmById, actorUserId, filter, activeId, awaitingQueue: pressure.awaitingQueue, urgentQueue: pressure.urgentQueue, templateQueue: pressure.templateQueue });
  return { ...pressure, ...nav };
}
