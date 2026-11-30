"use client";

import { useEffect, useMemo, useState } from "react";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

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