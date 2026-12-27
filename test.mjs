import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIONS, BIGGEST, child, codeText, dice, makeWorld, parts, play, randomCode, RULES, season, step, think } from './docs/sim.js';
import { begin, generation, prune } from './evolve.mjs';

const senses = { foodSide: -.5, foodFar: 5, otherSide: .2, otherFar: 40, friendSide: 0, friendFar: 40, energy: 60, luck: .5 };

test('thinking follows the tests in the code', () => {
  const code = { if: { and: [{ a: 'foodFar', op: '<', b: 10 }, { a: 'foodSide', op: '<', b: 'otherSide' }] }, then: { do: 'left' }, else: { do: 'rest' } }, path = [];
  assert.equal(think(code, senses, path), 'left');
  assert.deepEqual(path, [true]);
});

test('the code shown to people does the same as the code of the creature', () => {
  const r = dice(5);
  for (let i = 0; i < 300; i++) {
    const code = randomCode(r), names = [...Object.keys(senses), ...ACTIONS], real = new Function(...names, `${codeText(code)}; return think();`);
    const now = Object.fromEntries(Object.keys(senses).map(k => [k, k.endsWith('Side') ? r() * 2 - 1 : r() * 40]));
    assert.equal(real(...Object.values(now), ...ACTIONS), think(code, now));
  }
});

test('a child never changes its mother and never grows too big', () => {
  const r = dice(1); let mother = randomCode(r);
  for (let i = 0; i < 2000; i++) {
    const before = JSON.stringify(mother), { code } = child(mother, randomCode(r), r);
    assert.equal(JSON.stringify(mother), before);
    assert.ok(parts(code) <= BIGGEST && ACTIONS.includes(think(code, senses)));
    mother = code;
  }
});

test('the same seed gives the same match', () => {
  const r = dice(3), hares = Array.from({ length: 5 }, () => randomCode(r)), foxes = [randomCode(r)];
  const look = w => w.all.map(c => [c.x, c.y, c.eaten, c.alive]);
  assert.deepEqual(look(play(hares, foxes, 9)), look(play(hares, foxes, 9)));
});

test('a hare that never moves dies of hunger or is caught, and stays in the field until then', () => {
  const world = makeWorld([{ do: 'run' }], [], 1, 0);
  for (let i = 0; i < 400; i++) { step(world); const c = world.all[0]; assert.ok(c.x >= 0 && c.x <= RULES.width && c.y >= 0 && c.y <= RULES.height); }
  assert.equal(world.all[0].alive, false);
});

test('a fox eats a hare only when it touches it', () => {
  const world = makeWorld([{ do: 'rest' }], [{ do: 'rest' }], 1), [hare, fox] = world.all;
  hare.x = 50; hare.y = 50; fox.x = 60; fox.y = 50; step(world); assert.ok(hare.alive);
  fox.x = 51; step(world); assert.equal(hare.alive, false); assert.equal(fox.eaten, 1);
});

test('generations keep the numbers, and every living creature has all its mothers', () => {
  const world = begin(2); for (let i = 0; i < 6; i++) generation(world); prune(world);
  assert.equal(world.hare.length, 120); assert.equal(world.fox.length, 60);
  for (let id of [...world.hare, ...world.fox]) { while (world.line[id].mother) id = world.line[id].mother; assert.equal(world.line[id].born, 0); }
});

test('evolution finds better hares than chance does', () => {
  const world = begin(2); for (let i = 0; i < 15; i++) generation(world);
  const eaten = codes => play(codes, [], 11).all.reduce((n, c) => n + c.eaten, 0);
  assert.ok(eaten(world.hare.slice(0, 24).map(id => world.line[id].code)) > 2 * eaten(world.founders.hare));
});

test('seasons', () => assert.deepEqual([0, 29, 30, 90, 120].map(g => season(g)[0]), ['spring', 'spring', 'summer', 'winter', 'spring']));
