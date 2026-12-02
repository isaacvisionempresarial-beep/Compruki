"use client";
import { AccountField, fieldClass } from "@/components/store/account-screen-shared";
import { AccountProfileSectionTail } from "@/components/store/account-profile-section-tail";
import type { AccountProfileSectionFieldsProps } from "@/components/store/account-profile-section-fields-props";
export function AccountProfileSectionFields({ nameValue, setNameValue, phoneValue, setPhoneValue, notifyMail, setNotifyMail, pending, error, message }: AccountProfileSectionFieldsProps) {
  return (
    <>
      <AccountField label="Nombre" htmlFor="prof-name"><input id="prof-name" name="name" value={nameValue} onChange={(event) => setNameValue(event.target.value)} className={fieldClass} /></AccountField>
      <AccountField label="Celular" htmlFor="prof-phone" hint="10 dígitos, opcional."><input id="prof-phone" name="phone" inputMode="tel" value={phoneValue} onChange={(event) => setPhoneValue(event.target.value)} className={fieldClass} /></AccountField>
      <AccountProfileSectionTail notifyMail={notifyMail} setNotifyMail={setNotifyMail} pending={pending} error={error} message={message} />
    </>
  );
}
