"use server";
import { assertPanelSignedIn } from "@/server/panel-auth";
import { classifyDropiProbeResponse } from "@/server/dropi-read-probe-classify";
import { fetchOfficialInitialize } from "@/server/dropi-read-probe-request";
import type { DropiProbe } from "@/server/dropi-read-types";
export async function probeOfficialDropi(_previous: DropiProbe | null = null): Promise<DropiProbe> {
  void _previous;
  if (!(await assertPanelSignedIn())) return { state: "sin_respuesta", detail: "Entra al panel para consultar el servidor oficial." };
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetchOfficialInitialize(controller.signal);
    return classifyDropiProbeResponse(response, (await response.text()).slice(0, 2000));
  } catch { return { state: "sin_respuesta", detail: "No contestó a tiempo. Esta aplicación no está conectada." }; } finally { clearTimeout(timer); }
}
