"use client";
import { useState, useTransition, type ReactNode } from "react";
import { followupNotesCount, parseFollowupNotes } from "@/lib/followup-notes";
import { crmBtn as btn, crmBtnPrimary as btnPrimary, crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import { appendFollowupNoteAction, removeFollowupNoteAction } from "@/server/followup-actions-crud-note";
import type { FollowupTask } from "@/server/followups";

function TrashIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" className="shrink-0">
      <path
        fill="currentColor"
        d="M6 2h4l.5 1H13v1.5H3V3h2.5L6 2zm-2 3.5h8l-.6 8.2A1.5 1.5 0 0 1 9.9 15H6.1a1.5 1.5 0 0 1-1.5-1.3L4 5.5zm2.2 1.5-.2 5h1.2l.2-5H6.2zm2.6 0-.2 5h1.2l.2-5H8.8z"
      />
    </svg>
  );
}

export function PipelineCardNotes({
  task,
  boardFilterField,
}: {
  task: FollowupTask;
  boardFilterField: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const notes = parseFollowupNotes(task.note).filter((note) => !hiddenIds.includes(note.id));
  const count = Math.max(0, followupNotesCount(task.note) - hiddenIds.length);

  function deleteNote(noteId: string) {
    setPendingId(noteId);
    setHiddenIds((prev) => (prev.includes(noteId) ? prev : [...prev, noteId]));
    const formData = new FormData();
    formData.set("id", task.id);
    formData.set("noteId", noteId);
    const boardF = new URLSearchParams(window.location.search).get("f");
    if (boardF) formData.set("f", boardF);
    startTransition(async () => {
      await removeFollowupNoteAction(formData);
      setPendingId(null);
    });
  }

  return (
    <div className="mt-1">
      <button
        type="button"
        className={btn}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        title={open ? "Ocultar notas" : "Ver notas del cliente"}
      >
        {open ? "Ocultar" : "Notas"}{count > 0 ? ` · ${count}` : ""}
      </button>
      {open ? (
        <div className="mt-1 space-y-1 rounded-[6px] border border-line bg-card p-1.5">
          {notes.length === 0 ? (
            <p className="text-[9px] text-muted">Sin notas aún.</p>
          ) : (
            <ul className="max-h-28 space-y-1 overflow-y-auto">
              {[...notes].reverse().map((note) => (
                <li key={note.id} className="rounded-[5px] bg-canvas px-1.5 py-1">
                  <div className="flex items-start gap-1">
                    <p className="min-w-0 flex-1 text-[9px] leading-snug text-ink">{note.text}</p>
                    <button
                      type="button"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border border-line bg-card text-danger hover:bg-danger-tint disabled:opacity-50"
                      title="Eliminar nota"
                      aria-label="Eliminar nota"
                      disabled={pending && pendingId === note.id}
                      onClick={() => deleteNote(note.id)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <p className="mt-0.5 text-[8px] text-muted">
                    {[note.by, note.at ? new Date(note.at).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" }) : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <form action={appendFollowupNoteAction} className="space-y-1">
            {boardFilterField}
            <input type="hidden" name="id" value={task.id} />
            <textarea
              name="noteText"
              rows={2}
              required
              minLength={2}
              maxLength={400}
              placeholder="Nueva nota…"
              className={`${ctrl} h-auto min-h-10 resize-y py-1`}
            />
            <button type="submit" className={btnPrimary}>Agregar nota</button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
