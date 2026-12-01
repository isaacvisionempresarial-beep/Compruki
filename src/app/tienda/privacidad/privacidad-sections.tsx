import Link from "next/link";
import { sections } from "@/app/tienda/privacidad/privacidad-content";

export function PrivacySections() {
  return (
    <section
      className="elevate-1 rounded-[14px] border border-line bg-card px-3.5 py-3.5"
      aria-labelledby="privacidad-lista"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Detalle</p>
      <h2 id="privacidad-lista" className="mt-0.5 text-sm font-semibold">
        Qué debes saber
      </h2>
      <ul className="mt-3 space-y-3">
        {sections.map((item) => (
          <li key={item.title} className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
            <p className="text-sm font-semibold">{item.title}</p>
            <p className="mt-1 text-sm leading-5 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-5 text-muted">
        Las reglas de compra (pago, envío, cancelación) están en{" "}
        <Link
          href="/tienda/condiciones"
          className="font-semibold text-accent-strong underline-offset-2 hover:underline"
        >
          Condiciones
        </Link>
        .
      </p>
    </section>
  );
}
