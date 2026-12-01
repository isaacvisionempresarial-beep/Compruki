import { CheckoutDeliveryPlaceAddressFields } from "@/components/store/checkout-delivery-place-address-fields";
import { CheckoutDeliveryPlaceRegionFields } from "@/components/store/checkout-delivery-place-region-fields";

export function CheckoutDeliveryPlaceFields({
  department,
  setDepartment,
  city,
  setCity,
  address,
  setAddress,
  reference,
  setReference,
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
  cities: readonly string[];
}) {
  return (
    <>
      <p className="col-span-12 mt-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dónde</p>
      <CheckoutDeliveryPlaceRegionFields
        department={department}
        setDepartment={setDepartment}
        city={city}
        setCity={setCity}
        cities={cities}
      />
      <CheckoutDeliveryPlaceAddressFields
        address={address}
        setAddress={setAddress}
        reference={reference}
        setReference={setReference}
      />
    </>
  );
}
