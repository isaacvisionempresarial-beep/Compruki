import { inputClass, LoginField } from "@/components/auth/login-screen-shared";

export function LoginFormPanelFieldsPassword({
  visible,
  onToggleVisible,
  hasError,
}: {
  visible: boolean;
  onToggleVisible: () => void;
  hasError: boolean;
}) {
  return (
    <LoginField label="Contraseña" htmlFor="password">
      <div className="relative">
        <input
          id="password"
          title="Escribirla no cobra ni cambia pedidos."
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          required
          defaultValue=""
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? "login-error" : undefined}
          className={`${inputClass} pr-20`}
        />
        <button
          type="button"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-[8px] px-2 py-1 text-xs font-semibold text-accent-strong hover:bg-accent-tint"
          aria-pressed={visible}
          title="Mostrarla u ocultarla no cobra ni cambia pedidos."
          onClick={onToggleVisible}
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
    </LoginField>
  );
}
