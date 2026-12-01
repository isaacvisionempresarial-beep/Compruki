/** Capacidades del panel (roles parametrizables). */

export const PANEL_PERMISSION_KEYS = [
  "orders_money",
  "catalog_manage",
  "agents_manage",
  "store_settings",
  "users_manage",
  "backups",
  "whatsapp_manage",
] as const;

export type PanelPermission = (typeof PANEL_PERMISSION_KEYS)[number];

export type PanelPermissions = Record<PanelPermission, boolean>;
