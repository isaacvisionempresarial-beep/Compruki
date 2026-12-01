"use client";

import { useInboxOpenCompose } from "@/components/panel/use-inbox-open-compose";
import type { UseInboxOpenProps } from "@/components/panel/use-inbox-open-props";

/** Apertura de chats, colas CRM/presión y sync de filtro en la URL. */
export function useInboxOpen(props: UseInboxOpenProps) {
  return useInboxOpenCompose(props);
}