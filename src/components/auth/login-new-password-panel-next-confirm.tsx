"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";

export function LoginNewPasswordConfirmField({
  confirm,
  setConfirm,
  visible,
}: {
  confirm: string;
  setConfirm: (value: string) => void;
  visible: boolean;
}) {
  return (
    <LoginField label="Confirmar" htmlFor="confirm-password">
      <input
        id="confirm-password"
        title="Escribirla no guarda la contraseña ni cobra."
        name="confirm"
        type={visible ? "text" : "password"}
        autoComplete="new-password"
        required
        minLength={8}
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        className={inputClass}
      />
    </LoginField>
  );
}
