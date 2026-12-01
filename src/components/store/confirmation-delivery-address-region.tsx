import { fieldClass, selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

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
    </>
  );
}