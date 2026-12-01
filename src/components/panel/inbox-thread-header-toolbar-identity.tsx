"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { cx } from "@/lib/cx";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import { InboxThreadHeaderToolbarIdentityRename } from "@/components/panel/inbox-thread-header-toolbar-identity-rename";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "setMobilePane" | "renameAction" | "renaming" | "copyActivePhone" | "phoneCopied"
>;

export function InboxThreadHeaderToolbarIdentity({
  active,
  setMobilePane,
  renameAction,
  renaming,
  copyActivePhone,
  phoneCopied,
}: Props) {
  return (
    <>
      <button
        type="button"
        className={cx(btn, "lg:hidden")}
        title="Volver a la lista"
        aria-label="Volver a la lista"
        onClick={() => setMobilePane("list")}
      >
        ←
      </button>
      <InboxThreadHeaderToolbarIdentityRename active={active} renameAction={renameAction} renaming={renaming} />
      <button
        type="button"
        onClick={() => void copyActivePhone()}
        title="Copiar celular"
        className="shrink-0 text-[11px] text-muted tabular-nums hover:text-ink hover:underline"
      >
        {active.phone}
      </button>
      {phoneCopied ? <span className="shrink-0 text-[10px] font-semibold text-success">Copiado</span> : null}
    </>
  );
}