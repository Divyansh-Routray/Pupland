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
- The sky follows a clock (`FAIR_UTC_OFFSET` in `src/fair/world.js`): lamps come on after dark. Try `setFairHour(21)` in
  the console, `setFairHour(null)` to go back.

## Where things are
The page loads four files: `index.html`, `build/style.css`, `build/app.js` and `build/fair.js`. **`build/` is made from `src/` and `styles/`,
so never edit it by hand, and always commit and upload it together with the page.** After any change run `npm run build`
(or `bash scripts/build.sh`; it installs what it needs the first time).

- `src/data.js`: `CONFIG`, with the clips, quotes, stats, videos and Wrapped numbers.
- `tools/wrapped-maker.html`: once a year, open it (from the running site or the repo folder), drop in TwitchTracker's streams and games pages saved from your browser, and paste what it gives you into `wrapped` in `src/data.js`. It ignores viewers and followers.
- `src/fair.js`: camera stops, scrolling, minimap, going in and out of stalls. `src/fair/core.js`: colours, materials and shapes.
  `src/fair/stalls.js`: every stall and its lanterns. `src/fair/world.js`: ground, trees, wheel, sky, stray pets. `src/fair/pets.js`: Gatsby and Tony.
- `src/app.js`: starts everything that is not 3D.
- `src/rooms.js`: arcade, range, goldfish, scoreboard, cinema, Wrapped. `src/stands.js`: balloon pump and candy floss.
- `src/stats.js`: every number on the scoreboard.
- `src/account.js`: login, the collection, and which quote or clip comes next. `src/clips.js`: the Twitch clip player.
  `src/wall.js`: the yard message wall. `src/wall-page.js`: the shared message wall page. `src/pets.js`: petting and treats.

## Message wall page
The wall button in Gatsby and Tony's yard opens `messages.html`, the full message wall page: a shared board of
formatted notes with gif/png/jpg/webp/webm/mp4 attachments. It talks to the small server in `server/index.js`,
started with `npm start` (port `3000` by default; `PORT` changes it). `npm run dev` (`scripts/dev.sh`) runs the
whole local environment instead: it starts MongoDB in a podman container (docker or a local `mongod` also work),
waits for it, and runs the server against it; stopping the script removes the container (data stays in the
`pupland-mongo-data` volume). Messages are kept in MongoDB when
`MONGODB_URI` is set, and in memory otherwise; `MONGODB_DB` overrides the database name. Set `WALL_PASSWORD`
to seal the board behind one password (posting stays open). `npm run dev` defaults it to `pupland-dev` when it
is unset (printed at startup) so the lock is visible locally; `WALL_PASSWORD=''` leaves the board open. The
page's script is `src/wall-page.js`, and its styles live in `styles/style.css`.

## Collection and wall
- Balloons (80), candy floss (20), clips and quotes are kept in the visitor's browser, and so are wall notes, petting and treats.
- Quotes and clips are drawn from what that person does not have yet, and only repeat once a pool is finished.
- **For the server side.** The page looks for `api/me` next to itself. If nothing answers, it runs as above and hides the login button.
  The calls it would make are in `src/account.js`, `src/wall.js` and `src/pets.js`.

## Scoreboard numbers
Edit `CONFIG.stats` in `src/data.js`, then build. `value: null` shows a dash, and `front: true` also puts a line on the board outside. The numbers are Nightbot and StreamElements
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
