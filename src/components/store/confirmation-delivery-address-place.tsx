import { ConfirmationDeliveryAddressRegion } from "@/components/store/confirmation-delivery-address-region";
import { ConfirmationDeliveryAddressStreet } from "@/components/store/confirmation-delivery-address-street";

export function ConfirmationDeliveryAddressPlace({
  department,
  setDepartment,
  city,
  setCity,
  address,
  setAddress,
  reference,
  setReference,
  departments,
  cities,
}: {
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  reference: string;
  setReference: (value: string) => void;
  departments: string[];
  cities: string[];
}) {
  return (
    <>
      <ConfirmationDeliveryAddressRegion
        department={department}
        setDepartment={setDepartment}
        city={city}
        setCity={setCity}
        departments={departments}
        cities={cities}
      />
      <ConfirmationDeliveryAddressStreet
        address={address}
        setAddress={setAddress}
        reference={reference}
        setReference={setReference}
      />
    </>
  );
}