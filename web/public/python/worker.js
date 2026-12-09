// Python Lab: runs students' programs with Pyodide (public/pyodide/, fetched by scripts/fetch-pyodide.mjs) in a Web
// Worker, so a program that never ends cannot freeze the page: the page simply stops this worker and starts a new one.
// The page sends:   { id, code, inputs: string[], echo }   – run a program; input() reads `inputs` one line at a time.
//                                                          echo: show input() prompts and the typed line, like a console.
// The worker sends: { type: "ready" } once Python is loaded, { type: "fail", msg } if it could not load,
//                   { type: "out", id, text } as the program prints, { type: "done", id, error, left } at the end
//                   (error: null or { type, msg, line }; left: input lines the program did not read).
importScripts("/pyodide/pyodide.js");

const SETUP = `
import sys, traceback

class _TooMuch(Exception):
    pass

class _Out:
    def __init__(self, cb):
        self.cb = cb
        self.n = 0
    def write(self, s):
        self.n += len(s)
        if self.n > 20000:
            raise _TooMuch()
        if s:
            self.cb(s)
        return len(s)
    def flush(self):
        pass
    def isatty(self):
        return False

def _run(code, inputs, echo, cb):
    out = _Out(cb)
    lines = list(inputs)
    def _input(prompt=""):
        if echo:
            out.write(str(prompt))
        if not lines:
            raise EOFError("input() wanted another line, but there are no more lines in the Input box")
        v = lines.pop(0)
        if echo:
            out.write(v + "\\n")
        return v
    ns = {"__name__": "__main__", "input": _input}
    old = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    err = None
    try:
        exec(compile(code, "<program>", "exec"), ns)
    except SystemExit:
        pass
    except _TooMuch:
        err = {"type": "TooMuchOutput", "msg": "The program printed more than 20,000 characters.", "line": None}
    except BaseException as e:
        line = getattr(e, "lineno", None) if isinstance(e, SyntaxError) else None
        if line is None:
            for f in traceback.extract_tb(e.__traceback__):
                if f.filename == "<program>":
                    line = f.lineno
        err = {"type": type(e).__name__, "msg": str(e), "line": line}
    finally:
        sys.stdout, sys.stderr = old
    return {"error": err, "left": len(lines)}
`;

let py = null;
const ready = (async () => {
  py = await loadPyodide({ indexURL: "/pyodide/" });
  py.runPython(SETUP);
  postMessage({ type: "ready" });
})().catch((e) => postMessage({ type: "fail", msg: String(e && e.message || e) }));

const queue = [];
let busy = false;
self.onmessage = (e) => { queue.push(e.data); pump(); };

async function pump() {
  if (busy) return;
  busy = true;
  await ready;
  while (queue.length) {
    const { id, code, inputs, echo } = queue.shift();
    if (!py) { postMessage({ type: "done", id, error: { type: "LoadError", msg: "Python could not start.", line: null }, left: 0 }); continue; }
    const run = py.globals.get("_run");
    const send = (text) => postMessage({ type: "out", id, text: String(text) });
    const pyInputs = py.toPy((inputs || []).map(String));
    let res;
    try {
      res = run(String(code), pyInputs, !!echo, send);
      const r = res.toJs({ dict_converter: Object.fromEntries });
      postMessage({ type: "done", id, error: r.error || null, left: r.left || 0 });
    } catch (err) {
      postMessage({ type: "done", id, error: { type: "Error", msg: String(err && err.message || err), line: null }, left: 0 });
    } finally {
      if (res && res.destroy) res.destroy();
      pyInputs.destroy();
      run.destroy();
    }
  }
  busy = false;
}
