"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export function WhatsAppTemplatesList({ templates }: { templates: WhatsAppTemplateRow[] }) {
  if (templates.length === 0) {
    return <p className="mt-2 text-[11px] text-muted">Sin plantillas (o falta WABA ID).</p>;
  }

  return (
    <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto">
      {templates.map((item) => {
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
  );
}