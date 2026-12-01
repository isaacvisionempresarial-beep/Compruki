export type AccountProfileSectionFieldsProps = {
  nameValue: string;
  setNameValue: (value: string) => void;
  phoneValue: string;
  setPhoneValue: (value: string) => void;
  notifyMail: boolean;
  setNotifyMail: (value: boolean) => void;
  pending: boolean;
  error: string | null;
  message: string | null;
};
