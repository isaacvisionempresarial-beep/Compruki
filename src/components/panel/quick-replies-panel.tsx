"use client";

import { useActionState, useState } from "react";
import {
  deleteTenantQuickReplyAction,
  upsertTenantQuickReplyAction,
  type BotPanelState,
} from "@/server/whatsapp-bot-actions";
import { QuickRepliesPanelNewForm } from "@/components/panel/quick-replies-panel-new-form";
import { QuickRepliesPanelRow } from "@/components/panel/quick-replies-panel-row";
import {
  type QuickReplyRow,
  quickRepliesCard as card,
  quickRepliesLabelCap as labelCap,
} from "@/components/panel/quick-replies-panel-shared";

const empty: BotPanelState = { error: null, ok: null };

export function QuickRepliesPanel({
  replies,
  ready,
}: {
  replies: QuickReplyRow[];
  ready: boolean;
}) {
  const [saveState, saveAction, saving] = useActionState(upsertTenantQuickReplyAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantQuickReplyAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const flash = saveState.ok || deleteState.ok;
  const error = saveState.error || deleteState.error;

  return (
    <section className={card} aria-labelledby="quick-replies">
      <p className={labelCap}>Inbox</p>
      <h2 id="quick-replies" className="text-sm font-bold text-ink">
        Respuestas rápidas · {replies.length}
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

      <QuickRepliesPanelNewForm saveAction={saveAction} saving={saving} ready={ready} />

      {replies.length === 0 ? (
        <p className="mt-2 text-[11px] text-muted">Aún no hay respuestas rápidas.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {replies.map((entry) => (
            <QuickRepliesPanelRow
              key={entry.id}
              entry={entry}
              editing={editingId === entry.id}
              setEditingId={setEditingId}
              saveAction={saveAction}
              deleteAction={deleteAction}
              saving={saving}
              deleting={deleting}
              ready={ready}
            />
          ))}
        </ul>
      )}
    </section>
  );
}