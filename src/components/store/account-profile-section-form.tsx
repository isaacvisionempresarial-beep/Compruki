"use client";
import { AccountProfileSectionFields } from "@/components/store/account-profile-section-fields";
import { useAccountProfileState } from "@/components/store/use-account-profile-state";
export function AccountProfileSectionForm({ displayName, phone, emailOrderUpdates }: { displayName: string; phone: string; emailOrderUpdates: boolean }) {
  const { state, action, pending, nameValue, setNameValue, phoneValue, setPhoneValue, notifyMail, setNotifyMail } = useAccountProfileState(displayName, phone, emailOrderUpdates);
  return (
    <form action={action} className="mt-3 grid gap-2.5">
      <AccountProfileSectionFields nameValue={nameValue} setNameValue={setNameValue} phoneValue={phoneValue} setPhoneValue={setPhoneValue}
        notifyMail={notifyMail} setNotifyMail={setNotifyMail} pending={pending} error={state.error} message={state.message} />
    </form>
  );
}
