import { describe, expect, it } from "vitest";
import { citiesForDepartment, isKnownDepartment, listColombiaDepartments } from "@/lib/colombia-places";
describe("colombia places", () => {
  it("lista departamentos con Bogotá D.C.", () => {
    expect(listColombiaDepartments()).toEqual(expect.arrayContaining(["Sucre", "Bogotá D.C."]));
  });
  it("carga ciudades según el departamento", () => {
    expect(citiesForDepartment("Sucre")).toContain("Sincelejo");
    expect([citiesForDepartment("Bogotá D.C."), citiesForDepartment("")]).toEqual([["Bogotá"], []]);
  });
  it("reconoce departamentos conocidos", () => { expect([isKnownDepartment("Antioquia"), isKnownDepartment("Marte")]).toEqual([true, false]); });
});
