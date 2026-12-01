"use client";

import { InboxComposerTemplates } from "@/components/panel/inbox-composer-templates";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export function InboxComposerFormBodyTemplates(props: InboxComposerFormProps) {
  return (
    <InboxComposerTemplates
      withinCustomerWindow={props.withinCustomerWindow}
      templates={props.templates}
      templateKey={props.templateKey}
      setTemplateKey={props.setTemplateKey}
      selectedTemplate={props.selectedTemplate}
      templatePositions={props.templatePositions}
      templateVarValues={props.templateVarValues}
      setTemplateVarValues={props.setTemplateVarValues}
      templateValuesJoined={props.templateValuesJoined}
      sending={props.sending}
    />
  );
}