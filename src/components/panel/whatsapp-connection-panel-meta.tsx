import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function WhatsAppConnectionPanelMeta({ connection }: { connection: WhatsAppConnectionState }) {
  const rows = [
    ["Número", connection.displayPhoneNumber || "Pendiente de verificación"],
    ["Nombre", connection.verifiedName || "—"],
    [
      "Webhook",
      connection.lastCheckedAt
        ? new Date(connection.lastCheckedAt).toLocaleString("es-CO")
        : "Sin POST aún",
    ],
    [
      "Entrante",
      connection.lastInboundAt
        ? new Date(connection.lastInboundAt).toLocaleString("es-CO")
        : "Ninguno",
    ],
    ["Phone ID", connection.phoneNumberId || "—"],
    ["Calidad", connection.qualityRating || "—"],
  ] as const;

  return (
    <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="flex min-w-0 items-baseline gap-1.5 text-[11px]">
          <dt className="shrink-0 font-semibold text-muted">{label}</dt>
          <dd className="min-w-0 truncate font-semibold text-ink tabular-nums" title={value}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
