/** VAPID para Web Push del panel. Solo servidor (salvo la clave pública). */

export function pushVapidPublicKey() {
  return (
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() ||
    process.env.VAPID_PUBLIC_KEY?.trim() ||
    ""
  );
}

export function pushVapidPrivateKey() {
  return process.env.VAPID_PRIVATE_KEY?.trim() || "";
}

export function pushVapidSubject() {
  const raw = process.env.VAPID_SUBJECT?.trim() || "mailto:ops@compruki.com";
  return raw;
}

export function pushVapidConfigured() {
  return Boolean(pushVapidPublicKey() && pushVapidPrivateKey());
}
