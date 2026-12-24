// ── Pup Pack: every card you can pull. Add, remove or reword them here; nothing else needs to change.
// The pack is just for fun: three cards come out each time and nothing is saved. ──
// n: name   k: the small line under it   r: rarity (N common, R rare, SR super rare, SSR legendary)
// art: a picture   or   big + unit: a huge number   or   title: big lettering   or   scene: a small drawing from SCENES
// t: the text on the card   s: two scores out of 10, just for fun
const C = window.CONFIG, W = C.wrapped, L = C.looks, num = (n) => n.toLocaleString('en');
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const look = (i, r, t, s) => L[i] && { n: L[i].name, k: 'Look', r, art: L[i].src, face: 1, t, s };
export const CARDS = [
  look(0, 'SSR', 'The one that started it all. Every other card in the pack wants to be this one.', { Icon: 10, Chaos: 7 }),
  look(1, 'SR', 'Plus ten to thinking. Still no idea where the objective is.', { Brains: 9, Aim: 3 }),
  look(2, 'SR', 'Only comes out after dark. Afraid of nothing except jump scares.', { Spooky: 8, Brave: 2 }),
  look(3, 'SSR', 'Wrapped up warm and on the nice list. Mostly.', { Festive: 10, Naughty: 6 }),
  look(4, 'R', 'Small file size, enormous personality.', { Tiny: 10, Loud: 9 }),
  look(5, 'R', 'Those eyes have never lost an argument.', { Cute: 10, Mercy: 1 }),
  { n: 'Gatsby', k: 'Good boy', r: 'SR', art: 'assets/cards/gatsby.webp', t: 'Borks at everything. Has been right about none of it.', s: { Bork: 10, Stealth: 1 } },
  { n: 'Tony', k: 'Boss cat', r: 'SR', art: 'assets/cards/tony.webp', t: 'Allows the stream to happen. For now.', s: { Attitude: 10, Rent: 0 } },
  // the year's top three clips, the same ones as in Wrapped
  { n: 'Absolutely tossed', k: 'Top clip no. 1', r: 'SR', scene: 'toss', t: 'The number one clip of the year. XD XD.', s: { Airtime: 10, Landing: 0 } },
  { n: 'The boy who cried wolf', k: 'Top clip no. 2', r: 'R', scene: 'wolf', t: 'Nobody believed it. Chat clipped it anyway.', s: { Howl: 10, Trust: 0 } },
  { n: 'Zanget, off the map', k: 'Top clip no. 3', r: 'R', scene: 'cliff', t: 'Pup threw Zanget off the map. No regrets.', s: { Throw: 10, Sorry: 0 } },
  { n: 'Panic button', k: 'Chat power', r: 'SR', scene: 'siren', t: `Chat has pressed it ${num(W.panic)} times. Do not press it. You pressed it.`, s: { Calm: 0, Chat: 10 } },
  { n: 'Hours live', k: 'Wrapped stat', r: 'R', big: num(W.hours), unit: 'hours', t: `That is ${Math.round(W.hours / 24)} whole days of Pup.`, s: { Stamina: 10, Sunlight: 1 } },
  { n: 'Go live', k: 'Wrapped stat', r: 'N', big: num(W.streams), unit: 'streams', t: 'Press the button. Say hi. Panic. Repeat.', s: { Effort: 9, Stop: 1 } },
  { n: 'The marathon', k: 'Wrapped stat', r: 'SSR', big: W.longest, unit: 'one stream', t: 'The longest stream of the year. Beds are for other people.', s: { Legend: 10, Sleep: 0 } },
  { n: `${W.day} regular`, k: 'Wrapped stat', r: 'N', title: W.day, t: `If it is a ${W.day}, check the channel.`, s: { Habit: 9, Chores: 1 } },
  W.months && { n: 'Busiest month', k: 'Wrapped stat', r: 'N', title: MON[W.months.indexOf(Math.max(...W.months))], t: `${Math.round(Math.max(...W.months))} hours live in a single month.`, s: { Grind: 10, Rest: 1 } },
  ...W.top.map(([g, h], i) => ({ n: g, k: `Top game no. ${i + 1}`, r: i ? 'N' : 'R', title: g, t: `${h} hours this year. ${['Send help.', 'It is not a problem. Pup can stop any time.', 'Worth every minute.', 'A short but serious thing.', 'Old habits.'][i] || ''}`, s: { Hours: Math.max(1, Math.round(h / W.top[0][1] * 10)), Regret: [2, 5, 0, 3, 6][i] ?? 4 } })),
  { n: 'Pupland at night', k: 'Place', r: 'SSR', art: 'assets/cards/fair.webp', t: 'An island, a lagoon and far too many light bulbs.', s: { Lights: 10, Bedtime: 0 } },
  { n: 'Balloon stand', k: 'Place', r: 'SR', art: 'assets/cards/wheel.webp', t: 'Keep the needle in the pink. Nobody ever does.', s: { Air: 9, Patience: 2 } },
  { n: 'The big top', k: 'Place', r: 'SR', art: 'assets/cards/bigtop.webp', t: 'You are inside it right now. Say hi.', s: { Drama: 9, Exits: 1 } },
  { n: 'Arcade', k: 'Place', r: 'N', art: 'assets/cards/arcade.webp', t: 'The claw is not rigged. Probably.', s: { Skill: 4, Luck: 8 } },
  { n: 'Candy floss', k: 'Place', r: 'N', art: 'assets/cards/floss.webp', t: 'Mostly air. Partly sugar. Fully dinner.', s: { Sweet: 10, Vitamins: 0 } },
  { n: 'Kingyo pond', k: 'Place', r: 'N', art: 'assets/cards/pond.webp', t: 'Every fish carries a quote. None of them are sorry.', s: { Splash: 7, Paper: 2 } },
  { n: 'Capsule machine', k: 'Place', r: 'N', art: 'assets/cards/machine.webp', t: 'Just one more. This time it means it.', s: { Hope: 10, Coins: 0 } },
  { n: 'Scoreboard', k: 'Place', r: 'N', art: 'assets/cards/board.webp', t: 'It remembers everything. Pup wishes it did not.', s: { Memory: 10, Mercy: 0 } },
].filter(Boolean).map((c, i) => ({ ...c, id: i + 1 }));
export const TIERS = { N: 'Common', R: 'Rare', SR: 'Super rare', SSR: 'Legendary' };

