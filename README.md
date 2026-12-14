# Pupland, a fan fair for Profoundpup

Open `index.html` in a browser, or upload that one file to any static host (Netlify, Vercel,
GitHub Pages, Cloudflare Pages). Everything is inside it: the 3D fair, the games, the effects.
The only outside requests are Google Fonts (Bricolage Grotesque, JetBrains Mono, Press Start 2P).

## How the page works
- The first visit asks for a name. It is kept in this browser's IndexedDB together with every
  stall's scores and events, and shows in the header, the stall cards and each room. Click the
  name chip in the header (or in a room's top bar) to review each stall's score, or to switch
  player. The Scoreboard stall lists the saved scores too. `src/player.js` owns all of that.
- The fair is a small 3D scene built in code with three.js. There is no picture of a carnival
  any more: tents, stalls, carts, bulbs, the ferris wheel and every sign are made in `src/fair.js`.
- Scrolling moves one camera through the scene (the Motion Lab pattern: one tall section, a
  sticky stage, one animation loop). Lenis smooths the wheel and is ticked from that same loop.
  When you stop scrolling between two stalls, the camera glides on to the next stall in the
  direction you were going, so every flick ends on a stall. Phones keep their own touch scrolling. The first screen is
  the fair seen from straight above. Scrolling cranes the camera down to the arcade, then walks
  round the plaza: Arcade, Shooting range, Kingyo scooping, Scoreboard, Fan cinema, The big top.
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
- Kingyo scooping: three poi a day (saved in the browser), three misses tear the paper; the fish colour
  decides the quote tier. The quote card has a copy button.
- Scoreboard: the panic counter rolls up like an odometer; the practice panic button only counts on
  your own screen.
- Fan cinema: a big screen and a reel to pick from; the screen links to the video.
- Pup Wrapped: a ticket opens the story; tap through, tear open the card pack, screenshot the poster.
- Sound: small effects made in the browser, no audio files. The speaker button in each room mutes
  them, and the choice is remembered.

## Where to edit
- Your data (clips, quotes, stats, videos, Wrapped numbers, `submitUrl` for the cinema's Submit button):
  search `const CONFIG=` in `index.html`.
  The scoreboard sign on the tent reads the panic number from there too.
- The fair itself: `src/fair.js` (readable source). Stall names and lines are in `STALLS`, stall
  shapes in `builders`, camera stops in `buildKeys()`, how long each stop rests is `HOLD`.
  How long the whole walk takes is `#tour { height: 820vh }` in the page styles.
- After editing `src/fair.js`, rebuild the bundled copy inside `index.html`:
  `npm i three lenis esbuild` (in the folder above `src`), then `npx esbuild src/fair.js --bundle --format=iife --minify`,
  and paste the output over the script
  that starts with `/* the fair: three.js + src/fair.js, bundled */`.

- The rooms: `src/rooms.js` is the readable copy of the room code that sits right after CONFIG in
  `index.html`. If you change one, paste it over the other.

## Credits
three.js (MIT). Lenis by darkroom.engineering (MIT). sakuga-vfx by finktheartist (MIT). Design pass follows unslop by Damir
Sokolovsky (@heydamir, CC BY 4.0). Scroll architecture from Motion Lab.
