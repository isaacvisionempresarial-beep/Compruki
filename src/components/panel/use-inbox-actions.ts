"use client";

import { useInboxActionsCore } from "@/components/panel/use-inbox-actions-core";
import { useInboxActionsCrm } from "@/components/panel/use-inbox-actions-crm";

/** Todos los useActionState del Inbox en un solo sitio. */
export function useInboxActions() {
  const core = useInboxActionsCore();
  const crm = useInboxActionsCrm();
  return { ...core, ...crm };
}
