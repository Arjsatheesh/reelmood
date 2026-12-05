/* ---------- DATA ----------
   Built-in fallback list (ratings are approximate). Used when no TMDB key is set
   or when TMDB can't be reached. */
const MOVIES = [
 {t:"Paddington 2",y:2017,m:103,g:["Comedy","Family","Adventure"],mo:["happy","stressed"],tone:1,r:7.8,d:"A kind bear is wrongly jailed and wins over the whole prison."},
 {t:"Spirited Away",y:2001,m:125,g:["Animation","Fantasy","Adventure"],mo:["curious","adventurous"],tone:2,r:8.6,d:"A girl finds work in a bathhouse for spirits to save her parents."},
 {t:"The Grand Budapest Hotel",y:2014,m:99,g:["Comedy","Adventure","Mystery"],mo:["happy","bored","curious"],tone:1,r:8.1,d:"A legendary concierge and his lobby boy get tangled in a stolen painting caper."},
 {t:"Inception",y:2010,m:148,g:["Sci-Fi","Thriller","Action"],mo:["curious","adventurous","bored"],tone:3,r:8.8,d:"A thief who steals secrets from dreams is asked to plant an idea instead."},
 {t:"Eternal Sunshine of the Spotless Mind",y:2004,m:108,g:["Romance","Drama","Sci-Fi"],mo:["heartbroken","curious"],tone:3,r:8.3,d:"After a breakup, a couple erases each other from their memories."},
 {t:"La La Land",y:2016,m:128,g:["Romance","Drama"],mo:["heartbroken","happy"],tone:2,r:8.0,d:"A jazz pianist and an actress chase their dreams and test their love."},
 {t:"Parasite",y:2019,m:132,g:["Thriller","Drama","Comedy"],mo:["curious","bored"],tone:3,r:8.5,d:"A poor family slowly works its way into a wealthy household."},
 {t:"Spider-Man: Into the Spider-Verse",y:2018,m:117,g:["Animation","Action","Adventure"],mo:["happy","adventurous","bored"],tone:1,r:8.4,d:"Miles Morales meets Spider-People from other dimensions."},
 {t:"The Secret Life of Walter Mitty",y:2013,m:114,g:["Adventure","Comedy","Drama"],mo:["stressed","adventurous"],tone:1,r:7.3,d:"A daydreamer finally leaves his desk for a real adventure."},
 {t:"Interstellar",y:2014,m:169,g:["Sci-Fi","Drama","Adventure"],mo:["curious","heartbroken"],tone:3,r:8.7,d:"Astronauts travel through a wormhole to find humanity a new home."},
 {t:"Knives Out",y:2019,m:130,g:["Mystery","Comedy","Thriller"],mo:["curious","bored","happy"],tone:2,r:7.9,d:"A detective investigates the death of a wealthy novelist and his scheming family."},
 {t:"Coco",y:2017,m:105,g:["Animation","Family","Fantasy"],mo:["heartbroken","happy"],tone:2,r:8.4,d:"A boy who loves music crosses into the Land of the Dead."},
 {t:"Mad Max: Fury Road",y:2015,m:120,g:["Action","Sci-Fi","Adventure"],mo:["adventurous","bored"],tone:3,r:8.1,d:"A near-nonstop chase across a desert wasteland."},
 {t:"Amélie",y:2001,m:122,g:["Romance","Comedy"],mo:["happy","curious"],tone:1,r:8.3,d:"A shy Parisian waitress secretly improves the lives of people around her."},
 {t:"Soul",y:2020,m:100,g:["Animation","Comedy","Fantasy"],mo:["stressed","curious"],tone:1,r:8.0,d:"A jazz teacher gets a second look at what makes life worth living."},
 {t:"Whiplash",y:2014,m:106,g:["Drama"],mo:["curious","bored"],tone:3,r:8.5,d:"A young drummer is pushed to the edge by a ruthless teacher."},
 {t:"The Truman Show",y:1998,m:103,g:["Comedy","Drama","Sci-Fi"],mo:["curious"],tone:2,r:8.2,d:"A man slowly realises his whole life is a TV show."},
 {t:"Before Sunrise",y:1995,m:101,g:["Romance","Drama"],mo:["heartbroken","curious"],tone:1,r:8.1,d:"Two strangers talk through one night in Vienna."},
 {t:"Superbad",y:2007,m:113,g:["Comedy"],mo:["happy","bored"],tone:1,r:7.6,d:"Two best friends try to make the most of their last weeks of high school."},
 {t:"Everything Everywhere All at Once",y:2022,m:139,g:["Sci-Fi","Comedy","Action","Drama"],mo:["curious","heartbroken","adventurous"],tone:3,r:7.8,d:"A tired laundromat owner jumps across universes to save her family."},
 {t:"My Neighbor Totoro",y:1988,m:86,g:["Animation","Fantasy","Family"],mo:["stressed","happy"],tone:1,r:8.1,d:"Two sisters meet gentle forest spirits near their new home."},
 {t:"Get Out",y:2017,m:104,g:["Thriller","Mystery"],mo:["bored","curious"],tone:3,r:7.7,d:"A visit to his girlfriend’s family home turns deeply wrong."},
 {t:"The Shawshank Redemption",y:1994,m:142,g:["Drama"],mo:["heartbroken","curious","stressed"],tone:2,r:9.3,d:"Two prisoners build a friendship over decades and hold on to hope."},
 {t:"Jumanji: Welcome to the Jungle",y:2017,m:119,g:["Adventure","Comedy","Action"],mo:["happy","bored","adventurous"],tone:1,r:6.9,d:"Four teens get pulled into a video game as its avatars."},
 {t:"WALL-E",y:2008,m:98,g:["Animation","Sci-Fi","Romance"],mo:["heartbroken","happy","stressed"],tone:1,r:8.4,d:"A lonely robot cleaning up Earth falls for a sleek visitor."},
 {t:"Prisoners",y:2013,m:153,g:["Thriller","Mystery","Drama"],mo:["bored"],tone:3,r:8.1,d:"A father takes matters into his own hands when his daughter vanishes."},
 {t:"The Princess Bride",y:1987,m:98,g:["Fantasy","Adventure","Comedy","Romance"],mo:["happy","stressed"],tone:1,r:8.0,d:"A farmhand sets out to rescue his true love, with swordfights and jokes."},
 {t:"Arrival",y:2016,m:116,g:["Sci-Fi","Drama"],mo:["curious","heartbroken"],tone:2,r:7.9,d:"A linguist tries to talk with aliens before the world panics."},
 {t:"Your Name",y:2016,m:106,g:["Animation","Romance","Fantasy"],mo:["heartbroken","curious"],tone:2,r:8.4,d:"Two teenagers mysteriously swap bodies and try to find each other."},
 {t:"Dune",y:2021,m:155,g:["Sci-Fi","Adventure","Action"],mo:["adventurous","curious"],tone:2,r:8.0,d:"A young heir is dropped into a deadly fight over a desert planet."},
 {t:"Drishyam",y:2013,m:160,g:["Thriller","Drama","Mystery"],mo:["curious","bored"],tone:2,r:8.2,d:"An ordinary family man outwits the police to protect his family."},
 {t:"3 Idiots",y:2009,m:170,g:["Comedy","Drama"],mo:["stressed","happy"],tone:1,r:8.4,d:"Three engineering students learn to follow what they actually love."},
 {t:"Kumbalangi Nights",y:2019,m:135,g:["Drama","Comedy"],mo:["heartbroken","happy"],tone:2,r:8.4,d:"Four estranged brothers learn to become a family again."},
 {t:"Premam",y:2015,m:156,g:["Romance", "Comedy", "Drama"],mo:["happy", "heartbroken"],tone:1,r:8.1,d:"A young man falls in love three times, at school, at college and later in life."},
 {t:"Bangalore Days",y:2014,m:170,g:["Comedy", "Drama", "Romance"],mo:["happy", "adventurous"],tone:1,r:8.3,d:"Three cousins move to Bangalore and chase their own versions of happiness."},
 {t:"Drishyam 2",y:2021,m:152,g:["Thriller", "Drama", "Mystery"],mo:["curious", "bored"],tone:3,r:8.3,d:"Years later, a new investigation threatens the family and the secret it hid."},
 {t:"Lucifer",y:2019,m:175,g:["Action", "Thriller", "Drama"],mo:["adventurous", "bored"],tone:3,r:7.3,d:"After a chief minister's death, a quiet loyalist steps into a fight for power."},
 {t:"Angamaly Diaries",y:2017,m:128,g:["Action", "Drama", "Thriller"],mo:["adventurous", "bored"],tone:3,r:7.5,d:"A young man rises through the pork-trade gangs of a small Kerala town."},
 {t:"Maheshinte Prathikaaram",y:2016,m:130,g:["Comedy", "Drama"],mo:["happy", "stressed"],tone:1,r:8.0,d:"A small-town photographer vows not to wear slippers until he gets revenge."},
 {t:"Jallikattu",y:2019,m:91,g:["Thriller", "Drama", "Adventure"],mo:["adventurous", "bored"],tone:3,r:7.2,d:"A runaway buffalo sends a whole village into chaos."},
 {t:"Minnal Murali",y:2021,m:159,g:["Action", "Fantasy", "Comedy"],mo:["happy", "adventurous"],tone:1,r:7.8,d:"A village tailor gets superpowers after being struck by lightning."},
 {t:"Manjummel Boys",y:2024,m:135,g:["Thriller", "Adventure", "Drama"],mo:["adventurous", "curious"],tone:3,r:8.2,d:"Friends on a trip to Kodaikanal try to rescue one of their own from a deep cave."},
 {t:"Aavesham",y:2024,m:158,g:["Action", "Comedy"],mo:["happy", "bored"],tone:1,r:7.7,d:"Three students team up with a local gangster to stand up to their seniors."},
 {t:"Dangal",y:2016,m:161,g:["Drama", "Action"],mo:["happy", "adventurous"],tone:2,r:8.3,d:"A former wrestler trains his daughters to become world-class champions."},
 {t:"Zindagi Na Milegi Dobara",y:2011,m:155,g:["Comedy", "Drama", "Adventure"],mo:["happy", "adventurous"],tone:1,r:8.2,d:"Three friends on a bachelor trip across Spain face their fears and each other."},
 {t:"Andhadhun",y:2018,m:139,g:["Thriller", "Comedy", "Mystery"],mo:["curious", "bored"],tone:2,r:8.2,d:"A pianist pretending to be blind is pulled into a murder."},
 {t:"Taare Zameen Par",y:2007,m:165,g:["Drama", "Family"],mo:["heartbroken", "stressed"],tone:2,r:8.3,d:"A teacher helps a struggling young boy discover what is holding him back."},
 {t:"Queen",y:2013,m:146,g:["Comedy", "Drama", "Adventure"],mo:["happy", "stressed", "adventurous"],tone:1,r:8.1,d:"After her wedding is cancelled, a young woman takes her honeymoon trip alone."},
 {t:"Kaithi",y:2019,m:145,g:["Action", "Thriller"],mo:["adventurous", "bored"],tone:3,r:8.4,d:"A freed prisoner races through one night to reach his daughter."},
 {t:"Vikram",y:2022,m:174,g:["Action", "Thriller"],mo:["adventurous", "bored"],tone:3,r:8.3,d:"A special agent hunts the group behind a string of masked killings."},
 {t:"96",y:2018,m:158,g:["Romance", "Drama"],mo:["heartbroken"],tone:2,r:8.5,d:"Two school friends meet again at a reunion after many years."},
 {t:"Super Deluxe",y:2019,m:176,g:["Comedy", "Drama", "Thriller"],mo:["curious"],tone:2,r:8.4,d:"The lives of several strangers collide in one chaotic day."},
 {t:"Jai Bhim",y:2021,m:164,g:["Drama", "Thriller"],mo:["curious", "heartbroken"],tone:3,r:8.7,d:"A lawyer fights for justice for a tribal family after a custody death."},
 {t:"Pariyerum Perumal",y:2018,m:154,g:["Drama"],mo:["heartbroken", "curious"],tone:3,r:8.6,d:"A law student faces caste prejudice at his college."}
];

