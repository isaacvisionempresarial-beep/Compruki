import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

export type QuickRepliesPanelRowProps = {
  entry: QuickReplyRow;
  editing: boolean;
  setEditingId: (id: string | null) => void;
  saveAction: (payload: FormData) => void;
  deleteAction: (payload: FormData) => void;
  saving: boolean;
  deleting: boolean;
  ready: boolean;
};