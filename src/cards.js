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
  { n: 'The 3AM panic', k: 'Moment', r: 'R', scene: 'moon', t: 'Nothing good has ever happened at 3AM. Pup checks anyway.', s: { Panic: 10, Sleep: 0 } },
  { n: 'Impossible comeback', k: 'Moment', r: 'SR', scene: 'cup', t: 'Play this card when everything is already lost.', s: { Luck: 9, Plan: 1 } },
  { n: 'The chair slip', k: 'Moment', r: 'R', scene: 'chair', t: 'Gravity wins this round. And most of the others.', s: { Grace: 0, Volume: 9 } },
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
  moon: `<defs><linearGradient id="s-n" x2="0" y2="1"><stop stop-color="#1b1433"/><stop offset="1" stop-color="#7a3a78"/></linearGradient></defs><rect width="200" height="280" fill="url(#s-n)"/><circle cx="100" cy="82" r="64" fill="#ffe9b8" opacity=".14"/><circle cx="100" cy="82" r="52" fill="#ffe9b8"/><circle cx="100" cy="82" r="43" fill="#fff7e2"/><g stroke="#2a1d3a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M100 82V50M100 82H122"/><path d="M100 45v-1M137 82h1M100 119v1M63 82h-1" stroke-width="4"/></g><circle cx="100" cy="82" r="5" fill="#ff5c9f"/>${star(28, 36, 9, '#81d8d0')}${star(172, 40, 7, '#fff')}${star(176, 120, 10, '#ff9cc6')}${star(24, 118, 6, '#fff')}<path d="M0 160q30-22 62-10q20-24 54-8q30-18 50 2q20-6 34 6v130H0z" fill="#120c20"/>`,
  cup: `${rays('#ff5c9f', '#ff7fb3', 20, 100, 104)}${star(38, 44, 13, '#fff')}${star(166, 58, 10, '#ffe9b8')}${star(28, 128, 8, '#ffe9b8')}<g stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round"><path d="M62 62c-34-4-30 44 12 46M138 62c34-4 30 44-12 46" fill="none" stroke-width="15"/><path d="M62 62c-34-4-30 44 12 46M138 62c34-4 30 44-12 46" fill="none" stroke="#ffc25e" stroke-width="7"/><path d="M58 46h84c0 52-12 78-42 82c-30-4-42-30-42-82z" fill="#ffd08a"/><path d="M90 126h20v18H90z" fill="#f0a94a"/><path d="M68 144h64v18H68z" fill="#3b2b4a"/></g><path d="M70 54c2 34 8 50 18 60" stroke="#fff4dc" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100 104s-20-11-20-25a10.500 10.500 0 0120-5 10.500 10.500 0 0120 5c0 14-20 25-20 25z" fill="#ff5c9f" stroke="#2a1d3a" stroke-width="4"/>`,
  chair: `${rays('#62c4bb', '#81d8d0', 16, 100, 84)}<path d="M0 138h200v142H0z" fill="#2f7f78"/><ellipse cx="100" cy="146" rx="74" ry="7" fill="#2a1d3a" opacity=".3"/><g transform="rotate(-28 100 142)" stroke="#2a1d3a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M100 104v22M100 126l-32 12M100 126l32 12M100 126v14" fill="none" stroke-width="8"/><g fill="#f3edef"><circle cx="66" cy="142" r="7"/><circle cx="134" cy="142" r="7"/><circle cx="100" cy="144" r="7"/></g><path d="M64 26c0-14 12-20 34-20s34 6 34 20l-5 62H69z" fill="#ff5c9f"/><path d="M80 24h36l-4 56H84z" fill="#c9206b" stroke="none"/><rect x="82" y="10" width="32" height="14" rx="7" fill="#f3edef"/><rect x="56" y="84" width="84" height="21" rx="10" fill="#ff5c9f"/><path d="M58 84V68h-9M138 84V68h9" fill="none" stroke-width="7"/></g><g stroke="#2a1d3a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M128 26q24 8 34 30M140 14q26 8 40 32"/></g>${star(170, 108, 12, '#fff')}${star(26, 104, 8, '#ff5c9f')}${star(150, 128, 7, '#ffe9b8')}`,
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
