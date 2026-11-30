"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryFields({
  orderId,
  name,
  phone,
  documentId,
  department,
  city,
  address,
  reference,
  departments,
  cities,
  setName,
  setPhone,
  setDocumentId,
  setDepartment,
  setCity,
  setAddress,
  setReference,
  providerRef,
}: {
  orderId: string;
  name: string;
  phone: string;
  documentId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
  departments: string[];
  cities: string[];
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  setDocumentId: (value: string) => void;
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
}) {
  return (
    <>
      <label className="text-sm font-semibold" htmlFor={`entrega-nombre-${orderId}`}>
        Nombre de quien recibe
        <input id={`entrega-nombre-${orderId}`} name="customerName" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-celular-${orderId}`}>
        Celular
        <input id={`entrega-celular-${orderId}`} name="phone" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-cedula-${orderId}`}>
        Cédula de quien recibe
        <input id={`entrega-cedula-${orderId}`} name="document" inputMode="numeric" autoComplete="off" value={documentId} onChange={(event) => setDocumentId(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. Sale en el texto para Dropi y en la confirmación. No va en el mensaje de estado. El total guardado no cambia.
        </span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-departamento-${orderId}`}>
        Departamento
        <select
          id={`entrega-departamento-${orderId}`}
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
          {departments.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lista de Colombia. Opcional si el pedido entró sin él. Vacío: no se agrega. El total guardado no cambia.
        </span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-ciudad-${orderId}`}>
        Ciudad
        {department && cities.length > 0 ? (
          <select
            id={`entrega-ciudad-${orderId}`}
            name="city"
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={freightInput}
          >
            <option value="">Elegir</option>
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={`entrega-ciudad-${orderId}`}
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
      <label className="text-sm font-semibold" htmlFor={`entrega-direccion-${orderId}`}>
        Dirección
        <input id={`entrega-direccion-${orderId}`} name="address" autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted"></span>
      </label>
      <label className="text-sm font-semibold" htmlFor={`entrega-referencia-${orderId}`}>
        Barrio o referencia
        <input id={`entrega-referencia-${orderId}`} name="reference" autoComplete="off" value={reference} onChange={(event) => setReference(event.target.value)} className={freightInput} />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Opcional. Vacío: se quita. El cliente ve estos datos en su confirmación. Guardar aquí no cambia nada en Dropi.
          El total guardado no cambia.
          {providerRef ? " Si ya lo creaste allá, corrige también esa orden." : ""} Sin un cambio válido el botón
          queda bloqueado.
        </span>
      </label>
    </>
  );
}
