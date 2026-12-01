"use client";

import { InboxComposerTemplatesSelect } from "@/components/panel/inbox-composer-templates-select";
import type { InboxComposerTemplatesProps } from "@/components/panel/inbox-composer-templates-types";
import { InboxComposerTemplatesVars } from "@/components/panel/inbox-composer-templates-vars";

export type { InboxComposerTemplatesProps } from "@/components/panel/inbox-composer-templates-types";

export function InboxComposerTemplates({
  withinCustomerWindow,
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templatePositions,
  templateVarValues,
  setTemplateVarValues,
  templateValuesJoined,
  sending,
}: InboxComposerTemplatesProps) {
  return (
    <details className="text-xs text-muted" open={!withinCustomerWindow}>
      <summary className="cursor-pointer font-semibold hover:text-ink">
        Plantilla Meta{templates.length ? ` (${templates.length})` : ""}
        {!withinCustomerWindow ? " · requerida" : ""}
      </summary>
      <div className="mt-1.5 flex flex-col gap-1.5">
        <InboxComposerTemplatesSelect
          templates={templates}
          templateKey={templateKey}
          setTemplateKey={setTemplateKey}
          selectedTemplate={selectedTemplate}
          templateValuesJoined={templateValuesJoined}
          sending={sending}
        />
        {selectedTemplate?.body ? (
          <p className="text-[11px] leading-4 text-muted">{selectedTemplate.body}</p>
        ) : null}
        <InboxComposerTemplatesVars
          templatePositions={templatePositions}
          templateVarValues={templateVarValues}
          setTemplateVarValues={setTemplateVarValues}
        />
      </div>
      <p className="mt-1 text-[11px] text-muted">
        {templates.length === 0
          ? "Sin plantillas aprobadas. Créalas en Conexión → Plantillas."
          : "Las plantillas en español aparecen primero. Si Meta aún revisa saludo_compruki, usa hello_world."}
      </p>
    </details>
  );
}