const rays = (a, b, n = 18, x = 100, y = 100) => `<rect width="200" height="280" fill="${a}"/><g fill="${b}">${Array.from({ length: n }, (_, i) => { const p = (k) => `${x + Math.cos(k) * 300},${y + Math.sin(k) * 300}`, u = i / n * Math.PI * 2; return `<path d="M${x},${y}L${p(u)} ${p(u + Math.PI / n)}Z"/>`; }).join('')}</g>`;
const star = (x, y, r, c) => `<path fill="${c}" d="M${x} ${y - r}q${r * 0.14} ${r * 0.86} ${r} ${r}q${-r * 0.86} ${r * 0.14} ${-r} ${r}q${-r * 0.14} ${-r * 0.86} ${-r} ${-r}q${r * 0.86} ${-r * 0.14} ${r} ${-r}z"/>`;
const SCENES = { // drawn in a 200 x 280 box; the common and rare cards show its top 160
  toss: `${rays('#ff5c9f', '#ff7fb3', 20, 100, 92)}<path d="M-6 158C30 40 150 10 206 120" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 15" stroke-linecap="round"/><g stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="rotate(24 100 82)"><path d="M62 74a38 38 0 0176 0v20a38 34 0 01-76 0z" fill="#81d8d0"/><path d="M66 56L58 26l28 14M134 56l8-30-28 14" fill="#81d8d0"/><path d="M80 78l12 10M92 78l-12 10M108 78l12 10M120 78l-12 10" fill="none"/><ellipse cx="100" cy="106" rx="9" ry="8" fill="#c9206b"/></g><g stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M34 84l-18 8M42 108l-16 14M166 58l16-10"/></g>${star(40, 38, 13, '#fff')}${star(168, 118, 11, '#ffe9b8')}${star(160, 28, 8, '#fff')}`,
  wolf: `<defs><linearGradient id="s-n" x2="0" y2="1"><stop stop-color="#1b1433"/><stop offset="1" stop-color="#7a3a78"/></linearGradient></defs><rect width="200" height="280" fill="url(#s-n)"/><circle cx="118" cy="66" r="58" fill="#ffe9b8" opacity=".16"/><circle cx="118" cy="66" r="47" fill="#ffe9b8"/><g fill="#ecd097"><circle cx="138" cy="46" r="8"/><circle cx="144" cy="78" r="5"/><circle cx="122" cy="94" r="6"/></g>${star(28, 36, 9, '#81d8d0')}${star(180, 128, 8, '#ff9cc6')}${star(52, 84, 6, '#fff')}<path d="M0 142q46-20 100-6t100-4v148H0z" fill="#120c20"/><path d="M62 142c-4-20 2-34 14-44c4-10 6-18 14-26l-6-14l14 7l22-21l5 4l-13 22l-3 10c-4 8-5 12-4 24l5 38z" fill="#120c20"/><path d="M64 140c-16 2-26-6-26-18c6 6 14 6 28 4z" fill="#120c20"/><g stroke="#ff5c9f" stroke-width="5" stroke-linecap="round" fill="none"><path d="M136 34q8-2 10-10M146 44q14-4 18-18"/></g>`,
  cliff: `${rays('#62c4bb', '#81d8d0', 16, 70, 70)}<path d="M-6 74h92l-8 26 12 22-14 26 6 140H-6z" fill="#5b4a68" stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round"/><path d="M-6 62h96q6 12-6 18q-12-4-20 4t-24 0-24 2-22-2z" fill="#ff5c9f" stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round"/><g stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M58 60V38" /><path d="M58 24h30l-8 9 8 9H58z" fill="#ffd08a"/><g transform="rotate(38 142 92)"><circle cx="142" cy="66" r="17" fill="#ffd08a"/><path d="M130 84h24l4 32h-32z" fill="#7a57b8"/><path d="M130 88l-22-12M154 88l22-14M134 116l-8 22M150 116l10 20" fill="none" stroke-width="8"/><path d="M135 64h1M148 64h1" stroke-width="6"/><ellipse cx="142" cy="74" rx="4" ry="5" fill="#2a1d3a" stroke="none"/></g><path d="M112 34q14-10 26-2M128 20q12-6 22 0" fill="none"/></g>${star(178, 34, 10, '#fff')}`,
  siren: `${rays('#2a1230', '#c9206b', 14, 100, 92)}<circle cx="100" cy="92" r="66" fill="#ff5c9f" opacity=".35"/><g stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round"><ellipse cx="100" cy="132" rx="62" ry="20" fill="#3b2b4a"/><path d="M38 128v14c0 12 28 21 62 21s62-9 62-21v-14" fill="#3b2b4a"/><ellipse cx="100" cy="126" rx="62" ry="20" fill="#f3edef"/><path d="M58 118c0-46 16-66 42-66s42 20 42 66c0 18-84 18-84 0z" fill="#ff5c9f"/></g><path d="M74 104c0-22 6-34 16-39" stroke="#ffd0e2" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M100 78v22M100 112v1" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,
};
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PIPS = { N: 1, R: 2, SR: 3, SSR: 4 };
const art = (c) => c.art ? `<img src="${c.art}" alt="" draggable="false"${c.face ? ' class="fc"' : ''}>` : c.scene ? `<svg viewBox="0 0 200 280" preserveAspectRatio="xMidYMin slice">${SCENES[c.scene]}</svg>`
  : `<div class="tc-type h${c.id % 4}">${c.big ? `<b style="--l:${Math.max(3, c.big.length)}">${esc(c.big)}</b><i>${esc(c.unit)}</i>` : `<strong style="--l:${Math.max(5, ...c.title.split(/\s+/).map((w) => w.length))}">${esc(c.title)}</strong>`}</div>`;
export const face = (c) => `<div class="tc-art">${art(c)}</div><div class="tc-top"><b style="--l:${c.n.length}">${esc(c.n)}</b><span class="tc-r" aria-hidden="true">${'<i></i>'.repeat(PIPS[c.r])}</span></div><div class="tc-low"><p class="tc-k"><span>${esc(c.k)}</span><em>${TIERS[c.r]}</em></p><p class="tc-t">${esc(c.t)}</p><div class="tc-s">${Object.entries(c.s).map(([k, v]) => `<div><small>${k}</small><b>${v}</b><i style="--v:${v * 10}%"></i></div>`).join('')}</div><p class="tc-no"><span>Pupland ${W.year}</span></p></div><div class="tc-foil"></div>`;
// two easy cards and one that is always rare or better, never the same card twice
export function pull() {
  const out = [], one = (r) => { const p = CARDS.filter((c) => c.r === r && !out.includes(c)); if (p.length) out.push(p[Math.random() * p.length | 0]); };
  one(Math.random() < 0.8 ? 'N' : 'R'); one(Math.random() < 0.6 ? 'N' : 'R'); const q = Math.random(); one(q < 0.14 ? 'SSR' : q < 0.55 ? 'SR' : 'R'); return out;
}
