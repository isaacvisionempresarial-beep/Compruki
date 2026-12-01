"use server";

import { recordDropiAdvertisement } from "@/server/dropi-connection";
import { assertPanelSignedIn } from "@/server/panel-auth";
import { readAuthorizationAdvertisement } from "@/server/dropi-read-auth-advertisement";
import type { DropiAdvertisement } from "@/server/dropi-read-types";

export async function inspectDropiAuthorization(
  _previous: DropiAdvertisement | null = null,
): Promise<DropiAdvertisement> {
  void _previous;
  if (!(await assertPanelSignedIn())) {
    return { state: "sin_respuesta", detail: "Entra al panel para ver qué anuncia el servidor oficial." };
  }

  const result = await readAuthorizationAdvertisement();
  await recordDropiAdvertisement(result.detail);
  return result;
}
