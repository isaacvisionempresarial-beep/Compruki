"use client";

import { useMemo } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { type StoreOrder } from "@/lib/store-order";
import { buildDeliveryFormDraft } from "@/components/panel/use-delivery-form-state-draft";
import { useDeliveryFormSyncedFields } from "@/components/panel/use-delivery-form-state-sync";

const colombiaDepartments = listColombiaDepartments();
const withCurrent = (list: readonly string[], current: string) => (current && !list.includes(current) ? [current, ...list] : [...list]);

export function useDeliveryFormState(order: StoreOrder) {
  const fields = useDeliveryFormSyncedFields(order);
  const departments = useMemo(() => withCurrent(colombiaDepartments, fields.department), [fields.department]);
  const cities = useMemo(() => withCurrent(citiesForDepartment(fields.department), fields.city), [fields.department, fields.city]);
  const { canSave, previewText } = buildDeliveryFormDraft(order, { name: fields.name, phone: fields.phone, documentId: fields.documentId, city: fields.city, department: fields.department, address: fields.address, reference: fields.reference });
  return { ...fields, departments, cities, canSave, previewText };
}
