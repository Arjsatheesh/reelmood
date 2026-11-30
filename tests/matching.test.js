const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("../matching.js");

/* a small helper to build a film */
const film = (o) => ({ t: "Film", g: [], mo: [], tone: 2, r: 7, m: 100, ...o });
const ans = (o) => ({ mood: "happy", genres: [], time: "any", tone: 2, ...o });

test("moodsFor maps genres to the moods they suit", () => {
  assert.deepEqual(M.moodsFor(["Comedy"]).sort(), ["bored", "happy", "stressed"]);
  assert.ok(M.moodsFor(["Mystery"]).includes("curious"));
  assert.deepEqual(M.moodsFor(["Documentary"]), []);
});

test("toneFor: light, mixed and intense", () => {
  assert.equal(M.toneFor(["Comedy", "Animation"]), 1);
  assert.equal(M.toneFor(["Thriller", "Crime"]), 3);
  assert.equal(M.toneFor(["Comedy", "Thriller"]), 2);
  assert.equal(M.toneFor([]), 2);
});

test("timeCap converts the time answer to minutes", () => {
  assert.equal(M.timeCap("short"), 105);
  assert.equal(M.timeCap("mid"), 135);
  assert.equal(M.timeCap("any"), 999);
});

test("a perfect match scores mood 3 + genres 2 each + tone 2", () => {
  const { s } = M.scoreMovie(film({ mo: ["happy"], g: ["Comedy", "Family"], tone: 1 }), ans({ genres: ["Comedy", "Family"], tone: 1 }));
  assert.equal(s, 3 + 2 * 2 + 2);
});

test("mood must match to earn the mood points", () => {
  const good = M.scoreMovie(film({ mo: ["happy"] }), ans({ mood: "happy" })).s;
  const bad = M.scoreMovie(film({ mo: ["curious"] }), ans({ mood: "happy" })).s;
  assert.equal(good - bad, 3);
});

test("tone: same = +2, one step off = +1, two steps off = 0", () => {
  const s = (tone) => M.scoreMovie(film({ tone }), ans({ tone: 1 })).s;
  assert.equal(s(1), 2);
  assert.equal(s(2), 1);
  assert.equal(s(3), 0);
});

test("a film longer than the time limit loses 4 points", () => {
  const long = M.scoreMovie(film({ m: 150 }), ans({ time: "short" })).s;
  const short = M.scoreMovie(film({ m: 90 }), ans({ time: "short" })).s;
  assert.equal(short - long, 4);
});

test("unknown runtime is never penalised", () => {
  const unknown = M.scoreMovie(film({ m: null }), ans({ time: "short" })).s;
  const known = M.scoreMovie(film({ m: 90 }), ans({ time: "short" })).s;
  assert.equal(unknown, known);
});

test("reasons explain the match", () => {
  const { why } = M.scoreMovie(film({ mo: ["happy"], g: ["Comedy"] }), ans({ genres: ["Comedy"], time: "short" }));
  assert.ok(why.includes("fits your happy mood"));
  assert.ok(why.includes("matches Comedy"));
  assert.ok(why.includes("fits your time"));
});

test("no 'fits your time' reason when time is 'any'", () => {
  const { why } = M.scoreMovie(film(), ans({ time: "any" }));
  assert.ok(!why.includes("fits your time"));
});

test("rankMovies puts the best score first and breaks ties by rating", () => {
  const a = film({ t: "A", mo: ["happy"], r: 7 });
  const b = film({ t: "B", mo: ["happy"], r: 9 });   // same score as A, higher rating
  const c = film({ t: "C", mo: [], r: 10 });          // lower score
  const out = M.rankMovies([a, c, b], ans());
  assert.deepEqual(out.map((o) => o.mv.t), ["B", "A", "C"]);
});

test("rankMovies returns at most 6 by default and respects a limit", () => {
  const pool = Array.from({ length: 10 }, (_, i) => film({ t: "F" + i }));
  assert.equal(M.rankMovies(pool, ans()).length, 6);
  assert.equal(M.rankMovies(pool, ans(), 3).length, 3);
});

test("match percentage stays between 5 and 99", () => {
  const top = M.rankMovies([film({ mo: ["happy"], g: ["Comedy"], tone: 2 })], ans({ genres: ["Comedy"] }))[0];
  assert.equal(top.pct, 99);                           // perfect match is capped at 99
  const worst = M.rankMovies([film({ mo: [], m: 200, tone: 3 })], ans({ time: "short", tone: 1, genres: ["Comedy"] }))[0];
  assert.equal(worst.pct, 5);                          // negative scores are floored at 5
});
