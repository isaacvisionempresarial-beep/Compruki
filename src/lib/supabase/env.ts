/** Variables públicas del proyecto Supabase (cliente y servidor). */
function readEnv(names: string[], label: string) { const value = names.map((n) => process.env[n]?.trim()).find(Boolean); if (!value) throw new Error(`Falta ${label} en .env.local`); return value; }
export function supabaseUrl() { return readEnv(["NEXT_PUBLIC_SUPABASE_URL"], "NEXT_PUBLIC_SUPABASE_URL"); }
/** Clave anon / publishable (sb_publishable_… o JWT eyJ…). */
export function supabaseAnonKey() { return readEnv(["NEXT_PUBLIC_SUPABASE_ANON_KEY", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"], "NEXT_PUBLIC_SUPABASE_ANON_KEY"); }
/** Solo servidor. Nunca exponer al navegador. */
export function supabaseServiceRoleKey() { return readEnv(["SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEY"], "SUPABASE_SERVICE_ROLE_KEY"); }
