# Pupland, a fan fair for Profoundpup

A small 3D carnival built in code with three.js. It is a plain web page: put the folder on any static host, or run
`python3 -m http.server` in it and open the address it prints. It also works inside a folder, such as `/static/pupland/`.
The clip player needs a web address (localhost is fine) and does not work from a file opened off the disk.

## How the page works
- It opens on an isometric view of the whole fair. Scrolling cranes the camera down to the arcade and walks round the
  plaza: Arcade, Balloon stand, Shooting range, Candy floss, Kingyo scooping, Scoreboard, Gatsby and Tony, Fan cinema, The big top.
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

- `src/account.js`: login, the collection, and which quote or clip comes next. `src/clips.js`: the Twitch clip player.
  `src/wall.js`: message wall. `src/pets.js`: petting and treats.

## Collection and wall
- Balloons (80), candy floss (20), clips and quotes are kept in the visitor's browser, and so are wall notes, petting and treats.
- Quotes and clips are drawn from what that person does not have yet, and only repeat once a pool is finished.
- **For the server side.** The page looks for `api/me` next to itself. If nothing answers, it runs as above and hides the login button.
  The calls it would make are in `src/account.js`, `src/wall.js` and `src/pets.js`.

## Scoreboard numbers
Edit `CONFIG.stats`. `value: null` shows a dash, and `front: true` also puts a line on the board outside. The numbers are Nightbot and StreamElements
counters copied from chat (`!panic`, `!bork` and so on), so they stand still until someone updates them or sets `statsUrl`. `CONFIG.rivals` is the `!lords` list. Both boards, outside and inside, update the moment a number changes.

**Going live later.** Set `CONFIG.statsUrl` to an address that returns JSON such as
`{ "panic": 262, "threw": 14, "zanget": 31, "hours": 1604, "streams": 252 }`. It is checked every `statsEvery` seconds,
and if it fails the last numbers stay up. The address must allow requests from the site (CORS).
- **StreamElements:** give each line's `counter` the name of the chatbot counter. `PupStats.load()` takes the bot's counter
  message as it comes, `{ "counter": "panic", "value": 262 }`. Listening needs an account token, so do it in a small server
  function that feeds `statsUrl`. Never put the token in this page.
- **TwitchTracker:** `hours` and `streams` come from there. They are typed in by hand for now; have the same server function add them.

## Credits
three.js, Lenis and sakuga-vfx, licences alongside. Fonts: Grenze Gotisch, Barlow and Reenie Beanie (SIL Open Font License, `assets/fonts`).
