// Deterministic line-art generators for the decorative plates.
// Everything runs at build time, so the site still ships no JavaScript for them.

/** Seeded PRNG: the same string always draws the same plate. */
export function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const f = (n) => Math.round(n * 10) / 10;

/**
 * One horizontally tiling ridgeline. Frequencies are whole cycles per tile,
 * so x = 0 and x = width line up and the row can scroll forever.
 */
export function ridgeRow(r, { width, base, amp, step = 10, envelope = null }) {
  const k = [1 + Math.floor(r() * 2), 3 + Math.floor(r() * 3), 6 + Math.floor(r() * 3)];
  const p = [r() * 6.283, r() * 6.283, r() * 6.283];
  const y = (x) => {
    const t = (x / width) * 6.283;
    const s = 0.55 * Math.sin(k[0] * t + p[0]) + 0.3 * Math.sin(k[1] * t + p[1]) + 0.15 * Math.sin(k[2] * t + p[2]);
    const peak = Math.pow(s * 0.5 + 0.5, 1.7);
    return base - amp * peak * (envelope ? envelope(x) : 1);
  };
  let line = '';
  for (let x = -step; x <= width + step; x += step) line += `${x === -step ? 'M' : 'L'}${x} ${f(y(x))}`;
  return line;
}

/** Layered hills with a sun behind them. */
export function ridge(r, w, h) {
  const rows = Math.round(h / 15);
  const cx = w * (0.3 + r() * 0.4);
  const envelope = (x) => 0.25 + 0.75 * Math.exp(-Math.pow((x - cx) / (w * 0.3), 2));
  const lines = [];
  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1);
    lines.push({ d: ridgeRow(r, { width: w, base: h * 0.36 + t * h * 0.66, amp: h * (0.12 + 0.2 * r()), step: 8, envelope }), o: f(0.35 + 0.65 * t) });
  }
  return { lines, sun: { x: f(cx + w * (r() > 0.5 ? 0.16 : -0.16)), y: f(h * 0.3), r: f(h * 0.15) } };
}

/** Concentric rings with broken arcs. Reads as a radar, or a lock. */
export function rings(r, w, h) {
  const cx = f(w * (0.36 + r() * 0.28)), cy = f(h * (0.42 + r() * 0.16));
  const out = { cx, cy, rings: [], ticks: [], dot: null };
  const max = Math.hypot(w, h) * 0.62;
  let i = 0;
  for (let rad = 12; rad < max; rad += 13, i++) {
    const circ = 2 * Math.PI * rad;
    const roll = r();
    const ring = { r: rad, rot: Math.floor(r() * 360), kind: 'plain' };
    if (roll < 0.26 && rad > 20) { ring.kind = 'arc'; ring.dash = `${f(circ * (0.12 + r() * 0.3))} ${f(circ)}`; }
    else if (roll < 0.44) { ring.kind = 'dashed'; ring.dash = `2 ${f(3 + r() * 5)}`; }
    out.rings.push(ring);
    if (!out.dot && rad > 40 && r() < 0.3) {
      const a = r() * 6.283;
      out.dot = { x: f(cx + Math.cos(a) * rad), y: f(cy + Math.sin(a) * rad) };
    }
  }
  if (!out.dot) out.dot = { x: f(cx + 52), y: cy };
  for (let a = 0; a < 360; a += 15) out.ticks.push(a);
  return out;
}

/** A grid of simple modules: quarter discs, arcs, squares, hatching. */
export function blocks(r, w, h) {
  const size = h / 5;
  const cols = Math.ceil(w / size);
  const cells = [];
  let spark = false;
  for (let row = 0; row < 5; row++) for (let col = 0; col < cols; col++) {
    const roll = r();
    const rot = Math.floor(r() * 4) * 90;
    let kind = 'empty';
    if (roll < 0.2) kind = 'quarter';
    else if (roll < 0.36) kind = 'arcs';
    else if (roll < 0.46) kind = 'square';
    else if (roll < 0.56) kind = 'hatch';
    else if (roll < 0.63) kind = 'disc';
    else if (roll < 0.7) kind = 'frame';
    if (kind === 'disc' && !spark) { kind = 'spark'; spark = true; }
    cells.push({ x: f(col * size), y: f(row * size), kind, rot });
  }
  if (!spark) cells[Math.floor(r() * cells.length)].kind = 'spark';
  return { size: f(size), cells };
}

/** A small dependency graph. */
export function graph(r, w, h) {
  const nodes = [];
  const want = Math.round(w / 34);
  let guard = 0;
  while (nodes.length < want && guard++ < 900) {
    const n = { x: f(w * (0.06 + r() * 0.88)), y: f(h * (0.12 + r() * 0.76)), r: f(4 + r() * 6), square: r() < 0.3, solid: r() < 0.3 };
    if (nodes.every((m) => Math.hypot(m.x - n.x, m.y - n.y) > h * 0.24)) nodes.push(n);
  }
  const edges = new Set();
  nodes.forEach((n, i) => {
    nodes.map((m, j) => [Math.hypot(m.x - n.x, m.y - n.y), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 2)
      .forEach(([, j]) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  const hub = Math.floor(r() * nodes.length);
  return { nodes, hub, edges: [...edges].map((e) => e.split('-').map(Number)).map(([a, b]) => ({ a: nodes[a], b: nodes[b], dashed: r() < 0.25 })) };
}

/** Nested irregular contours around two centres. Tree rings, or a map of somewhere. */
export function contour(r, w, h) {
  const groups = [];
  const centres = [[0.28 + r() * 0.12, 0.6 + r() * 0.15], [0.66 + r() * 0.12, 0.3 + r() * 0.15]];
  for (const [fx, fy] of centres) {
    const cx = w * fx, cy = h * fy;
    const p = [r() * 6.283, r() * 6.283, r() * 6.283];
    const count = 7 + Math.floor(r() * 3);
    const gap = Math.min(w, h) * 0.075;
    const rings = [];
    for (let i = count; i >= 1; i--) {
      let d = '';
      for (let a = 0; a <= 72; a++) {
        const t = (a / 72) * 6.283;
        const rad = i * gap * (1 + 0.16 * Math.sin(2 * t + p[0]) + 0.09 * Math.sin(3 * t + p[1]) + 0.05 * Math.sin(5 * t + p[2]));
        d += `${a === 0 ? 'M' : 'L'}${f(cx + Math.cos(t) * rad)} ${f(cy + Math.sin(t) * rad)}`;
      }
      rings.push(`${d}Z`);
    }
    groups.push({ rings, cx: f(cx), cy: f(cy) });
  }
  return { groups, dot: r() < 0.5 ? 0 : 1 };
}

/** Which motif stands in for a blog post, judged from its tags. */
export function blogMotif(tags) {
  const has = (...names) => names.some((n) => tags.includes(n));
  if (has('graphics', 'game dev')) return 'ridge';
  if (has('iso 27001', 'grc', 'audit')) return 'rings';
  if (has('security', 'identity')) return 'graph';
  if (has('software', 'engineering')) return 'blocks';
  return 'contour';
}

/** Log entries get a poster motif by medium. */
export const logMotif = { game: 'blocks', movie: 'rings', show: 'ridge', book: 'contour' };
