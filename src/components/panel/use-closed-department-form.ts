"use client";

import { useActionState, useState } from "react";
import { listColombiaDepartments } from "@/lib/colombia-places";
import { dropiHandoffText, validateDepartment, type StoreOrder } from "@/lib/store-order";
import { saveClosedDepartmentAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";

export const colombiaDepartments = listColombiaDepartments();

export function useClosedDepartmentForm(order: StoreOrder) {
  const [department, setDepartment] = useState("");
  const [departmentState, departmentAction, departmentPending] = useActionState(saveClosedDepartmentAction, initialState);
  const canSave = validateDepartment(department, true) === null;
  const nextDepartment = canSave ? department.trim().replace(/\s+/g, " ") : "";
  const previewText = canSave ? dropiHandoffText({ ...order, department: nextDepartment }) : null;
  return { department, setDepartment, departmentState, departmentAction, departmentPending, canSave, previewText };
}
