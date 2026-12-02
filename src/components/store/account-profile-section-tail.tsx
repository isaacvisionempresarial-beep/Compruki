import { AccountProfileSectionFeedback } from "@/components/store/account-profile-section-feedback";
import { AccountProfileSectionNotify } from "@/components/store/account-profile-section-notify";
import type { AccountProfileSectionFieldsProps } from "@/components/store/account-profile-section-fields-props";
type Props = Pick<AccountProfileSectionFieldsProps, "notifyMail" | "setNotifyMail" | "pending" | "error" | "message">;
export function AccountProfileSectionTail({ notifyMail, setNotifyMail, pending, error, message }: Props) {
  return (
    <>
      <AccountProfileSectionNotify notifyMail={notifyMail} setNotifyMail={setNotifyMail} />
      <AccountProfileSectionFeedback pending={pending} error={error} message={message} />
    </>
  );
}
