"use client";

import type { LookupOrderState } from "@/server/customer-lookup";
import { lookupInputClass } from "@/components/store/lookup-screen-shared";

export function LookupScreenForm({
  formAction,
  pending,
  number,
  setNumber,
  phone,
  setPhone,
  orderNumber,
  phoneNumber,
  canSearch,
  state,
}: {
  formAction: (payload: FormData) => void;
  pending: boolean;
  number: string;
  setNumber: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  orderNumber: string;
  phoneNumber: string;
  canSearch: boolean;
  state: LookupOrderState;
}) {
  return (
    <form
      action={formAction}
      className="store-rise elevate-1 space-y-2.5 rounded-[14px] border border-line bg-card px-3.5 py-3.5"
      style={{ animationDelay: "110ms" }}
      aria-labelledby="consulta-pedido"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</p>
      <h2 id="consulta-pedido" className="mt-0.5 text-sm font-semibold">
        Número y celular
      </h2>
      <ul className="grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2 text-xs leading-5 text-muted sm:grid-cols-2">
        <li>
          <span className="font-semibold text-ink">Número</span>
          <span className="mt-0.5 block">Empieza por P- (ej. P-2001).</span>
        </li>
        <li>
          <span className="font-semibold text-ink">Celular</span>
          <span className="mt-0.5 block">10 dígitos, inicia en 3. Debe coincidir.</span>
        </li>
      </ul>
      <div>
        <label htmlFor="number" className="mb-1 block text-sm font-semibold">
          Número del pedido
        </label>
        <input
          id="number"
          name="number"
          required
          autoComplete="off"
          inputMode="text"
          placeholder="P-2001"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          className={lookupInputClass}
        />
        <p className="mt-1 text-xs text-muted">Consultar no cobra ni cambia el total guardado.</p>
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
          Celular
        </label>
        <input
          id="phone"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={lookupInputClass}
        />
        <p className="mt-1 text-xs text-muted">
          El mismo de 10 dígitos que dejaste al pedir. Sin número y celular válidos el botón queda bloqueado. Consultar no
          cobra ni cambia el total guardado.
        </p>
      </div>
      {canSearch ? (
        <p className="text-sm leading-5 text-ink">
          Se abre {orderNumber} solo si el celular {phoneNumber} coincide. No cobra ni cambia el total guardado.
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          title="Consultar no cobra ni cambia el total guardado."
          disabled={pending || !canSearch}
          className={`inline-flex h-9 scroll-mb-24 sm:min-w-56 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Buscando…" : "Ver el pedido · no cobra"}
        </button>
      </nav>
    </form>
  );
}