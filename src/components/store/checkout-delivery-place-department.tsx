import {
  colombiaDepartments,
  Field,
  selectCompactClass,
} from "@/components/store/checkout-screen-shared";

export function CheckoutDeliveryPlaceDepartment({
  department,
  setDepartment,
  setCity,
}: {
  department: string;
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
}) {
  return (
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
  );
}
