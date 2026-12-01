"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export function WhatsAppTemplatesListRow({ item }: { item: WhatsAppTemplateRow }) {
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
}