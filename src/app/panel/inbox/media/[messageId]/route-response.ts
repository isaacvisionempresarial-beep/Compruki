export function mediaResponse(bytes: ArrayBuffer, mimeType: string, cached: boolean) {
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": mimeType,
      "Cache-Control": cached ? "private, max-age=86400" : "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "X-Compruki-Media-Cache": cached ? "hit" : "miss",
    },
  }); }
