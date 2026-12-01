import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";
import { ConfirmationDeliveryCityControl } from "@/components/store/confirmation-delivery-city-control";

export function ConfirmationDeliveryCityField({
  department,
  city,
  setCity,
  cities,
}: {
  department: string;
  city: string;
  setCity: (value: string) => void;
  cities: string[];
}) {
  return (
    <ConfirmationDeliveryField
      label="Ciudad"
      htmlFor="city"
      hint={department ? "Municipios del departamento. El total guardado no cambia." : "Con departamento, la lista se filtra."}
    >
      <ConfirmationDeliveryCityControl
        department={department}
        city={city}
        setCity={setCity}
        cities={cities}
      />
    </ConfirmationDeliveryField>
  );
}
