#!/usr/bin/env node
/**
 * Build a town's poster map from OpenStreetMap.
 *
 *   node scripts/build-town-map.mjs \
 *     --slug pai --bbox 98.37,19.29,98.53,19.43 --width 1000
 *
 * Fetches roads and waterways from Overpass, simplifies them with
 * Douglas-Peucker, projects them into an SVG viewBox and writes a typed TS
 * module. The result is checked in: it is a build-time asset, not a runtime
 * fetch, and it is what lets the homepage paint a real map with zero JS.
 *
 * Re-run when a town's roads change materially, or when the bbox moves.
 * Attribution is carried in the asset itself — © OpenStreetMap contributors.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, arg, i, all) => {
    if (arg.startsWith('--')) acc.push([arg.slice(2), all[i + 1]]);
    return acc;
  }, [])
);

const slug = args.slug ?? 'pai';
const bbox = (args.bbox ?? '98.37,19.29,98.53,19.43').split(',').map(Number);
const width = Number(args.width ?? 1000);
const rawPath = args.raw ?? `/tmp/${slug}-overpass.json`;
const outPath =
  args.out ?? `src/data/towns/${slug}.map.ts`;

if (bbox.length !== 4 || bbox.some(Number.isNaN)) {
  console.error('--bbox must be west,south,east,north');
  process.exit(1);
}

const [w, s, e, n] = bbox;

if (!existsSync(rawPath)) {
  const query = `[out:json][timeout:120];(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|track|path|pedestrian)$"](${s},${w},${n},${e});way["waterway"~"^(river|stream|canal)$"](${s},${w},${n},${e}););out geom;`;
  console.log(`fetching ${slug} from Overpass…`);
  execFileSync(
    'curl',
    [
      '-s',
      '--max-time',
      '300',
      '-H',
      'User-Agent: w2aw-map-builder/1.0',
      '--data-urlencode',
      `data=${query}`,
      'https://overpass-api.de/api/interpreter',
      '-o',
      rawPath,
    ],
    { stdio: 'inherit' }
  );
}

const raw = JSON.parse(readFileSync(rawPath, 'utf8'));

const cos = Math.cos((((s + n) / 2) * Math.PI) / 180);
const height = Math.round((width * (n - s)) / ((e - w) * cos));

const project = (lon, lat) => [
  ((lon - w) / (e - w)) * width,
  ((n - lat) / (n - s)) * height,
];

function perp(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (dx === 0 && dy === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t =
    ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  const cx = a[0] + Math.max(0, Math.min(1, t)) * dx;
  const cy = a[1] + Math.max(0, Math.min(1, t)) * dy;
  return Math.hypot(p[0] - cx, p[1] - cy);
}

function simplify(points, tol) {
  if (points.length < 3) return points;
  let maxD = 0;
  let idx = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = perp(points[i], points[0], points.at(-1));
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD <= tol) return [points[0], points.at(-1)];
  return [
    ...simplify(points.slice(0, idx + 1), tol).slice(0, -1),
    ...simplify(points.slice(idx), tol),
  ];
}

function length(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(
      points[i][0] - points[i - 1][0],
      points[i][1] - points[i - 1][1]
    );
  }
  return total;
}

const KIND = {
  river: 'water',
  stream: 'water',
  canal: 'water',
  motorway: 'roadMajor',
  trunk: 'roadMajor',
  primary: 'roadMajor',
  secondary: 'roadMajor',
  tertiary: 'roadMajor',
  unclassified: 'roadMinor',
  residential: 'roadMinor',
  track: 'roadMinor',
  path: 'path',
  pedestrian: 'path',
  footway: 'path',
};

// Tolerance and minimum length are in viewBox units, where `width` spans the
// bbox — so 1 unit is roughly (bbox width / width) metres.
const TOL = { water: 1.6, roadMajor: 1.4, roadMinor: 2.2, path: 3.5 };
const MIN_LEN = { water: 0, roadMajor: 3, roadMinor: 4, path: 8 };

const layers = { water: [], roadMajor: [], roadMinor: [], path: [] };

for (const el of raw.elements ?? []) {
  if (!el.geometry) continue;
  const kind = KIND[el.tags?.waterway ?? el.tags?.highway];
  if (!kind) continue;

  let pts = el.geometry
    .filter(g => g && typeof g.lat === 'number')
    .map(g => project(g.lon, g.lat));
  if (pts.length < 2) continue;

  pts = simplify(pts, TOL[kind]);
  if (pts.length < 2 || length(pts) < MIN_LEN[kind]) continue;

  const r = v => Math.round(v * 10) / 10;
  layers[kind].push(
    `M${r(pts[0][0])} ${r(pts[0][1])}` +
      pts
        .slice(1)
        .map(p => `L${r(p[0])} ${r(p[1])}`)
        .join('')
  );
}

const asset = {
  town: slug,
  source: '© OpenStreetMap contributors (ODbL), via Overpass API',
  bbox: [w, s, e, n],
  viewBox: [0, 0, width, height],
  layers,
};

const body = `/**
 * Generated poster-map geometry for ${slug}.
 *
 * Source: ${asset.source}.
 * Built by scripts/build-town-map.mjs — do not edit by hand.
 * Coordinates are already in the SVG viewBox space below; see lib/geo.project
 * for the forward transform used to place pins.
 */

export interface MapAsset {
  town: string;
  source: string;
  bbox: [number, number, number, number];
  viewBox: [number, number, number, number];
  layers: Record<'water' | 'roadMajor' | 'roadMinor' | 'path', string[]>;
}

export const ${slug.replace(/[^a-zA-Z]/g, '')}Map: MapAsset = ${JSON.stringify(asset)};
`;

writeFileSync(outPath, body);

console.log(`viewBox ${width}x${height}`);
for (const [k, v] of Object.entries(layers)) console.log(`  ${k}: ${v.length}`);
console.log(`wrote ${outPath} (${body.length} bytes)`);
