# Reelmood

**Movies for how you feel.** Answer four quick questions about your mood and Reelmood suggests films that fit, shows where to watch them in your country, and lets you keep a Letterboxd-style watchlist and diary.

<!-- Add a screenshot after you deploy:  ![Reelmood home page](docs/screenshot.png) -->

**Live demo:** _add your link here_  ·  **Built by:** Arjun Satheesh

## Features

- **Mood quiz:** mood, genre, language, time available and tone, each answered with a single tap, scored against live TMDB data.
- **Language filter:** English, Hindi, Malayalam or Tamil, in the quiz and on the popular row (your choice is remembered).
- **Where to watch:** streaming, rental and purchase options with logos, switchable between UAE, India, US and UK.
- **Landing page:** trending hero with a poster fan, a popular-movies row with genre filters and a shuffle button, and review snippets from TMDB users.
- **Search:** debounced live search with keyboard navigation (arrow keys, Enter, Esc) and a clear button.
- **Movie details:** embedded trailer (loads only when clicked), director, cast, age rating, reviews and "More like this".
- **Watchlist, reviews and diary:** rate and review films, log them by date, undo any change from a toast. Stored in the browser with `localStorage`.
- **Cast, crew and filmography:** a Cast & crew tab in every movie popup. Click any actor, director or writer to see their biography and full filmography with posters, filterable by role (acting, directing, writing...) and sortable by newest or most popular. A Back button retraces your steps.
- **Personalised picks:** a "Picked for you" row built from the films you rate 4+ in your diary, using TMDB recommendations plus your genre tastes, skipping films you have already logged or saved. Worked out in the browser.
- **Diary stats:** average rating, ratings chart, top genres, films per month and your 5-star films, for all time or any single year.
- **Backup:** export and import your diary and watchlist as a JSON file.
- **Share picks:** native share sheet on phones, clipboard copy on desktop.
- **Works offline-safe:** if TMDB can't be reached, the app falls back to a built-in list of 54 films.
- **Accessible and responsive:** keyboard support, ARIA roles, reduced-motion support, mobile bottom bar, skeleton loaders.

## How the matching works

Each film gets a score from your answers (`score()` in `app.js`):

| Signal | Points |
| --- | --- |
| Film suits your mood (mapped from its genres) | +3 |
| Each genre you picked that the film has | +2 |
| Tone matches (light / mixed / intense) | +2 (or +1 if one step off) |
| Longer than your time limit | -4 |

The top six scores are shown, ties broken by rating. The percentage is the score divided by the best possible score for your answers. Language is a hard filter applied in the TMDB query, not a score.

These rules live in `matching.js` as pure functions and are covered by unit tests.

## Tech

Vanilla HTML, CSS and JavaScript (no framework, no build step) · [TMDB API](https://www.themoviedb.org/documentation/api) · Cloudflare Workers (API proxy) · `localStorage` · GitHub Pages.

## Project structure

```
index.html        page markup
style.css         all styles
matching.js       scoring rules (pure functions, unit-tested)
app.js            the app (quiz, TMDB calls, search, watchlist, diary, stats)
tests/            unit tests for matching.js
package.json      defines `npm test`
config.js         public settings (proxy URL, default region)
config.local.js   your private TMDB key for local testing (git-ignored)
worker/           Cloudflare Worker that hides the TMDB key
```

## Run it locally

1. Get a free API key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).
2. Put it in `config.local.js`:
   ```js
   window.REELMOOD_CONFIG = Object.assign(window.REELMOOD_CONFIG || {}, { apiKey: "YOUR_KEY" });
   ```
3. Start a local server and open <http://localhost:8000>:
   ```bash
   python3 -m http.server 8000
   ```

Without a key the app still runs on the built-in list.

## Run the tests

Needs Node 18 or newer. No packages to install.

```bash
npm test
```

## Deploy safely (hide the API key)

A key in a public website's code can be copied by anyone, so the live site calls a small Cloudflare Worker that adds the key on the server.

1. Install Wrangler and sign in: `npm install -g wrangler` then `wrangler login`.
2. Open `worker/wrangler.toml` and replace `YOUR-USERNAME` in `ALLOWED_ORIGINS` with your GitHub username.
3. From the `worker` folder: `wrangler secret put TMDB_KEY` (paste your key), then `wrangler deploy`.
4. Copy the Worker URL it prints into `config.js` as `proxy`.
5. Push the project to GitHub (`config.local.js` is ignored) and turn on **Settings → Pages → Deploy from branch → main**.

The Worker only allows read-only movie endpoints and only answers requests from the origins you list. Responses are cached for 10 minutes at Cloudflare's edge.

## Credits

Movie data, posters and reviews from [TMDB](https://www.themoviedb.org). Streaming availability from JustWatch via TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Ideas for next

Group mode (find films that suit everyone), custom lists, an installable PWA, and cloud sync for the diary.
