import type { PanelPermissions, PanelPermission } from "@/lib/panel-permissions";
import { PANEL_MENU_ROUTES } from "@/lib/panel-menu-routes";

const HOME_CANDIDATES: PanelPermission[] = [
  "menu_panel",
  "menu_pedidos",
  "menu_clientes",
  "menu_catalogo",
  "menu_inbox",
  "menu_whatsapp",
  "menu_rentabilidad",
  "menu_sincronizacion",
  "menu_conexiones",
  "menu_agentes",
  "menu_ajustes",
  "menu_usuarios",
];

export function firstAllowedPanelPath(permissions: PanelPermissions, isOwner: boolean): string {
  for (const permission of HOME_CANDIDATES) {
    if (isOwner || permissions[permission]) {
      const route = PANEL_MENU_ROUTES.find((row) => row.permission === permission);
      if (route) return route.prefix;
    }
  }
  return "/ingresar";
}