"use server";

import { DROPI_MCP_HOST } from "@/lib/dropi-provider";
import { assertPanelSignedIn } from "@/server/panel-auth";
import { classifyDropiProbeResponse } from "@/server/dropi-read-probe-classify";
import type { DropiProbe } from "@/server/dropi-read-types";

const OFFICIAL_MCP = `https://${DROPI_MCP_HOST}/mcp`;

export async function probeOfficialDropi(_previous: DropiProbe | null = null): Promise<DropiProbe> {
  void _previous;
  if (!(await assertPanelSignedIn())) {
    return { state: "sin_respuesta", detail: "Entra al panel para consultar el servidor oficial." };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(OFFICIAL_MCP, {
      method: "POST",
      redirect: "manual",
      signal: controller.signal,
      headers: {
        accept: "application/json, text/event-stream",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-06-18",
          capabilities: {},
          clientInfo: { name: "compruki", version: "0.1.0" },
        },
      }),
    });
    const text = (await response.text()).slice(0, 2000);
    return classifyDropiProbeResponse(response, text);
  } catch {
    return {
      state: "sin_respuesta",
      detail: "No contestó a tiempo. Esta aplicación no está conectada.",
    };
  } finally {
    clearTimeout(timer);
  }
}
