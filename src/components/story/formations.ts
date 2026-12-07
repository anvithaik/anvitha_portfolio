/**
 * The shapes the drop takes, chapter by chapter. Each is N particles as
 * xyzw (w is a free seed), in world units around the origin.
 */

export type Formation = Float32Array;

/** A deterministic random stream, so every visit draws the same shapes. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gauss = (r: () => number) => {
  const u = Math.max(1e-6, r());
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
};

function make(n: number, seed: number, fill: (i: number, r: () => number, out: number[]) => void): Formation {
  const r = rng(seed);
  const a = new Float32Array(n * 4);
  const p = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    fill(i, r, p);
    a[i * 4] = p[0];
    a[i * 4 + 1] = p[1];
    a[i * 4 + 2] = p[2];
    a[i * 4 + 3] = r();
  }
  return a;
}

/** Monsoon rain: a deep box the shader keeps falling. */
export function rain(n: number, w: number) {
  return make(n, 1, (_, r, p) => {
    p[0] = (r() - 0.5) * w * 1.5;
    p[1] = (r() - 0.5) * 9;
    p[2] = (r() - 0.5) * 8 - 1;
  });
}

/** One drop: a teardrop surface with a little body inside. */
export function drop(n: number) {
  return make(n, 2, (i, r, p) => {
    const t = Math.acos(1 - 2 * r());
    const f = r() * Math.PI * 2;
    const inside = i % 5 === 0 ? Math.cbrt(r()) : 1;
    const y = -Math.cos(t);
    // Round below, drawn to a point above.
    const pinch = y > 0 ? Math.pow(1 - y, 1.1) : 1;
    const rad = Math.sin(t) * pinch * inside;
    p[0] = Math.cos(f) * rad * 1.05;
    p[2] = Math.sin(f) * rad * 1.05;
    p[1] = (y * 1.25 + (y > 0 ? y * y * 0.55 : 0)) * inside - 0.1;
  });
}

/** A leaf: midrib, paired veins, an outline and a light fill. */
export function leaf(n: number) {
  const L = 2.1;
  const half = (y: number) => {
    const u = (y + L) / (2 * L);
    return 1.05 * Math.pow(Math.sin(Math.PI * u), 0.85) * (1 - 0.25 * u);
  };
  const veins = 8;
  return make(n, 3, (_, r, p) => {
    const k = r();
    let x = 0;
    let y = 0;
    if (k < 0.18) {
      y = -L + r() * 2 * L;
      x = 0;
    } else if (k < 0.62) {
      const v = Math.floor(r() * veins);
      const side = r() < 0.5 ? -1 : 1;
      const y0 = -L * 0.8 + (v / (veins - 1)) * L * 1.5;
      const s = r();
      const reach = half(y0 + 0.5) * 0.92;
      x = side * s * reach;
      y = y0 + s * 0.55 + Math.sin(s * 2) * 0.05;
    } else if (k < 0.85) {
      y = -L + r() * 2 * L;
      x = (r() < 0.5 ? -1 : 1) * half(y);
    } else {
      y = -L + r() * 2 * L;
      x = (r() * 2 - 1) * half(y);
    }
    x += gauss(r) * 0.012;
    y += gauss(r) * 0.012;
    // Tilt the leaf and give it a gentle curl.
    const a = -0.55;
    p[0] = x * Math.cos(a) - y * Math.sin(a);
    p[1] = x * Math.sin(a) + y * Math.cos(a);
    p[2] = 0.35 * x * x - 0.1 * y;
  });
}

/** Text drawn in the site's face, sampled into particles. */
export function text(
  n: number,
  seed: number,
  str: string,
  family: string,
  width: number,
  opts: { weight?: number; depth?: number } = {},
) {
  const { weight = 800, depth = 0.25 } = opts;
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const px = 220;
  ctx.font = `${weight} ${px}px ${family}`;
  const m = ctx.measureText(str);
  const tw = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + 20;
  const th = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) + 20;
  c.width = tw;
  c.height = th;
  ctx.font = `${weight} ${px}px ${family}`;
  ctx.fillStyle = "#fff";
  ctx.fillText(str, 10 + m.actualBoundingBoxLeft, 10 + m.actualBoundingBoxAscent);
  const data = ctx.getImageData(0, 0, tw, th).data;
  const pts: number[] = [];
  for (let y = 0; y < th; y += 1) {
    for (let x = 0; x < tw; x += 1) {
      if (data[(y * tw + x) * 4 + 3] > 140) pts.push(x, y);
    }
  }
  const scale = width / tw;
  const count = pts.length / 2 || 1;
  return make(n, seed, (_, r, p) => {
    const j = Math.floor(r() * count) * 2;
    p[0] = (pts[j] + r() - tw / 2) * scale;
    p[1] = -(pts[j + 1] + r() - th / 2) * scale;
    p[2] = gauss(r) * depth * 0.3;
  });
}

