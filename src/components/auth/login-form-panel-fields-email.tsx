"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";

export function LoginFormPanelFieldsEmail({ hasError }: { hasError: boolean }) {
  return (
    <LoginField label="Correo" htmlFor="email">
      <input id="email" name="email" type="email" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false}
        required defaultValue="" aria-invalid={hasError ? true : undefined} aria-describedby={hasError ? "login-error" : undefined} className={inputClass} />
    </LoginField>
  ); }
