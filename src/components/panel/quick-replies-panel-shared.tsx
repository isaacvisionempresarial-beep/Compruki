import { type InboxQuickReply } from "@/lib/inbox-quick-replies";

export type QuickReplyRow = InboxQuickReply & { enabled: boolean; sortOrder: number };

export const quickRepliesCard =
  "elevate-1 mt-3 rounded-[12px] border border-line bg-card px-2.5 py-2";
export const quickRepliesCtrl =
  "h-7 w-full rounded-[6px] border border-line bg-canvas px-2 text-[11px] text-ink outline-none focus:border-ink";
export const quickRepliesArea =
  "w-full rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] text-ink outline-none focus:border-ink";
export const quickRepliesBtn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const quickRepliesBtnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2.5 text-[11px] font-semibold text-canvas disabled:opacity-50";
export const quickRepliesLabelCap = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";