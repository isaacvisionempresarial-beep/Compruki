"use server";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveStoreIdentityFields } from "@/server/store-identity-action-save";
import { parseStoreIdentityForm } from "@/server/store-identity-action-parse";
import type { StoreIdentityState } from "@/server/store-identity-action-types";
import { probeStoreIdentityColumns } from "@/server/store-identity-read";
export type { StoreIdentityState } from "@/server/store-identity-action-types";
export async function updateStoreIdentityAction(_prev: StoreIdentityState, formData: FormData): Promise<StoreIdentityState> {
  const access = await assertPanelAccess(); if (!access) return { error: "Sesión vencida. Vuelve a ingresar.", message: null };
  if (!hasPermission(access, "store_settings")) return { error: "Tu rol no permite guardar el nombre y el contacto públicos.", message: null };
  const parsed = parseStoreIdentityForm(formData); if ("error" in parsed) return { error: parsed.error, message: null };
  if (!(await probeStoreIdentityColumns())) return { error: "Falta la migración 015_store_identity.sql. Ejecútala en Supabase SQL Editor.", message: null };
  return saveStoreIdentityFields(parsed);
}
