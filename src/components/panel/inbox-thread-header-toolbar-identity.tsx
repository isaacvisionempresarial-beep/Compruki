"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  | "active"
  | "setMobilePane"
  | "renameAction"
  | "renaming"
  | "copyActivePhone"
  | "phoneCopied"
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
      <button
        type="button"
        onClick={() => void copyActivePhone()}
        title="Copiar celular"
        className="shrink-0 text-[11px] text-muted tabular-nums hover:text-ink hover:underline"
      >
        {active.phone}
      </button>
      {phoneCopied ? (
        <span className="shrink-0 text-[10px] font-semibold text-success">Copiado</span>
      ) : null}
    </>
  );
}