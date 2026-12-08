export type Shard = {
  /** polygon vertices in viewport px */
  points: [number, number][];
  /** bounding box clipped to the viewport */
  x0: number;
  y0: number;
  w: number;
  h: number;
  /** centroid (clamped into the bbox) */
  cx: number;
  cy: number;
};

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Radial + concentric fracture around an impact point.
 * `rays * rings` shards: a triangle fan at the centre, then bands out past the viewport corners.
 */
export function fracture(
  W: number,
  H: number,
  impact: { x: number; y: number },
  { rays, rings, seed = 7 }: { rays: number; rings: 3 | 4; seed?: number },
): Shard[] {
  const rnd = mulberry32(seed);
  const far =
    Math.max(
      Math.hypot(impact.x, impact.y),
      Math.hypot(W - impact.x, impact.y),
      Math.hypot(impact.x, H - impact.y),
      Math.hypot(W - impact.x, H - impact.y),
    ) * 1.15;
  const f = rings === 4 ? [0.1, 0.24, 0.5, 1] : [0.14, 0.4, 1];

  // Shared vertex table so neighbouring shards meet exactly
  const a0 = rnd() * Math.PI * 2;
  const v: [number, number][][] = [];
  for (let i = 0; i < rays; i++) {
    const a = a0 + (i + (rnd() - 0.5) * 0.55) * ((Math.PI * 2) / rays);
    const row: [number, number][] = [];
    for (let k = 0; k < rings; k++) {
      const r = far * f[k] * (k === rings - 1 ? 1 : 1 + (rnd() - 0.5) * 0.22);
      row.push([impact.x + Math.cos(a) * r, impact.y + Math.sin(a) * r]);
    }
    v.push(row);
  }

  const cells: [number, number][][] = [];
  for (let i = 0; i < rays; i++) {
    const j = (i + 1) % rays;
    cells.push([[impact.x, impact.y], v[i][0], v[j][0]]);
    for (let k = 0; k < rings - 1; k++) cells.push([v[i][k], v[j][k], v[j][k + 1], v[i][k + 1]]);
  }

  const out: Shard[] = [];
  for (const pts of cells) {
    const gx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const gy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    // Inflate ~0.75px so anti-aliased seams between shards never show as hairline cracks
    const points = pts.map(([x, y]) => {
      const dx = x - gx;
      const dy = y - gy;
      const d = Math.hypot(dx, dy) || 1;
      return [x + (dx / d) * 0.75, y + (dy / d) * 0.75] as [number, number];
    });
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs)));
    const y0 = Math.max(0, Math.floor(Math.min(...ys)));
    const x1 = Math.min(W, Math.ceil(Math.max(...xs)));
    const y1 = Math.min(H, Math.ceil(Math.max(...ys)));
    if (x1 - x0 < 2 || y1 - y0 < 2) continue; // entirely off-screen
    out.push({
      points,
      x0,
      y0,
      w: x1 - x0,
      h: y1 - y0,
      cx: Math.min(x1, Math.max(x0, gx)),
      cy: Math.min(y1, Math.max(y0, gy)),
    });
  }
  return out;
}
