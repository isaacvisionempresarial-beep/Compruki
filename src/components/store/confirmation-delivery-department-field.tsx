import { selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

export function ConfirmationDeliveryDepartmentField({
  department,
  setDepartment,
  setCity,
  departments,
}: {
  department: string;
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  departments: string[];
}) {
  return (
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
  );
}
