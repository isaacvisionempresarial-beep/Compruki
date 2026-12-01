"use client";

import { cx } from "@/lib/cx";
import { inboxBtnIconDark as btnIconDark, inboxCtrl as ctrl } from "@/lib/inbox-shared";

export function InboxAsideToolbarOpen({
  openAction,
  opening,
}: {
  openAction: (payload: FormData) => void;
  opening: boolean;
}) {
  return (
    <form action={openAction} className="flex items-center gap-1">
      <input
        name="phone"
        required
        placeholder="Celular"
        aria-label="Celular"
        className={cx(ctrl, "min-w-0 flex-1")}
      />
      <input type="hidden" name="contactName" value="" />
      <button
        type="submit"
        disabled={opening}
        className={btnIconDark}
        title="Abrir chat"
        aria-label="Abrir chat"
      >
        {opening ? "…" : "+"}
      </button>
    </form>
  );
}
