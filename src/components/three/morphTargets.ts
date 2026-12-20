/**
 * Point-cloud targets for the home page's scroll morph. Every target has exactly `n`
 * points, so the same particles can flow from the orca into each service icon:
 *  - "orca": dots sampled from the brand's orca artwork (dense, bright markings; sparser body)
 *  - "icon:<service-slug>": a glyph drawn once on an offscreen canvas, sampled into dots,
 *    rim pixels marked brighter so the icon reads crisply
 */
import { mulberry32 } from "./orcaMesh";
import { icons } from "@/content/serviceIcons";
import { ORCA_IMG, ORCA_IMG_DATA } from "./orcaImageData";

export type Target = {
  pos: Float32Array;
  tone: Float32Array;
  /** per-dot size multiplier (finer dots on outlines); 1 when absent */
  scale?: Float32Array;
  normal: Float32Array;
  /** bounding size and centre in model units, used to fit the target into its anchor */
  w: number;
  h: number;
  cx: number;
  cy: number;
};

const cache = new Map<string, Target>();

export function getTarget(key: string, n: number): Target {
  const k = `${key}:${n}`;
  let t = cache.get(k);
  if (!t) {
    t = key === "orca" ? orcaDots(n) : iconDots(key.replace(/^icon:/, ""), n);
    cache.set(k, t);
  }
  return t;
}

function orcaDots(n: number): Target {
  const { count, bbox } = ORCA_IMG;
  const raw = Uint8Array.from(atob(ORCA_IMG_DATA), (c) => c.charCodeAt(0));
  const xs = new Uint16Array(raw.buffer, 0, count);
  const ys = new Uint16Array(raw.buffer, count * 2, count);
  const ts = raw.subarray(count * 4, count * 5);
  const ss = raw.subarray(count * 5, count * 6);
  const ds = raw.subarray(count * 6, count * 7);
  // the orca (head right, tail left) spans 5.4 model units, centred on the origin
  const [x0, y0, x1, y1] = bbox;
  const k = 5.4 / (x1 - x0);
  const cxp = (x0 + x1) / 2, cyp = (y0 + y1) / 2;
  const rnd = mulberry32(5);
  const pos = new Float32Array(n * 3);
  const tone = new Float32Array(n);
  const scale = new Float32Array(n);
  // points are stored so any prefix is an even subset: phones simply take fewer
  const m = Math.min(n, count);
  for (let i = 0; i < n; i++) {
    const j = i % m;
    pos[i * 3] = ((xs[j] / 30) - cxp) * k;
    pos[i * 3 + 1] = -((ys[j] / 30) - cyp) * k;
    // a rounded body: the outline sits on the mid-plane, the interior bulges both ways,
    // so the silhouette stays crisp as the orca turns
    const d = Math.sqrt(ds[j] / 255);
    pos[i * 3 + 2] = (rnd() < 0.5 ? -1 : 1) * d * (0.18 + rnd() * 0.22);
    tone[i] = ts[j] / 255;
    scale[i] = (ss[j] / 255) * 1.15; // stored 0–1; the orca reads a touch larger than the icons
  }
  return { pos, tone, scale, normal: new Float32Array(n * 3), w: 5.4, h: (y1 - y0) * k, cx: 0, cy: 0 };
}

/* ─────────────────────────── service icons ─────────────────────────── */

/** Every service slug that has an icon (for idle-time prewarming). */
export const iconKeys = Object.keys(icons);

const S = 200; // drawing box (px)

function iconDots(slug: string, n: number): Target {
  const icon = icons[slug] ?? icons["website-design-development"];
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const c = cv.getContext("2d", { willReadFrequently: true })!;
  c.fillStyle = c.strokeStyle = "#fff";
  c.lineCap = "round";
  c.lineJoin = "round";
  // 24-unit grid → 200px box with a small margin
  const u = (S * 0.9) / 24;
  c.setTransform(u, 0, 0, u, S * 0.05, S * 0.05);
  c.lineWidth = 2.1;
  for (const d of icon.paths) {
    const p = new Path2D(d);
    if (icon.mode === "fill") c.fill(p, "evenodd");
    else c.stroke(p);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const data = c.getImageData(0, 0, S, S).data;
  const filled: number[] = [];
  const edge = new Uint8Array(S * S);
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < S && y < S && data[(y * S + x) * 4 + 3] > 110;
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++)
      if (on(x, y)) {
        filled.push(y * S + x);
        if (!on(x - 2, y) || !on(x + 2, y) || !on(x, y - 2) || !on(x, y + 2)) edge[y * S + x] = 1;
      }
  const rnd = mulberry32(slug.length * 131 + slug.charCodeAt(0));
  const pos = new Float32Array(n * 3);
  const tone = new Float32Array(n);
  const k = 3.2 / S; // icon spans 3.2 model units
  // dots are ordered around the centre, the same way in every icon: a dot keeps its side of the
  // shape when one icon flows into the next, so the cloud never crosses itself into a tangle
  const spots = Array.from({ length: n }, () => {
    const idx = filled.length ? filled[Math.floor(rnd() * filled.length)] : 0;
    return { idx, a: Math.atan2(Math.floor(idx / S) - S / 2, (idx % S) - S / 2) };
  }).sort((p, q) => p.a - q.a);
  for (let i = 0; i < n; i++) {
    const { idx } = spots[i];
    const px = (idx % S) + rnd();
    const py = Math.floor(idx / S) + rnd();
    pos.set([(px - S / 2) * k, -(py - S / 2) * k, (rnd() - 0.5) * 0.3], i * 3);
    tone[i] = edge[idx] ? 0.55 : 0;
  }
  return { pos, tone, normal: new Float32Array(n * 3), w: 3.2, h: 3.2, cx: 0, cy: 0 };
}
