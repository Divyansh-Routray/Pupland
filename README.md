# Pupland, a fan fair for Profoundpup

A small 3D carnival built in code with three.js. Serve the folder from any static host (Netlify, Vercel, GitHub Pages,
Cloudflare Pages), or run `python3 -m http.server` in it and open the address it prints. Nothing is loaded from other sites.

## How the page works
- It opens on an isometric view of the whole fair. Scrolling cranes the camera down to the arcade and walks round the
  plaza: Arcade, Balloon stand, Shooting range, Candy floss, Kingyo scooping, Scoreboard, Fan cinema, The big top.
- It rests at every stall. If you stop between two, it settles on the nearer one, or carries on if you had clearly set off.
- The minimap bottom right shows where you are. Click a stall to walk there; entering one stamps it. The balloon tied to
  the map, the logo and the Home key float you back up to the opening view.
- The sky follows a clock (`FAIR_UTC_OFFSET` in `src/fair.js`): lights and fireworks after dark. Try `setFairHour(21)` in
  the console, `setFairHour(null)` to go back.

## Where things are
- `index.html`: the page, and `CONFIG` with clips, quotes, stats, videos and Wrapped numbers.
- `src/fair.js`: the fair. Stalls are in `STALLS` (`at` is the place on the ring), shapes in `builders`, camera stops in
  `buildKeys()`, rest length is `HOLD`. The length of the walk is `#tour{height}` in the styles.
- `src/rooms.js`: arcade, range, goldfish, scoreboard, cinema, Wrapped. `src/stands.js`: balloon pump and candy floss.
- `src/stats.js`: every number on the scoreboard.
- After editing `src/fair.js`, run `bash scripts/recompile_threejs.sh`.

## Scoreboard numbers
Edit `CONFIG.stats`. `value: null` shows a dash. Both boards, outside and inside, update the moment a number changes.

**Going live later.** Set `CONFIG.statsUrl` to an address that returns JSON such as
`{ "panic": 262, "threw": 14, "zanget": 31, "hours": 1604, "streams": 252 }`. It is checked every `statsEvery` seconds,
and if it fails the last numbers stay up. The address must allow requests from the site (CORS).
- **StreamElements:** give each line's `counter` the name of the chatbot counter. `PupStats.load()` takes the bot's counter
  message as it comes, `{ "counter": "panic", "value": 262 }`. Listening needs an account token, so do it in a small server
  function that feeds `statsUrl`. Never put the token in this page.
- **TwitchTracker:** `hours` and `streams` come from there. They are typed in by hand for now; have the same server function add them.

## Credits
three.js, Lenis and sakuga-vfx, licences alongside. Fonts: Grenze Gotisch, Barlow and Reenie Beanie (SIL Open Font License, `assets/fonts`).
