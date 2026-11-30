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

export function buildNavGroups(
  canManageUsers: boolean,
  inboxBadge: number,
  inboxHref: string,
  crmOverdue: number,
): PanelNavGroup[] {
  const groups: PanelNavGroup[] = [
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
    {
      id: "operacion",
      label: "Operación",
      items: [
        { id: "sincronizacion", label: "Sincronización", icon: "sync", href: "/panel/sincronizacion" },
        {
          id: "inbox",
          label: "Inbox",
          icon: "chat",
          href: inboxHref,
          badge: inboxBadge > 0 ? inboxBadge : undefined,
        },
        { id: "whatsapp", label: "WhatsApp", icon: "link", href: "/panel/whatsapp" },
        { id: "conexiones", label: "Conexiones", icon: "link", href: "/panel/conexiones" },
      ],
    },
    {
      id: "sistema",
      label: "Sistema",
      items: [
        { id: "agentes", label: "Centro de agentes", icon: "spark", href: "/panel/agentes" },
        { id: "usuarios", label: "Usuarios", icon: "people", href: "/panel/usuarios", requiresUsersManage: true },
        { id: "ajustes", label: "Configuración", icon: "settings", href: "/panel/ajustes" },
      ],
    },
  ];
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.requiresUsersManage || canManageUsers),
    }))
    .filter((group) => group.items.length > 0);
}