/* ---------- QUESTIONS ---------- */
const MOODS = Matching.MOODS;
const GENRES = ["Comedy","Drama","Sci-Fi","Thriller","Animation","Romance","Action","Fantasy","Mystery","Adventure"];
const QUESTIONS = [
 {key:"mood",title:"How are you feeling right now?",opts:Object.entries(MOODS)},
 {key:"genres",title:"What do you feel like watching?",opts:[["any","Any genre"],...GENRES.map(g=>[g,g])]},
 {key:"lang",title:"Which language?",hint:"Pick a language, or any.",opts:[["any","Any language"],["en","English"],["hi","Hindi"],["ml","Malayalam"],["ta","Tamil"]]},
 {key:"time",title:"How much time do you have?",opts:[["short","Under 105 minutes"],["mid","Up to about 2h15"],["any","As long as it takes"]]},
 {key:"tone",title:"What kind of movie do you want?",opts:[[1,"Keep it light"],[2,"A bit of both"],[3,"Hit me hard"]]}
];

/* ---------- CONFIG ----------
   Settings come from config.js (public) and config.local.js (private, never committed).
   - proxy:  URL of your Cloudflare Worker (see /worker). Recommended for the live site.
   - apiKey: your own TMDB key, for local testing only. Keep it in config.local.js.
   With neither set, the app runs on the built-in list so it never breaks. */
const CONFIG = Object.assign({apiKey:"", proxy:"", region:"AE"}, window.REELMOOD_CONFIG || {});
const IMG = "https://image.tmdb.org/t/p/w342";
const GID = {Comedy:35,Drama:18,"Sci-Fi":878,Thriller:53,Animation:16,Romance:10749,Action:28,Fantasy:14,Mystery:9648,Adventure:12,Family:10751,Horror:27,Crime:80,War:10752};
const GNAME = Object.fromEntries(Object.entries(GID).map(([n,i])=>[i,n]));
const {MOOD_GENRES} = Matching;   // mood and tone rules live in matching.js
const live = () => !!(CONFIG.proxy || CONFIG.apiKey) && !CONFIG.down;   // down = TMDB failed to load, so run on the built-in list
const esc = s => String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- TMDB ---------- */
async function tmdb(path, params={}){
  const base = CONFIG.proxy ? CONFIG.proxy.replace(/\/$/,"") : "https://api.themoviedb.org/3";
  const u = new URL(base+path), opts = {};
  if (!CONFIG.proxy){                                    // direct mode: send the key from the browser
    if (CONFIG.apiKey.length > 40) opts.headers = {Authorization:"Bearer "+CONFIG.apiKey};
    else u.searchParams.set("api_key", CONFIG.apiKey);
  }
  Object.entries({language:"en-US",...params}).forEach(([k,v])=>u.searchParams.set(k,v));
  const r = await fetch(u, opts);
  if (!r.ok) throw new Error("TMDB "+r.status);
  return r.json();
}
/* Turn a TMDB movie into the same shape as the built-in list, so score() works for both */
function norm(x){
  const g = (x.genre_ids||[]).map(i=>GNAME[i]).filter(Boolean);
  const mo = Matching.moodsFor(g);
  return {id:x.id,t:x.title,y:(x.release_date||"").slice(0,4),m:null,g,mo,tone:Matching.toneFor(g),
          r:Math.round(x.vote_average*10)/10,d:x.overview,poster:x.poster_path?IMG+x.poster_path:null,gi:x.genre_ids||[],lang:x.original_language||null};
}
/* Find candidate films. If the strict search finds too few, loosen it step by step and say so. */
async function candidates(){
  const lang = ans.lang && ans.lang!=="any" ? ans.lang : null;
  const cap = ans.time==="short"?105:ans.time==="mid"?135:null;
  const ids = names => names.map(n=>GID[n]).join("|");
  const mine = ans.genres.length ? ans.genres : MOOD_GENRES[ans.mood];
  const votes = lang ? (lang==="en"?2500:50) : 2500;       // regional films have fewer votes on TMDB
  const run = async o => {
    const base = {sort_by:o.sort||"vote_average.desc","vote_count.gte":o.votes,include_adult:false};
    if (lang) base.with_original_language = lang;
    if (o.cap) base["with_runtime.lte"] = o.cap;
    const calls = o.genres
      ? [{...base,with_genres:ids(mine),page:1}, {...base,with_genres:ids(mine),page:2}, {...base,with_genres:ids(MOOD_GENRES[ans.mood])}]
      : [{...base,page:1}, {...base,page:2}];
    const pages = await Promise.all(calls.map(p=>tmdb("/discover/movie",p)));
    const seen = new Map();
    pages.flatMap(p=>p.results).forEach(x=>seen.set(x.id,norm(x)));
    return [...seen.values()];
  };
  const steps = [
    {o:{votes,cap,genres:true}, note:""},
    {o:{votes,cap:null,genres:true}, note:"Few films fit your time limit, so some picks are longer than you asked for.", needsCap:true},
    {o:{votes:lang?Math.min(votes,50):500,cap:null,genres:false}, note:lang?"Few films matched all your answers in that language, so these are the best-rated films in it."
                                                                        :"Few films matched all your answers, so these are the best-rated films overall."},
    /* last resort for regional languages: accept films with very few votes, most popular first */
    {o:{votes:5,cap:null,genres:false,sort:"popularity.desc"}, note:"TMDB has few films in that language, so these are the most popular ones it lists.", onlyLang:true}
  ];
  let pool = [], note = "";
  for (const st of steps){
    if (st.needsCap && !cap) continue;                      // nothing to relax if there was no time limit
    if (st.onlyLang && !lang) continue;
    pool = await run(st.o); note = st.note;
    if (pool.length >= 4) break;
  }
  return {pool, note};
}
/* Where to watch: turn TMDB/JustWatch provider data into logos grouped by Stream, Rent, Buy */
const LOGO = "https://image.tmdb.org/t/p/w92";
function prov(res){
  const p = res && res[CONFIG.region]; if (!p) return null;
  const f = a => (a||[]).slice(0,5).map(x=>({n:x.provider_name,l:x.logo_path}));
  const o = {stream:f(p.flatrate),rent:f(p.rent),buy:f(p.buy),link:p.link};
  return (o.stream.length||o.rent.length||o.buy.length) ? o : null;
}
function whereHTML(pv, full){
  if (!pv) return `<span class="nowhere">Not listed in ${REGION_NAMES[CONFIG.region]||CONFIG.region} yet</span>`;
  const groups = [["Stream",pv.stream],["Rent",pv.rent],["Buy",pv.buy]].filter(g=>g[1].length);
  return (full?groups:groups.slice(0,1)).map(([l,a])=>`<span class="wg"><small>${l}</small>${a.slice(0,full?5:3).map(x=>x.l?`<img src="${LOGO+x.l}" alt="${esc(x.n)}" title="${esc(x.n)}">`:esc(x.n)).join("")}</span>`).join("");
}
async function loadWhere(list){
  await Promise.all(list.map(async m=>{
    try{
      const r = await tmdb(`/movie/${m.id}/watch/providers`);
      const el = document.querySelector(`.where[data-w="${m.id}"]`);
      if (el) el.innerHTML = whereHTML(prov(r.results));
    }catch(e){}
  }));
}

/* Add runtime, trailer and where-to-watch for the few movies we actually show */
async function enrich(list){
  await Promise.all(list.map(async o=>{
    try{
      const d = await tmdb("/movie/"+o.mv.id,{append_to_response:"videos,watch/providers"});
      o.mv.m = d.runtime || null;
      const v = (d.videos?.results||[]).find(v=>v.site==="YouTube"&&v.type==="Trailer");
      if (v) o.mv.trailer = "https://www.youtube.com/watch?v="+v.key;
      o.mv.prov = prov(d["watch/providers"] && d["watch/providers"].results);
    }catch(e){}
  }));
}

/* ---------- STATE ---------- */
let step = 0, ans = {mood:null, genres:[], time:null, tone:null};
const app = document.getElementById("app");
const stepsEl = document.getElementById("steps");

/* ---------- MATCHING ----------  (the scoring rules are in matching.js and covered by tests) */
const score = mv => Matching.scoreMovie(mv, ans);
const recommend = pool => Matching.rankMovies(pool, ans);

/* ---------- RENDER ---------- */
function dots(){ stepsEl.innerHTML = QUESTIONS.map((_,i)=>`<b class="${i<=step?"on":""}"></b>`).join(""); }
function fmt(m){ return Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m"; }

function renderQuestion(){
  dots();
  const q = QUESTIONS[step];
  app.innerHTML = `
    <h2 class="q" tabindex="-1" id="focus">${q.title}</h2>
    <p class="hint">${q.hint||"&nbsp;"}</p>
    <div class="opts" role="group" aria-labelledby="focus">
      ${q.opts.map(([v,l])=>`<button class="opt" data-v="${v}" aria-pressed="${q.multi?ans.genres.includes(v):q.key==="genres"?ans.genres[0]===v:ans[q.key]==v}">${l}</button>`).join("")}
    </div>
    ${q.multi?`<div class="row"><button class="btn" id="next">Continue</button></div>`:""}
    ${step>0?`<button class="back" id="back">Back</button>`:""}`;
  document.getElementById("focus").focus();
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>pick(q,b.dataset.v));
  const n = document.getElementById("next"); if(n) n.onclick=advance;
  const bk = document.getElementById("back"); if(bk) bk.onclick=()=>{step--;renderQuestion()};
}
function pick(q,v){
  if (q.multi){
    const i = ans.genres.indexOf(v);
    if (i>-1) ans.genres.splice(i,1); else if (ans.genres.length<3) ans.genres.push(v);
    renderQuestion();
    app.querySelector(`[data-v="${v}"]`).focus();
  } else {
    if (q.key==="genres") ans.genres = v==="any" ? [] : [v];     // one tap, then straight to the next question
    else ans[q.key] = (q.key==="tone")?Number(v):v;
    advance();
  }
}
function loading(){
  app.innerHTML = `<h2 class="q" tabindex="-1" id="focus" role="status">Finding your movies…</h2><p class="hint">Searching TMDB.</p>`;
  document.getElementById("focus").focus();
}
async function advance(){
  step++;
  if (step < QUESTIONS.length) return renderQuestion();
  if (!live()) return renderFallbackResults();
  loading();
  try{
    const {pool, note} = await candidates();
    const list = recommend(pool);
    if (!list.length) throw new Error("empty");
    await enrich(list);
    renderResults(list,false,note);
  }catch(e){
    renderFallbackResults(e.message==="empty"
      ? "TMDB had no films for that combination, so these picks come from the built-in list."
      : `Couldn’t reach TMDB (${e.message}), so these picks come from the built-in list. ${errHint(e.message)}`);
  }
}
async function surprise(){
  if (!live()){
    const mv = MOVIES[Math.floor(Math.random()*MOVIES.length)];
    return renderResults([{mv,why:[],pct:100}],true);
  }
  loading();
  try{
    const page = 1+Math.floor(Math.random()*15);
    const res = await tmdb("/discover/movie",{sort_by:"popularity.desc","vote_count.gte":1500,"vote_average.gte":6.5,include_adult:false,page});
    const o = {mv:norm(res.results[Math.floor(Math.random()*res.results.length)]),why:[],pct:100};
    await enrich([o]);
    renderResults([o],true);
  }catch(e){
    renderResults(recommend(MOVIES),false,"Couldn’t reach TMDB, so these picks come from the built-in list.");
  }
}

