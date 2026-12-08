import { Mesh, Program, Triangle } from "ogl";
import { createStage, whileVisible } from "./runtime";
import { readColor } from "@/lib/theme";

const vertex = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// Domain-warped sine folds, lit with a diffuse + specular term. Dark and slow so text stays readable.
const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uBg;
uniform vec3 uTint;
uniform vec3 uAccent;
uniform float uAmp;

float height(vec2 p, float t) {
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    p += vec2(sin(p.y * 1.6 + t * 0.23 + fi * 1.7), cos(p.x * 1.3 - t * 0.19 + fi * 2.3)) * (0.55 / (1.0 + fi));
  }
  return sin(p.x * 2.2 + p.y * 1.4) * 0.5 + 0.5;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.4;
  float t = uTime;

  float e = 0.01;
  float c = height(p, t);
  float dx = (height(p + vec2(e, 0.0), t) - c) / e;
  float dy = (height(p + vec2(0.0, e), t) - c) / e;
  vec3 n = normalize(vec3(-dx * 0.3, -dy * 0.3, 1.0));

  vec3 L = normalize(vec3(-0.4, 0.6, 0.7));
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);

  // Lighting is mixed from the page background toward the palette's tint / main, so it works in dark and light.
  float mask = mix(0.12, 1.0, smoothstep(0.05, 0.75, uv.x));   // keep the heading side calm
  mask *= 1.0 - 0.5 * length(uv - 0.5);                          // vignette: lighting only, never the base
  vec3 col = mix(uBg, uTint, clamp(diff * 0.20 * uAmp * mask, 0.0, 1.0));
  vec3 hi = mix(uTint, uAccent, smoothstep(0.35, 1.0, uv.x * 0.6 + c * 0.4));
  col = mix(col, hi, clamp(spec * 0.55 * uAmp * mask, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;

/** Mounts the silk canvas into `host`. Rendered at reduced resolution and ~30fps: it's smooth by nature. */
export function mountSilk(host: HTMLElement): () => void {
  const stage = createStage(host, { maxDpr: 0.6, alpha: false });
  const { gl, renderer } = stage;

  const program = new Program(gl, {
    vertex,
    fragment,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uRes: { value: [1, 1] },
      uTime: { value: 0 },
      uBg: { value: [0, 0, 0] },
      uTint: { value: [1, 1, 1] },
      uAccent: { value: [1, 1, 1] },
      uAmp: { value: 1 },
    },
  });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  // Canvas is rendered small, then stretched by CSS
  const canvas = gl.canvas as HTMLCanvasElement;

  // Colours come from the active palette tokens; re-read when <html data-theme / data-palette> changes
  const applyTheme = () => {
    program.uniforms.uBg.value = readColor("--bg");
    program.uniforms.uTint.value = readColor("--secondary");
    program.uniforms.uAccent.value = readColor("--main");
    program.uniforms.uAmp.value = document.documentElement.dataset.theme === "light" ? 0.8 : 1;
  };
  applyTheme();
  const themeWatch = new MutationObserver(() => {
    applyTheme();
    renderer.render({ scene: mesh });
  });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-palette"] });

  const t0 = performance.now();
  let raf = 0;
  let last = 0;
  let visible = false;

  const draw = (ms: number) => {
    raf = visible ? requestAnimationFrame(draw) : 0;
    if (ms - last < 33) return;
    last = ms;
    program.uniforms.uTime.value = (ms - t0) / 1000;
    program.uniforms.uRes.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    renderer.render({ scene: mesh });
  };

  const sync = () => {
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    program.uniforms.uRes.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    renderer.render({ scene: mesh });
  };
  stage.onResize(sync);
  sync();

  const stopWatching = whileVisible(host, (a) => {
    visible = a;
    if (a && !raf) raf = requestAnimationFrame(draw);
  });

  host.dataset.gl = "on";
  return () => {
    delete host.dataset.gl;
    cancelAnimationFrame(raf);
    stopWatching();
    themeWatch.disconnect();
    stage.dispose();
  };
}
