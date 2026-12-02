export function validateDepartment(raw: string, required: boolean) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return required ? "Escribe el departamento." : null;
  if (value.length < 2 || value.length > 40) return "El departamento tiene entre 2 y 40 caracteres.";
  return null;
}
