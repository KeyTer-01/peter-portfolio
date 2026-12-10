// Generates contrast-checked palette tokens (dark + light) and prints CSS + a contrast report.
import { writeFileSync } from "node:fs";

const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = (r) => "#" + r.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex2rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => rgb2hex(hex2rgb(a).map((v, i) => v + (hex2rgb(b)[i] - v) * t)); // t=0 → a, t=1 → b

function hsl2hex(h, s, l) {
  s /= 100; const k = (n) => (n + h / 30) % 12; const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgb2hex([f(0) * 255, f(8) * 255, f(4) * 255]);
}

const MIN = 4.7; // comfortably above AA (4.5)

/** Find a colour of given hue/sat that passes against every background, moving lightness away from them. */
function fit(h, s, startL, dir, bgs) {
  for (let l = startL; l > 0.05 && l < 0.97; l += dir * 0.01) {
    const c = hsl2hex(h, s, l);
    if (bgs.every((b) => cr(c, b) >= MIN)) return c;
  }
  throw new Error(`no fit h${h}`);
}

/** Greyscale-ish text step between fg and bg that still passes `min` on all backgrounds. */
function step(fg, bg, bgs, min) {
  for (let t = 0.0; t <= 1; t += 0.01) {
    const c = mix(fg, bg, t);
    if (!bgs.every((b) => cr(c, b) >= min)) return mix(fg, bg, Math.max(0, t - 0.01));
  }
  return bg;
}

// Each palette = neutrals (bg / surface / lines / fg) + THREE brand colours as [hue, sat%, startLightness]:
//   main      → dominant: buttons, links, active states, section numbers
//   secondary → supporting: italic emphasis words, role/eyebrow labels
//   accent    → small pops: full stops, status dot, offset frame, hover details
// Lightness is only a starting point; each colour is nudged until it passes contrast on --bg and --surface.
// A colour can also be an exact "#rrggbb" (client-supplied brand colour): it is used untouched and must pass as is.
// `block` = optional large decorative fill (never behind body text); defaults to `main`.
const P = {
  wine: {
    note: "#790B13 & #FFF0DC — wine and cream. Dark theme is the wine itself.",
    dark: { bg: "#790b13", surface: "#6d0a11", line: "#8f2a30", line2: "#a4474a", fg: "#fff0dc", block: "#fff0dc", main: "#fff0dc", secondary: [30, 75, 0.75], accent: [42, 90, 0.62] },
    light: { bg: "#fff0dc", surface: "#f8e5cc", line: "#ecd4b6", line2: "#d9b895", fg: "#2a0507", block: "#790b13", main: "#790b13", secondary: [14, 65, 0.4], accent: [32, 80, 0.36] },
  },
  sage: {
    note: "#E5E8CE & #789575 — pale lichen and sage. Light theme text uses deeper shades of the sage.",
    dark: { bg: "#131912", surface: "#192118", line: "#273226", line2: "#394836", fg: "#e5e8ce", block: "#789575", main: "#789575", secondary: [66, 36, 0.72], accent: [32, 55, 0.66] },
    light: { bg: "#e5e8ce", surface: "#dbdfc1", line: "#c8cfae", line2: "#a9b693", fg: "#17200f", block: "#789575", main: [114, 22, 0.36], secondary: [80, 30, 0.3], accent: [24, 55, 0.4] },
  },
  ember: {
    note: "Vermilion · sand · teal — warm paper & ink, with a cool teal spark.",
    dark: { bg: "#0f0d0b", surface: "#171411", line: "#27221c", line2: "#352e26", fg: "#f4eee4", main: [14, 92, 0.6], secondary: [36, 45, 0.7], accent: [172, 60, 0.55] },
    light: { bg: "#f5f0e6", surface: "#ece6da", line: "#ddd4c4", line2: "#c9beaa", fg: "#17130e", main: [14, 88, 0.45], secondary: [30, 48, 0.38], accent: [172, 70, 0.3] },
  },
  cobalt: {
    note: "Periwinkle · ice slate · amber — cool ink, one warm highlight.",
    dark: { bg: "#0a0c12", surface: "#10131c", line: "#1d2230", line2: "#2a3043", fg: "#eceef6", main: [228, 100, 0.72], secondary: [205, 30, 0.72], accent: [28, 95, 0.62] },
    light: { bg: "#f3f5fa", surface: "#e9edf5", line: "#d7deeb", line2: "#bfc9dc", fg: "#0e1220", main: [228, 78, 0.5], secondary: [215, 30, 0.38], accent: [24, 90, 0.42] },
  },
  moss: {
    note: "Mint · sage · apricot — green-black and lichen, soft warm accent.",
    dark: { bg: "#0a0f0c", surface: "#101611", line: "#1c261f", line2: "#293629", fg: "#e9f0e6", main: [152, 70, 0.62], secondary: [100, 24, 0.7], accent: [30, 85, 0.65] },
    light: { bg: "#f1f4ec", surface: "#e6ebdd", line: "#d3dcc6", line2: "#bcc8ab", fg: "#101a12", main: [152, 80, 0.36], secondary: [100, 24, 0.34], accent: [28, 85, 0.4] },
  },
  plum: {
    note: "Violet · lilac · chartreuse — deep aubergine with an acid-green hit.",
    dark: { bg: "#0e0a12", surface: "#15101b", line: "#241c2d", line2: "#332741", fg: "#f1ecf6", main: [268, 90, 0.72], secondary: [300, 28, 0.72], accent: [78, 80, 0.6] },
    light: { bg: "#f6f2f8", surface: "#ece6f0", line: "#ddd3e4", line2: "#c8bad3", fg: "#170f1e", main: [268, 70, 0.5], secondary: [290, 25, 0.4], accent: [75, 85, 0.3] },
  },
  tide: {
    note: "Teal · seafoam grey · coral — deep sea-green with a coral flash.",
    dark: { bg: "#080d0e", surface: "#0e1516", line: "#1a2527", line2: "#263538", fg: "#e8f1f0", main: [176, 75, 0.55], secondary: [200, 25, 0.72], accent: [8, 90, 0.68] },
    light: { bg: "#eff5f4", surface: "#e2ecea", line: "#cfdedb", line2: "#b6cbc7", fg: "#0c1718", main: [176, 85, 0.27], secondary: [200, 30, 0.34], accent: [8, 80, 0.42] },
  },
};

