import Link from "next/link";

export function LoginFormPanelFieldsFooter({ onRecover }: { onRecover: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line/80 pt-4 text-sm">
      <Link
        href="/ingresar?modo=nueva-clave"
        target="_self"
        className="font-semibold text-accent-strong hover:underline"
      >
        Cambiar contraseña
      </Link>
      <button
        type="button"
        title="Abrirlo no envía el enlace ni cobra."
        className="font-semibold text-muted hover:text-ink"
        onClick={onRecover}
      >
        Olvidé mi acceso
      </button>
    </div>
  );
}