/** Four streams that meet and run on as one river. */
export function river(n: number) {
  const meet = [-0.4, 0];
  const starts = [
    [-4.6, 1.9],
    [-4.8, 0.7],
    [-4.7, -0.6],
    [-4.4, -1.8],
  ];
  return make(n, 5, (_, r, p) => {
    if (r() < 0.42) {
      const k = Math.floor(r() * 4);
      const s = r();
      const e = s * s * (3 - 2 * s);
      const [x0, y0] = starts[k];
      p[0] = x0 + (meet[0] - x0) * s;
      p[1] = y0 + (meet[1] - y0) * e + Math.sin(s * 6 + k) * 0.12 * (1 - s);
      p[2] = gauss(r) * 0.05;
      p[1] += gauss(r) * 0.05;
    } else {
      const s = r();
      p[0] = meet[0] + s * 5.2;
      const w = 0.12 + s * 0.28;
      p[1] = meet[1] + Math.sin(s * 5.5) * 0.45 - s * 0.3 + gauss(r) * w * 0.5;
      p[2] = gauss(r) * w * 0.6;
    }
  });
}

/** Fourteen meeting places, linked: people and the workers near them. */
export function network(n: number) {
  const r0 = rng(60);
  const nodes: number[][] = [];
  // Spread over an oval, kept apart, so the links read as a web.
  for (let tries = 0; nodes.length < 14 && tries < 5000; tries++) {
    const a = r0() * Math.PI * 2;
    const d = Math.sqrt(r0());
    const c = [Math.cos(a) * d * 2.9, Math.sin(a) * d * 1.7, (r0() - 0.5) * 1.4];
    if (nodes.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1]) > (tries < 4000 ? 0.75 : 0))) nodes.push(c);
  }
  const edges: number[][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])])
      .filter(([j]) => j !== i)
      .sort((x, y) => x[1] - y[1])
      .slice(0, 3);
    for (const [j] of near) if (j > i) edges.push([i, j]);
  });
  return make(n, 6, (_, r, p) => {
    if (r() < 0.5) {
      const c = nodes[Math.floor(r() * nodes.length)];
      const rad = 0.2 * Math.cbrt(r());
      const t = Math.acos(1 - 2 * r());
      const f = r() * Math.PI * 2;
      p[0] = c[0] + Math.sin(t) * Math.cos(f) * rad;
      p[1] = c[1] + Math.cos(t) * rad;
      p[2] = c[2] + Math.sin(t) * Math.sin(f) * rad;
    } else {
      const [i, j] = edges[Math.floor(r() * edges.length)];
      const s = r();
      const a = nodes[i];
      const b = nodes[j];
      const lift = Math.sin(s * Math.PI) * 0.12;
      p[0] = a[0] + (b[0] - a[0]) * s + gauss(r) * 0.015;
      p[1] = a[1] + (b[1] - a[1]) * s + lift + gauss(r) * 0.015;
      p[2] = a[2] + (b[2] - a[2]) * s + gauss(r) * 0.015;
    }
  });
}

/** Records in a table: a header row and ruled lines. */
export function table(n: number) {
  const cols = [-2.6, -0.9, 0.9, 1.9, 2.8];
  const rows = 7;
  const top = 1.5;
  const step = 0.5;
  return make(n, 7, (_, r, p) => {
    const k = r();
    if (k < 0.25) {
      p[0] = cols[0] + r() * (cols[cols.length - 1] - cols[0]);
      p[1] = top - r() * step * 0.8;
    } else if (k < 0.7) {
      const row = 1 + Math.floor(r() * rows);
      p[0] = cols[0] + r() * (cols[cols.length - 1] - cols[0]);
      p[1] = top - row * step;
    } else {
      const c = cols[Math.floor(r() * cols.length)];
      p[0] = c;
      p[1] = top - r() * step * (rows + 0.2);
    }
    p[0] += gauss(r) * 0.012;
    p[1] += gauss(r) * 0.012;
    p[2] = gauss(r) * 0.04 + p[0] * 0.12;
  });
}

/** A small neural network: layers of nodes and the weights between them. */
export function neural(n: number) {
  const layers = [4, 6, 7, 6, 3];
  const nodes: number[][][] = layers.map((count, li) =>
    Array.from({ length: count }, (_, k) => [
      -3.2 + li * 1.6,
      ((k - (count - 1) / 2) * 0.62),
      Math.sin(li + k) * 0.25,
    ]),
  );
  return make(n, 8, (_, r, p) => {
    if (r() < 0.4) {
      const li = Math.floor(r() * layers.length);
      const c = nodes[li][Math.floor(r() * layers[li])];
      const rad = 0.11 * Math.cbrt(r());
      const t = Math.acos(1 - 2 * r());
      const f = r() * Math.PI * 2;
      p[0] = c[0] + Math.sin(t) * Math.cos(f) * rad;
      p[1] = c[1] + Math.cos(t) * rad;
      p[2] = c[2] + Math.sin(t) * Math.sin(f) * rad;
    } else {
      const li = Math.floor(r() * (layers.length - 1));
      const a = nodes[li][Math.floor(r() * layers[li])];
      const b = nodes[li + 1][Math.floor(r() * layers[li + 1])];
      const s = r();
      p[0] = a[0] + (b[0] - a[0]) * s;
      p[1] = a[1] + (b[1] - a[1]) * s;
      p[2] = a[2] + (b[2] - a[2]) * s;
    }
  });
}