function ticket({mv,why,pct}){
  const m = mini(mv);
  const hue = (mv.t.length*47 + Number(mv.y)) % 360;
  const ini = mv.t.replace(/[^A-Za-z0-9 ]/g,"").split(" ").filter(w=>w.length>2||/\d/.test(w)).slice(0,2).map(w=>w[0]).join("").toUpperCase() || mv.t[0];
  const meta = [mv.y, mv.m?fmt(mv.m):null, langTag(mv), mv.g.join(", "), "★ "+mv.r].filter(Boolean).join(" · ");
  const links = [mv.trailer?`<a href="${mv.trailer}" target="_blank" rel="noopener">Watch trailer</a>`:"",
                 mv.prov&&mv.prov.link?`<a href="${mv.prov.link}" target="_blank" rel="noopener">All watch options</a>`:""].filter(Boolean).join("");
  return `<article class="ticket">
    <div class="poster" style="--h:${hue}">${mv.poster?`<img src="${mv.poster}" alt="" loading="lazy">`:`<span aria-hidden="true">${ini}</span>`}</div>
    <div class="info">
      <h3>${esc(mv.t)}</h3>
      <p class="meta">${esc(meta)}</p>
      <p>${esc(mv.d)}</p>
      ${why.length?`<p class="why">Why: ${why.join(", ")}.</p>`:""}
      ${links?`<p class="links">${links}</p>`:""}
      ${mv.prov!==undefined?`<div class="where full">${whereHTML(mv.prov,true)}</div>`:""}
      <p class="acts-s"><button class="lnk" data-wl="${m.k}">${inWL(m.k)?"✓ In watchlist":"+ Watchlist"}</button><button class="lnk" data-open="${m.k}">Log or review</button></p>
    </div>
    <div class="stub">${pct}%<small>match</small></div>
  </article>`;
}
function renderResults(list, isSurprise, note){
  lastList = list; lastSurprise = isSurprise;
  stepsEl.innerHTML = QUESTIONS.map(()=>`<b class="on"></b>`).join("");
  app.innerHTML = `
    <h2 class="q" tabindex="-1" id="focus">${isSurprise?"Tonight’s surprise":"Your picks for tonight"}</h2>
    <p class="hint">${note||(isSurprise?"Picked at random from popular, well-rated movies.":"Ranked by how well each movie fits your answers.")}</p>
    <div class="tickets">${list.map(ticket).join("")}</div>
    ${live()?'<p class="hint">Streaming availability from JustWatch, via TMDB.</p>':""}
    <div class="row">
      <button class="btn" id="surprise">Surprise me</button>
      <button class="btn alt" id="share">Share picks</button>
      <button class="btn alt" id="again">Start over</button>
    </div>
    <p class="sharemsg" id="sharemsg" role="status"></p>`;
  document.getElementById("focus").focus();
  document.getElementById("surprise").onclick = surprise;
  document.getElementById("again").onclick=()=>{step=0;ans={mood:null,genres:[],time:null,tone:null};renderQuestion()};
}

