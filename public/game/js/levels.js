/* eslint-disable @typescript-eslint/no-unused-vars */

function seededRng(seed) {
  let [a, b, c, d] = [seed >>> 0, (seed * 1664525 + 1013904223) >>> 0, (seed ^ 0xDEADBEEF) >>> 0, (seed * 22695477 + 1) >>> 0];
  return () => {
    const t = (b << 9) >>> 0;
    c ^= a;
    d ^= b;
    b ^= c;
    a ^= d;
    c ^= t;
    d = ((d << 11) | (d >>> 21)) >>> 0;
    const r = Math.imul((a + d) >>> 0, 5) >>> 0;
    return (((r << 7) | (r >>> 25)) >>> 0) / 0x100000000;
  };
}

function makeLevel(n) {
  const nc = Math.min(2 + Math.floor((n - 1) / 2), 8);
  const nem = n <= 3 ? 1 : 2;
  const r = seededRng((n * 0x9E3779B9) ^ 0x6C62272E);
  const pool = [];

  for (let i = 0; i < nc; i++) {
    for (let j = 0; j < CAP; j++) pool.push(CKEYS[i]);
  }

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const tubes = [];
  for (let i = 0; i < nc; i++) tubes.push(pool.slice(i * CAP, i * CAP + CAP));
  for (let i = 0; i < nem; i++) tubes.push([]);

  if (isSolved(tubes)) {
    const t = tubes[0][0];
    tubes[0][0] = tubes[1][CAP - 1];
    tubes[1][CAP - 1] = t;
  }

  return tubes;
}

function isSolved(tubes) {
  return tubes.every((tube) => tube.length === 0 || (tube.length === CAP && tube.every((color) => color === tube[0])));
}

function isTubeComplete(tube) {
  return tube.length === CAP && tube.every((color) => color === tube[0]);
}
