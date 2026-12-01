"use client";

import { useMemo } from "react";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export function useInboxTemplateStateDerived({
  templates,
  templateKey,
  templateVarValues,
}: {
  templates: InboxTemplateOption[];
  templateKey: string;
  templateVarValues: Record<string, string>;
}) {
  const selectedTemplate = useMemo(() => {
    if (!templateKey) return null;
    const [name, language] = templateKey.split("::");
    return templates.find((item) => item.name === name && item.language === language) ?? null;
  }, [templateKey, templates]);

  const templatePositions = useMemo(() => {
    const body = selectedTemplate?.body || "";
    return [
      ...new Set([...body.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]))),
    ].sort((a, b) => a - b);
  }, [selectedTemplate]);

  const templateValuesJoined = useMemo(() => {
    if (!templatePositions.length) return "";
    return templatePositions
      .map((position) => templateVarValues[String(position)]?.trim() || "")
      .join("|");
  }, [templatePositions, templateVarValues]);

  return { selectedTemplate, templatePositions, templateValuesJoined };
}
