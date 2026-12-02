"use client";

import { useQuickRepliesPanelState } from "@/components/panel/use-quick-replies-panel-state";
import { QuickRepliesPanelBody } from "@/components/panel/quick-replies-panel-body";
import { QuickRepliesPanelHeader, card } from "@/components/panel/quick-replies-panel-header";
import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanel({ replies, ready }: { replies: QuickReplyRow[]; ready: boolean }) {
  const state = useQuickRepliesPanelState();
  return (
    <section className={card} aria-labelledby="quick-replies">
      <QuickRepliesPanelHeader replyCount={replies.length} ready={ready} error={state.error} flash={state.flash} />
      <QuickRepliesPanelBody replies={replies} ready={ready} state={state} />
    </section>
  );
}
