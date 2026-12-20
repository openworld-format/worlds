// Makes two worlds of the Earth, each a YAML folder: earth-cylinder (80 cells round, without the
// poles) and earth-globe (a sphere of 2,562 cells, 12 of them pentagons).
//   cd .github/earth && npm install && npm run make
//   npx openworld-validator earth-globe --out earth-globe/earth-globe.owf   (from the repository's root)
// Coastlines and borders: Natural Earth (public domain), through the npm package world-atlas.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import YAML from "yaml";
import { surface, cellsOf, DMShape } from "openworld-core";
import { REGIONS, SEAS, KINDS, ground, ISLANDS, PLACES, POLES } from "./regions.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const atlas = createRequire(import.meta.url)("world-atlas/countries-50m.json");
const DEG = 180 / Math.PI;
const mod = (n, m) => ((n % m) + m) % m;
const lon = (x) => mod(x + 180, 360) - 180;

// ---------- which country a place is in ----------
const countries = feature(atlas, atlas.objects.countries).features.map((f) => {
  const polygons = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  // a coast that crosses the 180th meridian (Chukotka, Fiji) goes on past it, instead of back round the world
  const unroll = (ring) => { let turn = 0; return ring.map(([x, y], i) => { const d = i ? x - ring[i - 1][0] : 0; turn += d > 180 ? -360 : d < -180 ? 360 : 0; return [x + turn, y]; }); };
  return { name: f.properties.name, polygons: polygons.map((given) => {
    // the coast of Antarctica goes round the world, after a first ring drawn along the pole: it closes at the pole
    const round = given.length > 1 && given[0].every((p) => p[1] < -89);
    const rings = (round ? given.slice(1) : given).map(unroll);
    if (round) rings[0].push([rings[0].at(-1)[0], -90], [rings[0][0][0], -90]);
    const xs = rings[0].map((p) => p[0]), ys = rings[0].map((p) => p[1]);
    return { rings, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  }) };
});
const inRing = (ring, x, y) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
};
function countryAt(at, y) {
  if (y < -85) return "Antarctica";
  for (const c of countries) for (const p of c.polygons) for (const x of [at, at - 360, at + 360])
    if (x >= p.x0 && x <= p.x1 && y >= p.y0 && y <= p.y1 && inRing(p.rings[0], x, y) && !p.rings.slice(1).some((r) => inRing(r, x, y))) return c.name;
  return null;
}
const regionList = Object.entries(REGIONS).flatMap(([continent, [, rs]]) => Object.entries(rs).map(([id, [name, list, test]]) => ({ id, name, continent, list, test })));
const regionAt = (country, x, y) => regionList.find((r) => r.list.includes(country) && (!r.test || r.test(x, y)))?.id ?? null;

// ---------- the two maps ----------
// each gives its cells: { x, y, at: [lon, lat], around: [[lon, lat], …] } (points in the cell, its centre first)
function cylinderCells() {
  const width = 80, rows = 35, deg = 360 / width, top = 77, sf = surface({ form: "cylinder", width });
  const g = DMShape.grid(true), cells = [];
  const geo = ([px, py]) => [lon(px * deg - 180), top - (py - 1 / Math.sqrt(3)) * deg];
  for (let y = 0; y < rows; y++) for (let x = 0; x < width; x++) {
    const c = g.centre(x, y);
    cells.push({ x, y, at: geo(c), around: [c, ...g.corners(x, y).map((p) => p.map((v, i) => c[i] + (v - c[i]) * 0.6))].map(geo) });
  }
  return { sf, cells, spec: { form: "cylinder", width } };
}
function globeCells() {
  const spec = { form: "sphere", divisions: 16 }, sf = surface(spec);
  const geo = (p) => { const l = Math.hypot(...p); return [lon(Math.atan2(p[0], p[2]) * DEG - 180), Math.asin(p[1] / l) * DEG]; };
  const cells = cellsOf(sf).map(([x, y]) => {
    const c = sf.position(x, y), next = DMShape.HEX.map((d) => sf.step(x, y, d)).filter(Boolean).map((n) => sf.position(...n));
    return { x, y, at: geo(c), around: [c, ...next.map((p) => p.map((v, i) => c[i] + (v - c[i]) * 0.35))].map(geo) };
  });
  return { sf, cells, spec };
}

