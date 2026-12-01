import { ConfirmationDeliveryCityField } from "@/components/store/confirmation-delivery-city-field";
import { ConfirmationDeliveryDepartmentField } from "@/components/store/confirmation-delivery-department-field";

export function ConfirmationDeliveryAddressRegion({
  department,
  setDepartment,
  city,
  setCity,
  departments,
  cities,
}: {
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  departments: string[];
  cities: string[];
}) {
  return (
    <>
      <ConfirmationDeliveryDepartmentField
        department={department}
        setDepartment={setDepartment}
        setCity={setCity}
        departments={departments}
      />
      <ConfirmationDeliveryCityField
        department={department}
        city={city}
        setCity={setCity}
        cities={cities}
      />
    </>
  );
}
