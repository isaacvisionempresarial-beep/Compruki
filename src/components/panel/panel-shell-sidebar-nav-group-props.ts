import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export type PanelShellSidebarNavGroupProps = {
  group: PanelNavGroup;
  pathname: string;
  onCloseMenu?: () => void;
};