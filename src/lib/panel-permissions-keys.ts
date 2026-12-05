export const PANEL_ACTION_PERMISSION_KEYS = [
  "orders_money",
  "catalog_manage",
  "agents_manage",
  "store_settings",
  "users_manage",
  "backups",
  "whatsapp_manage",
] as const;

export const PANEL_MENU_PERMISSION_KEYS = [
  "menu_panel",
  "menu_pedidos",
  "menu_clientes",
  "menu_catalogo",
  "menu_rentabilidad",
  "menu_sincronizacion",
  "menu_inbox",
  "menu_whatsapp",
  "menu_conexiones",
  "menu_agentes",
  "menu_usuarios",
  "menu_ajustes",
] as const;

export const PANEL_PERMISSION_KEYS = [...PANEL_ACTION_PERMISSION_KEYS, ...PANEL_MENU_PERMISSION_KEYS] as const;
export type PanelPermission = (typeof PANEL_PERMISSION_KEYS)[number];
export type PanelPermissions = Record<PanelPermission, boolean>;
export const isMenuPermission = (key: PanelPermission) => key.startsWith("menu_");