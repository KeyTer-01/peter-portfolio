type NavExtras = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

type Probe = { ok: boolean; software: boolean };
let probe: Probe | undefined;

/**
 * Creating a GL context is a synchronous main-thread cost, so we do it at most once,
 * and only when an effect is actually about to mount.
 */
function probeGL(): Probe {
  if (probe) return probe;
  probe = { ok: false, software: false };
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (gl) {
      probe.ok = true;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
      // SwiftShader / llvmpipe / Basic Render Driver = WebGL rasterised on the CPU
      probe.software = /swiftshader|llvmpipe|software|basic render/i.test(name);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    /* no WebGL */
  }
  return probe;
}

/** Cheap checks only — safe to run during hydration. Never touches the GPU. */
export function passesCheapChecks(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (/[?&]nogl/.test(location.search)) return false; // debug switch
  const nav = navigator as NavExtras;
  return !nav.connection?.saveData && (nav.hardwareConcurrency ?? 8) >= 4 && (nav.deviceMemory ?? 8) >= 4;
}

/** Weak hardware (or a software rasteriser): downgrade effects, including DOM ones like backdrop-filter. */
export function isLowEnd(): boolean {
  if (typeof window === "undefined") return true;
  const nav = navigator as NavExtras;
  return (
    !!nav.connection?.saveData ||
    (nav.hardwareConcurrency ?? 8) < 4 ||
    (nav.deviceMemory ?? 8) < 4 ||
    probeGL().software
  );
}

/** Full gate for the WebGL effects (includes the one-time GL probe). Everything has a static CSS fallback. */
export function canRunWebGL(): boolean {
  if (!passesCheapChecks()) return false;
  const p = probeGL();
  return p.ok && !p.software;
}