let css = "";
const report = [];
const out = {};
for (const [name, p] of Object.entries(P)) {
  for (const mode of ["dark", "light"]) {
    const m = p[mode];
    const dir = mode === "dark" ? +1 : -1;
    const bgs = [m.bg, m.surface];
    const muted = step(m.fg, m.bg, bgs, 8);
    const subtle = step(m.fg, m.bg, bgs, MIN);
    const fitC = (c) => {
      if (typeof c !== "string") return fit(...c.slice(0, 2), c[2], dir, bgs);
      if (!bgs.every((b) => cr(c, b) >= MIN)) throw new Error(`${name}/${mode}: ${c} fails contrast`);
      return c;
    };
    const main = fitC(m.main);
    const secondary = fitC(m.secondary);
    const accent = fitC(m.accent);
    const onMain = cr(m.bg, main) >= cr("#ffffff", main) ? m.bg : "#ffffff";
    // stack-card category colours: hues spread around the three brand hues
    const hue = (c, fallback) => (typeof c === "string" ? fallback : c[0]);
    const mh = hue(m.main, name === "sage" ? 114 : 357);
    const hs = [mh, m.accent[0], mh + 45, m.accent[0] + 45, mh + 150, m.accent[0] + 150].map((h) => ((h % 360) + 360) % 360);
    const cats = hs.map((h) => fit(h, 66, mode === "dark" ? 0.66 : 0.42, dir, bgs));
    out[`${name}/${mode}`] = { bg: m.bg, surface: m.surface, fg: m.fg, muted, subtle, main, secondary, accent, cats };

    const sel = `html[data-palette="${name}"][data-theme="${mode}"]${name === "tide" && mode === "dark" ? ",\n:root" : ""}`;
    css += `${sel} {
  --bg: ${m.bg};
  --surface: ${m.surface};
  --line: ${m.line};
  --line-2: ${m.line2};
  --fg: ${m.fg};
  --muted: ${muted};
  --subtle: ${subtle};
  --main: ${main};
  --on-main: ${onMain};
  --secondary: ${secondary};
  --accent: ${accent};
${m.block ? `  --block: ${m.block};
` : ""}${cats.map((c, i) => `  --cat-${i + 1}: ${c};`).join("\n")}
}
`;
    const row = (label, c) => `${label}:${c} (${cr(c, m.bg).toFixed(1)}/${cr(c, m.surface).toFixed(1)})`;
    report.push(`${(name + "/" + mode).padEnd(13)} ${row("fg", m.fg)} ${row("muted", muted)} ${row("subtle", subtle)} ${row("main", main)} ${row("sec", secondary)} ${row("acc", accent)} onMain:${cr(onMain, main).toFixed(1)}`);
  }
}
writeFileSync(process.argv[2], css);
console.log(report.join("\n"));
console.log("\nweakest text contrast across everything:",
  Math.min(...Object.values(out).flatMap((o) => [o.muted, o.subtle, o.main, o.secondary, o.accent, ...o.cats].flatMap((c) => [cr(c, o.bg), cr(c, o.surface)]))).toFixed(2));
writeFileSync(process.argv[2].replace(".css", ".json"), JSON.stringify(out, null, 1));
