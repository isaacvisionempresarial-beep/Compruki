"use client";
import { useState, useActionState } from "react";
import { updatePassword, type UpdatePasswordState } from "@/server/auth";

export function useLoginNewPasswordState() {
  const [state, formAction, pending] = useActionState(updatePassword, { error: null, ok: false } satisfies UpdatePasswordState);
  const [email, setEmail] = useState("isaacvisionempresarial@gmail.com"), [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState(""), [confirm, setConfirm] = useState(""), [visible, setVisible] = useState(false);
  const fields = { email, setEmail, currentPassword, setCurrentPassword, password, setPassword, confirm, setConfirm, visible, setVisible };
  return { state, formAction, pending, fields, canSave: password.length >= 8 && password === confirm };
}
