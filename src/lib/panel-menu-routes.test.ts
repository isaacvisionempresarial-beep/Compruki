import { describe, expect, it } from "vitest";
import { menuPermissionForPath } from "@/lib/panel-menu-routes";

describe("menuPermissionForPath", () => {
  it("resuelve prefijos anidados", () => {
    expect(menuPermissionForPath("/panel/catalogo/nuevo")).toBe("menu_catalogo");
    expect(menuPermissionForPath("/panel/pedidos/P-1")).toBe("menu_pedidos");
    expect(menuPermissionForPath("/panel")).toBe("menu_panel");
  });
});