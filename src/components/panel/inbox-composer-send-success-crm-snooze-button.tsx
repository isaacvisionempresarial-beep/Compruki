"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxComposerSendSuccessCrmSnoozeButton({ title, label, saving, disabled = false, onClick }: { title: string; label: string; saving: boolean; disabled?: boolean; onClick: () => void }) {
  return <button type="button" className={btn} title={title} disabled={saving || disabled} onClick={onClick}>{saving ? "…" : label}</button>;
}
