const FOCUSABLE = "button, a, input, select, textarea, [tabindex]:not([tabindex='-1'])";

export function trapPanelShellMenuTab(event: KeyboardEvent, menu: HTMLElement) {
  const items = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((item) => !item.hasAttribute("disabled"));
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
