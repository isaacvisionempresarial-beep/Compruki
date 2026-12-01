"use client";

import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import { InboxComposerTemplatesSelectList } from "@/components/panel/inbox-composer-templates-select-list";
import type { InboxComposerTemplatesSelectProps } from "@/components/panel/inbox-composer-templates-select-props";

export function InboxComposerTemplatesSelect({
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templateValuesJoined,
  sending,
}: InboxComposerTemplatesSelectProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {templates.length > 0 ? (
        <InboxComposerTemplatesSelectList
          templates={templates}
          templateKey={templateKey}
          setTemplateKey={setTemplateKey}
          selectedTemplate={selectedTemplate}
        />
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
