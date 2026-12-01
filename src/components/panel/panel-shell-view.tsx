"use client";

import { PanelShellFrame } from "@/components/panel/panel-shell-frame";
import type { PanelShellProps } from "@/components/panel/panel-shell-types";
import type { usePanelShellState } from "@/components/panel/panel-shell-state";

export function PanelShellView({
  shell,
  children,
  storeName,
  actorName,
  roleLabel,
  initials,
}: Pick<PanelShellProps, "children" | "storeName" | "actorName" | "roleLabel" | "initials"> & {
  shell: ReturnType<typeof usePanelShellState>;
}) {
  return (
    <PanelShellFrame
      storeName={storeName}
      groups={shell.groups}
      open={shell.open}
      menuRef={shell.menuRef}
      menuButtonRef={shell.menuButtonRef}
      query={shell.query}
      setQuery={shell.setQuery}
      setOpen={shell.setOpen}
      initials={initials}
      actorName={actorName}
      roleLabel={roleLabel}
    >
      {children}
    </PanelShellFrame>
  );
}
