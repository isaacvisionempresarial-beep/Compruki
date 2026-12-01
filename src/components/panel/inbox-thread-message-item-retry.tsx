"use client";

import type { Dispatch, RefObject, SetStateAction } from "react";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessageItemRetry({
  msg,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: {
  msg: InboxMessage;
  withinCustomerWindow: boolean;
  setDraft: Dispatch<SetStateAction<string>>;
  composerRef: RefObject<HTMLTextAreaElement | null>;
}) {
  if (withinCustomerWindow && msg.body.trim()) {
    return (
      <button
        type="button"
        className={btn}
        title="Poner el texto fallido en el composer para reenviar"
        onClick={() => {
          setDraft(msg.body);
          window.requestAnimationFrame(() => {
            composerRef.current?.focus({ preventScroll: true });
          });
        }}
      >
        Reenviar
      </button>
    );
  }
  return <p className="text-[10px] text-muted">Ventana cerrada: usa plantilla Meta para reintentar.</p>;
}
