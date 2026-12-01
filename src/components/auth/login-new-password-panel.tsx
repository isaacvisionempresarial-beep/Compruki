"use client";

import { useState, useActionState } from "react";
import { LoginNewPasswordPanelFields } from "@/components/auth/login-new-password-panel-fields";
import {
  LoginNewPasswordBack,
  LoginNewPasswordSubmit,
} from "@/components/auth/login-new-password-panel-footer";
import { updatePassword, type UpdatePasswordState } from "@/server/auth";

export function LoginNewPasswordPanel({ onBack }: { onBack: () => void }) {
  const [state, formAction, pending] = useActionState(updatePassword, {
    error: null,
    ok: false,
  } satisfies UpdatePasswordState);
  const [email, setEmail] = useState("isaacvisionempresarial@gmail.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const canSave = password.length >= 8 && password === confirm;

  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Equipo COMPRUKÍ</p>
      <h1 className="store-display mt-1 text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">
        Nueva contraseña
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">
        Con el enlace basta la clave nueva. Si no, escribe también la actual.
      </p>

      <form action={formAction} className="mt-5 space-y-3.5">
        <LoginNewPasswordPanelFields
          email={email}
          setEmail={setEmail}
          currentPassword={currentPassword}
          setCurrentPassword={setCurrentPassword}
          password={password}
          setPassword={setPassword}
          confirm={confirm}
          setConfirm={setConfirm}
          visible={visible}
          setVisible={setVisible}
        />
        {state.error ? (
          <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
            {state.error}
          </p>
        ) : null}
        <LoginNewPasswordSubmit canSave={canSave} pending={pending} />
      </form>
      <LoginNewPasswordBack onBack={onBack} />
    </>
  );
}
