import { fieldClass, selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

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
      <div className="sm:col-span-2">
        <ConfirmationDeliveryField label="Dirección" htmlFor="address" hint="">
          <input
            id="address"
            name="address"
            required
            autoComplete="street-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            className={fieldClass}
          />
        </ConfirmationDeliveryField>
      </div>
      <div className="sm:col-span-2">
        <ConfirmationDeliveryField
          label="Barrio o referencia"
          htmlFor="reference"
          hint="Opcional. Vacío: se quita. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
        >
          <input
            id="reference"
            name="reference"
            autoComplete="off"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            className={fieldClass}
          />
        </ConfirmationDeliveryField>
      </div>
    </>
  );
}