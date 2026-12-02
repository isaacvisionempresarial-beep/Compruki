"use server";
import { redirect } from "next/navigation";
import type { UpdatePasswordState } from "@/server/auth-types";
import { passwordUpdateError } from "@/server/auth-password-update-error";
/** Cambia la contraseña: con sesión de recuperación (enlace del correo) solo nueva clave; sin esa sesión, correo + contraseña actual + nueva. */
export async function updatePassword(_state: UpdatePasswordState, formData: FormData): Promise<UpdatePasswordState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const error = await passwordUpdateError({ email: text("email").trim().toLowerCase(), currentPassword: text("currentPassword"), password: text("password"), confirm: text("confirm") });
  if (error) return { error, ok: false };
  redirect("/panel");
}
