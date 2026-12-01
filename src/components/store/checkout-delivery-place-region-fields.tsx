import {
  colombiaDepartments,
  Field,
  selectCompactClass,
} from "@/components/store/checkout-screen-shared";

export function CheckoutDeliveryPlaceRegionFields({
  department,
  setDepartment,
  city,
  setCity,
  cities,
}: {
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  cities: readonly string[];
}) {
  return (
    <>
      <div className="col-span-6 sm:col-span-4 lg:col-span-3">
        <Field label="Departamento" htmlFor="department">
          <select
            id="department"
            title="Elegirlo no confirma el pedido ni cobra."
            name="department"
            required
            autoComplete="address-level1"
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value);
              setCity("");
            }}
            className={selectCompactClass}
          >
            <option value="">Elegir</option>
            {colombiaDepartments.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="col-span-6 sm:col-span-4 lg:col-span-3">
        <Field label="Ciudad" htmlFor="city">
          <select
            id="city"
            title="Elegirla no confirma el pedido ni cobra."
            name="city"
            required
            autoComplete="address-level2"
            value={city}
            disabled={!department || cities.length === 0}
            onChange={(event) => setCity(event.target.value)}
            className={selectCompactClass}
          >
            <option value="">{department ? "Elegir" : "Departamento primero"}</option>
            {cities.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </Field>
      </div>
    </>
  );
}
