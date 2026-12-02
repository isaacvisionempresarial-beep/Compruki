"use client";

import { useInboxScreenActiveCrmActions } from "@/components/panel/use-inbox-screen-active-crm-actions";
import { useInboxScreenActiveTemplates } from "@/components/panel/use-inbox-screen-active-templates";
import type { UseInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-props";

export type { UseInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-props";

export function useInboxScreenActiveTemplatesCrm(input: UseInboxScreenActiveTemplatesCrmInput) {
  const templates = useInboxScreenActiveTemplates({ templates: input.templates, activeContactName: input.active?.contactName });

  const crmActions = useInboxScreenActiveCrmActions(input);

  return { ...templates, ...crmActions };
}
