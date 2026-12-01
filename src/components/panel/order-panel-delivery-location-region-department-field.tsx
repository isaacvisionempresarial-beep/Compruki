"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryLocationRegionDepartmentField({
  orderId,
  department,
  departments,
  setDepartment,
  setCity,
}: {
  orderId: string;
  department: string;
  departments: string[];
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
}) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-departamento-${orderId}`}>
      Departamento
      <select
        id={`entrega-departamento-${orderId}`}
        name="department"
        autoComplete="address-level1"
        value={department}
        onChange={(event) => {
          setDepartment(event.target.value);
          setCity("");
        }}
        className={freightInput}
      >
        <option value="">Sin departamento</option>
        {departments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <span className="mt-1 block font-normal leading-5 text-muted">
        Lista de Colombia. Opcional si el pedido entró sin él. Vacío: no se agrega. El total guardado no cambia.
      </span>
    </label>
  );
}