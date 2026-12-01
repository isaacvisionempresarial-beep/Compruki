"use client";

export function OrderSupportDraftBodyActionsFeedback({
  copied,
  waHref,
}: {
  copied: "ok" | "fail" | null;
  waHref: string | null;
}) {
  return (
    <>
      {!waHref ? (
        <p className="text-xs text-muted">
          Sin celular válido (10 dígitos que empiecen en 3) no se arma el enlace de WhatsApp.
        </p>
      ) : null}
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni se resuelve.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </>
  );
}