/* ---------- LANDING PAGE ---------- */
const BACK = "https://image.tmdb.org/t/p/w1280";
const $ = s => document.querySelector(s);
const clip = (t,n) => { t = String(t||"").replace(/[#*_>\r\n]+/g," ").replace(/\s+/g," ").trim(); return t.length<=n ? t : t.slice(0,t.lastIndexOf(" ",n))+"…"; };
const hueOf = (t,y) => (t.length*47 + Number(y||0)) % 360;
let lastFocus = null;

let curView = "home";
const HASH = {home:"",lib:"#my-films",quiz:"#quiz"};
function setView(view){
  curView = view;
  $("#home").hidden = view!=="home"; $("#lib").hidden = view!=="lib"; $("#quiz").hidden = view!=="quiz";
  $("#nav").hidden = view==="quiz"; $("#bar").hidden = view==="quiz";
  window.scrollTo(0,0);
}
function show(view){
  if (view !== curView) history.pushState({v:view},"",location.pathname+location.search+HASH[view]);
  setView(view);
}
function startQuiz(mood){
  ans = {mood:mood||null, genres:[], time:null, tone:null};
  step = mood ? 1 : 0;
  show("quiz"); renderQuestion();
}

/* Moods */
const MOOD_NOTE = {happy:"Keep the good mood going",stressed:"Gentle, comforting, easy to watch",curious:"Puzzles, big ideas, twists",heartbroken:"Stories that understand",bored:"Fast, gripping, no slow start",adventurous:"Big worlds, big stakes"};
const MOOD_HUE = {happy:42,stressed:190,curious:262,heartbroken:338,bored:14,adventurous:150};
$("#moodgrid").innerHTML = Object.entries(MOODS).map(([k,l],i)=>`<button class="mood" data-m="${k}" style="--h:${MOOD_HUE[k]}"><span class="mn" aria-hidden="true">0${i+1}</span><h3>${l}</h3><p>${MOOD_NOTE[k]}</p></button>`).join("");
$("#moodgrid").onclick = e => { const b = e.target.closest(".mood"); if (b) startQuiz(b.dataset.m); };
["navPick","heroPick","bannerPick","footQuiz"].forEach(id => { const el = $("#"+id); if (el) el.onclick = () => startQuiz(); });
$("#logoHome").onclick = $("#quizLogo").onclick = () => show("home");
$("#quizLogo").onkeydown = e => { if (e.key==="Enter") show("home"); };

/* Cards */
function cardHTML(mv, key){
  const poster = mv.poster || (mv.poster_path ? IMG+mv.poster_path : null);
  const rate = (mv.r ?? mv.vote_average).toFixed(1);
  const img = poster ? `<img src="${poster}" alt="" loading="lazy">` : `<span class="i" style="--h:${hueOf(mv.t||mv.title,mv.y)}">${esc((mv.t||mv.title)[0])}</span>`;
  return `<button class="card" ${key}><div class="p">${img}<span class="badge">★ ${rate}</span></div><b>${esc(mv.t||mv.title)}</b><span class="where" data-w="${mv.id||""}"></span></button>`;
}
let popDisplayList = [];
let popViewMode = "grid";

function renderSelectsTable(list, isLocal){
  const host = $("#selectsTable");
  if (!host) return;
  if (!list.length){
    host.innerHTML = '<p class="empty" style="padding:18px 10px">No films match these filters yet.</p>';
    return;
  }
  host.innerHTML = `<table class="selects-table">
    <thead><tr><th>Film</th><th>Year</th><th>Mood</th><th>Why watch</th></tr></thead>
    <tbody>${list.map((m,i)=>{
      const title = esc(m.t || m.title);
      const yr = esc(m.y || (m.release_date||"").slice(0,4) || "–");
      const poster = m.poster || (m.poster_path ? IMG+m.poster_path : null);
      const moods = (m.mo || Matching.moodsFor(m.g || (m.genre_ids||[]).map(id=>GNAME[id]).filter(Boolean))).slice(0,2);
      const moodTxt = moods.length ? moods.map(k=>MOODS[k]||k).join(" · ") : "Curated";
      const why = esc(clip(m.d || m.overview || "Featured on ReelMood Archive", 110));
      const attr = isLocal ? `data-i="${MOVIES.indexOf(m)}"` : `data-id="${m.id}"`;
      return `<tr class="selects-row" tabindex="0" ${attr}>
        <td><div class="selects-film">${poster?`<img src="${poster}" alt="" loading="lazy">`:""}<span>${title}</span></div></td>
        <td>${yr}</td>
        <td><span class="selects-mood">${esc(moodTxt)}</span></td>
        <td class="selects-why">${why}</td>
      </tr>`;
    }).join("")}</tbody>
  </table>`;
}

function setPopViewMode(mode){
  popViewMode = mode === "table" ? "table" : "grid";
  $("#viewGridBtn").setAttribute("aria-pressed", String(popViewMode === "grid"));
  $("#viewTableBtn").setAttribute("aria-pressed", String(popViewMode === "table"));
  $("#scroller").hidden = popViewMode === "table";
  $("#selectsTable").hidden = popViewMode !== "table";
}

$("#viewGridBtn").onclick = () => setPopViewMode("grid");
$("#viewTableBtn").onclick = () => setPopViewMode("table");
$("#selectsTable").onclick = e => {
  const tr = e.target.closest(".selects-row"); if (!tr) return;
  tr.dataset.id ? openModal(tr.dataset.id) : openLocal(MOVIES[tr.dataset.i]);
};
$("#selectsTable").onkeydown = e => {
  if (e.key !== "Enter") return;
  const tr = e.target.closest(".selects-row"); if (!tr) return;
  tr.dataset.id ? openModal(tr.dataset.id) : openLocal(MOVIES[tr.dataset.i]);
};

function renderRow(list){
  popDisplayList = list;
  $("#scroller").innerHTML = list.map(m=>cardHTML(m,`data-id="${m.id}"`)).join("");
  renderSelectsTable(list, false);
}
function fallbackHome(){
  $("#hero").classList.remove("loading");
  loadPopular();
}
$("#scroller").onclick = e => {
  const c = e.target.closest(".card"); if (!c) return;
  c.dataset.id ? openModal(c.dataset.id) : openLocal(MOVIES[c.dataset.i]);
};

/* Hero + reviews */
function renderHero(m){
  const done = () => $("#hero").classList.remove("loading");
  if (m.backdrop_path){ const im = new Image(); im.onload = () => { $("#hero").style.backgroundImage = `url(${BACK+m.backdrop_path})`; done(); }; im.onerror = done; im.src = BACK+m.backdrop_path; }
  else done();
  $("#feat").innerHTML = `<span>Trending this week</span><strong>${esc(m.title)}</strong><span>★ ${m.vote_average.toFixed(1)}</span>`;
  $("#feat").hidden = false; $("#feat").onclick = () => openModal(m.id);
}
let revPool = [];
const shuffle = a => { a = [...a]; for (let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
function renderReviews(){
  const pick = shuffle(revPool).slice(0,4);
  $("#revgrid").innerHTML = pick.map(({m,x})=>{
    const rt = x.author_details && x.author_details.rating;
    return `<article class="rev"><header>${m.poster_path?`<img src="${IMG+m.poster_path}" alt="">`:""}<div><h3>${esc(m.title)}</h3><small>by ${esc(x.author)}</small></div>${rt?`<span class="rbadge" aria-label="Rated ${rt} out of 10">★ ${rt}</span>`:""}</header><p>${esc(clip(x.content,230))}</p><button data-id="${m.id}">Read more</button></article>`;
  }).join("");
  $("#revshuf").hidden = revPool.length <= 4;
  $("#reviews").hidden = !pick.length;
}
async function loadReviews(list){
  const out = [];
  /* a random sample of movies, and a random review from each, so every visit looks different */
  await Promise.all(shuffle(list).slice(0,24).map(async m => {
    try{
      const r = await tmdb(`/movie/${m.id}/reviews`);
      const ok = (r.results||[]).filter(x => x.content && x.content.length > 60);
      if (ok.length) out.push({m, x: ok[Math.floor(Math.random()*ok.length)]});
    }catch(e){}
  }));
  revPool = out; renderReviews();
}
$("#revgrid").onclick = e => { const b = e.target.closest("button"); if (b) openModal(b.dataset.id); };
$("#revshuf").onclick = renderReviews;
function errHint(msg){
  return /401/.test(msg) ? "Your TMDB API key looks invalid or was deactivated. Use a valid key."
    : /403/.test(msg) ? "The Worker is blocking this website. Check ALLOWED_ORIGINS in Cloudflare."
    : /Failed to fetch|NetworkError|Load failed/i.test(msg) ? "Check your internet connection, and the Worker address if you use one."
    : "";
}
function showNotice(err){
  const msg = String((err && err.message) || ""), el = $("#notice");
  const hint = errHint(msg);
  el.textContent = err ? `Couldn’t load live data from TMDB (${msg||"unknown error"}), so you’re seeing the built-in list with limited details. ${hint}`
                       : "No TMDB key is set, so you’re seeing the built-in list with limited details. Add a key to config.local.js (or a Worker URL to config.js).";
  el.hidden = false;
}
async function initHome(){
  if (!live()){ showNotice(null); return fallbackHome(); }
  $("#scroller").innerHTML = SKEL_CARDS;
  try{
    const [p1, p2, p3, trend, top] = await Promise.all([tmdb("/movie/popular",{page:1}), tmdb("/movie/popular",{page:2}), tmdb("/movie/popular",{page:3}), tmdb("/trending/movie/week"), tmdb("/movie/top_rated",{page:1+Math.floor(Math.random()*5)})]);
    const pop = {results:[...p1.results,...p2.results,...p3.results]};   // 60 popular films to sample from
    popAll = pop.results; if (popLang==="any" && popGenre==="All") sampleRow(popAll); else loadPopular();   // honour a remembered language
    renderHero(trend.results[0]); renderFan(trend.results);
    /* Many new movies have no reviews yet, so also look at top-rated ones */
    const pool = [...pop.results, ...top.results].filter((m,i,a)=>a.findIndex(n=>n.id===m.id)===i);
    loadReviews(pool); loadForYou();
  }catch(e){ CONFIG.down = true; showNotice(e); fallbackHome(); updatePill(); }
}

/* Detail modal */
function modalHTML(mv, reviews){
  const m = mini(mv);
  const metaText = [mv.y, mv.m?fmt(mv.m):null, langTag(mv), mv.g.join(", "), "★ "+mv.r].filter(Boolean).join(" · ");
  const pl = p => `<button class="plink" type="button" data-pid="${p.id}">${esc(p.name)}</button>`;
  const crew = [mv.dirs&&mv.dirs.length?`<span>Directed by ${mv.dirs.slice(0,2).map(pl).join(", ")}</span>`:"", mv.top&&mv.top.length?`<span>Starring ${mv.top.map(pl).join(", ")}</span>`:""].join("");
  const rv = (reviews||[]).map(x=>`<blockquote><p>${esc(clip(x.content,380))}</p><footer>${esc(x.author)}${x.author_details&&x.author_details.rating?` · ★ ${x.author_details.rating}/10`:""}</footer></blockquote>`).join("");
  const all = mv.prov&&mv.prov.link ? `<p class="links"><a href="${mv.prov.link}" target="_blank" rel="noopener">All watch options</a></p>` : "";
  /* The trailer is a thumbnail; the real player only loads when clicked (see click handler below) */
  const trailer = mv.trailerKey ? `<div class="trailer"><button class="tr" data-yt="${esc(mv.trailerKey)}" aria-label="Play trailer for ${esc(mv.t)}"><img src="https://img.youtube.com/vi/${esc(mv.trailerKey)}/hqdefault.jpg" alt=""><span class="play" aria-hidden="true">▶</span></button></div>` : "";
  const recs = mv.recs&&mv.recs.length ? `<div class="recs"><h4>More like this</h4><div class="recrow">${mv.recs.map(r=>`<button class="rec" data-rid="${r.id}"><img src="${r.poster}" alt="" loading="lazy"><span>${esc(r.t)}</span></button>`).join("")}</div></div>` : "";
  const about = `<div class="mgrid"><div class="mposter">${mv.poster?`<img src="${mv.poster}" alt="">`:""}</div><div><h3>${esc(mv.t)}</h3><p class="meta">${mv.cert?`<span class="cert">${esc(mv.cert)}</span>`:""}${esc(metaText)}</p>${crew?`<p class="crew">${crew}</p>`:""}<p>${esc(mv.d)}</p><div id="acts" data-k="${m.k}"></div>${mv.prov!==undefined?`<div class="where full">${whereHTML(mv.prov,true)}</div>`:""}${all}${rv}</div>${trailer}${recs}</div>`;
  if (!mv.people) return about;
  return `<div class="mtabs" role="group" aria-label="Movie sections"><button type="button" data-tab="about" aria-selected="true">About</button><button type="button" data-tab="cast" aria-selected="false">Cast &amp; crew</button></div><div id="tab-about">${about}</div><div id="tab-cast" hidden>${castHTML(mv)}</div>`;
}
function openShell(html){
  if ($("#modal").hidden) lastFocus = document.activeElement;
  $("#mbody").innerHTML = html; $("#modal").hidden = false; document.body.style.overflow = "hidden"; $(".panel").scrollTop = 0; $("#mclose").focus();
}
function closeModal(){ modalTok++; mstack.length = 0; $("#mbody").innerHTML = ""; $("#modal").hidden = true; document.body.style.overflow = ""; if (!$("#lib").hidden) renderLib(); else if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); }
let modalTok = 0;
async function openModal(id){
  const tok = ++modalTok;
  if (!$("#modal").hidden && $("#mbody").querySelector(".mgrid:not([role]),.person:not(.pskel)")) mstack.push($("#mbody").innerHTML);
  openShell((mstack.length?BACKBTN:"")+SKEL_MODAL);
  try{
    const d = await tmdb("/movie/"+id,{append_to_response:"videos,reviews,watch/providers,credits,release_dates,recommendations"});
    if (tok !== modalTok) return;
    const mv = norm({...d,genre_ids:d.genres.map(g=>g.id)});
    mv.m = d.runtime || null;
    const vids = (d.videos.results||[]).filter(v=>v.site==="YouTube");
    const v = vids.find(v=>v.type==="Trailer") || vids.find(v=>v.type==="Teaser");
    if (v){ mv.trailer = "https://www.youtube.com/watch?v="+v.key; mv.trailerKey = v.key; }
    mv.prov = prov(d["watch/providers"].results);
    mv.cert = certOf(d.release_dates);
    Object.assign(mv, buildPeople(d.credits||{}));
    mv.recs = (d.recommendations.results||[]).filter(r=>r.poster_path).slice(0,4).map(r=>({id:r.id,t:r.title,poster:IMG+r.poster_path}));
    $("#mbody").innerHTML = (mstack.length?BACKBTN:"") + modalHTML(mv, d.reviews.results.filter(x=>x.content).slice(0,2)); afterModal();
  }catch(e){ if (tok===modalTok) $("#mbody").innerHTML = "<p>Couldn’t load details. Check your connection and try again.</p>"; }
}
function openLocal(mv){ openShell(modalHTML(mv,[])); afterModal(); $("#mbody").insertAdjacentHTML("beforeend",'<p class="empty" style="margin-top:16px">Cast, trailer, where-to-watch and more appear here when the live TMDB data is connected.</p>'); }
$("#mclose").onclick = closeModal;
$("#modal").onclick = e => { if (e.target.id==="modal") closeModal(); };
document.addEventListener("keydown", e => { if (e.key==="Escape" && !$("#modal").hidden) closeModal(); });

/* ---------- WATCHLIST, REVIEWS & DIARY (saved in this browser with localStorage) ---------- */
const KEY = "reelmood.v1";
let DB = {watchlist:[], logs:[]};
try { DB = Object.assign(DB, JSON.parse(localStorage.getItem(KEY)||"{}")); } catch(e){}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch(e){} };
const REG = {};
const today = () => new Date().toLocaleDateString("en-CA");
const inWL = k => DB.watchlist.some(x=>x.k===k);
const starsHTML = n => `<div class="st" role="img" aria-label="${n} out of 5 stars">${"★".repeat(n)}${"☆".repeat(5-n)}</div>`;
const fmtDate = d => new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
function mini(mv){
  const m = {k: mv.id ? String(mv.id) : "L-"+(mv.t||mv.title), id: mv.id||null, t: mv.t||mv.title,
             y: String(mv.y || (mv.release_date||"").slice(0,4)), poster: mv.poster || (mv.poster_path?IMG+mv.poster_path:null), gi: mv.gi || mv.genre_ids || null};
  REG[m.k] = m; return m;
}
function toggleWL(m){
  const c = {k:m.k,id:m.id,t:m.t,y:m.y,poster:m.poster};
  DB.watchlist = inWL(m.k) ? DB.watchlist.filter(x=>x.k!==m.k) : [c,...DB.watchlist];
  save();
}
function addLog(m, rating, review, date){
  const lid = Date.now()+Math.random().toString(36).slice(2,6);
  DB.logs.unshift({k:m.k,id:m.id,t:m.t,y:m.y,poster:m.poster,gi:m.gi||null,rating,review,date,ts:Date.now(),lid});
  DB.watchlist = DB.watchlist.filter(x=>x.k!==m.k);   // watched it, so it leaves the watchlist
  save();
  return lid;
}
function openMovie(m){ m.id ? openModal(m.id) : openLocal(MOVIES.find(x=>x.t===m.t)); }
const thumb = m => m.poster ? `<img src="${m.poster}" alt="" loading="lazy">` : `<span class="i" style="--h:${hueOf(m.t,m.y)}">${esc(m.t[0])}</span>`;

/* Actions inside the movie popup */
let pend = 0;
function afterModal(){ const a = $("#acts"); if (a) renderActs(a.dataset.k); }
function renderActs(k, form){
  const a = $("#acts"); if (!a) return;
  if (form){
    a.innerHTML = `<div class="logf">
      <label>Date watched<input type="date" id="ldate" value="${today()}" max="${today()}"></label>
      <div><div class="lbl">Your rating</div><div class="stars" role="radiogroup" aria-label="Your rating">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="false" data-s="${n}" aria-label="${n} star${n>1?"s":""}">★</button>`).join("")}</div></div>
      <label>Review (optional)<textarea id="lrev" rows="4" maxlength="1000" placeholder="What did you think?"></textarea></label>
      <div class="acts"><button class="btn sm" data-act="savelog">Save to diary</button><button class="btn sm alt" data-act="cancel">Cancel</button></div></div>`;
    return;
  }
  const mine = DB.logs.filter(x=>x.k===k);
  a.innerHTML = `<div class="acts"><button class="btn sm ${inWL(k)?"alt":""}" data-act="wl">${inWL(k)?"✓ In watchlist":"+ Watchlist"}</button><button class="btn sm alt" data-act="log">Log or review</button></div>`
    + mine.map(x=>`<blockquote class="mine">${x.rating?starsHTML(x.rating):""}<p>${esc(x.review)||"Logged without a review."}</p><footer>You · ${fmtDate(x.date)}</footer></blockquote>`).join("");
}
$("#mbody").addEventListener("click", e => {
  const a = $("#acts"); if (!a) return;
  const k = a.dataset.k, m = REG[k];
  const st = e.target.closest("[data-s]");
  if (st){
    const n = Number(st.dataset.s); pend = pend===n ? 0 : n;
    a.querySelectorAll("[data-s]").forEach(b=>{ const v = Number(b.dataset.s); b.classList.toggle("on", v<=pend); b.setAttribute("aria-checked", v===pend); });
    return;
  }
  const b = e.target.closest("[data-act]"); if (!b) return;
  const act = b.dataset.act;
  if (act==="wl") toggleWLToast(m);
  else if (act==="log"){ pend = 0; renderActs(k,true); }
  else if (act==="cancel") renderActs(k);
  else if (act==="savelog") saveLog(m, pend, $("#lrev").value.trim(), $("#ldate").value || today());
});

/* Buttons on quiz result tickets */
app.addEventListener("click", e => {
  const w = e.target.closest("[data-wl]");
  if (w){ toggleWLToast(REG[w.dataset.wl]); return; }
  const o = e.target.closest("[data-open]"); if (o) openMovie(REG[o.dataset.open]);
});

/* My films page */
let libTab = "wl";
function renderLib(){
  const rated = DB.logs.filter(x=>x.rating);
  const avg = rated.length ? (rated.reduce((s,x)=>s+x.rating,0)/rated.length).toFixed(1) : null;
  $("#libstats").textContent = `${DB.logs.length} logged · ${DB.watchlist.length} on watchlist` + (avg ? ` · average ★ ${avg}` : "");
  $("#tabWL").setAttribute("aria-selected", libTab==="wl");
  $("#tabDiary").setAttribute("aria-selected", libTab==="diary");
  $("#tabFY").setAttribute("aria-selected", libTab==="fy");
  $("#tabStats").setAttribute("aria-selected", libTab==="stats");
  const L = $("#libbody");
  if (libTab==="fy"){ renderFY(L); return; }
  if (libTab==="stats"){ renderStats(L); return; }
  if (libTab==="wl"){
    DB.watchlist.forEach(m=>REG[m.k]=m);
    L.innerHTML = DB.watchlist.length
      ? `<div class="pgrid">${DB.watchlist.map(m=>`<div class="cw"><button class="card" data-k="${esc(m.k)}"><div class="p">${thumb(m)}</div><b>${esc(m.t)}</b></button><button class="rm" data-rm="${esc(m.k)}" aria-label="Remove ${esc(m.t)} from watchlist">×</button></div>`).join("")}</div>`
      : `<p class="empty">Your watchlist is empty. Open any movie and tap “+ Watchlist” to save it for later.</p>`;
    return;
  }
  const logs = [...DB.logs].sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);
  let cur = "", html = "";
  logs.forEach(x=>{
    REG[x.k] = x;
    const d = new Date(x.date+"T00:00:00"), mon = d.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
    if (mon!==cur){ cur = mon; html += `<h3 class="mon">${mon}</h3>`; }
    html += `<article class="entry"><div class="dd"><b>${d.getDate()}</b><small>${d.toLocaleDateString("en-GB",{weekday:"short"})}</small></div>
      <button class="th" data-k="${esc(x.k)}" aria-label="Open ${esc(x.t)}">${thumb(x)}</button>
      <div class="ei"><h4>${esc(x.t)} <small>${esc(x.y)}</small></h4>${x.rating?starsHTML(x.rating):""}${x.review?`<p>${esc(x.review)}</p>`:""}</div>
      <button class="del" data-del="${x.lid}">Delete</button></article>`;
  });
  L.innerHTML = logs.length ? html : `<p class="empty">Your diary is empty. Open a movie and tap “Log or review” to add your first entry.</p>`;
}
$("#libbody").addEventListener("click", e => {
  const rm = e.target.closest("[data-rm]");
  if (rm){ toggleWLToast(REG[rm.dataset.rm]); return; }
  const d = e.target.closest("[data-del]");
  if (d){ const x = DB.logs.find(l=>l.lid===d.dataset.del); if (x){ DB.logs = DB.logs.filter(l=>l!==x); save(); renderLib(); toast("Diary entry deleted", () => { DB.logs.push(x); save(); refreshUI(x.k); }); } return; }
  const k = e.target.closest("[data-k]"); if (k) openMovie(REG[k.dataset.k]);
});
$("#navLib").onclick = () => { show("lib"); renderLib(); };
$("#tabWL").onclick = () => { libTab = "wl"; renderLib(); };
$("#tabDiary").onclick = () => { libTab = "diary"; renderLib(); };
document.querySelectorAll(".navlinks a").forEach(a => a.onclick = e => {
  if ($("#home").hidden){ e.preventDefault(); show("home"); setTimeout(()=>document.querySelector(a.hash).scrollIntoView(),0); }
});

/* ---------- SEARCH + REGION ---------- */
const REGION_NAMES = {AE:"the UAE",IN:"India",US:"the US",GB:"the UK"};
let popList = [], sseq = 0, stimer, sact = -1;
try { const r = localStorage.getItem("reelmood.region"); if (REGION_NAMES[r]) CONFIG.region = r; } catch(e){}
$("#region").value = CONFIG.region;
$("#region").onchange = e => {
  CONFIG.region = e.target.value;
  try { localStorage.setItem("reelmood.region", CONFIG.region); } catch(_){}
  if (live() && popList.length) loadWhere(popList);
  updatePill();   // refresh the streaming logos under the popular row
};

const sres = $("#sres"), q = $("#q"), qx = $("#qclear");
const SEARCHING = '<div class="sr-none" role="status">Searching…</div>';
const items = () => [...sres.querySelectorAll(".sr-item")];
const hideRes = () => { sres.hidden = true; sact = -1; q.setAttribute("aria-expanded","false"); q.removeAttribute("aria-activedescendant"); };
const showRes = html => { sres.innerHTML = html; sres.hidden = false; sact = -1; q.setAttribute("aria-expanded","true"); q.removeAttribute("aria-activedescendant"); };
/* Keyboard focus stays in the input; the highlighted row is announced with aria-activedescendant */
function setActive(i, noScroll){
  const L = items(); if (!L.length) return;
  sact = (i + L.length) % L.length;
  L.forEach((b,j)=>{ b.classList.toggle("on", j===sact); b.setAttribute("aria-selected", j===sact); });
  if (!noScroll) L[sact].scrollIntoView({block:"nearest"});
  q.setAttribute("aria-activedescendant", L[sact].id);
}
q.addEventListener("input", () => {
  clearTimeout(stimer);
  qx.hidden = !q.value;
  const v = q.value.trim();
  if (v.length < 2){ sseq++; hideRes(); return; }
  showRes(SEARCHING);                                   // instant feedback during the 300ms wait and the fetch
  stimer = setTimeout(() => doSearch(v), 300);
});
qx.onclick = () => { q.value = ""; qx.hidden = true; sseq++; clearTimeout(stimer); hideRes(); q.focus(); };
async function doSearch(v){
  const my = ++sseq;                                     // ignore slow, out-of-date responses
  let list;
  try{
    if (live()){
      const r = await tmdb("/search/movie",{query:v,include_adult:false});
      list = r.results.slice(0,7).map(x=>({id:x.id,t:x.title,y:(x.release_date||"").slice(0,4),r:x.vote_average,poster:x.poster_path?LOGO+x.poster_path:null}));
    } else {
      list = MOVIES.filter(m=>m.t.toLowerCase().includes(v.toLowerCase())).slice(0,7).map(m=>({t:m.t,y:String(m.y),r:m.r,poster:null}));
    }
  }catch(e){ if (my===sseq) showRes('<div class="sr-none">Search failed. Check your connection.</div>'); return; }
  if (my !== sseq) return;
  showRes(list.length ? list.map((x,i)=>`<button class="sr-item" id="sr-${i}" role="option" aria-selected="false" tabindex="-1" data-id="${x.id||""}" data-t="${esc(x.t)}"><span>${x.poster?`<img src="${x.poster}" alt="">`:'<span class="ph"></span>'}</span><span><b>${esc(x.t)}</b><small>${[x.y, x.r?"★ "+x.r.toFixed(1):""].filter(Boolean).join(" · ")}</small></span></button>`).join("")
                           : `<div class="sr-none">No movies found for “${esc(v)}”.</div>`);
}
sres.addEventListener("click", e => {
  const b = e.target.closest(".sr-item"); if (!b) return;
  hideRes();
  b.dataset.id ? openModal(b.dataset.id) : openLocal(MOVIES.find(m=>m.t===b.dataset.t));
});
sres.addEventListener("mousemove", e => {
  const b = e.target.closest(".sr-item"); if (!b) return;
  const i = items().indexOf(b); if (i !== sact) setActive(i, true);
});
q.addEventListener("keydown", e => {
  if (sres.hidden){
    if (e.key==="ArrowDown" && sres.innerHTML && q.value.trim().length>1){ e.preventDefault(); sres.hidden = false; q.setAttribute("aria-expanded","true"); }
    return;
  }
  const L = items();
  if (e.key==="ArrowDown"){ e.preventDefault(); setActive(sact+1); }
  else if (e.key==="ArrowUp"){ e.preventDefault(); setActive(sact<0 ? L.length-1 : sact-1); }
  else if (e.key==="Enter" && L.length){ e.preventDefault(); (L[sact]||L[0]).click(); }
  else if (e.key==="Escape") hideRes();
});
q.addEventListener("focus", () => { if (sres.innerHTML && q.value.trim().length>1) sres.hidden = false; });
document.addEventListener("click", e => { if (!e.target.closest(".search")) hideRes(); });

/* ---------- RICHER MOVIE POPUP ---------- */
/* Age rating: prefer the chosen region, then US, then UK */
function certOf(rd){
  const list = (rd && rd.results) || [];
  for (const c of [CONFIG.region,"US","GB"]){
    const e = list.find(x=>x.iso_3166_1===c);
    const r = e && e.release_dates.find(d=>d.certification);
    if (r) return c===CONFIG.region ? r.certification : `${r.certification} · ${c}`;
  }
  return null;
}
$("#mbody").addEventListener("click", e => {
  const t = e.target.closest("[data-yt]");
  if (t){
    t.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${t.dataset.yt}?autoplay=1&rel=0" title="Trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    return;
  }
  const r = e.target.closest("[data-rid]"); if (r) openModal(r.dataset.rid);   // jump to a recommended film
});

/* ---------- SKELETONS, BACKUP, SHARE ---------- */
const SKEL_MODAL = `<div class="mgrid" role="status" aria-label="Loading movie details"><div class="mposter sk"></div><div><div class="sk skl h30 w60"></div><div class="sk skl w40"></div><div class="sk skl"></div><div class="sk skl"></div><div class="sk skl w80"></div><div class="sk skb"></div></div><div class="trailer sk"></div></div>`;
const SKEL_CARDS = Array(8).fill('<div class="card" aria-hidden="true"><div class="p sk"></div><div class="sk skl w80" style="margin-top:12px"></div></div>').join("");
let lastList = [], lastSurprise = false;

/* Export / import the diary and watchlist as a JSON file */
const cleanItem = x => {
  if (!x || typeof x.t!=="string" || typeof x.k!=="string") return null;
  return {k:x.k.slice(0,120), id:Number.isInteger(x.id)?x.id:null, t:x.t.slice(0,200),
          y:String(x.y||"").replace(/\D/g,"").slice(0,4),
          poster:/^https:\/\/image\.tmdb\.org\//.test(x.poster||"") ? x.poster : null};
};
const cleanLog = x => {
  const b = cleanItem(x);
  if (!b || !/^\d{4}-\d{2}-\d{2}$/.test(x.date) || isNaN(new Date(x.date+"T00:00:00"))) return null;
  return {...b, rating:Math.max(0,Math.min(5,Math.round(Number(x.rating)||0))), review:String(x.review||"").slice(0,1000), date:x.date,
          ts:Number(x.ts)||Date.now(), lid:String(x.lid||"").replace(/[^a-z0-9]/gi,"").slice(0,24) || Date.now()+Math.random().toString(36).slice(2,6)};
};
$("#exp").onclick = () => {
  const blob = new Blob([JSON.stringify({app:"reelmood",version:1,exported:new Date().toISOString(),data:DB},null,2)],{type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = `reelmood-backup-${today()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
  $("#libmsg").textContent = `Exported ${DB.logs.length} diary entries and ${DB.watchlist.length} watchlist films.`;
};
$("#imp").onclick = () => $("#impfile").click();
$("#impfile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try{
    if (f.size > 5e6) throw 0;
    const j = JSON.parse(await f.text()), d = j.data || j;
    if (!Array.isArray(d.logs) && !Array.isArray(d.watchlist)) throw 0;
    let addW = 0, addL = 0;
    (d.watchlist||[]).map(cleanItem).filter(Boolean).forEach(m=>{ if (!inWL(m.k)){ DB.watchlist.push(m); addW++; } });
    (d.logs||[]).map(cleanLog).filter(Boolean).forEach(x=>{ if (!DB.logs.some(l=>l.lid===x.lid)){ DB.logs.push(x); addL++; } });
    save(); renderLib();
    $("#libmsg").textContent = `Imported ${addL} diary entries and ${addW} watchlist films. Your existing data was kept.`;
  }catch(err){ $("#libmsg").textContent = "That file isn’t a valid Reelmood backup."; }
};

/* Share the top 3 picks: native share sheet where available, otherwise copy to clipboard */
async function sharePicks(){
  const top = lastList.slice(0,3); if (!top.length) return;
  const lines = top.map((o,i)=>`${i+1}. ${o.mv.t}${o.mv.y?` (${o.mv.y})`:""}${lastSurprise?"":` – ${o.pct}% match`}`);
  const url = /^https?:$/.test(location.protocol) ? location.href.split("#")[0] : "";
  const mood = ans.mood && !lastSurprise ? ` for feeling ${MOODS[ans.mood].toLowerCase()}` : "";
  const text = `🎬 My Reelmood picks${mood}:\n${lines.join("\n")}${url?`\n\nFind yours: ${url}`:""}`;
  const msg = $("#sharemsg");
  try{ if (navigator.share){ await navigator.share({title:"My Reelmood picks",text}); return; } }
  catch(e){ if (e.name==="AbortError") return; }
  try{ await navigator.clipboard.writeText(text); msg.textContent = "Copied. Paste it into WhatsApp or anywhere else."; }
  catch(e){
    const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
    let ok = false; try{ ok = document.execCommand("copy"); }catch(_){}
    t.remove();
    msg.textContent = ok ? "Copied. Paste it into WhatsApp or anywhere else." : "Couldn’t copy automatically. Select and copy this:\n\n"+text;
  }
}
app.addEventListener("click", e => { if (e.target.closest("#share")) sharePicks(); });

/* ---------- TOASTS WITH UNDO ---------- */
let toastTimer;
function toast(msg, undo){
  const t = $("#toast");
  t.innerHTML = `<span>${esc(msg)}</span>${undo?'<button type="button" id="toastUndo">Undo</button>':""}`;
  t.hidden = false; clearTimeout(toastTimer);
  if (undo) $("#toastUndo").onclick = () => { undo(); t.hidden = true; };
  toastTimer = setTimeout(() => { t.hidden = true; }, 5000);
}
/* Re-draw every place a film's saved state is shown (popup, quiz tickets, My films) */
function refreshUI(k){
  const a = $("#acts"); if (a && a.dataset.k===k) renderActs(k);
  document.querySelectorAll("[data-wl]").forEach(b=>{ if (b.dataset.wl===k) b.textContent = inWL(k) ? "✓ In watchlist" : "+ Watchlist"; });
  if (!$("#lib").hidden) renderLib();
  clearTimeout(fyTimer); fyTimer = setTimeout(loadForYou, 900);   // refresh "Picked for you" after diary changes
}
function toggleWLToast(m){
  const was = inWL(m.k);
  toggleWL(m); refreshUI(m.k);
  toast(was ? "Removed from watchlist" : "Added to watchlist", () => { toggleWL(m); refreshUI(m.k); });
}
function saveLog(m, rating, review, date){
  const wasWL = DB.watchlist.find(x=>x.k===m.k);
  const lid = addLog(m, rating, review, date);
  refreshUI(m.k);
  toast("Saved to diary", () => {
    DB.logs = DB.logs.filter(x=>x.lid!==lid);
    if (wasWL && !inWL(m.k)) DB.watchlist.unshift(wasWL);
    save(); refreshUI(m.k);
  });
}

/* ---------- BACK BUTTON SUPPORT (#my-films, #quiz) ---------- */
const viewFromHash = () => location.hash==="#my-films" ? "lib" : location.hash==="#quiz" ? "quiz" : "home";
window.addEventListener("popstate", () => {
  const v = viewFromHash(); if (v === curView) return;   // in-page anchors like #popular stay on home
  if (!$("#modal").hidden) closeModal();
  setView(v);
  if (v==="lib") renderLib();
  if (v==="quiz" && !app.innerHTML.trim()){ step = 0; ans = {mood:null,genres:[],time:null,tone:null}; renderQuestion(); }
});
if (viewFromHash()==="lib"){ setView("lib"); renderLib(); }
else if (viewFromHash()==="quiz"){ setView("quiz"); step = 0; renderQuestion(); }
$("#barPick").onclick = () => startQuiz();

/* ---------- LANDING UPGRADES: pill, poster fan, genre filter ---------- */
let popAll = [], pseq = 0, popGenre = "All";
const genreCache = {};
const POP_GENRES = ["All","Action","Sci-Fi","Thriller","Comedy","Drama","Animation"];

function updatePill(){
  $("#pilltxt").textContent = live()
    ? `${MOVIES.length} curated classics + live TMDB catalog · Streaming in ${REGION_NAMES[CONFIG.region]}`
    : `${MOVIES.length} curated classics`;
}
updatePill();

/* Three angled posters from this week's trending list */
function renderFan(list){
  const f = list.filter(m=>m.poster_path).slice(0,3); if (f.length < 3) return;
  $("#fan").innerHTML = f.map((m,i)=>`<button class="fc c${i+1}" data-id="${m.id}" aria-label="${esc(m.title)}, rated ${m.vote_average.toFixed(1)}"><img src="${IMG+m.poster_path}" alt="" loading="lazy"><span class="badge">★ ${m.vote_average.toFixed(1)}</span></button>`).join("");
  $("#fan").hidden = false;
}
$("#fan").onclick = e => { const b = e.target.closest(".fc"); if (b) openModal(b.dataset.id); };

/* Genre pills filter the popular row */
$("#pills").innerHTML = POP_GENRES.map(g=>`<button class="gp" data-g="${g}" aria-pressed="${g===popGenre}">${g}</button>`).join("");
$("#pills").onclick = e => {
  const b = e.target.closest(".gp"); if (!b || b.dataset.g===popGenre) return;
  popGenre = b.dataset.g;
  document.querySelectorAll(".gp").forEach(x=>x.setAttribute("aria-pressed", x===b));
  loadPopular();
};
/* Show a random 20 from a bigger pool, so the row looks different on every visit */
function sampleRow(pool){
  popList = shuffle(pool).slice(0,20);
  renderRow(popList); loadWhere(popList);
  $("#scroller").scrollLeft = 0;
}
$("#popshuf").onclick = () => {
  if (!live()) return loadPopular();
  const pool = popGenre==="All" && popLang==="any" ? popAll : genreCache[popGenre+"|"+popLang];
  if (pool && pool.length) sampleRow(pool);
};
async function loadPopular(){
  const g = popGenre, L = popLang, seq = ++pseq, sc = $("#scroller");
  sc.scrollLeft = 0;
  if (!live()){
    const list = shuffle(MOVIES.filter(m=>(g==="All"||m.g.includes(g)) && (L==="any"||(LANG_OF[m.t]||"en")===L)).sort((a,b)=>b.r-a.r).slice(0,22)).slice(0,14);
    sc.innerHTML = list.length ? list.map(m=>cardHTML(m,`data-i="${MOVIES.indexOf(m)}"`)).join("") : '<p class="empty">No built-in films for this combination. Connect TMDB for more.</p>';
    renderSelectsTable(list, true);
    return;
  }
  if (g==="All" && L==="any"){ if (popAll.length) sampleRow(popAll); return; }
  sc.innerHTML = SKEL_CARDS;
  const key = g+"|"+L;
  try{
    if (!genreCache[key]){
      const base = {sort_by:"popularity.desc","vote_count.gte":L==="any"||L==="en"?300:30,include_adult:false};
      if (g!=="All") base.with_genres = GID[g];
      if (L!=="any") base.with_original_language = L;
      genreCache[key] = (await Promise.all([1,2,3].map(pg=>tmdb("/discover/movie",{...base,page:pg})))).flatMap(r=>r.results);
    }
    if (seq !== pseq) return;                             // user already changed the filter
    if (!genreCache[key].length){ sc.innerHTML = '<p class="empty">No films found for this combination. Try another.</p>'; return; }
    sampleRow(genreCache[key]);
  }catch(e){ if (seq === pseq) sc.innerHTML = '<p class="empty">Couldn’t load these films. Try another filter.</p>'; }
}

/* ---------- PICKED FOR YOU (based on your diary) ---------- */
/* How it works: films you rated 4+ are "seeds". TMDB's recommendations for each seed are combined:
   a film recommended by several seeds, or high on one seed's list, scores higher. Genres you rate
   highly add a small boost, genres you rate low subtract. Films already in your diary or watchlist are skipped. */
const recCache = {};
let fyTimer, fyCache = {sig:"", res:null};

async function ensureGI(logs){                    // older diary entries may not have genre ids saved yet
  const need = logs.filter(l=>l.id && !l.gi).slice(0,12);
  await Promise.all(need.map(async l=>{ try{ l.gi = (await tmdb("/movie/"+l.id)).genres.map(g=>g.id); }catch(e){} }));
  if (need.length) save();
}
async function forYou(){
  if (!live()) return {why:"nolive",list:[],seeds:[]};
  const rated = DB.logs.filter(x=>x.id && x.rating);
  const seen = new Set(), seeds = [];
  [...rated].filter(x=>x.rating>=4).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts).forEach(x=>{
    if (!seen.has(x.id) && seeds.length<8){ seen.add(x.id); seeds.push(x); }
  });
  if (!seeds.length) return {why:rated.length?"norate":"nolog",list:[],seeds:[]};
  const sig = seeds.map(s=>s.id+":"+s.rating).join(",")+"|"+DB.logs.length+"|"+DB.watchlist.length;
  if (fyCache.sig === sig) return fyCache.res;
  await ensureGI(rated);
  const aff = {};
  rated.forEach(l=>(l.gi||[]).forEach(g=>{ aff[g] = (aff[g]||0) + (l.rating-3); }));
  const known = new Set([...DB.logs.map(l=>String(l.id)), ...DB.watchlist.map(w=>String(w.id))]);
  await Promise.all(seeds.filter(s=>!recCache[s.id]).map(async s=>{
    try{ recCache[s.id] = (await tmdb("/movie/"+s.id,{append_to_response:"recommendations"})).recommendations.results || []; }catch(e){}
  }));
  const pool = new Map();
  seeds.forEach(s=>(recCache[s.id]||[]).forEach((c,rank)=>{
    if (!c.poster_path || known.has(String(c.id))) return;
    const w = (s.rating-3)/(1+rank/6);
    const e = pool.get(c.id) || {c, rec:0, best:0, why:s};
    e.rec += w; if (w > e.best){ e.best = w; e.why = s; }
    pool.set(c.id, e);
  }));
  const list = [...pool.values()].map(e=>{
    const g = (e.c.genre_ids||[]).reduce((a,id)=>a+(aff[id]||0),0)/Math.max(1,rated.length);
    return {...e, score:e.rec*2 + g*0.6 + (e.c.vote_average-6)*0.3};
  }).sort((a,b)=>b.score-a.score).slice(0,12)
    .map(e=>({c:e.c, reason:`Because you rated ${e.why.t} ${"★".repeat(e.why.rating)}`}));
  const res = {why:list.length?"ok":"empty", list, seeds};
  fyCache = {sig, res};
  return res;
}

/* Home page row */
async function loadForYou(){
  const r = await forYou(), sec = $("#foryou");
  if (r.why !== "ok"){ sec.hidden = true; return; }
  $("#fysub").textContent = "Based on films you rated 4★ or higher: " + r.seeds.slice(0,3).map(s=>s.t).join(", ") + (r.seeds.length>3 ? " and more" : "");
  $("#fyrow").innerHTML = r.list.map(({c,reason})=>`<div class="cw2">${cardHTML(c,`data-id="${c.id}"`)}<p class="fyr">${esc(reason)}</p></div>`).join("");
  sec.hidden = false;
  loadWhere(r.list.map(x=>x.c));
}
$("#fyrow").onclick = e => { const c = e.target.closest(".card"); if (c) openModal(c.dataset.id); };

/* My films → "For you" tab */
async function renderFY(L){
  L.innerHTML = '<p class="empty">Finding films you might like…</p>';
  const r = await forYou();
  if (libTab !== "fy") return;
  const msg = {nolive:"Personal picks need the live movie catalog, which isn’t available right now.",
               nolog:"Log a few films you’ve watched and rate them. Your picks will appear here.",
               norate:"Rate a few films 4★ or higher in your diary to unlock picks.",
               empty:"No new picks yet. Log and rate a few more films."};
  if (r.why !== "ok"){ L.innerHTML = `<p class="empty">${msg[r.why]}</p>`; return; }
  L.innerHTML = `<p class="hint" style="margin-top:0">Based on films you rated 4★ or higher. Everything is worked out in your browser.</p><div class="pgrid">${r.list.map(({c,reason})=>{
    const m = mini(c);
    return `<div class="cw"><button class="card" data-k="${esc(m.k)}"><div class="p">${thumb(m)}</div><b>${esc(m.t)}</b></button><p class="fyr">${esc(reason)}</p></div>`;
  }).join("")}</div>`;
}
$("#tabFY").onclick = () => { libTab = "fy"; renderLib(); };

/* ---------- CAST, CREW & FILMOGRAPHY ---------- */
const P185 = "https://image.tmdb.org/t/p/w185";
const BACKBTN = '<button class="mback" data-back type="button">← Back</button>';
const SKEL_PERSON = '<div class="person pskel" role="status" aria-label="Loading"><div class="pphoto sk"></div><div><div class="sk skl h30 w60"></div><div class="sk skl w40"></div><div class="sk skl"></div><div class="sk skl w80"></div></div></div>';
let mstack = [], personState = null;     // mstack remembers earlier popup screens so Back works

function peopleCard(p, sub){
  return `<button class="pc" data-pid="${p.id}"><div class="ph2">${p.photo?`<img src="${p.photo}" alt="" loading="lazy">`:`<span class="i2">${esc(p.name[0])}</span>`}</div><b>${esc(p.name)}</b><small>${esc(sub||"")}</small></button>`;
}
function castHTML(mv){
  const P = mv.people;
  return `<h4 class="ch">Key crew</h4><div class="cgrid">${P.crew.map(p=>peopleCard(p,p.jobs)).join("")||'<p class="empty">No crew listed.</p>'}</div>`
       + `<h4 class="ch">Cast</h4><div class="cgrid">${P.cast.map(p=>peopleCard(p,p.char)).join("")||'<p class="empty">No cast listed.</p>'}</div>`;
}
/* Build the people lists for a movie from TMDB's credits */
const KEYJOBS = ["Director","Screenplay","Writer","Story","Novel","Producer","Executive Producer","Original Music Composer","Director of Photography","Editor"];
function buildPeople(credits){
  const cast = (credits.cast||[]).slice(0,18).map(c=>({id:c.id,name:c.name,char:c.character,photo:c.profile_path?P185+c.profile_path:null}));
  const by = new Map();
  (credits.crew||[]).filter(c=>KEYJOBS.includes(c.job)).forEach(c=>{
    const e = by.get(c.id) || {id:c.id,name:c.name,photo:c.profile_path?P185+c.profile_path:null,jobs:[]};
    if (!e.jobs.includes(c.job)) e.jobs.push(c.job);
    by.set(c.id, e);
  });
  const rank = e => Math.min(...e.jobs.map(j=>KEYJOBS.indexOf(j)));
  const crew = [...by.values()].sort((a,b)=>rank(a)-rank(b)).slice(0,12).map(e=>({...e,jobs:e.jobs.join(", ")}));
  const dirs = (credits.crew||[]).filter(c=>c.job==="Director").map(c=>({id:c.id,name:c.name}));
  return {people:{cast,crew}, dirs, top:cast.slice(0,4).map(c=>({id:c.id,name:c.name}))};
}

/* Person screen */
async function openPerson(id){
  const tok = ++modalTok;
  mstack.push($("#mbody").innerHTML);
  $("#mbody").innerHTML = BACKBTN + SKEL_PERSON; $(".panel").scrollTop = 0;
  try{
    const d = await tmdb("/person/"+id,{append_to_response:"movie_credits"});
    if (tok !== modalTok) return;
    personState = {films:buildFilms(d), dept:"All", sort:"new", shown:48, bio:String(d.biography||"").replace(/\s+/g," ").trim()};
    $("#mbody").innerHTML = BACKBTN + personHTML(d);
    renderFilms();
  }catch(e){
    if (tok === modalTok) $("#mbody").innerHTML = BACKBTN + "<p>Couldn’t load this person. If you run your own Cloudflare Worker, update it with the latest worker.js so it allows person pages.</p>";
  }
}
function personHTML(d){
  const bits = [d.known_for_department?"Known for "+d.known_for_department:null, d.birthday?"Born "+fmtDate(d.birthday)+(d.place_of_birth?", "+d.place_of_birth:""):(d.place_of_birth||null), d.deathday?"Died "+fmtDate(d.deathday):null].filter(Boolean);
  const bio = String(d.biography||"").replace(/\s+/g," ").trim();
  return `<div class="person"><div class="pphoto">${d.profile_path?`<img src="${P185+d.profile_path}" alt="">`:""}</div>
    <div class="pinfo"><h3>${esc(d.name)}</h3><p class="meta">${esc(bits.join(" · "))}</p>
    ${bio?`<p class="bio" id="bio">${esc(clip(bio,460))}</p>${bio.length>460?'<button class="lnk" data-bio type="button">Read more</button>':""}`:""}</div>
    <div class="pfilms" id="pfilms"></div></div>`;
}
/* One entry per film, with every role the person had on it */
function buildFilms(d){
  const m = new Map(), mc = d.movie_credits || {};
  const add = (c, cat, role) => {
    let f = m.get(c.id);
    if (!f){ f = {id:c.id,t:c.title,date:c.release_date||"",pop:c.popularity||0,poster:c.poster_path?P185+c.poster_path:null,cats:new Set(),roles:[]}; m.set(c.id,f); }
    f.cats.add(cat); if (role && !f.roles.includes(role)) f.roles.push(role);
  };
  (mc.cast||[]).forEach(c=>{
    const self = /\b(self|himself|herself|themselves)\b|archive/i.test(c.character||"");
    add(c, self?"Self":"Acting", self?"Self":(c.character?"as "+c.character:"Actor"));
  });
  (mc.crew||[]).forEach(c=>add(c, {Directing:"Directing",Writing:"Writing",Production:"Producing"}[c.department]||"Other", c.job));
  return [...m.values()];
}
function renderFilms(){
  const s = personState, host = $("#pfilms"); if (!s || !host) return;
  const depts = ["All","Acting","Directing","Writing","Producing","Self","Other"].filter(x=>x==="All"||s.films.some(f=>f.cats.has(x)));
  const list = s.films.filter(f=>s.dept==="All"||f.cats.has(s.dept))
    .sort(s.sort==="pop" ? (a,b)=>b.pop-a.pop : (a,b)=>(b.date||"0000").localeCompare(a.date||"0000"));
  host.innerHTML = `<div class="pbar"><div class="pills" role="group" aria-label="Filter by role">${depts.map(x=>`<button class="gp" type="button" data-dept="${x}" aria-pressed="${x===s.dept}">${x}${x==="All"?"":` <small>${s.films.filter(f=>f.cats.has(x)).length}</small>`}</button>`).join("")}</div>
      <div class="pills" role="group" aria-label="Sort"><button class="gp" type="button" data-sort="new" aria-pressed="${s.sort==="new"}">Newest</button><button class="gp" type="button" data-sort="pop" aria-pressed="${s.sort==="pop"}">Most popular</button></div></div>
    <h4 class="ch">${list.length} film${list.length===1?"":"s"}</h4>
    <div class="cgrid">${list.slice(0,s.shown).map(f=>`<button class="pc" data-fid="${f.id}"><div class="ph2">${f.poster?`<img src="${f.poster}" alt="" loading="lazy">`:`<span class="i2">${esc((f.t||"?")[0])}</span>`}</div><b>${esc(f.t)}</b><small>${[f.date.slice(0,4),f.roles.slice(0,2).join(", ")].filter(Boolean).join(" · ")}</small></button>`).join("")}</div>
    ${list.length>s.shown?`<div class="acts"><button class="btn sm alt" type="button" data-more>Show more (${list.length-s.shown})</button></div>`:""}`;
}

/* Clicks inside the popup */
$("#mbody").addEventListener("click", e => {
  if (e.target.closest("[data-back]")){
    const h = mstack.pop();
    if (h !== undefined){ modalTok++; $("#mbody").innerHTML = h; afterModal(); $(".panel").scrollTop = 0; }
    return;
  }
  const tab = e.target.closest("[data-tab]");
  if (tab){
    document.querySelectorAll("#mbody [data-tab]").forEach(b=>b.setAttribute("aria-selected", b===tab));
    $("#tab-about").hidden = tab.dataset.tab!=="about"; $("#tab-cast").hidden = tab.dataset.tab!=="cast";
    return;
  }
  const pid = e.target.closest("[data-pid]"); if (pid){ openPerson(pid.dataset.pid); return; }
  const fid = e.target.closest("[data-fid]"); if (fid){ openModal(fid.dataset.fid); return; }
  const dp = e.target.closest("[data-dept]"); if (dp && personState){ personState.dept = dp.dataset.dept; personState.shown = 48; renderFilms(); return; }
  const so = e.target.closest("[data-sort]"); if (so && personState){ personState.sort = so.dataset.sort; renderFilms(); return; }
  if (e.target.closest("[data-more]") && personState){ personState.shown += 48; renderFilms(); return; }
  if (e.target.closest("[data-bio]") && personState){ $("#bio").textContent = personState.bio; e.target.closest("[data-bio]").remove(); }
});

/* ---------- LANGUAGE ---------- */
const LANG_NAMES = {en:"English",hi:"Hindi",ml:"Malayalam",ta:"Tamil",te:"Telugu",kn:"Kannada",ja:"Japanese",ko:"Korean",fr:"French",es:"Spanish",de:"German",it:"Italian",zh:"Chinese"};
/* Original language of the built-in films (anything not listed is English) */
const LANG_OF = {"Drishyam":"ml","Kumbalangi Nights":"ml","Premam":"ml","Bangalore Days":"ml","Drishyam 2":"ml","Lucifer":"ml","Angamaly Diaries":"ml","Maheshinte Prathikaaram":"ml","Jallikattu":"ml","Minnal Murali":"ml","Manjummel Boys":"ml","Aavesham":"ml","3 Idiots":"hi","Dangal":"hi","Zindagi Na Milegi Dobara":"hi","Andhadhun":"hi","Taare Zameen Par":"hi","Queen":"hi","Kaithi":"ta","Vikram":"ta","96":"ta","Super Deluxe":"ta","Jai Bhim":"ta","Pariyerum Perumal":"ta","Spirited Away":"ja","Your Name":"ja","My Neighbor Totoro":"ja","Parasite":"ko","Amélie":"fr"};
const langTag = mv => { const c = mv.lang || LANG_OF[mv.t]; return c && c!=="en" ? (LANG_NAMES[c] || c.toUpperCase()) : null; };
function renderFallbackResults(note){
  const lang = ans.lang && ans.lang!=="any" ? ans.lang : null;
  const pool = lang ? MOVIES.filter(m=>(LANG_OF[m.t]||"en")===lang) : MOVIES;
  renderResults(recommend(pool.length ? pool : MOVIES), false, note || (pool.length ? "" : "No built-in films in that language, so these picks come from the full list. Connect TMDB for more."));
}
let popLang = "any";
try { const v = localStorage.getItem("reelmood.lang"); if (["any","en","hi","ml","ta"].includes(v)) popLang = v; } catch(e){}
$("#langSel").value = popLang;
$("#langSel").onchange = e => {
  popLang = e.target.value;
  try { localStorage.setItem("reelmood.lang", popLang); } catch(_){}
  loadPopular();
};

/* ---------- DIARY STATS ---------- */
const GENRE_NAMES = {28:"Action",12:"Adventure",16:"Animation",35:"Comedy",80:"Crime",99:"Documentary",18:"Drama",10751:"Family",14:"Fantasy",36:"History",27:"Horror",10402:"Music",9648:"Mystery",10749:"Romance",878:"Sci-Fi",10770:"TV Movie",53:"Thriller",10752:"War",37:"Western"};
let statsYear = "all";
const monthLabel = d => d.toLocaleDateString("en-GB",{month:"short"});
async function renderStats(L){
  if (!DB.logs.length){ L.innerHTML = '<p class="empty">Log a few films in your diary to see your stats here.</p>'; return; }
  if (live()) await ensureGI(DB.logs.filter(l=>l.id));            // fetch any missing genres once
  if (libTab !== "stats") return;
  const years = [...new Set(DB.logs.map(l=>l.date.slice(0,4)))].sort().reverse();
  if (statsYear!=="all" && !years.includes(statsYear)) statsYear = "all";
  const logs = DB.logs.filter(l=>statsYear==="all" || l.date.startsWith(statsYear));
  const rated = logs.filter(l=>l.rating), avg = rated.length ? (rated.reduce((a,l)=>a+l.rating,0)/rated.length).toFixed(1) : "–";
  const reviews = logs.filter(l=>l.review).length;
  /* months to chart: the chosen year, or the last 12 months */
  const now = new Date(), months = [];
  if (statsYear==="all") for (let i=11;i>=0;i--){ const d = new Date(now.getFullYear(), now.getMonth()-i, 1); months.push({key:d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"), label:monthLabel(d)}); }
  else for (let m=1;m<=12;m++) months.push({key:statsYear+"-"+String(m).padStart(2,"0"), label:monthLabel(new Date(+statsYear,m-1,1))});
  const counts = months.map(m=>({...m, n:logs.filter(l=>l.date.startsWith(m.key)).length}));
  const maxN = Math.max(1, ...counts.map(c=>c.n));
  const perMonth = {}; logs.forEach(l=>{ const k = l.date.slice(0,7); perMonth[k] = (perMonth[k]||0)+1; });
  const busy = Object.entries(perMonth).sort((a,b)=>b[1]-a[1]||b[0].localeCompare(a[0]))[0];
  const busyTxt = busy ? new Date(busy[0]+"-01T00:00:00").toLocaleDateString("en-GB",{month:"short",year:"numeric"})+" ("+busy[1]+")" : "–";
  const hist = [5,4,3,2,1].map(n=>[n, rated.filter(l=>l.rating===n).length]), maxH = Math.max(1, ...hist.map(h=>h[1]));
  const gc = {}; logs.forEach(l=>(l.gi||[]).forEach(id=>{ const n = GENRE_NAMES[id]; if (n) gc[n] = (gc[n]||0)+1; }));
  const topG = Object.entries(gc).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,6), maxG = Math.max(1, ...topG.map(g=>g[1]));
  const seen = new Set(), best = [];
  logs.filter(l=>l.rating===5).forEach(l=>{ if (!seen.has(l.k) && best.length<8){ seen.add(l.k); REG[l.k] = l; best.push(l); } });
  const row = (label,n,max) => `<div class="brow"><span class="bl">${label}</span><span class="bt"><i style="width:${Math.round(n/max*100)}%"></i></span><span class="bn">${n}</span></div>`;
  L.innerHTML = `<div class="statbar"><label>Period <select id="statsYear"><option value="all">All time</option>${years.map(y=>`<option value="${y}"${y===statsYear?" selected":""}>${y}</option>`).join("")}</select></label></div>
    ${logs.length ? `<div class="statcards">
      <div><b>${logs.length}</b><span>film${logs.length===1?"":"s"} logged</span></div>
      <div><b>★ ${avg}</b><span>average rating</span></div>
      <div><b>${reviews}</b><span>review${reviews===1?"":"s"} written</span></div>
      <div><b>${busyTxt}</b><span>busiest month</span></div></div>
    <div class="statgrid">
      <section class="sbox"><h4>Your ratings</h4>${hist.map(([n,c])=>row("★".repeat(n),c,maxH)).join("")}</section>
      <section class="sbox"><h4>Top genres</h4>${topG.length?topG.map(([n,c])=>row(esc(n),c,maxG)).join(""):'<p class="empty">Genres appear once your films have loaded their details.</p>'}</section>
      <section class="sbox wide"><h4>Films per month${statsYear==="all"?" (last 12 months)":" in "+statsYear}</h4>
        <div class="mcols" role="img" aria-label="Films logged per month: ${counts.map(c=>c.label+" "+c.n).join(", ")}">${counts.map(c=>`<div class="mc" title="${c.label}: ${c.n}"><div class="col"><span class="mv">${c.n||""}</span><i style="height:${Math.round(c.n/maxN*100)}%"></i></div><small>${c.label}</small></div>`).join("")}</div></section>
      <section class="sbox wide"><h4>Your 5-star films</h4>${best.length?`<div class="chips">${best.map(l=>`<button class="gp" type="button" data-k="${esc(l.k)}">${esc(l.t)}${l.y?` <small>${esc(l.y)}</small>`:""}</button>`).join("")}</div>`:'<p class="empty">No 5-star films yet.</p>'}</section>
    </div>` : '<p class="empty">No films logged in this period.</p>'}`;
}
$("#libbody").addEventListener("change", e => { if (e.target.id==="statsYear"){ statsYear = e.target.value; renderLib(); } });
$("#tabStats").onclick = () => { libTab = "stats"; renderLib(); };

initHome();

/* ---------- CURSOR MAGIC TRAIL (Figma Riff inspired) ---------- */
(function initCursorMagic(){
  if (typeof window==="undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
  const TILES = [
    {ch:"&", bg:"#F2F2F0", fg:"#111111"},
    {ch:"@", bg:"#22C55E", fg:"#FFFFFF"},
    {ch:"+", bg:"#FFA620", fg:"#111111"},
    {ch:"#", bg:"#2563EB", fg:"#FFFFFF"},
    {ch:"*", bg:"#1C1C1E", fg:"#FFFFFF"},
    {ch:"/", bg:"#8AB4F8", fg:"#111111"},
    {ch:"?", bg:"#C4B5FD", fg:"#111111"},
    {ch:"!", bg:"#FDA4AF", fg:"#111111"},
    {ch:"*", bg:"#FF4500", fg:"#FFFFFF"},
    {ch:"%", bg:"#FF7A00", fg:"#FFFFFF"}
  ];
  const layer = document.createElement("div");
  layer.className = "cursor-trail-layer";
  layer.setAttribute("aria-hidden","true");
  document.body.appendChild(layer);

  let lx = -999, ly = -999, idx = 0;
  window.addEventListener("pointermove", e => {
    if (e.pointerType==="touch") return;
    const dx = e.clientX - lx, dy = e.clientY - ly;
    if (dx*dx + dy*dy < 1296) return;
    lx = e.clientX; ly = e.clientY;

    const t = TILES[idx++ % TILES.length];
    const tile = document.createElement("span");
    tile.className = "cursor-tile";
    tile.textContent = t.ch;
    tile.style.background = t.bg;
    tile.style.color = t.fg;
    tile.style.left = `${e.clientX + (Math.random()*12 - 6)}px`;
    tile.style.top = `${e.clientY + (Math.random()*12 - 6)}px`;
    tile.style.setProperty("--r", `${(Math.random()*24 - 12).toFixed(1)}deg`);
    layer.appendChild(tile);
    if (layer.childElementCount > 14) layer.firstElementChild.remove();
    tile.addEventListener("animationend", () => tile.remove(), {once:true});
    setTimeout(() => { if (tile.isConnected) tile.remove(); }, 900);
  }, {passive:true});
})();
