// Plays every possible game and checks the story is well formed.
// Run with: node --test
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const G = require('../game.js');

function walk(onEnd) {
  const stack = [G.fresh()];
  let games = 0;
  while (stack.length) {
    let s = stack.pop();
    if (s.phase === 'predict') s = G.predict(s, 0.5).state;
    if (G.isEnd(s)) { games++; onEnd(s); continue; }
    const v = G.view(s);
    for (const o of v.options) {
      const chosen = G.choose(s, o.index).state;
      stack.push(G.advance(chosen).state);
    }
  }
  return games;
}

test('every path reaches a known ending, and every ending and scene is reachable', () => {
  const endings = new Set(), scenes = new Set();
  const games = walk((s) => {
    const e = G.ending(s);
    assert.ok(e.title, 'ending has a title: ' + s.scene);
    endings.add(e.id);
    s.log.forEach((l) => scenes.add(l.scene));
    for (const m of G.METERS) assert.ok(s.m[m.id] >= 0 && s.m[m.id] <= 100);
  });
  assert.ok(games > 0);
  assert.deepStrictEqual([...endings].sort(), Object.keys(G.E).sort(), 'all endings reachable');
  assert.deepStrictEqual([...scenes].sort(), Object.keys(G.S).sort(), 'all scenes reachable');
  console.log(`  played ${games} complete games`);
});

test('no option beats another in the same scene on every meter', () => {
  for (const [id, sc] of Object.entries(G.S)) {
    const fixed = sc.choices.filter((c) => typeof c.fx !== 'function');
    for (const a of fixed) for (const b of fixed) {
      if (a === b) continue;
      const ids = G.METERS.map((m) => m.id);
      const better = ids.every((k) => (a.fx[k] || 0) >= (b.fx[k] || 0)) && ids.some((k) => (a.fx[k] || 0) > (b.fx[k] || 0));
      assert.ok(!better, `${id}: "${a.label}" dominates "${b.label}"`);
    }
  }
});

test('every scene has a field note with known sources, and every art exists in the page', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const arts = new Set([...Object.values(G.S), ...Object.values(G.E)].map((x) => x.art));
  for (const a of arts) assert.ok(new RegExp('\\b' + a + '\\s*:\\s*function').test(html), 'missing art ' + a);
  for (const [id, sc] of Object.entries(G.S)) {
    assert.ok(sc.note && sc.note.b, 'note for ' + id);
    for (const k of sc.note.src) assert.ok(G.SRC[k] && /^https:\/\//.test(G.SRC[k].u), `${id}: source ${k}`);
  }
});

test('option orders are seeded permutations', () => {
  const a = G.orders(1000, 's5', 5), b = G.orders(1000, 's5', 5);
  assert.deepStrictEqual(a, b);
  assert.deepStrictEqual([...a].sort(), [0, 1, 2, 3, 4]);
});

test('dominant safety strategy no longer wins for free', () => {
  const play = (indices) => {
    let s = G.fresh();
    for (const i of indices) {
      if (s.phase === 'predict') s = G.predict(s, 0.5).state;
      s = G.advance(G.choose(s, i).state).state;
    }
    return s;
  };
  // Close the gap, enforce and open a channel, build the retrofit,
  // slow down together, Plan A, widen the circle, total transparency.
  const prepared = [0, 2, 0, 1, 3, 1, 0];
  const hold = play([...prepared, 0]);
  assert.strictEqual(G.ending(hold).id, 'ascent', 'prepared safety path can still reach ascent');
  assert.ok(hold.m.econ <= 40, 'ascent is bought with prosperity, not free');
  const unpause = play([...prepared, 1]);
  assert.notStrictEqual(G.ending(unpause).id, 'ascent', 'unpausing early must not also win');
  // Same plan, but let the labs run in 2027 instead of closing the gap.
  const letRun = play([1, 2, 0, 1, 3, 1, 0, 2]);
  assert.notStrictEqual(G.ending(letRun).id, 'ascent', 'skipping early transparency must bite');
  // Same plan, but repeal export controls so chips are never traced.
  const repeal = play([0, 1, 0, 1, 3, 1, 0, 2]);
  assert.notStrictEqual(G.ending(repeal).id, 'ascent', 'no chip ledger, no guarded dawn');
});
