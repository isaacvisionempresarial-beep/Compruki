"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";

export function LoginNewPasswordPanelCurrent({
  email,
  setEmail,
  currentPassword,
  setCurrentPassword,
  visible,
}: {
  email: string;
  setEmail: (value: string) => void;
  currentPassword: string;
  setCurrentPassword: (value: string) => void;
  visible: boolean;
}) {
  return (
    <>
      <LoginField label="Correo" htmlFor="new-email">
        <input
          id="new-email"
          title="Escribirlo no guarda la contraseña ni cobra."
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
        />
      </LoginField>

      <LoginField label="Contraseña actual (opcional)" htmlFor="current-password">
        <input
          id="current-password"
          title="Escribirla no guarda la contraseña ni cobra."
          name="currentPassword"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          className={inputClass}
        />
      </LoginField>
    </>
  );
}
