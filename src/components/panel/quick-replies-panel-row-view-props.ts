import type { QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

export type QuickRepliesPanelRowViewProps = {
  entry: QuickReplyRow;
  setEditingId: (id: string | null) => void;
  saveAction: (payload: FormData) => void;
  deleteAction: (payload: FormData) => void;
  saving: boolean;
  deleting: boolean;
  ready: boolean; };