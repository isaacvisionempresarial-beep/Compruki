import { useMemo } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";

const colombiaDepartments = listColombiaDepartments();

export function useConfirmationDeliveryAddressLists(department: string, city: string) {
  const departments = useMemo(() => {
    const listed = [...colombiaDepartments];
    if (department && !listed.includes(department)) listed.unshift(department);
    return listed;
  }, [department]);
  const cities = useMemo(() => {
    const listed = [...citiesForDepartment(department)];
    if (city && !listed.includes(city)) listed.unshift(city);
    return listed;
  }, [department, city]);
  return { departments, cities };
}