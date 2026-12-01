"use client";

import { useInboxTemplateState } from "@/components/panel/use-inbox-template-state";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type UseInboxScreenActiveTemplatesInput = {
  templates?: InboxTemplateOption[];
  activeContactName?: string | null;
};

export function useInboxScreenActiveTemplates({
  templates = [],
  activeContactName,
}: UseInboxScreenActiveTemplatesInput) {
  return useInboxTemplateState({
    templates,
    activeContactName: activeContactName ?? undefined,
  });
}