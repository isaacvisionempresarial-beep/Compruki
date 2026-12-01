"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxComposerTemplatesSelectProps } from "@/components/panel/inbox-composer-templates-select-props";

export function InboxComposerTemplatesSelectList({
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
}: Pick<
  InboxComposerTemplatesSelectProps,
  "templates" | "templateKey" | "setTemplateKey" | "selectedTemplate"
>) {
  return (
    <>
      <select
        aria-label="Plantilla aprobada"
        value={templateKey}
        onChange={(event) => setTemplateKey(event.target.value)}
        className={cx(ctrl, "min-w-[12rem] flex-1")}
      >
        {templates.map((item) => (
          <option key={`${item.name}-${item.language}`} value={`${item.name}::${item.language}`}>
            {item.name} · {item.language}
            {item.category ? ` · ${item.category}` : ""}
          </option>
        ))}
      </select>
      <input type="hidden" name="templateName" value={selectedTemplate?.name || ""} />
      <input type="hidden" name="language" value={selectedTemplate?.language || "es"} />
    </>
  );
}
