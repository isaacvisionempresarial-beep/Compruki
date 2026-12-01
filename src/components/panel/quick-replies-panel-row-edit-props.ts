import type { QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

export type QuickRepliesPanelRowEditProps = {
  entry: QuickReplyRow;
  saveAction: (payload: FormData) => void;
  saving: boolean;
  setEditingId: (id: string | null) => void;
};