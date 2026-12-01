"use client";

import { useActionState, useState } from "react";
import { listColombiaDepartments } from "@/lib/colombia-places";
import { dropiHandoffText, validateDepartment, type StoreOrder } from "@/lib/store-order";
import { saveClosedDepartmentAction } from "@/server/store-actions";
import { ClosedDepartmentFormFields } from "@/components/panel/order-panel-delivery-closed-fields";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

const colombiaDepartments = listColombiaDepartments();

export function ClosedDepartmentForm({ order }: { order: StoreOrder }) {
  const [department, setDepartment] = useState("");
  const [departmentState, departmentAction, departmentPending] = useActionState(saveClosedDepartmentAction, initialState);
  const canSave = validateDepartment(department, true) === null;
  const nextDepartment = canSave ? department.trim().replace(/\s+/g, " ") : "";
  const previewText = canSave ? dropiHandoffText({ ...order, department: nextDepartment }) : null;

  return (
    <form action={departmentAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cerrado</p>
      <ClosedDepartmentFormFields
        orderId={order.id}
        department={department}
        setDepartment={setDepartment}
        colombiaDepartments={colombiaDepartments}
        previewText={previewText}
      />
      {departmentState.orderId === order.id && departmentState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {departmentState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={departmentPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            departmentPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Anotar departamento
        </button>
      </FormTools>
    </form>
  );
}
