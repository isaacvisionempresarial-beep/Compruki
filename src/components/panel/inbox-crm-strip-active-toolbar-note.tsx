"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveToolbarNote({
  active,
  activeFollowup,
  crmNoteAction,
  savingCrmNote,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
}) {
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
        defaultValue={
          /^(seguimiento whatsapp|mensaje entrante por whatsapp|hola|hols)[\s!.?]*$/i.test(
            activeFollowup.note.trim(),
          )
            ? ""
            : activeFollowup.note
        }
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