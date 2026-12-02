export function cell(value: string | number | boolean | null | undefined) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  if (/[",\n\r]/.test(safe)) return `"${safe.replaceAll('"', '""')}"`;
  return safe; }

export function csv(headers: string[], rows: Array<Array<string | number | null>>) {
  const lines = [headers.join(","), ...rows.map((row) => row.map((value) => cell(value)).join(","))];
  return `\uFEFF${lines.join("\r\n")}\r\n`; }
