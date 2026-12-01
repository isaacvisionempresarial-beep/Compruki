import { fieldClass, selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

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
      {department && cities.length > 0 ? (
        <select
          id="city"
          name="city"
          required
          autoComplete="address-level2"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className={selectClass}
        >
          <option value="">Elegir</option>
          {cities.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      ) : (
        <input
          id="city"
          name="city"
          required
          autoComplete="address-level2"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className={fieldClass}
        />
      )}
    </ConfirmationDeliveryField>
  );
}