const away = ([ax, ay], [bx, by]) => { const r = 1 / DEG; return Math.acos(Math.min(1, Math.sin(ay * r) * Math.sin(by * r) + Math.cos(ay * r) * Math.cos(by * r) * Math.cos((ax - bx) * r))) * DEG; };
const nearest = (cells, x, y) => cells.reduce((b, c) => (away(c.at, [x, y]) < away(b.at, [x, y]) ? c : b));

function classify({ sf, cells }) {
  const byKey = new Map(cells.map((c) => [`${c.x},${c.y}`, c]));
  for (const c of cells) {
    const found = c.around.map(([x, y]) => [countryAt(x, y), x, y]).filter(([n]) => n);
    if (found.length * 2 < c.around.length) continue;
    const votes = new Map();
    for (const [n, x, y] of found) { const r = regionAt(n, x, y); if (r) votes.set(r, (votes.get(r) || 0) + 1); }
    c.land = [...votes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "?";
    c.kind = ground(...c.at, found[0][0]);
  }
  for (const [x, y, region, kind] of ISLANDS) { const c = nearest(cells, x, y); if (!c.land) Object.assign(c, { land: region, kind }); }
  // a small country of no region goes with the land beside it
  for (const c of cells) if (c.land === "?") c.land = nearest(cells.filter((o) => o.land && o.land !== "?"), ...c.at).land;
  const places = [];
  for (const [id, name, x, y, site, region, description] of PLACES) {
    // on the nearest cell of its region's land, if there is one close by
    const own = cells.filter((o) => o.land === region && !o.place);
    if (!own.length) { console.log(`no land left for ${name} in ${region}`); continue; }
    const c = nearest(own, x, y);
    c.place = id;
    places.push({ id, name, site, region, description, cell: c });
  }
  if (sf.form === "sphere") for (const [id, name, y, region, description] of POLES) { const c = nearest(cells, 0, y); c.place = id; places.push({ id, name, site: "camp", region, description, cell: c }); }
  const next = (c) => DMShape.HEX.map((d) => sf.step(c.x, c.y, d)).map((n) => n && byKey.get(n.join())).filter(Boolean);
  for (const c of cells) if (!c.land) {
    const [x, y] = c.at;
    c.sea = SEAS.find(([, , test]) => test(x, y))[0];
    c.kind = y > 80 || y < -67 ? "pack-ice" : next(c).some((o) => o.land) ? "coast" : "ocean";
  }
  return places;
}

// the characters the kinds are drawn with
const GLYPH = { ocean: "~", coast: "-", "pack-ice": "i", jungle: "j", savanna: "v", steppe: "s", taiga: "t", tundra: "u", grassland: "g", farmland: "f", heath: "h", forest: "w", hills: "n", mountains: "m", marsh: "a", desert: "d", snow: "o" };
function draw(cells, width) {
  // round the join, the piece starts after the widest empty stretch of columns
  const used = new Set(cells.map((c) => c.x));
  let best = 0, left = 0;
  for (const x of used) { let gap = 0; while (gap < width && !used.has(mod(x - 1 - gap, width))) gap++; if (gap > best || (gap === best && x < left)) { best = gap; left = x; } }
  if (!best) left = 0;
  const top = Math.min(...cells.map((c) => c.y)), count = new Map();
  for (const c of cells) count.set(c.kind, (count.get(c.kind) || 0) + 1);
  const main = [...count].sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  for (const c of cells) (rows[c.y - top] ??= [])[mod(c.x - left, width)] = c.kind === main ? "." : GLYPH[c.kind];
  let text = "";
  const height = Math.max(rows.length, top % 2 ? 1 : 2);
  for (let i = 0; i < height; i++) text += `${(top + i) % 2 ? ">" : ""}${Array.from(rows[i] ?? [], (g) => g ?? " ").join("")}\n`;
  const terrain = Object.fromEntries([...count.keys()].filter((k) => k !== main).sort((a, b) => a.localeCompare(b, "en")).map((k) => [GLYPH[k], k]));
  return { ground: main, ...(Object.keys(terrain).length ? { terrain } : {}), origin: { x: left, y: top }, shape: text };
}

function write(name, map, info) {
  const dir = path.join(ROOT, name);
  for (const d of ["continents", "regions", "seas", "places"]) fs.rmSync(path.join(dir, d), { recursive: true, force: true });
  const put = (file, doc) => { const f = path.join(dir, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, YAML.stringify(doc, { lineWidth: 0 })); };
  const places = classify(map), { cells, sf, spec } = map;
  put("world.yaml", { format: "openworld", version: "0.14", world: { title: info.title, description: info.description, grid: info.grid, orientation: { up: "n" }, kinds: KINDS } });
  put("earth.yaml", { id: "earth", type: "location", name: "The Earth", description: info.earth, bounded: false, surface: spec, entry: "istanbul" });
  const has = new Map();
  for (const c of cells) if (!c.place) { const id = c.land ?? c.sea; if (!has.has(id)) has.set(id, []); has.get(id).push(c); }
  for (const [id, [title]] of Object.entries(REGIONS)) if (regionList.some((r) => r.continent === id && has.has(r.id))) put(`continents/${id}.yaml`, { id, type: "location", name: title, parent: "earth", group: true });
  for (const r of regionList) if (has.has(r.id)) put(`regions/${r.id}.yaml`, { id: r.id, type: "location", name: r.name, parent: r.continent, ...draw(has.get(r.id), sf.width) });
  put("seas/the-seas.yaml", { id: "the-seas", type: "location", name: "The Seas", parent: "earth", group: true });
  for (const [id, title] of SEAS) if (has.has(id)) put(`seas/${id}.yaml`, { id, type: "location", name: title, parent: "the-seas", ...draw(has.get(id), sf.width) });
  for (const p of places) {
    const region = regionList.find((r) => r.id === p.region);
    put(`places/${p.id}.yaml`, { id: p.id, type: "location", name: p.name, parent: region?.continent ?? "the-seas", site: p.site, description: p.description, ground: p.cell.kind, origin: { x: p.cell.x, y: p.cell.y } });
  }
  const off = places.map((p) => { const t = PLACES.find((q) => q[0] === p.id); return t ? [p.id, Math.round(away(p.cell.at, [t[2], t[3]]) * 111)] : null; }).filter((v) => v && v[1] > 450);
  console.log(`${name}: ${cells.length} cells, ${cells.filter((c) => c.land).length} of land; ${has.size} regions and seas; ${places.length} places${off.length ? `; far from where they are, in km: ${off.join(" ")}` : ""}`);
  return cells;
}

const about = "Coastlines are real, simplified to the size of a cell; regions, grounds and cities are chosen for play, not for geography lessons.";
export const maps = { cylinder: cylinderCells(), globe: globeCells() };
write("earth-cylinder", maps.cylinder, {
  title: "The Earth, as a cylinder",
  description: `The Earth on a hex map that joins its left side to its right one: sail west from Lisbon for long enough and you come back from the east. The poles are left out, as in many strategy games.\n\nAn example of \`surface: { form: cylinder }\` in the OpenWorld Format. ${about}`,
  earth: "The whole world but its poles, from the Arctic Ocean to the Southern one. A cell is 500 km wide at the equator, and less the further one goes from it.",
  grid: { size: 500, unit: "km" },
});
write("earth-globe", maps.globe, {
  title: "The Earth, as a globe",
  description: `The whole Earth as a sphere of 2,562 cells: 2,550 hexagons and the 12 pentagons without which hexagons cannot close. Two of the pentagons are the poles.\n\nAn example of \`surface: { form: sphere }\` in the OpenWorld Format. ${about}`,
  earth: "The whole world, poles included. A cell is about 480 km wide everywhere.",
  grid: { size: 480, unit: "km" },
});
