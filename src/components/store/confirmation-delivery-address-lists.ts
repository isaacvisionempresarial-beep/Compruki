import { useMemo } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
const colombiaDepartments = listColombiaDepartments();
const withSelected = (list: readonly string[], value: string) => (value && !list.includes(value) ? [value, ...list] : [...list]);
export function useConfirmationDeliveryAddressLists(department: string, city: string) {
  const departments = useMemo(() => withSelected(colombiaDepartments, department), [department]);
  const cities = useMemo(() => withSelected(citiesForDepartment(department), city), [department, city]);
  return { departments, cities };
}
