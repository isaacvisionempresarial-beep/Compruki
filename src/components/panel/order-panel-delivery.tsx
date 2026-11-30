"use client";

import { useActionState, useMemo, useState } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { phonesMatchLast10 } from "@/lib/crm-contacts";
import { dropiHandoffText, validateDelivery, validateDepartment, type StoreOrder } from "@/lib/store-order";
import { saveClosedDepartmentAction, saveDeliveryAction } from "@/server/store-actions";
import { FormTools, freightInput, initialState } from "@/components/panel/order-panel-shared";

const colombiaDepartments = listColombiaDepartments();

export function ClosedDepartmentForm({ order }: { order: StoreOrder }) {
  const [department, setDepartment] = useState("");
  const [departmentState, departmentAction, departmentPending] = useActionState(saveClosedDepartmentAction, initialState);
  const canSave = validateDepartment(department, true) === null;
  const nextDepartment = canSave ? department.trim().replace(/\s+/g, " ") : "";
  const previewText = canSave ? dropiHandoffText({ ...order, department: nextDepartment }) : null;

  return (
    <form action={departmentAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cerrado</p>
      <label className="text-sm font-semibold" htmlFor={`departamento-cerrado-${order.id}`}>
        Departamento
        <select
          id={`departamento-cerrado-${order.id}`}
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
      {departmentState.orderId === order.id && departmentState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {departmentState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
         
          disabled={departmentPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            departmentPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Anotar departamento
        </button>
      </FormTools>
    </form>
  );
}

export function DeliveryForm({ order }: { order: StoreOrder }) {
  const [name, setName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document ?? "");
  const [city, setCity] = useState(order.city);
  const [department, setDepartment] = useState(order.department ?? "");
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);
  const deliveryKey = `${order.customerName}|${order.phone}|${order.document ?? ""}|${order.city}|${order.department ?? ""}|${order.address}|${order.reference}`;
  const [syncedDelivery, setSyncedDelivery] = useState(deliveryKey);
  if (deliveryKey !== syncedDelivery) {
    setSyncedDelivery(deliveryKey);
    setName(order.customerName);
    setPhone(order.phone);
    setDocumentId(order.document ?? "");
    setCity(order.city);
    setDepartment(order.department ?? "");
    setAddress(order.address);
    setReference(order.reference);
  }
  const [deliveryState, deliveryAction, deliveryPending] = useActionState(saveDeliveryAction, initialState);
  const departments = useMemo(() => {
    const listed = [...colombiaDepartments];
    if (department && !listed.includes(department)) listed.unshift(department);
    return listed;
  }, [department]);
  const cities = useMemo(() => {
    const listed = [...citiesForDepartment(department)];
    if (city && !listed.includes(city)) listed.unshift(city);
    return listed;
  }, [department, city]);

  const checked = validateDelivery({
    customerName: name,
    phone,
    city,
    department,
    address,
    reference,
    document: documentId,
  });
  const draft = checked.value;
  const unchanged =
    Boolean(draft) &&
    draft!.customerName === order.customerName &&
    draft!.phone === order.phone &&
    draft!.city === order.city &&
    draft!.department === (order.department ?? "") &&
    draft!.address === order.address &&
    draft!.reference === order.reference &&
    draft!.document === (order.document ?? "");
  const canSave = Boolean(draft) && !unchanged;
  const previewText =
    canSave && draft
      ? dropiHandoffText({
          ...order,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
        })
      : null;

  return (
    <form action={deliveryAction} className="mt-3 grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Corrección</p>
      <p className="mt-0.5 text-sm font-semibold">Corregir entrega</p>
      <label className="text-sm font-semibold" htmlFor={`entrega-nombre-${order.id}`}>
        Nombre de quien recibe
        <input id={`entrega-nombre-${order.id}`} name="customerName" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-celular-${order.id}`}>
        Celular
        <input id={`entrega-celular-${order.id}`} name="phone" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-cedula-${order.id}`}>
        Cédula de quien recibe
        <input id={`entrega-cedula-${order.id}`} name="document" inputMode="numeric" autoComplete="off" value={documentId} onChange={(event) => setDocumentId(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. Sale en el texto para Dropi y en la confirmación. No va en el mensaje de estado. El total guardado no cambia.
        </span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-departamento-${order.id}`}>
        Departamento
        <select
          id={`entrega-departamento-${order.id}`}
          name="department"
          autoComplete="address-level1"
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            setCity("");
          }}
          className={freightInput}
        >
          <option value="">Sin departamento</option>
          {departments.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lista de Colombia. Opcional si el pedido entró sin él. Vacío: no se agrega. El total guardado no cambia.
        </span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-ciudad-${order.id}`}>
        Ciudad
        {department && cities.length > 0 ? (
          <select
            id={`entrega-ciudad-${order.id}`}
            name="city"
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={freightInput}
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
            id={`entrega-ciudad-${order.id}`}
            name="city"
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={freightInput}
          />
        )}
        <span className="mt-1 block font-normal leading-5 text-muted">
          {department ? "Municipios del departamento. El total guardado no cambia." : "Con departamento, la lista se filtra."}
        </span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-direccion-${order.id}`}>
        Dirección
        <input id={`entrega-direccion-${order.id}`} name="address" autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-referencia-${order.id}`}>
        Barrio o referencia
        <input id={`entrega-referencia-${order.id}`} name="reference" autoComplete="off" value={reference} onChange={(event) => setReference(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Opcional. Vacío: se quita. El cliente ve estos datos en su confirmación. Guardar aquí no cambia nada en Dropi.
          El total guardado no cambia.
          {order.providerRef ? " Si ya lo creaste allá, corrige también esa orden." : ""} Sin un cambio válido el botón
          queda bloqueado.
        </span>
      </label>
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si guardas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
        </p>
      ) : null}
      {deliveryState.orderId === order.id && deliveryState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {deliveryState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={deliveryPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            deliveryPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {deliveryPending ? "Guardando…" : "Guardar entrega"}
        </button>
      </FormTools>
    </form>
  );
}
