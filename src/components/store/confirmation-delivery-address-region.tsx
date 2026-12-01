import { selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";
import { ConfirmationDeliveryCityField } from "@/components/store/confirmation-delivery-city-field";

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
      <ConfirmationDeliveryField
        label="Departamento"
        htmlFor="department"
        hint={
          department.trim()
            ? "Lista de Colombia. No es la ciudad. El total guardado no cambia."
            : "Opcional. Lista de Colombia. La tienda puede confirmar sin él. El total guardado no cambia."
        }
      >
        <select
          id="department"
          name="department"
          autoComplete="address-level1"
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            setCity("");
          }}
          className={selectClass}
        >
          <option value="">Sin departamento</option>
          {departments.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </ConfirmationDeliveryField>
      <ConfirmationDeliveryCityField
        department={department}
        city={city}
        setCity={setCity}
        cities={cities}
      />
    </>
  );
}
