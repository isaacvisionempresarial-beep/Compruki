"use client";

import { LoginNewPasswordPanelCurrent } from "@/components/auth/login-new-password-panel-current";
import { LoginNewPasswordPanelNext } from "@/components/auth/login-new-password-panel-next";

type Setter = (value: string) => void;
export function LoginNewPasswordPanelFields({
  email, setEmail, currentPassword, setCurrentPassword, password, setPassword, confirm, setConfirm, visible, setVisible,
}: {
  email: string; setEmail: Setter; currentPassword: string; setCurrentPassword: Setter;
  password: string; setPassword: Setter; confirm: string; setConfirm: Setter;
  visible: boolean; setVisible: (value: boolean | ((current: boolean) => boolean)) => void;
}) {
  return (
    <>
      <LoginNewPasswordPanelCurrent
        email={email} setEmail={setEmail} currentPassword={currentPassword}
        setCurrentPassword={setCurrentPassword} visible={visible}
      />
      <LoginNewPasswordPanelNext
        password={password} setPassword={setPassword} confirm={confirm} setConfirm={setConfirm}
        visible={visible} setVisible={setVisible}
      />
    </>
  );
}
