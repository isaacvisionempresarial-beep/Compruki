"use client";

import { DeliveryLocationCityField } from "@/components/panel/order-panel-delivery-location-city-field";
import { DeliveryLocationRegionDepartmentField } from "@/components/panel/order-panel-delivery-location-region-department-field";
import type { DeliveryLocationRegionFieldsProps } from "@/components/panel/order-panel-delivery-location-region-fields-props";

export function DeliveryLocationRegionFields({
  orderId,
  department,
  city,
  departments,
  cities,
  setDepartment,
  setCity,
}: DeliveryLocationRegionFieldsProps) {
  return (
    <>
      <DeliveryLocationRegionDepartmentField
        orderId={orderId}
        department={department}
        departments={departments}
        setDepartment={setDepartment}
        setCity={setCity}
      />
      <DeliveryLocationCityField
        orderId={orderId}
        department={department}
        city={city}
        cities={cities}
        setCity={setCity}
      />
    </>
  );
}