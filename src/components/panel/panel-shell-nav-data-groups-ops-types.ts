import type { IconName } from "@/components/icons";

export type PanelNavItem = {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  requiresUsersManage?: boolean;
  badge?: number;
};

export type PanelNavGroup = {
  id: string;
  label: string;
  items: PanelNavItem[];
};
