"use client";

import { freightInput } from "@/components/panel/order-panel-shared";
import type { DeliveryLocationCityFieldProps } from "@/components/panel/order-panel-delivery-location-city-field-props";

export function DeliveryLocationCityField({
  orderId,
  department,
  city,
  cities,
  setCity,
}: DeliveryLocationCityFieldProps) {
  return (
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
  );
}