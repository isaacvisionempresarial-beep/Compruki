"use client";
import { AccountProfileLinks } from "@/components/store/account-profile-links";
import { AccountProfileSectionForm } from "@/components/store/account-profile-section-form";
import { AccountProfileSectionHeader } from "@/components/store/account-profile-section-header";
export function AccountProfileSection({ displayName, email, phone, emailOrderUpdates }: { displayName: string; email: string; phone: string; emailOrderUpdates: boolean; }) {
  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-3.5 py-3.5 sm:px-4">
      <AccountProfileSectionHeader email={email} />
      <AccountProfileSectionForm displayName={displayName} phone={phone} emailOrderUpdates={emailOrderUpdates} />
      <AccountProfileLinks />
    </section>
  );
}
