# Pupland, a fan fair for Profoundpup

Open `index.html` in a browser, or upload that one file to any static host (Netlify, Vercel,
GitHub Pages, Cloudflare Pages). Everything is inside it: the 3D fair, the games, the effects.
The only outside requests are Google Fonts (Bricolage Grotesque, JetBrains Mono, Press Start 2P).
The Message wall is the exception: it needs the small Node server in `server/` and a MongoDB
connection so messages and media can be shared. See [Running the message wall](#running-the-message-wall).

## How the page works
- The fair is a small 3D scene built in code with three.js. There is no picture of a carnival
  any more: tents, stalls, carts, bulbs, the ferris wheel and every sign are made in `src/fair.js`.
- Scrolling moves one camera through the scene (the Motion Lab pattern: one tall section, a
  sticky stage, one animation loop). Lenis smooths the wheel and is ticked from that same loop.
  When you stop scrolling between two stalls, the camera glides on to the next stall in the
  direction you were going, so every flick ends on a stall. Phones keep their own touch scrolling. The first screen is
  the fair seen from straight above. Scrolling cranes the camera down to the arcade, then walks
  round the plaza: Arcade, Shooting range, Kingyo scooping, Scoreboard, Message wall, The big top.
- Each stop rests for a moment and shows a card with an Enter button. You can also click the
  stall itself, or keep scrolling to the next one.
- The minimap in the corner is a tiny drawing of the fair. From above you are a balloon; on the
  ground you are a pup with a cone showing where you are looking. Hover a stall and a small
  cotton cloud (drawn the same way as the sakuga clouds) puffs in to the left with its name, then
  puffs away when the cursor leaves. The map itself never moves. Click a stall to walk there.
  Entering a stall stamps it with a gold star (the count sits on the map's top-left rim and is
  kept in this browser); stamp all six for a little celebration.
- Back to the top is a balloon ride. Once you are down in the fair, a balloon is tied to the
  minimap. Click it (or the Pupland logo, the button at the end of the page, or the Home key) and
  it lets go: you crouch, get tugged up past the stalls, look up at the sky as cotton puffs and wind
  streaks slip by, swing round to look down on the whole fair, and bob gently into the top view.
  It does not rewind past every stall. With reduced motion on it simply jumps to the top.
- Entering a stall: the camera takes a small step back, then rushes at the doorway while the lens
  widens and confetti blows out of the stall, and the room opens as a circle from the door.
  Back to the fair (or Esc) closes the circle onto the door and walks you back out to the same spot.
- Details: pups wander the plaza and sit by the carts, plush pups sit on the range counter, flowers
  line the grass, balloons float off the carts, every solid has a soft outline, and the top view has
  a gentle tilt-shift so the fair looks like a toy model.

## Inside the stalls
Every room uses the same booth: the game or page is the big piece on the right, the left side has
the title, three numbered steps and a prize shelf that fills as you win. All games end in the same
prize card, with tiers named Common, Rare, Super rare and Legendary.
- Arcade: aim the claw by dragging across the glass, with the arrow buttons or ← →; drop with the big
  button or Space. Miss and it says so; catch a plush and tap it open for your clip.
- Shooting range: 10 shots, golden ducks count twice; 4 hits for Rare, 6 for Super rare, 8 for Legendary.
- Kingyo scooping: unlimited poi for now, three misses tear the paper; the fish colour
  decides the quote tier. The quote card has a copy button.
- Scoreboard: the panic counter rolls up like an odometer; the practice panic button only counts on
  your own screen.
- Message wall: a full page at `messages.html` (the fair stall opens it). Write a note with the
  little formatting bar (bold, italic, underline, colour, font, size, alignment), attach
  gif/png/jpg/webp/webm/mp4 files, and pin it up. Set `WALL_PASSWORD` to seal the shared board
  behind one password; posting stays open. Messages fill top to bottom, then columns go right to
  left.
- Pup Wrapped: a ticket opens the story; tap through, tear open the card pack, screenshot the poster.
- Sound: small effects made in the browser, no audio files. The speaker button in each room mutes
  them, and the choice is remembered.

## Where to edit
- Your data (clips, quotes, stats, Wrapped numbers and `messagesApi`):
  search `const CONFIG=` in `index.html`.
  The scoreboard sign on the tent reads the panic number from there too.
- The Message wall page: `messages.html`, `src/wall.js`, the shared styles in `styles/style.css`,
  and the API in `server/index.js`.
- The fair itself: `src/fair.js` (readable source). Stall names and lines are in `STALLS`, stall
  shapes in `builders`, camera stops in `buildKeys()`, how long each stop rests is `HOLD`.
  How long the whole walk takes is `#tour { height: 820vh }` in the page styles.
- After editing `src/fair.js`, rebuild the bundled copy inside `index.html`:
  `npm i three lenis esbuild` (in the folder above `src`), then `npx esbuild src/fair.js --bundle --format=iife --minify`,
  and paste the output over the script
  that starts with `/* the fair: three.js + src/fair.js, bundled */`.

- The rooms: `src/rooms.js` is the readable copy of the room code that sits right after CONFIG in
  `index.html`. If you change one, paste it over the other.

## Running the message wall
The wall needs the included Node server. Media is stored in MongoDB too, so no extra file host is
needed.

```sh
npm install
# Run a mongo container or have it point to another mongo endpoint. 27017 is default mongo port
podman run --name pup-dev -p 27017:27017 -d mongo:9.0
# PORT means run the node server on port 3000. Mongo is on 27017. 
PORT=3000 MONGODB_URI='mongodb://127.0.0.1:27017/pupbase' WALL_PASSWORD='insert_pass_here' npm start
```

- `MONGODB_URI` is your MongoDB connection string (Atlas or your own server), including the
  database name you want, for example `mongodb://127.0.0.1:27017/pupbase`.
- `MONGODB_DB` can override that database name; `PORT` defaults to `3000`.
- `WALL_PASSWORD` is optional. When set, the whole wall stays sealed until someone enters it.
- Without `MONGODB_URI` the server still runs for a demo, but messages stay in memory and vanish
  when it stops.
- The server serves the whole fair at `http://localhost:3000`, so open that instead of the
  `index.html` file when you want the Message wall to work.
- Messages go in the `messages` collection and media in `media`. Rich text is stored as a small
  structured document, never raw HTML. Uploaded files are limited to 10 MB each, 6 files and 24 MB
  per message.

## Credits
three.js (MIT). Lenis by darkroom.engineering (MIT). sakuga-vfx by finktheartist (MIT). Design pass follows unslop by Damir
Sokolovsky (@heydamir, CC BY 4.0). Scroll architecture from Motion Lab.
