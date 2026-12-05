import { describe, expect, it } from "vitest";
import { normalizePermissions, permissionsForRoleKey } from "@/lib/panel-permissions";

describe("panel menu permissions", () => {
  it("roles viejos sin menu_* siguen viendo los menús", () => {
    const perms = normalizePermissions({ whatsapp_manage: true, users_manage: false });
    expect(perms.whatsapp_manage).toBe(true);
    expect(perms.menu_pedidos).toBe(true);
    expect(perms.menu_usuarios).toBe(true);
  });

  it("respeta menu desactivado al guardar", () => {
    const perms = normalizePermissions({ menu_pedidos: false, menu_clientes: true });
    expect(perms.menu_pedidos).toBe(false);
    expect(perms.menu_clientes).toBe(true);
  });

  it("operador preset oculta usuarios y agentes", () => {
    const perms = permissionsForRoleKey("operator");
    expect(perms.menu_pedidos).toBe(true);
    expect(perms.menu_usuarios).toBe(false);
    expect(perms.menu_agentes).toBe(false);
  });
});