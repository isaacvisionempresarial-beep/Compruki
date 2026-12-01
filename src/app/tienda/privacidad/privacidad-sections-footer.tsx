import Link from "next/link";

export function PrivacySectionsFooter() {
  return (
    <p className="mt-3 text-xs leading-5 text-muted">
      Las reglas de compra (pago, envío, cancelación) están en{" "}
      <Link href="/tienda/condiciones" className="font-semibold text-accent-strong underline-offset-2 hover:underline">
        Condiciones
      </Link>
      .
    </p>
  );
}
