import { Mesh, Program, Triangle } from "ogl";
import { createStage, whileVisible } from "./runtime";

const MAX = 10;

const vertex = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// Analytic rings: no framebuffers, works on any WebGL1 GPU. Each drop = (x, y, startTime, amplitude).
const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec4 uDrops[${MAX}];

void main() {
  vec2 p = gl_FragCoord.xy / uDpr;
  p.y = uRes.y - p.y;

  vec2 disp = vec2(0.0);
  float crest = 0.0;
  for (int i = 0; i < ${MAX}; i++) {
    vec4 dr = uDrops[i];
    float t = uTime - dr.z;
    if (t < 0.0 || t > 5.0) continue;
    vec2 v = p - dr.xy;
    float d = length(v);
    float x = d - t * 300.0;                                   // distance behind the wave front
    float env = exp(-x * x / 2200.0) * exp(-t * 0.8) * dr.w;   // soft pulse that fades with age
    float w = sin(x * 0.18) * env;
    disp += (v / max(d, 1.0)) * w * 22.0;
    crest += max(w, 0.0);
  }

  // Same 60px grid as the static CSS backdrop, bent by the water
  vec2 g = p - disp;
  vec2 dist = abs(fract(g / 60.0 + 0.5) - 0.5) * 60.0;
  float line = 1.0 - smoothstep(0.0, 1.2, min(dist.x, dist.y));

  float a = line * (0.035 + crest * 0.5) + crest * 0.20;
  vec3 col = mix(vec3(1.0), vec3(0.784, 1.0, 0.0), clamp(crest * 2.0, 0.0, 1.0) * 0.6);
  gl_FragColor = vec4(col * a, a); // premultiplied
}
`;

/** Mounts the ripple canvas into `host`; pointer input is read from `area`. Returns a cleanup fn. */
export function mountRipple(host: HTMLElement, area: HTMLElement): () => void {
  const stage = createStage(host, { maxDpr: 1.25 });
  const { gl, renderer } = stage;

  // Must be a plain Array (not a Float32Array): OGL only resolves `uDrops[0]` for Array.isArray values
  const drops: number[] = new Array(MAX * 4).fill(0);
  for (let i = 0; i < MAX; i++) drops[i * 4 + 2] = -1000;

  const program = new Program(gl, {
    vertex,
    fragment,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uRes: { value: [1, 1] },
      uDpr: { value: stage.dpr },
      uTime: { value: 0 },
      uDrops: { value: drops },
    },
  });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const t0 = performance.now();
  const now = () => (performance.now() - t0) / 1000;

  let raf = 0;
  let visible = false;

  const anyAlive = (t: number) => {
    for (let i = 0; i < MAX; i++) if (t - drops[i * 4 + 2] < 5) return true;
    return false;
  };
  const draw = () => {
    raf = 0;
    const t = now();
    program.uniforms.uTime.value = t;
    program.uniforms.uRes.value = [stage.size.w, stage.size.h];
    renderer.render({ scene: mesh });
    if (visible && anyAlive(t)) raf = requestAnimationFrame(draw);
  };
  const kick = () => {
    if (visible && !raf) raf = requestAnimationFrame(draw);
  };

  let next = 0;
  const addDrop = (x: number, y: number, amp: number) => {
    const i = next++ % MAX;
    drops[i * 4] = x;
    drops[i * 4 + 1] = y;
    drops[i * 4 + 2] = now();
    drops[i * 4 + 3] = amp;
    kick();
  };

  // Map client coords → host CSS px (host may be scaled by the shrinking-hero transform)
  const toLocal = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * stage.size.w,
      y: ((e.clientY - r.top) / r.height) * stage.size.h,
    };
  };

  let lastX = -999;
  let lastY = -999;
  let lastT = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const { x, y } = toLocal(e);
    const t = performance.now();
    if (Math.hypot(x - lastX, y - lastY) > 70 && t - lastT > 120) {
      lastX = x;
      lastY = y;
      lastT = t;
      addDrop(x, y, 0.35);
    }
  };
  const onDown = (e: PointerEvent) => {
    const { x, y } = toLocal(e);
    addDrop(x, y, 1);
  };
  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerdown", onDown, { passive: true });

  // Idle drops so the surface feels alive; first one lands near the portrait after the reveal
  let timer = window.setTimeout(function idle() {
    if (visible) addDrop(stage.size.w * (0.3 + Math.random() * 0.5), stage.size.h * (0.25 + Math.random() * 0.5), 0.6);
    timer = window.setTimeout(idle, 4000 + Math.random() * 2000);
  }, 1500);

  stage.onResize(() => {
    if (visible) kick();
  });
  const stopWatching = whileVisible(host, (a) => {
    visible = a;
    if (a) {
      kick();
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });

  area.dataset.gl = "on"; // hides the static CSS grid, the canvas draws the same one
  draw();

  return () => {
    delete area.dataset.gl;
    window.clearTimeout(timer);
    cancelAnimationFrame(raf);
    stopWatching();
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerdown", onDown);
    stage.dispose();
  };
}
