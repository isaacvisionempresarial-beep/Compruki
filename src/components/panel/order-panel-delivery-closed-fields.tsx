import { freightInput } from "@/components/panel/order-panel-shared";

export function ClosedDepartmentFormFields({
  orderId,
  department,
  setDepartment,
  colombiaDepartments,
  previewText,
}: {
  orderId: string;
  department: string;
  setDepartment: (value: string) => void;
  colombiaDepartments: readonly string[];
  previewText: string | null;
}) {
  return (
    <>
      <label className="text-sm font-semibold" htmlFor={`departamento-cerrado-${orderId}`}>
        Departamento
        <select
          id={`departamento-cerrado-${orderId}`}
          name="department"
          autoComplete="address-level1"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className={freightInput}
        >
          <option value="">Elegir</option>
          {colombiaDepartments.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lista de Colombia. No es la ciudad. Vacío no se guarda: el botón queda bloqueado. Sale en el texto para Dropi.
          No cambia el estado ni el cobro. El total guardado no cambia.
        </span>
      </label>
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si anotas el departamento, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
        </p>
      ) : null}
    </>
  );
}
