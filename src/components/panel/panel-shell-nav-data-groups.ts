import { panelShellNavOpsGroups } from "@/components/panel/panel-shell-nav-data-groups-ops";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data-groups-ops-types";

export function panelShellNavGroupDefs(inboxBadge: number, inboxHref: string, crmOverdue: number): PanelNavGroup[] {
  return [
    {
      id: "tienda",
      label: "Tienda",
      items: [
        { id: "panel", label: "Panel principal", icon: "panel", href: "/panel", menuPermission: "menu_panel" },
        { id: "pedidos", label: "Pedidos", icon: "orders", href: "/panel/pedidos", menuPermission: "menu_pedidos" },
        {
          id: "clientes",
          label: "Clientes",
          icon: "people",
          href: crmOverdue > 0 ? "/panel/clientes?f=overdue" : "/panel/clientes",
          badge: crmOverdue > 0 ? crmOverdue : undefined,
          menuPermission: "menu_clientes",
        },
        { id: "catalogo", label: "Catálogo", icon: "catalog", href: "/panel/catalogo", menuPermission: "menu_catalogo" },
        { id: "rentabilidad", label: "Rentabilidad", icon: "chart", href: "/panel/rentabilidad", menuPermission: "menu_rentabilidad" },
      ],
    },
    ...panelShellNavOpsGroups(inboxBadge, inboxHref),
  ];
}