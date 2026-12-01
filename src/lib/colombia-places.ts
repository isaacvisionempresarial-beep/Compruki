/** Lugares de Colombia para checkout (departamentos + ciudades). */
import { COLOMBIA_DEPARTMENTS, EXTRA_DEPARTMENTS } from "./colombia-places-departments";
import { COLOMBIA_CITIES_A_C } from "./colombia-places-cities-a-c";
import { COLOMBIA_CITIES_D_M } from "./colombia-places-cities-d-m";
import { COLOMBIA_CITIES_N_Z } from "./colombia-places-cities-n-z";

export type { ColombiaDepartment } from "./colombia-places-departments";
export { COLOMBIA_DEPARTMENTS } from "./colombia-places-departments";

export const COLOMBIA_CITIES_BY_DEPARTMENT: Record<string, readonly string[]> = {
  ...COLOMBIA_CITIES_A_C,
  ...COLOMBIA_CITIES_D_M,
  ...COLOMBIA_CITIES_N_Z,
};

export function citiesForDepartment(department: string): readonly string[] {
  const key = department.trim();
  return EXTRA_DEPARTMENTS[key] ?? COLOMBIA_CITIES_BY_DEPARTMENT[key] ?? [];
}

export function listColombiaDepartments(): readonly string[] {
  return [...COLOMBIA_DEPARTMENTS, "Bogotá D.C."].sort((a, b) => a.localeCompare(b, "es"));
}

export function isKnownDepartment(department: string) {
  const key = department.trim();
  return Boolean(EXTRA_DEPARTMENTS[key] || COLOMBIA_CITIES_BY_DEPARTMENT[key]);
}
