"use client";

import { fillInboxQuickReply } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxComposerQuickRepliesPicksReplyProps } from "@/components/panel/inbox-composer-quick-replies-picks-reply-props";

export function InboxComposerQuickRepliesPicksReply({ active, maybeSignalTyping, setDraft, quickCategory, quickReplyId, setQuickReplyId, quickReplies }: InboxComposerQuickRepliesPicksReplyProps) {
  const onChange = (id: string) => {
    setQuickReplyId(id);
    const item = quickReplies.find((row) => row.id === id);
    if (item) { setDraft(fillInboxQuickReply(item.text, active.contactName || "")); maybeSignalTyping(); }
  };
  return (
    <select value={quickReplyId} aria-label="Respuesta rápida" title="Elige una respuesta para pegarla en el mensaje" disabled={!quickCategory} className={cx(ctrl, "min-w-0 flex-1 basis-[10rem]")} onChange={(event) => onChange(event.target.value)}>
      <option value="">{quickCategory ? "Respuesta…" : "Elige categoría"}</option>
      {quickReplies.filter((item) => !quickCategory || item.category === quickCategory).map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
    </select>
  );
}
