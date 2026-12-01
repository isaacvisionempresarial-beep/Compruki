import { cx } from "@/lib/cx";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { isSoftWaWarning, statusClass, statusLabel } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppConnectionPanelEnv } from "@/components/panel/whatsapp-connection-panel-env";
import { WhatsAppConnectionPanelMeta } from "@/components/panel/whatsapp-connection-panel-meta";

export function WhatsAppConnectionPanel({
  connection,
  verifyAction,
  verifying,
}: {
  connection: WhatsAppConnectionState;
  verifyAction: (payload: FormData) => void;
  verifying: boolean;
}) {
  return (
    <section
      className="elevate-1 mt-4 rounded-[12px] border border-line bg-card px-2.5 py-2"
      aria-labelledby="wa-estado"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
          <h2
            id="wa-estado"
            className={cx("mt-0.5 text-sm font-semibold", statusClass(connection.status))}
          >
            {statusLabel(connection.status)}
            {connection.status === "verificada" && connection.lastInboundAt ? (
              <span className="ml-1.5 text-[11px] font-semibold text-success">
                · listo para Inbox
              </span>
            ) : null}
          </h2>
          <p className="mt-0.5 truncate text-[11px] leading-4 text-muted">
            {connection.detail || "—"}
          </p>
          {connection.lastError && !isSoftWaWarning(connection.lastError) ? (
            <p className="mt-0.5 text-[11px] leading-4 text-danger">{connection.lastError}</p>
          ) : null}
        </div>
        <form action={verifyAction}>
          <button
            type="submit"
            disabled={verifying || !connection.env.ready}
            className="inline-flex h-7 items-center rounded-[6px] bg-ink px-2.5 text-[11px] font-semibold text-canvas disabled:opacity-50"
          >
            {verifying ? "Verificando…" : "Verificar"}
          </button>
        </form>
      </div>

      <WhatsAppConnectionPanelMeta connection={connection} />
      <WhatsAppConnectionPanelEnv connection={connection} />
    </section>
  );
}
