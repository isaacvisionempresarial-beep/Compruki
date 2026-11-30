"use client";

import { useMemo } from "react";
import { citiesForDepartment, listColombiaDepartments } from "@/lib/colombia-places";
import { fieldClass, selectClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

const colombiaDepartments = listColombiaDepartments();

export function ConfirmationDeliveryAddress({
  customerName,
  setCustomerName,
  phone,
  setPhone,
  documentId,
  setDocumentId,
  department,
  setDepartment,
  city,
  setCity,
  address,
  setAddress,
  reference,
  setReference,
}: {
  customerName: string;
  setCustomerName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  documentId: string;
  setDocumentId: (value: string) => void;
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  reference: string;
  setReference: (value: string) => void;
}) {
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

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <ConfirmationDeliveryField label="Nombre de quien recibe" htmlFor="customerName" hint="">
          <input
            id="customerName"
            name="customerName"
            required
            autoComplete="name"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            className={fieldClass}
          />
        </ConfirmationDeliveryField>
      </div>
      <ConfirmationDeliveryField label="Celular" htmlFor="phone" hint="10 dígitos, empieza por 3. El total guardado no cambia.">
        <input
          id="phone"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={fieldClass}
        />
      </ConfirmationDeliveryField>
      <ConfirmationDeliveryField
        label="Cédula de quien recibe"
        htmlFor="document"
        hint="Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. El total guardado no cambia."
      >
        <input
          id="document"
          name="document"
          inputMode="numeric"
          autoComplete="off"
          value={documentId}
          onChange={(event) => setDocumentId(event.target.value)}
          className={fieldClass}
        />
      </ConfirmationDeliveryField>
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
    </div>
  );
}