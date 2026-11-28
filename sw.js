// İMAJ TARAYICI — çevrimdışı önbellek
const C = "imaj-tarayici-v0.17.0";
const SHELL = ["./", "index.html", "worker.js","ortak.js","imaj-logo.png","demo.jpg", "manifest.webmanifest", "ikon.svg", "ikon-192.png", "ikon-512.png"];
const ENGINE = ["motor.zip", "three.module.js", "three.core.js", "OrbitControls.js", "STLLoader.js", "pyodide/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl", "pyodide/opencv_python-4.11.0.86-cp314-cp314-pyemscripten_2026_0_wasm32.whl", "pyodide/pyodide-lock.json", "pyodide/pyodide.asm.mjs", "pyodide/pyodide.asm.wasm", "pyodide/pyodide.js", "pyodide/pyodide.mjs", "pyodide/python_stdlib.zip", "pyodide/shapely-2.1.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL.concat(ENGINE))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const shell = SHELL.some((s) => u.pathname.endsWith("/" + s.replace("./", ""))) || u.pathname.endsWith("/");
  if (shell) {  // uygulama kabuğu: önce ağ (güncel kalsın), yoksa önbellek
    e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else {      // motor dosyaları (büyük, değişmez): önce önbellek
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((m) => m || fetch(e.request).then((r) => {
      if (r.ok) { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); } return r; })));
  }
});
