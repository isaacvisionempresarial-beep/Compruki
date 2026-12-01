import { cx } from "@/lib/cx";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function WhatsAppConnectionPanelEnv({ connection }: { connection: WhatsAppConnectionState }) {
  const flags = [
    ["Token", connection.env.accessToken],
    ["Phone ID", connection.env.phoneNumberId],
    ["Verify", connection.env.verifyToken],
    ["Secret", connection.env.appSecret],
    ["WABA", connection.env.businessAccountId],
    ["App", connection.env.appId],
  ] as const;

  return (
    <div className="mt-2 flex flex-wrap gap-1" aria-label="Variables de entorno">
      {flags.map(([label, ok]) => (
        <span
          key={label}
          className={cx(
            "inline-flex h-6 items-center rounded-[5px] border px-1.5 text-[10px] font-semibold",
            ok
              ? "border-success/30 bg-success-tint text-success"
              : "border-danger/30 bg-danger-tint text-danger",
          )}
        >
          {label} {ok ? "OK" : "Falta"}
        </span>
      ))}
      <span className="inline-flex h-6 items-center rounded-[5px] border border-line bg-subtle px-1.5 text-[10px] font-semibold text-ink">
        Graph {connection.env.graphVersion}
      </span>
    </div>
  );
}
