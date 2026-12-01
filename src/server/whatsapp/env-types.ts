/** Credenciales Meta Cloud API (solo servidor / Railway). */
export type MetaWaEnv = {
  accessToken: string; phoneNumberId: string; businessAccountId: string;
  verifyToken: string; appSecret: string;
  /** Opcional. Si falta, se intenta leer del token con debug_token. */
  appId: string;
  graphVersion: string;
};
