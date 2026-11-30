"use client";

import { useMemo, useState } from "react";
import { cx } from "@/lib/cx";
import type { WhatsAppActionState, WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { area, btn, btnDark, card, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesPanel({
  connection,
  templates,
  tplAction,
  tplBusy,
  tplState,
  listAction,
  listing,
  listState,
}: {
  connection: WhatsAppConnectionState;
  templates: WhatsAppTemplateRow[];
  tplAction: (payload: FormData) => void;
  tplBusy: boolean;
  tplState: WhatsAppActionState;
  listAction: (payload: FormData) => void;
  listing: boolean;
  listState: WhatsAppActionState;
}) {
  const [draftBody, setDraftBody] = useState(
    "Hola {{1}}, te escribimos desde Compruki. ¿En qué te ayudamos?",
  );

  const draftPositions = useMemo(() => {
    return [
      ...new Set([...draftBody.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]))),
    ].sort((a, b) => a - b);
  }, [draftBody]);

  const templateStats = useMemo(() => {
    let approved = 0;
    let pending = 0;
    let rejected = 0;
    let approvedEs = 0;
    for (const item of templates) {
      const status = item.status.toUpperCase();
      if (status === "APPROVED") {
        approved += 1;
        if (/^es(_|$)/i.test(item.language || "")) approvedEs += 1;
      } else if (status === "PENDING" || status === "IN_APPEAL") pending += 1;
      else if (status === "REJECTED" || status === "DISABLED") rejected += 1;
    }
    return { approved, approvedEs, pending, rejected, total: templates.length };
  }, [templates]);

  const saludoTemplate = useMemo(() => {
    const matches = templates.filter((item) => /^saludo/i.test(item.name));
    if (!matches.length) return null;
    const rank = (item: (typeof matches)[number]) => {
      const status = item.status.toUpperCase();
      const lang = (item.language || "").toLowerCase();
      const statusScore =
        status === "APPROVED" ? 0 : status === "PENDING" || status === "IN_APPEAL" ? 1 : 2;
      const langScore = lang === "es" || lang.startsWith("es_") ? 0 : lang.startsWith("en") ? 2 : 1;
      return statusScore * 10 + langScore;
    };
    return [...matches].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))[0];
  }, [templates]);

  const sortedTemplates = useMemo(() => {
    const langScore = (language: string) => {
      const lang = (language || "").toLowerCase();
      if (lang === "es" || lang.startsWith("es_")) return 0;
      if (lang.startsWith("en")) return 2;
      return 1;
    };
    const statusScore = (status: string) => {
      const value = status.toUpperCase();
      if (value === "APPROVED") return 0;
      if (value === "PENDING" || value === "IN_APPEAL") return 1;
      return 2;
    };
    return [...templates].sort((a, b) => {
      const aSaludo = /^saludo/i.test(a.name) ? 0 : 1;
      const bSaludo = /^saludo/i.test(b.name) ? 0 : 1;
      if (aSaludo !== bSaludo) return aSaludo - bSaludo;
      const byLang = langScore(a.language) - langScore(b.language);
      if (byLang) return byLang;
      const byStatus = statusScore(a.status) - statusScore(b.status);
      if (byStatus) return byStatus;
      return a.name.localeCompare(b.name) || a.language.localeCompare(b.language);
    });
  }, [templates]);

  return (
    <section className={card} aria-labelledby="wa-plantillas">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={labelCap}>Plantillas</p>
          <h2 id="wa-plantillas" className="mt-0.5 text-sm font-semibold">
            Enviar a aprobación
          </h2>
          <p className="mt-0.5 text-[11px] leading-4 text-muted">
            Meta revisa y, si queda APPROVED, se usa en el Inbox.
            {templateStats.total > 0
              ? ` · ${templateStats.approved} OK${
                  templateStats.approvedEs ? ` (${templateStats.approvedEs} ES)` : " · sin ES"
                }${templateStats.pending ? ` · ${templateStats.pending} pend.` : ""}${
                  templateStats.rejected ? ` · ${templateStats.rejected} rech.` : ""
                }`
              : ""}
          </p>
        </div>
        <form action={listAction}>
          <button type="submit" disabled={listing || !connection.env.ready} className={btn}>
            {listing ? "…" : "Actualizar"}
          </button>
        </form>
      </div>

      {saludoTemplate ? (
        <p
          className={cx(
            "mt-2 rounded-[8px] px-2 py-1.5 text-[11px] leading-4",
            saludoTemplate.status.toUpperCase() === "APPROVED"
              ? "bg-success-tint text-success"
              : saludoTemplate.status.toUpperCase() === "REJECTED" ||
                  saludoTemplate.status.toUpperCase() === "DISABLED"
                ? "bg-danger-tint text-danger"
                : "bg-warning-tint text-warning",
          )}
        >
          Saludo · <span className="font-semibold">{saludoTemplate.name}</span> (
          {saludoTemplate.language}) ·{" "}
          <span className="font-semibold uppercase">{saludoTemplate.status}</span>
          {saludoTemplate.status.toUpperCase() === "APPROVED"
            ? " — lista para Inbox fuera de 24 h."
            : saludoTemplate.status.toUpperCase() === "PENDING" ||
                saludoTemplate.status.toUpperCase() === "IN_APPEAL"
              ? " — Meta la revisa."
              : saludoTemplate.rejectedReason
                ? ` — ${saludoTemplate.rejectedReason}`
                : " — envía otra en ES."}
        </p>
      ) : (
        <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
          Falta <span className="font-semibold">saludo_*</span>. Envía{" "}
          <span className="font-semibold">saludo_compruki</span> en ES abajo.
        </p>
      )}

      <form action={tplAction} className="mt-2 grid gap-1.5">
        <div className="grid gap-1.5 sm:grid-cols-3">
          <label className="grid gap-0.5">
            <span className={labelCap}>Nombre</span>
            <input
              name="name"
              required
              pattern="[a-z0-9_]{2,64}"
              defaultValue="saludo_compruki"
              placeholder="saludo_compruki"
              className={ctrl}
            />
          </label>
          <label className="grid gap-0.5">
            <span className={labelCap}>Categoría</span>
            <select name="category" defaultValue="UTILITY" className={ctrl}>
              <option value="UTILITY">UTILITY</option>
              <option value="MARKETING">MARKETING</option>
            </select>
          </label>
          <label className="grid gap-0.5">
            <span className={labelCap}>Idioma</span>
            <select name="language" defaultValue="es" className={ctrl}>
              <option value="es">es</option>
              <option value="es_CO">es_CO</option>
              <option value="en_US">en_US</option>
            </select>
          </label>
        </div>
        <label className="grid gap-0.5">
          <span className={labelCap}>Texto</span>
          <textarea
            name="body"
            required
            rows={2}
            value={draftBody}
            onChange={(event) => setDraftBody(event.target.value)}
            className={area}
          />
          <span className="text-[10px] text-muted">
            Variables {"{{1}}"}… no al inicio ni al final.
          </span>
        </label>
        {draftPositions.length > 0 ? (
          <div className="grid gap-1.5 sm:grid-cols-2">
            {draftPositions.map((position) => (
              <label key={position} className="grid gap-0.5">
                <span className={labelCap}>Ejemplo {`{{${position}}}`}</span>
                <input
                  name={`example_${position}`}
                  required
                  defaultValue={position === 1 ? "Leidy" : `Ejemplo ${position}`}
                  className={ctrl}
                />
              </label>
            ))}
          </div>
        ) : null}
        <button
          type="submit"
          disabled={tplBusy || !connection.env.ready || !connection.env.businessAccountId}
          className={btnDark}
        >
          {tplBusy ? "Enviando…" : "Enviar a aprobación"}
        </button>
        {tplState.error ? <p className="text-[11px] text-danger">{tplState.error}</p> : null}
        {tplState.ok ? <p className="text-[11px] text-success">{tplState.ok}</p> : null}
        {listState.ok ? <p className="text-[11px] text-success">{listState.ok}</p> : null}
      </form>

      {sortedTemplates.length === 0 ? (
        <p className="mt-2 text-[11px] text-muted">Sin plantillas (o falta WABA ID).</p>
      ) : (
        <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto">
          {sortedTemplates.map((item) => {
            const status = item.status.toUpperCase();
            const isEs = /^es(_|$)/i.test(item.language || "");
            const isSaludo = /^saludo/i.test(item.name);
            const statusClassName =
              status === "APPROVED"
                ? "text-success"
                : status === "REJECTED" || status === "DISABLED"
                  ? "text-danger"
                  : "text-warning";
            return (
              <li
                key={`${item.name}-${item.language}-${item.status}`}
                className={cx(
                  "rounded-[6px] border px-2 py-1.5 text-[11px]",
                  isSaludo || (isEs && status === "APPROVED")
                    ? "border-accent/40 bg-accent-tint/20"
                    : "border-line",
                )}
              >
                <p className="font-semibold">
                  {item.name} · {item.language}
                  {isEs ? (
                    <span className="ml-1 rounded-[4px] bg-subtle px-1 text-[9px] font-bold text-muted">
                      ES
                    </span>
                  ) : null}
                  <span className={cx("ml-1.5 text-[10px] font-bold uppercase", statusClassName)}>
                    {item.status || "—"}
                    {item.category ? ` · ${item.category}` : ""}
                  </span>
                </p>
                {item.body ? (
                  <p className="mt-0.5 truncate text-[10px] text-muted" title={item.body}>
                    {item.body}
                  </p>
                ) : null}
                {item.rejectedReason ? (
                  <p className="mt-0.5 text-[10px] text-danger">{item.rejectedReason}</p>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}