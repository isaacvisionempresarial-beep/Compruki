"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

type Props = Pick<InboxThreadHeaderToolbarProps, "active" | "renameAction" | "renaming">;

export function InboxThreadHeaderToolbarIdentityRename({ active, renameAction, renaming }: Props) {
  return (
    <form
      action={renameAction}
      className="flex shrink-0 items-center"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          event.currentTarget.requestSubmit();
        }
      }}
    >
      <input type="hidden" name="conversationId" value={active.id} />
      <input
        name="contactName"
        defaultValue={active.contactName}
        key={`${active.id}-name-${active.contactName}`}
        placeholder="Nombre"
        aria-label="Nombre del contacto"
        maxLength={80}
        disabled={renaming}
        className={cx(ctrl, "w-[9rem] font-semibold")}
      />
    </form>
  );
}