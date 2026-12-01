"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";
import { LoginNewPasswordPanelNextPassword } from "@/components/auth/login-new-password-panel-next-password";

export function LoginNewPasswordFields({
  password,
  setPassword,
  confirm,
  setConfirm,
  visible,
  setVisible,
}: {
  password: string;
  setPassword: (value: string) => void;
  confirm: string;
  setConfirm: (value: string) => void;
  visible: boolean;
  setVisible: (value: boolean | ((current: boolean) => boolean)) => void;
}) {
  return (
    <>
      <LoginNewPasswordPanelNextPassword
        password={password}
        setPassword={setPassword}
        visible={visible}
        setVisible={setVisible}
      />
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
    </>
  );
}
