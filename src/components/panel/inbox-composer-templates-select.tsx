"use client";

import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";
import type { Dispatch, SetStateAction } from "react";

export function InboxComposerTemplatesSelect({
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templateValuesJoined,
  sending,
}: {
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templateValuesJoined: string;
  sending: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {templates.length > 0 ? (
        <>
          <select
            aria-label="Plantilla aprobada"
            value={templateKey}
            onChange={(event) => setTemplateKey(event.target.value)}
            className={cx(ctrl, "min-w-[12rem] flex-1")}
          >
            {templates.map((item) => (
              <option
                key={`${item.name}-${item.language}`}
                value={`${item.name}::${item.language}`}
              >
                {item.name} · {item.language}
                {item.category ? ` · ${item.category}` : ""}
              </option>
            ))}
          </select>
          <input type="hidden" name="templateName" value={selectedTemplate?.name || ""} />
          <input type="hidden" name="language" value={selectedTemplate?.language || "es"} />
        </>
      ) : (
        <>
          <input name="templateName" placeholder="Nombre" className={cx(ctrl, "w-[8rem]")} />
          <input name="language" defaultValue="es" className={cx(ctrl, "w-[4.5rem]")} />
        </>
      )}
      <input type="hidden" name="templateValues" value={templateValuesJoined} />
      <button type="submit" name="mode" value="template" disabled={sending} className={btn}>
        Enviar plantilla
      </button>
    </div>
  );
}
