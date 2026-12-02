"use client";

import { useState } from "react";
import { LoginFormPanelFieldsEmail } from "@/components/auth/login-form-panel-fields-email";
import { LoginFormPanelFieldsFooter } from "@/components/auth/login-form-panel-fields-footer";
import { LoginFormPanelFieldsPassword } from "@/components/auth/login-form-panel-fields-password";
import { LoginFormPanelFieldsSubmit } from "@/components/auth/login-form-panel-fields-submit";

export function LoginFormPanelFieldsBody({ error, pending, onRecover }: { error: string | null; pending: boolean; onRecover: () => void }) {
  const [visible, setVisible] = useState(false);
  return (<>
      <LoginFormPanelFieldsEmail hasError={Boolean(error)} /><LoginFormPanelFieldsPassword visible={visible} onToggleVisible={() => setVisible((current) => !current)} hasError={Boolean(error)} />
      {error ? <p id="login-error" role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">{error}</p> : null}
      <LoginFormPanelFieldsSubmit pending={pending} /><LoginFormPanelFieldsFooter onRecover={onRecover} />
    </>);
}
