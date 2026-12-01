"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryLocationRegionFields({
  orderId,
  department,
  city,
  departments,
  cities,
  setDepartment,
  setCity,
}: {
  orderId: string;
  department: string;
  city: string;
  departments: string[];
  cities: string[];
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
}) {
  return (
    <>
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
      <label className="text-sm font-semibold" htmlFor={`entrega-ciudad-${orderId}`}>
        Ciudad
        {department && cities.length > 0 ? (
          <select
            id={`entrega-ciudad-${orderId}`}
            name="city"
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={freightInput}
          >
            <option value="">Elegir</option>
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={`entrega-ciudad-${orderId}`}
            name="city"
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={freightInput}
          />
        )}
        <span className="mt-1 block font-normal leading-5 text-muted">
          {department ? "Municipios del departamento. El total guardado no cambia." : "Con departamento, la lista se filtra."}
        </span>
      </label>
    </>
  );
}