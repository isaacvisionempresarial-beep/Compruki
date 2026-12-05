import type { PanelPermission } from "@/lib/panel-permissions-keys";

/** Rutas del panel → permiso de menú (prefijos más largos primero). */
export const PANEL_MENU_ROUTES: Array<{ prefix: string; permission: PanelPermission }> = [
  { prefix: "/panel/sincronizacion", permission: "menu_sincronizacion" },
  { prefix: "/panel/rentabilidad", permission: "menu_rentabilidad" },
  { prefix: "/panel/conexiones", permission: "menu_conexiones" },
  { prefix: "/panel/usuarios", permission: "menu_usuarios" },
  { prefix: "/panel/catalogo", permission: "menu_catalogo" },
  { prefix: "/panel/whatsapp", permission: "menu_whatsapp" },
  { prefix: "/panel/clientes", permission: "menu_clientes" },
  { prefix: "/panel/pedidos", permission: "menu_pedidos" },
  { prefix: "/panel/agentes", permission: "menu_agentes" },
  { prefix: "/panel/ajustes", permission: "menu_ajustes" },
  { prefix: "/panel/inbox", permission: "menu_inbox" },
  { prefix: "/panel", permission: "menu_panel" },
];

export function menuPermissionForPath(pathname: string): PanelPermission | null {
  const path = pathname.split("?")[0] || "/panel";
  const hit = PANEL_MENU_ROUTES.find((row) => path === row.prefix || path.startsWith(`${row.prefix}/`));
  return hit?.permission ?? null;
}