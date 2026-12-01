"use client";
import { AccountProfileLinks } from "@/components/store/account-profile-links";
import { AccountProfileSectionFields } from "@/components/store/account-profile-section-fields";
import { AccountProfileSectionHeader } from "@/components/store/account-profile-section-header";
import { useAccountProfileState } from "@/components/store/use-account-profile-state";
export function AccountProfileSection({ displayName, email, phone, emailOrderUpdates }: { displayName: string; email: string; phone: string; emailOrderUpdates: boolean; }) {
  const { state, action, pending, nameValue, setNameValue, phoneValue, setPhoneValue, notifyMail, setNotifyMail } = useAccountProfileState(displayName, phone, emailOrderUpdates);
  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-3.5 py-3.5 sm:px-4">
      <AccountProfileSectionHeader email={email} />
      <form action={action} className="mt-3 grid gap-2.5">
        <AccountProfileSectionFields nameValue={nameValue} setNameValue={setNameValue} phoneValue={phoneValue} setPhoneValue={setPhoneValue}
          notifyMail={notifyMail} setNotifyMail={setNotifyMail} pending={pending} error={state.error} message={state.message} />
      </form>
      <AccountProfileLinks />
    </section>
  );
}
