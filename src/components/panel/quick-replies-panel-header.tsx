"use client";

import {
  quickRepliesCard as card,
  quickRepliesLabelCap as labelCap,
} from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanelHeader({
  replyCount,
  ready,
  error,
  flash,
}: {
  replyCount: number;
  ready: boolean;
  error: string | null | undefined;
  flash: string | null | undefined;
}) {
  return (
    <>
      <p className={labelCap}>Inbox</p>
      <h2 id="quick-replies" className="text-sm font-bold text-ink">
        Respuestas rápidas · {replyCount}
      </h2>
      <p className="mt-0.5 text-[11px] text-muted">
        Se usan en el composer del Inbox (filtro por categoría + lista). Usa{" "}
        <span className="font-semibold text-ink">{"{nombre}"}</span> para el nombre del contacto.
      </p>
      {!ready ? (
        <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Ejecuta <span className="font-semibold">supabase/migrations/026_tenant_quick_replies.sql</span>{" "}
          en Supabase. Mientras, el Inbox usa las respuestas por defecto.
        </p>
      ) : null}
      {error ? <p className="mt-2 text-[11px] text-danger">{error}</p> : null}
      {flash ? <p className="mt-2 text-[11px] text-success">{flash}</p> : null}
    </>
  );
}

export { card };
