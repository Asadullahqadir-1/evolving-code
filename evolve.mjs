// Runs some generations and saves the world. No person writes the code of the creatures.
//   node evolve.mjs 20        twenty more generations
//   node evolve.mjs new 7     start a new world from random code, with seed 7
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { child, codeText, dice, parts, play, randomCode, RULES, score, season } from './docs/sim.js';

const FILE = new URL('./docs/world.json', import.meta.url), HOW_MANY = { hare: 120, fox: 60 }, MATCHES = 4, EXAMS = 12;
const average = list => list.reduce((a, b) => a + b, 0) / list.length;

export function begin(seed) {
  const r = dice(seed), world = { seed, generation: 0, next: 1, started: today(), updated: today(), hare: [], fox: [], line: {}, founders: {}, history: [] };
  for (const kind of ['hare', 'fox']) {
    world[kind] = Array.from({ length: HOW_MANY[kind] }, () => add(world, kind, randomCode(r), null, 'random code'));
    world.founders[kind] = world[kind].slice(0, 24).map(id => world.line[id].code);
  }
  measure(world);
  return world;
}
const today = () => new Date().toISOString().slice(0, 10);

function add(world, kind, code, mother, change) {
  const id = world.next++;
  world.line[id] = { kind, born: world.generation, mother, change, code };
  return id;
}

function shuffled(list, r) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export function generation(world) {
  const r = dice(world.seed * 100003 + world.generation), points = {}, seen = {}, code = id => world.line[id].code;
  for (const id of [...world.hare, ...world.fox]) points[id] = 0;
  for (let m = 0; m < MATCHES; m++) {
    const hares = shuffled(world.hare, r); let foxes = [];
    for (let g = 0; g < hares.length; g += RULES.hares) {
      if (foxes.length < RULES.foxes) foxes = shuffled(world.fox, r);
      const team = hares.slice(g, g + RULES.hares), pack = foxes.splice(0, RULES.foxes);
      const end = play(team.map(code), pack.map(code), Math.floor(r() * 1e9), season(world.generation)[1]);
      for (const c of end.all) { const id = c.kind === 'hare' ? team[c.i] : pack[c.i]; points[id] += score(c); (seen[id] = (seen[id] || 0) + 1); }
    }
  }
  const get = id => points[id] / (seen[id] || 1) - parts(code(id)) * .03;             // of two equal ones, the shorter code wins
  world.generation++;
  for (const kind of ['hare', 'fox']) {
    const ranked = [...world[kind]].sort((a, b) => get(b) - get(a)), elite = Math.round(ranked.length * .1);
    const parent = () => { let best = null; for (let i = 0; i < 4; i++) { const c = ranked[Math.floor(r() * ranked.length)]; if (best === null || get(c) > get(best)) best = c; } return best; };
    const young = ranked.slice(0, elite);
    while (young.length < ranked.length) {
      const mother = parent(), { code: c, change } = child(code(mother), code(parent()), r);
      young.push(add(world, kind, c, mother, change));
    }
    world[kind] = young;                               // the best is always first
  }
}

/** The same exam for every generation: against the random first ones, in the same worlds. */
export function measure(world) {
  const code = (kind, n) => world[kind].slice(0, n).map(id => world.line[id].code), F = world.founders, test = (hares, foxes, kind) =>
    average(Array.from({ length: EXAMS }, (_, i) => average(play(hares, foxes, 777 + i).all.filter(c => c.kind === kind).map(c => c.eaten))));
  const now = play(code('hare', RULES.hares), code('fox', RULES.foxes), 4242).all;
  world.history.push({ g: world.generation, hare: +test(code('hare', RULES.hares), F.fox.slice(0, RULES.foxes), 'hare').toFixed(2),
    fox: +test(F.hare.slice(0, RULES.hares), code('fox', RULES.foxes), 'fox').toFixed(2), alive: now.filter(c => c.kind === 'hare' && c.alive).length });
}

/** Keep only the living and their mothers, back to the first one. */
export function prune(world) {
  const keep = new Set();
  for (let id of [...world.hare, ...world.fox]) while (id && !keep.has(id)) { keep.add(id); id = world.line[id].mother; }
  for (const id of Object.keys(world.line)) if (!keep.has(+id)) delete world.line[id];
}

if (process.argv[1]?.endsWith('evolve.mjs')) {
  const [how, seed] = process.argv.slice(2);
  let world = how === 'new' || !existsSync(FILE) ? begin(+seed || 1) : JSON.parse(readFileSync(FILE, 'utf8'));
  for (let i = 0; i < (+how || 0); i++) { generation(world); if (world.generation % 5 === 0) measure(world); if (i % 20 === 19) prune(world); }
  prune(world); world.updated = today();
  writeFileSync(FILE, JSON.stringify(world));
  mkdirSync('creatures', { recursive: true });
  for (const kind of ['hare', 'fox']) {
    const id = world[kind][0], me = world.line[id]; let n = 0; for (let x = id; world.line[x].mother; x = world.line[x].mother) n++;
    writeFileSync(`creatures/best-${kind}.js`, `// The best ${kind} of generation ${world.generation}. Number ${id}, born in generation ${me.born}, ${n} mothers before it.\n// Nobody wrote this code. It evolved.\n${codeText(me.code)}\n`);
  }
  const first = world.history[0], last = world.history.at(-1);
  console.log(`generation ${world.generation}: hares eat ${first.hare} -> ${last.hare}, foxes catch ${first.fox} -> ${last.fox}, hares alive in a real match ${first.alive} -> ${last.alive} of ${RULES.hares}`);
}
