import type { Dispatch, SetStateAction } from "react";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type InboxComposerTemplatesSelectProps = {
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templateValuesJoined: string;
  sending: boolean; };