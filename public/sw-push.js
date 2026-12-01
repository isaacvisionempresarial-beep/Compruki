/* Push del panel (importado por sw.js; el click vive en sw-push-click.js). */
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch {
    try { data = { body: event.data ? event.data.text() : "" }; } catch { data = {}; }
  }

  const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : "Compruki";
  const options = {
    body: typeof data.body === "string" ? data.body : "",
    icon: "/brand/compruki-logo.png", badge: "/brand/compruki-logo.png",
    tag: typeof data.tag === "string" && data.tag ? data.tag : "compruki", renotify: true,
    data: { url: typeof data.url === "string" && data.url.startsWith("/") ? data.url : "/panel", kind: typeof data.kind === "string" ? data.kind : "" },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});
