"use client";

import { useActionState, useMemo, useState, type ReactNode } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { customerDeliveryPreviewText, validateDelivery, type CustomerOrder } from "@/lib/store-order";
import { correctCustomerDeliveryAction } from "@/server/customer-lookup";
import {
  deliveryInitial,
  fieldClass,
  selectClass,
} from "@/components/store/confirmation-shared";

const colombiaDepartments = listColombiaDepartments();

export function CustomerDelivery({ order, token }: { order: CustomerOrder; token: string }) {
  const [state, action, pending] = useActionState(correctCustomerDeliveryAction, deliveryInitial);
  const [customerName, setCustomerName] = useState(order.customerName);
  const [phone, setPhone] = useState(order.phone);
  const [documentId, setDocumentId] = useState(order.document);
  const [department, setDepartment] = useState(order.department);
  const [city, setCity] = useState(order.city);
  const [address, setAddress] = useState(order.address);
  const [reference, setReference] = useState(order.reference);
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
    customerName,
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
      ? customerDeliveryPreviewText({
          number: order.number,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
          lines: order.lines,
          total: order.total,
        })
      : null;

  return (
    <form action={action} className="elevate-1 space-y-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 className="mt-0.5 text-sm font-semibold">Entrega</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Nombre de quien recibe" htmlFor="customerName" hint="">
            <input id="customerName" name="customerName" required autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} className={fieldClass} />
          </Field>
        </div>
        <Field label="Celular" htmlFor="phone" hint="10 dígitos, empieza por 3. El total guardado no cambia.">
          <input id="phone" name="phone" required inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={fieldClass} />
        </Field>
        <Field label="Cédula de quien recibe" htmlFor="document" hint="Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. El total guardado no cambia.">
          <input id="document" name="document" inputMode="numeric" autoComplete="off" value={documentId} onChange={(event) => setDocumentId(event.target.value)} className={fieldClass} />
        </Field>
        <Field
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
        </Field>
        <Field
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
        </Field>
        <div className="sm:col-span-2">
          <Field label="Dirección" htmlFor="address" hint="">
            <input id="address" name="address" required autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} className={fieldClass} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            label="Barrio o referencia"
            htmlFor="reference"
            hint="Opcional. Vacío: se quita. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
          >
            <input id="reference" name="reference" autoComplete="off" value={reference} onChange={(event) => setReference(event.target.value)} className={fieldClass} />
          </Field>
        </div>
      </div>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <p className="mt-0.5 text-sm font-semibold">Pago contra entrega</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Guardar la entrega no cobra. El total guardado no cambia. Pagas al recibir.</p>
      {previewText ? (
        <details>
          <summary className="cursor-pointer">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa al guardar</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
          <p className="mt-2 text-sm leading-5 whitespace-pre-line text-muted">{previewText}</p>
        </details>
      ) : null}
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardar la entrega no cobra. El total guardado no cambia."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : "Guardar entrega"}
        </button>
      </nav>
    </form>
  );
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
