"use client";
import { LoginNewPasswordConfirmField } from "@/components/auth/login-new-password-panel-next-confirm";
import { LoginNewPasswordPanelNextPassword } from "@/components/auth/login-new-password-panel-next-password";
export function LoginNewPasswordFields({ password, setPassword, confirm, setConfirm, visible, setVisible }: {
  password: string; setPassword: (value: string) => void; confirm: string; setConfirm: (value: string) => void;
  visible: boolean; setVisible: (value: boolean | ((current: boolean) => boolean)) => void }) {
  return (
    <>
      <LoginNewPasswordPanelNextPassword password={password} setPassword={setPassword} visible={visible} setVisible={setVisible} />
      <LoginNewPasswordConfirmField confirm={confirm} setConfirm={setConfirm} visible={visible} />
    </>
  );
}
