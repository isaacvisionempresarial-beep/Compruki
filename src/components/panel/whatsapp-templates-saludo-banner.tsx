"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export function WhatsAppTemplatesSaludoBanner({
  saludoTemplate,
}: {
  saludoTemplate: WhatsAppTemplateRow | null;
}) {
  if (saludoTemplate) {
    return (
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
    );
  }

  return (
    <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
      Falta <span className="font-semibold">saludo_*</span>. Envía{" "}
      <span className="font-semibold">saludo_compruki</span> en ES abajo.
    </p>
  );
}