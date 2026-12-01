import type { IconName } from "@/components/icons";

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

export function panelShellNavOpsGroups(
  inboxBadge: number,
  inboxHref: string,
): PanelNavGroup[] {
  return [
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
}
