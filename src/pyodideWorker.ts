type WorkerRunRequest = {
  type: 'run'
  userCode: string
  lang: 'en' | 'ro'
  tests: Array<{ name: string; code: string }>
}

type WorkerResetRequest = {
  type: 'reset'
}

type WorkerRequest = WorkerRunRequest | WorkerResetRequest

type WorkerRunResponse = {
  type: 'result'
  stdout: string
  stderr: string
  tests: Array<{ name: string; passed: boolean; error: string }>
}

type WorkerErrorResponse = {
  type: 'error'
  message: string
}

type PyodideInterface = {
  runPythonAsync: (code: string) => Promise<unknown>
}

let pyodide: PyodideInterface | null = null
let pyodidePromise: Promise<PyodideInterface> | null = null

async function getPyodide() {
  if (pyodide) return pyodide
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      const mod = (await import(
        /* @vite-ignore */ 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/pyodide.mjs'
      )) as unknown as { loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInterface> }
      const instance = await mod.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/',
      })
      pyodide = instance
      return instance
    })()
  }
  return pyodidePromise
}

async function runAll(userCode: string, lang: 'en' | 'ro', tests: Array<{ name: string; code: string }>) {
  const pyodide = await getPyodide()

  const py = `
import sys, io, traceback, json

is_ro = ${JSON.stringify(lang)} == 'ro'

def friendly_error(e):
    name = e.__class__.__name__
    msg = str(e)
    if name == 'AssertionError':
        if msg:
            return (f"Încă nu — {msg}" if is_ro else f"Not yet — {msg}")
        return ("Încă nu — verifică rezultatul și încearcă din nou. 💪" if is_ro else "Not yet — check your result and try again. 💪")
    if name == 'SyntaxError':
        return ("Python nu a putut citi codul. Verifică ghilimelele/parantezele și încearcă din nou." if is_ro else "Python couldn’t read your code. Check quotes/brackets and try again.")
    if name == 'NameError':
        if is_ro:
            return (f"Lipsește un nume: {msg}" if msg else "Lipsește un nume (NameError).")
        return (f"Missing name: {msg}" if msg else "Missing name (NameError).")
    if name == 'IndentationError':
        return ("Problemă de spațiere (indentare). Asigură-te că liniile sunt aliniate frumos." if is_ro else "Spacing problem (indentation). Make sure your code lines line up nicely.")
    if msg:
        return f"{name}: {msg}"
    return name

user_code = ${JSON.stringify(userCode)}
tests = ${JSON.stringify(tests)}

stdout_io = io.StringIO()
stderr_io = io.StringIO()
old_stdout, old_stderr = sys.stdout, sys.stderr
sys.stdout, sys.stderr = stdout_io, stderr_io

results = []
ns = {}

try:
    exec(user_code, ns)
    for t in tests:
        name = t.get('name', 'test')
        code = t.get('code', '')
        try:
            exec(code, ns)
            results.append({'name': name, 'passed': True, 'error': ''})
        except Exception as e:
            results.append({'name': name, 'passed': False, 'error': friendly_error(e)})
except Exception as e:
    err = friendly_error(e)
    prefix = ("Codul tău a avut o problemă înainte să rulăm testele. " if is_ro else "Your code had a problem before tests ran. ")
    results = [{'name': t.get('name', 'test'), 'passed': False, 'error': f"{prefix}{err}"} for t in tests]
finally:
    sys.stdout, sys.stderr = old_stdout, old_stderr

out = stdout_io.getvalue()
errout = stderr_io.getvalue()
json.dumps({'stdout': out, 'stderr': errout, 'tests': results})
`.trim()

  const raw = await pyodide.runPythonAsync(py)
  const parsed = JSON.parse(String(raw)) as {
    stdout: string
    stderr: string
    tests: Array<{ name: string; passed: boolean; error: string }>
  }

  return parsed
}

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data

  try {
    if (msg.type === 'reset') {
      pyodide = null
      pyodidePromise = null
      const res: WorkerRunResponse = { type: 'result', stdout: '', stderr: '', tests: [] }
      ;(self as unknown as Worker).postMessage(res)
      return
    }

    const { stdout, stderr, tests } = await runAll(msg.userCode, msg.lang, msg.tests)
    const res: WorkerRunResponse = { type: 'result', stdout, stderr, tests }
    ;(self as unknown as Worker).postMessage(res)
  } catch (e) {
    const res: WorkerErrorResponse = {
      type: 'error',
      message: e instanceof Error ? e.message : String(e),
    }
    ;(self as unknown as Worker).postMessage(res)
  }
})

export {}
