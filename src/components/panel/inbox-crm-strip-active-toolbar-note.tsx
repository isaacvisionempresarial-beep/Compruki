"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import { inboxCrmStripActiveToolbarNoteDefault } from "@/components/panel/inbox-crm-strip-active-toolbar-note-derived";
import type { InboxCrmStripActiveToolbarNoteProps } from "@/components/panel/inbox-crm-strip-active-toolbar-note-props";

export function InboxCrmStripActiveToolbarNote({
  active,
  activeFollowup,
  crmNoteAction,
  savingCrmNote,
}: InboxCrmStripActiveToolbarNoteProps) {
  return (
    <form
      action={crmNoteAction}
      className="min-w-0 flex-1 basis-[8rem]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          event.currentTarget.requestSubmit();
        }
      }}
    >
      <input type="hidden" name="conversationId" value={active?.id || ""} />
      <input type="hidden" name="followupId" value={activeFollowup.id} />
      <input
        name="note"
        defaultValue={inboxCrmStripActiveToolbarNoteDefault(activeFollowup.note)}
        key={`${activeFollowup.id}-note-${activeFollowup.note}`}
        maxLength={400}
        placeholder="Nota…"
        aria-label="Nota del seguimiento"
        title="Nota del seguimiento. Enter o salir para guardar."
        disabled={savingCrmNote}
        className={cx(ctrl, "w-full max-w-[12rem]")}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }}
      />
    </form>
  );
}