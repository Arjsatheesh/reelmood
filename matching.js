/* Reelmood matching rules. Pure functions with no DOM access, so they can be unit-tested in Node (npm test). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Matching = factory();
})(this, function () {
  const MOODS = {happy:"Happy",stressed:"Stressed out",curious:"Curious",heartbroken:"Heartbroken",bored:"Bored",adventurous:"Up for an adventure"};
  const MOOD_GENRES = {happy:["Comedy","Animation","Family","Adventure"],stressed:["Comedy","Animation","Family","Fantasy"],curious:["Mystery","Sci-Fi","Thriller","Drama"],heartbroken:["Drama","Romance","Animation"],bored:["Action","Thriller","Comedy","Adventure"],adventurous:["Adventure","Action","Fantasy","Sci-Fi"]};
  const LIGHT = ["Comedy","Animation","Family","Romance","Adventure","Fantasy"];
  const HEAVY = ["Thriller","Horror","Crime","Drama","Mystery","War"];

  /* Which moods does a film suit, judging by its genre names? */
  const moodsFor = (genres) => Object.keys(MOOD_GENRES).filter((k) => MOOD_GENRES[k].some((n) => genres.includes(n)));

  /* 1 = light, 2 = mixed, 3 = intense */
  const toneFor = (genres) => {
    const light = genres.filter((n) => LIGHT.includes(n)).length;
    const heavy = genres.filter((n) => HEAVY.includes(n)).length;
    return light > heavy ? 1 : heavy > light ? 3 : 2;
  };

  /* Longest runtime (minutes) the person is happy with */
  const timeCap = (t) => (t === "short" ? 105 : t === "mid" ? 135 : 999);

  /* Score one film (mv) against the quiz answers (ans). Returns the score and the reasons. */
  function scoreMovie(mv, ans) {
    let s = 0;
    const why = [];
    if (mv.mo.includes(ans.mood)) { s += 3; why.push("fits your " + MOODS[ans.mood].toLowerCase() + " mood"); }
    const hit = mv.g.filter((g) => ans.genres.includes(g));
    s += hit.length * 2;
    if (hit.length) why.push("matches " + hit.join(" and "));
    const diff = Math.abs(mv.tone - ans.tone);
    s += diff === 0 ? 2 : diff === 1 ? 1 : 0;
    if (mv.m && mv.m > timeCap(ans.time)) s -= 4;
    else if (ans.time !== "any") why.push("fits your time");
    return { s, why };
  }

  /* Rank a pool of films. pct = score as a share of the best possible score, kept between 5 and 99. */
  function rankMovies(pool, ans, limit) {
    const max = 3 + ans.genres.length * 2 + 2;
    return pool
      .map((mv) => {
        const { s, why } = scoreMovie(mv, ans);
        return { mv, s, why, pct: Math.max(5, Math.min(99, Math.round((s / max) * 100))) };
      })
      .sort((a, b) => b.s - a.s || b.mv.r - a.mv.r)
      .slice(0, limit || 6);
  }

  return { MOODS, MOOD_GENRES, LIGHT, HEAVY, moodsFor, toneFor, timeCap, scoreMovie, rankMovies };
});
