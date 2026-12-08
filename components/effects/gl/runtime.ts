import { Renderer } from "ogl";

export type Stage = {
  renderer: Renderer;
  gl: Renderer["gl"];
  /** CSS-pixel size of the host */
  size: { w: number; h: number };
  dpr: number;
  onResize: (cb: () => void) => void;
  dispose: () => void;
};

/** Create an OGL renderer inside `host`, kept sized with a ResizeObserver. DPR is capped. */
export function createStage(host: HTMLElement, opts: { maxDpr?: number; alpha?: boolean } = {}): Stage {
  const { maxDpr = 1.5, alpha = true } = opts;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const renderer = new Renderer({
    dpr,
    alpha,
    premultipliedAlpha: alpha,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);
  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.style.position = "absolute";
  canvas.style.left = "0";
  canvas.style.top = "0";
  canvas.style.display = "block";
  host.appendChild(canvas);

  const size = { w: 1, h: 1 };
  let cb: (() => void) | undefined;
  const resize = () => {
    size.w = Math.max(1, host.clientWidth);
    size.h = Math.max(1, host.clientHeight);
    renderer.setSize(size.w, size.h);
    cb?.();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  return {
    renderer,
    gl,
    size,
    dpr,
    onResize: (fn) => {
      cb = fn;
    },
    dispose: () => {
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };
}

/** Calls `cb(true/false)` as the element enters/leaves the viewport or the tab hides/shows. */
export function whileVisible(el: Element, cb: (active: boolean) => void) {
  let inView = false;
  const emit = () => cb(inView && !document.hidden);
  const io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    emit();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", emit);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", emit);
  };
}
