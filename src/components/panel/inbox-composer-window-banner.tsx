"use client";

import { cx } from "@/lib/cx";

export function InboxComposerWindowBanner({
  withinCustomerWindow,
  customerWindow,
  businessPhoneLabel,
}: {
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  businessPhoneLabel: string;
}) {
  if (!withinCustomerWindow) {
    return (
      <p className="mb-1.5 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
        Fuera de ventana 24 h (o aún no te escribió). El texto libre no llega: abre{" "}
        <span className="font-semibold">Plantilla Meta</span> abajo
        {businessPhoneLabel
          ? ` o pídele un hola al ${businessPhoneLabel}.`
          : " o pídele un hola a tu WhatsApp Business."}
      </p>
    );
  }

  return (
    <p
      className={cx(
        "mb-1.5 rounded-[8px] px-2 py-1.5 text-[11px] leading-4",
        customerWindow.urgent
          ? "bg-warning-tint text-warning"
          : "bg-success-tint text-success",
      )}
    >
      Ventana abierta · quedan{" "}
      <span className="font-semibold tabular-nums">{customerWindow.leftLabel}</span>
      {customerWindow.urgent
        ? " — responde pronto o usa plantilla."
        : ": texto libre o respuestas rápidas."}
    </p>
  );
}