export function subscribe(onStoreChange: () => void) {
  const events = ["offline", "online"] as const;
  events.forEach((name) => window.addEventListener(name, onStoreChange));
  return () => events.forEach((name) => window.removeEventListener(name, onStoreChange));
}

export function getSnapshot() { return !navigator.onLine; }

export function getServerSnapshot() { return false; }
