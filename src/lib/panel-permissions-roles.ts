import { PANEL_MENU_PERMISSION_KEYS, type PanelPermissions } from "@/lib/panel-permissions-keys";

export function emptyPermissions(value = false): PanelPermissions {
  return {
    orders_money: value,
    catalog_manage: value,
    agents_manage: value,
    store_settings: value,
    users_manage: value,
    backups: value,
    whatsapp_manage: value,
    menu_panel: value,
    menu_pedidos: value,
    menu_clientes: value,
    menu_catalogo: value,
    menu_rentabilidad: value,
    menu_sincronizacion: value,
    menu_inbox: value,
    menu_whatsapp: value,
    menu_conexiones: value,
    menu_agentes: value,
    menu_usuarios: value,
    menu_ajustes: value,
  };
}

function withAllMenus(base: PanelPermissions, enabled: boolean): PanelPermissions {
  const next = { ...base };
  for (const key of PANEL_MENU_PERMISSION_KEYS) next[key] = enabled;
  return next;
}

export function permissionsForRoleKey(key: string): PanelPermissions {
  if (key === "owner") return emptyPermissions(true);
  if (key === "operator" || key === "atencion") {
    const next = withAllMenus({ ...emptyPermissions(false), whatsapp_manage: true }, true);
    next.menu_usuarios = false;
    next.menu_agentes = false;
    return next;
  }
  return emptyPermissions(false);
}

export function roleKeyFromLegacy(role: string): "owner" | "operator" {
  return role === "owner" ? "owner" : "operator";
}