"use client";
import { useState } from "react";
import { followupNotesCount, parseFollowupNotes } from "@/lib/followup-notes";
import { crmBtn as btn, crmBtnPrimary as btnPrimary, crmCtrl as ctrl } from "@/components/panel/customers-screen-shared";
import { appendFollowupNoteAction } from "@/server/followup-actions-crud-note";
import type { FollowupTask } from "@/server/followups";
import type { ReactNode } from "react";

export function PipelineCardNotes({
  task,
  boardFilterField,
}: {
  task: FollowupTask;
  boardFilterField: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const notes = parseFollowupNotes(task.note);
  const count = followupNotesCount(task.note);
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
                  <p className="text-[9px] leading-snug text-ink">{note.text}</p>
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
