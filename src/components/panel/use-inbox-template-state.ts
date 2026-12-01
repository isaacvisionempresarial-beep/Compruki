"use client";

import { useEffect, useState } from "react";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";
import { useInboxTemplateStateDerived } from "@/components/panel/use-inbox-template-state-derived";

/** Plantilla Meta seleccionada, variables {{n}} y valores del composer. */
export function useInboxTemplateState({
  templates,
  activeContactName,
}: {
  templates: InboxTemplateOption[];
  activeContactName: string | undefined;
}) {
  const defaultTemplateKey = templates[0] ? `${templates[0].name}::${templates[0].language}` : "";
  const [templateKey, setTemplateKey] = useState(defaultTemplateKey);
  const [templateVarValues, setTemplateVarValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!defaultTemplateKey) return;
    setTemplateKey((current) => current || defaultTemplateKey);
  }, [defaultTemplateKey]);

  const { selectedTemplate, templatePositions, templateValuesJoined } = useInboxTemplateStateDerived({
    templates,
    templateKey,
    templateVarValues,
  });

  useEffect(() => {
    const firstName =
      (activeContactName || "").trim().split(/\s+/).filter(Boolean)[0] || "";
    setTemplateVarValues((prev) => {
      const next: Record<string, string> = {};
      for (const position of templatePositions) {
        const key = String(position);
        if (prev[key]?.trim()) next[key] = prev[key];
        else if (position === 1 && firstName && !/^\d+$/.test(firstName)) next[key] = firstName;
        else next[key] = "";
      }
      return next;
    });
  }, [templateKey, selectedTemplate?.body, activeContactName, templatePositions]);

  return {
    templateKey,
    setTemplateKey,
    templateVarValues,
    setTemplateVarValues,
    selectedTemplate,
    templatePositions,
    templateValuesJoined,
  };
}
