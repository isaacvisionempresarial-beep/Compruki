"use client";
import { useActionState, useEffect, useState } from "react";
import { customerSaveProfileAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
export function useAccountProfileState(displayName: string, phone: string, emailOrderUpdates: boolean) {
  const [state, action, pending] = useActionState(customerSaveProfileAction, initial);
  const [nameValue, setNameValue] = useState(displayName), [phoneValue, setPhoneValue] = useState(phone), [notifyMail, setNotifyMail] = useState(emailOrderUpdates);
  useEffect(() => { setNameValue(displayName); setPhoneValue(phone); setNotifyMail(emailOrderUpdates); }, [displayName, phone, emailOrderUpdates]);
  return { state, action, pending, nameValue, setNameValue, phoneValue, setPhoneValue, notifyMail, setNotifyMail }; }
