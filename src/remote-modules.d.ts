declare module 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/pyodide.mjs' {
  export function loadPyodide(opts: { indexURL: string }): Promise<{ runPythonAsync(code: string): Promise<unknown> }>
}
