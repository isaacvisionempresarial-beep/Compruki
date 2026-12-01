"use client";

import { cx } from "@/lib/cx";
import { QuickRepliesPanelRowEdit } from "@/components/panel/quick-replies-panel-row-edit";
import { QuickRepliesPanelRowView } from "@/components/panel/quick-replies-panel-row-view";
import type { QuickRepliesPanelRowProps } from "@/components/panel/quick-replies-panel-row-props";

export function QuickRepliesPanelRow({
  entry,
  editing,
  setEditingId,
  saveAction,
  deleteAction,
  saving,
  deleting,
  ready,
}: QuickRepliesPanelRowProps) {
  return (
    <li
      className={cx(
        "rounded-[8px] border px-2 py-1.5 text-[11px]",
        entry.enabled ? "border-line bg-canvas" : "border-line bg-subtle opacity-80",
      )}
    >
      {editing ? (
        <QuickRepliesPanelRowEdit
          entry={entry}
          saveAction={saveAction}
          saving={saving}
          setEditingId={setEditingId}
        />
      ) : (
        <QuickRepliesPanelRowView
          entry={entry}
          setEditingId={setEditingId}
          saveAction={saveAction}
          deleteAction={deleteAction}
          saving={saving}
          deleting={deleting}
          ready={ready}
        />
      )}
    </li>
  );
}