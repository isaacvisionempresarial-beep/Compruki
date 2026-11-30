"use client";

import { useActionState, useState } from "react";
import { listColombiaDepartments } from "@/lib/colombia-places";
import { dropiHandoffText, validateDepartment, type StoreOrder } from "@/lib/store-order";
import { saveClosedDepartmentAction } from "@/server/store-actions";
import { FormTools, freightInput, initialState } from "@/components/panel/order-panel-shared";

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
      <label className="text-sm font-semibold" htmlFor={`departamento-cerrado-${order.id}`}>
        Departamento
        <select
          id={`departamento-cerrado-${order.id}`}
          name="department"
          autoComplete="address-level1"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className={freightInput}
        >
          <option value="">Elegir</option>
          {colombiaDepartments.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lista de Colombia. No es la ciudad. Vacío no se guarda: el botón queda bloqueado. Sale en el texto para Dropi.
          No cambia el estado ni el cobro. El total guardado no cambia.
        </span>
      </label>
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si anotas el departamento, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
        </p>
      ) : null}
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