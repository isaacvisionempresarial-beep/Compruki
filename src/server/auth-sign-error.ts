export function signInErrorMessage(message: string): string {
  if (message.toLowerCase().includes("email not confirmed")) return "El correo aún no está confirmado en Supabase Auth.";
  return "Correo o contraseña incorrectos. Si acabas de crear el usuario, usa la contraseña exacta de Supabase (o cámbiala aquí).";
}
