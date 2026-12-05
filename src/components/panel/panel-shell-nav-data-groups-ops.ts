import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data-groups-ops-types";

export function panelShellNavOpsGroups(inboxBadge: number, inboxHref: string): PanelNavGroup[] {
  return [
    {
      id: "operacion",
      label: "Operación",
      items: [
        { id: "sincronizacion", label: "Sincronización", icon: "sync", href: "/panel/sincronizacion", menuPermission: "menu_sincronizacion" },
        { id: "inbox", label: "Inbox", icon: "chat", href: inboxHref, badge: inboxBadge > 0 ? inboxBadge : undefined, menuPermission: "menu_inbox" },
        { id: "whatsapp", label: "WhatsApp", icon: "link", href: "/panel/whatsapp", menuPermission: "menu_whatsapp" },
        { id: "conexiones", label: "Conexiones", icon: "link", href: "/panel/conexiones", menuPermission: "menu_conexiones" },
      ],
    },
    {
      id: "sistema",
      label: "Sistema",
      items: [
        { id: "agentes", label: "Centro de agentes", icon: "spark", href: "/panel/agentes", menuPermission: "menu_agentes" },
        { id: "usuarios", label: "Usuarios", icon: "people", href: "/panel/usuarios", menuPermission: "menu_usuarios" },
        { id: "ajustes", label: "Configuración", icon: "settings", href: "/panel/ajustes", menuPermission: "menu_ajustes" },
      ],
    },
  ];
}