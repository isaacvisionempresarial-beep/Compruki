"use client";
import { LoginNewPasswordPanelCurrent } from "@/components/auth/login-new-password-panel-current";
import { LoginNewPasswordPanelNext } from "@/components/auth/login-new-password-panel-next";
type Setter = (value: string) => void;
type Props = { email: string; setEmail: Setter; currentPassword: string; setCurrentPassword: Setter; password: string; setPassword: Setter;
  confirm: string; setConfirm: Setter; visible: boolean; setVisible: (value: boolean | ((current: boolean) => boolean)) => void };
export function LoginNewPasswordPanelFields(props: Props) {
  return (
    <>
      <LoginNewPasswordPanelCurrent {...props} />
      <LoginNewPasswordPanelNext {...props} />
    </>
  );
}
