import type { PanelPermission } from "@/lib/panel-permissions-keys";

export type PanelPermissionMeta = {
  key: PanelPermission;
  label: string;
  hint: string;
  group: "action" | "menu";
};

export const PANEL_PERMISSION_META: PanelPermissionMeta[] = [
  { key: "orders_money", label: "Dinero en pedidos", hint: "Flete, costo y marca de cobro.", group: "action" },
  { key: "catalog_manage", label: "Catálogo crítico", hint: "Precios, alta, baja y publicación.", group: "action" },
  { key: "agents_manage", label: "Agentes", hint: "Aprobar borradores, presupuestos y OpenAI.", group: "action" },
  { key: "store_settings", label: "Ajustes de tienda", hint: "Identidad y configuración sensible.", group: "action" },
  { key: "users_manage", label: "Usuarios y roles", hint: "Invitar, quitar y parametrizar roles.", group: "action" },
  { key: "backups", label: "Respaldos", hint: "Descargar pedidos y fichas.", group: "action" },
  { key: "whatsapp_manage", label: "WhatsApp (acciones)", hint: "Verificar Meta y enviar desde el panel.", group: "action" },
  { key: "menu_panel", label: "Menú: Panel principal", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_pedidos", label: "Menú: Pedidos", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_clientes", label: "Menú: Clientes", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_catalogo", label: "Menú: Catálogo", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_rentabilidad", label: "Menú: Rentabilidad", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_sincronizacion", label: "Menú: Sincronización", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_inbox", label: "Menú: Inbox", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_whatsapp", label: "Menú: WhatsApp", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_conexiones", label: "Menú: Conexiones", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_agentes", label: "Menú: Centro de agentes", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_usuarios", label: "Menú: Usuarios", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
  { key: "menu_ajustes", label: "Menú: Configuración", hint: "Mostrar u ocultar en la barra lateral.", group: "menu" },
];