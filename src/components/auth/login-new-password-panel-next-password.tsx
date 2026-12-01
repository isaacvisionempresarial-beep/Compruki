"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";

export function LoginNewPasswordPanelNextPassword({
  password,
  setPassword,
  visible,
  setVisible,
}: {
  password: string;
  setPassword: (value: string) => void;
  visible: boolean;
  setVisible: (value: boolean | ((current: boolean) => boolean)) => void;
}) {
  return (
    <LoginField label="Nueva contraseña" htmlFor="new-password">
      <div className="relative">
        <input
          id="new-password"
          title="Escribirla no guarda la contraseña ni cobra."
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={`${inputClass} pr-20`}
        />
        <button
          type="button"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-[8px] px-2 py-1 text-xs font-semibold text-accent-strong hover:bg-accent-tint"
          aria-pressed={visible}
          title="Mostrarla u ocultarla no cobra ni cambia pedidos."
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
    </LoginField>
  );
}
