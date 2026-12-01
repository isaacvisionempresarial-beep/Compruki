"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { Dispatch, SetStateAction } from "react";

export function InboxComposerTemplatesVars({
  templatePositions,
  templateVarValues,
  setTemplateVarValues,
}: {
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  if (templatePositions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1">
      {templatePositions.map((position) => (
        <label key={position} className="grid gap-0.5">
          <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
            {`{{${position}}}`}
          </span>
          <input
            value={templateVarValues[String(position)] || ""}
            onChange={(event) =>
              setTemplateVarValues((prev) => ({
                ...prev,
                [String(position)]: event.target.value,
              }))
            }
            placeholder={position === 1 ? "Nombre" : `Valor ${position}`}
            className={cx(ctrl, "w-[8.5rem]")}
            required
          />
        </label>
      ))}
    </div>
  );
}
