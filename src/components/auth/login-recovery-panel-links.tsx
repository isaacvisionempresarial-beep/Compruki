import Link from "next/link";
export function LoginRecoveryPanelLinks({ onBack }: { onBack: () => void }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
      <Link href="/ingresar?modo=nueva-clave" target="_self" title="Abrirla no guarda la contraseña ni cobra." className="font-semibold text-accent-strong hover:underline">Ya tengo el enlace</Link>
      <button type="button" title="Volver no envía el enlace ni cobra." className="font-semibold text-muted hover:text-ink" onClick={onBack}>Volver</button>
    </div>
  );
}
