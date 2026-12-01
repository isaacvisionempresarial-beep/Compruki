import { NextResponse } from "next/server";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { verifyMetaSignature } from "@/server/whatsapp/signature";

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Valida configuración, firma de Meta y JSON del cuerpo. */
export async function readSignedWebhookPayload(request: Request): Promise<{ payload: unknown } | { response: NextResponse }> {
  if (!metaWaConfigured()) return { response: fail("not_configured", 503) };

  const env = requireMetaWaEnv();
  const rawBody = new Uint8Array(await request.arrayBuffer());
  const signature = request.headers.get("x-hub-signature-256");
  if (!verifyMetaSignature(env.appSecret, signature, rawBody)) return { response: fail("invalid_signature", 401) };

  try {
    return { payload: JSON.parse(new TextDecoder().decode(rawBody)) };
  } catch {
    return { response: fail("invalid_json", 400) };
  }
}
