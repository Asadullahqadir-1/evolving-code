// The whole world: its rules, how a creature thinks, and how code changes from parent to child.
// The daily job and the web page use this same file, so what you see is what evolved.

export function dice(seed) {                          // random numbers that repeat for the same seed
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- code ----------
   if:    { if: test, then: code, else: code }
   test:  { a: sense, op: '<' or '>', b: number or sense }  or  { and: [test, test] }  or  { or: [test, test] }
   act:   { do: action } */
export const SENSES = {
  foodSide: [-1, 1], foodFar: [0, 40], otherSide: [-1, 1], otherFar: [0, 40], friendSide: [-1, 1], friendFar: [0, 40], energy: [0, 100], luck: [0, 1],
};
export const ACTIONS = ['left', 'right', 'walk', 'run', 'rest'];
export const BIGGEST = 45;                            // more parts than this and the child is not born

const pick = (r, list) => list[Math.floor(r() * list.length)];
const NAMES = Object.keys(SENSES);

function randomTest(r, depth = 0) {
  if (depth < 1 && r() < .15) return { [pick(r, ['and', 'or'])]: [randomTest(r, 1), randomTest(r, 1)] };
  const a = pick(r, NAMES), [low, high] = SENSES[a], same = NAMES.filter(n => n !== a && SENSES[n][1] === high);
  const b = same.length && r() < .15 ? pick(r, same) : round(low + r() * (high - low), high);
  return { a, op: pick(r, ['<', '>']), b };
}
const round = (n, high) => high > 1 ? Math.round(n) : Math.round(n * 100) / 100;
export function randomCode(r, depth = 3) {
  if (depth === 0 || r() < .2) return { do: pick(r, ACTIONS) };
  return { if: randomTest(r), then: randomCode(r, depth - 1), else: randomCode(r, depth - 1) };
}

export const parts = c => c.do ? 1 : c.if ? 1 + parts(c.if) + parts(c.then) + parts(c.else) : c.a ? 1 : 1 + (c.and || c.or).reduce((n, t) => n + parts(t), 0);
const copy = c => JSON.parse(JSON.stringify(c));

function places(c, found = []) {                      // every spot in the code that can be replaced
  if (c.if) for (const k of ['then', 'else']) { found.push([c, k]); places(c[k], found); }
  return found;
}
function tests(c, found = []) {
  if (c.if) { const open = t => { if (t.a) found.push(t); else (t.and || t.or).forEach(open); }; open(c.if); tests(c.then, found); tests(c.else, found); }
  return found;
}
function acts(c, found = []) { if (c.do) found.push(c); else { acts(c.then, found); acts(c.else, found); } return found; }

const line = t => t.a ? `${t.a} ${t.op} ${t.b}` : `(${(t.and || t.or).map(line).join(t.and ? ' && ' : ' || ')})`;
export { line as testText };

/** A child: a copy of the mother, sometimes with a piece of the father, and one or two small mistakes. */
export function child(mother, father, r) {
  const box = { code: copy(mother) }, said = [];
  if (father && r() < .35) {
    const spots = [[box, 'code'], ...places(box.code)], [o, k] = pick(r, spots), piece = pick(r, [father, ...places(father).map(([p, q]) => p[q])]);
    o[k] = copy(piece); said.push('took a piece from the other parent');
  }
  const times = r() < .25 ? 2 : r() < .85 ? 1 : 0;
  for (let i = 0; i < times; i++) {
    const c = box.code, t = tests(c), kind = r();
    if (kind < .38 && t.length) {
      const x = pick(r, t), old = line(x), [low, high] = SENSES[x.a];
      if (r() < .72 && typeof x.b === 'number') x.b = round(Math.min(high, Math.max(low, x.b + (r() - .5) * (high - low) * .4)), high);
      else if (r() < .5) x.op = x.op === '<' ? '>' : '<';
      else Object.assign(x, randomTest(r, 1));
      if (old !== line(x)) said.push(`${old} became ${line(x)}`);
    } else if (kind < .58) {
      const x = pick(r, acts(c)), old = x.do; x.do = pick(r, ACTIONS); if (old !== x.do) said.push(`${old} became ${x.do}`);
    } else if (kind < .80) {
      const [o, k] = pick(r, [[box, 'code'], ...places(c)]), old = o[k], test = randomTest(r), fresh = randomCode(r, 1);
      o[k] = r() < .5 ? { if: test, then: fresh, else: old } : { if: test, then: old, else: fresh }; said.push(`new question: ${line(test)}`);
    } else {
      const ifs = [[box, 'code'], ...places(c)].filter(([o, k]) => o[k].if);
      if (ifs.length) { const [o, k] = pick(r, ifs), gone = line(o[k].if); o[k] = o[k][r() < .5 ? 'then' : 'else']; said.push(`forgot: ${gone}`); }
    }
  }
  return parts(box.code) > BIGGEST ? { code: copy(mother), change: '' } : { code: box.code, change: said.join('; ') };
}

/* ---------- thinking ---------- */
const value = (s, x) => typeof x === 'number' ? x : s[x];
const holds = (t, s) => t.a ? (t.op === '<' ? s[t.a] < value(s, t.b) : s[t.a] > value(s, t.b)) : t.and ? t.and.every(x => holds(x, s)) : t.or.some(x => holds(x, s));
export function think(code, senses, path) {
  let c = code;
  while (c.if) { const yes = holds(c.if, senses); path?.push(yes); c = yes ? c.then : c.else; }
  return c.do;
}

/* ---------- the world ---------- */
export const RULES = { width: 160, height: 90, ticks: 700, grass: 60, sight: 40, hares: 24, foxes: 5 };
export const SEASONS = [['spring', 60], ['summer', 80], ['autumn', 45], ['winter', 25]];   // how much grass grows
export const season = generation => SEASONS[Math.floor(generation / 30) % 4];               // 30 generations each
const TURN = .42;

export function makeWorld(hares, foxes, seed, grass = RULES.grass) {
  const r = dice(seed), { width: w, height: h } = RULES;
  const born = (code, kind, i) => ({ code, kind, i, x: r() * w, y: r() * h, turn: r() * 7, energy: 60, eaten: 0, lived: 0, alive: true, nap: 0, act: 'rest' });
  return { r, tick: 0, grass: Array.from({ length: grass }, () => ({ x: r() * w, y: r() * h })),
    all: [...hares.map((c, i) => born(c, 'hare', i)), ...foxes.map((c, i) => born(c, 'fox', i))], events: [] };
}

// The edges join: whoever leaves on the right comes back on the left.
const gap = (a, b, size) => { let d = b - a; if (d > size / 2) d -= size; else if (d < -size / 2) d += size; return d; };
function nearest(me, list, skipBusy) {
  let best = null, far = RULES.sight, bx = 0, by = 0;
  for (const o of list) {
    if (o === me || o.alive === false || (skipBusy && o.nap > 0)) continue;
    const dx = gap(me.x, o.x, RULES.width); if (dx > far || dx < -far) continue;
    const dy = gap(me.y, o.y, RULES.height), d = Math.sqrt(dx * dx + dy * dy);
    if (d < far) { far = d; best = o; bx = dx; by = dy; }
  }
  if (!best) return { it: null, far: RULES.sight, side: 0 };
  let a = Math.atan2(by, bx) - me.turn; a = Math.atan2(Math.sin(a), Math.cos(a));
  return { it: best, far, side: a / Math.PI };        // side: -1 to 0 is on the left, 0 to 1 is on the right
}

export function sense(world, me, hares, foxes) {
  const hare = me.kind === 'hare';
  const food = nearest(me, hare ? world.grass : hares), other = hare ? nearest(me, foxes) : nearest(me, world.grass), friend = nearest(me, hare ? hares : foxes);
  return { food, senses: { foodSide: food.side, foodFar: food.far, otherSide: other.side, otherFar: other.far, friendSide: friend.side, friendFar: friend.far, energy: me.energy, luck: world.r() } };
}

export function step(world) {
  const { width: w, height: h } = RULES, hares = world.all.filter(c => c.kind === 'hare' && c.alive), foxes = world.all.filter(c => c.kind === 'fox' && c.alive);
  world.events = [];
  for (const me of world.all) {
    if (!me.alive) continue;
    me.lived++;
    if (me.nap > 0) { me.nap--; me.act = 'rest'; continue; }
    const { food, senses } = sense(world, me, hares, foxes);
    me.act = think(me.code, senses);
    let speed = 0;
    if (me.act === 'left') { me.turn -= TURN; speed = .5; } else if (me.act === 'right') { me.turn += TURN; speed = .5; }
    else if (me.act === 'walk') speed = .8; else if (me.act === 'run') speed = me.kind === 'fox' ? 1.7 : 1.8;
    me.x = (me.x + Math.cos(me.turn) * speed + w) % w; me.y = (me.y + Math.sin(me.turn) * speed + h) % h;
    me.energy -= me.kind === 'hare' ? .10 + speed * speed * .12 : .05 + speed * speed * .06;
    if (food.it && food.far < 2.2 && food.it.alive !== false) {
      if (me.kind === 'hare') { food.it.x = world.r() * w; food.it.y = world.r() * h; me.energy = Math.min(100, me.energy + 14); }
      else { food.it.alive = false; me.energy = Math.min(100, me.energy + 45); me.nap = 50; world.events.push({ x: food.it.x, y: food.it.y }); }
      me.eaten++;
    }
    if (me.energy <= 0) me.alive = false;
  }
  world.tick++;
}

export function play(hares, foxes, seed, grass) { const world = makeWorld(hares, foxes, seed, grass); while (world.tick < RULES.ticks) step(world); return world; }
/** What evolution rewards. Hares: food and staying alive. Foxes: catching hares. */
export const score = c => c.kind === 'hare' ? c.eaten + 6 * c.lived / RULES.ticks : c.eaten * 5 + c.lived / RULES.ticks;

/* ---------- as text ---------- */
export function codeText(code, name = 'think') {
  const out = [`function ${name}() {`];
  (function write(c, depth) {
    const pad = '  '.repeat(depth);
    if (c.do) return out.push(`${pad}return ${c.do};`);
    out.push(`${pad}if (${line(c.if).replace(/^\((.*)\)$/, '$1')}) {`); write(c.then, depth + 1); out.push(`${pad}} else {`); write(c.else, depth + 1); out.push(`${pad}}`);
  })(code, 1);
  return [...out, '}'].join('\n');
}
