"use server";

import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import {
  AUTH_BURST_ERROR,
  authAllowed,
  safeNext,
} from "@/server/customer-auth-actions-shared";
import { runCustomerSignUp } from "@/server/customer-auth-actions-sign-up-run";

export async function customerSignUpAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const next = safeNext(String(formData.get("next") ?? ""));

  if (!email || !password) return { error: "Escribe el correo y la contraseña.", message: null };
  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres.", message: null };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR, message: null };

  return runCustomerSignUp({ email, password, name, next });
}
