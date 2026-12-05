import type { IconName } from "@/components/icons";
import type { PanelPermission } from "@/lib/panel-permissions";

export type PanelNavItem = {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  menuPermission?: PanelPermission;
  badge?: number;
};

export type PanelNavGroup = { id: string; label: string; items: PanelNavItem[] };