"use client";

import { useMemo } from "react";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import {
  computeTemplateStats,
  draftBodyPositions,
  pickSaludoTemplate,
  sortWhatsAppTemplates,
} from "@/components/panel/whatsapp-templates-derived";

export function useWhatsAppTemplatesPanelDerived(templates: WhatsAppTemplateRow[], draftBody: string) {
  const draftPositions = useMemo(() => draftBodyPositions(draftBody), [draftBody]);
  const templateStats = useMemo(() => computeTemplateStats(templates), [templates]);
  const saludoTemplate = useMemo(() => pickSaludoTemplate(templates), [templates]);
  const sortedTemplates = useMemo(() => sortWhatsAppTemplates(templates), [templates]);
  return { draftPositions, templateStats, saludoTemplate, sortedTemplates };
}
