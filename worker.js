// İMAJ TARAYICI — ölçüm motoru (Python/Pyodide) arka plan işçisi (modül worker)
import { loadPyodide } from "./pyodide/pyodide.mjs";
const V = new URL(import.meta.url).search.slice(1) || "1";
let py = null, api = null;
const post = (m) => self.postMessage(m);

async function boot() {
  post({ t: "status", s: "load", p: 5 });
  py = await loadPyodide({ indexURL: new URL("pyodide/", self.location).href });
  post({ t: "status", s: "load", p: 35 });
  await py.loadPackage(["numpy", "opencv-python", "shapely"], {
    messageCallback: () => {}, errorCallback: (e) => post({ t: "log", m: String(e) }),
  });
  post({ t: "status", s: "load", p: 85 });
  const zip = await (await fetch("motor.zip?v=" + V)).arrayBuffer();
  py.unpackArchive(zip, "zip", { extractDir: "/home/pyodide/motor" });
  py.runPython("import sys; sys.path.insert(0, '/home/pyodide/motor')");
  api = py.pyimport("core.webapi");
  api.set_progress((k) => post({ t: "step", k }));
  api.set_preview((b64, js) => post({ t: "onizleme", jpg: String(b64), m: JSON.parse(String(js)) }));
  post({ t: "status", s: "ready", p: 100 });
}
const ready = boot().catch((e) => post({ t: "status", s: "error", m: String(e) }));

self.onmessage = async (ev) => {
  const { id, fn, args } = ev.data;
  try {
    await ready;
    if (!api) throw new Error("Motor yüklenemedi");
    let out;
    if (fn === "analyze") {
      const r = api.analyze(args.bytes, JSON.stringify(args.opts), args.bytes2 || undefined);
      const [js, jpg, thumb] = r.toJs();
      r.destroy();
      out = { result: JSON.parse(js), overlay: jpg.slice(), thumb: thumb.slice() };
    } else if (fn === "finalize") {
      out = JSON.parse(api.finalize(JSON.stringify(args.result), JSON.stringify(args.meta)));
    } else if (fn === "live") {
      out = JSON.parse(api.live(args.buf, args.w, args.h, args.board, JSON.stringify(args.paper || null)));
    } else if (fn === "views") {
      const fr = args.frames.map((f) => [f.buf, f.w, f.h]);
      const r = api.analyze_views(py.toPy(fr), JSON.stringify(args.opts));
      const a = r.toJs(); r.destroy();
      out = { result: JSON.parse(a[0]), overlay: a[1].slice(), side: a[2].slice(), thumb: a[3].slice(), photo: a[4].slice(), stl: a[5].slice() };
    } else if (fn === "stl") {
      const r = api.stl(JSON.stringify(args.drawing), JSON.stringify(args.model3d || null), JSON.stringify(args.meta), args.stl || undefined);
      out = r.toJs ? r.toJs().slice() : r; if (r.destroy) r.destroy();
    } else if (fn === "burst") {
      const r = api.analyze_burst(py.toPy(args.frames), JSON.stringify(args.opts));
      const [js, jpg, thumb, photo] = r.toJs(); r.destroy();
      out = { result: JSON.parse(js), overlay: jpg.slice(), thumb: thumb.slice(), photo: photo.slice() };
    } else if (fn === "report") {
      const r = api.report(args.photo, args.overlay || undefined, JSON.stringify(args.result), JSON.stringify(args.meta), JSON.stringify(args.info));
      out = r.toJs ? r.toJs().slice() : r; if (r.destroy) r.destroy();
    } else if (fn === "delik_bul") {
      out = JSON.parse(api.delik_bul(args.bytes || undefined, JSON.stringify(args.opts), JSON.stringify(args.result), JSON.stringify(args.meta), args.x, args.y, args.d ?? undefined));
    } else if (fn === "guide") {
      out = JSON.parse(api.guide(args.buf, args.w, args.h, args.board, JSON.stringify(args.paper || null)));
    } else if (fn === "diagnose") {
      out = JSON.parse(api.diagnose(args.bytes, JSON.stringify(args.opts)));
    } else if (fn === "karsilastir") {
      out = JSON.parse(api.karsilastir(JSON.stringify(args.asil), JSON.stringify(args.yeni)));
    } else if (fn === "export") {
      out = { txt: api.export(JSON.stringify(args.drawing), args.fmt), den: args.fmt === "svg" ? null : JSON.parse(api.son_denetim()) };
    }
    post({ id, ok: true, out });
  } catch (e) {
    let m = String(e && e.message || e);
    const k = m.lastIndexOf("Error: ");
    const mm = [...m.matchAll(/^[\w.]+(?:Error|Hatasi|Exception): (.+)$/gm)].pop();
    if (mm) m = mm[1];
    else if (m.includes("Traceback")) m = m.slice(k >= 0 ? k + 7 : 0).trim().split("\n")[0];
    post({ id, ok: false, err: m });
  }
};
