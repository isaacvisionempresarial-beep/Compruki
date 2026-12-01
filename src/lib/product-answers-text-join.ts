export function joinLines(lines: string[]) {
  if (lines.length === 1) return lines[0];
  return `Según la ficha:\n${lines.map((line) => `• ${line}`).join("\n")}`;
}

export function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}
