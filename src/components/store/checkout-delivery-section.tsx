import {
  colombiaDepartments,
  Field,
  inputClass,
  inputCompactClass,
  selectCompactClass,
} from "@/components/store/checkout-screen-shared";

export function CheckoutDeliverySection({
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
  cities,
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
  cities: readonly string[];
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5" aria-labelledby="entrega-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Entrega</p>
      <h2 id="entrega-titulo" className="mt-0.5 text-sm font-semibold">
        Quién recibe
      </h2>
      <div className="mt-2 grid grid-cols-12 gap-x-2 gap-y-2">
        <p className="col-span-12 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Persona</p>
        <div className="col-span-12">
          <Field label="Nombre" htmlFor="customerName">
            <input
              id="customerName"
              title="Escribirlo no confirma el pedido ni cobra."
              name="customerName"
              required
              autoComplete="name"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="col-span-6 sm:col-span-4 lg:col-span-3">
          <Field label="Celular" htmlFor="phone" hint="10 dígitos · inicia en 3">
            <input
              id="phone"
              title="Escribirlo no confirma el pedido ni cobra."
              name="phone"
              required
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={inputCompactClass}
            />
          </Field>
        </div>
        <div className="col-span-6 sm:col-span-4 lg:col-span-3">
          <Field label="Cédula" htmlFor="document" hint="Opcional">
            <input
              id="document"
              title="Escribirlo no confirma el pedido ni cobra."
              name="document"
              inputMode="numeric"
              autoComplete="off"
              value={documentId}
              onChange={(event) => setDocumentId(event.target.value)}
              className={inputCompactClass}
            />
          </Field>
        </div>

        <p className="col-span-12 mt-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dónde</p>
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
        <div className="col-span-12 sm:col-span-8 lg:col-span-7">
          <Field label="Dirección" htmlFor="address">
            <input
              id="address"
              title="Escribirla no confirma el pedido ni cobra."
              name="address"
              required
              autoComplete="street-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="col-span-12 sm:col-span-4 lg:col-span-5">
          <Field label="Barrio / ref." htmlFor="reference" hint="Opcional">
            <input
              id="reference"
              title="Escribirla no confirma el pedido ni cobra."
              name="reference"
              autoComplete="off"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
      </div>
    </section>
  );
}