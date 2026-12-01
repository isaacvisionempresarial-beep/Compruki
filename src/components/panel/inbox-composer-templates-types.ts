import type { Dispatch, SetStateAction } from "react";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type InboxComposerTemplatesProps = {
  withinCustomerWindow: boolean;
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  sending: boolean;
};
