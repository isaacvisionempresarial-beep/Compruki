"use client";

import { useMemo } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { type StoreOrder } from "@/lib/store-order";
import { buildDeliveryFormDraft } from "@/components/panel/use-delivery-form-state-draft";
import { useDeliveryFormSyncedFields } from "@/components/panel/use-delivery-form-state-sync";

const colombiaDepartments = listColombiaDepartments();

export function useDeliveryFormState(order: StoreOrder) {
  const fields = useDeliveryFormSyncedFields(order);
  const departments = useMemo(() => {
    const listed = [...colombiaDepartments];
    if (fields.department && !listed.includes(fields.department)) listed.unshift(fields.department);
    return listed;
  }, [fields.department]);
  const cities = useMemo(() => {
    const listed = [...citiesForDepartment(fields.department)];
    if (fields.city && !listed.includes(fields.city)) listed.unshift(fields.city);
    return listed;
  }, [fields.department, fields.city]);
  const { canSave, previewText } = buildDeliveryFormDraft(order, {
    name: fields.name,
    phone: fields.phone,
    documentId: fields.documentId,
    city: fields.city,
    department: fields.department,
    address: fields.address,
    reference: fields.reference,
  });
  return { ...fields, departments, cities, canSave, previewText };
}
