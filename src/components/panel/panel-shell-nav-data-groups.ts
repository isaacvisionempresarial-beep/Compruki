import type { IconName } from "@/components/icons";
import { panelShellNavOpsGroups } from "@/components/panel/panel-shell-nav-data-groups-ops";

type PanelNavItem = {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  requiresUsersManage?: boolean;
  badge?: number;
};

type PanelNavGroup = {
  id: string;
  label: string;
  items: PanelNavItem[];
};

export function panelShellNavGroupDefs(
  inboxBadge: number,
  inboxHref: string,
  crmOverdue: number,
): PanelNavGroup[] {
  return [
    {
      id: "tienda",
      label: "Tienda",
      items: [
        { id: "panel", label: "Panel principal", icon: "panel", href: "/panel" },
        { id: "pedidos", label: "Pedidos", icon: "orders", href: "/panel/pedidos" },
        {
          id: "clientes",
          label: "Clientes",
          icon: "people",
          href: crmOverdue > 0 ? "/panel/clientes?f=overdue" : "/panel/clientes",
          badge: crmOverdue > 0 ? crmOverdue : undefined,
        },
        { id: "catalogo", label: "Catálogo", icon: "catalog", href: "/panel/catalogo" },
        { id: "rentabilidad", label: "Rentabilidad", icon: "chart", href: "/panel/rentabilidad" },
      ],
    },
    ...panelShellNavOpsGroups(inboxBadge, inboxHref),
  ];
}
