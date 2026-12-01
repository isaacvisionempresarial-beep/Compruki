"use client";

export function LoginNewPasswordSubmit({
  canSave,
  pending,
}: {
  canSave: boolean;
  pending: boolean;
}) {
  return (
    <>
      <p className="text-xs leading-5 text-muted">
        {canSave ? "Al guardar entrarás al panel." : "Mínimo 8 caracteres y que coincidan."}
      </p>
      <button
        type="submit"
        title="Guardarla no cobra ni cambia pedidos."
        disabled={!canSave || pending}
        className="inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-on-dark hover:bg-primary-soft active:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-55"
      >
        {pending ? "Guardando…" : "Guardar y entrar"}
      </button>
    </>
  );
}

export function LoginNewPasswordBack({ onBack }: { onBack: () => void }) {
  return (
    <div className="mt-4 text-sm">
      <button
        type="button"
        title="Volver no guarda la contraseña ni cobra."
        className="font-semibold text-muted hover:text-ink"
        onClick={onBack}
      >
        Volver a iniciar sesión
      </button>
    </div>
  );
}
