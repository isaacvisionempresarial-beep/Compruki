/** Si el hash actual es un id permitido, hace scroll suave a esa sección. */
export function scrollToSectionHash(allowed: ReadonlySet<string>) {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || !allowed.has(hash)) return;

  const run = () => {
    const node = document.getElementById(hash);
    if (node instanceof HTMLElement) node.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  // Doble rAF: el bloque ya está en el DOM tras el paint de la ruta.
  requestAnimationFrame(() => requestAnimationFrame(run));
}
