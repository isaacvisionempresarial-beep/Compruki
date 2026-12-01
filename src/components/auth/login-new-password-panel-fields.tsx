"use client";

import { LoginNewPasswordPanelCurrent } from "@/components/auth/login-new-password-panel-current";
import { LoginNewPasswordPanelNext } from "@/components/auth/login-new-password-panel-next";

export function LoginNewPasswordPanelFields({
  email,
  setEmail,
  currentPassword,
  setCurrentPassword,
  password,
  setPassword,
  confirm,
  setConfirm,
  visible,
  setVisible,
}: {
  email: string;
  setEmail: (value: string) => void;
  currentPassword: string;
  setCurrentPassword: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  confirm: string;
  setConfirm: (value: string) => void;
  visible: boolean;
  setVisible: (value: boolean | ((current: boolean) => boolean)) => void;
}) {
  return (
    <>
      <LoginNewPasswordPanelCurrent
        email={email}
        setEmail={setEmail}
        currentPassword={currentPassword}
        setCurrentPassword={setCurrentPassword}
        visible={visible}
      />
      <LoginNewPasswordPanelNext
        password={password}
        setPassword={setPassword}
        confirm={confirm}
        setConfirm={setConfirm}
        visible={visible}
        setVisible={setVisible}
      />
    </>
  );
}
