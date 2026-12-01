"use client";

import type { StoreOrder } from "@/lib/store-order";
import { ClosedDepartmentFormFields } from "@/components/panel/order-panel-delivery-closed-fields";
import { ClosedDepartmentFormSubmit } from "@/components/panel/order-panel-delivery-closed-submit";
import { colombiaDepartments, useClosedDepartmentForm } from "@/components/panel/use-closed-department-form";

export function ClosedDepartmentForm({ order }: { order: StoreOrder }) {
  const { department, setDepartment, departmentState, departmentAction, departmentPending, canSave, previewText } = useClosedDepartmentForm(order);
  return (
    <form action={departmentAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cerrado</p>
      <ClosedDepartmentFormFields orderId={order.id} department={department} setDepartment={setDepartment} colombiaDepartments={colombiaDepartments} previewText={previewText} />
      <ClosedDepartmentFormSubmit orderId={order.id} error={departmentState} pending={departmentPending} canSave={canSave} />
    </form>
  );
}
