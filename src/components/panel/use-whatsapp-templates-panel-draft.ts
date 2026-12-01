"use client";

import { useState } from "react";
import { useWhatsAppTemplatesPanelDerived } from "@/components/panel/whatsapp-templates-panel-derived";
import type { WhatsAppTemplatesPanelProps } from "@/components/panel/whatsapp-templates-panel-props";

export function useWhatsAppTemplatesPanelDraft(templates: WhatsAppTemplatesPanelProps["templates"]) {
  const [draftBody, setDraftBody] = useState("Hola {{1}}, te escribimos desde Compruki. ¿En qué te ayudamos?");
  return { draftBody, setDraftBody, ...useWhatsAppTemplatesPanelDerived(templates, draftBody) };
}
