"use client";

import { type Dispatch, type SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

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
}: {
  withinCustomerWindow: boolean;
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  sending: boolean;
}) {
  return (
    <details className="text-xs text-muted" open={!withinCustomerWindow}>
      <summary className="cursor-pointer font-semibold hover:text-ink">
        Plantilla Meta{templates.length ? ` (${templates.length})` : ""}
        {!withinCustomerWindow ? " · requerida" : ""}
      </summary>
      <div className="mt-1.5 flex flex-col gap-1.5">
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
        {selectedTemplate?.body ? (
          <p className="text-[11px] leading-4 text-muted">{selectedTemplate.body}</p>
        ) : null}
        {templatePositions.length > 0 ? (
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
        ) : null}
      </div>
      <p className="mt-1 text-[11px] text-muted">
        {templates.length === 0
          ? "Sin plantillas aprobadas. Créalas en Conexión → Plantillas."
          : "Las plantillas en español aparecen primero. Si Meta aún revisa saludo_compruki, usa hello_world."}
      </p>
    </details>
  );
}