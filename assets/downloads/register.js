if ("serviceWorker" in navigator && "caches" in window) {
  const registerDownloads = () => {
    navigator.serviceWorker.register("/assets/downloads/worker.js").catch(() => {
      // Download links still work over the network when offline caching is unavailable.
    });
  };
  window.addEventListener("load", () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(registerDownloads, { timeout: 3000 });
    } else {
      window.setTimeout(registerDownloads, 0);
    }
  }, { once: true });
}
