"use client";

import { freightInput } from "@/components/panel/order-panel-shared";
import type { DeliveryLocationCityFieldProps } from "@/components/panel/order-panel-delivery-location-city-field-props";

export function DeliveryLocationCitySelect({
  orderId,
  city,
  cities,
  setCity,
}: Pick<DeliveryLocationCityFieldProps, "orderId" | "city" | "cities" | "setCity">) {
  return (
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
  );
}
